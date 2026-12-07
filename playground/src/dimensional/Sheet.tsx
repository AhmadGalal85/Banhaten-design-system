import * as React from "react"

import {
  Defs,
  DetailRef,
  DimH,
  DimV,
  HATCH,
  NoteBox,
  Notes,
  Rad,
  SHEET,
  SlotLabel,
  Table,
  tableHeight,
  topRounded,
  ViewTitle,
  type Corner,
  type Row,
} from "./kit"
import { beatAt, createFilm, FILM, type FilmGeometry } from "./film"
import { bottom, deepest, envelope, fmt, type Box, type ShadowLayer } from "./measure"

export type PartKind = "well" | "hug" | "slot" | "thin" | "cross" | "line"

/** One drawn piece of the component. `layer` 1 and up places it in the exploded view; the container is layer 0. */
export type Part = {
  align?: "l"
  box: Box
  kind: PartKind
  label?: string
  layer: number
  r?: number
  /** Round the top corners only, for a full-bleed slot clipped by the container. */
  roundTop?: number
}

/** One link in a dimension chain, in component px along the chain's axis. `ext` is where its extension lines start. */
export type Seg = { a: number; b: number; ext?: number; label: string; word?: boolean }

export type Spec = {
  chains: { bottom: Seg[]; left: Seg[]; right: Seg[]; top: Seg[] }
  /** Component-specific views, drawn in sheet units in the bottom row. */
  details?: React.ReactNode
  /** Where the film opens: the component's most telling corner, in component px. Defaults to the top-left. */
  focus?: { x: number; y: number }
  /** Names of the exploded layers above the container, by `Part.layer`. */
  layers: { sub: string; title: string }[]
  marks: { n: number; x: number; y: number }[]
  notes: [number, string][]
  overall: { h?: string; w: string; wNote?: string }
  parts: Part[]
  /** Radii drawn as quarter arcs in the radius details. */
  radii: { code: string; name: string; r: number }[]
  /** Where the radius details start; they move when a detail view needs the room. */
  radiiAt?: { x: number; y: number }
  radius: number
  /** Dashed circles on the plan around features drawn larger in a detail. `r` and the label offset are in sheet units. */
  refs?: { dx: number; dy: number; label: string; r: number; x: number; y: number }[]
  /** Radius callouts on the plan. */
  rads: { corner: Corner; label: string; r: number; x: number; y: number }[]
  /** Phantom lines across the container where one region ends and the next starts. */
  regions: number[]
  /** A full-bleed scrim sits between the page and the shadow. */
  scrim?: boolean
  shadow: ShadowLayer[]
  size: { h: number; w: number }
  tables: { rows: Row[]; title: string }[]
}

export type Frame = { k: number; x: (value: number) => number; y: (value: number) => number }

const scaleLabel = (k: number) => `${Number(k.toFixed(2))}:1`

export function Shape({ frame, labels, part }: { frame: Frame; labels?: boolean; part: Part }) {
  const { k, x, y } = frame
  const { box, kind } = part
  const rect = { height: box.h * k, width: box.w * k, x: x(box.x), y: y(box.y) }
  const label = labels && part.label && rect.width > part.label.length * 5 && rect.height >= 11 ? (
    <SlotLabel align={part.align} box={{ h: rect.height, w: rect.width, x: rect.x, y: rect.y }} label={part.label} />
  ) : null

  if (kind === "line") return <line className="dd-thin" x1={rect.x} x2={rect.x + rect.width} y1={rect.y} y2={rect.y} />
  if (part.roundTop) {
    return (
      <>
        <path className="dd-well" d={topRounded(rect.x, rect.y, rect.width, rect.height, part.roundTop * k)} />
        {label}
      </>
    )
  }
  const cls = kind === "cross" ? "dd-thin" : `dd-${kind}`
  return (
    <>
      <rect className={cls} rx={(part.r ?? (kind === "slot" ? 2 / k : 0)) * k} {...rect} />
      {kind === "cross" ? (
        <path className="dd-thin" d={`M${rect.x},${rect.y} l${rect.width},${rect.height} M${rect.x + rect.width},${rect.y} l${-rect.width},${rect.height}`} />
      ) : null}
      {label}
    </>
  )
}

