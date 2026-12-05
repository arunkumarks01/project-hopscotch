"""Generate voice CANDIDATES for a channel's cast so the owner can pick by ear.

  .venv/bin/python candidates.py <channel> <video> [speaker ...]

For every speaker in the script's cast (or only the speakers named) it makes one clip per design in
channels/<channel>/voice/designs.json, each speaking that character's first spoken line, into
channels/<channel>/voice/candidates/<video>/ (+ manifest.json). Clips that already exist are skipped, so adding a
design and re-running only makes the new one. The owner picks by ear; the pick is copied to voice/refs/<speaker>.wav
and LOCKED in voice/voices.json (with "picked" and, if set, "language"), so the voice stays the same across videos.
"""
import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from mlx_audio.tts.utils import load_model

HERE = Path(__file__).parent
channel, video = sys.argv[1], sys.argv[2]
root = HERE.parent / "channels" / channel
script = json.loads((root / "videos" / video / "script.json").read_text())
out = root / "voice" / "candidates" / video  # one folder per video, so earlier picks are never overwritten
only = sys.argv[3:]
out.mkdir(parents=True, exist_ok=True)

# Voice designs live with the channel: channels/<channel>/voice/designs.json (speaker -> list of
# {description, language?}; tags a, b, c... in list order). Existing clips are kept, only missing tags are made.
DESIGNS = json.loads((root / "voice" / "designs.json").read_text())["speakers"]

model = load_model("mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-8bit")
manifest = json.loads((out / "manifest.json").read_text()) if (out / "manifest.json").exists() else {}
for speaker in script["cast"]:
    if only and speaker not in only:
        continue
    line = next(l for l in script["lines"] if l["speaker"] == speaker and l["text"].strip(". ") )
    if speaker not in DESIGNS:
        print(f"{speaker}: no designs in voice/designs.json, skipped", flush=True)
        continue
    for tag, d in zip("abcdefghijklmnop", DESIGNS[speaker]):
        if (out / f"{speaker}_{tag}.wav").exists():
            continue
        desc, lang = d["description"], d.get("language", "English")
        r = list(model.generate_voice_design(text=line["text"], language=lang, instruct=desc))[0]
        audio = np.array(r.audio, dtype=np.float32)
        path = out / f"{speaker}_{tag}.wav"
        sf.write(path, audio, 24000)
        manifest[f"{speaker}_{tag}"] = {"speaker": speaker, "text": line["text"], "description": desc, "language": lang, "seconds": round(len(audio) / 24000, 1)}
        print(f"{speaker}_{tag}  {len(audio) / 24000:.1f}s", flush=True)
(out / "manifest.json").write_text(json.dumps(manifest, indent=2))
print("DONE", flush=True)
