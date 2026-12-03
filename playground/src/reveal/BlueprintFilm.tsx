import * as React from "react"
import {
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
  Replay as ReplayIcon,
} from "@nine-thirty-five/material-symbols-react/rounded"

import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"
import { Screen as BoardDisplaySettings } from "../app/examples/screens/elements/board-display-settings"
import { Screen as CheckoutSummary } from "../app/examples/screens/elements/checkout-summary"
import { Screen as CloudStorageUsage } from "../app/examples/screens/elements/cloud-storage-usage"
import { Screen as DeliverySlotPicker } from "../app/examples/screens/elements/delivery-slot-picker"
import { Screen as DocumentActionsMenu } from "../app/examples/screens/elements/document-actions-menu"
import { Screen as NotificationsPanel } from "../app/examples/screens/elements/notifications-panel"
import { Screen as OrderTrackingCard } from "../app/examples/screens/elements/order-tracking-card"
import { Screen as OverdueInvoice } from "../app/examples/screens/elements/overdue-invoice"
import { Screen as PlanUpgrade } from "../app/examples/screens/elements/plan-upgrade"
import { Screen as ProfileMenuStatus } from "../app/examples/screens/elements/profile-menu-status"
import { Screen as ShiftSwapRequest } from "../app/examples/screens/elements/shift-swap-request"
import { Screen as SignInSecurity } from "../app/examples/screens/elements/sign-in-security"
import { Screen as TeamInvite } from "../app/examples/screens/elements/team-invite"
import { Screen as UpcomingCallCard } from "../app/examples/screens/elements/upcoming-call-card"
import { Screen as WeeklyGroceryBudget } from "../app/examples/screens/elements/weekly-grocery-budget"
import type { BrandTheme } from "../app/types"
import { Chapter, Control, Readout, Scene } from "../craft/kit"
import { FILM, readBlueprint, roundedPath, type Blueprint, type Callout, type Part } from "./blueprint"

/** The plane the parts sit on, in px. The camera frame is 1280 × 720. */
export const BOARD = { width: 1480, height: 660 } as const
const FRAME_WIDTH = 1280
/** Layers under a lifted part that give it thickness. */
const SLAB_LAYERS = [1, 2, 3, 4]

type FilmItem = { id: string; name: string; Screen: React.ComponentType }