/** A horizontal chain. Labels on neighbouring tight links step away from each other. */
export function ChainH({ below, frame, fallbackExt, segs, y }: { below?: boolean; fallbackExt: number; frame: Frame; segs: Seg[]; y: number }) {
  let tight = 0
  return (
    <>
      {segs.map((seg, i) => {
        const x1 = frame.x(seg.a)
        const x2 = frame.x(seg.b)
        tight = x2 - x1 < 24 ? tight + 1 : 0
        const e = frame.y(seg.ext ?? fallbackExt)
        return <DimH below={below} dy={tight > 0 && tight % 2 === 0 ? (below ? 12 : -12) : 0} e1={e} e2={e} key={i} label={seg.label} word={seg.word} x1={x1} x2={x2} y={y} />
      })}
    </>
  )
}

export function ChainV({ fallbackExt, frame, segs, side, x }: { fallbackExt: number; frame: Frame; segs: Seg[]; side?: "l" | "r"; x: number }) {
  let tight = 0
  return (
    <>
      {segs.map((seg, i) => {
        const y1 = frame.y(seg.a)
        const y2 = frame.y(seg.b)
        tight = y2 - y1 < 14 ? tight + 1 : 0
        const e = frame.x(seg.ext ?? fallbackExt)
        return <DimV dx={side && tight > 0 && tight % 2 === 0 ? 26 : 0} e1={e} e2={e} key={i} label={seg.label} side={side} word={seg.word} x={x} y1={y1} y2={y2} />
      })}
    </>
  )
}

/** Where the plan sits on the sheet and at what scale. */
export function planFrame(spec: Spec): Frame & { ox: number; oy: number } {
  const { h, w } = spec.size
  const k = Math.min(570 / w, 320 / h, 6)
  const ox = 640 + (570 - w * k) / 2
  const oy = 190 + (320 - h * k) / 2
  return { k, ox, oy, x: (v) => ox + v * k, y: (v) => oy + v * k }
}

/** The exploded view's axonometric matrix, sized so any component fits its corner of the sheet. */
export function isoFrame(spec: Spec) {
  const { h, w } = spec.size
  const sc = Math.min(330 / (0.94 * (w + 40) + 0.34 * (h + 40)), 150 / (0.17 * (w + 40) + 0.47 * (h + 40)), 3)
  const a = 0.94 * sc
  const b = 0.17 * sc
  const c = -0.34 * sc
  const d = 0.47 * sc
  const TX = 262 + (0.94 * 20 + 0.34 * (h + 20)) * sc
  const TY = 905 - (0.17 * (w + 20) + 0.47 * (h + 20)) * sc
  return { a, b, c, d, TX, TY, u: 1 / Math.sqrt(Math.abs(a * d - b * c)) }
}

export type Stage = { height: number; width: number }

/**
 * What the film needs to know about this sheet: where to open, where the plan and the exploded view are.
 * `stage` is the frame the camera looks through. A tall stage (a vertical video) is narrower than the sheet,
 * so every shot is taken from further back, and the exploded view is framed together with the plan above it.
 */
export function filmGeometry(spec: Spec, stage: Stage = SHEET): FilmGeometry {
  const plan = planFrame(spec)
  const iso = isoFrame(spec)
  const { h, w } = spec.size
  const focus = spec.focus ?? { x: w * 0.25, y: h * 0.25 }
  const back = stage.width / SHEET.width
  const tall = stage.height > stage.width
  const fit = Math.min(stage.width / SHEET.width, stage.height / SHEET.height)
  return {
    exploded: tall ? { x: 680, y: 610, z: stage.width / 1200 } : { x: 390, y: 760, z: 1.5 * back },
    final: { x: SHEET.width / 2, y: SHEET.height / 2, z: tall ? fit * 0.965 : fit },
    flat: [plan.k, 0, 0, plan.k, plan.ox, plan.oy],
    focus: { x: plan.x(focus.x), y: plan.y(focus.y), z: Math.max(2.4, Math.min(4.4, SHEET.width / (320 * plan.k))) * back },
    iso: [iso.a, iso.b, iso.c, iso.d, iso.TX, iso.TY],
    plan: { x: plan.x(w / 2) - 20, y: plan.y(h / 2) + 10, z: tall ? stage.width / 820 : 1.72 * back },
    stage,
  }
}

