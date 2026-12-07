/** Reading sizes off a live component, in CSS px relative to the component's own box. */

export type Box = { h: number; w: number; x: number; y: number }
export type ShadowLayer = { blur: number; spread: number; x: number; y: number }
export type Envelope = { bottom: number; side: number; top: number }

/** Half-pixel precision: sub-pixel noise from screen scaling is dropped, a real 0.5 is kept. */
export const half = (value: number) => Math.round(value * 2) / 2

/** A number as it is lettered on the sheet. */
export const fmt = (value: number) => String(half(value)).replace("-", "−")

export const px = (value: string) => Number.parseFloat(value) || 0

export function boxIn(element: Element, origin: DOMRect): Box {
  const rect = element.getBoundingClientRect()
  return { h: half(rect.height), w: half(rect.width), x: half(rect.left - origin.left), y: half(rect.top - origin.top) }
}

export const right = (box: Box) => box.x + box.w
export const bottom = (box: Box) => box.y + box.h

/** The corner radius as drawn: a 9999px pill resolves to half the short side. */
export function radiusOf(element: Element, box: Box) {
  return half(Math.min(px(getComputedStyle(element).borderTopLeftRadius), box.w / 2, box.h / 2))
}

/** The outer layers of a computed box-shadow. Inset layers and colours are dropped. */
export function parseShadow(value: string): ShadowLayer[] {
  if (!value || value === "none") return []
  const layers: ShadowLayer[] = []
  for (const part of value.split(/,(?![^(]*\))/)) {
    if (/\binset\b/.test(part)) continue
    const lengths = (part.replace(/[a-z-]+\([^)]*\)/gi, "").match(/-?[\d.]+px/g) ?? []).map(px)
    if (lengths.length < 2) continue
    const [x, y, blur = 0, spread = 0] = lengths
    if (x === 0 && y === 0 && blur === 0 && spread === 0) continue
    layers.push({ blur, spread, x, y })
  }
  return layers
}

/** How far the shadow reaches past the box on each side: the space a parent must not clip. */
export function envelope(layers: ShadowLayer[]): Envelope | null {
  if (layers.length === 0) return null
  const reach = (pick: (layer: ShadowLayer) => number) => half(Math.max(0, ...layers.map(pick)))
  return {
    bottom: reach((layer) => layer.blur + layer.spread + layer.y),
    side: reach((layer) => layer.blur + layer.spread + Math.abs(layer.x)),
    top: reach((layer) => layer.blur + layer.spread - layer.y),
  }
}

/** The layer that reaches furthest; its numbers go in the shadow table. */
export function deepest(layers: ShadowLayer[]) {
  return layers.reduce<ShadowLayer | null>(
    (best, layer) => (!best || layer.blur + layer.spread + layer.y > best.blur + best.spread + best.y ? layer : best),
    null
  )
}
