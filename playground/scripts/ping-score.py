"""The score and interaction sounds for Ping, 20 bars at 120 BPM.

Run python playground/scripts/ping-score.py with NumPy and SciPy. The output
is a 40 s, 48 kHz stereo WAV. All instruments, foley and spaces are synthesized.
"""
from pathlib import Path

import numpy as np
from numpy import exp, pi, sin
from scipy import signal
from scipy.io import wavfile

SR = 48_000
N = 40 * SR
OUT = Path(__file__).resolve().parents[2] / "output/ping/score.wav"
random = np.random.default_rng(375)
bed, percussion, effects, room, hall = (np.zeros((N, 2)) for _ in range(5))
pump = np.ones(N)


def time(length):
    return np.arange(round(SR * length)) / SR


def pitch(midi):
    return 440 * 2 ** ((midi - 69) / 12)


def band(x, lo, hi):
    return signal.sosfilt(signal.butter(2, [lo, hi], fs=SR, btype="bandpass", output="sos"), x, axis=0)


def dust(t, lo, hi):
    x = band(random.standard_normal(len(t)), lo, hi)
    return x / x.std()


def shape(t, hold, attack, tail):
    return (1 - exp(-t / attack)) * exp(-np.maximum(t - hold, 0) / tail)


def put(at, wave, gain, pan=0, space=.13, target=bed, long=False):
    first = round(SR * at)
    last = min(first + len(wave), N)
    if first >= last:
        return
    # Equal-power pan can also take an array for a moving sound.
    angle = pi * (1 + np.asarray(pan)) / 4
    x = np.asarray(wave)[:last-first, None] * gain
    x = x * np.column_stack([np.cos(angle), sin(angle)])[:last-first]
    length = min(len(x), 144)
    x[-length:] *= np.linspace(1, 0, length)[:, None]
    target[first:last] += x
    (hall if long else room)[first:last] += x * space


def glass(note, decay, bright):
    """A struck glass rim. Its two close fundamentals slowly beat together."""
    t = time(4.8 * decay)
    p = 2 * pi * pitch(note) * (t - .00042 * exp(-80 * t))
    x = (.67 * sin(p) + .33 * sin(1.0028 * p)) * exp(-t / decay)
    for ratio, level, speed in [(2.003, .28, 2.2), (2.72, .11, 5), (4.31, .13, 9), (6.65, .06, 16)]:
        x += bright * level * sin(p * ratio) * exp(-t * speed / decay)
    x += .33 * sin(p / 2) * exp(-t * 2.5 / decay)
    x += .1 * dust(t, 1100, 5200) * exp(-170 * t)
    return x * (1 - exp(-850 * t))


def ping(at, note, amp, side=0, decay=.245, bright=.75, echo=False):
    x = glass(note, decay, bright)
    put(at, x, amp, side, .41, effects, True)
    if echo:
        reflection = band(x, 350, 2600)
        for delay, level, pan in [(.375, .19, -.6), (.75, .085, .67)]:
            put(at + delay, reflection, amp * level, pan, .63, effects, True)


def pluck(at, note, amp, side, decay=.14):
    """A soft wooden mallet with a felted strike."""
    t = time(.07 + 6 * decay)
    p = 2 * pi * pitch(note) * (t - .00065 * exp(-60 * t))
    x = sin(p + .53 * sin(3.01 * p) * exp(-50 * t)) + .22 * sin(p * 2) * exp(-9 * t)
    x += .21 * sin(p * 3.985) * exp(-34 * t) + .14 * dust(t, 320, 4700) * exp(-91 * t)
    put(at, x * shape(t, .018, .0016, decay), amp, side, .28)


def switch(at, pan, frequency=540, gain=.20):
    # Contact, release. The return spring is smaller and higher pitched.
    for delay, amp, ratio in [(0, 1, 1), (.078, .63, 1.51)]:
        t = time(.12)
        p = 2 * pi * frequency * ratio * (t - .001 * exp(-160 * t))
        x = (sin(p) + .48 * sin(2.3 * p)) * exp(-83 * t)
        x += dust(t, 1000, 7200) * exp(-230 * t) * .93
        x += .56 * sin(p * .39) * exp(-63 * t)
        put(at + delay, x * (1 - exp(-3300 * t)), amp * gain, pan, .18, effects)


def air(at, duration, amount, start=0, finish=0, lift=True):
    """Filtered cloth sound that moves with the surface."""
    t = time(duration)
    u = t / duration
    for side in (-1, 1):
        high = u if lift else 1 - u
        x = dust(t, 190, 880) * (1 - .68 * high)
        x += .7 * dust(t, 820, 3500) * high + .23 * dust(t, 3800, 11600) * high**2
        motion = start + (finish - start) * (.5 - .5 * np.cos(pi * u))
        put(at - duration / 2, x * sin(pi * u)**3, amount, motion + side * .22, .23, effects)