/** The plan: the component flat, as slots, with every distance named. */
function Plan({ spec }: { spec: Spec }) {
  const { h, w } = spec.size
  const frame = planFrame(spec)
  const { k, x: X, y: Y } = frame
  // The parts in the film's opening close-up draw first; the rest draw while the camera pulls back.
  const { focus } = filmGeometry(spec)
  const inCloseUp = (part: Part) => {
    const reachX = (SHEET.width / 2 / focus.z) * 0.9
    const reachY = (SHEET.height / 2 / focus.z) * 0.9
    return X(part.box.x) < focus.x + reachX && X(part.box.x + part.box.w) > focus.x - reachX && Y(part.box.y) < focus.y + reachY && Y(part.box.y + part.box.h) > focus.y - reachY
  }
  const early = spec.parts.filter(inCloseUp)
  const late = spec.parts.filter((part) => !inCloseUp(part))

  return (
    <g data-view="plan">
      <g data-film="outline">
        <rect className="dd-obj" height={h * k} rx={spec.radius * k} width={w * k} x={X(0)} y={Y(0)} />
      </g>
      <g data-film="parts-a">{early.map((part, i) => <Shape frame={frame} key={i} labels part={part} />)}</g>
      <g data-film="parts-b">
        {spec.regions.map((line) => <line className="dd-ph" key={line} x1={X(1)} x2={X(w - 1)} y1={Y(line)} y2={Y(line)} />)}
        {late.map((part, i) => <Shape frame={frame} key={i} labels part={part} />)}
      </g>
      <g data-film="chain-top"><ChainH fallbackExt={0} frame={frame} segs={spec.chains.top} y={Y(0) - 30} /></g>
      <g data-film="chain-bottom"><ChainH below fallbackExt={h} frame={frame} segs={spec.chains.bottom} y={Y(h) + 30} /></g>
      <g data-film="chain-left">
        <ChainV fallbackExt={0} frame={frame} segs={spec.chains.left} x={X(0) - 58} />
        {spec.overall.h ? <DimV e1={X(0) - 62} e2={X(0) - 62} label={spec.overall.h} x={X(0) - 96} y1={Y(0)} y2={Y(h)} /> : null}
      </g>
      <g data-film="chain-right"><ChainV fallbackExt={w} frame={frame} segs={spec.chains.right} side="r" x={X(w) + 40} /></g>
      <g data-film="overall">
        <DimH e1={Y(0) - 34} e2={Y(0) - 34} label={spec.overall.w} x1={X(0)} x2={X(w)} y={Y(0) - 62} />
        {spec.overall.wNote ? <text className="dd-dts" textAnchor="middle" x={X(w / 2)} y={Y(0) - 80}>{spec.overall.wNote}</text> : null}
      </g>
      <g data-film="callouts">
        {spec.rads.map((rad, i) => <Rad corner={rad.corner} key={i} label={rad.label} r={rad.r * k} x={X(rad.x)} y={Y(rad.y)} />)}
        {spec.refs?.map((item, i) => <DetailRef cx={X(item.x)} cy={Y(item.y)} key={i} label={item.label} lx={X(item.x) + item.dx} ly={Y(item.y) + item.dy} r={item.r} />)}
        {spec.marks.map((mark, i) => <NoteBox key={i} n={mark.n} x={X(mark.x)} y={Y(mark.y)} />)}
      </g>
      <g data-film="plan-title">
        <ViewTitle sub={`Scale ${scaleLabel(k)} · measured W = ${fmt(w)}`} title="Plan view" x={X(w / 2)} y={Y(h) + 78} />
      </g>
    </g>
  )
}

