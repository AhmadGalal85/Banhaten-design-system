"use client"

import * as React from "react"

import { InteractionSoundContext, type InteractionSound } from "@/hooks/use-interaction-sound"
import { clamp, renderSound, type SoundEmphasis, type SoundOptions } from "./sound-synthesis"

export { renderSound }
export type { SoundEmphasis, SoundOptions, InteractionSound as SoundName }

export type SoundCues = Partial<Record<InteractionSound, SoundOptions | false>>
export type SoundProviderProps = {
  children: React.ReactNode
  /** Sound is opt-in. The application owns the user's preference. */
  enabled?: boolean
  volume?: number
  emphasis?: SoundEmphasis
  /** Set individual cues to false to silence them, or supply a custom mix. */
  cues?: SoundCues
  /** Disable built-in component feedback while keeping useSound available. */
  automatic?: boolean
  onPlay?: (name: InteractionSound, options: SoundOptions) => void
}

type PlaySound = (name: InteractionSound, options?: SoundOptions) => void
const SoundContext = React.createContext<PlaySound>(() => {})

/** Request a sound from the nearest provider. Safe to call in a silent tree. */
export function useSound() {
  return React.useContext(SoundContext)
}

// One audio graph per enabled boundary, created only on demand. No global
// event listeners or application state shared across React roots.
class SoundPlayer {
  private context?: AudioContext
  private output?: GainNode
  private last = new Map<InteractionSound, number>()
  private lastAction = -Infinity
  private fallback?: ReturnType<typeof setTimeout>
  private keystroke = 0
  private settings?: SoundProviderProps

  configure(props: SoundProviderProps) {
    this.settings = props
    if (!props.enabled || clamp(props.volume, 0, 1, 0.55) === 0) {
      this.stop()
    } else if (this.output) {
      this.output.gain.value = clamp(props.volume, 0, 1, 0.55)
    }
  }

  stop() {
    clearTimeout(this.fallback)
    this.last.clear()
    this.lastAction = -Infinity
    this.context?.close().catch(() => {})
    this.context = undefined
    this.output = undefined
  }

  dispose() {
    this.settings = undefined
    this.stop()
  }

  interaction = (name: InteractionSound, position?: number) => {
    if (this.settings?.automatic === false) return
    // Selection often closes a popup, and a button can immediately emit a
    // result. Let that more specific sound win over the generic response.
    if (name === "press" || name === "close") {
      if (performance.now() - this.lastAction < 60) return
      clearTimeout(this.fallback)
      this.fallback = setTimeout(() => this.play(name), 32)
    } else {
      this.play(name, position === undefined ? undefined : { position })
    }
  }

  play: PlaySound = (name, options) => {
    const settings = this.settings
    if (!settings?.enabled || typeof window === "undefined" || document.hidden) return
    const volume = clamp(settings.volume, 0, 1, 0.55)
    if (!volume || !window.AudioContext || navigator.userActivation?.hasBeenActive === false) return
    clearTimeout(this.fallback)
    const now = performance.now()
    this.lastAction = now
    const preset = settings.cues?.[name]
    if (preset === false) return
    const interval = name === "slider" ? 45 : name === "type" || name === "erase" ? 38 : 75
    if (now - (this.last.get(name) ?? -Infinity) < interval) return
    this.last.set(name, now)
    const mix = { emphasis: settings.emphasis ?? "medium", ...preset, ...options }

    try {
      if (!this.context || this.context.state === "closed") {
        this.context = new window.AudioContext({ latencyHint: "interactive" })
        this.output = this.context.createGain()
        this.output.gain.value = volume
        this.output.connect(this.context.destination)
      }
      const context = this.context
      const start = () => {
        // A blocked resume must never queue up stale sounds for the next tap.
        if (context !== this.context || !this.output || performance.now() - now > 200) return
        const { samples, sampleRate } = renderSound(name, mix)
        const buffer = context.createBuffer(1, samples.length, sampleRate)
        buffer.getChannelData(0).set(samples)
        const source = context.createBufferSource()
        source.buffer = buffer
        if (name === "type" || name === "erase") {
          // Small mechanical variations are independent of the input value.
          source.detune.value = [0, -49, 32, -17, 56][this.keystroke++ % 5]
        }
        source.connect(this.output)
        source.onended = () => source.disconnect()
        source.start()
        settings.onPlay?.(name, mix)
      }
      if (context.state === "running") start()
      else context.resume().then(start).catch(() => {})
    } catch {
      // A missing or restricted audio device must not break the interaction.
      this.stop()
    }
  }
}

export function SoundProvider(props: SoundProviderProps) {
  const [player] = React.useState(() => new SoundPlayer())
  React.useLayoutEffect(() => {
    player.configure(props)
  }, [player, props])
  React.useLayoutEffect(() => () => player.dispose(), [player])

  return (
    <SoundContext.Provider value={player.play}>
      <InteractionSoundContext.Provider value={props.enabled && props.automatic !== false ? player.interaction : null}>
        {props.children}
      </InteractionSoundContext.Provider>
    </SoundContext.Provider>
  )
}
