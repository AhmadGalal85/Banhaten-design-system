import * as React from "react"

import {
  arriving, at, clamp, mix, plainButton, rulerAt, span, specimen,
  type Box, type Model, type Size, type StepId, type View,
} from "./ground-up-model"

const n = (value: number) => String(Math.round(value * 10) / 10)

type Pen = {
  p: number
  z: number
  /** World to screen. */
  x: (value: number) => number
  y: (value: number) => number
  stage: Size
  /** How far a step has come in, over part of its travel. */
  in: (id: StepId, from?: number, to?: number) => number
  /** Visible from one step until another sets off. */
  during: (from: StepId, until: StepId) => number
}
const PenContext = React.createContext<Pen | null>(null)
const usePen = () => React.useContext(PenContext)!

/** A tinted, hatched area: this is spacing. */
function Band({ x, y, w, h, a = 1, plain }: Box & { a?: number; plain?: boolean }) {
  const pen = usePen()
  if (a <= 0.01 || w <= 0 || h <= 0) return null
  const area = { x: pen.x(x), y: pen.y(y), width: w * pen.z, height: h * pen.z }
  return <g opacity={a}><rect {...area} className="gu-tint" />{plain ? null : <rect {...area} fill="url(#gu-hatch)" />}</g>
}

/** A measured number with a halo, so it reads over lines. */
function Num({ x, y, a = 1, anchor = "middle", strong, children }: {
  x: number; y: number; a?: number; anchor?: "start" | "middle" | "end"; strong?: boolean; children: React.ReactNode
}) {
  return a <= 0.01 ? null : (
    <text x={x} y={y} opacity={a} textAnchor={anchor} dominantBaseline="central" className={strong ? "gu-num gu-strong" : "gu-num"}>{children}</text>
  )
}

/** A line across the whole stage. It draws outwards from `from`. */
function Guide({ x, y, from, p = 1, a = 1 }: { x?: number; y?: number; from: number; p?: number; a?: number }) {
  const pen = usePen()
  if (a <= 0.01 || p <= 0) return null
  const across = y !== undefined
  const line = Math.round(across ? pen.y(y) : pen.x(x!)) + 0.5
  const start = across ? pen.x(from) : pen.y(from)
  const end = across ? pen.stage.w : pen.stage.h
  const [low, high] = [mix(start, 0, p), mix(start, end, p)]
  return <line className="gu-guide" opacity={a} {...(across ? { x1: low, x2: high, y1: line, y2: line } : { x1: line, x2: line, y1: low, y2: high })} />
}

/** A dimension line with its number, `off` screen pixels away from what it measures. */
function Dim({ x, y, size, down, off = 0, p = 1, a = 1, value = size, beside }: {
  x: number; y: number; size: number; down?: boolean; off?: number; p?: number; a?: number; value?: number
  /** Put the number next to the line, not on it. */
  beside?: boolean
}) {
  const pen = usePen()
  if (a <= 0.01 || p <= 0) return null
  const length = size * pen.z * p
  const x0 = Math.round(pen.x(x) + (down ? off : 0)) + 0.5, y0 = Math.round(pen.y(y) + (down ? 0 : off)) + 0.5
  const tick = 5
  const outside = beside ?? length < 34
  const text = down
    ? { x: x0 + (outside ? Math.sign(off || 1) * 14 : 0), y: y0 + length / 2, anchor: outside ? (off < 0 ? "end" as const : "start" as const) : "middle" as const }
    : { x: x0 + length / 2, y: y0 + (outside ? Math.sign(off || 1) * 16 : 0), anchor: "middle" as const }
  return (
    <g opacity={a}>
      <path className="gu-dim" d={down
        ? `M${x0} ${y0}v${length}M${x0 - tick} ${y0}h${tick * 2}M${x0 - tick} ${y0 + length}h${tick * 2}`
        : `M${x0} ${y0}h${length}M${x0} ${y0 - tick}v${tick * 2}M${x0 + length} ${y0 - tick}v${tick * 2}`} />
      <Num {...text} strong a={span(p, 0.25, 0.8)}>{n(value * p)}</Num>
    </g>
  )
}