/** The layer stack pulled apart: page, scrim, shadow, container, then the parts on it. */
function Exploded({ spec }: { spec: Spec }) {
  const { h, w } = spec.size
  const env = envelope(spec.shadow)
  const { a, b, c, d, TX, TY, u } = isoFrame(spec)
  const point = (x: number, y: number, z: number): [number, number] => [TX + a * x + c * y, TY + b * x + d * y - z]
  const frame: Frame = { k: 1, x: (v) => v, y: (v) => v }

  // In the film every layer starts flat on the plan and lifts (or sinks) to its place from there.
  type Layer = { anchor: [number, number]; body: React.ReactNode; sub: string; title: string }
  const stack: Layer[] = [
    { anchor: [-20, h + 20], body: <rect className="dd-thin" height={h + 40} width={w + 40} x={-20} y={-20} />, sub: "Page background", title: "Canvas" },
  ]
  if (spec.scrim) {
    stack.push({ anchor: [-20, h + 20], body: <rect className="dd-well" height={h + 40} width={w + 40} x={-20} y={-20} />, sub: "Full bleed · dims the page", title: "Scrim" })
  }
  const deep = deepest(spec.shadow)
  if (env && deep) {
    stack.push({
      anchor: [0, h],
      body: <rect className="dd-hs" fill={HATCH} height={h + deep.spread * 2} rx={spec.radius} width={w + deep.spread * 2} x={-deep.spread + deep.x} y={-deep.spread + deep.y} />,
      sub: "Footprint · Y · BL · SP",
      title: "Shadow",
    })
  }
  stack.push({
    anchor: [0, h],
    body: (
      <>
        <rect className="dd-obj" height={h} rx={spec.radius} width={w} />
        {spec.regions.map((line) => <line className="dd-ph" key={line} x1={1} x2={w - 1} y1={line} y2={line} />)}
      </>
    ),
    sub: "R1 · regions",
    title: "Container",
  })
  const containerIndex = stack.length - 1
  spec.layers.forEach((layer, i) => {
    const parts = spec.parts.filter((part) => part.layer === i + 1)
    if (parts.length === 0) return
    const low = parts.reduce((best, part) => (bottom(part.box) > bottom(best.box) ? part : best))
    stack.push({ anchor: [low.box.x, bottom(low.box)], body: parts.map((part, n) => <Shape frame={frame} key={n} part={part} />), ...layer })
  })

  const gap = stack.length > 5 ? 44 : 52
  const top = (stack.length - 1) * gap
  const LX = 225
  const labelBase = point(-20, h + 20, 0)[1]
  const scaled = { "--u": u } as React.CSSProperties
  const matrix = (i: number) => `matrix(${a},${b},${c},${d},${TX},${TY - i * gap})`

  return (
    <g data-view="exploded">
      <g data-film="iso-guides">
        {([[0, 0], [w, 0], [w, h], [0, h]] as [number, number][]).map(([x, y], i) => {
          const p1 = point(x, y, containerIndex * gap)
          const p2 = point(x, y, top)
          return <line className="dd-ph" key={i} x1={p1[0]} x2={p2[0]} y1={p1[1]} y2={p2[1]} />
        })}
      </g>
      {stack.map((layer, i) => <g className="dd-iso" data-morph="" data-z={i * gap} key={i} style={scaled} transform={matrix(i)}>{layer.body}</g>)}
      <g data-film="iso-labels">
        {stack.map((layer, i) => {
          const p = point(layer.anchor[0], layer.anchor[1], i * gap)
          const ly = labelBase - i * gap
          return (
            <g key={i}>
              <circle className="dd-dot" cx={p[0]} cy={p[1]} r={1.8} />
              <polyline className="dd-lead" points={`${p[0]},${p[1]} ${LX + 10},${ly} ${LX},${ly}`} />
              <text className="dd-vt" textAnchor="end" x={LX - 4} y={ly - 2}>{`L${i} · ${layer.title}`}</text>
              <text className="dd-dts" textAnchor="end" x={LX - 4} y={ly + 11}>{layer.sub}</text>
            </g>
          )
        })}
      </g>
      <g data-film="iso-title">
        <ViewTitle sub="Axonometric · z gaps not to scale" title="Exploded view" x={390} y={960} />
      </g>
    </g>
  )
}

