"""Render the original 30-bar Banhaten score at 120 bpm, including the UI sounds.

From the repository root, with NumPy and SciPy installed:
    python playground/scripts/banhaten-score.py
Writes output/banhaten/score.wav. All instruments and room responses are synthesized.
"""

from pathlib import Path

import numpy as np
from numpy import exp, pi, sin
from scipy import signal
from scipy.io import wavfile

SR = 48_000
LENGTH = 60 * SR
OUT = Path(__file__).resolve().parents[2] / "output/banhaten/score.wav"
rng = np.random.default_rng(1226)
music = np.zeros((LENGTH, 2), dtype=np.float32)
room, drums = np.zeros_like(music), np.zeros_like(music)
duck = np.ones(LENGTH, dtype=np.float32)


def clock(duration):
    return np.arange(round(duration * SR), dtype=np.float32) / SR


def filter_audio(x, band, kind="bandpass"):
    return signal.sosfilt(signal.butter(2, band, kind, fs=SR, output="sos"), x, axis=0)


def noise(t, low, high):
    x = filter_audio(rng.standard_normal(len(t)), [low, high])
    return x / np.std(x)


def mix(at, x, gain, pan=0, send=0.15, bus=music):
    start = round(at * SR)
    end = min(LENGTH, start + len(x))
    if start >= end:
        return
    angle = (pan + 1) * pi / 4
    stereo = x[:end-start, None] * (gain * np.array([np.cos(angle), sin(angle)]))
    bus[start:end] += stereo
    room[start:end] += stereo * send


def envelope(t, hold, attack, release):
    return (1 - exp(-t / attack)) * exp(-np.maximum(0, t - hold) / release)


def hz(note):
    return 440 * 2 ** ((note - 69) / 12)


def key(at, note, duration, gain, pan=0, string=False, echo=False):
    """The melody switches between a rounded electric tine and a pair of picked strings."""
    t = clock(duration + 0.86)
    phase = 2 * pi * hz(note) * t
    if string:
        # A slight slide into pitch, and two courses beating against each other.
        phase += 2 * pi * hz(note) * 0.0017 * exp(-t * 46)
        sound = np.zeros_like(t)
        for k in range(1, 13):
            partial = k * phase * (1 + 0.00011 * k * k)
            tone = sin(partial) + 0.52 * sin(partial * 1.003)
            sound += tone * (sin(k * 0.61) / k) * exp(-t * (1.5 + 0.26 * k**1.6))
        sound += 0.24 * noise(t, 1100, 5900) * exp(-t * 110)
        sound = np.tanh(sound * 1.35)
    else:
        tine = sin(phase * 2.003) * (1.4 * exp(-t * 15) + 0.2 * exp(-t * 3))
        sound = sin(phase + tine) + 0.22 * sin(phase * 2.002) * exp(-t * 3)
        sound += 0.11 * sin(phase * 6.83) * exp(-t * 30)
        sound += 0.10 * noise(t, 480, 3700) * exp(-t * 115)
        sound *= exp(-t * 2)
    sound *= envelope(t, duration, 0.002, 0.11)
    mix(at, sound, gain, pan, 0.45 if echo else 0.17)
    if echo:
        reflection = filter_audio(sound, [430, 3800])
        mix(at + 0.375, reflection, gain * 0.23, -0.55, 0.55)
        mix(at + 0.750, reflection, gain * 0.10, 0.60, 0.55)


def pad(at, notes, length, level):
    t = clock(length + 2.4)
    swell = envelope(t, length - 0.38, 0.39, 0.45)
    for i, note in enumerate(notes):
        for direction in (-1, 1):
            pitch = hz(note) * (1 + direction * rng.uniform(0.001, 0.004))
            phase = 2 * pi * pitch * t + rng.uniform(0, 2 * pi)
            phase += 0.25 * sin(t * rng.uniform(1.4, 4.8))
            tone = sin(phase) + 0.34 * sin(2 * phase) + 0.18 * sin(phase * 3)
            tone += 0.15 * sin(phase * 4) + 0.12 * sin(phase * 5) + 0.08 * sin(phase * 6)
            mix(at, tone * swell, level / (1 + 0.22*i), direction * 0.78, 0.4)


def bass(at, root, length, level):
    t = clock(length + 0.5)
    phase = 2 * pi * hz(root) * (t - 0.0003 * exp(-t * 42))
    core = sin(phase) + 0.46 * sin(phase * 2) + 0.2 * sin(phase * 3)
    core += 0.36 * sin(phase * 4) * exp(-t * 8)
    mix(at, np.tanh(1.35 * core) * envelope(t, length, 0.009, 0.07), level, send=0)