def bass(at, note, sustain, level):
    t = time(sustain + .49)
    p = 2 * pi * pitch(note) * (t - .0018 * exp(-43 * t))
    x = sin(p) + .55 * sin(2 * p) + .21 * sin(3 * p)
    x += (.36 * sin(4 * p) + .19 * sin(5 * p) + .15 * sin(7 * p)) * exp(-13 * t)
    put(at, np.tanh(x * 1.41) * shape(t, sustain, .005, .061), level, space=.018)


def keys(at, notes, sustain, amp, wide=False):
    # Short stereo chord stabs alternate with gently detuned sustained chords.
    t = time(sustain + (1.87 if wide else .72))
    shape_env = shape(t, sustain, .147 if wide else .007, .326 if wide else .11)
    for i, note in enumerate(notes):
        for side in (-1, 1):
            p = 2 * pi * pitch(note + side * (.047 + i * .006)) * t
            p += .12 * sin(3.7 * t + i * .6)
            x = sin(p) + .32 * sin(2 * p) + .13 * sin(3 * p)
            color = .32 * sin(4 * p) + .17 * sin(5 * p) + .15 * sin(6 * p) + .12 * sin(7 * p)
            x += color * (.22 if wide else exp(-14 * t))
            put(at + i * .005, x * shape_env, amp / (1 + .13 * i), side * .63, .25, bed, wide)


def kick(at, amount):
    t = time(.58)
    p = 2 * pi * (48.8 * t - 2.23 * exp(-49 * t) - .38 * exp(-331 * t))
    x = np.tanh(1.7 * sin(p)) + .38 * dust(t, 700, 4800) * exp(-350 * t)
    put(at, x * shape(t, .016, .00048, .089), amount, 0, .02, percussion)
    i = round(at * SR)
    pump[i:i+len(t)] *= 1 - .62 * exp(-10 * t)


def clap(at, gain):
    t = time(.28)
    # Three closely spaced hand strikes. The third leaves a short air tail.
    for lag, pan in [(0, -.24), (.009, .23), (.018, 0)]:
        x = dust(t, 820, 4900) + dust(t, 4100, 10200) * .37
        x += .71 * sin(2 * pi * 214 * t) * exp(-21 * t)
        put(at + lag, x * shape(t, .001, .0004, .036 if lag > .01 else .006),
            gain, pan, .22, percussion)


def shaker(at, level, pan, length=.024):
    t = time(length * 6 + .012)
    x = dust(t, 6500, 14500) + .27 * dust(t, 3000, 5900)
    put(at, x * shape(t, .003, .0022, length), level, pan, .09, percussion)


# Bass notes and upper voicings. Two seconds per entry.
changes = {
    "a": (32, [51, 55, 60, 70]),   # Abmaj9
    "b": (34, [53, 56, 62, 67]),   # Bb13
    "c": (36, [51, 58, 62, 67]),   # Cm9
    "e": (39, [50, 55, 58, 65]),   # Ebmaj9
    "f": (41, [51, 56, 60, 67]),   # Fm9
    "g": (43, [53, 58, 62, 69]),   # Gm9
    "s": (34, [53, 56, 60, 63]),   # Bb9sus4
}

for bar, chord in enumerate("ceafs acge acs eafgb".replace(" ", ""), start=1):
    at = bar * 2
    root, upper = changes[chord]
    dance = 12 <= at < 18 or 26 <= at < 34
    pause = at in (10, 18, 24, 34)
    keys(at, upper, .7 if pause else 1.51, .029 if dance else .035, True)
    bass(at, root, .36 if dance else .78, .34 if dance else .29)
    if dance:
        for beat, note, length, gain in [(.75, root, .19, .29), (1.247, root+12, .12, .20),
                                          (1.639, root, .17, .26)]:
            bass(at + beat, note, length, gain)
        keys(at + .252, upper, .099, .064)
        keys(at + .882, upper, .073, .046)
        keys(at + 1.51, upper, .102, .046)
    elif not pause:
        bass(at + 1.252, root, .26, .235)
        keys(at + .748, upper, .127, .038)
    if dance:
        for i, intensity in enumerate([.68, .5, .6, .52]):
            kick(at + .5 * i, intensity)
        for beat in (.5, 1.5):
            clap(at + beat - .004, .105)
    else:
        kick(at, .46 if at < 12 else .58)
        if not pause:
            kick(at + (1.25 if at < 12 else 1), .4)
        if 4 <= at <= 8 or at in (20, 22):
            clap(at + 1.006, .069)
    for i in range(3 if pause else 8):
        if at < 4 or (at < 12 and i % 2 == 0):
            continue
        weight = 1 if dance else .64
        shaker(at + i * .25 + .004, (.049 if i % 2 else .019) * weight, -.27, .058 if i == 5 else .023)
        if dance and i in (1, 4, 6):
            shaker(at + i * .25 + .139, .025, .36, .012)
    if at in (4, 8, 12, 16, 20, 26, 30):
        for i, offset in enumerate([.385, .882, 1.76]):
            pluck(at + offset, upper[i], .099 if i == 1 else .074, .48 - .42 * i, .062)

