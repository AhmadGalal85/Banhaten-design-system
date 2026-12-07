import * as React from "react"

/**
 * The drawing kit: dimension lines, callouts, note boxes and tables, all in sheet units.
 * After the MIT-licensed kit in github.com/enesozturk/dimensional-drawing, rewritten as React parts.
 */

export const SHEET = { height: 1060, width: 1700 } as const
export const ARROW = "url(#dd-arrow)"
export const HATCH = "url(#dd-hatch)"

export type Row = [code: string, variable: string, value: string, token: string]

export function Defs() {
  return (
    <defs>
      <marker id="dd-arrow" markerHeight={7} markerUnits="userSpaceOnUse" markerWidth={7} orient="auto-start-reverse" refX={10} refY={5} viewBox="0 0 10 10">
        <path className="dd-arrow" d="M0,1.7 L10,5 L0,8.3 z" />
      </marker>
      <pattern height={5} id="dd-hatch" patternTransform="rotate(45)" patternUnits="userSpaceOnUse" width={5}>
        <line className="dd-hl" x1={0} x2={0} y1={0} y2={5} />
      </pattern>
    </defs>
  )
}

type DimBase = { dx?: number; dy?: number; label: string; word?: boolean }

/** Horizontal dimension. `e1`/`e2` are where the extension lines start (the feature); spans under 28 get outside arrows. */
export function DimH({ below, dx = 0, dy = 0, e1, e2, label, word, x1, x2, y }: DimBase & { below?: boolean; e1?: number | null; e2?: number | null; x1: number; x2: number; y: number }) {
  const ext = ([x, e]: [number, number | null | undefined], key: number) => {
    if (e == null) return null
    const s = Math.sign(y - e) || 1
    return <line className="dd-ext" key={key} x1={x} x2={x} y1={e + s * 3} y2={y + s * 5} />
  }
  return (
    <g>
      {[[x1, e1] as [number, number | null | undefined], [x2, e2] as [number, number | null | undefined]].map(ext)}
      {x2 - x1 >= 28 ? (
        <line className="dd-dl" markerEnd={ARROW} markerStart={ARROW} x1={x1} x2={x2} y1={y} y2={y} />
      ) : (
        <>
          <line className="dd-dl" markerEnd={ARROW} x1={x1 - 13} x2={x1} y1={y} y2={y} />
          <line className="dd-dl" markerEnd={ARROW} x1={x2 + 13} x2={x2} y1={y} y2={y} />
          <line className="dd-dl" x1={x1} x2={x2} y1={y} y2={y} />
        </>
      )}
      <text className={word ? "dd-dts" : "dd-dt"} textAnchor="middle" x={(x1 + x2) / 2 + dx} y={(below ? y + 13 : y - 4) + dy}>{label}</text>
    </g>
  )
}

/** Vertical dimension. With `side` the label sits beside the line; without, it is rotated along it. */
export function DimV({ dx = 0, dy = 0, e1, e2, label, side, word, x, y1, y2 }: DimBase & { e1?: number | null; e2?: number | null; side?: "l" | "r"; x: number; y1: number; y2: number }) {
  const ext = ([y, e]: [number, number | null | undefined], key: number) => {
    if (e == null) return null
    const s = Math.sign(x - e) || 1
    return <line className="dd-ext" key={key} x1={e + s * 3} x2={x + s * 5} y1={y} y2={y} />
  }
  const c = (y1 + y2) / 2
  const cls = word ? "dd-dts" : "dd-dt"
  return (
    <g>
      {[[y1, e1] as [number, number | null | undefined], [y2, e2] as [number, number | null | undefined]].map(ext)}
      {y2 - y1 >= 28 ? (
        <line className="dd-dl" markerEnd={ARROW} markerStart={ARROW} x1={x} x2={x} y1={y1} y2={y2} />
      ) : (
        <>
          <line className="dd-dl" markerEnd={ARROW} x1={x} x2={x} y1={y1 - 13} y2={y1} />
          <line className="dd-dl" markerEnd={ARROW} x1={x} x2={x} y1={y2 + 13} y2={y2} />
          <line className="dd-dl" x1={x} x2={x} y1={y1} y2={y2} />
        </>
      )}
      {side ? (
        <text className={cls} textAnchor={side === "r" ? "start" : "end"} x={(side === "r" ? x + 6 : x - 6) + dx} y={c + 4 + dy}>{label}</text>
      ) : (
        <text className={cls} textAnchor="middle" transform={`rotate(-90 ${x - 5} ${c})`} x={x - 5} y={c}>{label}</text>
      )}
    </g>
  )
}

/** A dot on the feature, a leader, a short shoulder and the label. */
export function Callout({ dir, ex, ey, label, px, py, word }: { dir?: 1 | -1; ex: number; ey: number; label: string; px: number; py: number; word?: boolean }) {
  const s = dir ?? (ex >= px ? 1 : -1)
  return (
    <g>
      <circle className="dd-dot" cx={px} cy={py} r={1.8} />
      <polyline className="dd-lead" points={`${px},${py} ${ex},${ey} ${ex + s * 10},${ey}`} />
      <text className={word ? "dd-dts" : "dd-dt"} textAnchor={s > 0 ? "start" : "end"} x={ex + s * 14} y={ey + 4}>{label}</text>
    </g>
  )
}

