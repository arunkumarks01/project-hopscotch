"""Build a video's audio TIMELINE from the generated voice clips + explicit pause metadata (no TTS involved).

  .venv/bin/python timeline.py <channel> <video> [--chapter hook | --lines id ...] [--name tag] [--mix <out.wav>]

Inputs (all JSON, all editable without regenerating audio):
  channels/<ch>/videos/<v>/script.json         lines: id, chapter, scene, speaker, text, delivery, gag
  channels/<ch>/videos/<v>/voice/<id>.wav      generated clips (synth.py) + voice/timings.json (word times)
  channels/<ch>/voice/timing.json              channel defaults: base gaps, beat sizes, loudness target
  channels/<ch>/videos/<v>/timing.json         per-line overrides: pause_before_ms, pause_after_ms,
                                               inline_pauses [{after_word, occurrence?, ms}]

Pause model (milliseconds, speech-to-speech):
  gap between line A and line B = base gap (from speaker/scene/chapter change) + A.pause_after_ms + B.pause_before_ms
  The silence the TTS left at a clip's start/end is measured and trimmed, so it never adds to a pause.
  An inline pause after a word makes the silence between that word and the next at least `ms` long
  (the existing gap is measured and only the difference is added; a natural gap is never shortened).
Loudness: each clip is measured (ffmpeg ebur128) and gets a gain toward the channel's target LUFS;
  the mix goes through a look-ahead peak limiter at the channel's ceiling.
Output: voice/timeline.json (absolute times for every line, segment, word, beat and gag cue, for animation,
character reactions and sound effects) and, with --mix, a WAV of the timeline.
"""
import argparse
import json
import re
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf

HERE = Path(__file__).parent
SR = 24000


def load(p, default=None):
    p = Path(p)
    return json.loads(p.read_text()) if p.exists() else default


def speech_bounds(audio, threshold_db):
    """(first, last) sample of audible speech, using 10 ms RMS frames."""
    hop = SR // 100
    n = len(audio) // hop
    if n == 0:
        return 0, len(audio)
    frames = audio[: n * hop].reshape(n, hop)
    db = 20 * np.log10(np.sqrt(np.mean(frames ** 2, axis=1)) + 1e-9)
    loud = np.where(db > threshold_db)[0]
    if len(loud) == 0:
        return 0, len(audio)
    return int(loud[0] * hop), int(min(len(audio), (loud[-1] + 1) * hop))


def lufs(path):
    r = subprocess.run(["ffmpeg", "-nostats", "-hide_banner", "-i", str(path), "-af", "ebur128=peak=true", "-f", "null", "-"],
                       capture_output=True, text=True)
    m = re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)
    return float(m[-1]) if m else None


def limit(x, ceiling, attack_ms=2.0, release_ms=80.0):
    """Look-ahead peak limiter: smooth gain reduction so peaks stay under `ceiling` without clipping or pumping."""
    look = int(SR * attack_ms / 1000)
    env = np.abs(x)
    if look > 1:  # max over the look-ahead window
        pad = np.concatenate([env, np.zeros(look)])
        env = np.max(np.lib.stride_tricks.sliding_window_view(pad, look + 1), axis=1)[: len(x)]
    want = np.minimum(1.0, ceiling / np.maximum(env, 1e-9))
    g = np.empty_like(want)
    rel = np.exp(-1.0 / (SR * release_ms / 1000))
    cur = 1.0
    for i, w in enumerate(want):  # instant attack (look-ahead covers it), exponential release
        cur = w if w < cur else w + (cur - w) * rel
        g[i] = cur
    y = x * g
    return y, float(-20 * np.log10(np.min(g) + 1e-9))


def words_of(text):
    return re.findall(r"[A-Za-z0-9']+", text)


