"""Host voice synthesis with voice-matching and word timings.

  .venv/bin/python synth.py <lines.json> --channel <id> --out <dir> [--anchor]
  (normally run via `npm run voice -- <channel>/<video>` in engine/)

For every line: generate N takes with the locked host description + the line's delivery
note, score each take by cosine similarity to the anchor voice, keep the closest.
Seeds are fixed per (line, take) so the same script always produces the same audio.
Then faster-whisper transcribes the chosen take to get per-word timings, aligned back
to the script text. Voice identity (description, reference clip, anchor) lives with the CHANNEL:
channels/<id>/voice/host_voice.json. Output: <out>/<id>.wav and <out>/timings.json
"""
import argparse
import difflib
import json
import re
from pathlib import Path

import mlx.core as mx
import numpy as np
import soundfile as sf
from mlx_audio.tts.utils import load_model

HERE = Path(__file__).parent
SR = 24000
CFG = {}
VOICE_HOME = HERE  # directory holding the channel's host_voice.json, anchor/, anchor.npy, reference wav


def load_channel(channel_id):
    """Load channels/<id>/channel.json and its voice config; sets the module-level CFG / VOICE_HOME."""
    global CFG, VOICE_HOME
    ch = json.loads((HERE.parent / "channels" / channel_id / "channel.json").read_text())
    cfg_path = HERE.parent / "channels" / channel_id / ch["voice"]["config"]
    CFG = json.loads(cfg_path.read_text())
    VOICE_HOME = cfg_path.parent


def unit(v):
    v = np.array(v, dtype=np.float32).reshape(-1)
    return v / (np.linalg.norm(v) + 1e-9)


def embedder():
    """Returns (embed_fn, base_model). The Base model both scores voices and, in locked mode, speaks."""
    m = load_model(CFG["embed_model"])
    return (lambda audio: unit(m.extract_speaker_embedding(mx.array(np.asarray(audio, dtype=np.float32))))), m


def build_anchor(embed):
    """Anchor = average voice of the approved clips in anchor/."""
    embs = [embed(sf.read(p, dtype="float32")[0]) for p in sorted((VOICE_HOME / "anchor").glob("*.wav"))]
    anchor = unit(np.mean(embs, axis=0))
    np.save(VOICE_HOME / "anchor.npy", anchor)
    print(f"anchor built from {len(embs)} clips; spread:", [round(float(anchor @ e), 3) for e in embs])


def words_of(text):
    return re.findall(r"[A-Za-z0-9']+", text)