function Outline({ x, y, w, h, r = 0, a = 1, p = 1, className = "gu-edge" }: Box & { r?: number; a?: number; p?: number; className?: string }) {
  const pen = usePen()
  if (a <= 0.01 || w <= 0 || h <= 0) return null
  return <rect className={className} opacity={a} x={pen.x(x)} y={pen.y(y)} width={w * pen.z} height={h * pen.z} rx={r * pen.z}
    pathLength={p < 1 ? 1 : undefined} strokeDasharray={p < 1 ? `${p} 1` : undefined} />
}

/** Real pixels while they are big enough to count, with every fourth line heavier. */
function PixelGrid({ origin }: { origin: Box }) {
  const { x, y, z, stage, in: inside } = usePen()
  const a = inside("typeface", 0, 0.5)
  const lines = (every: number) => {
    const gap = every * z
    let d = ""
    for (let i = x(origin.x) % gap; i < stage.w; i += gap) if (i >= 0) d += `M${Math.round(i) + 0.5} 0V${stage.h}`
    for (let i = y(origin.y) % gap; i < stage.h; i += gap) if (i >= 0) d += `M0 ${Math.round(i) + 0.5}H${stage.w}`
    return d
  }
  const fine = clamp((z - 6) / 6) * a, coarse = clamp((z - 2.2) / 2.5) * a
  return <>
    {fine > 0.01 ? <path className="gu-grid" d={lines(1)} opacity={fine * 0.55} /> : null}
    {coarse > 0.01 ? <path className="gu-grid" d={lines(4)} opacity={coarse} /> : null}
  </>
}

type DrawingProps = { p: number; model: Model; stage: Size; view: View }

/** One drawing the size of the stage, in screen pixels, so lines stay thin at any zoom. */
function Sheet({ p, model, stage, view, children }: DrawingProps & { children: React.ReactNode }) {
  const z = view.z
  const inside = (id: StepId, from = 0.2, to = 0.9) => span(arriving(p, at(id)), from, to)
  const pen: Pen = {
    p, z, stage,
    x: value => stage.w / 2 + (value - view.x) * z,
    y: value => stage.h / 2 + (value - view.y) * z,
    in: inside,
    during: (from, until) => inside(from, 0.1, 0.5) * (1 - inside(until, 0, 0.35)),
  }
  return (
    <PenContext.Provider value={pen}>
      <svg className="gu-drawing" width={stage.w} height={stage.h} aria-hidden style={{ fontFamily: model.letters.family }}>{children}</svg>
    </PenContext.Provider>
  )
}

/** The pixel grid goes behind the world. */
export const Grid = (props: DrawingProps) =>
  <Sheet {...props}>{props.p < at("card") ? <PixelGrid origin={props.model.word} /> : null}</Sheet>

/** Everything measured goes on top of it: guides, spacing, dimensions and numbers. */
export function Drawing(props: DrawingProps) {
  const { p, model } = props
  const has = (from: StepId, until: StepId) => p > at(from) - 0.9 && p < at(until) - 0.4

  return (
    <Sheet {...props}>
      <defs>
        <pattern id="gu-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" x2="0" y1="0" y2="6" className="gu-hatch" />
        </pattern>
      </defs>
      {has("typeface", "size") && <Letters m={model} />}
      {has("size", "line") && <Sizes m={model} />}
      {has("line", "height") && <Line m={model} />}
      {has("space", "icon") && <Ruler m={model} />}
      {has("height", "color") && <ButtonBox m={model} />}
      {has("corner", "color") && <Corner m={model} />}
      {has("focus", "controls") && <Focus m={model} />}
      {has("controls", "card") && <Controls m={model} />}
      {has("field", "card") && <Fields m={model} />}
      {has("card", "page") && <CardBox m={model} />}
      {has("page", "system") && <Page m={model} />}
      {p > at("system") - 0.5 && <Origin m={model} />}
    </Sheet>
  )
}

