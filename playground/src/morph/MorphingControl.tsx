import { useState, type CSSProperties } from "react"
import "./morphing-control.css"

export type MorphState =
  | { shape: "checkbox" | "switch" | "radio"; value: boolean }
  | { shape: "stepper" | "slider" | "scrubber"; value: number }
  | { shape: "segments"; value: 0 | 1 | 2 }
  | { shape: "chips"; value: readonly number[] }

export type Shape = MorphState["shape"]
type Options = readonly [string, string, string]

export type MorphingControlProps = {
  state: MorphState
  onChange: (next: MorphState) => void
  label: string
  segments?: Options
  chips?: Options
  low?: string
  high?: string
  decrease?: string
  increase?: string
}

const clamp = (value: number, max: number) => Math.min(max, Math.max(0, Math.round(value)))

/** Geometry in logical pixels at 36px high. All shapes use the same track and thumb. */
export function controlLayout({ shape, value }: MorphState) {
  const chipWidths = [84, 86, 68].map((width, i) =>
    width + (shape === "chips" && value.includes(i) ? 20 : 0))
  const chips = [0, chipWidths[0] + 10, chipWidths[0] + chipWidths[1] + 20]
  const width = {
    checkbox: 36, switch: 66, stepper: 124, segments: 212, slider: 288, scrubber: 288,
    radio: 36, chips: chips[2] + chipWidths[2],
  }[shape]
  const amount = typeof value === "number" ? clamp(value, 100) : 0
  const percent = shape === "slider" ? Math.round(amount / 20) * 20 : amount
  const stop = 4 + 258 * percent / 100
  const fill = shape === "slider" ? stop + 26 : shape === "scrubber" ? width * percent / 100 : 0
  const selected = shape === "chips" ? value.includes(0) : value === true
  // A thumb can become a check, a stepper key, a selection, a grip or a dot.
  const [x, w, h] = {
    checkbox: selected ? [18, 0, 0] : [4, 28, 28],
    switch: [selected ? 40 : 4, 22, 28],
    stepper: [92, 28, 28],
    segments: [4 + 68 * amount, 68, 28],
    slider: [stop, 22, 28],
    scrubber: [Math.max(2, fill - 6), 2, 20],
    radio: selected ? [11, 14, 14] : [4, 28, 28],
    chips: [chipWidths[0] / 2, 0, 0],
  }[shape]
  return { width, chipWidths, chips, x, w, h, fill, percent, selected, radius: shape === "radio" ? 18 : 8 }
}

function Check() {
  return (
    <svg className="mc-check" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 10.6 8 15.4 17 4.8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
    </svg>
  )
}

/** Keep this component mounted when changing state so transitions retarget from the current frame. */
export function MorphingControl({
  state, onChange, label, segments = ["Day", "Week", "Month"], chips = ["Design", "Motion", "Code"],
  low = "Low", high = "High", decrease = "Decrease", increase = "Increase",
}: MorphingControlProps) {
  const { shape, value } = state
  const { width, chipWidths, chips: positions, x, w, h, fill, selected, radius, percent } = controlLayout(state)
  const [dragging, setDragging] = useState(false)
  const range = shape === "slider" || shape === "scrubber"
  const binary = shape === "checkbox" || shape === "switch" || shape === "radio"
  const count = shape === "stepper" ? clamp(value, 99) : 0
  const layout = {
    "--width": width, "--plate": shape === "chips" ? chipWidths[0] : width, "--radius": radius,
    "--x": x, "--w": w, "--h": h, "--fill": fill,
  } as CSSProperties

  const ends = <span className="mc-ends" aria-hidden="true"><span>{low}</span><span>{high}</span></span>
  return (
    <div className="morph-control" data-shape={shape} data-selected={selected || undefined}
      data-dragging={dragging && range || undefined} style={layout}
      role={binary || range ? undefined : "group"} aria-label={binary || range ? undefined : label}>
      <div className="mc-plate" aria-hidden="true">
        {ends}
        <div className="mc-fill">{ends}</div>
        <div className="mc-ticks">
          {[0, 20, 40, 60, 80, 100].map(tick => (
            <i key={tick} data-passed={tick < percent || undefined} />
          ))}
        </div>
        <span className="mc-mark"><Check /></span>
        <span className="mc-minus" />
        <span className="mc-thumb" />
      </div>

      {binary && (
        <button type="button" className="mc-hit" role={shape} aria-label={label} aria-checked={value}
          onClick={() => onChange({ shape, value: shape === "radio" || !value })} />
      )}
      {shape === "stepper" && (
        <div className="mc-row mc-stepper">
          <button type="button" aria-label={decrease} disabled={!count}
            onClick={() => onChange({ shape, value: count - 1 })}>−</button>
          <output key={count}>{count}</output>
          <button type="button" aria-label={increase} disabled={count === 99}
            onClick={() => onChange({ shape, value: count + 1 })}>+</button>
        </div>
      )}
      {shape === "segments" && (
        <div className="mc-row mc-segments">
          {segments.map((text, i) => (
            <button key={i} type="button" aria-pressed={value === i}
              onClick={() => onChange({ shape, value: i as 0 | 1 | 2 })}>{text}</button>
          ))}
        </div>
      )}
      {range && (
        <input className="mc-hit" type="range" aria-label={label} min={0} max={100}
          step={shape === "slider" ? 20 : 1} value={percent}
          onPointerDown={event => {
            event.currentTarget.setPointerCapture(event.pointerId)
            setDragging(true)
          }}
          onLostPointerCapture={() => setDragging(false)}
          onChange={event => onChange({ shape, value: event.currentTarget.valueAsNumber })} />
      )}
      {chips.map((text, i) => {
        const active = shape === "chips" && value.includes(i)
        return (
          <button key={i} type="button" className="mc-chip" disabled={shape !== "chips"}
            aria-hidden={shape !== "chips"} aria-pressed={active}
            style={{ "--start": positions[i], "--chip": chipWidths[i] } as CSSProperties}
            onClick={() => {
              if (shape === "chips") onChange({ shape, value: active ? value.filter(n => n !== i) : [...value, i] })
            }}>
            <Check /><span>{text}</span>
          </button>
        )
      })}
    </div>
  )
}
