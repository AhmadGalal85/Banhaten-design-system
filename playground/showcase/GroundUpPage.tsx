import * as React from "react"
import {
  ArrowBackIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DarkModeIcon,
  LightModeIcon,
  PauseIcon,
  PlayArrowIcon,
  ReplayIcon,
} from "@/components/ui/icons"

import { useDocumentMode } from "@/app/app-mode"
import { useAppearanceSettings } from "@/app/appearance"
import { examples } from "@/app/examples/catalog"
import { englishFontOptions, getArabicFontOption, getEnglishFontOption } from "@/app/font-options"
import { brandThemes } from "@/app/navigation"
import type { BrandTheme, EnglishFont, RadiusMode } from "@/app/types"
import { Button, type ControlDensity } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Drawing, Grid } from "./ground-up-drawing"
import {
  arriving, at, captionAt, clamp, LAST, measure, span, stepIds, viewAt, viewsFor,
  type Model, type Size, type StepId,
} from "./ground-up-model"
import { stepsFor, type Choice, type Step } from "./ground-up-steps"
import { World } from "./ground-up-world"
import "./ground-up.css"

/** How much of the window's height one step takes to scroll through. */
const STEP = 0.9
/** Playing: seconds spent building a step, and seconds to read it. */
const BUILD_TIME = 2.8, READ_TIME = 3.6

/** The scroll position is the only clock. Buttons and playback move it; the stage follows it. */
function useBuild(start: number, reduced: boolean) {
  const [p, setP] = React.useState(start)
  const [playing, setPlaying] = React.useState(false)
  const [height, setHeight] = React.useState(() => window.innerHeight * STEP)
  const motion = React.useRef({ shown: start, raf: 0, last: 0, playing: false, step: height,
    glide: null as null | { from: number; to: number; start: number; ms: number } })

  const run = React.useCallback(() => {
    const m = motion.current
    if (m.raf) return
    m.last = performance.now()
    const frame = (now: number) => {
      const dt = Math.min(50, now - m.last) / 1000
      m.last = now
      m.raf = 0
      let more = true
      if (m.glide) {
        const t = (now - m.glide.start) / m.glide.ms
        m.shown = m.glide.from + (m.glide.to - m.glide.from) * span(t, 0, 1)
        window.scrollTo({ top: m.shown * m.step, behavior: "instant" })
        if (t >= 1) m.glide = null
      } else if (m.playing) {
        const part = m.shown % 1
        m.shown = Math.min(LAST, m.shown + dt * (part > 0.15 && part < 0.85 ? 0.7 / BUILD_TIME : 0.3 / READ_TIME))
        window.scrollTo({ top: m.shown * m.step, behavior: "instant" })
        if (m.shown >= LAST) { m.playing = false; setPlaying(false) }
      } else {
        const gap = clamp(window.scrollY / m.step, 0, LAST) - m.shown
        // Follow the wheel with a little give, so notches do not show.
        m.shown += Math.abs(gap) < 0.001 ? gap : gap * (1 - Math.exp(-dt / 0.1))
        more = Math.abs(gap) >= 0.001
      }
      setP(m.shown)
      if (more) m.raf = requestAnimationFrame(frame)
    }
    m.raf = requestAnimationFrame(frame)
  }, [])

  const stop = React.useCallback(() => {
    motion.current.glide = null
    motion.current.playing = false
    setPlaying(false)
  }, [])

  const goTo = React.useCallback((step: number, instantly = false) => {
    const m = motion.current, to = clamp(step, 0, LAST)
    stop()
    if (instantly || reduced || document.hidden) {
      m.shown = to
      window.scrollTo({ top: to * m.step, behavior: "instant" })
      setP(to)
      return
    }
    m.glide = { from: m.shown, to, start: performance.now(), ms: clamp(1300 + Math.abs(to - m.shown) * 450, 1700, 5200) }
    run()
  }, [reduced, run, stop])

  const play = React.useCallback(() => {
    const m = motion.current
    m.glide = null
    if (m.shown > LAST - 0.1) { m.shown = 0; setP(0) }
    m.playing = true
    setPlaying(true)
    run()
  }, [run])

  React.useEffect(() => {
    const m = motion.current
    const scroll = () => {
      if (m.glide || m.playing) return
      if (document.hidden) { m.shown = clamp(window.scrollY / m.step, 0, LAST); setP(m.shown) } else run()
    }
    const keys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"]
    const key = (event: KeyboardEvent) => { if (keys.includes(event.key)) stop() }
    const resize = () => {
      m.step = window.innerHeight * STEP
      setHeight(m.step)
      requestAnimationFrame(() => window.scrollTo({ top: m.shown * m.step, behavior: "instant" }))
    }
    window.addEventListener("scroll", scroll, { passive: true })
    window.addEventListener("wheel", stop, { passive: true })
    window.addEventListener("touchstart", stop, { passive: true })
    window.addEventListener("keydown", key)
    window.addEventListener("resize", resize)
    return () => {
      cancelAnimationFrame(m.raf)
      m.raf = 0
      window.removeEventListener("scroll", scroll)
      window.removeEventListener("wheel", stop)
      window.removeEventListener("touchstart", stop)
      window.removeEventListener("keydown", key)
      window.removeEventListener("resize", resize)
    }
  }, [run, stop])

  return { p: reduced ? captionAt(p) : p, playing, play, stop, goTo, scrollLength: height * LAST }
}