type Props = { m: Model }

/** Baseline, x-height and cap height, and the edge of the change from the browser's font to ours. */
function Letters({ m: { word, letters, facts } }: Props) {
  const pen = usePen()
  const base = word.y + letters.baseline
  const a = pen.during("typeface", "size")
  const lines: [string, number][] = [["Cap height", letters.cap], ["x-height", letters.x], ["Baseline", 0]]
  const wipe = pen.in("typeface", 0.25, 0.85)
  return <>
    {lines.map(([name, ratio], i) => {
      const y = base - ratio * facts.text, p = pen.in("typeface", 0.15 + i * 0.08, 0.7 + i * 0.08)
      return <g key={name}>
        <Guide y={y} from={word.x} p={p} a={a} />
        <Num x={pen.x(word.x) - 20} y={pen.y(y) - 12} anchor="end" a={a * p}>{name}</Num>
      </g>
    })}
    {wipe > 0 && wipe < 1 ? <line className="gu-edge" x1={pen.x(word.x + word.w * wipe)} x2={pen.x(word.x + word.w * wipe)} y1={pen.y(word.y)} y2={pen.y(word.y + word.h)} /> : null}
  </>
}

/** The other sizes leave the word, smaller ones up and larger ones down, and fold back into it after. */
function Sizes({ m }: Props) {
  const pen = usePen()
  const { word, letters, facts } = m
  const spread = pen.in("size", 0.2, 0.8) * (1 - pen.in("line", 0, 0.45)), notes = spread * pen.in("size", 0.6, 1)
  const jobs: [number, string][] = [[facts.text, "This button"], [facts.fieldText, "Fields"], [facts.readingText, "Longer reading"]]
  const rows = specimen(m), widest = letters.width * rows[rows.length - 1].size
  return <>
    {rows.map(row => {
      const chosen = row.size === facts.text
      const base = pen.y(mix(word.y + letters.baseline, row.baseline, spread)), middle = base - row.size * letters.x * pen.z / 2
      return <g key={row.size}>
        {chosen ? null : <text className="gu-specimen" x={pen.x(word.x)} y={base} opacity={spread}
          fontSize={mix(facts.text, row.size, spread) * pen.z} fontWeight={letters.weight}>Book</text>}
        <Num x={pen.x(word.x) - 24} y={middle} anchor="end" strong={chosen} a={notes}>{n(row.size)}</Num>
        <Num x={pen.x(word.x + widest) + 24} y={middle} anchor="start" strong={chosen} a={notes}>
          {jobs.filter(([size]) => size === row.size).map(([, job]) => job).join(", ")}
        </Num>
      </g>
    })}
  </>
}

/** The line box and the room it leaves around the letters. */
function Line({ m: { word, letters, facts } }: Props) {
  const pen = usePen()
  const a = pen.during("line", "height"), p = pen.in("line", 0.15, 0.75)
  const quiet = 1 - pen.in("space", 0, 0.4)
  const { above: top, below: bottom } = facts
  return <g opacity={a}>
    <Band x={word.x} y={word.y + top * (1 - p)} w={word.w} h={top * p} a={quiet} />
    <Band x={word.x} y={word.y + letters.baseline} w={word.w} h={bottom * p} a={quiet} />
    <Outline {...word} a={p} />
    <Guide y={word.y} from={word.x} p={p} a={quiet} />
    <Guide y={word.y + word.h} from={word.x} p={p} a={quiet} />
    <Dim x={word.x + word.w} y={word.y} size={facts.line} down off={34} p={p} a={quiet} />
    <Dim x={word.x} y={word.y} size={top} down off={-34} p={p} a={quiet} beside />
    <Dim x={word.x} y={word.y + letters.baseline} size={bottom} down off={-34} p={p} a={quiet} beside />
  </g>
}