def word_timings(path, text, whisper):
    """Whisper word times, mapped onto the script's own words (script is the truth)."""
    segs, _ = whisper.transcribe(str(path), word_timestamps=True, language="en", beam_size=5)
    heard = [(re.sub(r"[^a-z0-9']", "", w.word.lower()), w.start, w.end) for s in segs for w in s.words]
    heard = [h for h in heard if h[0]]
    script = words_of(text)
    a = [w.lower() for w in script]
    b = [h[0] for h in heard]
    out = [None] * len(script)
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                out[i1 + k] = (heard[j1 + k][1], heard[j1 + k][2])
    # Fill unmatched words by interpolating between known neighbours.
    known = [i for i, v in enumerate(out) if v]
    end_all = heard[-1][2] if heard else 0.0
    if not known:
        step = end_all / max(1, len(script))
        return [{"word": w, "start": round(i * step, 3), "end": round((i + 1) * step, 3)} for i, w in enumerate(script)]
    for i, v in enumerate(out):
        if v:
            continue
        lo = max([k for k in known if k < i], default=None)
        hi = min([k for k in known if k > i], default=None)
        t0 = out[lo][1] if lo is not None else 0.0
        t1 = out[hi][0] if hi is not None else end_all
        n_between = (hi if hi is not None else len(script)) - (lo if lo is not None else -1) - 1
        pos = i - (lo if lo is not None else -1) - 1
        s = t0 + (t1 - t0) * pos / max(1, n_between)
        e = t0 + (t1 - t0) * (pos + 1) / max(1, n_between)
        out[i] = (s, e)
    return [{"word": w, "start": round(s, 3), "end": round(e, 3)} for w, (s, e) in zip(script, out)]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("lines")
    ap.add_argument("--channel", required=True, help="channel id, e.g. the-logic-behind")
    ap.add_argument("--out", required=True, help="output directory (the video's voice folder)")
    ap.add_argument("--anchor", action="store_true", help="(re)build anchor.npy from anchor/*.wav and exit")
    ap.add_argument("--no-timings", action="store_true")
    args = ap.parse_args()

    load_channel(args.channel)
    embed, base = embedder()
    speakers = CFG.get("mode") == "speakers"  # several characters: each locked to its own reference clip
    if speakers:
        refs = {}
        for sid, r in CFG["speakers"].items():
            audio = sf.read(VOICE_HOME / r["audio"], dtype="float32")[0]
            refs[sid] = embed(audio)
        print(f"MULTI-SPEAKER: {', '.join(refs)} (each locked to its own reference clip)", flush=True)
    elif args.anchor or not (VOICE_HOME / "anchor.npy").exists():
        build_anchor(embed)
        if args.anchor:
            return
    anchor = None if speakers else np.load(VOICE_HOME / "anchor.npy")

    spec = json.loads(Path(args.lines).read_text())
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)

    locked = CFG.get("mode") in ("locked", "speakers")
    vd = None if locked else load_model(CFG["model"])
    n = CFG["candidates"]
    if locked and not speakers:
        print(f"LOCKED voice from {VOICE_HOME / CFG['lock']['audio']} (delivery notes are not used in this mode)", flush=True)
    report, chosen_embs, first_embs = [], [], []
    timings = {}
    for li, line in enumerate(spec["lines"]):
        sp = line.get("speaker")
        if speakers:
            ref = CFG["speakers"][sp]
            ref_audio, ref_text, line_anchor = str(VOICE_HOME / ref["audio"]), ref["text"], refs[sp]
        else:
            ref_audio, ref_text, line_anchor = (str(VOICE_HOME / CFG["lock"]["audio"]), CFG["lock"]["text"], anchor) if locked else (None, None, anchor)
        instruct = f"{CFG.get('description', '')} Delivery: {line['delivery']}."
        takes = []
        for k in range(n):
            mx.random.seed(10_000 * (li + 1) + k)
            if locked:
                r = list(base.generate(text=line["text"], ref_audio=ref_audio, ref_text=ref_text))[0]
            else:
                r = list(vd.generate_voice_design(text=line["text"], language=CFG["language"], instruct=instruct))[0]
            audio = np.array(r.audio, dtype=np.float32)
            e = embed(audio)
            takes.append((float(line_anchor @ e), audio, e))
        best = max(range(n), key=lambda k: takes[k][0])
        sf.write(out / f"{line['id']}.wav", takes[best][1], SR)
        chosen_embs.append(takes[best][2])
        first_embs.append(takes[0][2])
        report.append({"id": line["id"], "scores": [round(t[0], 3) for t in takes], "picked": best})
        print(f"{line['id']:6s} scores {[round(t[0], 3) for t in takes]} -> take {best}", flush=True)

    def mean_pair(es):
        return float(np.mean([a @ b for i, a in enumerate(es) for b in es[i + 1 :]]))

    if not speakers:
        print(f"within-video consistency  first take: {mean_pair(first_embs):.3f}   best-of-{n}: {mean_pair(chosen_embs):.3f}", flush=True)
    if anchor is not None:
        print(f"mean similarity to anchor first take: {np.mean([anchor @ e for e in first_embs]):.3f}   best-of-{n}: {np.mean([anchor @ e for e in chosen_embs]):.3f}", flush=True)

    if not args.no_timings:
        from faster_whisper import WhisperModel

        whisper = WhisperModel("small.en", compute_type="int8")
        for line in spec["lines"]:
            p = out / f"{line['id']}.wav"
            dur = sf.info(p).duration
            timings[line["id"]] = {"duration": round(dur, 3), "text": line["text"], "words": word_timings(p, line["text"], whisper)}
        (out / "timings.json").write_text(json.dumps({"lines": timings, "report": report}, indent=2))
        print("timings ->", out / "timings.json", flush=True)
    print("DONE", flush=True)


if __name__ == "__main__":
    main()
