import * as React from "react"
import { inertProps } from "@/lib/inert-props"
import {
  ArrowForward as ArrowForwardIcon,
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
  Replay as ReplayIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { AppHeader, AppHeaderEnd, AppHeaderStart } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Tag } from "@/components/ui/tag"
import { DirectionProvider } from "@/hooks/use-direction"
import { useDocumentMode } from "../app/app-mode"
import type { BrandTheme } from "../app/types"
import { coleCardCount, coleColumns, coleHero, coleKinds, ColeLabels } from "./cards"
import "./cole.css"

const logo = new URL("../../../Logo/Banhaten logo.png", import.meta.url).href

const brands: { value: BrandTheme; label: string }[] = [
  { value: "gray", label: "Gray" },
  { value: "blue", label: "Blue" },
  { value: "green", label: "Green" },
  { value: "purple", label: "Purple" },
  { value: "orange", label: "Orange" },
]

/** The film is laid out on a fixed canvas and scaled to the stage, like a video. */
export const COLE_CANVAS = { width: 1720, height: 968, spotTop: 150, spotScale: 1.45 } as const

export const coleChapters = [
  { id: "blueprint", label: "Blueprint", note: "Five columns on grid paper." },
  { id: "outlines", label: "Outlines", note: "Every card is drawn as a line first." },
  { id: "skeleton", label: "Skeleton", note: "Titles, badges and rows arrive as coloured blocks." },
  { id: "live", label: "Live", note: "Each block turns into the real component, top to bottom." },
  { id: "anatomy", label: "Anatomy", note: "One card steps out and shows its slots." },
  { id: "regenerate", label: "Regenerate", note: "The same slots become five other cards." },
] as const
type Chapter = (typeof coleChapters)[number]["id"]

type Step = { chapter: Chapter; id: string; kind?: number; ms: number }

/** Every beat of the film, in order. It loops. */
export const coleFilm: Step[] = [
  { id: "paper", chapter: "blueprint", ms: 800 },
  { id: "outline", chapter: "outlines", ms: 1000 },
  { id: "bones", chapter: "skeleton", ms: 900 },
  { id: "live", chapter: "live", ms: 2600 },
  { id: "focus", chapter: "anatomy", ms: 1000 },
  { id: "anatomy", chapter: "anatomy", ms: 1300 },
  ...coleKinds.slice(1).map((_, index) => ({ id: `morph-${index + 1}`, chapter: "regenerate" as const, kind: index + 1, ms: 1250 })),
  { id: "settle", chapter: "regenerate", ms: 500 },
  { id: "return", chapter: "live", ms: 1100 },
  { id: "hold", chapter: "live", ms: 1600 },
  { id: "out", chapter: "live", ms: 600 },
]

const at = (id: string) => coleFilm.findIndex((step) => step.id === id)
const LAST_KIND = coleKinds.length - 1
const STEP = { outline: at("outline"), bones: at("bones"), live: at("live"), focus: at("focus"), anatomy: at("anatomy"), settle: at("settle"), return: at("return"), out: at("out") }

/** Reveal order for card `index` of `total`: spread across the wall instead of sweeping column by column. */
export function coleOrder(index: number, total: number) {
  return (index * 7) % total
}

type SpotRect = { left: number; top: number; width: number }