/** The space scale as squares nested in one corner. Later steps take their spacing out of it. */
function Ruler({ m }: Props) {
  const pen = usePen()
  const { facts } = m
  const from = rulerAt(m)
  const a = pen.during("space", "icon")
  // The size being taken out right now.
  const taking = (step: StepId) => pen.in(step, 0, 0.1) > 0 && pen.p < at(step) + 0.4
  const chosen = taking("height") ? facts.padY : taking("sides") ? facts.padX : 0
  const faded = mix(1, 0.4, pen.in("height", 0, 0.4))
  return <g opacity={a}>
    {[...facts.spaces].reverse().map(({ name, size }, i, all) => {
      const p = pen.in("space", 0.15 + (all.length - i) * 0.03, 0.55 + (all.length - i) * 0.035), now = size * p
      const picked = size === chosen, room = (size - (all[i + 1]?.size ?? 0)) * pen.z
      return <g key={name} opacity={picked ? 1 : faded}>
        <Outline {...from} w={now} h={now} className={picked ? "gu-square gu-picked" : "gu-square"} />
        <Num x={pen.x(from.x + now) - 5} y={pen.y(from.y + now) - 9} anchor="end" strong={picked} a={room < 14 && !picked ? 0 : p}>{n(size)}</Num>
      </g>
    })}
  </g>
}

/** The button before color: spacers leave the ruler, land around the word, and the box closes. */
function ButtonBox({ m }: Props) {
  const pen = usePen()
  const { word, button, icon, facts } = m
  const ruler = rulerAt(m), plain = plainButton(m)
  const a = 1 - pen.in("color", 0.1, 0.4)
  const spacing = 1 - pen.in("corner", 0, 0.4)
  const flight = pen.in("height", 0.12, 0.55), wide = pen.in("height", 0.5, 0.85)
  const side = pen.in("sides", 0.12, 0.55), tall = pen.in("sides", 0.5, 0.85)
  const fits = pen.in("icon", 0.1, 0.55)
  const left = mix(plain.x, button.x, fits)
  const closed = { x: left, y: button.y, w: button.x + button.w - left, h: button.h }

  const spacer = (toX: number, toY: number, w: number, h: number, size: number, go: number, open: number) => ({
    x: mix(ruler.x, toX, go), y: mix(ruler.y, toY, go), w: mix(size, w, open), h: mix(size, h, open),
  })
  const rows = [button.y, word.y + word.h].map(y => spacer(word.x, y, word.w, facts.padY, facts.padY, flight, wide))
  const ends = [plain.x, word.x + word.w].map(x => spacer(x, button.y, facts.padX, button.h, facts.padX, side, tall))
  const label = (box: Box, value: number, alpha: number) =>
    <Num x={pen.x(box.x + box.w / 2)} y={pen.y(box.y + box.h / 2)} strong a={alpha}>{n(value)}</Num>

  return <g opacity={a}>
    <g opacity={spacing}>
      {flight > 0 && rows.map((box, i) => <g key={i}><Band {...box} a={mix(1, 0.6, tall)} />{label(box, facts.padY, 1 - pen.in("icon", 0, 0.3))}</g>)}
      {side > 0 && ends.map((box, i) => <g key={i} opacity={i ? 1 : 1 - pen.in("icon", 0, 0.3)}><Band {...box} />{label(box, facts.padX, 1 - pen.in("icon", 0, 0.3))}</g>)}
    </g>
    {[button.y, button.y + button.h].map(y => <Guide key={y} y={y} from={word.x} p={wide} a={1 - tall} />)}
    <Dim x={plain.x + plain.w} y={button.y} size={facts.height} down off={34} p={wide} a={1 - pen.in("corner", 0, 0.3)} />
    <Outline {...closed} r={facts.radius * pen.in("corner", 0.25, 0.8)} a={tall} />

    {/* What the eye measures: from the letters to the edge. */}
    <Dim x={word.x + word.w * 0.27} y={word.y + word.h - facts.below} size={facts.below + facts.padY} down p={pen.in("sides", 0.7, 1)} a={pen.during("sides", "icon")} />

    {/* The icon keeps the same distance on three sides. */}
    {fits > 0 && <g opacity={spacing}>
      <Band x={button.x} y={icon.y} w={facts.iconInset * fits} h={icon.h} />
      <Band x={icon.x} y={button.y} w={icon.w} h={(icon.y - button.y) * fits} />
      <Band x={icon.x} y={icon.y + icon.h} w={icon.w} h={(icon.y - button.y) * fits} />
      <Band x={icon.x + icon.w} y={word.y} w={facts.gap * fits} h={word.h} />
      <Outline {...icon} a={pen.in("icon", 0.35, 0.7)} className="gu-square" />
      {([
        [button.x + facts.iconInset / 2, icon.y + icon.h / 2, facts.iconInset],
        [icon.x + icon.w / 2, (button.y + icon.y) / 2, icon.y - button.y],
        [icon.x + icon.w / 2, icon.y + icon.h + (icon.y - button.y) / 2, icon.y - button.y],
        [icon.x + icon.w + facts.gap / 2, word.y + word.h / 2, facts.gap],
      ] as const).map(([x, y, value], i) => <Num key={i} x={pen.x(x)} y={pen.y(y)} strong a={pen.in("icon", 0.6 + i * 0.05, 0.85 + i * 0.05)}>{n(value)}</Num>)}
    </g>}
  </g>
}

