#!/usr/bin/env python3
"""Música de fondo propia (generada aquí, sin derechos de terceros) para los vídeos de TikTok.

Uso:
  python3 tools/video/musica.py ENTRADA.mp4 SALIDA.mp4 [estilo]
Estilos: calma (lo-fi tranquilo, por defecto), animo (más rápido y alegre), noche (grave y suave).
Genera una pista lo-fi (piano eléctrico, bajo, bombo, charles y ruido de vinilo) de la duración
del vídeo, con entrada y salida suaves, y la mezcla con el vídeo (que va en silencio).
"""
import sys, subprocess, json, wave, os, tempfile
import numpy as np
from scipy.signal import butter, lfilter

SR = 44100
ESTILOS = {
    # bpm, nota base (MIDI), progresión (grados en semitonos sobre la base con tipo de acorde)
    "calma": dict(bpm=78, base=57, prog=[(0, "m7"), (-4, "maj7"), (3, "maj7"), (-2, "7")], seed=1),
    "animo": dict(bpm=96, base=60, prog=[(0, "maj7"), (-3, "m7"), (5, "maj7"), (7, "7")], seed=2),
    "noche": dict(bpm=72, base=55, prog=[(0, "m7"), (5, "m7"), (-2, "maj7"), (3, "maj7")], seed=3),
}
ACORDES = {"m7": [0, 3, 7, 10], "maj7": [0, 4, 7, 11], "7": [0, 4, 7, 10]}


def f(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def lp(x, fc, order=2):
    b, a = butter(order, fc / (SR / 2), "low")
    return lfilter(b, a, x)


def hp(x, fc, order=2):
    b, a = butter(order, fc / (SR / 2), "high")
    return lfilter(b, a, x)


def epiano(freq, dur):
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 2.2) * (1 - np.exp(-t * 80))
    trem = 1 + 0.08 * np.sin(2 * np.pi * 4.5 * t)
    w = np.sin(2 * np.pi * freq * t) + 0.35 * np.sin(2 * np.pi * 2 * freq * t) * np.exp(-t * 4) + 0.12 * np.sin(2 * np.pi * 3 * freq * t) * np.exp(-t * 6)
    return w * env * trem


def bass(freq, dur):
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 1.5) * (1 - np.exp(-t * 60))
    return (np.sin(2 * np.pi * freq * t) + 0.2 * np.sin(2 * np.pi * 2 * freq * t)) * env


def kick():
    t = np.arange(int(0.35 * SR)) / SR
    fr = 50 + 90 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 9)


def hat(rng):
    n = int(0.06 * SR)
    t = np.arange(n) / SR
    return hp(rng.standard_normal(n), 7000) * np.exp(-t * 60)


def snare(rng):
    n = int(0.2 * SR)
    t = np.arange(n) / SR
    return (lp(hp(rng.standard_normal(n), 1500), 6000) * 0.6 + 0.4 * np.sin(2 * np.pi * 190 * t)) * np.exp(-t * 18)


def pista(dur, estilo="calma"):
    e = ESTILOS.get(estilo, ESTILOS["calma"])
    rng = np.random.default_rng(e["seed"])
    beat = 60 / e["bpm"]
    total = int((dur + 2) * SR)
    mus, drm = np.zeros(total), np.zeros(total)

    def put(buf, x, at):
        i = int(at * SR)
        if i >= len(buf):
            return
        x = x[: len(buf) - i]
        buf[i : i + len(x)] += x

    bar = 4 * beat
    nb = int(dur / bar) + 2
    for b in range(nb):
        raiz, tipo = e["prog"][b % len(e["prog"])]
        notas = [e["base"] + raiz + iv for iv in ACORDES[tipo]]
        t0 = b * bar
        for k, n in enumerate(notas):  # acorde algo arpegiado, como tocado a mano
            put(mus, 0.16 * epiano(f(n), bar * 1.1), t0 + k * 0.025 + rng.uniform(0, 0.01))
        if b % 2 == 1:  # un adorno en el segundo compás
            put(mus, 0.10 * epiano(f(notas[-1] + 12), beat * 1.5), t0 + 2.5 * beat)
        put(mus, 0.32 * bass(f(e["base"] + raiz - 24), beat * 1.8), t0)
        put(mus, 0.25 * bass(f(e["base"] + raiz - 24), beat * 1.2), t0 + 2.5 * beat)
        for q in range(8):  # batería con swing
            sw = 0.06 * beat if q % 2 else 0
            at = t0 + q * beat / 2 + sw
            if q in (0, 5):
                put(drm, 0.55 * kick(), at)
            if q in (2, 6):
                put(drm, 0.22 * snare(rng), at)
            put(drm, (0.04 if q % 2 else 0.06) * hat(rng), at)

    mix = lp(mus, 3200) + lp(drm, 9000)
    crackle = np.zeros(total)
    idx = rng.integers(0, total, int(dur * 25))
    crackle[idx] = rng.uniform(-1, 1, len(idx))
    mix += 0.015 * lp(crackle, 4000) + 0.004 * lp(rng.standard_normal(total), 1200)
    mix = mix[: int(dur * SR)]
    n = len(mix)
    fade = np.ones(n)
    fi, fo = int(1.0 * SR), int(2.0 * SR)
    fade[:fi] = np.linspace(0, 1, fi)
    fade[-fo:] = np.linspace(1, 0, fo)
    mix *= fade
    mix /= max(1e-9, np.max(np.abs(mix))) / 0.8
    return np.stack([mix, np.roll(mix, int(0.012 * SR)) * 0.95], 1)


def duracion(path):
    out = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", path])
    return float(json.loads(out)["format"]["duration"])


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    src, dst = sys.argv[1], sys.argv[2]
    estilo = sys.argv[3] if len(sys.argv) > 3 else "calma"
    d = duracion(src)
    audio = (pista(d, estilo) * 32767).astype(np.int16)
    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, "m.wav")
        with wave.open(wav, "wb") as w:
            w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(audio.tobytes())
        subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-i", wav, "-map", "0:v", "-map", "1:a",
                               "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart", dst])
    print("ok", dst, f"{d:.1f} s", estilo)


if __name__ == "__main__":
    main()
