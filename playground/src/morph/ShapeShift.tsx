import { useEffect, useRef, useState, type CSSProperties } from "react"
import {
  ArrowBackIcon,
  ArrowOutwardIcon,
  CheckBoxIcon,
  DarkModeIcon,
  GraphicEqIcon,
  LightModeIcon,
  PauseIcon,
  PlayArrowIcon,
  PlusSquareIcon,
  RadioButtonCheckedIcon,
  SellIcon,
  StraightenIcon,
  ToggleOnIcon,
  TuneIcon,
  ViewColumnIcon,
  type Icon,
} from "@/components/ui/icons"

import { useDocumentMode } from "@/app/app-mode"
import { useAppearanceSettings } from "@/app/appearance"
import { Button } from "@/components/ui/button"
import { DirectionProvider } from "@/hooks/use-direction"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { controlLayout, MorphingControl, type MorphState, type Shape } from "./MorphingControl"
import "./shape-shift.css"

const names = {
  checkbox: ["Checkbox", "مربع اختيار"],
  switch: ["Switch", "مفتاح"],
  stepper: ["Stepper", "عدّاد"],
  segments: ["Segments", "فترات"],
  slider: ["Stepped slider", "مؤشر متدرّج"],
  scrubber: ["Scrubber", "مؤشر حرّ"],
  radio: ["Radio", "زر اختيار"],
  chips: ["Filters", "فلاتر"],
} satisfies Record<Shape, string[]>

const shapes = Object.keys(names) as Shape[]

// Hold time in ms and pointer target as a percentage of the current width.
// A separate beat before a click lets the hand arrive before the value changes.
const sequence: [MorphState, number, number][] = [
  [{ shape: "checkbox", value: false }, 900, 54],
  [{ shape: "checkbox", value: true }, 780, 54],
  [{ shape: "switch", value: false }, 840, 72],
  [{ shape: "switch", value: true }, 940, 72],
  [{ shape: "switch", value: false }, 580, 40],
  [{ shape: "switch", value: true }, 820, 72],
  [{ shape: "stepper", value: 2 }, 850, 85],
  [{ shape: "stepper", value: 3 }, 340, 85],
  [{ shape: "stepper", value: 4 }, 340, 85],
  [{ shape: "stepper", value: 5 }, 390, 85],
  [{ shape: "stepper", value: 5 }, 470, 15],
  [{ shape: "stepper", value: 4 }, 650, 15],
  [{ shape: "segments", value: 0 }, 850, 50],
  [{ shape: "segments", value: 1 }, 420, 50],
  [{ shape: "segments", value: 1 }, 420, 82],
  [{ shape: "segments", value: 2 }, 500, 82],
  [{ shape: "segments", value: 2 }, 420, 50],
  [{ shape: "segments", value: 1 }, 520, 50],
  [{ shape: "slider", value: 40 }, 920, 41],
  [{ shape: "slider", value: 60 }, 430, 59],
  [{ shape: "slider", value: 80 }, 420, 77],
  [{ shape: "slider", value: 100 }, 740, 95],
  [{ shape: "slider", value: 40 }, 520, 41],
  [{ shape: "slider", value: 20 }, 660, 23],
  [{ shape: "scrubber", value: 28 }, 750, 27],
  [{ shape: "scrubber", value: 76 }, 850, 75],
  [{ shape: "scrubber", value: 100 }, 680, 99],
  [{ shape: "scrubber", value: 36 }, 880, 35],
  [{ shape: "radio", value: false }, 840, 52],
  [{ shape: "radio", value: true }, 750, 52],
  [{ shape: "chips", value: [0, 1] }, 990, 55],
  [{ shape: "chips", value: [0] }, 520, 55],
  [{ shape: "chips", value: [0] }, 520, 88],
  [{ shape: "chips", value: [0, 2] }, 550, 88],
  [{ shape: "chips", value: [0, 2] }, 460, 51],
  [{ shape: "chips", value: [0, 1, 2] }, 730, 51],
]

const colors = { accent: ["Accent", "لون مميّز"], surface: ["Surface", "سطح"], track: ["Muted", "خافت"] }
type Paint = keyof typeof colors