# A single rim strike and its two reflections introduce the sound of the bell.
ping(.25, 79, .29, decay=.38, bright=1.1, echo=True)
switch(1.5, .06, 720)
ping(1.535, 70, .16, .1, .112)
air(1.94, .46, .029)
ping(2, 72, .27, decay=.294, echo=True)
ping(2.185, 75, .16, .17)
air(4, .68, .047, -.31, .35)
pluck(4, 67, .20, -.23)
pluck(4.25, 70, .149, .13)
ping(4.625, 77, .149, .31, echo=True)

# The two language cues trade a melodic figure and pan in opposite directions.
for at, side, notes in [(6.5, 1, [63, 67, 70]), (8.5, -1, [72, 68, 65])]:
    switch(at, -.36 * side, 570)
    air(at + .39, .62, .036, -.67 * side, .67 * side)
    for i, note in enumerate(notes):
        pluck(at + [.115, .25, .50][i], note, [.156, .124, .207][i], side * (i - 1) * .56)
switch(10.24, -.39, 720, .145)
switch(11.5, -.4, 485, .235)
air(11.89, .58, .053)
for at, note in [(12, 72), (12.15, 75), (12.376, 79)]:
    ping(at, note, .18, .12, .205, echo=note == 79)


def riff(at, notes, sign):
    for i, (offset, midi) in enumerate(notes):
        pluck(at + offset, midi, .188 if i % 3 == 0 else .145, sign * sin(i * 1.57) * .32)


hook = [(0, 67), (.387, 70), (.751, 75), (1.378, 72), (1.754, 70)]
riff(14, hook, 1)
riff(16, [(0, 67), (.395, 65), (.752, 62), (1.266, 65), (1.752, 67)], -1)
ping(18, 70, .21, -.22, echo=True)
for at, duration, direction, level in [(14, .83, 0, .028), (15.5, .58, 1, .045),
                                       (17, .74, -1, .052), (19, .48, 1, .032)]:
    air(at, duration, level, -.59 * direction, .59 * direction, lift=direction >= 0)
for i in range(3):
    switch(19 + .134 * i, .56 - i * .5, 322 + i * 99, .115)

# Ten palette changes. Wooden tones acquire a glass harmonic as the color rises.
for i, note in enumerate([60, 63, 67, 70, 67, 72, 75, 79, 75, 72]):
    at, pan = 20 + .5 * i, -.6 + 1.2 * i / 9
    pluck(at, note, .219, pan, .189)
    ping(at, note + 12, .033 + i * .007, pan, .111, .46)
    shaker(at, .041, pan)
switch(25.5, 0, 345, .24)
air(25.955, .54, .057)

# Widget wall. Downbeats trigger an octave reply to the first phrase.
riff(26, hook, -1)
riff(28, [(0, 72), (.255, 70), (.759, 67), (1.387, 63), (1.756, 67)], 1)
riff(30, [(0, 68), (.387, 72), (.751, 77), (1.27, 75), (1.754, 72)], -1)
riff(32, [(0, 70), (.395, 69), (.749, 67), (1.374, 65), (1.757, 62)], 1)
for i, note in enumerate([79, 75, 80, 77]):
    ping(26 + i * 2, note, .138, (-1)**i * .33, .238, echo=True)
air(34, 1.18, .057, lift=False)
ping(34, 74, .18, decay=.35, echo=True)

# Pull the overtones inward, leaving a breath before the three-note signature.
for i, note in enumerate([65, 68, 70, 74, 77]):
    at = 35.52 + .22 * i
    reverse = glass(note, .12, .71)[::-1]
    put(at - len(reverse) / SR, reverse, .152, (-1)**i * (.73 - .18 * i), .22, effects)
    pluck(at, note, .1, 0, .054)
air(36.23, .87, .047)
kick(37, .48)
bass(37, 39, 1.05, .302)
keys(37, [51, 55, 60, 65, 70], 1.16, .044, True)
for i, note in enumerate([67, 70, 75]):
    at = 37 + [0, .194, .50][i]
    pluck(at, note - 12, .19, -.09)
    ping(at, note, [.23, .21, .29][i], [0, -.13, .12][i], [.21, .24, .44][i], echo=i == 2)

# Diffuse early reflections for the tactile sounds and a longer, darker glass tail.
for bus, length, decay, cutoff in [(room, .93, .123, 6100), (hall, 2.9, .48, 4400)]:
    t = time(length)
    for channel in (0, 1):
        ir = dust(t, 320, cutoff) * exp(-t / decay) * np.clip((t - .021) / .02, 0, 1)
        ir *= .72 / np.linalg.norm(ir)
        for delay in [.019, .033, .053]:
            ir[round(SR * (delay + random.uniform(-.002, .002)))] += .25
        effects[:, channel] += signal.fftconvolve(bus[:, channel], ir)[:N]

mix = band(bed * pump[:, None] + percussion + effects, 27, 18_900)
master = .87 * np.tanh(mix * 1.59)
master[-SR:] *= np.cos(np.linspace(0, pi / 2, SR))[:, None] ** 2
OUT.parent.mkdir(parents=True, exist_ok=True)
wavfile.write(OUT, SR, np.rint(master * 32767).astype(np.int16))
print(OUT)