/** Three parts per scene: the film gives each one its own shot. */
export const filmScenes: { id: string; label: string; items: FilmItem[] }[] = [
  {
    id: "cards",
    label: "Cards",
    items: [
      { id: "plan-upgrade", name: "card", Screen: PlanUpgrade },
      { id: "team-invite", name: "card", Screen: TeamInvite },
      { id: "upcoming-call-card", name: "card", Screen: UpcomingCallCard },
    ],
  },
  {
    id: "menus",
    label: "Menus",
    items: [
      { id: "profile-menu-status", name: "menu", Screen: ProfileMenuStatus },
      { id: "notifications-panel", name: "panel", Screen: NotificationsPanel },
      { id: "document-actions-menu", name: "menu", Screen: DocumentActionsMenu },
    ],
  },
  {
    id: "money",
    label: "Payments",
    items: [
      { id: "checkout-summary", name: "card", Screen: CheckoutSummary },
      { id: "overdue-invoice", name: "card", Screen: OverdueInvoice },
      { id: "weekly-grocery-budget", name: "card", Screen: WeeklyGroceryBudget },
    ],
  },
  {
    id: "schedule",
    label: "Scheduling",
    items: [
      { id: "delivery-slot-picker", name: "card", Screen: DeliverySlotPicker },
      { id: "shift-swap-request", name: "card", Screen: ShiftSwapRequest },
      { id: "order-tracking-card", name: "card", Screen: OrderTrackingCard },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    items: [
      { id: "sign-in-security", name: "card", Screen: SignInSecurity },
      { id: "board-display-settings", name: "panel", Screen: BoardDisplaySettings },
      { id: "cloud-storage-usage", name: "card", Screen: CloudStorageUsage },
    ],
  },
]

/** How the drawing itself looks. The components on it are always the real, themed ones. */
export const filmLooks = [
  { id: "blueprint", label: "Blueprint" },
  { id: "ink", label: "Ink" },
  { id: "draft", label: "Draft paper" },
] as const

export const filmBrands: { id: BrandTheme; label: string }[] = [
  { id: "gray", label: "Gray" },
  { id: "blue", label: "Blue" },
  { id: "green", label: "Green" },
  { id: "purple", label: "Purple" },
  { id: "orange", label: "Orange" },
]

type FilmState = "idle" | "playing" | "paused" | "done"

function filmAnimations(stage: HTMLElement | null) {
  if (!stage || typeof stage.getAnimations !== "function") return []
  return stage
    .getAnimations({ subtree: true })
    .filter((animation) => "animationName" in animation && String((animation as CSSAnimation).animationName).startsWith("bh-film-"))
}

/** Seconds with one decimal, the way a timeline reads. */
export function formatTime(ms: number) {
  return `${(Math.max(0, ms) / 1000).toFixed(1)} s`
}

function Rulers() {
  const ticks: string[] = []
  const numbers: React.ReactNode[] = []
  for (let x = 0; x <= BOARD.width; x += 20) {
    ticks.push(`M${x} -44v${x % 100 === 0 ? 10 : 5}`)
    if (x % 100 === 0) numbers.push(<text key={`x${x}`} className="bh-film__ruler-text" x={x + 4} y={-48}>{x}</text>)
  }
  for (let y = 0; y <= BOARD.height; y += 20) {
    ticks.push(`M-44 ${y}h${y % 100 === 0 ? 10 : 5}`)
    if (y % 100 === 0 && y > 0) numbers.push(<text key={`y${y}`} className="bh-film__ruler-text" x={-70} y={y + 3}>{y}</text>)
  }
  return (
    <g>
      <path className="bh-film__ruler" d={`M-44 -44H${BOARD.width}M-44 -44V${BOARD.height}${ticks.join("")}`} />
      {numbers}
    </g>
  )
}

function Wire({ part, lift }: { part: Part; lift: number }) {
  // --d: when the line is drawn. --l: when its surface arrives under it. --m: when it gives way to the real part.
  const style = { "--d": part.delay, "--l": lift, "--m": part.reveal } as React.CSSProperties
  if (part.kind === "text") {
    return <rect className="bh-film__bar" style={style} x={part.x} y={part.y} width={part.width} height={part.height} rx={part.radius} />
  }
  const d = roundedPath(part)
  const lit = part.kind === "outline" || (part.kind === "box" && part.width + part.height > 150)
  return (
    <>
      <path className="bh-film__line" data-kind={part.kind} style={style} d={d} pathLength={1} />
      {lit ? <path className="bh-film__head" data-kind={part.kind} style={style} d={d} pathLength={1} /> : null}
    </>
  )
}

function Note({ callout }: { callout: Callout }) {
  const style = { "--d": callout.delay } as React.CSSProperties
  const { x, y, length } = callout
  if (callout.axis === "height") {
    return (
      <g className="bh-film__note" style={style}>
        <path className="bh-film__note-line" d={`M${x} ${y}v${length}M${x - 4} ${y}h8M${x - 4} ${y + length}h8`} />
        <text className="bh-film__note-text" x={x + 12} y={y + 22}>{callout.label}</text>
        {callout.detail ? <text className="bh-film__note-text" data-quiet="" x={x + 12} y={y + 36}>{callout.detail}</text> : null}
      </g>
    )
  }
  const above = callout.axis === "gap"
  return (
    <g className="bh-film__note" style={style}>
      <path className="bh-film__note-line" d={`M${x} ${y}h${length}M${x} ${y - 4}v8M${x + length} ${y - 4}v8`} />
      <text className="bh-film__note-text" data-quiet={above ? "" : undefined} x={above ? x + length / 2 : x} y={above ? y - 10 : y + 18} textAnchor={above ? "middle" : "start"}>
        {callout.label}
      </text>
    </g>
  )
}

export function BlueprintFilm() {
  const [sceneId, setSceneId] = React.useState(filmScenes[0].id)
  const [look, setLook] = React.useState<string>(filmLooks[0].id)
  const [brand, setBrand] = React.useState<BrandTheme>("gray")
  const scene = filmScenes.find((item) => item.id === sceneId) ?? filmScenes[0]
  const stage = React.useRef<HTMLDivElement>(null)
  const board = React.useRef<HTMLDivElement>(null)
  const [blueprint, setBlueprint] = React.useState<Blueprint | null>(null)
  const [state, setState] = React.useState<FilmState>("idle")
  const [time, setTime] = React.useState(0)
  const [inView, setInView] = React.useState(false)
  const played = React.useRef("")
  const reduced = React.useMemo(() => typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, [])

  // The frame is drawn at 1280 × 720 and scaled to whatever width the stage gets.
  React.useLayoutEffect(() => {
    const element = stage.current
    if (!element) return
    const fit = () => element.style.setProperty("--k", String(element.clientWidth / FRAME_WIDTH || 1))
    fit()
    if (typeof ResizeObserver !== "function") return
    const observer = new ResizeObserver(fit)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  // Measure the real parts once the fonts are in, with the plane lying flat.
  React.useEffect(() => {
    let alive = true
    setBlueprint(null)
    setState("idle")
    setTime(0)
    for (const animation of filmAnimations(stage.current)) {
      animation.pause()
      animation.currentTime = 0
    }
    const fonts = document.fonts?.ready ?? Promise.resolve()
    void fonts.then(() => {
      const element = stage.current
      if (!alive || !element || !board.current) return
      element.setAttribute("data-measuring", "")
      const roots = Array.from(board.current.querySelectorAll<HTMLElement>("[data-bp-root] > *"))
      roots.forEach((root) => { root.dataset.bpName = root.parentElement?.dataset.bpRoot })
      const next = readBlueprint(board.current, roots)
      element.removeAttribute("data-measuring")
      setBlueprint(next)
    })
    return () => { alive = false }
  }, [sceneId])

  React.useEffect(() => {
    const element = stage.current
    if (!element || typeof IntersectionObserver !== "function") return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.5 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const play = React.useCallback((from: number) => {
    for (const animation of filmAnimations(stage.current)) {
      animation.currentTime = from
      animation.play()
    }
    setTime(from)
    setState("playing")
  }, [])

  const pause = React.useCallback(() => {
    for (const animation of filmAnimations(stage.current)) animation.pause()
    setState("paused")
  }, [])

  const seek = React.useCallback((to: number) => {
    for (const animation of filmAnimations(stage.current)) {
      animation.pause()
      animation.currentTime = to
    }
    setTime(to)
    setState(to >= FILM.duration ? "done" : "paused")
  }, [])

  // Each scene plays once on its own, the first time it is drawn and on screen.
  React.useEffect(() => {
    if (!blueprint || !inView || reduced || played.current === sceneId) return
    played.current = sceneId
    play(0)
  }, [blueprint, inView, reduced, sceneId, play])

  React.useEffect(() => {
    if (state !== "playing") return
    const started = performance.now() - time
    const timer = window.setInterval(() => {
      const now = Math.min(FILM.duration, performance.now() - started)
      setTime(now)
      if (now >= FILM.duration) setState("done")
    }, 100)
    return () => window.clearInterval(timer)
    // The clock restarts only when playback does.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  const centre = { x: BOARD.width / 2, y: BOARD.height / 2 }
  const facts = blueprint?.items ?? []
  const shot = (index: number) => facts[Math.min(index, facts.length - 1)]?.centre ?? centre
  const focus = blueprint?.focus
  const boardStyle = {
    "--bw": BOARD.width,
    "--bh": BOARD.height,
    "--cx": centre.x,
    "--cy": centre.y,
    "--ax": focus?.corner.x ?? centre.x,
    "--ay": focus?.corner.y ?? centre.y,
    "--x0": shot(0).x,
    "--y0": shot(0).y,
    "--x1": shot(1).x,
    "--y1": shot(1).y,
    "--x2": shot(2).x,
    "--y2": shot(2).y,
    "--tx": focus?.target.x ?? 0,
    "--ty": focus?.target.y ?? 0,
  } as React.CSSProperties

  const lines = blueprint?.parts.length ?? 0
  const playing = state === "playing"

  return (
    <Chapter
      id="blueprint"
      number="01"
      title="Blueprint film"
      claim="Each part is drawn from its real measurements, then the lines turn into the part itself: the surface first, then every label, icon and button where its line was. It lifts off the paper, settles, and the page develops underneath."
      controls={
        <>
          <Control label="Scene">
            <SegmentedControl aria-label="Scene" density="compact" value={sceneId} onValueChange={(value) => { if (typeof value === "string" && value) { played.current = ""; setSceneId(value) } }}>
              {filmScenes.map((item) => <SegmentedControlItem key={item.id} value={item.id}>{item.label}</SegmentedControlItem>)}
            </SegmentedControl>
          </Control>
          <Control label="Look">
            <SegmentedControl aria-label="Look" density="compact" value={look} onValueChange={(value) => { if (typeof value === "string" && value) setLook(value) }}>
              {filmLooks.map((item) => <SegmentedControlItem key={item.id} value={item.id}>{item.label}</SegmentedControlItem>)}
            </SegmentedControl>
          </Control>
          <Control label="Brand">
            <SegmentedControl aria-label="Brand" density="compact" value={brand} onValueChange={(value) => { const next = filmBrands.find((item) => item.id === value); if (next) setBrand(next.id) }}>
              {filmBrands.map((item) => <SegmentedControlItem key={item.id} value={item.id}>{item.label}</SegmentedControlItem>)}
            </SegmentedControl>
          </Control>
        </>
      }
      note={reduced
        ? "Motion is reduced on this device, so the film rests on its last frame."
        : "Drag the timeline to stop on any frame. Scene, look and brand can change while it plays; the film is drawn again from whatever components are on the board."}
    >
      {reduced ? null : (
        <div className="flex min-w-0 items-center gap-[var(--bh-space-xl-12)]">
          <Button
            variant="secondary"
            size="sm"
            disabled={!blueprint}
            aria-label={playing ? "Pause the film" : state === "done" ? "Replay the film" : "Play the film"}
            onClick={() => (playing ? pause() : play(state === "paused" ? time : 0))}
          >
            {playing
              ? <PauseIcon aria-hidden="true" data-icon="inline-start" />
              : state === "done"
                ? <ReplayIcon aria-hidden="true" data-icon="inline-start" />
                : <PlayArrowIcon aria-hidden="true" data-icon="inline-start" />}
            {playing ? "Pause" : state === "done" ? "Replay" : "Play"}
          </Button>
          <Slider
            aria-label="Film position"
            className="min-w-0 flex-1"
            min={0}
            max={FILM.duration}
            step={50}
            value={[Math.round(time)]}
            onValueChange={([value]) => seek(value)}
            ariaValueText={(value) => formatTime(value)}
            disabled={!blueprint}
          />
          <span className="bh-text-body-sm-regular shrink-0 tabular-nums text-[var(--bh-content-muted)]">{formatTime(time)} / {formatTime(FILM.duration)}</span>
        </div>
      )}
      <div
        ref={stage}
        className="bh-film"
        data-slot="reveal-film"
        data-state={state}
        data-scene={scene.id}
        data-look={look}
        data-ready={blueprint ? "" : undefined}
        dir="ltr"
      >
        <div className="bh-film__camera">
          <div className="bh-film__plane" style={boardStyle}>
            <div ref={board} className="bh-film__board">
              <div className="bh-film__grid" aria-hidden="true" />
              <svg className="bh-film__wire" aria-hidden="true" width={BOARD.width} height={BOARD.height} viewBox={`0 0 ${BOARD.width} ${BOARD.height}`}>
                <Rulers />
                {blueprint?.parts.map((part, index) => (part.kind === "outline" ? <Wire key={index} part={part} lift={part.reveal} /> : null))}
                {blueprint?.callouts.map((callout, index) => <Note key={index} callout={callout} />)}
              </svg>
              <Scene key={scene.id} brand={brand} mode="light" className="bh-film__items">
                <div className="bh-film__paper" aria-hidden="true" />
                <span className="bh-film__edge" aria-hidden="true" />
                {scene.items.map((item, index) => {
                  const fact = facts[index]
                  return (
                    <div
                      key={item.id}
                      className="bh-film__item"
                      data-solid={fact?.solid ? "" : undefined}
                      style={{ "--m": fact?.lift ?? FILM.develop, "--r": fact?.radius ?? 0 } as React.CSSProperties}
                    >
                      <span className="bh-film__shadow" aria-hidden="true" />
                      {SLAB_LAYERS.map((layer) => <span key={layer} className="bh-film__slab" aria-hidden="true" style={{ "--n": layer } as React.CSSProperties} />)}
                      <div className="bh-film__root" data-bp-root={item.name}>
                        <item.Screen />
                      </div>
                      {fact ? (
                        <svg className="bh-film__ghost" aria-hidden="true" width={1} height={1}>
                          <g transform={`translate(${-fact.origin.x} ${-fact.origin.y})`}>
                            {blueprint?.parts.map((part, partIndex) => (part.item === index && part.kind !== "outline" ? <Wire key={partIndex} part={part} lift={fact.lift} /> : null))}
                          </g>
                        </svg>
                      ) : null}
                    </div>
                  )
                })}
                <span className="bh-film__ripple" aria-hidden="true" />
                <span className="bh-film__cursor" aria-hidden="true" />
              </Scene>
            </div>
          </div>
        </div>
        <div className="bh-film__dof" data-edge="far" aria-hidden="true" />
        <div className="bh-film__dof" data-edge="near" aria-hidden="true" />
        <div className="bh-film__light" aria-hidden="true" />
      </div>
      <Readout>
        <span>
          {blueprint
            ? `${lines} lines drawn from ${scene.items.length} live components · ${blueprint.callouts.length} measurements read from the page`
            : "Measuring the components…"}
        </span>
      </Readout>
    </Chapter>
  )
}
