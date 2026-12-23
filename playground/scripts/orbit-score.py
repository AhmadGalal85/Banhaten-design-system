"""Banhaten Orbit. An original 15-bar score and interface sounds at 120 bpm."""
from pathlib import Path
import numpy as np
from numpy import exp, pi, sin
from scipy import signal
from scipy.io import wavfile

SR = 48000
size = SR * 30
out = Path(__file__).resolve().parents[2] / "output/orbit/score.wav"
rng = np.random.default_rng(1223)
dry, send = (np.zeros((size, 2)) for _ in range(2))


def clock(seconds):
    return np.arange(round(SR * seconds)) / SR


def hz(key):
    return 440 * 2 ** ((key - 69) / 12)


def noise(t, low, high):
    b = signal.butter(2, (low, high), btype="bandpass", output="sos", fs=SR)
    x = signal.sosfilt(b, rng.standard_normal(len(t)))
    return x / x.std()


def put(at, x, level, side=0, room=.12):
    start = round(at * SR)
    length = min(size - start, len(x))
    angle = (1 + side) * pi / 4
    stereo = x[:length, None] * np.array([np.cos(angle), sin(angle)]) * level
    fade = min(300, length)
    stereo[-fade:] *= np.linspace(1, 0, fade)[:, None]
    dry[start:start+length] += stereo
    send[start:start+length] += room * stereo


def note(at, key, gain=.27, tail=.18, pan=0, glass=False):
    t = clock(6 * tail)
    phase = 2 * pi * hz(key) * (t - .00048 * exp(-110 * t))
    core = sin(phase + .62 * sin(phase * 2.007) * exp(-47*t))
    # A felt mallet strikes hollow wood, then the rim keeps ringing.
    body = core + .38 * sin(phase*.5) * exp(-18*t)
    body += .34 * sin(phase*2.01) * exp(-3*t/tail)
    body += .21 * sin(phase*4.03) * exp(-58*t)
    body += .19 * noise(t, 700, 6200) * exp(-135*t)
    if glass:
        body += .41*sin(phase*1.003) + .24*sin(phase*2.716)*exp(-13*t)
    x = body * (1-exp(-880*t)) * exp(-t/tail)
    put(at, x, gain, pan, .38 if glass else .21)
    if glass:
        put(at+.375, x, gain*.14, -.61, .4)
        put(at+.75, x, gain*.074, .57, .4)


def low(at, key, dur=.36, gain=.29):
    t = clock(dur+.19)
    phase = 2*pi*hz(key)*(t - .0013*exp(-74*t))
    x = sin(phase) + .3*sin(phase*2)*exp(-5*t) + .17*sin(phase*3)*exp(-8*t)
    put(at, x*(1-exp(-150*t))*exp(-2.1*t-29*np.maximum(t-dur, 0)), gain, room=.03)


def kick(at, vol=.45):
    t = clock(.46)
    phase = 2*pi * (51*t - 3*exp(-31*t) - .49*exp(-530*t))
    put(at, np.tanh(sin(phase)*1.33)*(1-exp(-2200*t))*exp(-11*t), vol, room=.014)


def tick(at, level=.08, pan=.2, tone=850):
    t = clock(.087)
    s = noise(t, 1700, 11500)*exp(-130*t)
    s += (sin(2*pi*t*tone) + .41*sin(3*pi*t*tone))*exp(-100*t)
    put(at, s*(1-exp(-3300*t)), level, pan, .12)


def flick(at, level=.105):
    for i, delay in enumerate((0, .011, .021, .031)):
        t = clock(.23)
        s = .7*noise(t, 670, 4200)*exp(-t*(167 if i<3 else 28))
        s += .24*sin(2*pi*209*t)*exp(-50*t)
        put(at+delay, s*(1-exp(-1200*t)), level, (i-1.5)*.23, .22)


def breeze(at, dur, level, lo, hi, pan):
    t = clock(dur)
    put(at, noise(t, lo, hi)*sin(t*pi/dur)**2, level, pan, .38)


def chord(at, keys, length, gain):
    for i, key in enumerate(keys):
        t = clock(length+.95)
        phase = 2*pi*hz(key)*t
        s = .61*sin(phase) + .37*sin(phase*1.004) + .16*sin(phase*2.005)
        put(at+i*.013, s*(1-exp(-10*t))*exp(-.6*t-4*np.maximum(0, t-length)),
            gain, (i-1.5)*.31, .54)


# The opening button and palette share a four-note skipping figure.
for at, key in [(0, 74), (.25, 69), (.5, 72), (.75, 77), (1.25, 76), (1.75, 72),
                (2, 69), (2.125, 65), (2.25, 62), (2.5, 81), (3.5, 74), (4, 77), (4.5, 79)]:
    note(at, key, .29, .23 if at in (0, 2.5) else .125, .2*sin(at*7), at in (0, 2.5, 4.5))