def kick(at, level):
    t = clock(0.48)
    body = sin(2*pi * (50*t - 2.1*exp(-t*51) - 0.28*exp(-t*280)))
    body += 0.54 * noise(t, 1200, 3900) * exp(-t*270)
    mix(at, np.tanh(body * 1.9) * exp(-t*12), level, send=0, bus=drums)
    start = round(SR * at)
    duck[start:start+len(t)] *= 1 - 0.67 * exp(-t * 11)


def click(at, level, pan, pitch):
    t = clock(0.095)
    body = sin(t*2*pi*pitch) + 0.4*sin(t*2*pi*pitch*2.7)
    body += 1.2 * noise(t, 1800, 7700) * exp(-t*180)
    mix(at, body * exp(-t*82), level, pan, 0.38, drums)


def snare(at, level):
    t = clock(0.40)
    snap = noise(t, 1300, 9500) * (exp(-t*29) + 0.5*exp(-abs(t-0.012)*300))
    snap += 1.5 * sin(2*pi*203*t - 0.6*exp(-t*55)) * exp(-t*38)
    mix(at, snap, level, send=0.22, bus=drums)
    click(at + 0.007, level * 0.5, 0.25, 780)


def sweep(at, length, level):
    # Air rises into the cut, followed by a short stereo wash.
    t = clock(length + 1.8)
    for side in (-1, 1):
        air = noise(t, 450, 2700) + 0.33 * noise(t, 3400, 13500)
        mix(at-length, air * exp(-abs(t-length)*4/length), level, side*0.8, 0.25)


# Bass note and five-voice voicings. Each entry in the sequence lasts one bar.
chords = {
    "A": [33, 52, 57, 61, 68, 71], "G": [32, 52, 59, 64, 66, 71],
    "F": [30, 49, 57, 64, 68, 73], "D": [38, 50, 57, 61, 66, 76],
    "B": [35, 54, 57, 62, 66, 73], "C": [37, 52, 56, 59, 64, 71],
    "E": [40, 52, 56, 61, 66, 71], "S": [40, 52, 57, 59, 66, 73],
    "H": [40, 52, 57, 61, 64, 71], "R": [33, 52, 57, 61, 66, 71],
}
sequence = "FDS AGFD BCDS DEFHS AGFD DEFC BCDS R".replace(" ", "")
for bar, chord in enumerate(sequence):
    start = 2 * bar
    root, *notes = chords[chord]
    full = 32 <= start < 46 or 48 <= start < 56
    breakbeat = start in (4, 20, 30, 44, 46, 54)
    pad(start, notes, 2.35 if start == 56 else 2, 0.05 if full else 0.038)
    if 48 <= start < 56:
        pad(start, [n + 12 for n in notes[1:4]], 2, 0.017)
    for i, note in enumerate(notes):
        key(start + 0.014*i, note, 1.55 if not breakbeat else 0.95, 0.069, (i-2)*0.19)
    bass(start, root, 0.63 if full else 1.39, 0.36 if full else 0.25)
    if full:
        bass(start + 0.75, root, 0.39, 0.27)
        if start != 44:
            bass(start + 1.25, root + 12, 0.16, 0.16)
        if not breakbeat:
            bass(start + 1.5, root, 0.29, 0.21)

    if 6 <= start < 56 and start != 46:
        kick(start, 0.72 if full else 0.58)
        if not breakbeat:
            kick(start + (0.75 if bar%2 else 1.25), 0.42)
        if full:
            snare(start + 0.507, 0.119)
            if not breakbeat:
                kick(start + 1.0, 0.59)
                snare(start + 1.509, 0.119)
        elif not breakbeat:
            snare(start + 1.01, 0.083)
        for i in range(2 if breakbeat else 8):
            t = clock(0.26)
            shaker = noise(t, 6600, 14800) * envelope(t, 0.006, 0.002, 0.025)
            mix(start + 0.25*i + rng.uniform(0, 0.011), shaker,
                (0.057 if i%2 else 0.024) * (1 if full else 0.66), (-1)**i*0.4, 0.10, drums)
            if full and i%2 and start >= 48:
                mix(start + 0.25*i + 0.136, shaker, 0.031, 0.4, 0.20, drums)

    if 14 <= start < 22 or full:
        for i, idx in enumerate([0, 2, 3, 1, 4, 3, 2, 1][:4 if breakbeat else 8]):
            key(start + 0.25*i + (0.012 if i%2 else 0), notes[idx], 0.10, 0.135 if i%3 == 0 else 0.09,
                sin(i*1.6)*0.55, string=True)


