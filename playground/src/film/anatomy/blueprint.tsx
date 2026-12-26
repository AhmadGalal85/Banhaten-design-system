import type { ReactNode } from "react"
import { cameraAt, ease, out, unit } from "./camera"
import { growth, typedCount, typing, type Card } from "./card"
import { Band, count, Cross, Dim, Dot, Guide, INK, ACCENT, Pixel, Rounded, show, Tangents, Text, type Box } from "./drawing"

const inset = 1 // The card's border sits outside its padding.

/** Everything drawn over the card: guides, corners, measurements and carets. */
export function Blueprint({ card: c, t }: { card: Card; t: number }) {
  const px = 1 / cameraAt(t).z
  const { card, title, badge, host, avatar, name, panel, join, reschedule } = c
  const right = card.w, bottom = card.h
  const round = card.r * growth.corner(t)
  const pad = title.x - inset

  // The outline carries the first shot, then steps back so each part can lead.
  const line = t < .7 || t > 23.35 ? 0 : 1 - .45 * ease(t, 5, 1)
  const wideIn = 1 - ease(t, 1.9, .7), wideOut = ease(t, 20.35, .7)

  return <svg className="anatomy-ink" width={right} height={bottom} fontFamily="Inter, sans-serif">
    <clipPath id="card-shape"><rect width={right} height={bottom} rx={round} /></clipPath>
    <Pixel.Provider value={px}>
      <Rounded x={.5} y={.5} w={right - 1} h={bottom - 1} r={round} a={line} weight={2.6 - .8 * ease(t, 5, 1)} />
      {t > .7 && t < 2.7 && <Overview c={c} a={wideIn} />}
      {t > 2.2 && t < 5.9 && <Corner t={t} r={round} full={card.r} />}
      {t > 4.9 && t < 10.8 && <Padding c={c} t={t} pad={pad} />}
      {t > 7.9 && t < 11 && <Status t={t} badge={badge} right={right} pad={pad} />}
      {t > 9.9 && t < 14.8 && <Host t={t} box={host} avatar={avatar} name={name} above={title.y + title.h} />}
      {t > 13.6 && t < 18 && <Details t={t} c={c} box={panel} above={host.y + host.h} />}
      {t > 16.8 && t < 21.1 && <Actions t={t} join={join} other={reschedule} above={panel.y + panel.h} />}
      {t > 20.2 && t < 23.4 && <Overview c={c} a={wideOut} full p={out(t, 20.4, 1.1)} />}
      {t > 6 && t < 20 && typing(c).map((typed, i) => {
        const n = typedCount(typed, t), end = typed.at + (typed.part.chars.length - 1) / (typed.speed ?? 18)
        const a = unit(t, typed.at - .12, .1) * (1 - unit(t, end + .22, .16))
        const h = Math.min(typed.part.h, 17)
        return a ? <rect key={i} x={typed.part.x + typed.part.chars[n] + .5} y={typed.part.y + (typed.part.h - h) / 2} width={1.1} height={h} fill="white" opacity={a} /> : null
      })}
    </Pixel.Provider>
  </svg>
}

/** 3 to 5 s: one square corner becomes round. */
function Corner({ t, r, full }: { t: number; r: number; full: number }) {
  const a = show(t, 2.3, 5.1), live = ease(t, 3.05, .3)
  const label = r * (1 - Math.SQRT1_2)
  return <g opacity={a}>
    <Guide x={.5} from={0} reach={70} p={ease(t, 2.3, .8)} a={.75} />
    <Guide y={.5} from={0} reach={70} p={ease(t, 2.4, .8)} a={.75} />
    <Cross x={.5} y={.5} p={ease(t, 2.6, .5)} size={33} />
    <g opacity={live}>
      <path d={`M${r + .5} .5V${r + .5}H.5`} fill="none" stroke={INK} strokeWidth={1.4 * (1 / cameraAt(t).z)} strokeDasharray=".5 .32" opacity=".55" />
      <path d={`M${r + .5} ${r + .5}L${label + .5} ${label + .5}`} stroke={ACCENT} strokeWidth={2.4 / cameraAt(t).z} />
      <Dot x={r + .5} y={.5} ring /><Dot x={.5} y={r + .5} ring /><Dot x={r + .5} y={r + .5} p={.8} />
      <Text x={r + 2.6} y={r + 2.4} size={64} anchor="start">{count(full, r / full)}</Text>
      <Text x={r + 2.7} y={r + 5.2} size={34} anchor="start" tone={ACCENT} weight={500} a={ease(t, 4.2, .35)}>radius-3xl</Text>
    </g>
  </g>
}