/** The box, its shadow footprint, and the room the shadow needs around it. */
function ShadowEnvelope({ spec }: { spec: Spec }) {
  const { h, w } = spec.size
  const env = envelope(spec.shadow)
  const deep = deepest(spec.shadow)
  if (!env || !deep) return null
  const s = Math.min(300 / (w + env.side * 2), 120 / (h + env.top + env.bottom), 3)
  const EX = 250 - (w * s) / 2
  const EY = 300 + env.top * s
  const ex = (v: number) => EX + v * s
  const ey = (v: number) => EY + v * s

  return (
    <g data-film="envelope" data-view="envelope">
      <rect className="dd-env" height={(h + env.top + env.bottom) * s} width={(w + env.side * 2) * s} x={ex(-env.side)} y={ey(-env.top)} />
      <rect className="dd-hs" fill={HATCH} height={(h + deep.spread * 2) * s} rx={spec.radius * s} width={(w + deep.spread * 2) * s} x={ex(-deep.spread + deep.x)} y={ey(-deep.spread + deep.y)} />
      <rect className="dd-obj" fillOpacity={0.85} height={h * s} rx={spec.radius * s} width={w * s} x={ex(0)} y={ey(0)} />
      {env.top > 0 ? <DimV e1={ex(-env.side)} e2={ex(0)} label="E1" side="r" x={ex(w * 0.15)} y1={ey(-env.top)} y2={ey(0)} /> : null}
      {env.side > 0 ? (
        <>
          <DimH below e1={ey(h + env.bottom)} e2={ey(h)} label="E2" x1={ex(-env.side)} x2={ex(0)} y={ey(h + env.bottom) + 14} />
          <DimH below e1={ey(h)} e2={ey(h + env.bottom)} label="E2" x1={ex(w)} x2={ex(w + env.side)} y={ey(h + env.bottom) + 14} />
        </>
      ) : null}
      {env.bottom > 0 ? <DimV label="E3" side="r" x={ex(w / 2)} y1={ey(h)} y2={ey(h + env.bottom)} /> : null}
      <ViewTitle sub={`Scale ${scaleLabel(s)} · E1 / E2 / E3 over ${spec.shadow.length} shadow layers`} title="Shadow envelope" x={250} y={ey(h + env.bottom) + 62} />
    </g>
  )
}

/** One quarter arc per radius, so each curve can be compared by eye. */
function RadiusDetails({ spec }: { spec: Spec }) {
  const at = spec.radiiAt ?? { x: 950, y: 800 }
  const largest = Math.max(...spec.radii.map((item) => item.r), 1)
  const L = Math.max(30, largest + 8)
  const q = 72 / L
  return (
    <g data-film="radii" data-view="radii">
      {spec.radii.map((item, i) => {
        const x0 = at.x + i * 108
        const P = (u: number, v: number) => `${x0 + u * q},${at.y - v * q}`
        const cx = x0 + item.r * q
        const cy = at.y - item.r * q
        const angle = (225 * Math.PI) / 180
        return (
          <g key={item.code}>
            <path className="dd-obj" d={`M${P(0, L)} L${P(0, item.r)} A${item.r * q} ${item.r * q} 0 0 0 ${P(item.r, 0)} L${P(L, 0)}`} style={{ fill: "none" }} />
            <path className="dd-thin" d={`M${cx - 5},${cy} h10 M${cx},${cy - 5} v10`} />
            <line className="dd-dl" markerEnd="url(#dd-arrow)" x1={cx} x2={cx + item.r * q * Math.cos(angle)} y1={cy} y2={cy - item.r * q * Math.sin(angle)} />
            <text className="dd-dt" x={x0 + (L * q) / 2 + 6} y={at.y - L * q + 16}>{`${item.code} = ${fmt(item.r)}`}</text>
            <text className="dd-dts" x={x0} y={at.y + 18}>{item.name}</text>
          </g>
        )
      })}
      <ViewTitle sub={`Scale ${scaleLabel(q)}`} title="Radius details" x={at.x + (spec.radii.length * 108 - 30) / 2} y={at.y + 44} />
    </g>
  )
}

export type FilmRequest = {
  /** Scene time to start from: a step's start, or 0 for the whole film. */
  from: number
  /** Changes each time the film is asked for. The sheet a film was not asked for stays still. */
  id: number
}