/** Puts the world into the state it has at p. Only styles change, so scrolling never re-renders it. */
function pose(world: HTMLElement, model: Model, p: number) {
  const come = (id: StepId, from: number, to: number) => span(arriving(p, at(id)), from, to)
  for (const { el, step, order } of model.parts) {
    const t = span(arriving(p, step), 0.3 + order * 0.07, 0.65 + order * 0.07)
    el.style.opacity = t >= 1 ? "" : String(t)
    el.style.visibility = t ? "" : "hidden"
    // Everything comes from below.
    el.style.transform = t >= 1 ? "" : `translateY(${(1 - t) * 14}px)`
  }

  const loose = (name: string) => world.querySelector<HTMLElement>(`[data-loose=${name}]`)!
  const { word, icon, button, facts } = model
  const wipe = come("typeface", 0.25, 0.85) * word.w
  // The corner is about the edge, so the word and icon step back until color fills them in.
  const back = 1 - come("corner", 0, 0.4) * (1 - come("color", 0, 0.2)) * 0.85
  const filled = come("color", 0.12, 0.45)
  loose("serif").style.clipPath = `inset(-9px -9px -9px ${wipe}px)`
  loose("word").style.clipPath = `inset(-9px ${word.w - wipe - (wipe >= word.w ? 9 : 0)}px -9px -9px)`
  const drawn = come("icon", 0.4, 0.9)
  loose("icon").style.clipPath = `inset(${(1 - drawn) * icon.h}px 0 0 0)`
  Object.assign(loose("word").parentElement!.style, { visibility: filled >= 1 ? "hidden" : "", opacity: String(back) })

  const book = world.querySelector<HTMLElement>("[data-gu=book]")!
  book.style.visibility = filled ? "" : "hidden"
  book.style.clipPath = filled < 1 ? `inset(0 ${(1 - filled) * button.w}px 0 0 round ${facts.radius}px)` : ""
  book.style.boxShadow = p > at("focus") - 0.6 && p < at("controls") - 0.6 ? "var(--elevation-button-focus)" : ""
  // Try every brand on before settling.
  const tried = Math.floor(clamp((arriving(p, at("color")) - 0.45) / 0.45) * (brandThemes.length + 1)) - 1
  if (tried >= 0 && tried < brandThemes.length) book.parentElement!.dataset.theme = brandThemes[tried].id
  else delete book.parentElement!.dataset.theme
}

/** Lays the loose word and icon exactly over the ones inside the button. */
function placeLoose(world: HTMLElement, { word, icon, letters, facts }: Model) {
  const place = (name: string, style: Partial<CSSStyleDeclaration>) =>
    Object.assign(world.querySelector<HTMLElement>(`[data-loose=${name}]`)!.style, style)
  const type = { fontSize: `${facts.text}px`, fontWeight: letters.weight, lineHeight: `${word.h}px`, left: `${word.x}px` }
  place("word", { ...type, top: `${word.y}px`, fontFamily: letters.family })
  // Browsers fall back to Times. Its baseline sits a little higher, so drop it onto ours.
  const times = (word.h - 1.107 * facts.text) / 2 + 0.891 * facts.text
  place("serif", { ...type, top: `${word.y + letters.baseline - times}px`, fontFamily: "Times New Roman, Times, serif", fontWeight: "400" })
  place("icon", { left: `${icon.x}px`, top: `${icon.y}px`, width: `${icon.w}px`, height: `${icon.h}px` })
}

const corners: [RadiusMode, string][] = [["sharp", "Sharp"], ["default", "Default"], ["rounded", "Rounded"]]
const heights: [ControlDensity, string][] = [["compact", "Compact"], ["default", "Default"], ["comfortable", "Comfortable"]]

function Pick<T extends string>({ label, value, options, onPick }: {
  label: string; value: T; options: (readonly [T, string])[]; onPick: (value: T) => void
}) {
  return (
    <SegmentedControl aria-label={label} className="w-full" density="compact" value={value}
      onValueChange={next => { const option = options.find(([id]) => id === next); if (option) onPick(option[0]) }}>
      {options.map(([id, name]) => <SegmentedControlItem className="flex-1" key={id} value={id}>{name}</SegmentedControlItem>)}
    </SegmentedControl>
  )
}

