"""Lock a character's voice for a channel from a picked candidate design.

  .venv/bin/python profile_ref.py <channel> <video> <speaker> <tag> "<sample text>" [--takes 4] [--picked "<who, date>"]

Candidate clips (candidates.py) are short: one script line. A 1-2 s clip is a thin reference for cloning,
so this makes a longer PROFILE sample in the same designed voice: it generates N takes of <sample text>
with the design the owner picked (designs.json[speaker][tag]), drops takes whose words don't match
(faster-whisper), and keeps the take whose voice is closest to the picked candidate clip. The result is
written to channels/<channel>/voice/refs/<speaker>.wav and locked in voices.json, so the character sounds
the same in every video. Without --picked the lock is marked provisional (audition).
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


def unit(v):
    v = np.array(v, dtype=np.float32).reshape(-1)
    return v / (np.linalg.norm(v) + 1e-9)


def words(t):
    return re.findall(r"[a-z0-9']+", t.lower())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("channel"); ap.add_argument("video"); ap.add_argument("speaker"); ap.add_argument("tag"); ap.add_argument("text")
    ap.add_argument("--takes", type=int, default=4)
    ap.add_argument("--picked", help="owner approval note, e.g. 'owner, 2026-12-04'; omit for a provisional lock")
    a = ap.parse_args()

    root = HERE.parent / "channels" / a.channel / "voice"
    design = json.loads((root / "designs.json").read_text())["speakers"][a.speaker]["abcdefghijklmnop".index(a.tag)]
    cand = root / "candidates" / a.video / f"{a.speaker}_{a.tag}.wav"
    lang = design.get("language", "English")

    vd = load_model("mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-8bit")
    base = load_model("mlx-community/Qwen3-TTS-12Hz-1.7B-Base-8bit")
    emb = lambda x: unit(base.extract_speaker_embedding(mx.array(np.asarray(x, dtype=np.float32))))
    target = emb(sf.read(cand, dtype="float32")[0])
    from faster_whisper import WhisperModel
    whisper = WhisperModel("small.en", compute_type="int8")

    tmp = root / "refs" / f".{a.speaker}_take.wav"
    tmp.parent.mkdir(parents=True, exist_ok=True)
    best = None
    for k in range(a.takes):
        mx.random.seed(70_000 + k)
        audio = np.array(list(vd.generate_voice_design(text=a.text, language=lang, instruct=design["description"]))[0].audio, dtype=np.float32)
        sf.write(tmp, audio, SR)
        heard = " ".join(s.text for s in whisper.transcribe(str(tmp), language="en")[0])
        match = difflib.SequenceMatcher(None, words(a.text), words(heard)).ratio()
        sim = float(target @ emb(audio))
        print(f"take {k}: {len(audio) / SR:.1f}s  words {match:.2f}  voice-match {sim:.3f}  | {heard.strip()}", flush=True)
        # The reference text must be exactly what the clip says, or cloning degrades: exact word match only.
        if match == 1.0 and (best is None or sim > best[0]):
            best = (sim, audio, k)
    tmp.unlink(missing_ok=True)
    if best is None:
        raise SystemExit("no take said the sample text word for word; try more --takes or another sample text")
    sf.write(root / "refs" / f"{a.speaker}.wav", best[1], SR)

    vp = root / "voices.json"
    cfg = json.loads(vp.read_text())
    entry = {"audio": f"refs/{a.speaker}.wav", "text": a.text, "design": f"designs.json {a.speaker}[{a.tag}]",
             "candidate": f"candidates/{a.video}/{a.speaker}_{a.tag}.wav", "voice_match": round(best[0], 3)}
    if lang != "English":
        entry["language"] = lang
    entry["picked" if a.picked else "provisional"] = a.picked or f"audition pick {a.speaker}_{a.tag}, awaiting owner approval"
    cfg["speakers"][a.speaker] = entry
    vp.write_text(json.dumps(cfg, indent=2, ensure_ascii=False) + "\n")
    print(f"LOCKED {a.speaker} <- take {best[2]} (voice-match {best[0]:.3f}) -> refs/{a.speaker}.wav", flush=True)


if __name__ == "__main__":
    main()
