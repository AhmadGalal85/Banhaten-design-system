import * as React from "react"
import { inertProps } from "@/lib/inert-props"
import {
  ArrowForward as ArrowForwardIcon,
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { AppHeader, AppHeaderEnd, AppHeaderStart } from "@/components/ui/app-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { DirectionProvider } from "@/hooks/use-direction"
import { useDocumentMode } from "../app/app-mode"
import type { BrandTheme } from "../app/types"
import { family, firstValues, type MemberValue } from "./family"
import {
  fitScale,
  localBox,
  MORPH,
  MORPH_EASING,
  paintedToken,
  partFrame,
  readPose,
  specLine,
  type Box,
  type Pose,
} from "./morph"
import "./morph.css"

const logo = new URL("../../../Logo/Banhaten logo.png", import.meta.url).href

const brands: { value: BrandTheme; label: string }[] = [
  { value: "gray", label: "Gray" },
  { value: "blue", label: "Blue" },
  { value: "green", label: "Green" },
  { value: "purple", label: "Purple" },
  { value: "orange", label: "Orange" },
]

/** How long a value is held before the next one, and how long the last one is held before the shape changes. */
export const MORPH_PACE = { hold: 1100, value: 800 } as const

type Reading = {
  bounds: Box
  key: Box | null
  keyToken: string | null
  shell: Box
  shellToken: string | null
  spec: string
}

const noop = () => {}
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))

