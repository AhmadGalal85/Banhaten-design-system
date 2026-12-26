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
// Attack is in seconds. Cutoff (Hz) and decay (per second) shape the contact
// noise separately from the sustained body and its upper resonance.
const materials = {
  key:     { body: 0.32, ring: 0.14, partial: 2.67, bend: 0.08,  attack: 0.0009, contact: 2.5,  cutoff: 2900, decay: 160 },
  felt:    { body: 0.74, ring: 0.11, partial: 2.82, bend: 0.28,  attack: 0.0024, contact: 5.6,  cutoff: 1080, decay: 48 },
  wood:    { body: 0.84, ring: 0.23, partial: 2.31, bend: 0.14,  attack: 0.0016, contact: 4.1,  cutoff: 1790, decay: 87 },
  ceramic: { body: 1,    ring: 0.16, partial: 2.04, bend: 0.014, attack: 0.006,  contact: 1.45, cutoff: 2250, decay: 84 },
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
  press: [strike("wood", 348, 47, 0.19), strike("felt", 215, 58, 0.125, 4)],
  check: [strike("wood", 520, 47, 0.18), strike("ceramic", 776, 98, 0.092, 14)],
  uncheck: [strike("felt", 475, 33, 0.12), strike("wood", 346, 65, 0.18, 10)],
  switchOn: [strike("key", 510, 24, 0.18), strike("wood", 540, 62, 0.165, 26), strike("key", 1040, 22, 0.085, 28)],
  switchOff: [strike("key", 730, 21, 0.145), strike("felt", 263, 70, 0.17, 24), strike("key", 422, 30, 0.14, 25)],
  select: [strike("wood", 584, 59, 0.167), strike("wood", 292, 78, 0.117, 3)],
  slider: [strike("wood", 548, 20, 0.078), strike("key", 940, 23, 0.108)],

  type: [strike("key", 670, 24, 0.12), strike("wood", 268, 39, 0.064, 2), strike("key", 1070, 16, 0.044, 13)],
  erase: [strike("key", 417, 31, 0.12), strike("felt", 220, 46, 0.095, 6)],
  remove: [strike("wood", 405, 45, 0.155), strike("felt", 242, 74, 0.17, 22)],
  attach: [strike("wood", 286, 58, 0.14), strike("wood", 428, 66, 0.177, 24), strike("felt", 854, 34, 0.052, 27)],
  send: [strike("wood", 390, 76, 0.14), strike("ceramic", 783, 202, 0.133, 40)],

  open: [strike("wood", 330, 81, 0.13), strike("wood", 495, 107, 0.16, 28)],
  close: [strike("wood", 441, 61, 0.115), strike("wood", 294, 92, 0.163, 21)],
  expand: [strike("felt", 238, 86, 0.125), strike("wood", 318, 123, 0.156, 14)],
  collapse: [strike("wood", 318, 65, 0.135), strike("felt", 238, 96, 0.17, 12)],
  navigate: [strike("wood", 448, 61, 0.15), strike("felt", 599, 36, 0.07, 8)],

  success: [
    strike("ceramic", 493.88, 248, 0.154),
    strike("ceramic", 739.99, 276, 0.116, 68),
    strike("ceramic", 987.77, 362, 0.084, 143),
    strike("ceramic", 493.88, 318, 0.074, 146),
  ],
  info: [strike("ceramic", 659.25, 266, 0.135), strike("ceramic", 493.88, 203, 0.073, 25)],
  warning: [strike("wood", 392, 106, 0.173), strike("ceramic", 415.3, 236, 0.142, 109)],
  error: [strike("ceramic", 369.99, 176, 0.157), strike("wood", 246.94, 177, 0.186, 91)],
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
  // Vary the contact along a slider, keeping each position's preview repeatable.
  let seed = 1031 + (name === "slider" ? Math.round(position * 1000) : 0)
  for (const note of notes) {
    const material = materials[note.material]
    const start = frames(note.at)
    const size = frames(note.length)
    const hz = note.hz * 2 ** (pitch / 12)
    const attack = Math.min(size * 0.12, material.attack * sampleRate)
    // Two low-pass stages soften the contact without muffling the pitched body.
    const smoothing = 1 - Math.exp(-tau * material.cutoff / sampleRate)
    let contact = 0
    let filtered = 0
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
      contact += smoothing * (noise - contact)
      filtered += smoothing * (contact - filtered)
      const brush = filtered * texture * material.contact * Math.exp(-t * material.decay)
      let voice = material.body * body + brush
      if (emphasis !== "soft") {
        voice += material.ring * Math.sin(phase * material.partial) * (1 - progress) ** 3
      }
      if (emphasis === "full") {
        // A delayed, lower resonance adds weight without extending a rapid tick.
        const bloom = Math.max(0, t - 0.003)
        voice += 0.35 * Math.sin(tau * hz * 0.5 * bloom) * Math.min(1, bloom * 400)
        voice += 0.085 * Math.sin(phase * 3.01) * Math.exp(-t * 75)
      }
      samples[start + i] += note.level * envelope * voice
    }
  }
  return { samples, sampleRate }
}