function Guides({ state, ar }: { state: MorphState; ar: boolean }) {
  const { width, x, w, selected, radius, fill } = controlLayout(state)
  const { shape, value } = state
  const single = shape === "radio" || shape === "checkbox"
  const inset = single ? !selected : shape !== "chips" && shape !== "scrubber"
  // Land in the margins beside the text, and name the layer under each dot.
  const start = single ? 2 : shape === "switch" ? 7 : shape === "stepper" ? 8 : 5
  const end = single ? 18 : shape === "stepper" ? 2 : shape === "switch" ? 12 : 5
  function paintAt(point: number): Paint {
    if (shape === "chips") return value.includes(point === start ? 0 : 2) ? "accent" : "track"
    if (shape === "stepper" && point === start) return "surface"
    if (w && point >= x && point <= x + w) return "surface"
    return selected || point < fill ? "accent" : "track"
  }
  const first = paintAt(start)
  const last = paintAt(width - end)
  const pin = (color: Paint, side: "start" | "end", reach: number) => (
    <span className="shift-pin" data-side={side} style={{ "--reach": reach } as CSSProperties}>
      <span className="shift-tag">
        <i data-paint={color} />{colors[color][ar ? 1 : 0]}
      </span>
    </span>
  )
  return (
    <div className="shift-guides" aria-hidden="true">
      <div className="shift-mesh" style={{ borderRadius: `calc(var(--morph-height) * ${radius / 36})` }} />
      {pin(first, "start", start)}
      {last !== first && pin(last, "end", end)}
      <span className="shift-tag shift-measure" dir="ltr">
        <b>{width} × 36</b> · r {radius}{inset && " · inset 4"}
      </span>
    </div>
  )
}

