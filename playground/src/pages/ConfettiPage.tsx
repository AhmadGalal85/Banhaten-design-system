/// <reference types="vite/client" />

import * as React from "react"
import {
  Celebration, Pause, PlayArrow, Repeat, RestartAlt,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"
import { Confetti, type ConfettiIntensity, type ConfettiOrigin } from "@/components/ui/confetti"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { ConfettiDemo } from "../../../registry/examples/confetti-demo"
import courseCode from "../../../registry/examples/confetti-demo.tsx?raw"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const intensities = { sm: "Small", md: "Medium", lg: "Large", xl: "Extra large" }
const origins = { sides: "Both sides", center: "Center", start: "Start", end: "End" }
const palettes = {
  Spectrum: ["--bh-rose-500", "--bh-golden-300", "--bh-aqua-400", "--bh-violet-400"],
  Sunset: ["--bh-rose-500", "--bh-rose-300", "--bh-orange-400", "--bh-golden-300"],
  Ocean: ["--bh-blue-400", "--bh-sky-400", "--bh-aqua-400", "--bh-sky-200"],
  Gold: ["--bh-golden-600", "--bh-golden-400", "--bh-amber-300", "--bh-golden-100"],
}
const sliders = [
  { id: "power", name: "Power", max: 1.5 },
  { id: "spread", name: "Spread", max: 1.5 },
  { id: "scale", name: "Piece size", max: 2 },
  { id: "fallSpeed", name: "Fall speed", max: 2 },
] as const

const initialSettings = {
  intensity: "lg" as ConfettiIntensity,
  origin: "sides" as ConfettiOrigin,
  palette: "Spectrum" as keyof typeof palettes,
  power: 1, spread: 1, scale: 1, fallSpeed: 1,
}
type Settings = typeof initialSettings

function burstOptions({ palette, ...options }: Settings) {
  return { ...options, colors: palette === "Spectrum" ? undefined : palettes[palette] }
}

const buttonClass = "relative bg-[var(--bh-gray-100)] hover:bg-[var(--bh-base-white)]"
const stageBackground = "bg-[radial-gradient(ellipse_at_center,var(--bh-gray-dark-300),var(--bh-gray-dark-50))]"

function previewCode(settings: Settings) {
  const options = Object.entries(burstOptions(settings))
    .filter(([, value]) => value !== 1 && value !== undefined)
    .map(([name, value]) => `        ${name}=${typeof value === "string" ? JSON.stringify(value) : `{${JSON.stringify(value)}}`}`)
    .join("\n")

  return `import * as React from "react"
import { Celebration } from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Button } from "@/components/ui/button"
import { Confetti } from "@/components/ui/confetti"

export function Celebrate() {
  const [burst, setBurst] = React.useState(0)

  return (
    <div className="relative grid min-h-80 place-items-center ${stageBackground}">
      <Confetti
        burst={burst}
${options}
      />
      <Button className="${buttonClass}" shape="pill" variant="white"
        onClick={() => setBurst((n) => n + 1)}>
        <Celebration aria-hidden="true" />
        Celebrate
      </Button>
    </div>
  )
}`
}

// Keep the transport local to the stage. Scrubbing never re-renders the docs
// or regenerates the example code.
function Stage({ settings }: { settings: Settings }) {
  const reduce = useReducedMotion()
  const [burst, setBurst] = React.useState(1)
  const [progress, setProgress] = React.useState(0.23)
  const [playing, setPlaying] = React.useState(false)
  const [loop, setLoop] = React.useState(false)
  const duration = 1 + 4 / settings.fallSpeed

  React.useEffect(() => {
    if (reduce) setPlaying(false)
    if (!playing || reduce) return
    let last = performance.now()
    let frame: number
    function tick(now: number) {
      const delta = Math.max(0, now - last) / (duration * 1000)
      last = now
      setProgress((p) => Math.min(1, p + delta))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [duration, playing, reduce])

  React.useEffect(() => {
    if (progress < 1 || !playing) return
    if (loop) {
      setBurst((n) => n + 1)
      setProgress(0)
    } else {
      setPlaying(false)
    }
  }, [progress, playing, loop])

  React.useEffect(() => {
    setProgress((p) => p === 0 || p === 1 ? 0.23 : p)
  }, [settings])

  function launch() {
    setBurst((n) => n + 1)
    setProgress(0)
    setPlaying(true)
  }

  return (
    <div className={`relative grid min-h-72 min-w-0 place-items-center ${stageBackground}`}>
      <Confetti {...burstOptions(settings)} burst={burst} progress={progress} />
      {reduce ? (
        <p className="max-w-64 px-5 text-center text-sm text-[var(--bh-base-white)]">
          Confetti is off while reduced motion is enabled.
        </p>
      ) : (
        <>
          <Button className={buttonClass} shape="pill" variant="white" onClick={launch}>
            <Celebration aria-hidden="true" />
            Celebrate
          </Button>
          <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-linear-to-t from-[var(--bh-gray-dark-50)] to-transparent px-4 pt-8 pb-3 text-[var(--bh-base-white)]">
            <Button
              aria-label={playing ? "Pause" : "Play"}
              className="shrink-0 text-inherit hover:bg-[var(--bh-gray-dark-300)]"
              size="icon-sm"
              variant="ghost"
              onClick={() => progress === 1 ? launch() : setPlaying(!playing)}
            >
              {playing ? <Pause aria-hidden="true" /> : <PlayArrow aria-hidden="true" />}
            </Button>
            <Slider
              ariaLabels={["Playback position"]}
              ariaValueText={`${(progress * duration).toFixed(1)} seconds`}
              className="min-w-0 flex-1 [--bh-slider-range-bg:var(--bh-base-white)] [--bh-slider-track-bg:var(--bh-gray-700)]"
              max={1}
              size="sm"
              step={0.001}
              value={[progress]}
              onValueChange={([p]) => { setPlaying(false); setProgress(p) }}
            />
            <span className="text-xs tabular-nums" dir="ltr">{(progress * duration).toFixed(1)}s</span>
            <Button
              aria-label="Loop"
              aria-pressed={loop}
              className="shrink-0 text-inherit hover:bg-[var(--bh-gray-dark-300)] aria-pressed:bg-[var(--bh-gray-700)]"
              size="icon-sm"
              title="Loop"
              variant="ghost"
              onClick={() => setLoop(!loop)}
            >
              <Repeat aria-hidden="true" />
            </Button>
          </div>
        </>
      )}
    </div>
  )
}

function Controls({ settings, update }: { settings: Settings; update: (patch: Partial<Settings>) => void }) {
  return (
    <div className="grid min-w-0 gap-4 p-5 text-sm font-medium">
      <div className="grid gap-2">
        <div className="flex items-center justify-between">
          Intensity
          <span className="text-xs font-normal text-muted-foreground">{intensities[settings.intensity]}</span>
        </div>
        <SegmentedControl
          aria-label="Intensity"
          className="w-full"
          size="sm"
          value={settings.intensity}
          onValueChange={(value) => { if (value) update({ intensity: value as ConfettiIntensity }) }}
        >
          {Object.entries(intensities).map(([id, label]) => (
            <SegmentedControlItem
              key={id}
              className="flex-1"
              value={id}
              title={label}
              aria-label={label}
            >
              {id === "xl" ? "XL" : label[0]}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <div className="flex items-center justify-between gap-2 whitespace-nowrap">
        Launch from
        <Select
          aria-label="Launch from"
          className="w-28"
          size="sm"
          selectValue={settings.origin}
          value={origins[settings.origin]}
          onValueChange={(value) => update({ origin: value as ConfettiOrigin })}
        >
          {Object.entries(origins).map(([id, label]) => (
            <SelectMenuItem key={id} label={label} value={id} />
          ))}
        </Select>
      </div>
      <div className="grid gap-2">
        <div className="flex items-center justify-between">
          Palette
          <span className="text-xs font-normal text-muted-foreground">{settings.palette}</span>
        </div>
        <div className="grid grid-cols-4 gap-2" role="group" aria-label="Palette">
          {Object.entries(palettes).map(([name, colors]) => (
            <Button
              aria-label={name}
              aria-pressed={settings.palette === name}
              className="h-8 gap-0 overflow-hidden px-1 aria-pressed:border-foreground aria-pressed:ring-1 aria-pressed:ring-foreground"
              key={name}
              size="sm"
              title={name}
              variant="outline"
              onClick={() => update({ palette: name as Settings["palette"] })}
            >
              {colors.map((color) => (
                <span key={color} className="size-3 rounded-full not-first:-ms-1" style={{ background: `var(${color})` }} />
              ))}
            </Button>
          ))}
        </div>
      </div>
      <div className="grid gap-5 border-t border-border pt-4 pb-1">
        {sliders.map(({ id, name, max }) => (
          <div className="grid gap-2.5" key={id}>
            <div className="flex items-center justify-between">
              {name}
              <span className="text-xs font-normal text-muted-foreground tabular-nums" dir="ltr">
                {settings[id].toFixed(2)}×
              </span>
            </div>
            <Slider
              ariaLabels={[name]}
              className="[--bh-slider-width:100%]"
              max={max}
              min={0.5}
              size="sm"
              step={0.05}
              value={[settings[id]]}
              onValueChange={([value]) => update({ [id]: value })}
            />
          </div>
        ))}
      </div>
      <Button size="sm" variant="secondary" onClick={() => update(initialSettings)}>
        <RestartAlt aria-hidden="true" />
        Reset settings
      </Button>
    </div>
  )
}

export function ConfettiPage() {
  const [settings, setSettings] = React.useState(initialSettings)

  return (
    <ComponentDocPage
      componentId="confetti"
      title="Confetti"
      description="Celebrate a milestone with a burst of colorful paper and curling streamers."
      base={{
        children: (
          <div className="@container -m-4 min-w-0 flex-1 sm:-m-6 md:-m-10">
            <div className="grid @xl:grid-cols-[minmax(0,1fr)_16rem]">
              <Stage settings={settings} />
              <Controls settings={settings} update={(patch) => setSettings({ ...settings, ...patch })} />
            </div>
          </div>
        ),
        code: previewCode(settings),
      }}
      alternatives={alternatives}
    />
  )
}

const gold = palettes.Gold
const alternatives: DocAlternative[] = [
  {
    id: "completion",
    title: "Course completion",
    code: courseCode,
    children: <ConfettiDemo />,
  },
  {
    id: "palette",
    title: "Gold from the center",
    code: `<div className="relative h-60 w-full">
  <Confetti
    colors={${JSON.stringify(gold)}}
    origin="center"
    progress={0.2}
    streamers={18}
  />
</div>`,
    children: (
      <div className="relative h-60 w-full">
        <Confetti colors={gold} origin="center" progress={0.2} streamers={18} />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div className="relative grid h-48 w-full place-items-center" dir="rtl">
  <p className="text-lg font-medium">أحسنت! أكملت التحدي</p>
  <Confetti origin="start" intensity="sm" progress={0.22} />
</div>`,
    children: (
      <div className="relative grid h-48 w-full place-items-center" dir="rtl">
        <p className="text-lg font-medium">أحسنت! أكملت التحدي</p>
        <Confetti origin="start" intensity="sm" progress={0.22} />
      </div>
    ),
  },
]