export type Poster = { dwg: string; keys: [string, string][]; name: string }

/** Lettering above and below the sheet, for a stage taller than the sheet: its name on top, its key variables under it. */
function PosterBlock({ poster }: { poster: Poster }) {
  const cols = 2
  return (
    <g data-film="poster">
      <text className="dd-poster-label" x={24} y={-470}>Banhaten component · dimensional drawing</text>
      <text className="dd-poster-name" x={16} y={-250}>{poster.name}</text>
      <line className="dd-thin" x1={20} x2={SHEET.width - 20} y1={-170} y2={-170} />
      <text className="dd-poster-label" x={24} y={-110}>{`Dwg no. ${poster.dwg} · CSS px @ 1× · measured from the live component`}</text>
      {poster.keys.slice(0, 6).map(([label, value], i) => {
        const x = 24 + (i % cols) * (SHEET.width / cols)
        const y = SHEET.height + 150 + Math.floor(i / cols) * 190
        return (
          <React.Fragment key={label}>
            <text className="dd-poster-label" x={x} y={y}>{label}</text>
            <text className="dd-poster-value" x={x} y={y + 84}>{value}</text>
          </React.Fragment>
        )
      })}
    </g>
  )
}

/**
 * One drawing sheet for one component, laid out the way the reference sheets are. It can play itself as a film.
 * `stage` is the frame it is shown in: the sheet itself by default, or a taller frame for a vertical video.
 */
export function Sheet({ film, label, onBeat, poster, spec, stage = SHEET }: { film: FilmRequest; label: string; onBeat?: (beat: number | null) => void; poster?: Poster; spec: Spec; stage?: Stage }) {
  const ref = React.useRef<SVGSVGElement>(null)
  const mountedWith = React.useRef(film.id)
  const specRef = React.useRef(spec)
  const onBeatRef = React.useRef(onBeat)
  specRef.current = spec
  onBeatRef.current = onBeat

  React.useEffect(() => {
    const svg = ref.current
    if (!svg || film.id === mountedWith.current) return
    if (typeof requestAnimationFrame !== "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const movie = createFilm(svg, filmGeometry(specRef.current, stage))
    let frame = 0
    let started: number | null = null
    let beat = -1
    // Nothing is hidden until the first frame runs, so a page that never paints keeps its finished sheet.
    const tick = (now: number) => {
      if (started === null) started = now
      const t = film.from + (now - started) / 1000 / FILM.speed
      if (t >= FILM.end) {
        movie.reset()
        onBeatRef.current?.(null)
        return
      }
      movie.render(t)
      const current = beatAt(t)
      if (current !== beat) {
        beat = current
        onBeatRef.current?.(current)
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      movie.reset()
      onBeatRef.current?.(null)
    }
  }, [film, stage])

  // At rest the camera shows the last shot: the whole sheet, fitted to the stage.
  const rest = filmGeometry(spec, stage).final
  const restTransform = stage === SHEET ? undefined : `translate(${stage.width / 2 - rest.x * rest.z},${stage.height / 2 - rest.y * rest.z}) scale(${rest.z})`

  let tableY = 86
  return (
    <svg aria-label={label} className="dd-sheet" data-slot="dd-sheet" ref={ref} role="img" viewBox={`0 0 ${stage.width} ${stage.height}`}>
      <Defs />
      <g data-cam="" transform={restTransform}>
        <g data-film="border">
          <rect className="dd-border" height={SHEET.height - 40} rx={16} width={SHEET.width - 40} x={20} y={20} />
        </g>
        <g data-film="notes"><Notes list={spec.notes} /></g>
        <Plan spec={spec} />
        <ShadowEnvelope spec={spec} />
        <Exploded spec={spec} />
        <RadiusDetails spec={spec} />
        <g data-film="details">{spec.details}</g>
        {poster ? <PosterBlock poster={poster} /> : null}
        <g data-film="tables">
          {spec.tables.map((table) => {
            const y = tableY
            tableY += tableHeight(table.rows)
            return <Table key={table.title} rows={table.rows} title={table.title} x={1318} y={y} />
          })}
        </g>
      </g>
    </svg>
  )
}
