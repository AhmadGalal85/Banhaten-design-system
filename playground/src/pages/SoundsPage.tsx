/// <reference types="vite/client" />

import * as React from "react"
import {
  CheckIcon,
  PlayArrowIcon,
  RestartAltIcon,
  TuneIcon,
  VolumeOffIcon,
  VolumeUpIcon,
} from "@/components/ui/icons"

import { Button } from "@/components/ui/button"
import { CheckboxField } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import {
  renderSound, SoundProvider, useSound, type SoundEmphasis, type SoundName, type SoundOptions,
} from "@/components/ui/sounds"
import { Toaster, toast } from "@/components/ui/toast"
import { Toggle, ToggleField } from "@/components/ui/toggle"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { useSoundSettings } from "../app/sound-settings"
import { SoundsDemo } from "../../../registry/examples/sounds-demo"
import demoCode from "../../../registry/examples/sounds-demo.tsx?raw"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const library = [
  { title: "Feedback", sounds: ["success", "info", "warning", "error"] },
  { title: "Controls", sounds: ["press", "slider", "select", "check", "uncheck", "switchOn", "switchOff"] },
  { title: "Editing", sounds: ["type", "erase", "attach", "remove", "send"] },
  { title: "Navigation", sounds: ["open", "close", "expand", "collapse", "navigate"] },
] as const satisfies readonly { title: string; sounds: readonly SoundName[] }[]

const labels: Record<SoundName, [string, string]> = {
  success: ["Success", "Saved changes or a completed task"],
  info: ["Information", "A new notification"],
  warning: ["Warning", "Something needs attention"],
  error: ["Error", "An action could not finish"],
  press: ["Press", "A button press"],
  slider: ["Slider", "Pitch rises with the slider value"],
  select: ["Select", "A choice in a list or calendar"],
  check: ["Check", "A checked box"],
  uncheck: ["Uncheck", "A cleared box"],
  switchOn: ["Switch on", "A setting turns on"],
  switchOff: ["Switch off", "A setting turns off"],
  type: ["Typing", "A short tap for each edit"],
  erase: ["Erase", "Backspace or Delete"],
  attach: ["Attach", "A file added to a draft or upload"],
  remove: ["Remove", "A tag or attachment removed"],
  send: ["Send", "A message leaves the composer"],
  open: ["Open", "A dropdown, popover or dialog opens"],
  close: ["Close", "A menu or dialog closes"],
  expand: ["Expand", "An accordion reveals its contents"],
  collapse: ["Collapse", "An accordion folds away"],
  navigate: ["Navigate", "A different tab, page or slide"],
}

type Sample = { name: SoundName; position?: number; take: number }
type Settings = ReturnType<typeof useSoundSettings>

function Waveform({ sample, options }: { sample: Sample; options: SoundOptions }) {
  const reduce = useReducedMotion()
  const flash = React.useRef<SVGPathElement>(null)
  const { path, ms } = React.useMemo(() => {
    const { samples, sampleRate } = renderSound(sample.name, options)
    const bars = 144
    const peaks = Array.from({ length: bars }, (_, index) => {
      const from = Math.floor(index * samples.length / bars)
      const to = Math.floor((index + 1) * samples.length / bars)
      let peak = 0
      for (let i = from; i < to; i++) peak = Math.max(peak, Math.abs(samples[i]))
      return peak
    })
    const max = Math.max(...peaks)
    const path = peaks.map((peak, i) => {
      const h = 1 + 36 * (peak / max) ** 0.64
      return `M${i * 5 + 2.5} ${40 - h}V${40 + h}`
    }).join("")
    return { path, ms: Math.round(samples.length * 1000 / sampleRate) }
  }, [sample.name, options])

  React.useEffect(() => {
    if (!sample.take || reduce) return
    const animation = flash.current?.animate?.([
      { clipPath: "inset(0 100% 0 0)", opacity: 1 },
      { clipPath: "inset(0 0 0 0)", opacity: 1, offset: ms / (ms + 220) },
      { clipPath: "inset(0 0 0 0)", opacity: 0 },
    ], { duration: ms + 220 })
    return () => animation?.cancel()
  }, [sample.take, reduce])

  return (
    <div className="grid gap-1.5" dir="ltr">
      <svg aria-hidden="true" className="h-20 w-full" viewBox="0 0 720 80" preserveAspectRatio="none">
        <path d="M180 0v80M360 0v80M540 0v80" stroke="var(--bh-gray-dark-400)" strokeDasharray="2 4" />
        <g fill="none" strokeWidth="2.8" strokeLinecap="round">
          <path d={path} stroke="var(--bh-aqua-200)" />
          <path ref={flash} d={path} stroke="var(--bh-base-white)" opacity="0" />
        </g>
      </svg>
      <div className="flex justify-between font-mono text-xs text-[var(--bh-gray-dark-800)]">
        <span>0 ms</span>
        <span>{ms} ms</span>
      </div>
    </div>
  )
}