/** 5 to 8 s: the padding pushes in from two edges, then the title is typed on it. */
function Padding({ c, t, pad }: { c: Card; t: number; pad: number }) {
  const { card, title } = c
  const p = ease(t, 5.35, .95)
  const a = show(t, 5.1, 8.3), stay = show(t, 5.1, 10.2)
  const edge = inset + pad * p
  return <>
    <Band x={inset} y={inset} w={card.w - 2} h={pad * p} a={a * .9} />
    <Band x={inset} y={edge} w={pad * p} h={120} a={a * .9} />
    <Guide x={edge} from={title.y} p={ease(t, 5.2, 1)} a={stay * .8} />
    <Guide y={edge} from={title.x + 40} p={ease(t, 5.2, 1)} reach={300} a={stay * .8} />
    <Guide y={title.y + title.h} from={title.x + 60} p={ease(t, 6.2, .8)} reach={260} a={stay * .55} />
    <Cross x={edge} y={edge} p={ease(t, 5.4, .4) * a} />
    <Dim x={inset} y={title.y + 12} length={pad} p={p} a={a} token="space-4xl" />
    <Dim x={title.x + 37} y={inset} length={pad} p={p} a={a} token="space-4xl" down />
    <Dim x={title.x + title.w + 8} y={title.y} length={title.h} p={ease(t, 7.25, .6)} a={show(t, 7.2, 9)} down side={1} />
    <Text x={title.x + title.w / 2} y={title.y + title.h + 5} size={26} weight={500} tone={ACCENT} a={show(t, 7.4, 9)}>body-md-semibold · 15 / 24</Text>
  </>
}

/** 8 to 10 s: the badge grows out of its dot. */
function Status({ t, badge, right, pad }: { t: number; badge: Box; right: number; pad: number }) {
  const p = growth.badge(t), a = show(t, 8.3, 10.25)
  const w = badge.h + (badge.w - badge.h) * p
  return <g opacity={a}>
    <Band x={badge.x + badge.w} y={inset} w={pad * ease(t, 8.6, .7)} h={90} a={.9} />
    <Guide x={badge.x} from={badge.y} p={ease(t, 8.4, .8)} a={.7} />
    <Guide x={badge.x + w} from={badge.y} p={ease(t, 8.55, .8)} a={.7} />
    <Guide y={badge.y} from={badge.x} p={ease(t, 8.3, .8)} a={.6} />
    <Guide y={badge.y + badge.h} from={badge.x} p={ease(t, 8.4, .8)} a={.6} />
    <Rounded {...badge} w={w} a={ease(t, 8.6, .3)} weight={2} />
    <Tangents box={{ ...badge, w }} p={ease(t, 8.9, .4)} />
    <Dim x={badge.x} y={badge.y + badge.h + 6} length={w} p={ease(t, 8.7, .3)} value={w} token="radius-full" side={1} />
    <Dim x={badge.x - 7} y={badge.y} length={badge.h} p={ease(t, 8.7, .7)} down />
    <Dim x={right - inset - pad} y={badge.y + badge.h / 2} length={pad} p={ease(t, 8.9, .7)} token="space-4xl" />
  </g>
}

