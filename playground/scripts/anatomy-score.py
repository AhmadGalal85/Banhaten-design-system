"""The score for Anatomy: every pixel that counts up on screen makes one tick.

Run python playground/scripts/anatomy-score.py with NumPy and SciPy. The output is a
25 s, 48 kHz stereo WAV. Everything is synthesized. The cue times match blueprint.tsx,
card.ts and camera.ts in playground/src/film/anatomy.
"""
from pathlib import Path

import numpy as np
from numpy import exp, pi, sin
from scipy import signal
from scipy.io import wavfile

SR = 48_000
N = 25 * SR
OUT = Path(__file__).resolve().parents[2] / "output/anatomy/score.wav"
random = np.random.default_rng(16_12_8)
dry, room, hall = (np.zeros((N, 2)) for _ in range(3))


def time(length):
    return np.arange(round(SR * length)) / SR


def pitch(midi):
    return 440 * 2 ** ((midi - 69) / 12)


def band(x, lo, hi):
    return signal.sosfilt(signal.butter(2, [lo, hi], fs=SR, btype="bandpass", output="sos"), x, axis=0)


def dust(t, lo, hi):
    x = band(random.standard_normal(len(t)), lo, hi)
    return x / x.std()


def put(at, wave, gain, pan=0, small=.12, large=0):
    first = round(SR * at)
    last = min(first + len(wave), N)
    if first < 0 or first >= last:
        return
    angle = pi * (1 + np.asarray(pan)) / 4
    x = np.asarray(wave)[:, None] * gain * np.column_stack([np.cos(angle) * np.ones(len(wave)), sin(angle) * np.ones(len(wave))])
    x = x[:last - first]
    fade = min(len(x), 144)
    x[-fade:] *= np.linspace(1, 0, fade)[:, None]
    dry[first:last] += x
    room[first:last] += x * small
    hall[first:last] += x * large


def tick(at, note, gain, pan=0):
    """A drafting-pen tick: a hard contact and a very short tuned body."""
    t = time(.07)
    p = 2 * pi * pitch(note) * t
    x = (sin(p) + .4 * sin(2.76 * p)) * exp(-95 * t) + .55 * dust(t, 2600, 11000) * exp(-420 * t)
    put(at, x * (1 - exp(-4000 * t)), gain, pan, .2)


def key(at, gain, pan=0):
    t = time(.06)
    f = random.uniform(330, 420)
    x = .8 * sin(2 * pi * f * t) * exp(-110 * t) + .7 * dust(t, 1400, 6500) * exp(-260 * t)
    put(at, x * (1 - exp(-2500 * t)), gain, pan, .16)


def glass(at, note, gain, pan=0, decay=.5):
    t = time(5 * decay)
    p = 2 * pi * pitch(note) * t
    x = (.67 * sin(p) + .33 * sin(1.0028 * p)) * exp(-t / decay)
    for ratio, level, speed in [(2.003, .24, 2.4), (2.76, .1, 5), (4.31, .09, 9)]:
        x += level * sin(p * ratio) * exp(-t * speed / decay)
    put(at, x * (1 - exp(-700 * t)), gain, pan, .18, .5)


def air(at, duration, gain, start=0, finish=0):
    """The camera moving across the sheet."""
    t = time(duration)
    u = t / duration
    pan = start + (finish - start) * (.5 - .5 * np.cos(pi * u))
    x = dust(t, 160, 700) + .5 * dust(t, 700, 2600) * sin(pi * u) + .14 * dust(t, 3500, 10000) * sin(pi * u) ** 3
    put(at, x * sin(pi * u) ** 2, gain, pan, .3, .22)


def thud(at, gain):
    t = time(.8)
    p = 2 * pi * (44 * t - 2.1 * exp(-40 * t))
    put(at, np.tanh(1.5 * sin(p)) * exp(-t / .16) * (1 - exp(-900 * t)), gain, 0, .05, .08)


def pad(at, duration, notes, gain):
    t = time(duration + 1.6)
    env = np.minimum(1, t / .9) * np.where(t < duration, 1, np.maximum(0, 1 - (t - duration) / 1.6)) ** 1.5
    for i, note in enumerate(notes):
        for side in (-1, 1):
            p = 2 * pi * pitch(note + side * (.05 + .008 * i)) * t + .3 * sin(.9 * t + i)
            x = sin(p) + .34 * sin(2 * p) + .12 * sin(3 * p) * (1 + .5 * sin(.7 * t + side)) + .05 * sin(5 * p)
            put(at, x * env, gain / (1 + .16 * i), side * .6, .1, .3)


def eased(start, length, p):
    """When a count that eases over `length` seconds passes the fraction p."""
    u = np.linspace(0, 1, 2001)
    return start + length * np.interp(p, u ** 3 * (u * (u * 6 - 15) + 10), u)


def counted(start, length, pixels, note, gain=.055, pan=0, rise=7, step=1):
    for n in range(step, pixels + 1, step):
        p = n / pixels
        tick(eased(start, length, min(p, .9995)), note + rise * p, gain * (.55 + .45 * p), pan)


def typed(start, speed, text, gain=.05, pan=0):
    for i, letter in enumerate(text, start=1):
        if letter != " ":
            key(start + i / speed, gain * random.uniform(.75, 1.1), pan)