export type Corner = "tl" | "tr" | "bl" | "br"

/** A radius callout from the middle of a corner arc. `x`/`y` is the square corner point. */
export function Rad({ corner, label, len = 22, r, x, y }: { corner: Corner; label: string; len?: number; r: number; x: number; y: number }) {
  const sx = corner.includes("l") ? -1 : 1
  const sy = corner.includes("t") ? -1 : 1
  const px = x - sx * r + sx * r * Math.SQRT1_2
  const py = y - sy * r + sy * r * Math.SQRT1_2
  return <Callout dir={sx as 1 | -1} ex={px + sx * len} ey={py + sy * len} label={label} px={px} py={py} />
}

/** A boxed note number, repeated on the drawing next to the feature the note is about. */
export function NoteBox({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g>
      <rect className="dd-nb" height={12} width={12} x={x - 6} y={y - 6} />
      <text className="dd-nbt" textAnchor="middle" x={x} y={y + 3.5}>{n}</text>
    </g>
  )
}

export function ViewTitle({ sub, title, x, y }: { sub?: string; title: string; x: number; y: number }) {
  return (
    <g>
      <text className="dd-vt" textAnchor="middle" x={x} y={y}>{title}</text>
      {sub ? <text className="dd-dts" textAnchor="middle" x={x} y={y + 14}>{sub}</text> : null}
    </g>
  )
}

export function SlotLabel({ align, box, label }: { align?: "l"; box: { h: number; w: number; x: number; y: number }; label: string }) {
  return (
    <text className="dd-sl" textAnchor={align === "l" ? "start" : "middle"} x={align === "l" ? box.x + 6 : box.x + box.w / 2} y={box.y + box.h / 2 + 3.2}>
      {label}
    </text>
  )
}

/** A dashed circle around a feature that is drawn larger in a detail view. */
export function DetailRef({ cx, cy, label, lx, ly, r }: { cx: number; cy: number; label: string; lx: number; ly: number; r: number }) {
  const a = Math.atan2(ly - cy, lx - cx)
  return (
    <g>
      <circle className="dd-ph" cx={cx} cy={cy} r={r} />
      <line className="dd-lead" x1={cx + r * Math.cos(a)} x2={lx} y1={cy + r * Math.sin(a)} y2={ly} />
      <text className="dd-dts" textAnchor={lx < cx ? "end" : "start"} x={lx + (lx < cx ? -4 : 4)} y={ly + 4}>{label}</text>
    </g>
  )
}

export const TABLE = { rowHeight: 17, widths: [40, 106, 82, 122] } as const
export const TABLE_WIDTH = TABLE.widths.reduce((sum, width) => sum + width, 0)

/** The height a table takes, with the gap before the next one. */
export const tableHeight = (rows: Row[]) => (rows.length + 1) * TABLE.rowHeight + 36

/** Code, what it is for, its value (measured, or a formula with its result) and the token behind it. */
export function Table({ rows, title, x, y }: { rows: Row[]; title: string; x: number; y: number }) {
  const all: Row[] = [["Code", "Variable", "Value", "Token"], ...rows]
  return (
    <g>
      <text className="dd-vt" x={x} y={y - 8}>{title}</text>
      {all.map((row, i) => {
        let cx = x
        return row.map((cell, j) => {
          const cellX = cx
          const width = TABLE.widths[j]
          cx += width
          return (
            <React.Fragment key={`${i}-${j}`}>
              <rect className="dd-thin" height={TABLE.rowHeight} width={width} x={cellX} y={y + i * TABLE.rowHeight} />
              <text className={i ? "dd-tc" : "dd-th"} textAnchor={j ? "middle" : "start"} x={cellX + (j ? width / 2 : 6)} y={y + i * TABLE.rowHeight + 12}>{cell}</text>
            </React.Fragment>
          )
        })
      })}
    </g>
  )
}

/** Notes, top-left of the sheet. A note numbered 0 is a general rule with no box. */
export function Notes({ list }: { list: [number, string][] }) {
  const NX = 50
  const NY = 58
  return (
    <g>
      <text className="dd-nth" x={NX} y={NY}>NOTES:</text>
      <text className="dd-nt" x={NX + 62} y={NY}>(UNLESS OTHERWISE SPECIFIED)</text>
      {list.map(([n, text], i) => {
        const y = NY + 30 + i * 24
        return n ? (
          <g key={i}>
            <NoteBox n={n} x={NX + 6} y={y - 4} />
            <text className="dd-nt" x={NX + 22} y={y}>{text}</text>
          </g>
        ) : (
          <text className="dd-nt" key={i} x={NX} y={y}>{text}</text>
        )
      })}
    </g>
  )
}

/** A rectangle whose top corners only are rounded: a full-bleed slot clipped by its container. */
export function topRounded(x: number, y: number, w: number, h: number, r: number) {
  return `M${x},${y + h} V${y + r} A${r} ${r} 0 0 1 ${x + r},${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w},${y + r} V${y + h} Z`
}
