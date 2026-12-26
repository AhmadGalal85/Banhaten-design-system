import { ease, out, unit } from "./camera"
import type { Box } from "./drawing"

/**
 * The real Upcoming call card, taken apart. Positions, sizes and radii are read from the rendered
 * component once; after that each frame only hides, clips or trims what is already there.
 */
type Part = Box & { el: HTMLElement; chars: number[] }

export function readCard(root: HTMLElement) {
  const section = root.querySelector<HTMLElement>("section")!
  const origin = section.getBoundingClientRect()
  const read = (el: HTMLElement): Part => {
    const b = el.getBoundingClientRect()
    const chars = [0]
    const text = el.firstChild
    if (text?.nodeType === Node.TEXT_NODE && el.childNodes.length === 1) {
      const range = document.createRange()
      for (let i = 1; i <= text.textContent!.length; i++) {
        range.setStart(text, 0); range.setEnd(text, i)
        chars.push(range.getBoundingClientRect().width)
      }
    }
    const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, b.height / 2)
    return { el, x: b.x - origin.x, y: b.y - origin.y, w: b.width, h: b.height, r, chars }
  }
  const one = (selector: string) => read(section.querySelector<HTMLElement>(selector)!)
  const all = (selector: string) => Array.from(section.querySelectorAll<HTMLElement>(selector), read)
  const buttons = all("[data-slot=button]")
  return {
    card: read(section), title: one("h2"), badge: one("[data-slot=badge]"), dot: one("[data-slot=badge-dot]"),
    status: one("[data-slot=badge-label]"), host: one("[data-slot=item]"), avatar: one("[data-slot=item-media] [data-slot=avatar]"),
    name: one("[data-slot=item-title]"), role: one("[data-slot=item-description]"), panel: one("dl"),
    terms: all("dt"), values: all("dd").slice(0, 3), guests: all("dd [data-slot=avatar]"), more: one("[data-slot=avatar-group-count]"),
    join: buttons[0], reschedule: buttons[1],
    label: read(section.querySelector<HTMLElement>("[data-slot=button-label]")!),
  }
}
export type Card = ReturnType<typeof readCard>

export type Typed = { part: Part; at: number; speed?: number }
/** What gets typed, and when. The caret in the drawing follows the same list. */
export const typing = (c: Card): Typed[] => [
  { part: c.title, at: 6.5, speed: 15 },
  { part: c.status, at: 9.35, speed: 18 },
  { part: c.name, at: 12.2, speed: 20 },
  { part: c.role, at: 12.65, speed: 30 },
  ...c.terms.map((part, i) => ({ part, at: 14.95 + i * .17, speed: 26 })),
  ...c.values.map((part, i) => ({ part, at: 15.2 + i * .17, speed: 26 })),
  { part: c.label, at: 18.6, speed: 18 },
]
export const typedCount = ({ part, at, speed = 18 }: Typed, t: number) =>
  Math.max(0, Math.min(part.chars.length - 1, Math.floor((t - at) * speed)))

/** How far each outlined box has grown, and how round its corners are. */
export const growth = {
  corner: (t: number) => t < 3 ? 1 - ease(t, 2.05, .6) : ease(t, 3.2, 1.15),
  badge: (t: number) => out(t, 8.75, .8),
  host: (t: number) => ease(t, 10.45, .85),
  hostCorner: (t: number) => ease(t, 11.2, .6),
  avatar: (t: number) => ease(t, 11.65, .75),
  panel: (t: number) => ease(t, 14.05, .8),
  panelCorner: (t: number) => ease(t, 14.7, .55),
  join: (t: number) => ease(t, 17.3, .85),
  joinCorner: (t: number) => ease(t, 17.95, .5),
  reschedule: (t: number) => ease(t, 18.85, .7),
}
/** The finished card is whole until the first corner starts, and again once the last part lands. */
export const BUILD = 2.75
export const BUILT = 20.4

const clipBox = (part: Part, p: number, corner: number, q = p) =>
  ({ clipPath: `inset(0 ${part.w * (1 - p)}px ${part.h * (1 - q)}px 0 round ${part.r * corner}px)`, borderRadius: `${part.r * corner}px`, opacity: p > 0 ? "1" : "0" })
const circle = (p: number) => ({ clipPath: `circle(${50 * p}% at 50% 50%)`, opacity: p > 0 ? "1" : "0" })

function draw(svg: SVGElement, p: number) {
  for (const path of svg.querySelectorAll("path")) {
    path.setAttribute("pathLength", "1")
    // The icon's line is drawn in, then any solid dot fades up.
    const line = path.hasAttribute("stroke")
    Object.assign(path.style, {
      strokeDasharray: line ? "1" : "", strokeDashoffset: line ? `${1 - ease(p, 0, 1)}` : "",
      opacity: line ? (p > 0 ? "1" : "0") : String(ease(p, .62, .38)),
    })
  }
}

export function poseCard(c: Card, t: number) {
  const set = (part: Part, style: Partial<CSSStyleDeclaration>) => Object.assign(part.el.style, style)
  const parts = Object.values(c).flat() as Part[]
  for (const part of parts) for (const key of ["clipPath", "borderRadius", "opacity", "borderColor", "boxShadow"] as const) part.el.style[key] = ""
  const icons = [c.join, c.reschedule].map(part => part.el.querySelector("svg")!)
  icons.forEach(svg => svg.querySelectorAll("path").forEach(path => { path.removeAttribute("style"); path.removeAttribute("pathLength") }))
  const top = Array.from(c.card.el.children) as HTMLElement[]
  top.forEach(el => { el.style.opacity = "" })
  if (t >= BUILT) return

  set(c.card, { borderRadius: `${c.card.r * growth.corner(t)}px`, borderColor: "transparent", boxShadow: "none" })
  if (t < BUILD) {
    // Lights out: the finished card leaves the sheet before the camera reaches its corner.
    top.forEach(el => { el.style.opacity = String(1 - ease(t, 1.8, .7)) })
    return
  }
  for (const line of typing(c)) set(line.part, { clipPath: `inset(0 ${line.part.w - line.part.chars[typedCount(line, t)]}px 0 0)`, opacity: typedCount(line, t) ? "1" : "0" })
  const pill = growth.badge(t)
  set(c.badge, { clipPath: `inset(0 ${(c.badge.w - c.badge.h) * (1 - pill)}px 0 0 round 99px)`, opacity: String(unit(pill, 0, .15)) })
  set(c.dot, circle(out(t, 9.05, .4)))
  set(c.host, clipBox(c.host, growth.host(t), growth.hostCorner(t), ease(t, 10.6, .7)))
  set(c.avatar, circle(growth.avatar(t)))
  set(c.panel, clipBox(c.panel, growth.panel(t), growth.panelCorner(t), ease(t, 14.2, .75)))
  c.guests.forEach((guest, i) => set(guest, circle(out(t, 15.95 + i * .075, .42))))
  set(c.more, { opacity: String(ease(t, 16.5, .3)) })
  set(c.join, clipBox(c.join, growth.join(t), growth.joinCorner(t), ease(t, 17.4, .6)))
  set(c.reschedule, clipBox(c.reschedule, growth.reschedule(t), ease(t, 19.15, .45)))
  draw(icons[0], unit(t, 18.1, .9))
  draw(icons[1], unit(t, 19.25, .95))
}