/** 10 to 14 s: the host row, one step rounder on the outside than its own padding. */
function Host({ t, box, avatar, name, above }: { t: number; box: Box; avatar: Box; name: Box; above: number }) {
  const a = show(t, 10.1, 13.9, .4)
  const grown = { ...box, w: box.w * growth.host(t), h: box.h * ease(t, 10.6, .7), r: box.r * growth.hostCorner(t) }
  const inner = avatar.x - box.x, gap = box.y - above
  const d = avatar.w * growth.avatar(t), cx = avatar.x + avatar.w / 2, cy = avatar.y + avatar.h / 2
  const padIn = ease(t, 11.35, .6)
  return <g opacity={a}>
    <Band x={box.x} y={above} w={box.w} h={gap * ease(t, 10.15, .5)} a={.95} />
    <Dim x={avatar.x + 72} y={above} length={gap} p={ease(t, 10.2, .6)} down token="space-3xl" a={1 - ease(t, 12.9, .5)} />
    <Guide x={box.x} from={box.y} p={ease(t, 10.2, .8)} a={.75} />
    <Guide y={box.y} from={box.x + 40} p={ease(t, 10.2, .8)} reach={260} a={.75} />
    <Guide x={box.x + grown.w} from={box.y} p={ease(t, 10.5, .5)} a={.6} />
    <Guide y={box.y + grown.h} from={box.x + 40} p={ease(t, 10.5, .6)} reach={260} a={.75} />
    <Rounded {...grown} a={ease(t, 10.45, .2)} weight={2.2} />
    <Cross x={box.x} y={box.y} p={ease(t, 10.3, .4)} />
    <Cross x={box.x} y={box.y + grown.h} p={ease(t, 10.6, .4)} />
    <Tangents box={grown} p={growth.hostCorner(t)} />
    <g opacity={ease(t, 11.2, .25)}>
      <Text x={box.x - 6} y={box.y - 3.6} size={38}>{count(box.r, growth.hostCorner(t))}</Text>
      <Text x={box.x - 3} y={box.y + 3.2} size={25} tone={ACCENT} weight={500} anchor="end" a={ease(t, 11.7, .3)}>radius-2xl</Text>
    </g>
    <Band x={box.x + 1} y={box.y + 1} w={(inner - 1) * padIn} h={box.h - 2} a={.75} />
    <Guide x={box.x + inner * padIn} from={cy} p={ease(t, 11.3, .7)} a={.6} />
    <Dim x={box.x} y={cy + 13} length={inner} p={padIn} token="space-xl" size={31} />
    <Guide x={cx} from={cy} p={ease(t, 11.5, .7)} reach={70} a={.55 * (1 - ease(t, 12.9, .5))} />
    <Guide y={cy} from={cx} p={ease(t, 11.5, .7)} reach={150} a={.45 * (1 - ease(t, 12.1, .4))} />
    <Rounded x={cx - d / 2} y={cy - d / 2} w={d} h={d} r={d / 2} weight={2} />
    {[[0, -1], [1, 0], [0, 1], [-1, 0]].map(([x, y], i) => <Dot key={i} x={cx + x * d / 2} y={cy + y * d / 2} p={ease(t, 11.7, .3) * .8} />)}
    <Dim x={cx - d / 2} y={box.y + box.h + 8} length={d} p={ease(t, 11.65, .2)} value={d} side={1} token="avatar xl" />
    <Band x={avatar.x + avatar.w} y={avatar.y} w={(name.x - avatar.x - avatar.w) * ease(t, 12, .5)} h={avatar.h} a={.9} />
    <Dim x={avatar.x + avatar.w} y={avatar.y - 4} length={name.x - avatar.x - avatar.w} p={ease(t, 12, .5)} size={31} />
  </g>
}