# Motifs are (offset in beats, MIDI pitch, length in beats). The two voices
# trade the same intervals across the stereo field in the direction sequence.
def phrase(start, melody, string=False, pan=0, level=0.154):
    for beat, note, length in melody:
        key(start+beat*0.5, note, 0.5*length, level if length >= 0.5 else level*0.62,
            pan, string=string, echo=True)


signature = [(0, 76, 1), (1.5, 71, 0.4), (2, 73, 1.8)]
answer = [(0, 69, 1.25), (1.5, 73, 0.6), (2.5, 71, 1.25)]
rise = [(0, 69, 0.75), (1, 71, 0.5), (1.5, 73, 0.8), (3, 76, 0.7)]
phrase(0.06, signature, True, 0.18)
phrase(2, answer, pan=-0.16)
phrase(4, [(0, 66, 1), (1.5, 68, 1)])
for start in (6, 32):
    phrase(start, signature, True)
    phrase(start+2, answer)
    phrase(start+4, [(0, 73, 1.25), (1.5, 76, 0.4), (2, 78, 1.4)], True)
    phrase(start+6, [(0, 76, 1.0), (1.5, 73, 0.8), (2.5, 69, 1.2)])
phrase(14, [(0, 66, 1.7), (3, 69, 0.7), (3.5, 68, 0.4), (4, 64, 2)])
phrase(18, rise, True)
phrase(20, [(0, 71, 1.5)])
phrase(22, rise, True, 0.38)
phrase(24, [(0, 76, 0.75), (1, 73, 0.5), (1.5, 71, 0.8), (3, 68, 0.7)], pan=-0.38)
phrase(26, [(0, 73, 0.6), (0.75, 76, 0.23), (1, 78, 1.2), (2.5, 76, 1.1)], True, 0.38)
phrase(28, signature, pan=-0.38)
phrase(30, [(0, 71, 1.4)], True)
phrase(40, rise, True)
phrase(42, [(0, 71, 1.4), (2, 68, 1.0)])
phrase(44, [(0, 76, 1.0), (1.5, 71, 0.4), (2, 61, 1.8)], True)
phrase(46, [(0, 64, 1.5)])
phrase(48, [(0, 78, 1.75), (2, 76, 0.5), (2.5, 73, 1.3)], True)
phrase(50, [(0, 71, 1.5), (1.5, 73, 0.5), (2.5, 76, 1.0)])
phrase(52, [(0, 78, 1.5), (1.5, 80, 0.4), (2, 81, 1.7)], True)
phrase(54, [(0, 76, 1.5), (1.5, 71, 0.6)])
phrase(56, signature, True)
phrase(57.5, [(0, 69, 2.2)], level=0.18)

for beat in (6, 14, 22, 32, 40, 48, 56):
    sweep(beat, 1.65 if beat in (32, 48) else 0.78, 0.043 if beat in (32, 48) else 0.029)
for beat in (0, 56):
    kick(beat + 0.02, 0.32)
for beat in (6, 8, 10, 12, 14, 16, 18, 20, 22, 23, 24, 25, 26, 28, 30, 32, 34, 36, 38):
    side = 0.5 if beat % 4 else -0.5
    click(beat, 0.13 if 22 <= beat <= 26 else 0.093, side, 1090)
    click(beat + 0.082, 0.070, side, 1660)
for i in range(10):
    click(40 + 0.2*i, 0.119, -0.67 + 0.15*i, 870 + 130*i)
sweep(45, 0.55, 0.026)
kick(45, 0.39)
click(45, 0.09, 0, 580)

# A short diffuse stereo room with three early reflections and a darker tail.
t = clock(2.4)
for ch in (0, 1):
    impulse = noise(t, 260, 5100) * exp(-t*3.4)
    impulse[t < 0.023] = 0
    impulse /= np.linalg.norm(impulse)
    for delay in (0.036, 0.057, 0.081):
        impulse[round((delay + rng.uniform(-0.004, 0.004))*SR)] += 0.24
    music[:, ch] += signal.fftconvolve(room[:, ch], impulse)[:LENGTH]

master = filter_audio(music * duck[:, None] + drums, 29, "highpass")
master = np.tanh(master * 1.19) * 0.90
master[-SR:] *= np.linspace(1, 0, SR)[:, None] ** 2
master[:240] *= np.linspace(0, 1, 240)[:, None]
OUT.parent.mkdir(exist_ok=True, parents=True)
wavfile.write(OUT, SR, np.round(master * 32767).astype(np.int16))
print(OUT)
