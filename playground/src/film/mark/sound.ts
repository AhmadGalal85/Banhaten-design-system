export const sampleRate = 48_000
const samplesPerFrame = sampleRate / 30

/** One soft mallet stroke per cut. Preview and export share the same mono PCM. */
export function score(holds: readonly number[]): Float32Array {
  const mix = new Float32Array(holds.reduce((sum, frames) => sum + frames, 0) * samplesPerFrame)
  const steps = [0, 0, 2, 0, 5, 2, 0, -3]
  let start = 0
  for (const [i, frames] of holds.entries()) {
    const last = i === holds.length - 1
    const hz = 329.63 * 2 ** ((last ? 12 : steps[i % steps.length]) / 12)
    const decay = last ? 0.1 : 0.032 + Math.min(frames, 16) * 0.0012
    const level = last ? 0.45 : i % 4 === 0 ? 0.65 : 0.56
    const length = Math.min(mix.length - start, Math.round(8 * decay * sampleRate))

    for (let n = 0; n < length; n++) {
      const t = n / sampleRate
      // A brief pitch drop at contact, then the wood's higher modes die out first.
      const phase = 2 * Math.PI * hz * (t + 0.0016 * (1 - Math.exp(-220 * t)))
      const body = Math.sin(phase) + (last ? 0.56 : 0.24) * Math.sin(phase / 2)
      const tap = 0.35 * Math.sin(2.73 * phase) * Math.exp(-68 * t)
                + 0.16 * Math.sin(5.16 * phase) * Math.exp(-180 * t)
      const attack = 1 - Math.exp(-1200 * t)
      const release = Math.min(1, (length - n - 1) / (0.006 * sampleRate))
      mix[start + n] += level * attack * release * (body * Math.exp(-t / decay) + tap)
    }
    start += frames * samplesPerFrame
  }

  // Short holds can overlap. Keep headroom for AAC without compressing individual hits.
  const peak = mix.reduce((max, sample) => Math.max(max, Math.abs(sample)), 0)
  if (peak > 0.85) for (let i = 0; i < mix.length; i++) mix[i] *= 0.85 / peak
  return mix
}