function Hand({ aim, tap }: { aim: number; tap: number }) {
  return (
    <svg viewBox="0 0 24 28" className="shift-hand" aria-hidden="true" style={{ insetInlineStart: aim + "%" }}>
      <path key={tap} className={tap ? "shift-tap" : undefined}
        d="M7.5 15V4a2 2 0 0 1 4 0v7a1.9 1.9 0 0 1 3.8 0v1a1.9 1.9 0 0 1 3.8 0v1.6a1.8 1.8 0 0 1 3.6 0v3.7c0 3.9-2.5 5.3-2.5 8.5H9.7c-.6-3.1-3.3-4.3-4.6-6.6l-3.5-5.3c-1.5-2.5 1.6-4.3 3.4-2.1l2.5 3.2ZM11.5 10v3m3.8-2v2.5m3.8-1.5v2.2"
        fill="white" stroke="#151515" strokeWidth="1.45" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

/** Icons keep the targets still while the full-sized control changes width. */
const shapeIcons: Record<Shape, Icon> = {
  checkbox: CheckBoxIcon,
  switch: ToggleOnIcon,
  stepper: PlusSquareIcon,
  segments: ViewColumnIcon,
  slider: TuneIcon,
  scrubber: GraphicEqIcon,
  radio: RadioButtonCheckedIcon,
  chips: SellIcon,
}

function ShapeIcon({ shape }: { shape: Shape }) {
  const Glyph = shapeIcons[shape]
  return <Glyph size={22} aria-hidden="true" />
}

export default function ShapeShift() {
  const { settings, update } = useAppearanceSettings()
  const { theme, direction, brandTheme, radiusMode, englishFont, arabicFont } = settings
  const ar = direction === "rtl"
  const dark = theme === "dark"
  useDocumentMode(theme, direction, brandTheme, radiusMode, englishFont, arabicFont, ar ? "ar" : "en")
  const reduced = useReducedMotion()
  const [playing, setPlaying] = useState(!reduced)
  const [guides, setGuides] = useState(true)
  const [beat, setBeat] = useState(0)
  const [manual, setManual] = useState<MorphState | null>(null)
  const edits = useRef(new Map<Shape, MorphState>())
  const [frame, hold, aim] = sequence[beat]
  const state = manual ?? frame
  const { shape } = state
  const tapping = sequence[beat - 1]?.[0].shape === shape && sequence[beat - 1][2] === aim
  const name = names[shape][ar ? 1 : 0]
  const title = ar ? "تحوّل الأشكال" : "Shape shift"
  const back = ar ? "العودة إلى المعرض" : "Back to Showcase"
  const guideLabel = ar ? "القياسات" : "Guides"
  const themeLabel = dark ? (ar ? "الوضع الفاتح" : "Light mode") : (ar ? "الوضع الداكن" : "Dark mode")
  const playLabel = playing ? (ar ? "إيقاف مؤقت" : "Pause") : (ar ? "تشغيل" : "Play")

  useEffect(() => {
    const previous = document.title
    document.title = title + " · Banhaten"
    window.scrollTo(0, 0)
    return () => { document.title = previous }
  }, [title])

  useEffect(() => { if (reduced) setPlaying(false) }, [reduced])
  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      setManual(null)
      setBeat((beat + 1) % sequence.length)
    }, hold)
    return () => window.clearTimeout(timer)
  }, [beat, hold, playing])

  function pick(next: Shape) {
    setPlaying(false)
    if (next === shape) return
    const start = sequence.findIndex(([item]) => item.shape === next)
    setBeat(start)
    setManual(edits.current.get(next) ?? null)
  }

  function change(next: MorphState) {
    setPlaying(false)
    edits.current.set(next.shape, next)
    setManual(next)
  }

  return (
    <DirectionProvider dir={direction}>
      <main className="shift-page" dir={direction} lang={ar ? "ar" : "en"}>
        <header className="shift-header">
          <Button asChild size="icon-sm" variant="ghost">
            <a href="#showcase-all" aria-label={back} title={back}><ArrowBackIcon aria-hidden data-rtl-flip="true" /></a>
          </Button>
          <h1>{title}</h1>
          <Button variant="ghost" size="sm" asChild>
            <a href="#morph/library">{ar ? "المكتبة" : "Library"} <ArrowOutwardIcon aria-hidden data-icon="inline-end" /></a>
          </Button>
          <Button variant={guides ? "secondary" : "ghost"} size="sm" aria-pressed={guides}
            aria-label={guideLabel} title={guideLabel} onClick={() => setGuides(!guides)}>
            <StraightenIcon aria-hidden data-icon="inline-start" /><span className="max-sm:sr-only">{guideLabel}</span>
          </Button>
          <Button size="icon-sm" variant="ghost" title={themeLabel} aria-label={themeLabel}
            onClick={() => update({ theme: dark ? "light" : "dark" })}>
            {dark ? <LightModeIcon aria-hidden /> : <DarkModeIcon aria-hidden />}
          </Button>
        </header>
        <div className="shift-stage" data-scene={shape} data-guides={guides || undefined} data-playing={playing || undefined}>
          <div className="shift-model" onPointerDownCapture={() => setPlaying(false)} onFocusCapture={() => setPlaying(false)}>
            <MorphingControl state={state} onChange={change} label={name} {...ar && {
              segments: ["يوم", "أسبوع", "شهر"], chips: ["تصميم", "حركة", "كود"],
              low: "منخفض", high: "مرتفع", decrease: "إنقاص", increase: "زيادة",
            }} />
            {guides && <Guides state={state} ar={ar} />}
            {playing && !reduced && <Hand aim={aim} tap={tapping ? beat : 0} />}
          </div>
        </div>
        <footer className="shift-footer">
          <div className="shift-caption">
            <span dir="ltr">0{shapes.indexOf(shape) + 1} / 0{shapes.length}</span>
            <strong>{name}</strong>
          </div>
          <div className="shift-dock">
            <button className="shift-play" type="button" onClick={() => setPlaying(!playing)} aria-label={playLabel} title={playLabel}>
              {playing ? <PauseIcon aria-hidden /> : <PlayArrowIcon aria-hidden />}
            </button>
            <div role="group" aria-label={ar ? "اختر شكلًا" : "Choose a shape"}>
              {shapes.map(id => (
                <button type="button" key={id} aria-label={names[id][ar ? 1 : 0]}
                  aria-pressed={shape === id} onClick={() => pick(id)}>
                  <ShapeIcon shape={id} />
                  <span aria-hidden="true">{names[id][ar ? 1 : 0]}</span>
                </button>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </DirectionProvider>
  )
}