def base_gap(prev, cur, g):
    if prev is None:
        return 0
    if prev["chapter"] != cur["chapter"]:
        return g["hook_to_chapter"] if prev["chapter"] == "hook" else g["chapter_change"]
    if prev["scene"] != cur["scene"]:
        return g["scene_change"]
    ps, cs = prev.get("speaker", "host"), cur.get("speaker", "host")
    if ps == cs:
        return g["same_speaker"]
    if ps != "host" and cs != "host":
        return g["dialogue_exchange"]
    if ps != "host" and cs == "host":
        return g["into_host_after_dialogue"]
    return g["speaker_change"]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("channel"); ap.add_argument("video")
    ap.add_argument("--chapter", help="only this chapter (e.g. hook) - for auditions")
    ap.add_argument("--lines", nargs="*", help="only these line ids (in script order) - for auditions")
    ap.add_argument("--name", help="timeline name suffix, e.g. 'barter' -> timeline.barter.json")
    ap.add_argument("--mix", help="write the timeline's audio to this WAV")
    a = ap.parse_args()

    ch_root = HERE.parent / "channels" / a.channel
    vroot = ch_root / "videos" / a.video
    vdir = vroot / "voice"
    script = load(vroot / "script.json")
    cfg = load(ch_root / "voice" / "timing.json")
    over = load(vroot / "timing.json", {"lines": {}})["lines"]
    timings = load(vdir / "timings.json", {"lines": {}})["lines"]
    g = cfg["gaps_ms"]
    thr = cfg["silence"]["threshold_db"]
    lcfg = cfg["loudness"]

    lines = [l for l in script["lines"] if words_of(l["text"]) and (not a.chapter or l["chapter"] == a.chapter)
             and (not a.lines or l["id"] in a.lines)]
    missing = [l["id"] for l in lines if not (vdir / f"{l['id']}.wav").exists()]
    if missing:
        raise SystemExit(f"no audio yet for: {', '.join(missing)}  (generate with synth.py --only ...)")

    t = cfg.get("lead_in_ms", 0)
    out_lines, events, segs_audio = [], [], []
    prev = None
    for l in lines:
        o = over.get(l["id"], {})
        audio = sf.read(vdir / f"{l['id']}.wav", dtype="float32")[0]
        s0, s1 = speech_bounds(audio, thr)
        loud = lufs(vdir / f"{l['id']}.wav")
        gain = 0.0 if loud is None else max(-lcfg["max_gain_db"], min(lcfg["max_gain_db"], lcfg["target_lufs"] - loud))
        gain = round(gain, 2)  # peaks are handled by the master limiter, so every line reaches the same loudness

        bg = base_gap(prev, l, g)
        pb = int(o.get("pause_before_ms", 0))
        pa_prev = int(over.get(prev["id"], {}).get("pause_after_ms", 0)) if prev else 0
        t += bg + pa_prev + pb
        start = t

        # inline pauses: cut points inside the speech, from Whisper word times
        wt = timings.get(l["id"], {}).get("words", [])
        cuts = []  # (sample, extra_silence_samples, word, wanted_ms, existing_ms)
        for ip in o.get("inline_pauses", []):
            target = ip["after_word"].lower().strip(".,!?")
            occ = ip.get("occurrence", 1)
            idx = [i for i, w in enumerate(wt) if w["word"].lower() == target]
            if len(idx) < occ or idx[occ - 1] + 1 >= len(wt):
                raise SystemExit(f"{l['id']}: inline pause after '{ip['after_word']}' not found in word timings")
            i = idx[occ - 1]
            end_w, next_w = wt[i]["end"], wt[i + 1]["start"]
            existing = max(0.0, next_w - end_w)
            cut = int(SR * (end_w + existing / 2))
            extra = max(0, int(SR * (ip["ms"] / 1000 - existing)))
            cuts.append((cut, extra, wt[i]["word"], ip["ms"], round(existing * 1000)))
        cuts.sort()

        # segments of the source clip placed on the timeline
        segments, cursor, src = [], start, s0
        for cut, extra, word, want, existing in cuts + [(s1, 0, None, 0, 0)]:
            cut = min(max(cut, src), s1)
            seg_ms = (cut - src) * 1000 / SR
            segments.append({"src_start_ms": round(src * 1000 / SR), "src_end_ms": round(cut * 1000 / SR), "at_ms": round(cursor)})
            segs_audio.append((cursor, audio[src:cut] * 10 ** (gain / 20)))
            cursor += seg_ms
            if word is not None:
                events.append({"t_ms": round(cursor), "type": "beat", "line": l["id"], "speaker": l.get("speaker", "host"),
                               "after_word": word, "ms": want, "existing_gap_ms": existing})
                cursor += extra * 1000 / SR
            src = cut
        end = cursor

        def to_abs(sec):  # source-clip seconds -> absolute timeline ms
            smp = int(sec * SR)
            for sg in segments:
                a0, a1 = sg["src_start_ms"] * SR // 1000, sg["src_end_ms"] * SR // 1000
                if smp <= a1:
                    return round(sg["at_ms"] + max(0, smp - a0) * 1000 / SR)
            return round(end)

        words = [{"word": w["word"], "start_ms": to_abs(w["start"]), "end_ms": to_abs(w["end"])} for w in wt]
        rec = {
            "id": l["id"], "chapter": l["chapter"], "scene": l["scene"], "speaker": l.get("speaker", "host"),
            "text": l["text"], "delivery": l.get("delivery"), "gag": l.get("gag"),
            "file": f"voice/{l['id']}.wav", "gain_db": gain, "loudness_lufs": loud,
            "source": {"duration_ms": round(len(audio) * 1000 / SR), "speech_start_ms": round(s0 * 1000 / SR),
                       "speech_end_ms": round(s1 * 1000 / SR), "lead_silence_ms": round(s0 * 1000 / SR),
                       "trail_silence_ms": round((len(audio) - s1) * 1000 / SR)},
            "base_gap_before_ms": bg, "pause_before_ms": pb, "pause_after_ms": int(o.get("pause_after_ms", 0)),
            "inline_pauses": o.get("inline_pauses", []),
            "start_ms": round(start), "end_ms": round(end), "segments": segments, "words": words,
        }
        out_lines.append(rec)
        if not prev or prev["chapter"] != l["chapter"]:
            events.append({"t_ms": round(start), "type": "chapter_start", "chapter": l["chapter"]})
        if not prev or prev.get("speaker", "host") != l.get("speaker", "host"):
            events.append({"t_ms": round(start), "type": "speaker_change", "speaker": l.get("speaker", "host"), "line": l["id"]})
        events.append({"t_ms": round(start), "type": "line_start", "line": l["id"], "speaker": l.get("speaker", "host")})
        if l.get("gag"):
            events.append({"t_ms": round(start), "type": "gag_cue", "line": l["id"], "gag": l["gag"]})
        if pb:
            events.append({"t_ms": round(start - pb), "type": "pause", "where": "before", "line": l["id"], "ms": pb})
        events.append({"t_ms": round(end), "type": "line_end", "line": l["id"], "speaker": l.get("speaker", "host")})
        if rec["pause_after_ms"]:
            events.append({"t_ms": round(end), "type": "pause", "where": "after", "line": l["id"], "ms": rec["pause_after_ms"]})
        t = end
        prev = l

    total = t + (int(over.get(prev["id"], {}).get("pause_after_ms", 0)) if prev else 0) + cfg.get("tail_ms", 0)
    events.sort(key=lambda e: (e["t_ms"], e["type"] != "chapter_start"))
    tl = {
        "_note": "Generated by voice/timeline.py from the voice clips + pause metadata. Do not edit; edit timing.json and re-run.",
        "channel": a.channel, "video": a.video, "chapter_filter": a.chapter, "line_filter": a.lines, "sample_rate": SR,
        "total_ms": round(total), "loudness_target_lufs": lcfg["target_lufs"],
        "pause_model": "gap = base gap (speaker/scene/chapter change, channel timing.json) + previous pause_after_ms + pause_before_ms; measured speech-to-speech, TTS edge silence trimmed; inline pauses set the minimum silence between two words.",
        "lines": out_lines, "events": events,
    }
    tag = a.name or a.chapter
    name = f"timeline.{tag}.json" if tag else "timeline.json"
    (vdir / name).write_text(json.dumps(tl, indent=2, ensure_ascii=False) + "\n")
    print(f"timeline -> {vdir / name}  ({len(out_lines)} lines, {total / 1000:.2f} s)")

    if a.mix:
        buf = np.zeros(int(SR * total / 1000) + SR, dtype=np.float32)
        fade = int(0.008 * SR)
        for at, seg in segs_audio:
            seg = seg.copy()
            if len(seg) > 2 * fade:  # tiny fades so cuts never click
                seg[:fade] *= np.linspace(0, 1, fade); seg[-fade:] *= np.linspace(1, 0, fade)
            i = int(SR * at / 1000)
            buf[i:i + len(seg)] += seg
        buf = buf[: int(SR * total / 1000)]
        buf, red = limit(buf, 10 ** (lcfg["true_peak_ceiling_db"] / 20))
        tl["mix"] = {"file": str(Path(a.mix).name), "limiter_ceiling_db": lcfg["true_peak_ceiling_db"], "limiter_max_reduction_db": round(red, 2)}
        (vdir / name).write_text(json.dumps(tl, indent=2, ensure_ascii=False) + "\n")
        Path(a.mix).parent.mkdir(parents=True, exist_ok=True)
        sf.write(a.mix, buf, SR)
        print(f"mix -> {a.mix}  peak {20 * np.log10(np.max(np.abs(buf)) + 1e-9):.1f} dBFS  loudness {lufs(a.mix)} LUFS")


if __name__ == "__main__":
    main()
