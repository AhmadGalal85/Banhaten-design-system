import * as React from "react"
import { createPortal } from "react-dom"
import {
  ArrowSelectorTool as ArrowSelectorToolIcon,
  ArrowUpward as ArrowUpwardIcon,
  Close as CloseIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
  Straighten as StraightenIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { pixels, surroundingDistances, spacingEquivalent, type Bounds, type DistanceGuide } from "./spacing-measurements"
import "./spacing-inspector.css"

type Metric = { label: string; value: string; token: string | null }
type Measurement = { rect: Bounds; padding: number[]; border: number[]; metrics: Metric[]; guides: DistanceGuide[]; name: string }
const sides = ["top", "right", "bottom", "left"] as const

function measure(element: HTMLElement): Measurement {
  const style = getComputedStyle(element)
  const rect = element.getBoundingClientRect()
  const read = (property: string) => Number.parseFloat(style.getPropertyValue(property)) || 0
  const padding = sides.map((side) => read(`padding-${side}`))
  const border = sides.map((side) => read(`border-${side}-width`))
  const metrics: Metric[] = []
  const metric = (label: string, property: string) => {
    const value = style.getPropertyValue(property)
    metrics.push({ label, value, token: spacingEquivalent(value, style) })
  }
  sides.forEach((side) => metric(`Padding ${side}`, `padding-${side}`))
  if (style.display.includes("flex") || style.display.includes("grid")) {
    metric("Row gap", "row-gap")
    metric("Column gap", "column-gap")
  }
  sides.filter((side) => read(`margin-${side}`) !== 0 || style.getPropertyValue(`margin-${side}`) === "auto").forEach((side) => metric(`Margin ${side}`, `margin-${side}`))
  const scope = element.closest(".bh-template-directory, .bh-template-detail__viewport") ?? element.closest(".bh-template-canvas__body")!
  // Include nested neighbors in other branches, not just direct siblings. Ancestors
  // and descendants belong to the selected box and are not surrounding elements.
  const neighbors = Array.from(scope.querySelectorAll("*"))
    .filter((candidate) => (candidate instanceof HTMLElement || candidate instanceof SVGSVGElement) && candidate !== element && !candidate.contains(element) && !element.contains(candidate))
    .map((candidate) => candidate.getBoundingClientRect())
  let container = element.parentElement
  while (container?.parentElement && (!container.getBoundingClientRect().width || !container.getBoundingClientRect().height)) container = container.parentElement
  const guides = surroundingDistances(rect, neighbors, container?.getBoundingClientRect() ?? rect)
  const name = element.getAttribute("aria-label") || element.getAttribute("data-slot") || `${element.tagName.toLowerCase()}${element.classList[0] ? `.${element.classList[0]}` : ""}`
  return { rect, padding, border, metrics, guides, name }
}

function SpacingOverlay({ measurement }: { measurement: Measurement }) {
  const { rect, padding: [top, right, bottom, left], border, guides } = measurement
  const innerWidth = Math.max(0, rect.width - border[1] - border[3])
  const innerHeight = Math.max(0, rect.height - border[0] - border[2])
  return <div className="bh-spacing__overlay" aria-hidden="true">
    <div className="bh-spacing__outline" style={{ left: rect.left, top: rect.top, width: rect.width, height: rect.height }}>
      <span className="bh-spacing__padding" style={{ left: border[3], top: border[0], width: innerWidth, height: top }} />
      <span className="bh-spacing__padding" style={{ left: border[3], bottom: border[2], width: innerWidth, height: bottom }} />
      <span className="bh-spacing__padding" style={{ left: border[3], top: border[0] + top, width: left, height: Math.max(0, innerHeight - top - bottom) }} />
      <span className="bh-spacing__padding" style={{ right: border[1], top: border[0] + top, width: right, height: Math.max(0, innerHeight - top - bottom) }} />
    </div>
    {guides.map((guide) => <div key={guide.side} className="bh-spacing__ruler" data-axis={guide.axis} data-side={guide.side} data-zero={guide.distance === 0 || undefined} style={{ left: guide.x, top: guide.y, width: guide.axis === "horizontal" ? guide.distance : 0, height: guide.axis === "vertical" ? guide.distance : 0 }}><span>{guide.to === "Container edge" ? "Edge" : "Gap"} {pixels(guide.distance)}</span></div>)}
  </div>
}

export function TemplateSpacingInspector({ children }: { children: React.ReactNode }) {
  const root = React.useRef<HTMLDivElement>(null)
  const toggle = React.useRef<HTMLButtonElement>(null)
  const [enabled, setEnabled] = React.useState(false)
  const [expanded, setExpanded] = React.useState(true)
  const [pinned, setPinned] = React.useState(false)
  const [selected, setSelected] = React.useState<HTMLElement | null>(null)
  const [measurement, setMeasurement] = React.useState<Measurement | null>(null)

  const stop = React.useCallback(() => { setEnabled(false); setSelected(null); setMeasurement(null); setPinned(false); requestAnimationFrame(() => toggle.current?.focus()) }, [])
  React.useEffect(() => {
    if (!enabled) return
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { event.preventDefault(); stop() } }
    window.addEventListener("keydown", escape, true)
    return () => window.removeEventListener("keydown", escape, true)
  }, [enabled, stop])

  React.useEffect(() => {
    if (!enabled || !selected) return
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (selected.isConnected) setMeasurement(measure(selected))
        else { setSelected(null); setMeasurement(null); setPinned(false) }
      })
    }
    setMeasurement(measure(selected))
    const observer = new ResizeObserver(update)
    observer.observe(selected)
    if (selected.parentElement) observer.observe(selected.parentElement)
    window.addEventListener("scroll", update, true)
    window.addEventListener("resize", update)
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener("scroll", update, true); window.removeEventListener("resize", update) }
  }, [enabled, selected])

  function target(event: React.SyntheticEvent) {
    if (!(event.target instanceof Element)) return null
    const element = event.target instanceof HTMLElement ? event.target : event.target.closest("svg")?.parentElement
    return element instanceof HTMLElement && element.closest(".bh-template-canvas__body") && root.current?.contains(element) ? element : null
  }
  function select(event: React.SyntheticEvent, pin = false) {
    if (!enabled || (pinned && !pin)) return
    const element = target(event)
    if (!element) return
    if (pin) { event.preventDefault(); event.stopPropagation(); setPinned(true) }
    setSelected(element)
  }
  const parent = selected?.parentElement
  const canInspectParent = !!parent?.closest(".bh-template-canvas__body")

  return <div ref={root} className="bh-spacing-scope" data-inspecting={enabled || undefined}
    onPointerOverCapture={(event) => select(event)} onFocusCapture={(event) => select(event)}
    onPointerDownCapture={(event) => { if (enabled && target(event)) { event.preventDefault(); event.stopPropagation() } }}
    onClickCapture={(event) => select(event, true)}
    onKeyDownCapture={(event) => { if (event.key === "Enter" || event.key === " ") select(event, true) }}>
    {children}
    {createPortal(<>
      {enabled && measurement && <SpacingOverlay measurement={measurement} />}
      <aside className="bh-spacing__dock" aria-label="Template spacing inspector">
        {!enabled ? <Button ref={toggle} variant="outline" size="icon" aria-label="Inspect spacing" title="Inspect spacing" aria-pressed={false} onClick={() => setEnabled(true)}><StraightenIcon aria-hidden="true" /></Button> : <div className="bh-spacing__panel">
          <div className="bh-spacing__heading"><strong>Spacing inspector</strong><div className="bh-spacing__actions"><Button size="icon-md" variant="ghost" aria-label={expanded ? "Collapse spacing inspector" : "Expand spacing inspector"} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? <KeyboardArrowDownIcon aria-hidden="true" /> : <KeyboardArrowUpIcon aria-hidden="true" />}</Button><Button size="icon-md" variant="ghost" aria-label="Close spacing inspector" onClick={stop}><CloseIcon aria-hidden="true" /></Button></div></div>
          {expanded ? <ScrollArea className="bh-spacing__scroll" type="auto" viewportProps={{ "aria-label": "Spacing measurements", role: "region" }}><div className="bh-spacing__content">
          <p className="bh-spacing__hint">{pinned ? "Pinned · Select another element to compare." : "Point or tab to an element. Click to pin."} Esc to exit.</p>
          {measurement ? <>
            <div className="bh-spacing__selection"><strong>{measurement.name}</strong><span>{pixels(measurement.rect.width)} × {pixels(measurement.rect.height)}</span></div>
            <div className="bh-spacing__actions"><Button size="md" variant="outline" disabled={!canInspectParent} onClick={() => { if (parent && canInspectParent) { setSelected(parent); setPinned(true) } }}><ArrowUpwardIcon aria-hidden="true" />Inspect parent</Button><Button size="md" variant="ghost" disabled={!pinned} onClick={() => setPinned(false)}><ArrowSelectorToolIcon aria-hidden="true" />Unpin</Button></div>
            <div className="bh-spacing__measurements">
              <strong className="bh-spacing__subheading">Padding and layout</strong><dl>{measurement.metrics.map(({ label, value, token }) => <div key={label}><dt>{label}</dt><dd><strong>{value === "normal" ? "0px (normal)" : value}</strong><code>{token ? token.replace("--bh-", "") : value === "normal" ? "No explicit gap" : "No spacing token match"}</code></dd></div>)}</dl>
              <strong className="bh-spacing__subheading">Outside the selected box</strong><dl>{measurement.guides.map((guide) => <div key={guide.side}><dt>{guide.side === "Above" ? "Top" : guide.side === "Below" ? "Bottom" : guide.side}</dt><dd><strong>{pixels(guide.distance)}</strong><code>{guide.to}</code></dd></div>)}</dl>
            </div>
            <p className="bh-spacing__hint">Shading shows padding inside the box. Edge and Gap labels measure outside it. 0px means the boxes touch; it does not mean zero padding. Token names are computed-value equivalents.</p>
          </> : <p className="bh-spacing__hint">Select any element inside a template to see its measurements.</p>}
          </div></ScrollArea> : <p className="bh-spacing__hint">Click an element to pin its spacing. Expand for details.</p>}
        </div>}
      </aside>
    </>, document.body)}
  </div>
}
