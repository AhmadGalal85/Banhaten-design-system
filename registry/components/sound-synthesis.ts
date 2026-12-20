import type { InteractionSound } from "@/hooks/use-interaction-sound"

export type SoundEmphasis = "soft" | "medium" | "full"

export type SoundOptions = {
  emphasis?: SoundEmphasis
  /** Shift the entire gesture in semitones, from -12 to 12. */
  pitch?: number
  /** Stretch the notes and spacing together, from 0.5 to 2. */
  duration?: number
  /** Amount of contact noise, from 0 to 1. */
  texture?: number
  /** Normalized slider value. */
  position?: number
}

// A key contact, a felt strike, a hollow wood knock and a pitched ceramic ring.
// The ratios describe resonances of the material, not additional melody notes.
const materials = {
  key:     { partial: 2.67, bend: 0.08, attack: 0.00035, contact: 1.35 },
  felt:    { partial: 2.82, bend: 0.48, attack: 0.0008, contact: 0.72 },
  wood:    { partial: 2.31, bend: 0.21, attack: 0.0014, contact: 0.32 },
  ceramic: { partial: 2.04, bend: 0.014, attack: 0.004, contact: 0.065 },
}

type Strike = {
  material: keyof typeof materials
  hz: number
  length: number
  level: number
  at: number
}

function strike(material: Strike["material"], hz: number, length: number, level: number, at = 0): Strike {
  return { material, hz, length, level, at }
}

const cues = {
  press: [strike("wood", 372, 59, 0.26), strike("felt", 215, 32, 0.12, 9)],
  check: [strike("wood", 565, 58, 0.22), strike("ceramic", 845, 81, 0.11, 17)],
  uncheck: [strike("felt", 524, 31, 0.13), strike("wood", 373, 68, 0.21, 12)],
  switchOn: [strike("key", 510, 24, 0.24), strike("wood", 593, 68, 0.21, 32), strike("key", 1240, 25, 0.12, 34)],
  switchOff: [strike("key", 855, 19, 0.17), strike("felt", 252, 73, 0.21, 29), strike("key", 422, 31, 0.19, 31)],
  select: [strike("wood", 633, 73, 0.25), strike("wood", 315, 63, 0.095, 4)],
  slider: [strike("wood", 630, 34, 0.15), strike("key", 1015, 16, 0.066)],
  type: [strike("key", 713, 25, 0.14), strike("wood", 227, 37, 0.06, 3), strike("key", 1202, 15, 0.05, 15)],
  erase: [strike("key", 417, 32, 0.14), strike("felt", 195, 45, 0.11, 10)],
  remove: [strike("wood", 405, 55, 0.22), strike("felt", 242, 59, 0.19, 34)],
  attach: [strike("wood", 286, 63, 0.17), strike("wood", 428, 74, 0.23, 29), strike("felt", 854, 38, 0.07, 34)],
  send: [strike("wood", 390, 89, 0.16), strike("ceramic", 783, 170, 0.19, 48)],
  open: [strike("wood", 330, 92, 0.17), strike("wood", 495, 109, 0.2, 37)],
  close: [strike("wood", 441, 76, 0.15), strike("wood", 294, 99, 0.19, 28)],
  expand: [strike("felt", 238, 71, 0.15), strike("wood", 318, 126, 0.2, 34)],
  collapse: [strike("wood", 318, 81, 0.17), strike("felt", 238, 90, 0.2, 33)],
  navigate: [strike("wood", 495, 72, 0.19), strike("felt", 659, 39, 0.09, 14)],
  success: [strike("ceramic", 493.88, 188, 0.2), strike("ceramic", 739.99, 200, 0.17, 74), strike("ceramic", 987.77, 325, 0.14, 138), strike("ceramic", 493.88, 297, 0.067, 141)],
  info: [strike("ceramic", 659.25, 223, 0.18), strike("ceramic", 493.88, 167, 0.09, 43)],
  warning: [strike("wood", 392, 131, 0.22), strike("ceramic", 415.3, 205, 0.17, 100)],
  error: [strike("ceramic", 369.99, 165, 0.2), strike("wood", 246.94, 234, 0.25, 95)],
} satisfies Record<InteractionSound, Strike[]>

const sampleRate = 24000
const tau = 2 * Math.PI

export function clamp(value: number | undefined, min: number, max: number, fallback: number) {
  return value !== undefined && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback
}

/** Render the same mono PCM used by the player, without needing an audio device. */
export function renderSound(name: InteractionSound, options: SoundOptions = {}) {
  const notes = cues[name]
  const scale = clamp(options.duration, 0.5, 2, 1)
  const position = clamp(options.position, 0, 1, 0.5)
  const pitch = clamp(options.pitch, -12, 12, 0) + (name === "slider" ? (position - 0.5) * 12 : 0)
  const texture = clamp(options.texture, 0, 1, 0.5)
  const emphasis = options.emphasis ?? "medium"
  const frames = (ms: number) => Math.round(ms * scale * sampleRate / 1000)
  const end = Math.max(...notes.map(({ at, length }) => frames(at) + frames(length)))
  const samples = new Float32Array(end)
  // Repeatable noise keeps a rendered waveform in sync with the sound.
  let seed = 1031
  for (const note of notes) {
    const material = materials[note.material]
    const start = frames(note.at)
    const size = frames(note.length)
    const hz = note.hz * 2 ** (pitch / 12)
    const attack = Math.min(size * 0.12, material.attack * sampleRate)
    let lastNoise = 0
    for (let i = 0; i < size; i++) {
      const t = i / sampleRate
      const progress = i / (size - 1)
      const onset = Math.min(1, i / attack)
      const envelope = onset * onset * (3 - 2 * onset) * (1 - progress) ** 3
      // The initial bend settles within a few milliseconds of contact.
      const phase = tau * hz * (t + material.bend * 0.004 * (1 - Math.exp(-t / 0.004)))
      const body = Math.sin(phase)
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      const noise = seed / 2147483648 - 1
      const brush = (noise + lastNoise) * texture * material.contact * Math.exp(-t * 240)
      lastNoise = noise
      let voice = (note.material === "key" ? body * 0.32 : body) + brush
      if (emphasis !== "soft") {
        voice += 0.27 * Math.sin(phase * material.partial) * (1 - progress) ** 2
      }
      if (emphasis === "full") {
        // A delayed, lower resonance adds weight without extending a rapid tick.
        const bloom = Math.max(0, t - 0.003)
        voice += 0.43 * Math.sin(tau * hz * 0.5 * bloom) * Math.min(1, bloom * 600)
        voice += 0.13 * Math.sin(phase * 3.01) * Math.exp(-t * 60)
      }
      samples[start + i] += note.level * envelope * voice
    }
  }
  return { samples, sampleRate }
}
