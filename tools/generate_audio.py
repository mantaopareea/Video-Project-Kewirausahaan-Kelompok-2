"""Generate suara narator (TTS) per scene dengan edge-tts, otomatis disesuaikan agar muat di durasi scene.

Pakai:  python tools/generate_audio.py            # semua scene
        python tools/generate_audio.py s03_passion # satu / beberapa scene saja
Butuh:  pip install edge-tts mutagen
"""
import asyncio
import json
import sys
from pathlib import Path

import edge_tts
from mutagen.mp3 import MP3

ROOT = Path(__file__).resolve().parent.parent
DATA = json.loads((ROOT / "src/data/timeline.json").read_text(encoding="utf-8"))
OUT = ROOT / "public/audio"
OUT.mkdir(parents=True, exist_ok=True)

LEAD, TAIL = 0.8, 0.6      # harus sama dengan LEAD/TAIL di src/timeline.ts
UPPER, LOWER = 0.95, 0.78  # target: durasi suara 78%-95% dari ruang yang tersedia


def fmt(rate: int) -> str:
    return f"{rate:+d}%"


async def synth(text, voice, rate, pitch, path):
    last = None
    for _ in range(3):
        try:
            await edge_tts.Communicate(text, voice, rate=fmt(rate), pitch=pitch).save(str(path))
            return MP3(str(path)).info.length
        except Exception as e:  # jaringan putus, dsb.
            last = e
            await asyncio.sleep(2)
    raise RuntimeError(f"edge-tts gagal: {last}")


async def fit(sc, nar):
    target = sc["duration"] - LEAD - TAIL
    path = OUT / f"{sc['id']}.mp3"
    off = nar["rateOffset"]

    async def run(r):
        return await synth(sc["text"], nar["voice"], r + off, nar["pitch"], path)

    d = await run(0)
    if d <= target * UPPER:
        if d >= target * LOWER:
            return 0, d, target
        slow = -min(12, int((1 - d / (target * LOWER)) * 100))  # perlambat sedikit
        d2 = await run(slow)
        if d2 <= target * UPPER:
            return slow, d2, target
        return 0, await run(0), target
    lo, hi = 0, 50  # terlalu panjang -> percepat (binary search)
    while hi - lo > 1:
        mid = (lo + hi) // 2
        if await run(mid) <= target * UPPER:
            hi = mid
        else:
            lo = mid
    d = await run(hi)
    return hi, d, target


async def main():
    only = set(sys.argv[1:])
    report = []
    for sc in DATA["scenes"]:
        if only and sc["id"] not in only:
            continue
        nar = DATA["narrators"][sc["narrator"]]
        rate, d, target = await fit(sc, nar)
        flag = "  <-- MASIH TERLALU PANJANG, perpanjang durasi scene / pendekkan teks" if d > target else ""
        print(f"{sc['id']:<16} {nar['name']:<24} rate {rate:+3d}%  suara {d:5.1f}s / ruang {target:5.1f}s{flag}")
        report.append({"id": sc["id"], "rate": rate, "audio_s": round(d, 2), "room_s": round(target, 2)})
    (OUT / "report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")


if __name__ == "__main__":
    asyncio.run(main())
