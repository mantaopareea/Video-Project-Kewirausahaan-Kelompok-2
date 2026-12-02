"""Buat musik latar instrumental (420 detik) dan efek suara sederhana tanpa aset luar.
Butuh: pip install numpy
Output: public/audio/music.wav dan public/sfx/{pop,whoosh,ding,tick,sparkle}.wav
"""
import random
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
SR = 22050
(ROOT / "public/audio").mkdir(parents=True, exist_ok=True)
(ROOT / "public/sfx").mkdir(parents=True, exist_ok=True)


def write(path, data):
    pcm = (np.clip(data, -1, 1) * 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def tone(freq, dur, amp=1.0, decay=6.0):
    n = int(SR * dur)
    t = np.arange(n) / SR
    env = np.exp(-t * decay) * np.minimum(1, t / 0.004)
    w = (
        np.sin(2 * np.pi * freq * t)
        + 0.35 * np.sin(2 * np.pi * 2 * freq * t) * np.exp(-t * 10)
        + 0.15 * np.sin(2 * np.pi * 3 * freq * t) * np.exp(-t * 14)
    )
    return amp * env * w


def note(m):
    return 440.0 * 2 ** ((m - 69) / 12)


# ---------------- musik ----------------
BPM, DUR = 112, 420.0
BEAT = 60 / BPM
buf = np.zeros(int(SR * (DUR + 3)))


def add(t0, sig):
    i = int(t0 * SR)
    j = min(len(buf), i + len(sig))
    if i < j:
        buf[i:j] += sig[: j - i]


chords = [(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [53, 57, 60]), (43, [55, 59, 62])]  # C Am F G
pent = [72, 74, 76, 79, 81, 84]
rng = random.Random(7)
rs = np.random.RandomState(3)
bar, t = 0, 0.0
while t < DUR - 6:
    bass, tri = chords[bar % 4]
    add(t, tone(note(bass), BEAT * 1.8, 0.55))
    add(t + 2 * BEAT, tone(note(bass), BEAT * 1.8, 0.45))
    arp = [tri[0], tri[1], tri[2], tri[1] + 12, tri[2], tri[1], tri[0] + 12, tri[1]]
    for k in range(8):
        add(t + k * BEAT / 2, tone(note(arp[k]), BEAT * 0.9, 0.32))
        add(t + k * BEAT / 2, rs.randn(int(SR * 0.03)) * (0.05 if k % 2 else 0.025))
    if (bar // 4) % 2 == 1:  # bagian melodi tiap 4 bar bergantian
        for k in range(4):
            if rng.random() < 0.75:
                add(t + k * BEAT, tone(note(rng.choice(pent)), BEAT * 0.9, 0.3, decay=4.0))
    bar += 1
    t += 4 * BEAT
# akhir: akor C panjang
for m in (60, 64, 67, 72):
    add(DUR - 6.5, tone(note(m), 6.0, 0.28, decay=0.8))
buf = buf[: int(SR * DUR)]
buf = buf / np.max(np.abs(buf)) * 0.6
buf[: SR * 2] *= np.linspace(0, 1, SR * 2)
buf[-SR * 6 :] *= np.linspace(1, 0, SR * 6)
write(ROOT / "public/audio/music.wav", buf)


# ---------------- sfx ----------------
def sweep(f0, f1, d):
    n = int(SR * d)
    f = np.linspace(f0, f1, n)
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def fade(n, p=25.0):
    return np.exp(-np.arange(n) / SR * p)


n = int(SR * 0.16)
write(ROOT / "public/sfx/pop.wav", sweep(350, 900, 0.16) * fade(n, 22) * 0.9)

n = int(SR * 0.7)
noise = np.convolve(rs.randn(n), np.ones(40) / 40, "same")
write(ROOT / "public/sfx/whoosh.wav", noise * np.sin(np.pi * np.arange(n) / n) ** 2 * 3.0)

write(ROOT / "public/sfx/ding.wav", tone(1318, 0.9, 0.6, 5) + tone(2637, 0.9, 0.25, 7))
write(ROOT / "public/sfx/tick.wav", tone(1800, 0.06, 0.8, 60))
sp = np.zeros(int(SR * 0.7))
for i, m in enumerate((84, 88, 91, 96)):
    s = tone(note(m), 0.25, 0.5, 12)
    a = int(i * 0.07 * SR)
    sp[a : a + len(s)] += s[: len(sp) - a]
write(ROOT / "public/sfx/sparkle.wav", sp)
print("OK: music.wav + sfx dibuat")
