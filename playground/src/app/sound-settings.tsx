import * as React from "react"

import {
  SoundProvider, type SoundCues, type SoundEmphasis, type SoundName, type SoundOptions,
  type SoundProviderProps,
} from "@/components/ui/sounds"

type Mix = Pick<SoundOptions, "pitch" | "duration" | "texture"> & { muted?: boolean }
type Preferences = {
  enabled: boolean
  emphasis: SoundEmphasis
  volume: number
  mixes: Partial<Record<SoundName, Mix>>
}

const storageKey = "banhaten-playground-sounds-v1"
const defaults: Preferences = { enabled: false, volume: 0.55, emphasis: "medium", mixes: {} }

function readPreferences(): Preferences {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null")
    if (!saved) return defaults
    const mixes: Preferences["mixes"] = {}
    for (const [name, value] of Object.entries(saved.mixes ?? {})) {
      if (!value || typeof value !== "object" || !/^[a-zA-Z]+$/.test(name)) continue
      const { pitch, duration, texture, muted } = value as Mix
      mixes[name as SoundName] = {
        pitch: Number.isFinite(pitch) ? pitch : undefined,
        duration: Number.isFinite(duration) ? duration : undefined,
        texture: Number.isFinite(texture) ? texture : undefined,
        muted: muted === true,
      }
    }
    return {
      enabled: saved.enabled === true,
      volume: Number.isFinite(saved.volume) ? Math.min(1, Math.max(0, saved.volume)) : defaults.volume,
      emphasis: saved.emphasis === "soft" || saved.emphasis === "full" ? saved.emphasis : "medium",
      mixes,
    }
  } catch {
    return defaults
  }
}

type Monitor = SoundProviderProps["onPlay"]
const SoundSettings = React.createContext<{
  settings: Preferences
  update: (change: Partial<Preferences>) => void
  cues: SoundCues
  monitor: React.MutableRefObject<Monitor>
} | null>(null)

export function useSoundSettings() {
  const value = React.useContext(SoundSettings)
  if (!value) throw new Error("Expected PlaygroundSounds")
  return value
}

export function PlaygroundSounds({ children }: { children: React.ReactNode }) {
  const [settings, set] = React.useState(readPreferences)
  const monitor = React.useRef<Monitor>(undefined)
  const update = (change: Partial<Preferences>) => set((current) => ({ ...current, ...change }))

  React.useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(settings))
    } catch {
      // In a restricted browser, use the preference for this visit.
    }
  }, [settings])

  const cues: SoundCues = {}
  for (const [name, mix] of Object.entries(settings.mixes)) {
    const { muted, ...options } = mix
    cues[name as SoundName] = muted ? false : options
  }

  return (
    <SoundSettings.Provider value={{ settings, update, cues, monitor }}>
      <SoundProvider
        enabled={settings.enabled}
        volume={settings.volume}
        emphasis={settings.emphasis}
        cues={cues}
        onPlay={(name, options) => monitor.current?.(name, options)}
      >
        {children}
      </SoundProvider>
    </SoundSettings.Provider>
  )
}