/** The circle a corner is cut from. */
function Corner({ m: { button, facts } }: Props) {
  const pen = usePen()
  const r = facts.radius * pen.in("corner", 0.25, 0.8), a = pen.during("corner", "color")
  const [x, y] = [button.x + r, button.y + r], reach = r * Math.SQRT1_2
  return <g opacity={a}>
    <Guide x={button.x} from={button.y} p={pen.in("corner", 0.1, 0.6)} />
    <Guide y={button.y} from={button.x} p={pen.in("corner", 0.1, 0.6)} />
    {r > 0 ? <>
      <circle className="gu-square" cx={pen.x(x)} cy={pen.y(y)} r={r * pen.z} />
      <path className="gu-dim" d={`M${pen.x(x)} ${pen.y(y)}L${pen.x(x - reach)} ${pen.y(y - reach)}`} />
      <circle className="gu-dot" cx={pen.x(x)} cy={pen.y(y)} r="3.5" />
      <circle className="gu-dot" cx={pen.x(x - reach)} cy={pen.y(y - reach)} r="3.5" />
    </> : null}
    <Num x={pen.x(x) + 14} y={pen.y(y) + 4} anchor="start" strong a={pen.in("corner", 0.3, 0.5)}>{n(r)}</Num>
  </g>
}

function Focus({ m: { button, facts } }: Props) {
  const pen = usePen()
  const a = pen.during("focus", "controls"), p = pen.in("focus", 0.35, 0.8)
  const { ring } = facts
  return <g opacity={a}>
    <Outline x={button.x - ring * p} y={button.y - ring * p} w={button.w + ring * 2 * p} h={button.h + ring * 2 * p} r={facts.radius ? Math.min(facts.radius + ring * p, button.h) : 0} className="gu-square" />
    <Dim x={button.x + button.w} y={button.y + button.h} size={ring} off={30} p={p} beside />
    <Dim x={button.x} y={button.y - ring} size={ring} down off={-30} p={p} beside />
  </g>
}

/** One height, three jobs. */
function Controls({ m: { day, seats, button, save } }: Props) {
  const pen = usePen()
  const a = pen.during("controls", "field")
  return <g opacity={a}>
    {[button, seats, day].map((box, i) => {
      const p = pen.in("controls", 0.3 + i * 0.12, 0.7 + i * 0.12)
      return <g key={i}>
        <Guide y={box.y} from={box.x + box.w} p={p} a={0.8} />
        <Guide y={box.y + box.h} from={box.x + box.w} p={p} a={0.8} />
        <Dim x={i ? day.x : save.x} y={box.y} size={box.h} down off={-22} p={p} />
      </g>
    })}
  </g>
}