for at in (.67, 1.145, 1.645, 2.42, 16.25, 25.93):
    tick(at, .16, -.1, 660)
    tick(at+.06, .11, .12, 1320)
breeze(2.27, 1.23, .044, 620, 2600, -.4)
breeze(2.66, .91, .03, 2200, 7800, .4)

# A restrained breakbeat. Drop out at the waterline and at the countdown.
for bar, root in enumerate([38, 34, 36, 38, 41, 36, 34, 38, 41, 36, 34, 33, 38]):
    b = 2 * bar
    if bar == 7 or bar == 12:
        continue
    for j in (0, .75, 1.5):
        if b+j > 23.25 or 13.25 < b+j < 15.5:
            continue
        kick(b+j, .36 if j == 0 else .235)
        low(b+j, root + (12 if j == .75 else 0), .42 if j == 0 else .17)
    if bar < 2:
        continue
    for j in (.5, 1.5):
        if b+j < 13.5 or 15.5 < b+j < 23.5:
            flick(b+j)
    for j in range(8):
        if 13.45 < b+j*.25 < 15.5 or b+j*.25 > 23.3:
            continue
        tick(b+j*.25+.014*(j%2), .026 if j%2==0 else .047, .4*(-1)**j, 5400-350*j)

for at, keys in [(5, [50,57,60,65]), (8, [53,60,64,69]), (11.5, [46,53,60,65]),
                 (13.5, [50,57,65,76]), (15.5, [53,57,64,72]), (17.5, [48,55,62,64]),
                 (19.5, [46,53,60,65]), (21.5, [45,52,55,62]), (26, [50,57,64,69])]:
    chord(at, keys, 1.7, .089 if at in (13.5,26) else .063)

# Rotating voices, keystrokes, four changes of ink.
for i, key in enumerate([77,81,84,81,77,74,72,69,72,74,77,81]):
    note(5+i*.25, key, .226 if not i%3 else .15, .159, .6*sin(i*pi/6), i%3==0)
for i in range(16):
    tick(8+.082*i, .088, .48*sin(i), 700+i*115)
for side, start in [(1,9.5),(-1,10.5)]:
    note(start, 69 if side==1 else 74, .22, .27, .24*side, True)
    for i in range(7 if side==1 else 5):
        tick(start+.084*(i+1), .085, side*.35, rng.uniform(490,1350))
for i, key in enumerate([69,72,76,81]):
    note(11.5+i*.5, key, .25, .174, -.36+i*.2)
    note(11.75+i*.5, key-5, .104, .112, .41)
breeze(13.03, .75, .053, 400, 2200, 0)
breeze(13.27, 2.42, .027, 530, 3600, -.53)
breeze(13.56, 2.06, .021, 1600, 5900, .53)
for at, key in [(13.5,86),(14.5,81),(15.25,76),(15.5,77),(16.5,81),(17,84)]:
    note(at, key, .22, .44, .27*sin(at*5), True)
for i, key in enumerate([74,77,76,72,70,74,77,81,84,81,77,72,69]):
    at = 17.5+i*.5 if i<4 else 19.5+(i-4)*.25
    note(at, key, .246, .18 if i<4 else .108, .3*(-1)**i)
    if i<4:
        breeze(at-.075, .206, .062, 820, 5800, .56*(-1)**i)

# Tile clatter, ratchet, launch, paper rustle, and the last ringing chord.
for i in range(58):
    tick(22.25+i*.019, rng.uniform(.015, .062), rng.uniform(-.8,.8),rng.uniform(280,1100))
note(23.5,62,.23,.39)
for i in range(22):
    x=i/22
    tick(23.68+1.61*(1-(1-x)**1.6), .06+.038*x, .45*sin(6.28*x), 350+1410*x*x)
breeze(24.46, 1.53, .052, 370, 3800, 0)
note(25.28,81,.2,.15)
kick(26,.58)
low(26,38,1.2,.47)
flick(26,.27)
for i in range(120):
    tick(26.01+1.81*rng.random()**2, rng.uniform(.008,.044), rng.uniform(-1,1),rng.uniform(600,5000))
for at, key in [(26,74),(26.13,77),(26.25,81),(26.5,86),(26.875,81),(27,86)]:
    note(at,key, .24, .78 if at==27 else .29, .2*sin(at*11),True)

# A short stereo room, a gentle soft knee and a clean tail.
t = clock(1.72)
for channel in range(2):
    response=noise(t,170,7900)*exp(-4.6*t)*(1-exp(-180*t))
    response/=np.linalg.norm(response)
    dry[:,channel]+=signal.fftconvolve(send[:,channel],response)[:size]
mix = np.tanh(1.6*dry)
mix[-SR:] *= np.linspace(1,0,SR)[:,None]
out.parent.mkdir(exist_ok=True,parents=True)
wavfile.write(out, SR, np.int16(mix / np.max(np.abs(mix)) * 28400))
print(out)
