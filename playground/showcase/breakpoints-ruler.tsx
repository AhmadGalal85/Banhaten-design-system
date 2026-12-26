import * as React from "react"

import type { Finding, FindingKind } from "./breakpoints-measure"

/** The same four shapes on the ruler and in the note, so each kind reads without its color. */
export function Marker({ kind }: { kind: FindingKind }) {
  return (
    <svg aria-hidden className="bp-marker" data-kind={kind} height="10" viewBox="0 0 10 10" width="10">
      {kind === "switch" && <path d="M1 1h8L5 9z" fill="currentColor" stroke="currentColor" strokeLinejoin="round" />}
      {kind === "wrap" && <rect fill="currentColor" height="10" rx="1" width="2" x="4" />}
      {kind === "clip" && <circle cx="5" cy="5" fill="none" r="3.5" stroke="currentColor" strokeWidth="1.5" />}
      {kind === "spill" && <path d="M5 0.5 9.5 5 5 9.5 0.5 5z" fill="currentColor" />}
    </svg>
  )
}

export const kindNames: Record<FindingKind, string> = {
  clip: "Cut short", spill: "Overflow", switch: "Layout change", wrap: "Wrap",
}

/** Marks too close to sit side by side go one lane down. */
export function lanes(positions: number[], gap = 11) {
  const last: number[] = []
  return positions.map((x) => {
    let lane = last.findIndex((taken) => Math.abs(taken - x) >= gap)
    if (lane < 0) lane = last.length < 3 ? last.length : 2
    last[lane] = x
    return lane
  })
}

function ticks(end: number, scale: number, every: number, skip: number, height: number) {
  let path = ""
  for (let px = 0; px <= end; px += every) {
    if (skip && px % skip === 0) continue
    path += `M${Math.round(px * scale) + 0.5} 0v${height}`
  }
  return path
}

const Scale = React.memo(function Scale({ end, scale }: { end: number; scale: number }) {
  const fine = scale >= 0.8 ? 8 : 16
  return (
    <>
        <path d={ticks(end, scale, fine, 32, 5)} data-tick="fine" />
        <path d={ticks(end, scale, 32, 64, 8)} data-tick="half" />
        <path d={ticks(end, scale, 64, 0, 12)} data-tick="full" />
    </>
  )
})

type RulerProps = {
  activeId?: string
  end: number
  marks: Finding[]
  max: number
  min: number
  onDrag: (px: number) => void
  onPick: (finding: Finding) => void
  onStep: (by: number) => void
  scale: number
  width: number
}

export function Ruler({ activeId, end, marks, max, min, onDrag, onPick, onStep, scale, width }: RulerProps) {
  const track = React.useRef<HTMLDivElement>(null)
  const [dragging, setDragging] = React.useState(false)
  const grab = React.useRef(0)
  const clamp = (px: number) => Math.min(max, Math.max(min, Math.round(px)))
  const pxAt = (clientX: number) => (clientX - track.current!.getBoundingClientRect().left) / scale

  const handlers = {
    onLostPointerCapture: () => setDragging(false),
    onPointerDown: (event: React.PointerEvent) => {
      if (event.button !== 0) return
      event.currentTarget.setPointerCapture(event.pointerId)
      // Keep the grab point under the pointer, so pressing alone never moves the edge.
      grab.current = pxAt(event.clientX) - width
      setDragging(true)
    },
    onPointerMove: (event: React.PointerEvent) => {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) onDrag(clamp(pxAt(event.clientX) - grab.current))
    },
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    const by = event.shiftKey ? 10 : 1
    const to = { ArrowDown: width - by, ArrowLeft: width - by, ArrowRight: width + by, ArrowUp: width + by, End: max, Home: min }[event.key]
    if (to !== undefined) onDrag(clamp(to))
    else if (event.key === "PageDown") onStep(1)
    else if (event.key === "PageUp") onStep(-1)
    else return
    event.preventDefault()
  }

  const labelEvery = 64 * scale >= 40 ? 64 : 128
  const labels = Array.from({ length: Math.floor(end / labelEvery) + 1 }, (_, index) => index * labelEvery)
  const lane = lanes(marks.map((mark) => mark.px * scale))
  const edge = width * scale

  return (
    <>
    <div className="bp-ruler" data-dragging={dragging || undefined} ref={track}>
      <svg aria-hidden className="bp-ticks" height="12" width={end * scale + 1}>
        <clipPath id="bp-within"><rect height="12" width={edge + 1} /></clipPath>
        <g data-past><Scale end={end} scale={scale} /></g>
        <g clipPath="url(#bp-within)"><Scale end={end} scale={scale} /></g>
      </svg>
      <span aria-hidden className="bp-fine" />
      <div aria-hidden className="bp-labels">
        {labels.map((px) => (
          <span data-near={Math.abs(px * scale - edge) < 24 || undefined} data-past={px > width || undefined} key={px} style={{ left: px * scale }}>{px}</span>
        ))}
      </div>
      <div className="bp-marks">
        {marks.map((mark, index) => (
          <button
            aria-label={`${kindNames[mark.kind]}, ${mark.px} pixels: ${mark.subject ? `“${mark.subject}” ` : ""}${mark.title}`}
            data-active={mark.id === activeId || undefined}
            data-kind={mark.kind}
            key={mark.id}
            onClick={() => onPick(mark)}
            style={{ left: mark.px * scale, top: lane[index] * 11 }}
            tabIndex={-1}
            title={`${mark.px} px`}
            type="button"
          >
            <Marker kind={mark.kind} />
          </button>
        ))}
      </div>
      <span aria-hidden className="bp-line" data-side="start" />
      <span aria-hidden className="bp-line" data-side="edge" />
      <div
        {...handlers}
        aria-label="Width"
        aria-valuemax={max}
        aria-valuemin={min}
        aria-valuenow={width}
        aria-valuetext={`${width} pixels`}
        className="bp-knob"
        onKeyDown={onKeyDown}
        role="slider"
        tabIndex={0}
      >
        <span className="bp-readout">{width} <small>px</small></span>
      </div>
    </div>
    {/* The lines carry on down the example, which can scroll away under the ruler. */}
    <span aria-hidden className="bp-line" data-side="start" />
    <span aria-hidden className="bp-line" data-side="edge" />
    <div {...handlers} aria-hidden className="bp-grip" data-dragging={dragging || undefined} />
    </>
  )
}