/** Close for the pair, further for the next one. */
function Fields({ m: { day, seats, dayLabel, seatsLabel, facts } }: Props) {
  const pen = usePen()
  const a = pen.during("field", "card"), p = pen.in("field", 0.35, 0.8)
  const gap = (above: Box, below: Box, value: number, off: number) => <>
    <Band x={day.x} y={above.y + above.h} w={day.w * p} h={value} />
    <Dim x={day.x + day.w} y={above.y + above.h} size={value} down off={off} p={p} beside />
  </>
  return <g opacity={a}>
    {gap(dayLabel, day, facts.fieldGap, 16)}
    {gap(day, seatsLabel, facts.groupGap, 16)}
    {gap(seatsLabel, seats, facts.fieldGap, 16)}
  </g>
}

function CardBox({ m: { card, facts } }: Props) {
  const pen = usePen()
  const a = pen.during("card", "page"), p = pen.in("card", 0.2, 0.75)
  const pad = facts.cardPad * p
  const middle = { x: pen.x(card.x + card.w / 2), y: pen.y(card.y + card.h / 2) }
  const numbers: [number, number][] = [
    [middle.x, pen.y(card.y + pad / 2)], [middle.x, pen.y(card.y + card.h - pad / 2)],
    [pen.x(card.x + pad / 2), middle.y], [pen.x(card.x + card.w - pad / 2), middle.y],
  ]
  return <g opacity={a}>
    <Outline {...card} r={facts.cardRadius} p={pen.in("card", 0.05, 0.6)} />
    <clipPath id="gu-card-shape"><Outline {...card} r={facts.cardRadius} /></clipPath>
    <g clipPath="url(#gu-card-shape)">
      <Band {...card} h={pad} /><Band {...card} y={card.y + card.h - pad} h={pad} />
      <Band x={card.x} y={card.y + pad} w={pad} h={card.h - pad * 2} /><Band x={card.x + card.w - pad} y={card.y + pad} w={pad} h={card.h - pad * 2} />
    </g>
    {numbers.map(([x, y], i) => <Num key={i} x={x} y={y} strong a={pen.in("card", 0.6, 0.85)}>{n(facts.cardPad)}</Num>)}
  </g>
}

/** Twelve columns rise from the bottom of the page, then the parts settle on them. */
function Page({ m: { page, body, columns, facts } }: Props) {
  const pen = usePen()
  const a = pen.during("page", "system"), rest = mix(1, 0.55, pen.in("page", 0.7, 1))
  const first = columns[0], second = columns[1]
  return <g opacity={a}>
    <g opacity={rest}>
      {columns.map((column, i) => {
        const h = (page.y + page.h - body.y) * pen.in("page", 0.12 + i * 0.025, 0.5 + i * 0.025)
        return <Band key={i} x={column.x} y={page.y + page.h - h} w={column.w} h={h} plain />
      })}
    </g>
    {second ? <>
      <Dim x={first.x + first.w} y={page.y + page.h} size={facts.gutter} off={18} p={pen.in("page", 0.5, 0.8)} beside />
      <Dim x={page.x} y={page.y + page.h} size={facts.margin} off={18} p={pen.in("page", 0.5, 0.8)} beside />
    </> : null}
  </g>
}

/** Points back at the word everything grew from. */
function Origin({ m: { button } }: Props) {
  const pen = usePen(), a = pen.in("system", 0.7, 1)
  return <circle className="gu-spot" opacity={a} cx={pen.x(button.x + button.w / 2)} cy={pen.y(button.y + button.h / 2)} r={mix(70, 26, a)} />
}
