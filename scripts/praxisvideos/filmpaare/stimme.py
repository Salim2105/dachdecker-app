import json
import os
import sys
import wave
from pathlib import Path

from inhalte import filme

os.environ["OPENBLAS_NUM_THREADS"] = "1"
import numpy as np
from piper_tts import PiperVoice, SynthesisConfig

Path("ton").mkdir(exist_ok=True)
v = PiperVoice.load(os.environ.get("PIPER_DE", "de_DE-thorsten-medium.onnx"))
for key, (_, _, _, _, seq) in filme.items():
    if len(sys.argv) > 1 and key not in sys.argv[1:]:
        continue
    stream = bytearray(b"\0" * int(22050 * 0.4) * 2)
    times = []
    for j, (_, _, text) in enumerate(seq):
        for sentence in text.replace("? ", "?|").replace(". ", ".|").split("|"):
            gesprochen = sentence
            for a, b in [
                (" A ", " Ah "),
                (" A.", " Ah."),
                (" B.", " Beh."),
                (" B ", " Beh "),
                (" P ", " Peh "),
                (" Q.", " Kuh."),
                (" Q ", " Kuh "),
                (" M.", " Emm."),
                (" M ", " Emm "),
                ("AB ", "Ah Beh "),
            ]:
                gesprochen = gesprochen.replace(a, b)
            raw = b"".join(
                x.audio_int16_bytes
                for x in v.synthesize(
                    gesprochen,
                    SynthesisConfig(length_scale=1.04, noise_scale=0.4, noise_w_scale=0.29),
                )
            )
            start = len(stream) / 44100
            stream.extend(raw)
            end = len(stream) / 44100
            times.append([j, start, end, sentence])
            stream.extend(b"\x00\x00" * int(22050 * 0.20))
        stream.extend(
            b"\x00\x00"
            * int(22050 * (3.25 if j == len(seq) - 2 else 0.8 if j == len(seq) - 1 else 0.27))
        )
    a = np.frombuffer(stream, dtype="<i2").astype("float32")
    a *= min(2, 29000 / np.max(np.abs(a)))
    with wave.open("ton/" + key + ".wav", "wb") as w:
        w.setparams((1, 2, 22050, 0, "NONE", "NONE"))
        w.writeframes(a.astype("<i2").tobytes())
    Path("ton/" + key + ".json").write_text(json.dumps(times, ensure_ascii=False))
    print(key, round(len(a) / 22050, 1), flush=True)