function SettingSlider({ label, value, min = 0, max = 100, suffix = "%", onValue, step = 1 }: {
  label: string
  value: number
  min?: number
  max?: number
  suffix?: string
  onValue: (value: number) => void
  step?: number
}) {
  const display = `${value}${suffix}`
  return (
    <div className="grid min-w-0 gap-2 text-sm">
      <div className="flex justify-between gap-3">
        <span className="font-medium">{label}</span>
        <span className="text-muted-foreground tabular-nums" dir="ltr">{display}</span>
      </div>
      <Slider
        ariaLabels={[label]}
        ariaValueText={display}
        className="min-w-0 [--bh-slider-width:100%]"
        min={min}
        max={max}
        step={step}
        size="sm"
        value={[value]}
        onValueChange={([v]) => onValue(v)}
      />
    </div>
  )
}

function SoundControls() {
  const { settings, update } = useSoundSettings()
  const id = React.useId()
  return (
    <div className="grid items-center gap-x-6 gap-y-4 px-5 py-4 @xl:grid-cols-[minmax(0,1fr)_minmax(10rem,0.6fr)]">
      <div className="flex items-center gap-3">
        <Toggle id={id} checked={settings.enabled} onCheckedChange={(enabled) => update({ enabled })} />
        <div>
          <label htmlFor={id} className="block cursor-pointer text-sm font-semibold">Interface sounds</label>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {settings.enabled ? "On across this playground" : "Off · You can still play samples"}
          </p>
        </div>
      </div>
      <SettingSlider
        label="Volume"
        value={Math.round(settings.volume * 100)}
        onValue={(volume) => update({ volume: volume / 100 })}
      />
    </div>
  )
}

function Tuning({ name }: { name: SoundName }) {
  const { settings, update } = useSoundSettings()
  const mix = settings.mixes[name] ?? {}
  function tune(patch: typeof mix) {
    update({ mixes: { ...settings.mixes, [name]: { ...mix, ...patch } } })
  }
  function reset() {
    const mixes = { ...settings.mixes }
    delete mixes[name]
    update({ mixes })
  }
  return (
    <div className="grid gap-5 border-t border-border bg-[var(--bh-bg-subtle)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ToggleField label={`Use “${labels[name][0]}” in components`} size="sm"
          checked={!mix.muted} onCheckedChange={(value) => tune({ muted: !value })} />
        <Button size="sm" variant="ghost" onClick={reset} disabled={!settings.mixes[name]}>
          <RestartAltIcon aria-hidden="true" /> Reset sound
        </Button>
      </div>
      <div className="grid min-w-0 gap-5 @lg:grid-cols-3">
        <SettingSlider label="Pitch" min={-12} max={12} value={mix.pitch ?? 0} suffix=" st"
          onValue={(pitch) => tune({ pitch })} />
        <SettingSlider label="Duration" min={50} max={200} step={5}
          value={Math.round((mix.duration ?? 1) * 100)} onValue={(v) => tune({ duration: v / 100 })} />
        <SettingSlider label="Texture" value={Math.round((mix.texture ?? 0.5) * 100)}
          onValue={(v) => tune({ texture: v / 100 })} />
      </div>
      <p className="text-xs text-muted-foreground">
        Pitch moves in semitones. Texture adds the sound of the initial tap. Play the sample to hear your changes.
      </p>
    </div>
  )
}

