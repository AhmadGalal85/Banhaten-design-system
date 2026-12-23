"""Banhaten Pulse. Original 150 BPM stereo score, generated without samples."""
import json
from pathlib import Path

import numpy as np
from numpy import exp, pi, sin
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

ROOT = Path(__file__).resolve().parents[2]
cuts = json.loads((ROOT / "playground/src/film/pulse/cuts.json").read_text(encoding="utf8"))
cue = {name: beat for beat, name in cuts}
sr, beat = 48000, 60 / 150
mix = np.zeros((round(cue["end"] * beat * sr), 2))
send = np.zeros_like(mix)
rng = np.random.default_rng(74)


def time(seconds):
    return np.arange(round(sr * seconds)) / sr


def hz(note):
    return 440 * 2 ** ((note - 69) / 12)


def noise(t, low, high):
    filt = butter(2, (low, high), "bandpass", fs=sr, output="sos")
    x = sosfilt(filt, rng.standard_normal(len(t)))
    return x / x.std()


def play(at, x, gain, pan=0, echo=.08):
    start = round(at * beat * sr)
    n = min(len(x), len(mix) - start)
    pair = x[:n, None] * gain * np.sqrt([(1 - pan) / 2, (1 + pan) / 2])
    pair[:24] *= np.linspace(0, 1, 24)[:, None]
    pair[-480:] *= np.linspace(1, 0, 480)[:, None]
    mix[start:start+n] += pair
    send[start:start+n] += pair * echo


def kick(at, gain):
    t = time(.54)
    bend = 46*t + 2.7*(1-exp(-41*t)) + .54*(1-exp(-260*t))
    x = np.tanh(1.8 * sin(2*pi*bend)) * exp(-8*t)
    play(at, x + .2*noise(t, 2000, 6400)*exp(-290*t), gain, echo=0)


def clap(at, gain):
    t = time(.28)
    attack = sum(np.where(t >= s, exp(-120*(t-s)), 0) for s in (0, .009, .02))
    x = noise(t, 900, 9500) * (attack + .62*exp(-19*t))
    play(at, x + .7*sin(2*pi*196*t)*exp(-31*t), gain, echo=.17)


def bass(at, note, length):
    t = time(length * beat)
    phase = 2*pi*hz(note)*(t + .0018*(1-exp(-110*t)))
    x = sin(phase) + .36*sin(2*phase) + .2*sin(3*phase)
    play(at, np.tanh(x*1.5)*exp(-2*t)*(1-exp(-60*t)), .54, echo=0)


def chime(at, note, gain, pan=0, decay=5):
    t = time(min(2.8, 8/decay))
    phase = 2*pi*hz(note)*(t + .00032*(1-exp(-64*t)))
    x = sin(phase + 2.1*sin(phase*2.002)*exp(-18*t)) + .24*sin(phase*2.005)
    play(at, x * exp(-decay*t) * (1-exp(-900*t)), gain, pan, .38)


def chord(at, notes, duration, gain):
    t = time(duration*beat)
    env = (1-exp(-42*t)) * exp(-2.1*t) * np.minimum(1, (t[-1]-t)/.05)
    for i, note in enumerate(notes):
        phase = 2*pi*hz(note)*t
        x = sum(sin(phase*h + i)*exp(-3*(h-1)*t)/h for h in range(1, 8))
        play(at, env * (x + .5*sin(phase*1.006)), gain, (-1)**i*.52, .21)


# The same four notes open the specimen, break at the progress bar and resolve under the mark.
harmony = [(38, [53, 57, 60, 64]), (34, [53, 57, 62, 65]),
           (41, [57, 60, 64, 67]), (36, [55, 58, 62, 64])]
for bar in range(15):
    start = 4 * bar
    if start == cue["progress"]:
        continue
    root, notes = harmony[bar % 4]
    drop = start >= cue["surfaces"]
    chord(start, notes, 1.3 if drop else 3.6, .095)
    for offset in ([0, 1.5, 3.25] if drop else [0, 2.5]):
        kick(start + offset, .91 if offset == 0 else .69)
    bass(start + .22, root, 1.15)
    bass(start + 1.64, root, .75)
    bass(start + 2.7, root + (12 if bar % 2 else 7), .48)
    if drop:
        chord(start + 1.5, notes, .48, .09)
        chord(start + 2.75, notes, .8, .08)
    clap(start + 2, .23)
    if drop and bar % 2:
        kick(start + 2.75, .52)
        clap(start + 3.75, .08)
    for j in range(8):
        t = time(.14)
        play(start + j/2, noise(t, 7600, 15800)*exp(-t*(42 if j % 2 else 90)),
             .067 if j % 2 else .033, (-1)**j*.32)
    rhythm = [0, .75, 1.5, 2.5, 3, 3.5]
    melody = [2, 3, 1, 0, 1, 2]
    if drop and bar % 2:
        rhythm = [.25, .5, 1.25, 1.75, 2.75, 3.5]
        melody = [1, 2, 3, 2, 0, 1]
    for j, offset in enumerate(rhythm):
        pitch = notes[melody[j]] + 12
        if j < 4 or bar % 2:
            chime(start + offset, pitch, .19 if j < 3 else .13, (-1)**j*.29, 7 if j < 3 else 10)
        if drop and j in (1, 3):
            chime(start + offset, pitch + 12, .07, .42, 6)

for at, name in cuts[:-1]:
    # Tiny tuned transients lock the component cuts to the music.
    t = time(.08)
    play(at, (sin(2*pi*1050*t) + .42*noise(t, 2100, 7800))*exp(-95*t), .15, .17, .04)

for i in range(12):
    clap(16 + i/4, .033 + .007*i)
for start, length in [(12, 8), (22, 2), (36, 3), (56, 4)]:
    t = time(length * beat)
    play(start, noise(t, 1100, 9400)*(t/t[-1])**3, .1, echo=.27)
for i, pitch in enumerate([62, 65, 69, 76]):
    kick(cue["progress"] + i, .58)
    chime(cue["progress"] + i, pitch, .28, i*.2-.3, 5)

kick(60, .89)
chord(60, [53, 57, 60, 64], 4, .14)
for at, note in [(60, 69), (62, 72), (65, 76), (65.5, 81), (67, 77)]:
    chime(at, note, .28, decay=2.4)
chord(cue["signature"], [41, 53, 57, 60, 67], 6, .14)

# Crossed stereo echoes trail behind the short synthesizer notes.
for i in range(1, 7):
    lag = round(sr * .75 * beat * i)
    mix[lag:] += send[:-lag, ::-1 if i % 2 else 1] * .55**(i-1)
mix = np.tanh(1.45 * mix)
mix[-sr:] *= np.linspace(1, 0, sr)[:, None]
folder = ROOT / "output/pulse"
folder.mkdir(parents=True, exist_ok=True)
# Headroom for intersample peaks after AAC encoding.
wavfile.write(folder / "score.wav", sr, (mix * 17300 / np.max(abs(mix))).astype(np.int16))