export default function GroundUpPage({ hash = "#ground-up" }: { hash?: string }) {
  const { settings, update } = useAppearanceSettings()
  const { theme, radiusMode, englishFont, arabicFont } = settings
  // Gray is the library's own default. The story lands on a color unless the link asks for another.
  const [brand, setBrand] = React.useState<BrandTheme>(() =>
    new URLSearchParams(window.location.search).has("brand") ? settings.brandTheme : "pink")
  const [density, setDensity] = React.useState<ControlDensity>("default")
  useDocumentMode(theme, "ltr", brand, radiusMode, englishFont, arabicFont)

  const linked = Math.max(0, stepIds.indexOf(hash.split("/")[1] as StepId))
  const { p, playing, play, stop, goTo, scrollLength } = useBuild(linked, useReducedMotion())
  const current = captionAt(p)

  const stageRef = React.useRef<HTMLDivElement>(null)
  const worldRef = React.useRef<HTMLDivElement>(null)
  const [stage, setStage] = React.useState<Size>({ w: 0, h: 0 })
  const [model, setModel] = React.useState<Model | null>(null)

  React.useLayoutEffect(() => {
    const previous = document.title
    document.title = "From the ground up — Banhaten"
    return () => { document.title = previous }
  }, [])
  React.useLayoutEffect(() => { goTo(linked, true) }, [goTo, linked])

  // Measure the finished screen again whenever something that changes its size does.
  const read = React.useCallback(() => {
    const world = worldRef.current
    if (!world) return
    const { transform } = world.style
    world.style.transform = "none"
    world.toggleAttribute("data-measuring", true)
    const next = measure(world)
    world.removeAttribute("data-measuring")
    world.style.transform = transform
    if (next) { placeLoose(world, next); setModel(next) }
  }, [])
  const showWall = p > at("card")
  React.useLayoutEffect(read, [read, density, radiusMode, englishFont, showWall])
  React.useEffect(() => {
    let live = true
    const family = getEnglishFontOption(englishFont).cssFamily
    void Promise.all([400, 500, 600].map(weight => document.fonts?.load(`${weight} 14px ${family}`)))
      .then(() => document.fonts?.ready).then(() => { if (live) read() })
    return () => { live = false }
  }, [read, englishFont])
  React.useLayoutEffect(() => {
    const [box, page] = [stageRef.current!, worldRef.current!.querySelector("[data-gu=page]")!]
    const size = () => setStage({ w: box.clientWidth, h: box.clientHeight })
    size()
    if (typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(entries => {
      if (entries.some(entry => entry.target === box)) size()
      if (entries.some(entry => entry.target === page)) read()
    })
    observer.observe(box)
    observer.observe(page)
    return () => observer.disconnect()
  }, [read])

  const views = React.useMemo(() => model && stage.w ? viewsFor(model, stage) : null, [model, stage])
  const view = views && viewAt(p, views)
  React.useLayoutEffect(() => {
    const world = worldRef.current
    if (!world || !model || !view) return
    const { x, y, z } = view
    // Keep the wall as one picture while the camera pulls back, then let it redraw sharply.
    world.style.willChange = p > at("page") + 0.1 && p < LAST - 0.1 ? "transform" : ""
    world.style.transform = `translate(${stage.w / 2 - x * z}px, ${stage.h / 2 - y * z}px) scale(${z})`
    pose(world, model, p)
  })

  const steps = React.useMemo(() => model && stepsFor(model.facts, {
    typeface: getEnglishFontOption(englishFont).label, arabic: "Noto Sans Arabic",
    brand: brandThemes.find(item => item.id === brand)!.label, brands: brandThemes.length, screens: examples.length,
  }), [model, englishFont, brand])

  React.useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.target as Element).closest?.("[data-slot=segmented-control]")) return
      if (event.key === "ArrowRight") goTo(current + 1)
      if (event.key === "ArrowLeft") goTo(current - 1)
    }
    window.addEventListener("keydown", key)
    return () => window.removeEventListener("keydown", key)
  }, [current, goTo])

  function pickBrand(next: BrandTheme) {
    setBrand(next)
    update({ brandTheme: next })
  }
  const pickers: Record<Choice, React.ReactNode> = {
    typeface: <Pick<EnglishFont> label="Typeface" value={englishFont} onPick={next => update({ englishFont: next })}
      options={englishFontOptions.map(({ id, label }) => [id, label.replace(" Sans", "")] as const)} />,
    height: <Pick label="Height" value={density} options={heights} onPick={setDensity} />,
    corner: <Pick label="Corners" value={radiusMode} options={corners} onPick={next => update({ radiusMode: next })} />,
    color: (
      <div className="gu-swatches" role="group" aria-label="Color">
        {brandThemes.map(({ id, label, swatch }) => (
          <button type="button" key={id} aria-label={label} aria-pressed={brand === id} title={label}
            onClick={() => pickBrand(id)} style={{ "--swatch": swatch } as React.CSSProperties} />
        ))}
      </div>
    ),
  }
  const step = steps?.[current]
  const dark = theme === "dark"

  return (
    <div className="gu" dir="ltr" lang="en" data-colored={p > at("color") - 0.4 || undefined}>
      <div className="gu-screen">
        <aside className="gu-panel">
          <header className="gu-top">
            <Button asChild aria-label="Back to Showcase" size="icon-md" variant="ghost"><a href="#showcase-all"><ArrowBackIcon aria-hidden /></a></Button>
            <h1 className="bh-text-body-sm-semibold">From the ground up</h1>
            <Button aria-label={dark ? "Light mode" : "Dark mode"} size="icon-md" variant="ghost" onClick={() => update({ theme: dark ? "light" : "dark" })}>
              {dark ? <LightModeIcon aria-hidden /> : <DarkModeIcon aria-hidden />}
            </Button>
          </header>
          {step ? <Caption step={step} index={current} pickers={pickers} /> : null}
          <ol className="gu-tower" aria-label="Decisions so far">
            {steps?.map(({ id, brick, value }, i) => (
              <li key={id}>
                <button type="button" className="bh-text-body-xs-medium" title={brick} onClick={() => goTo(i)}
                  aria-current={i === current ? "step" : undefined}
                  data-laid={i <= current || undefined}
                  data-used={step?.uses.includes(id) || undefined}>
                  <span>{brick}</span><span>{value}</span>
                </button>
              </li>
            ))}
          </ol>
        </aside>

        <div className="gu-stage" ref={stageRef}>
          {model && view ? <Grid p={p} model={model} stage={stage} view={view} /> : null}
          <div className="gu-world" ref={worldRef} inert aria-hidden style={{ visibility: view ? undefined : "hidden" }}>
            <World density={density} showWall={showWall} />
          </div>
          {model && view ? <Drawing p={p} model={model} stage={stage} view={view} /> : null}
          <div className="gu-bar">
            <Button aria-label="Previous step" disabled={current === 0} onClick={() => goTo(current - 1)} size="icon-md" variant="secondary"><ChevronLeftIcon aria-hidden /></Button>
            <Button aria-label="Next step" disabled={current === LAST} onClick={() => goTo(current + 1)} size="icon-md" variant="secondary"><ChevronRightIcon aria-hidden /></Button>
            <Button onClick={playing ? stop : play} variant={current || playing ? "secondary" : "default"}>
              {playing ? <PauseIcon aria-hidden /> : current === LAST ? <ReplayIcon aria-hidden /> : <PlayArrowIcon aria-hidden />}
              {playing ? "Pause" : current === LAST ? "Build it again" : "Build it"}
            </Button>
            {view ? <span className="gu-zoom bh-text-body-xs-medium">{view.z >= 2 ? Math.round(view.z) : view.z.toFixed(view.z < 1 ? 2 : 1)}×</span> : null}
          </div>
        </div>
      </div>
      <div aria-hidden style={{ height: scrollLength }} />
    </div>
  )
}