# D major with an open ninth. The harmony moves only when the camera does.
for at, duration, notes in [
    (0, 1.6, [50, 57, 62, 66, 69]), (1.7, 3.2, [47, 54, 61, 62, 66]), (4.9, 3.1, [43, 50, 57, 62, 66]),
    (8.0, 2.1, [45, 52, 59, 61, 64]), (10.1, 3.7, [47, 54, 57, 62, 66]), (13.8, 3.2, [43, 50, 59, 62, 69]),
    (17.0, 2.9, [45, 52, 57, 62, 64]), (19.9, 2.6, [43, 50, 57, 62, 66]), (22.5, 1.5, [50, 57, 62, 66, 76]),
]:
    pad(at, duration, notes, .0095)
    thud(at + .02, .17 if at else .08)

# A quiet pulse keeps time between the cues.
for i in range(5, 45):
    at = i * .5
    t = time(.3)
    p = 2 * pi * pitch(38 if i % 4 < 2 else 45) * t
    put(at, (sin(p) + .3 * sin(2 * p)) * exp(-t / .07) * (1 - exp(-500 * t)), .045 if i % 2 else .07, 0, .06)
    if i % 2:
        t = time(.05)
        put(at, dust(t, 7000, 15000) * exp(-90 * t), .014, .3)

# Camera moves and the two wipes.
air(.65, 1.3, .06, -.8, .8)
for at, duration, a, b in [(1.75, 1.35, .4, -.3), (4.85, 1.25, -.2, .2), (8, 1.1, -.6, .6), (10.05, 1.15, .6, -.5),
                           (13.75, 1.2, -.4, .5), (16.95, 1.15, .5, -.5), (18.35, 1.1, -.4, .5), (19.75, 1.55, .3, 0)]:
    air(at, duration, .043, a, b)
air(22.05, 1.3, .06, -.8, .8)

# Radius, padding, line height.
counted(3.2, 1.15, 16, 78, .085, -.2)
glass(4.3, 81, .1, -.2)
counted(5.35, .95, 20, 74, .06, -.35)
counted(5.38, .95, 20, 79, .04, .2)
glass(6.22, 78, .085, -.1)
typed(6.5, 15, "Upcoming call", .062)
counted(7.25, .6, 24, 83, .024, .4, step=2)

# Badge.
for i, note in enumerate([74, 78, 81, 86]):
    tick(8.76 + .07 * i, note, .06, .3)
glass(9.05, 86, .085, .25, .35)
typed(9.35, 18, "In 15 min", .055, .2)

# Host row: gap, box, radius, inner padding, avatar.
counted(10.2, .6, 16, 72, .045, .1)
counted(10.45, .85, 66, 67, .026, 0, 12, 4)
counted(11.2, .6, 12, 79, .07, -.4)
glass(11.75, 78, .085, -.35)
counted(11.65, .75, 40, 74, .035, -.1, 12, 2)
glass(12.35, 74, .1, -.1)
glass(12.37, 81, .06, .1)
typed(12.2, 20, "Menna Hassan", .05, .1)
typed(12.65, 30, "Host · Engineering manager", .032, .25)

# Details: gap, box, radius, rows, guests.
counted(14, .6, 16, 72, .04, -.2)
counted(14.05, .8, 128, 66, .024, .1, 14, 8)
counted(14.7, .55, 12, 79, .055, -.4)
glass(15.2, 74, .07, -.3)
for i, (term, value) in enumerate([("Date", "Mon 8 Mar"), ("Time", "11:00 AM (GMT+2)"), ("Where", "Google Meet"), ("Guests", "")]):
    typed(14.95 + .17 * i, 26, term, .03, -.35)
    typed(15.2 + .17 * i, 26, value, .03, .35)
for i, note in enumerate([74, 76, 78, 81, 83, 86, 88]):
    glass(15.98 + .075 * i, note, .062, -.3 + .1 * i, .22)

# Buttons: gap, height, radius, icons, label.
counted(17.15, .6, 16, 72, .04, -.3)
counted(17.4, .6, 36, 67, .038, -.2, 12, 2)
thud(17.9, .26)
counted(17.95, .5, 8, 79, .075, -.4)
glass(18.42, 81, .1, -.35)
for i in range(7):
    tick(18.14 + .1 * i, 88 + i % 3, .024, 0)
typed(18.6, 18, "Join call", .052, .1)
counted(18.85, .7, 36, 72, .03, .4, 12, 3)
counted(19.15, .45, 8, 81, .05, .45)
for i in range(6):
    tick(19.3 + .1 * i, 90 + i % 3, .02, .4)

# Every guide at once, then the lights.
for i, note in enumerate([62, 66, 69, 74, 78, 81, 86, 90]):
    glass(20.45 + .07 * i, note, .055, -.6 + .17 * i, .6)
for i, note in enumerate([74, 78, 81, 86]):
    glass(22.95 + .09 * i, note, [.09, .08, .09, .12][i], -.3 + .2 * i, .55)

mix = dry
for bus, length, decay, cutoff in [(room, .6, .09, 6500), (hall, 2.6, .55, 4800)]:
    t = time(length)
    for channel in (0, 1):
        ir = dust(t, 300, cutoff) * exp(-t / decay) * np.clip((t - .012) / .02, 0, 1)
        ir *= .8 / np.linalg.norm(ir)
        mix[:, channel] += signal.fftconvolve(bus[:, channel], ir)[:N]
mix = band(mix, 28, 18_500)
# Ticks may peak well above the pad. Only the tallest ones reach the soft limiter.
mix *= .14 / np.sqrt(np.mean(mix ** 2))
master = .86 * np.tanh(mix / .86)
master[:480] *= np.linspace(0, 1, 480)[:, None]
master[-SR:] *= np.cos(np.linspace(0, pi / 2, SR))[:, None] ** 2
OUT.parent.mkdir(parents=True, exist_ok=True)
wavfile.write(OUT, SR, np.rint(np.clip(master, -.98, .98) * 32767).astype(np.int16))
print(OUT)