/** 14 to 17 s: the same radius and padding again, four rows on an 8 px rhythm, and the guests. */
function Details({ t, c, box, above }: { t: number; c: Card; box: Box; above: number }) {
  const a = show(t, 13.8, 17.1, .4)
  const w = box.w * growth.panel(t), h = box.h * ease(t, 14.2, .75)
  const grown = { ...box, w, h, r: box.r * growth.panelCorner(t) }
  const rows = c.terms, inner = rows[0].x - box.x
  const first = c.guests[0], second = c.guests[1]
  return <g opacity={a}>
    <Band x={box.x} y={above} w={box.w} h={(box.y - above) * ease(t, 13.95, .5)} a={.95} />
    <Dim x={box.x + 46} y={above} length={box.y - above} p={ease(t, 14, .6)} token="space-3xl" down />
    <Guide x={box.x} from={box.y + 40} p={ease(t, 13.9, .8)} a={.7} />
    <Guide y={box.y} from={box.x + 60} p={ease(t, 13.9, .8)} reach={260} a={.7} />
    <Guide x={box.x + w} from={box.y + 60} p={ease(t, 14.2, .6)} a={.7} />
    <Guide y={box.y + h} from={box.x + 100} p={ease(t, 14.3, .6)} reach={280} a={.7} />
    <Rounded {...grown} a={ease(t, 14.05, .2)} weight={2.2} />
    <Tangents box={grown} p={growth.panelCorner(t)} />
    <Text x={box.x - 4.6} y={box.y - 3} size={36} a={ease(t, 14.7, .25)}>{count(box.r, growth.panelCorner(t))}</Text>
    <Guide x={box.x + inner} from={box.y + 60} p={ease(t, 14.7, .7)} a={.55} />
    <Guide x={box.x + box.w - inner} from={box.y + 60} p={ease(t, 14.8, .7)} a={.55} />
    <Band x={box.x + box.w - inner} y={box.y + 1} w={(inner - 1) * ease(t, 14.9, .5)} h={box.h - 2} a={.75} />
    <Dim x={box.x + box.w - inner} y={rows[2].y + 10} length={inner} p={ease(t, 15, .5)} token="space-xl" size={31} />
    {rows.slice(1).map((row, i) => {
      const last = rows[i], y = last.y + last.h, p = ease(t, 15 + i * .14, .4)
      return <g key={i}>
        <Band x={box.x + inner} y={y} w={(box.w - 2 * inner) * p} h={row.y - y} a={.85} />
        <Text x={box.x + 86} y={(y + row.y) / 2} size={31} a={p}>{count(row.y - y, p)}</Text>
      </g>
    })}
    <Text x={box.x + 101} y={rows[1].y - 4} size={25} tone={ACCENT} weight={500} anchor="start" a={ease(t, 15.4, .3)}>space-md</Text>
    {c.guests.map((guest, i) => {
      const p = out(t, 15.95 + i * .075, .42), d = guest.w * p
      return <Rounded key={i} x={guest.x + (guest.w - d) / 2} y={guest.y + (guest.h - d) / 2} w={d} h={d} r={d / 2} weight={1.6} a={.9 * (1 - ease(t, 16.7, .4))} />
    })}
    <Dim x={second.x} y={first.y + first.h + 7} length={first.x + first.w - second.x} p={ease(t, 16.15, .4)} side={1} size={31} token="overlap" />
  </g>
}

