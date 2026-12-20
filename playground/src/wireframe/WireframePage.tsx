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
import { DirectionProvider } from "@/hooks/use-direction"
import { useDocumentMode } from "../app/app-mode"
import type { BrandTheme } from "../app/types"
import { limitParts, readParts, roundedPath, type PartKind } from "../reveal/blueprint"
import { AssistantPanel, PANEL_WIDTH } from "./panel"
import "./wireframe.css"

const logo = new URL("../../../Logo/Banhaten logo.png", import.meta.url).href

const brands: { value: BrandTheme; label: string }[] = [
  { value: "gray", label: "Gray" },
  { value: "blue", label: "Blue" },
  { value: "green", label: "Green" },
  { value: "purple", label: "Purple" },
  { value: "orange", label: "Orange" },
]

/** The film is laid out on a fixed canvas and scaled to the stage, like a video. */
export const WIRE_CANVAS = { width: 1280, height: 720 } as const

/** The film's clock, in ms. Every delay in wireframe.css is written against these. */
export const WIRE_FILM = {
  /** Lines start drawing, top of the panel first. */
  draw: 350,
  drawSpan: 1650,
  callouts: 900,
  /** Lines start giving way to the real parts, top first. */
  real: 2350,
  realSpan: 950,
  /** The panel turns solid and the drawing leaves. */
  solid: 3400,
  duration: 8200,
} as const

type Wire = { d: number; height: number; kind: PartKind; m: number; path: string; width: number; x: number; y: number }
type Callout = { height: number; label: string; side: "start" | "end"; y: number }
type Drawing = { callouts: Callout[]; height: number; wires: Wire[] }

const round = (value: number) => Math.round(value * 10) / 10

/** A line of text as a row of dashes: the lengths vary so no two lines look alike, but never change between runs. */
export function dashes(x: number, y: number, width: number, seed: number) {
  let cursor = 0
  let step = seed
  let path = ""
  while (cursor < width - 4) {
    step = (step * 37 + 11) % 97
    const length = Math.min(width - cursor, 14 + (step % 30))
    path += `M${round(x + cursor)} ${round(y)}h${round(length)}`
    cursor += length + 7
  }
  return path
}

/** Where a part at height `y` falls on the clock: `start` at the top of the panel, `start + span` at the bottom. */
export function wireTime(y: number, height: number, start: number, span: number) {
  const share = height > 0 ? Math.min(1, Math.max(0, y / height)) : 0
  return Math.round(start + share * span)
}

/** Measures the rendered panel and stamps every measured element with the moment it turns real (`--m`). */
function readDrawing(stage: HTMLElement, board: HTMLElement, panel: HTMLElement): Drawing {
  // Measure flat and unscaled, or the rectangles come back in perspective.
  stage.setAttribute("data-measuring", "")
  for (const stale of Array.from(panel.querySelectorAll<HTMLElement>("[data-wf-part]"))) stale.removeAttribute("data-wf-part")
  const origin = board.getBoundingClientRect()
  const parts = limitParts(readParts(panel, origin, 0), 220)
  const outline = parts[0]
  const callouts = Array.from(panel.querySelectorAll<HTMLElement>("[data-wf-label]")).map((element, index) => {
    const box = element.getBoundingClientRect()
    return { height: round(box.height), label: element.dataset.wfLabel ?? "", side: index % 2 === 0 ? "end" : "start", y: round(box.y - origin.y) } as Callout
  })

  const wires = parts.map(({ element, ...part }, index): Wire => {
    const d = index === 0 ? WIRE_FILM.draw : wireTime(part.y, outline.height, WIRE_FILM.draw + 250, WIRE_FILM.drawSpan)
    const m = index === 0 ? WIRE_FILM.solid : wireTime(part.y, outline.height, WIRE_FILM.real, WIRE_FILM.realSpan)
    if (index > 0) {
      // A part that already animates (a shimmering label) keeps its own animation; its parent fades in instead.
      const running = getComputedStyle(element).animationName
      const target = running && running !== "none" && element.parentElement ? element.parentElement : element
      if (target !== panel && !target.hasAttribute("data-wf-part")) {
        target.setAttribute("data-wf-part", "")
        target.style.setProperty("--m", String(m))
      }
    }
    const path = part.kind === "text"
      ? dashes(part.x, part.y + part.height / 2, part.width, index)
      : roundedPath(part)
    return { d, height: part.height, kind: part.kind, m, path, width: part.width, x: part.x, y: part.y }
  })
  stage.removeAttribute("data-measuring")
  return { callouts, height: outline.height, wires }
}

