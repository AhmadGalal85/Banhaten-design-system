/**
 * The morph reads two parts from the live component: its shell (the track, the
 * box, the field) and its key (the thumb, the selected item). Two ghosts carry
 * those parts from one control's pose to the next, so the change is drawn from
 * the real components' own sizes, radii and colours.
 */

export type Box = { height: number; width: number; x: number; y: number }

export type Part = Box & {
  background: string
  opacity: number
  outline: string
  radius: number
  shadow: string
}

export type Pose = { key: Part; shell: Part }

/** The film's clock, in ms. */
export const MORPH = {
  /** The outgoing control's contents fade. */
  leave: 140,
  /** The ghosts travel. */
  travelStart: 60,
  travel: 520,
  /** The incoming control's contents appear over the ghosts. */
  enterStart: 440,
  enter: 200,
  duration: 680,
} as const

/** A soft spring: a little past the target, then back. */
export const MORPH_EASING = "cubic-bezier(0.3, 1.28, 0.45, 1)"

export const round = (value: number) => Math.round(value * 10) / 10

/** A rectangle in the layer's own units: `scale` undoes the stage zoom. */
export function localBox(rect: Box, origin: { x: number; y: number }, scale: number): Box {
  const k = scale > 0 ? scale : 1
  return {
    height: round(rect.height / k),
    width: round(rect.width / k),
    x: round((rect.x - origin.x) / k),
    y: round((rect.y - origin.y) / k),
  }
}

/** A pill's 9999px radius is clamped to what is drawn, so radii animate between real values. */
export function drawnRadius(radius: number, box: { height: number; width: number }) {
  return round(Math.max(0, Math.min(radius, box.width / 2, box.height / 2)))
}

export function readPart(element: Element, origin: { x: number; y: number }, scale: number): Part {
  const box = localBox(element.getBoundingClientRect(), origin, scale)
  const style = getComputedStyle(element)
  const outlined = style.outlineStyle && style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0
  return {
    ...box,
    background: style.backgroundColor || "transparent",
    opacity: 1,
    outline: outlined ? `${style.outlineWidth} solid ${style.outlineColor}` : "0px solid transparent",
    radius: drawnRadius(parseFloat(style.borderTopLeftRadius) || 0, box),
    shadow: style.boxShadow && style.boxShadow !== "none" ? style.boxShadow : "0 0 0 0 transparent",
  }
}

/** A control with no key (a checkbox, a radio) folds the key into its shell. */
export function foldedKey(shell: Part): Part {
  return { ...shell, background: "transparent", opacity: 0, outline: "0px solid transparent", shadow: "0 0 0 0 transparent" }
}

export function readPose(
  root: Element,
  selectors: { key?: string; shell: string },
  origin: { x: number; y: number },
  scale: number
): Pose | null {
  const shellElement = root.querySelector(selectors.shell)
  if (!shellElement) return null
  const shell = readPart(shellElement, origin, scale)
  const keyElement = selectors.key ? root.querySelector(selectors.key) : null
  return { key: keyElement ? readPart(keyElement, origin, scale) : foldedKey(shell), shell }
}

/** One keyframe for a ghost. */
export function partFrame(part: Part) {
  return {
    backgroundColor: part.background,
    borderRadius: `${part.radius}px`,
    boxShadow: part.shadow,
    height: `${part.height}px`,
    left: `${part.x}px`,
    opacity: part.opacity,
    outline: part.outline,
    top: `${part.y}px`,
    width: `${part.width}px`,
  }
}

/** Space between the shell's top edge and the key's. Null when there is no key or it overhangs. */
export function keyInset(pose: Pose) {
  if (pose.key.opacity === 0) return null
  const inset = round(pose.key.y - pose.shell.y)
  return inset >= 0 ? inset : null
}

const trim = (value: number) => String(Math.round(value * 10) / 10)

/** "44 × 24 · r 12 · inset 3", in the component's own px. */
export function specLine(pose: Pose) {
  const inset = keyInset(pose)
  const parts = [`${trim(pose.shell.width)} × ${trim(pose.shell.height)}`, `r ${trim(pose.shell.radius)}`]
  if (inset !== null) parts.push(`inset ${trim(inset)}`)
  return parts.join(" · ")
}

/** Background tokens named in an element's classes, resting states first. */
export function backgroundTokens(className: string) {
  const resting: string[] = []
  const other: string[] = []
  for (const token of className.split(/\s+/)) {
    const match = token.match(/bg-\[var\((--bh-[a-z0-9-]+)/)
    if (!match) continue
    const list = /hover:|disabled|active:|focus/.test(token) ? other : resting
    if (!list.includes(match[1]) && !other.includes(match[1])) list.push(match[1])
  }
  return [...resting, ...other.filter((name) => !resting.includes(name))]
}

/** The token whose colour the element is painted with right now, or null. */
export function paintedToken(element: Element) {
  const candidates = backgroundTokens(element.getAttribute("class") ?? "")
  const parent = element.parentElement
  if (candidates.length === 0 || !parent) return null
  const painted = getComputedStyle(element).backgroundColor
  const probe = document.createElement("span")
  probe.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;width:0;height:0"
  parent.appendChild(probe)
  let found: string | null = null
  for (const name of candidates) {
    probe.style.backgroundColor = `var(${name})`
    if (getComputedStyle(probe).backgroundColor === painted) { found = name; break }
  }
  probe.remove()
  return found
}

/**
 * The zoom for one control, like a camera moving in: small controls are shown larger, so every
 * shape has about the same weight on the stage. `size` is the control at its real size.
 */
export function fitScale(stage: { height: number; width: number }, size: { height: number; width: number } | undefined) {
  if (!size || size.width <= 0 || size.height <= 0 || stage.width <= 0 || stage.height <= 0) return 3
  const fit = Math.min(6, (stage.width * 0.55) / size.width, (stage.height * 0.3) / size.height)
  return Math.round(Math.max(1, fit) * 100) / 100
}