/** 17 to 20 s: the button. Third radius, first color. */
function Actions({ t, join, other, above }: { t: number; join: Box; other: Box; above: number }) {
  const a = show(t, 17, 20.35, .4)
  const w = join.w * growth.join(t), h = join.h * ease(t, 17.4, .6)
  const grown = { ...join, w, h, r: join.r * growth.joinCorner(t) }
  const side = other.w * growth.reschedule(t)
  return <g opacity={a}>
    <Band x={join.x} y={above} w={other.x + other.w - join.x} h={(join.y - above) * ease(t, 17.1, .5)} a={.95} />
    <Dim x={join.x + 52} y={above} length={join.y - above} p={ease(t, 17.15, .6)} token="space-3xl" down />
    <Guide x={join.x} from={join.y} p={ease(t, 17.1, .8)} a={.7} />
    <Guide y={join.y} from={join.x + 60} p={ease(t, 17.1, .8)} reach={280} a={.75} />
    <Guide y={join.y + h} from={join.x + 60} p={ease(t, 17.35, .7)} reach={280} a={.75} />
    <Guide x={join.x + w} from={join.y} p={ease(t, 17.4, .5)} a={.7} />
    <Rounded {...grown} a={ease(t, 17.3, .2)} weight={2} />
    <Tangents box={grown} p={growth.joinCorner(t)} />
    <Cross x={join.x} y={join.y} p={ease(t, 17.15, .4) * (1 - growth.joinCorner(t))} />
    <Text x={join.x - 6} y={join.y - 3.6} size={38} a={ease(t, 17.95, .25)}>{count(join.r, growth.joinCorner(t))}</Text>
    <Text x={join.x - 3} y={join.y + 3.2} size={25} tone={ACCENT} weight={500} anchor="end" a={ease(t, 18.1, .3)}>control-default</Text>
    <Dim x={join.x + 24} y={join.y} length={h} value={h} p={ease(t, 17.45, .2)} down token="button md" />
    <Band x={join.x + join.w} y={join.y} w={(other.x - join.x - join.w) * ease(t, 18.75, .4)} h={join.h} />
    <Text x={(join.x + join.w + other.x) / 2} y={join.y - 4} size={33} a={ease(t, 18.85, .3)}>{count(other.x - join.x - join.w, ease(t, 18.75, .4))}</Text>
    <Rounded {...other} w={side} h={side} r={other.r * ease(t, 19.15, .45)} a={ease(t, 18.85, .2)} weight={2} />
    <Tangents box={{ ...other, w: side, h: side, r: other.r * ease(t, 19.15, .45) }} p={ease(t, 19.1, .4)} />
    <Dim x={other.x} y={join.y + join.h + 6} length={side} value={side} p={ease(t, 18.9, .2)} side={1} />
  </g>
}

/** The whole card with every guide on, once as the lights go out and again when it is built. */
function Overview({ c, a, full, p = 1 }: { c: Card; a: number; full?: boolean; p?: number }) {
  const { card, title, badge, host, panel, join, reschedule, avatar } = c
  const stops = [inset, title.y, title.y + title.h, host.y, host.y + host.h, panel.y, panel.y + panel.h, join.y, join.y + join.h, card.h - inset]
  const spaces: ReactNode[] = []
  stops.slice(1).forEach((stop, i) => {
    const from = stops[i], space = i % 2 === 0
    if (space) spaces.push(<Band key={i} x={inset} y={from} w={(card.w - 2) * p} h={stop - from} a={.75} />)
    if (full) spaces.push(<Text key={`n${i}`} x={-20} y={(from + stop) / 2} size={20} tone={space ? ACCENT : "white"} anchor="end">{stop - from}</Text>)
  })
  const pad = title.x - inset
  return <g opacity={a}>
    {spaces}
    <Band x={inset} y={title.y} w={pad} h={join.y + join.h - title.y} a={.75} />
    <Band x={card.w - inset - pad} y={title.y} w={pad} h={join.y + join.h - title.y} a={.75} />
    {stops.map(y => <Guide key={y} y={y} from={160} reach={320} p={p} a={.42} />)}
    {[.5, title.x, card.w - title.x, card.w - .5].map(x => <Guide key={x} x={x} from={172} reach={330} p={p} a={.5} />)}
    {[avatar.x, avatar.x + avatar.w, reschedule.x].map(x => <Guide key={x} x={x} from={172} reach={250} p={p} a={.22} />)}
    {[badge, host, panel, join, reschedule].map((box, i) => <Rounded key={i} {...box} weight={1.5} a={.85} />)}
    {[[.5, .5], [card.w - .5, .5], [.5, card.h - .5], [card.w - .5, card.h - .5]].map(([x, y]) => <Cross key={`${x}${y}`} x={x} y={y} size={13} />)}
    {full && <>
      <Dim x={0} y={-20} length={card.w} p={p} size={24} />
      <Dim x={card.w + 20} y={0} length={card.h} p={p} size={24} down side={1} />
    </>}
  </g>
}