function TryControls() {
  const [amount, setAmount] = React.useState(45)
  return (
    <div className="grid min-w-0 items-center gap-3 border-t border-border px-5 py-4 @sm:grid-cols-2 @2xl:grid-cols-[1.1fr_1fr_1fr_auto]">
      <div className="flex min-w-0 items-center gap-2 @2xl:pe-2">
        <Slider ariaLabels={["Try slider"]} className="min-w-0 flex-1" value={[amount]}
          onValueChange={([v]) => setAmount(v)} />
        <span className="w-10 text-end text-sm tabular-nums" dir="ltr">{amount}%</span>
      </div>
      <Input aria-label="Try typing" className="min-w-0 w-full" placeholder="Type here" />
      <Select aria-label="Try dropdown" className="min-w-0 w-full" placeholder="Choose a city" triggerClassName="min-w-0">
        {["Cairo", "Dubai", "Riyadh"].map((city) =>
          <SelectMenuItem key={city} label={city} value={city} />
        )}
      </Select>
      <Button onClick={() => toast.success("Changes saved")}>
        <CheckIcon aria-hidden="true" /> Save
      </Button>
    </div>
  )
}

function Samples({ sample, select }: {
  sample: Sample
  select: (name: SoundName) => void
}) {
  const { settings, update } = useSoundSettings()
  const [editing, setEditing] = React.useState(false)
  const editorId = React.useId()
  const play = useSound()
  const mix = settings.mixes[sample.name]
  const options = React.useMemo<SoundOptions>(() => ({
    emphasis: settings.emphasis,
    ...mix,
    position: sample.position,
  }), [settings.emphasis, mix, sample.position])
  const [title, description] = labels[sample.name]
  const supported = typeof window !== "undefined" && Boolean(window.AudioContext)

  function preview(name: SoundName, position?: number) {
    select(name)
    play(name, { ...settings.mixes[name], position })
  }

  return (
    <>
      <div className="grid gap-4 bg-[var(--bh-gray-dark-100)] px-5 py-5 text-[var(--bh-base-white)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h4 className="flex items-center gap-2 text-lg font-semibold">
              {title}
              {mix?.muted && <VolumeOffIcon className="size-4" aria-label="Muted in components" />}
            </h4>
            <p className="text-sm text-[var(--bh-gray-dark-800)]">{description}</p>
          </div>
          <Button
            aria-label={`Play ${title.toLowerCase()} sample`}
            className="shrink-0 bg-[var(--bh-gray-100)] hover:bg-[var(--bh-base-white)]"
            disabled={!supported || !settings.volume}
            shape="pill"
            variant="white"
            onClick={() => preview(sample.name, sample.position)}
          >
            <PlayArrowIcon aria-hidden="true" /> Play sample
          </Button>
        </div>
        <Waveform options={options} sample={sample} />
        {(!supported || !settings.volume) && (
          <p role="status" className="text-sm">
            {!supported ? "Web Audio is unavailable in this browser." : "Raise the volume to hear samples."}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 p-4 @md:px-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="text-sm font-medium">Emphasis</span>
          <SegmentedControl
            size="sm"
            aria-label="Sound emphasis"
            value={settings.emphasis}
            onValueChange={(value) => { if (value) update({ emphasis: value as SoundEmphasis }) }}
          >
            <SegmentedControlItem value="soft">Soft</SegmentedControlItem>
            <SegmentedControlItem value="medium">Medium</SegmentedControlItem>
            <SegmentedControlItem value="full">Full</SegmentedControlItem>
          </SegmentedControl>
        </div>
        <Button size="sm" variant={editing ? "secondary" : "outline"}
          aria-expanded={editing} aria-controls={editing ? editorId : undefined} onClick={() => setEditing(!editing)}>
          <TuneIcon aria-hidden="true" /> Tune sound
        </Button>
      </div>
      {editing && <div id={editorId}><Tuning name={sample.name} /></div>}

      <div className="grid gap-4 border-t border-border px-5 py-5">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-semibold">Sound library</h4>
          <span className="text-xs text-muted-foreground">{Object.keys(labels).length} sounds</span>
        </div>
        {library.map(({ title: category, sounds }) => (
          <div key={category} className="grid min-w-0 items-start gap-2 @lg:grid-cols-[6rem_minmax(0,1fr)]">
            <span className="text-sm text-muted-foreground @lg:py-1.5">{category}</span>
            <div role="group" aria-label={category} className="flex min-w-0 flex-wrap gap-2">
              {sounds.map((name) => {
                const active = sample.name === name
                const muted = settings.mixes[name]?.muted
                const Icon = muted ? VolumeOffIcon : active ? VolumeUpIcon : PlayArrowIcon
                return (
                  <Button key={name} size="sm" variant={active ? "default" : "outline"}
                    aria-label={`Preview ${labels[name][0].toLowerCase()}${muted ? ", muted in components" : ""}`}
                    aria-pressed={active} onClick={() => preview(name)}>
                    <Icon aria-hidden="true" />
                    {labels[name][0]}
                  </Button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function SoundBoard() {
  const { settings, monitor } = useSoundSettings()
  const [sample, setSample] = React.useState<Sample>({ name: "success", take: 0 })
  const playing = React.useCallback((name: SoundName, options: SoundOptions) => {
    setSample((current) => ({ name, position: options.position, take: current.take + 1 }))
  }, [])
  React.useEffect(() => {
    monitor.current = playing
    return () => { monitor.current = undefined }
  }, [monitor, playing])

  return (
    <div className="@container -m-4 min-w-0 flex-1 sm:-m-6 md:-m-10">
      <SoundProvider><SoundControls /></SoundProvider>
      <TryControls />
      {/* Audition is an explicit gesture. It never changes the user's opt-in. */}
      <SoundProvider enabled automatic={false} volume={settings.volume} emphasis={settings.emphasis} onPlay={playing}>
        <Samples sample={sample} select={(name) => setSample((current) => ({ name, take: current.take }))} />
      </SoundProvider>
      <Toaster />
    </div>
  )
}

function providerCode({ settings, cues }: Settings) {
  const overrides = Object.keys(cues).length
    ? `\n      cues={${JSON.stringify(cues, null, 2).replaceAll("\n", "\n      ")}}` : ""
  return `import { SoundProvider } from "@/components/ui/sounds"

export function AppSounds({ enabled, children }: {
  enabled: boolean
  children: React.ReactNode
}) {
  return (
    <SoundProvider
      enabled={enabled}
      volume={${settings.volume}}
      emphasis="${settings.emphasis}"${overrides}
    >
      {children}
    </SoundProvider>
  )
}`
}

const alternatives: DocAlternative[] = [
  {
    id: "toggles",
    title: "Switches and checkboxes",
    children: (
      <div className="grid gap-4">
        <ToggleField label="Send reminders" />
        <CheckboxField label="Include a summary" />
      </div>
    ),
    code: `import { ToggleField } from "@/components/ui/toggle"
import { CheckboxField } from "@/components/ui/checkbox"

export function ReminderSettings() {
  return (
    <div className="grid gap-4">
      <ToggleField label="Send reminders" />
      <CheckboxField label="Include a summary" />
    </div>
  )
}`,
  },
  {
    id: "toast",
    title: "Notifications",
    children: (
      <div className="flex flex-wrap justify-center gap-2">
        <Button onClick={() => toast.success("File uploaded")}>Success</Button>
        <Button variant="outline" onClick={() => toast.info("A new version is available")}>Information</Button>
        <Button variant="outline" onClick={() => toast.warning("Storage almost full")}>Warning</Button>
        <Button variant="soft-danger" onClick={() => toast.error("Upload failed")}>Error</Button>
      </div>
    ),
    code: `import { Button } from "@/components/ui/button"
import { Toaster, toast } from "@/components/ui/toast"

// Mount Toaster once inside the same SoundProvider as the buttons.
export function Notifications() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Toaster />
      <Button onClick={() => toast.success("File uploaded")}>Success</Button>
      <Button variant="outline" onClick={() => toast.info("A new version is available")}>Information</Button>
      <Button variant="outline" onClick={() => toast.warning("Storage almost full")}>Warning</Button>
      <Button variant="soft-danger" onClick={() => toast.error("Upload failed")}>Error</Button>
    </div>
  )
}`,
  },
  {
    id: "manual",
    title: "A task with its own sound preference",
    children: <SoundProvider><SoundsDemo /></SoundProvider>,
    code: demoCode,
  },
]

export function SoundsPage() {
  const settings = useSoundSettings()
  return (
    <ComponentDocPage
      componentId="sounds"
      title="Sounds"
      description="Play a sample or turn on interface sounds to hear Banhaten controls as you use them."
      base={{ children: <SoundBoard />, code: providerCode(settings) }}
      alternatives={alternatives}
    />
  )
}
