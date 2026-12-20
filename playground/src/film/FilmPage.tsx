import * as React from "react"
import { inertProps } from "@/lib/inert-props"
import { flushSync } from "react-dom"
import {
  ArrowForward as ArrowForwardIcon,
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
  Replay as ReplayIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { AppHeader, AppHeaderEnd, AppHeaderStart } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { DirectionProvider } from "@/hooks/use-direction"
import { useDocumentMode } from "../app/app-mode"
import { FILM_CANVAS, FILM_DURATION, filmScenes, FilmWarmUp, preloadFilm, sceneAt } from "./scenes"

const logo = new URL("../../../Logo/Banhaten logo.png", import.meta.url).href

declare global {
  interface Window {
    /** For the recorder: stops the film and shows the frame at `ms`. */
    __bhFilm?: { duration: number; seek: (ms: number) => void }
  }
}

/** Seconds as 0:00. */
export function stamp(ms: number) {
  const seconds = Math.floor(ms / 1000)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
}

/** Exploration, showcase film: the system shown shot by shot, after Plane's Propel launch film. */
export default function FilmPage() {
  const reduce = React.useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, [])
  const [time, setTime] = React.useState(0)
  const [playing, setPlaying] = React.useState(!reduce)
  // loading: fetching the screens; warming: rendering them once out of sight; ready: the film can play.
  const [stage, setStage] = React.useState<"loading" | "warming" | "ready">("loading")
  const ready = stage === "ready"
  const [scale, setScale] = React.useState(1)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const timeRef = React.useRef(0)
  timeRef.current = time

  useDocumentMode("light", "ltr", "blue", "default", "inter", "noto-sans-arabic")
  React.useEffect(() => { document.title = "Banhaten — Showcase film" }, [])

  React.useEffect(() => {
    let live = true
    void Promise.all([preloadFilm(), document.fonts?.ready]).then(() => { if (live) setStage("warming") })
    return () => { live = false }
  }, [])

  React.useEffect(() => {
    if (stage !== "warming") return
    const timer = window.setTimeout(() => setStage("ready"), 400)
    return () => window.clearTimeout(timer)
  }, [stage])

  React.useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const fit = () => { if (stage.clientWidth > 0) setScale(stage.clientWidth / FILM_CANVAS.width) }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  // The film is a function of one clock, so it can be paused, scrubbed and recorded frame by frame.
  React.useEffect(() => {
    if (!playing || !ready) return
    const origin = performance.now() - timeRef.current
    let frame = requestAnimationFrame(function tick(now) {
      setTime((now - origin) % FILM_DURATION)
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [playing, ready])

  React.useEffect(() => {
    window.__bhFilm = {
      duration: FILM_DURATION,
      seek: (ms) => flushSync(() => { setPlaying(false); setTime(Math.min(FILM_DURATION - 1, Math.max(0, ms))) }),
    }
    return () => { delete window.__bhFilm }
  }, [])

  const { index, p, scene } = sceneAt(time)

  return (
    <div className="min-h-screen bg-[var(--bh-bg-default)] text-[var(--bh-content-default)]" dir="ltr" lang="en">
      <DirectionProvider dir="ltr">
        <AppHeader dir="ltr" lang="en" className="sticky top-0 z-40">
          <AppHeaderStart className="min-w-0">
            <a href="#welcome" className="flex items-center gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-lg-8)] text-[var(--bh-content-default)] focus-visible:shadow-[var(--elevation-component-focus-ring)] focus-visible:outline-none">
              <img src={logo} alt="" width={28} height={28} className="size-[28px] rounded-[var(--bh-radius-md-6)]" />
              <span className="bh-text-body-md-semibold">Banhaten</span>
            </a>
          </AppHeaderStart>
          <AppHeaderEnd className="ms-auto">
            <Button asChild size="sm">
              <a href="#overview">Playground<ArrowForwardIcon aria-hidden="true" data-icon="inline-end" data-rtl-flip="true" /></a>
            </Button>
          </AppHeaderEnd>
        </AppHeader>

        <main id="film-main" className="mx-auto grid w-full max-w-[1344px] grid-cols-1 gap-[var(--bh-space-5xl-24)] px-[var(--bh-space-3xl-16)] pb-[var(--bh-space-9xl-64)] pt-[var(--bh-space-6xl-32)] md:px-[var(--bh-space-6xl-32)]">
          <header className="grid max-w-[640px] gap-[var(--bh-space-md-8)]">
            <span className="bh-text-body-sm-medium text-[var(--bh-content-subtle)]">Exploration · Showcase film</span>
            <h1 className="m-0 text-balance bh-text-heading-lg-semibold text-[var(--bh-content-default)]">
              The system in {Math.round(FILM_DURATION / 1000)} seconds.
            </h1>
            <p className="m-0 bh-text-body-sm-regular text-pretty text-[var(--bh-content-muted)]">
              Type, single components shown large, surfaces, icons and brand themes, then whole screens. Every shot is live components and tokens on one clock.
            </p>
          </header>

          {/* A film, so it is one image to assistive technology and takes no focus. */}
          <div
            aria-label="A short film of Banhaten: type, components, surfaces, icons, brand themes and product screens"
            className="relative aspect-video w-full overflow-hidden rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-subtle)] outline outline-1 -outline-offset-1 outline-[var(--bh-border-subtle)]"
            data-ready={ready ? "" : undefined}
            data-scene={scene.id}
            data-slot="film-stage"
            ref={stageRef}
            role="img"
          >
            <div
              className="absolute start-0 top-0 origin-top-left"
              {...inertProps}
              style={{ height: FILM_CANVAS.height, transform: `scale(${scale})`, width: FILM_CANVAS.width }}
            >
              {ready ? <React.Fragment key={scene.id}>{scene.render(p)}</React.Fragment> : null}
              {stage === "warming" ? <FilmWarmUp /> : null}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
            <Button onClick={() => setPlaying((value) => !value)} size="sm" variant="secondary">
              {playing ? <PauseIcon aria-hidden="true" data-icon="inline-start" /> : <PlayArrowIcon aria-hidden="true" data-icon="inline-start" />}
              {playing ? "Pause" : "Play"}
            </Button>
            <Button onClick={() => { setTime(0); setPlaying(true) }} size="sm" variant="secondary">
              <ReplayIcon aria-hidden="true" data-icon="inline-start" />
              Replay
            </Button>
            <Slider
              aria-label="Film position"
              className="min-w-[200px] flex-1 [--bh-slider-width:100%]"
              max={FILM_DURATION - 1}
              min={0}
              onValueChange={([value]) => { setPlaying(false); setTime(value) }}
              step={50}
              value={[Math.round(time / 50) * 50]}
            />
            <span className="bh-text-body-xs-regular tabular-nums text-[var(--bh-content-subtle)]">
              {stamp(time)} / {stamp(FILM_DURATION)} · {index + 1} of {filmScenes.length} · {scene.label}
            </span>
          </div>
        </main>
      </DirectionProvider>
    </div>
  )
}