const dust = Array.from({ length: 30 }, (_, index) => ({
  left: (index * 53 + 17) % 100,
  size: 2 + ((index * 7) % 4),
  time: 9 + ((index * 5) % 8),
  top: (index * 31 + 9) % 100,
}))

/** Exploration, wireframe reveal: one panel drawn in light on a dark floor, then turned into the real thing. */
export default function WireframePage() {
  const reduce = React.useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, [])
  const [brand, setBrand] = React.useState<BrandTheme>("blue")
  const [tone, setTone] = React.useState<"dark" | "light">("dark")
  const [playing, setPlaying] = React.useState(!reduce)
  const [run, setRun] = React.useState(0)
  const [scale, setScale] = React.useState(1)
  const [drawing, setDrawing] = React.useState<Drawing | null>(null)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const boardRef = React.useRef<HTMLDivElement>(null)
  const panelRef = React.useRef<HTMLDivElement>(null)

  useDocumentMode("light", "ltr", brand, "default", "inter", "noto-sans-arabic")
  React.useEffect(() => { document.title = "Banhaten — Wireframe reveal" }, [])

  React.useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const fit = () => { if (stage.clientWidth > 0) setScale(stage.clientWidth / WIRE_CANVAS.width) }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  const measure = React.useCallback(() => {
    const stage = stageRef.current
    const board = boardRef.current
    const panel = panelRef.current
    if (stage && board && panel) setDrawing(readDrawing(stage, board, panel))
  }, [])

  // Each run mounts a fresh panel, so it is measured again before the first frame.
  React.useLayoutEffect(() => { measure() }, [measure, run, tone, brand])
  React.useEffect(() => {
    let live = true
    void document.fonts?.ready.then(() => { if (live) setRun((value) => value + 1) })
    return () => { live = false }
  }, [])

  const replay = () => { setRun((value) => value + 1); setPlaying(true) }
  const height = drawing?.height ?? 0
  const time = (ms: number) => ({ "--d": ms } as React.CSSProperties)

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

        <main id="wireframe-main" className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-[var(--bh-space-5xl-24)] px-[var(--bh-space-3xl-16)] pb-[var(--bh-space-9xl-64)] pt-[var(--bh-space-6xl-32)] md:px-[var(--bh-space-6xl-32)]">
          <header className="flex flex-wrap items-end justify-between gap-[var(--bh-space-3xl-16)]">
            <div className="grid max-w-[640px] gap-[var(--bh-space-md-8)]">
              <span className="bh-text-body-sm-medium text-[var(--bh-content-subtle)]">Exploration · Wireframe reveal</span>
              <h1 className="m-0 text-balance bh-text-heading-lg-semibold text-[var(--bh-content-default)]">
                Drawn in light, then switched on.
              </h1>
              <p className="m-0 bh-text-body-sm-regular text-pretty text-[var(--bh-content-muted)]">
                One assistant panel on a dark floor. Every line is measured from the real components, so the drawing lands exactly where each part appears.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
              <SegmentedControl aria-label="Panel" density="compact" onValueChange={(value) => setTone(value === "light" ? "light" : "dark")} value={tone}>
                <SegmentedControlItem value="dark">Dark panel</SegmentedControlItem>
                <SegmentedControlItem value="light">Light panel</SegmentedControlItem>
              </SegmentedControl>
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

          {/* A film of the panel, so it is one image to assistive technology and takes no focus. */}
          <div
            aria-label="A Banhaten assistant panel drawn as a glowing wireframe, then turned into the real components"
            className="bh-wf"
            data-playing={playing ? "true" : "false"}
            data-slot="wireframe-film"
            ref={stageRef}
            role="img"
          >
            <div className="bh-wf__canvas" {...inertProps} style={{ "--k": scale } as React.CSSProperties}>
              <div className="bh-wf__beams" />
              {dust.map((speck, index) => (
                <span
                  key={index}
                  className="bh-wf__dust"
                  style={{ "--t": `${speck.time}s`, height: speck.size, left: `${speck.left}%`, top: `${speck.top}%`, width: speck.size } as React.CSSProperties}
                />
              ))}

              <div key={run} className="bh-wf__camera">
                <div className="bh-wf__plane">
                  <div className="bh-wf__board" ref={boardRef} style={{ width: PANEL_WIDTH }}>
                    <div className="bh-wf__shadow" style={time(WIRE_FILM.solid)} />
                    {[4, 3, 2, 1].map((layer) => (
                      <div key={layer} className="bh-wf__slab" style={{ ...time(WIRE_FILM.solid), "--z": layer } as React.CSSProperties} />
                    ))}
                    <div className="bh-wf__glass" style={time(WIRE_FILM.draw)} />
                    <div className={tone === "dark" ? "dark" : undefined} data-theme={brand}>
                      <div className="bh-wf__surface" style={time(WIRE_FILM.solid)} />
                      <div className="bh-wf__subject"><AssistantPanel ref={panelRef} /></div>
                    </div>

                    {drawing ? (
                      <svg aria-hidden="true" className="bh-wf__wire" data-slot="wireframe-drawing">
                        <g className="bh-wf__guides">
                          {[0, PANEL_WIDTH / 2, PANEL_WIDTH, -150, PANEL_WIDTH + 150].map((x, index) => (
                            <path key={`v${x}`} className="bh-wf__guide" d={`M${x} -900V${height + 500}`} style={time(index * 70)} />
                          ))}
                          {[0, height, height * 0.16, height * 0.84].map((y, index) => (
                            <path key={`h${index}`} className="bh-wf__guide" d={`M-900 ${round(y)}H${PANEL_WIDTH + 900}`} style={time(180 + index * 70)} />
                          ))}
                        </g>

                        {drawing.wires.map((wire, index) => (
                          <path
                            key={index}
                            className="bh-wf__line"
                            d={wire.path}
                            data-kind={wire.kind}
                            pathLength={wire.kind === "text" ? undefined : 1}
                            style={{ "--d": wire.d, "--m": wire.m } as React.CSSProperties}
                          />
                        ))}

                        <g className="bh-wf__callouts">
                          <g className="bh-wf__callout" style={time(WIRE_FILM.callouts)}>
                            <path d={`M0 -22H${PANEL_WIDTH}M0 -28v12M${PANEL_WIDTH} -28v12`} />
                            <text x={0} y={-34}>{`PANEL ${PANEL_WIDTH} × ${Math.round(height)}`}</text>
                          </g>
                          {drawing.callouts.map((callout, index) => {
                            const end = callout.side === "end"
                            const x = end ? PANEL_WIDTH + 22 : -22
                            const tick = end ? 8 : -8
                            return (
                              <g key={callout.label} className="bh-wf__callout" style={time(WIRE_FILM.callouts + 220 + index * 180)}>
                                <path d={`M${x} ${callout.y}v${callout.height}M${x} ${callout.y}h${-tick}M${x} ${callout.y + callout.height}h${-tick}M${x} ${round(callout.y + callout.height / 2)}h${tick * 2}`} />
                                <text textAnchor={end ? "start" : "end"} x={x + tick * 3} y={round(callout.y + callout.height / 2 + 3)}>
                                  {`${callout.label.toUpperCase()} ${Math.round(callout.height)}`}
                                </text>
                              </g>
                            )
                          })}
                        </g>
                      </svg>
                    ) : null}
                  </div>
                </div>
                <span className="bh-wf__clock" onAnimationEnd={(event) => { if (event.target === event.currentTarget) setRun((value) => value + 1) }} />
                <div className="bh-wf__cut" />
              </div>
            </div>
          </div>

          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-muted)]">
            {drawing ? `${drawing.wires.length} lines and ${drawing.callouts.length + 1} measurements, read from the live panel on every run.` : "Measuring the panel…"}
          </p>
        </main>
      </DirectionProvider>
    </div>
  )
}
