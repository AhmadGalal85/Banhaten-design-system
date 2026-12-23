"""Original Banhaten Signal stereo percussion track. One strike per picture cut."""
import json
from pathlib import Path

import numpy as np
from numpy import exp, pi, sin
from scipy import signal
from scipy.io import wavfile

ROOT = Path(__file__).resolve().parents[2]
CUES = json.loads((ROOT / "playground/src/film/signal/cuts.json").read_text(encoding="utf-8"))
SR = 48000
LENGTH = SR * 20
rng = np.random.default_rng(912)
main = np.zeros((LENGTH, 2))
space = np.zeros_like(main)


def clock(duration):
    return np.arange(round(duration * SR)) / SR


def noise(t, lo, hi):
    sos = signal.butter(2, [lo, hi], btype="bandpass", output="sos", fs=SR)
    x = signal.sosfilt(sos, rng.standard_normal(t.size))
    return x / x.std()


def place(start, audio, level, pan=0, room=.11):
    first = round(start * SR)
    n = min(len(audio), LENGTH - first)
    angle = (1 + pan) * pi / 4
    pair = level * audio[:n, None] * np.array([np.cos(angle), sin(angle)])
    pair[:26] *= np.linspace(0, 1, 26)[:, None]
    pair[-510:] *= np.linspace(1, 0, 510)[:, None]
    main[first:first+n] += pair
    space[first:first+n] += pair * room


def knock(at, f, strength, pan, decay):
    # Low hollow shell and a shorter, stiff rim. The head bends down on impact.
    t = clock(.61)
    phase = 2*pi*f*(t + .0029*(1-exp(-320*t)) + .0032*(1-exp(-55*t)))
    attack = (1-exp(-2600*t))
    shell = sin(phase) + .35*sin(phase*1.517+.12)*exp(-41*t)
    shell += .47*sin(phase*.501)*exp(-14*t)
    rim = .45*sin(phase*3.12+.24)*exp(-102*t)
    rim += .26*sin(phase*5.21)*exp(-152*t)
    stick = noise(t, 1300, 6500)*(.43*exp(-620*t)+.05*exp(-109*t))
    x = (shell * exp(-t/decay) + rim) * attack + stick
    place(at, x, strength, pan, .17)


def bottom(at, freq, level, length):
    t = clock(1.6)
    phase = 2*pi*(freq*t + 1.28*(1-exp(-95*t)) + .84*(1-exp(-19*t)))
    x = sin(phase) + .21*sin(phase*2)*exp(-6*t)
    place(at, x*(1-exp(-900*t))*exp(-t/length), level, room=.035)


def rush(start, duration, peak, level, reverse=False):
    t = clock(duration)
    u = t/duration
    env = np.where(u < peak, u/peak, (1-u)/(1-peak))
    for pan in [-.57, .57]:
        wind = noise(t, 450, 1850) + (.08 + .35*env)*noise(t, 2400, 8600)
        wind += 1.28*noise(t, 94, 420)
        place(start, wind*env**2, level, pan, .29)
    bend = 1-u if reverse else u
    place(start, sin(2*pi*(122*t+duration*170*bend**2))*env**3, level*1.2)


def ring(at, f, gain, pan=0, decay=.5):
    t = clock(2.6)
    a = 2*pi*f*t
    s = sin(a)+.39*sin(2.004*a)*exp(-4*t)+.17*sin(3.01*a)*exp(-16*t)
    place(at, s*(1-exp(-110*t))*exp(-t/decay), gain, pan, .38)


# The second roll answers the first a fourth higher. Widen the gaps and the
# resonance together, so the ear can follow each of the last few strikes.
reprise = next(i for i, (frame, _) in enumerate(CUES) if frame == 560)
for i, (frame, shot) in enumerate(CUES):
    at = frame / 60
    if shot == "lockup":
        rush(at-.08, .69, .48, .067)
        ring(at+.28, 293.665, .17, -.12, .45)
        ring(at+.33, 440, .098, .22, .55)
        ring(at+.39, 587.33, .067, -.27, .64)
        ring(at+.41, 1174.66, .032, .28, .45)
        break
    if shot == "resolve":
        knock(at, 146.83, .62, 0, .085)
        bottom(at, 55, .66, .2)
        continue
    second = i >= reprise
    j = i-reprise if second else i
    gap = (CUES[i+1][0]-frame)/60
    freqs = [293.665, 440, 293.665, 391.995] if second else [220, 329.63, 220, 293.665]
    f = freqs[j%4] * (1+.065*exp(-j/5))
    level = .59 if j%2 else .73
    if shot == "globe" or shot == "stream":
        f = 164.814 if second else 146.83
        level = .7
        rush(at+.04, gap+.04, .86, .044, True)
    knock(at, f, level, .13*(-1)**j, .034+.047*gap)
    if j%4 == 0 or shot in ("globe", "stream"):
        bottom(at, 73.416 if second else 55, .46, .061+.076*gap)
    if gap > .47:
        ring(at+.009, f*2, .042, -.28*(-1)**j, .19)
    if shot in ("people", "sheets", "glass", "cards", "matrix"):
        rush(at-.05, gap*.92, .35, .022)

# A short, diffuse stereo room. Preserve the silence ahead of the wordmark.
t = clock(1.18)
for side in range(2):
    response = noise(t, 220, 8400)*exp(-t*6.8)*(1-exp(-210*t))
    response /= np.linalg.norm(response)
    main[:, side] += signal.fftconvolve(space[:, side], response)[:LENGTH]
mix = np.tanh(main*1.78)
mix[-SR//2:] *= np.linspace(1, 0, SR//2)[:, None]
output = ROOT / "output/signal/score.wav"
output.parent.mkdir(exist_ok=True, parents=True)
wavfile.write(output, SR, (mix*(28200/np.max(np.abs(mix)))).astype(np.int16))
print(output)