/** Exploration, shape shift: eight controls shown as one thing changing shape. */
export default function MorphPage() {
  const reduce = React.useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, [])
  const [brand, setBrand] = React.useState<BrandTheme>("blue")
  const [view, setView] = React.useState<"clean" | "xray">("xray")
  const [playing, setPlaying] = React.useState(!reduce)
  const [index, setIndex] = React.useState(0)
  const [leaving, setLeaving] = React.useState<number | null>(null)
  const [morphing, setMorphing] = React.useState(false)
  const [values, setValues] = React.useState(firstValues)
  const [step, setStep] = React.useState(0)
  const [stage, setStage] = React.useState({ height: 0, width: 0 })
  const [reading, setReading] = React.useState<Reading | null>(null)
  const [specs, setSpecs] = React.useState<Record<string, { height: number; line: string; width: number }>>({})

  const stageRef = React.useRef<HTMLDivElement>(null)
  const layerRef = React.useRef<HTMLDivElement>(null)
  const currentRef = React.useRef<HTMLDivElement>(null)
  const leavingRef = React.useRef<HTMLDivElement>(null)
  const shellGhostRef = React.useRef<HTMLDivElement>(null)
  const keyGhostRef = React.useRef<HTMLDivElement>(null)
  const railRef = React.useRef<HTMLDivElement>(null)
  const fromRef = React.useRef<Pose | null>(null)
  const indexRef = React.useRef(index)
  const fromScaleRef = React.useRef(3)
  // Each control gets its own zoom, worked out from its real size in the family line.
  const scale = fitScale(stage, specs[family[index].id])
  const scaleRef = React.useRef(scale)
  indexRef.current = index
  scaleRef.current = scale

  useDocumentMode("light", "ltr", brand, "default", "inter", "noto-sans-arabic")
  React.useEffect(() => { document.title = "Banhaten — Shape shift" }, [])

  React.useLayoutEffect(() => {
    const element = stageRef.current
    if (!element) return
    const fit = () => {
      if (element.clientWidth > 0) setStage({ height: element.clientHeight, width: element.clientWidth })
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  /** Reads the control on stage: where its parts are, what they are painted with, and its numbers. */
  const measure = React.useCallback(() => {
    const stageElement = stageRef.current
    const layer = layerRef.current
    const current = currentRef.current
    if (!stageElement || !layer || !current) return
    const member = family[indexRef.current]
    const shell = current.querySelector(member.shell)
    if (!shell) return
    const key = member.key ? current.querySelector(member.key) : null
    const origin = stageElement.getBoundingClientRect()
    const pose = readPose(current, member, layer.getBoundingClientRect(), scaleRef.current)
    setReading({
      bounds: localBox(current.getBoundingClientRect(), origin, 1),
      key: key ? localBox(key.getBoundingClientRect(), origin, 1) : null,
      keyToken: key ? paintedToken(key) : null,
      shell: localBox(shell.getBoundingClientRect(), origin, 1),
      shellToken: paintedToken(shell),
      spec: pose ? specLine(pose) : "",
    })
  }, [])

  const go = React.useCallback((next: number) => {
    if (next === indexRef.current) return
    const layer = layerRef.current
    const current = currentRef.current
    fromRef.current = layer && current && !reduce
      ? readPose(current, family[indexRef.current], layer.getBoundingClientRect(), scaleRef.current)
      : null
    fromScaleRef.current = scaleRef.current
    const member = family[next]
    setValues((all) => ({ ...all, [member.id]: member.frames[0] }))
    setStep(0)
    setLeaving(fromRef.current ? indexRef.current : null)
    setIndex(next)
  }, [reduce])

  // The new control is in the page but not painted yet: read where it is, and send the ghosts there.
  React.useLayoutEffect(() => {
    const from = fromRef.current
    fromRef.current = null
    const layer = layerRef.current
    const current = currentRef.current
    const shellGhost = shellGhostRef.current
    const keyGhost = keyGhostRef.current
    const to = from && layer && current ? readPose(current, family[index], layer.getBoundingClientRect(), scaleRef.current) : null
    if (!from || !to || !layer || !current || !shellGhost || !keyGhost || typeof shellGhost.animate !== "function") {
      setLeaving(null)
      return
    }
    setMorphing(true)
    const travel = { delay: MORPH.travelStart, duration: MORPH.travel, easing: MORPH_EASING, fill: "both" as const }
    const animations = [
      layer.animate([{ transform: `scale(${fromScaleRef.current})` }, { transform: `scale(${scaleRef.current})` }], travel),
      shellGhost.animate([partFrame(from.shell), partFrame(to.shell)], travel),
      keyGhost.animate([partFrame(from.key), partFrame(to.key)], travel),
      current.animate(
        [{ opacity: 0 }, { offset: MORPH.enterStart / MORPH.duration, opacity: 0 }, { opacity: 1 }],
        { duration: MORPH.duration, fill: "both" }
      ),
    ]
    leavingRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: MORPH.leave, fill: "both" })
    const done = window.setTimeout(() => {
      for (const animation of animations) animation.cancel()
      setLeaving(null)
      setMorphing(false)
    }, MORPH.duration + 20)
    return () => {
      window.clearTimeout(done)
      for (const animation of animations) animation.cancel()
    }
  }, [index])

  // Parts move after a value changes (a handle slides), so read again once they settle.
  React.useEffect(() => {
    if (morphing) return
    const timers = [0, 180, 360].map((delay) => window.setTimeout(measure, delay))
    return () => { for (const timer of timers) window.clearTimeout(timer) }
  }, [brand, index, measure, morphing, scale, stage, values])

  // Each control plays its values, then turns into the next one.
  React.useEffect(() => {
    if (!playing || morphing) return
    const member = family[index]
    const last = step >= member.frames.length - 1
    const timer = window.setTimeout(() => {
      if (last) {
        go((index + 1) % family.length)
      } else {
        setValues((all) => ({ ...all, [member.id]: member.frames[step + 1] }))
        setStep(step + 1)
      }
    }, last ? MORPH_PACE.hold : MORPH_PACE.value)
    return () => window.clearTimeout(timer)
  }, [go, index, morphing, playing, step])

  // The family line shows every control at its real size, with its numbers read from it.
  const readFamily = React.useCallback(() => {
    const rail = railRef.current
    if (!rail) return
    const next: Record<string, { height: number; line: string; width: number }> = {}
    for (const member of family) {
      const element = rail.querySelector(`[data-member='${member.id}'] [data-slot='morph-still']`)
      if (!element) continue
      const box = element.getBoundingClientRect()
      const pose = readPose(element, member, box, 1)
      if (pose && box.width > 0) next[member.id] = { height: box.height, line: specLine(pose), width: box.width }
    }
    setSpecs(next)
  }, [])
  React.useEffect(() => {
    let live = true
    const timer = window.setTimeout(readFamily, 60)
    void document.fonts?.ready.then(() => { if (live) readFamily() })
    return () => { live = false; window.clearTimeout(timer) }
  }, [brand, readFamily])

  const member = family[index]
  const change = (id: string) => (value: MemberValue) => {
    setPlaying(false)
    setValues((all) => ({ ...all, [id]: value }))
  }
  const pick = (next: number) => { setPlaying(false); go(next) }
  const specimenStyle = (width?: number): React.CSSProperties => ({ width: width ?? "max-content" })

  const xray = view === "xray" && reading && !morphing ? reading : null
  const shellCenter = xray ? xray.shell.x + xray.shell.width / 2 : 0
  const keyCenter = xray?.key ? xray.key.x + xray.key.width / 2 : 0
  const labelTop = xray ? Math.min(xray.bounds.y, xray.key ? xray.key.y : xray.bounds.y) - 28 : 0
  const labelBottom = xray ? Math.max(xray.bounds.y + xray.bounds.height, xray.key ? xray.key.y + xray.key.height : 0) + 28 : 0
  const inStage = (x: number) => (stage.width > 0 ? clamp(x, Math.min(190, stage.width / 2), Math.max(stage.width - 190, stage.width / 2)) : x)

  return (
    <div className="min-h-screen bg-[var(--bh-bg-default)] text-[var(--bh-content-default)]" dir="ltr" lang="en">
      <DirectionProvider dir="ltr">
        <AppHeader dir="ltr" lang="en" className="sticky top-0 z-40">
          <AppHeaderStart className="min-w-0">
            <a href="#welcome" className="flex items-center gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-lg-8)] text-[var(--bh-content-default)] focus-visible:shadow-[var(--elevation-component-focus-ring)] focus-visible:outline-none">
              <img src={logo} alt="" width={28} height={28} className="size-[28px] rounded-[var(--bh-radius-md-6)]" />
              <span className="bh-text-body-md-semibold max-sm:sr-only">Banhaten</span>
            </a>
          </AppHeaderStart>
          <AppHeaderEnd className="ms-auto">
            <Button asChild size="sm" variant="ghost"><a href="#morph">Shape shift</a></Button>
            <Button asChild size="sm">
              <a href="#showcase">Showcase<ArrowForwardIcon aria-hidden="true" data-icon="inline-end" data-rtl-flip="true" /></a>
            </Button>
          </AppHeaderEnd>
        </AppHeader>

        <main id="morph-main" className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-[var(--bh-space-5xl-24)] px-[var(--bh-space-3xl-16)] pb-[var(--bh-space-9xl-64)] pt-[var(--bh-space-6xl-32)] md:px-[var(--bh-space-6xl-32)]">
          <header className="flex flex-wrap items-end justify-between gap-[var(--bh-space-3xl-16)]">
            <div className="grid max-w-[640px] gap-[var(--bh-space-md-8)]">
              <span className="bh-text-body-sm-medium text-[var(--bh-content-subtle)]">Exploration · Shape shift</span>
              <h1 className="m-0 text-balance bh-text-heading-lg-semibold text-[var(--bh-content-default)]">
                One control, eight shapes.
              </h1>
              <p className="m-0 bh-text-body-sm-regular text-pretty text-[var(--bh-content-muted)]">
                A checkbox, a toggle, a stepper, a slider and a radio are the same two parts: a surface and the piece that moves on it. Every shape is the real component, and you can use it. The change between them is drawn from sizes, corners and colours read off the live parts.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
              <SegmentedControl aria-label="View" density="compact" onValueChange={(value) => setView(value === "clean" ? "clean" : "xray")} value={view}>
                <SegmentedControlItem value="xray">X-ray</SegmentedControlItem>
                <SegmentedControlItem value="clean">Clean</SegmentedControlItem>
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
            </div>
          </header>

          <div className="bh-morph" data-morphing={morphing ? "true" : undefined} data-slot="morph-stage" data-view={view} ref={stageRef}>
            <div className="bh-morph__caption">
              <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{member.name}</span>
              <span className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{`${index + 1} of ${family.length} · <${member.component} />`}</span>
            </div>

            <div className="bh-morph__layer" ref={layerRef} style={{ "--k": scale } as React.CSSProperties}>
              <div aria-hidden="true" className="bh-morph__ghost" data-slot="morph-ghost-shell" ref={shellGhostRef} />
              <div aria-hidden="true" className="bh-morph__ghost" data-slot="morph-ghost-key" ref={keyGhostRef} />
              {leaving !== null ? (
                <div aria-hidden="true" className="bh-morph__specimen" {...inertProps} key={`leaving-${family[leaving].id}`} ref={leavingRef} style={specimenStyle(family[leaving].width)}>
                  {family[leaving].render(values[family[leaving].id], noop)}
                </div>
              ) : null}
              <div className="bh-morph__specimen" data-member={member.id} data-slot="morph-specimen" key={member.id} ref={currentRef} style={specimenStyle(member.width)}>
                {member.render(values[member.id], change(member.id))}
              </div>
            </div>

            {xray ? (
              <div aria-hidden="true" className="bh-morph__xray" data-slot="morph-xray" key={member.id}>
                <svg className="bh-morph__lines">
                  <rect className="bh-morph__outline" height={xray.shell.height + 8} rx={6} width={xray.shell.width + 8} x={xray.shell.x - 4} y={xray.shell.y - 4} />
                  <path d={`M${shellCenter} ${xray.shell.y + xray.shell.height + 4}V${labelBottom}`} />
                  <circle cx={shellCenter} cy={xray.shell.y + xray.shell.height + 4} r={3} />
                  {xray.key ? (
                    <>
                      <rect className="bh-morph__outline" data-part="key" height={xray.key.height + 8} rx={6} width={xray.key.width + 8} x={xray.key.x - 4} y={xray.key.y - 4} />
                      <path d={`M${keyCenter} ${xray.key.y - 4}V${labelTop}`} />
                      <circle cx={keyCenter} cy={xray.key.y - 4} r={3} />
                    </>
                  ) : null}
                </svg>
                {xray.key && member.keyLabel ? (
                  <div className="bh-morph__label" data-side="top" style={{ left: inStage(keyCenter), top: labelTop }}>
                    <Badge badgeStyle="solid" color="neutral" size="sm">{member.keyLabel}</Badge>
                    {xray.keyToken ? <Badge badgeStyle="outline" className="bg-[var(--bh-bg-default)]" color="neutral" size="sm">{xray.keyToken}</Badge> : null}
                  </div>
                ) : null}
                <div className="bh-morph__label" data-side="bottom" style={{ left: inStage(shellCenter), top: labelBottom }}>
                  <Badge badgeStyle="solid" color="neutral" size="sm">{member.shellLabel}</Badge>
                  <Badge badgeStyle="outline" className="bg-[var(--bh-bg-default)]" color="neutral" size="sm">{xray.spec}</Badge>
                  {xray.shellToken ? <Badge badgeStyle="outline" className="bg-[var(--bh-bg-default)]" color="neutral" size="sm">{xray.shellToken}</Badge> : null}
                </div>
              </div>
            ) : null}
          </div>

          <section aria-labelledby="morph-family" className="grid gap-[var(--bh-space-xl-12)]">
            <div className="grid gap-[var(--bh-space-xs-4)]">
              <h2 className="m-0 bh-text-body-md-semibold text-[var(--bh-content-default)]" id="morph-family">The family line</h2>
              <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-muted)]">
                All eight at their real size, with the numbers read from each one. Pick any of them to send the stage there.
              </p>
            </div>
            <div className="bh-morph__rail" ref={railRef}>
              {family.map((item, position) => (
                <div className="bh-morph__member" data-current={position === index ? "true" : undefined} data-member={item.id} key={item.id}>
                  <span aria-hidden="true" className="bh-morph__still" data-slot="morph-still" {...inertProps} style={specimenStyle(item.width)}>
                    {item.render(item.still, noop)}
                  </span>
                  <button aria-pressed={position === index} className="bh-morph__pick" onClick={() => pick(position)} type="button">
                    <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{item.name}</span>
                    <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{specs[item.id]?.line ?? "Measuring…"}</span>
                  </button>
                </div>
              ))}
            </div>
          </section>
        </main>
      </DirectionProvider>
    </div>
  )
}
