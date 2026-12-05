"""Host voice synthesis with voice-matching and word timings.

  .venv/bin/python synth.py <lines.json> --channel <id> --out <dir> [--anchor]
  (normally run via `npm run voice -- <channel>/<video>` in engine/)

For every line: generate N takes with the locked host description + the line's delivery
note, score each take by cosine similarity to the anchor voice, keep the closest.
Seeds are fixed per (line, take) so the same script always produces the same audio.
Word check (on by default): every take is transcribed and compared with the script; a take that misreads
(a wrong, missing or extra word, e.g. "is invaluable" for "isn't valuable") is rejected, and extra seeds are
tried until one says it right (--max-retakes). Lines no take got right are listed as CHECK BY EAR.
Pinned takes: <out>/takes.json lists owner-approved seeds per line; those lines are always made from that seed.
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


ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()


def num_words(n):
    if n < 20:
        return [ONES[n]]
    if n < 100:
        return [TENS[n // 10]] + ([ONES[n % 10]] if n % 10 else [])
    if n < 1000:
        return [ONES[n // 100], "hundred"] + (num_words(n % 100) if n % 100 else [])
    if n < 1_000_000:
        return num_words(n // 1000) + ["thousand"] + (num_words(n % 1000) if n % 1000 else [])
    return [str(n)]


def spoken_words(text):
    """Words as spoken, to compare a take with its script: lower case, numbers spelled out, quotes and symbols dropped."""
    t = re.sub(r"(?<=\d),(?=\d{3})", "", text.lower().replace("’", "'").replace("%", " percent"))
    out = []
    for w in re.findall(r"[a-z0-9']+", t):
        w = w.strip("'")
        if w:
            out += num_words(int(w)) if w.isdigit() else [w]
    return out


def word_errors(script_text, heard_text):
    """What a take got wrong, as 'script -> heard' pieces. Spacing alone ("notebook keeper" / "notebookkeeper", "US" / "U.S.") is not an error."""
    a, b = spoken_words(script_text), spoken_words(heard_text)
    return [f"{' '.join(a[i1:i2]) or '-'} -> {' '.join(b[j1:j2]) or '-'}"
            for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes()
            if tag != "equal" and "".join(a[i1:i2]) != "".join(b[j1:j2])]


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
    ap.add_argument("--only", nargs="*", help="line ids to (re)generate; other lines and their timings are kept")
    ap.add_argument("--no-word-check", action="store_true", help="pick takes on voice alone (skip the Whisper check that each take says the script's words)")
    ap.add_argument("--max-retakes", type=int, default=8, help="extra takes to try when no take says the words right (default 8)")
    args = ap.parse_args()

    load_channel(args.channel)
    embed, base = embedder()
    speakers = CFG.get("mode") == "speakers"  # several characters: each locked to its own reference clip
    if speakers:
        refs = {}
        for sid, r in CFG["speakers"].items():
            if r.get("anchor"):  # e.g. a channel host keeps scoring takes against its approved anchor.npy
                refs[sid] = np.load(VOICE_HOME / r["anchor"])
                continue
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
    # Pinned takes: <out>/takes.json {"lines": {"<id>": {"seed": 870006, "why": "..."}}} - takes the owner approved
    # (e.g. a re-take that fixed a misread). A pinned line is generated from exactly that seed, so a full re-run
    # reproduces the approved audio instead of falling back to the default seeds.
    pins_path = out / "takes.json"
    pins = json.loads(pins_path.read_text())["lines"] if pins_path.exists() else {}
    whisper = None
    if not args.no_word_check:
        from faster_whisper import WhisperModel

        whisper = WhisperModel("small.en", compute_type="int8")
        print(f"WORD CHECK on: every take is transcribed; takes that misread the script are rejected (up to {args.max_retakes} extra takes)", flush=True)
    unverified = []
    spec["lines"] = [l for l in spec["lines"] if words_of(l["text"])]  # silent beats ("...") get no audio
    seed_of = {l["id"]: i for i, l in enumerate(spec["lines"])}  # seeds stay tied to the line, also with --only
    if args.only:
        spec["lines"] = [l for l in spec["lines"] if l["id"] in args.only]
    for line in spec["lines"]:
        li = seed_of[line["id"]]
        sp = line.get("speaker") or CFG.get("defaultSpeaker")  # lines without a speaker belong to the host
        if speakers:
            ref = CFG["speakers"][sp]
            ref_audio, ref_text, line_anchor = str(VOICE_HOME / ref["audio"]), ref["text"], refs[sp]
        else:
            ref_audio, ref_text, line_anchor = (str(VOICE_HOME / CFG["lock"]["audio"]), CFG["lock"]["text"], anchor) if locked else (None, None, anchor)
        say = line.get("say", line["text"])  # optional spoken spelling (pronunciation fix); captions keep "text"
        instruct = f"{CFG.get('description', '')} Delivery: {line['delivery']}."
        def take(seed):
            mx.random.seed(seed)
            if locked:
                lang = (CFG["speakers"][sp].get("language", "auto") if speakers else "auto").lower()  # e.g. Russia: English text, Russian setting
                r = list(base.generate(text=say, ref_audio=ref_audio, ref_text=ref_text, lang_code=lang))[0]
            else:
                r = list(vd.generate_voice_design(text=say, language=CFG["language"], instruct=instruct))[0]
            audio = np.array(r.audio, dtype=np.float32)
            e = embed(audio)
            t = {"seed": seed, "score": float(line_anchor @ e), "audio": audio, "emb": e, "errors": []}
            if whisper:
                tmp = out / f".{line['id']}.check.wav"
                sf.write(tmp, audio, SR)
                heard = " ".join(s.text for s in whisper.transcribe(str(tmp), language="en", beam_size=5)[0])
                tmp.unlink()
                t["errors"] = word_errors(say, heard)
            return t

        pin = pins.get(line["id"])
        takes = [take(pin["seed"])] if pin else [take(10_000 * (li + 1) + k) for k in range(n)]
        k = n
        while whisper and not pin and all(t["errors"] for t in takes) and k < n + args.max_retakes:
            takes.append(take(10_000 * (li + 1) + k))  # nobody said it right yet: try another seed
            k += 1
        ok = [t for t in takes if not t["errors"]]
        chosen = max(ok, key=lambda t: t["score"]) if ok else min(takes, key=lambda t: (len(t["errors"]), -t["score"]))
        best = takes.index(chosen)
        sf.write(out / f"{line['id']}.wav", chosen["audio"], SR)
        chosen_embs.append(chosen["emb"])
        first_embs.append(takes[0]["emb"])
        rep = {"id": line["id"], "scores": [round(t["score"], 3) for t in takes], "picked": best, "seed": chosen["seed"]}
        if whisper:
            rep["misread_takes"] = sum(bool(t["errors"]) for t in takes)
        if chosen["errors"]:
            rep["word_errors"] = chosen["errors"]
            if not pin:
                unverified.append(line["id"])
        if pin:
            rep["pinned"] = pin.get("why", True)
        report.append(rep)
        note = f"  PINNED seed {pin['seed']}" if pin else ""
        note += f"  WORDS {'; '.join(chosen['errors'])}" if chosen["errors"] else ""
        print(f"{line['id']:6s} scores {rep['scores']} -> take {best}{note}", flush=True)

    def mean_pair(es):
        return float(np.mean([a @ b for i, a in enumerate(es) for b in es[i + 1 :]]))

    if not speakers:
        print(f"within-video consistency  first take: {mean_pair(first_embs):.3f}   best-of-{n}: {mean_pair(chosen_embs):.3f}", flush=True)
    if anchor is not None:
        print(f"mean similarity to anchor first take: {np.mean([anchor @ e for e in first_embs]):.3f}   best-of-{n}: {np.mean([anchor @ e for e in chosen_embs]):.3f}", flush=True)

    if unverified:
        print(f"CHECK BY EAR: no take of {', '.join(unverified)} said the script word for word (best take kept; if it is "
              f"right and Whisper misheard, pin its seed in {pins_path.name})", flush=True)
    if not args.no_timings:
        if whisper is None:
            from faster_whisper import WhisperModel

            whisper = WhisperModel("small.en", compute_type="int8")
        for line in spec["lines"]:
            p = out / f"{line['id']}.wav"
            dur = sf.info(p).duration
            timings[line["id"]] = {"duration": round(dur, 3), "text": line["text"], "words": word_timings(p, line.get("say", line["text"]), whisper)}
            if "say" in line:  # report the caption's own words, matched one to one with the spoken ones
                cap = words_of(line["text"])
                if len(cap) == len(timings[line["id"]]["words"]):
                    for w, c in zip(timings[line["id"]]["words"], cap):
                        w["word"] = c
        tp = out / "timings.json"
        if args.only and tp.exists():
            old = json.loads(tp.read_text())
            timings = {**old["lines"], **timings}
            report = [r for r in old.get("report", []) if r["id"] not in args.only] + report
        tp.write_text(json.dumps({"lines": timings, "report": report}, indent=2))
        print("timings ->", out / "timings.json", flush=True)
    print("DONE", flush=True)


if __name__ == "__main__":
    main()
