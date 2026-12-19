from pathlib import Path
from serie import serien
from aussprache import laut
import sys, os, re, hashlib, time, json, wave, subprocess
import numpy as np
from piper_tts import PiperVoice, SynthesisConfig
from piper_tts.config import PiperConfig
import onnxruntime as rt

model = os.environ["PIPER_DE"]
opts = rt.SessionOptions()
opts.intra_op_num_threads = 1
opts.inter_op_num_threads = 1
opts.log_severity_level = 3
p = PiperVoice(
    config=PiperConfig.from_dict(json.loads(Path(model + ".json").read_text())),
    session=rt.InferenceSession(model, sess_options=opts, providers=["CPUExecutionProvider"]),
)
ds = Path("ton/serie")
ds.mkdir(exist_ok=True)
cache = ds / "teile"
cache.mkdir(exist_ok=True)


def stimme(t):
    s = laut(t).replace("bzw.", "beziehungsweise").replace("z.B.", "zum Beispiel")
    key = cache / (hashlib.sha256(s.encode()).hexdigest() + ".pcm")
    if key.exists():
        return key.read_bytes()
    data = b"".join(
        x.audio_int16_bytes
        for x in p.synthesize(
            s, SynthesisConfig(length_scale=1.05, noise_scale=0.4, noise_w_scale=0.29)
        )
    )
    assert len(data) > 1000
    tmp = key.with_suffix("." + str(os.getpid()))
    tmp.write_bytes(data)
    tmp.replace(key)
    return data


def produzieren(k, d):
    a = k.endswith("-a")
    text = d["schritte"]
    out = ds / (k + ".json")
    if out.exists() and json.loads(out.read_text())["schritte"] == text:
        return
    start = time.monotonic()
    seg = []
    for j, (_, _, t) in enumerate(text):
        for part in re.split(r"(?<=[.!?])\s+(?=[A-ZÄÖÜ0-9„])", t):
            seg.append((j, part, stimme(part)))
    total = sum(len(u) / 44100 for _, _, u in seg)
    minimum = 61 if a else 32
    if total + 4 + 0.20 * len(seg) < minimum:
        z = (
            "Halte das Bild kurz an. Skizziere die Stelle auf Papier und kennzeichne den Teil, der für deine Entscheidung wichtig ist."
            if a
            else "Halte kurz an. Was würdest du zuerst prüfen?"
        )
        seg.insert(
            next(i for i, row in enumerate(seg) if row[0] == len(text) - 2),
            (len(text) - 2, z, stimme(z)),
        )
        total = sum(len(u) / 44100 for _, _, u in seg)
    gap = max(0.21, min(0.52, (minimum - total - 5.0) / len(seg)))
    raw = bytearray(b"\0" * 17640)
    times = []
    for idx, (j, t, data) in enumerate(seg):
        b = len(raw) / 44100
        raw.extend(data)
        times.append([j, b, len(raw) / 44100, t])
        wait = gap
        if idx + 1 == len(seg) or seg[idx + 1][0] != j:
            wait += 3.8 if j == len(text) - 2 else 0.38
        raw.extend(b"\0\0" * round(22050 * wait))
    dur = len(raw) / 44100
    target = max(minimum, min(118 if a else 73, dur))
    if target != dur:
        rate = dur / target
        raw = subprocess.check_output(
            [
                "ffmpeg",
                "-nostdin",
                "-v",
                "error",
                "-f",
                "s16le",
                "-ar",
                "22050",
                "-ac",
                "1",
                "-i",
                "-",
                "-af",
                "atempo=" + str(rate),
                "-f",
                "s16le",
                "-",
            ],
            input=bytes(raw),
        )
        rate = dur / (len(raw) / 44100)
        times = [[j, u / rate, v / rate, t] for j, u, v, t in times]
    else:
        rate = 1
    x = np.frombuffer(raw, dtype="<i2").astype("float32")
    x *= min(2, 28900 / max(1, np.max(np.abs(x))))
    with wave.open(str(ds / (k + ".wav")), "wb") as wav:
        wav.setparams((1, 2, 22050, 0, "NONE", "NONE"))
        wav.writeframes(x.astype("<i2").tobytes())
    tmp = out.with_suffix(".tmp")
    tmp.write_text(
        json.dumps(
            dict(schritte=text, zeiten=times, tempo=rate, dauer=len(x) / 22050), ensure_ascii=False
        )
    )
    tmp.replace(out)
    print(
        k, round(len(x) / 22050, 1), round(rate, 3), round(time.monotonic() - start, 1), flush=True
    )


for i, (k, d) in enumerate((k, d) for k, d in serien.items() if d["quelle"]["art"] in sys.argv[3:]):
    if i % int(sys.argv[2]) == int(sys.argv[1]):
        produzieren(k, d)