/** Exploration, Cole version: cards drawn from a blueprint, then one taken apart and regenerated. */
export default function ColePage() {
  const reduce = React.useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, [])
  const [brand, setBrand] = React.useState<BrandTheme>("gray")
  const [playing, setPlaying] = React.useState(!reduce)
  const [step, setStep] = React.useState(reduce ? STEP.live : 0)
  const [run, setRun] = React.useState(0)
  const [scale, setScale] = React.useState(1)
  const [spot, setSpot] = React.useState<SpotRect | null>(null)
  const [lifted, setLifted] = React.useState(false)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLDivElement>(null)
  const heroRef = React.useRef<HTMLDivElement>(null)

  useDocumentMode("light", "ltr", brand, "default", "inter", "noto-sans-arabic")
  React.useEffect(() => { document.title = "Banhaten — Cole version" }, [])

  // The film's clock: each beat waits its time, then the next one starts.
  React.useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => {
      if (step === coleFilm.length - 1) {
        setRun((value) => value + 1)
        setStep(0)
      } else setStep(step + 1)
    }, coleFilm[step].ms)
    return () => window.clearTimeout(id)
  }, [playing, step])

  // Fit the fixed canvas to the stage.
  React.useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const fit = () => { if (stage.clientWidth > 0) setScale(stage.clientWidth / COLE_CANVAS.width) }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  const current = coleFilm[step]
  const spotMounted = step >= STEP.focus && step <= STEP.return
  const spotKind = current.kind ?? (step >= STEP.settle ? LAST_KIND : 0)
  const heroKind = step >= STEP.settle ? LAST_KIND : 0

  // When the card steps out, start it exactly where it sits on the wall, then move it to the middle.
  React.useLayoutEffect(() => {
    if (!spotMounted) {
      setSpot(null)
      setLifted(false)
      return
    }
    const hero = heroRef.current
    const canvas = canvasRef.current
    if (!hero || !canvas) return
    const heroBox = hero.getBoundingClientRect()
    const canvasBox = canvas.getBoundingClientRect()
    const k = canvasBox.width / COLE_CANVAS.width || 1
    setSpot({ left: (heroBox.left - canvasBox.left) / k, top: (heroBox.top - canvasBox.top) / k, width: heroBox.width / k })
    // A timer, not a frame: a hidden tab never gets a frame.
    const id = window.setTimeout(() => setLifted(true), 40)
    return () => window.clearTimeout(id)
  }, [spotMounted, run])

  const jump = (chapter: string | string[]) => {
    const index = coleFilm.findIndex((item) => item.chapter === chapter)
    if (index < 0) return
    setPlaying(false)
    setStep(index)
  }
  const replay = () => { setRun((value) => value + 1); setStep(0); setPlaying(true) }

  const chapter = coleChapters.find((item) => item.id === current.chapter) ?? coleChapters[0]
  const flag = (value: boolean) => (value ? "true" : "false")
  let index = 0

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

        <main id="cole-main" className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-[var(--bh-space-5xl-24)] px-[var(--bh-space-3xl-16)] pb-[var(--bh-space-9xl-64)] pt-[var(--bh-space-6xl-32)] md:px-[var(--bh-space-6xl-32)]">
          <header className="flex flex-wrap items-end justify-between gap-[var(--bh-space-3xl-16)]">
            <div className="grid max-w-[640px] gap-[var(--bh-space-md-8)]">
              <span className="bh-text-body-sm-medium text-[var(--bh-content-subtle)]">Exploration · Cole version</span>
              <h1 className="m-0 text-balance bh-text-heading-lg-semibold text-[var(--bh-content-default)]">
                Drawn, filled in, then taken apart.
              </h1>
              <p className="m-0 bh-text-body-sm-regular text-pretty text-[var(--bh-content-muted)]">
                {coleCardCount} cards from one week at a flower shop in Banha. They start on blueprint paper, arrive as skeletons and turn real. Then one card shows its slots and becomes {coleKinds.length - 1} other cards.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
              <SegmentedControl
                aria-label="Brand"
                density="compact"
                onValueChange={(value) => { const next = brands.find((item) => item.value === value); if (next) setBrand(next.value) }}
                value={brand}
              >
                {brands.map((item) => <SegmentedControlItem key={item.value} value={item.value}>{item.label}</SegmentedControlItem>)}
              </SegmentedControl>
              <Button onClick={() => setPlaying((value) => !value)} size="sm" variant="secondary">
                {playing ? <PauseIcon aria-hidden="true" data-icon="inline-start" /> : <PlayArrowIcon aria-hidden="true" data-icon="inline-start" />}
                {playing ? "Pause" : "Play"}
              </Button>
              <Button onClick={replay} size="sm" variant="secondary">
                <ReplayIcon aria-hidden="true" data-icon="inline-start" />
                Replay
              </Button>
            </div>
          </header>

          {/* A film of the cards, so it is one image to assistive technology and takes no focus. */}
          <div
            aria-label={`${coleCardCount} Banhaten cards drawn from a blueprint, then one card taken apart into its slots`}
            className="bh-cole"
            data-anatomy={flag(step >= STEP.anatomy && step < STEP.settle)}
            data-boned={flag(step >= STEP.bones)}
            data-dim={flag(step >= STEP.focus && step < STEP.return)}
            data-drawn={flag(step >= STEP.outline)}
            data-playing={flag(playing)}
            data-real={flag(step >= STEP.live)}
            data-slot="cole-film"
            data-step={current.id}
            ref={stageRef}
            role="img"
          >
            <div className="bh-cole__canvas" {...inertProps} ref={canvasRef} style={{ "--k": scale } as React.CSSProperties}>
              <div className="bh-cole__paper" />
              <div key={run} className="bh-cole__film">
                <div className="bh-cole__wall">
                  {coleColumns.map((column, columnIndex) => (
                    <div key={columnIndex} className="bh-cole__column" data-column={columnIndex}>
                      <span className="bh-cole__guide" />
                      {column.map(([kindIndex, variant], rowIndex) => {
                        const hero = columnIndex === coleHero.column && rowIndex === coleHero.row
                        const order = coleOrder(index++, coleCardCount)
                        return (
                          <div
                            key={rowIndex}
                            className="bh-cole__cell"
                            data-cole-card={coleKinds[hero ? heroKind : kindIndex].id}
                            data-lifted={flag(hero && spotMounted && spot !== null)}
                            ref={hero ? heroRef : undefined}
                            style={{ "--d": `${order * 22}ms` } as React.CSSProperties}
                          >
                            <svg aria-hidden="true" className="bh-cole__trace"><rect pathLength={1} /></svg>
                            {hero ? coleKinds[heroKind].render(0) : coleKinds[kindIndex].render(variant)}
                          </div>
                        )
                      })}
                    </div>
                  ))}
                </div>

                {spotMounted && spot ? (
                  <div
                    className="bh-cole__spot"
                    data-morphed={flag(current.kind !== undefined)}
                    data-on={flag(lifted && step < STEP.return)}
                    style={{
                      "--tx": `${COLE_CANVAS.width / 2 - (spot.left + spot.width / 2)}px`,
                      "--ty": `${COLE_CANVAS.spotTop - spot.top}px`,
                      left: spot.left,
                      top: spot.top,
                      width: spot.width,
                    } as React.CSSProperties}
                  >
                    <ColeLabels.Provider value>
                      <React.Fragment key={spotKind}>{coleKinds[spotKind].render(0)}</React.Fragment>
                    </ColeLabels.Provider>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-[var(--bh-space-3xl-16)] gap-y-[var(--bh-space-md-8)]">
            <SegmentedControl aria-label="Jump to a part of the film" density="compact" onValueChange={jump} value={chapter.id}>
              {coleChapters.map((item) => <SegmentedControlItem key={item.id} value={item.id}>{item.label}</SegmentedControlItem>)}
            </SegmentedControl>
            <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-muted)]">{chapter.note}</p>
          </div>

          <section aria-labelledby="cole-kinds-title" className="grid gap-[var(--bh-space-4xl-20)] pt-[var(--bh-space-6xl-32)]">
            <div className="grid max-w-[640px] gap-[var(--bh-space-xs-4)]">
              <h2 id="cole-kinds-title" className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">One anatomy, {coleKinds.length} cards</h2>
              <p className="m-0 bh-text-body-sm-regular text-pretty text-[var(--bh-content-muted)]">
                Every card in the film is the same surface with the same named slots. Only what sits inside each slot changes.
              </p>
            </div>
            <ul className="bh-cole__kinds m-0 list-none p-0">
              {coleKinds.map((item) => (
                <li key={item.id} className="flex min-w-0 flex-col gap-[var(--bh-space-xl-12)]" data-slot="cole-kind">
                  {item.render(0)}
                  <div className="flex flex-col gap-[var(--bh-space-sm-6)]">
                    <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{item.name}</span>
                    <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{item.parts}</span>
                    <span className="flex flex-wrap gap-[var(--bh-space-xs-4)]">
                      {item.slots.map((slot) => <Tag key={slot} size="xs">{slot}</Tag>)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </DirectionProvider>
    </div>
  )
}
