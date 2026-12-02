"""Generate voice CANDIDATES for a channel's cast so the owner can pick by ear.

  .venv/bin/python candidates.py <channel> <video>

For every speaker in the script's cast it makes two designed voices (a, b) from temperament-only descriptions
(no accent caricature), each speaking that character's first line. The chosen clip is later LOCKED as the character's
reference (see channels/<channel>/voice/voices.json), so the voice stays the same across lines and videos.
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
out = root / "voice" / "candidates"
out.mkdir(parents=True, exist_ok=True)

# Two temperament variants per speaker. Temperament, pace and pitch only: never an accent or a caricature.
VARIANTS = {
    "png": ["A nervous, anxious adult male voice, polite and a little breathy, mid pitch, speaking carefully and worried.",
            "A flustered, slightly higher adult male voice, polite and sweating with stress, speaking quickly and trailing off."],
    "bou": ["A very small, high-pitched, bouncy and excitable voice, like a tiny cheerful character, fast and squeaky.",
            "A young, bright, high and energetic voice that gets louder with excitement, fast and playful."],
    "cn": ["A smooth, warm, confident salesman-style adult male voice, persuasive and relaxed, medium-low pitch.",
           "A silky, charming adult male voice, slightly amused, unhurried and very sure of himself."],
    "tw": ["An earnest, enthusiastic adult male voice, friendly and a little defensive, quick and sincere, medium pitch.",
           "A bright, upbeat adult male voice, eager and warm, a bit indignant when pushing back."],
    "au": ["A relaxed, laid-back adult male voice speaking in a low whisper, casual and mildly worried.",
           "A low, easygoing adult male voice, hushed and conspiratorial, slow and calm."],
    "usa": ["A loud, brash, confident adult male voice, cheerful and over-the-top, slow and sure of himself.",
            "A big, booming, friendly adult male voice, proud and relaxed, delivering lines with swagger."],
}

model = load_model("mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-8bit")
manifest = {}
for speaker in script["cast"]:
    line = next(l for l in script["lines"] if l["speaker"] == speaker)
    for tag, desc in zip("ab", VARIANTS[speaker]):
        r = list(model.generate_voice_design(text=line["text"], language="English", instruct=desc))[0]
        audio = np.array(r.audio, dtype=np.float32)
        path = out / f"{speaker}_{tag}.wav"
        sf.write(path, audio, 24000)
        manifest[f"{speaker}_{tag}"] = {"speaker": speaker, "text": line["text"], "description": desc, "seconds": round(len(audio) / 24000, 1)}
        print(f"{speaker}_{tag}  {len(audio) / 24000:.1f}s", flush=True)
(out / "manifest.json").write_text(json.dumps(manifest, indent=2))
print("DONE", flush=True)