function Caption({ step, index, pickers }: { step: Step; index: number; pickers: Record<Choice, React.ReactNode> }) {
  const { sum } = step
  return (
    <section className="gu-caption" key={step.id} aria-live="polite">
      <span className="gu-count bh-text-body-xs-medium">{index ? `Step ${index} of ${LAST}` : `${LAST} steps`}</span>
      <h2 className="bh-text-heading-sm-semibold">{step.title}</h2>
      <p className="bh-text-body-md-regular">{step.body}</p>
      {sum ? (
        <div className="gu-sum">
          {sum.parts.map(([value, from], i) => (
            <React.Fragment key={i}>
              {i ? <i className="bh-text-heading-sm-medium">+</i> : null}
              <span><b className="bh-text-heading-sm-medium">{value}</b><small className="bh-text-body-2xs-regular">{from}</small></span>
            </React.Fragment>
          ))}
          <i className="bh-text-heading-sm-medium">=</i>
          <span><b className="bh-text-heading-sm-semibold">{sum.total[0]}</b><small className="bh-text-body-2xs-regular">{sum.total[1]}</small></span>
        </div>
      ) : null}
      {step.choices ? <div className="gu-choices">{step.choices.map(id => <React.Fragment key={id}>{pickers[id]}</React.Fragment>)}</div> : null}
      {step.tokens ? <span className="gu-tokens bh-text-code-xs-regular">{step.tokens.filter(Boolean).map(token => <span key={token}>{token}</span>)}</span> : null}
    </section>
  )
}
