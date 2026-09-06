import { values } from "../../../../tokens/source/foundations/numbers.json"

export type Bounds = { left: number; top: number; right: number; bottom: number; width: number; height: number }
export type DistanceGuide = { axis: "horizontal" | "vertical"; x: number; y: number; distance: number; side: string; to?: "Nearby element" | "Container edge" }
export const spacingTokens = Object.keys(values).filter((key) => key.startsWith("space/")).map((key) => `--bh-${key.replaceAll("/", "-")}`)
export const pixels = (value: number) => `${Math.round(value * 10) / 10}px`

/** Nearest non-overlapping sibling in each direction, using rendered border boxes. */
export function siblingDistances(target: Bounds, siblings: Bounds[]): DistanceGuide[] {
  const closest = new Map<string, DistanceGuide>()
  const add = (guide: DistanceGuide) => {
    if (guide.distance < 0) return
    if (!closest.has(guide.side) || closest.get(guide.side)!.distance > guide.distance) closest.set(guide.side, guide)
  }
  for (const sibling of siblings) {
    if (!sibling.width || !sibling.height) continue
    const overlapX = Math.min(target.right, sibling.right) - Math.max(target.left, sibling.left)
    const overlapY = Math.min(target.bottom, sibling.bottom) - Math.max(target.top, sibling.top)
    if (overlapX > 0) {
      const x = Math.max(target.left, sibling.left) + overlapX / 2
      if (sibling.bottom <= target.top) add({ axis: "vertical", side: "Above", x, y: sibling.bottom, distance: target.top - sibling.bottom })
      if (sibling.top >= target.bottom) add({ axis: "vertical", side: "Below", x, y: target.bottom, distance: sibling.top - target.bottom })
    }
    if (overlapY > 0) {
      const y = Math.max(target.top, sibling.top) + overlapY / 2
      if (sibling.right <= target.left) add({ axis: "horizontal", side: "Left", x: sibling.right, y, distance: target.left - sibling.right })
      if (sibling.left >= target.right) add({ axis: "horizontal", side: "Right", x: target.right, y, distance: sibling.left - target.right })
    }
  }
  return [...closest.values()]
}

/** Pick the closest stop in each direction, including the enclosing box's edge. */
export function surroundingDistances(target: Bounds, neighbors: Bounds[], container: Bounds): DistanceGuide[] {
  const nearby = siblingDistances(target, neighbors)
  const centerX = target.left + target.width / 2
  const centerY = target.top + target.height / 2
  const edges: DistanceGuide[] = [
    { side: "Above", axis: "vertical", x: centerX, y: container.top, distance: Math.max(0, target.top - container.top) },
    { side: "Right", axis: "horizontal", x: target.right, y: centerY, distance: Math.max(0, container.right - target.right) },
    { side: "Below", axis: "vertical", x: centerX, y: target.bottom, distance: Math.max(0, container.bottom - target.bottom) },
    { side: "Left", axis: "horizontal", x: container.left, y: centerY, distance: Math.max(0, target.left - container.left) },
  ]
  return edges.map((edge) => {
    const neighbor = nearby.find((guide) => guide.side === edge.side)
    return neighbor && neighbor.distance <= edge.distance
      ? { ...neighbor, to: "Nearby element" }
      : { ...edge, to: "Container edge" }
  })
}

export function spacingEquivalent(value: string, style: CSSStyleDeclaration) {
  if (!value.endsWith("px")) return null
  const number = Number.parseFloat(value)
  return spacingTokens.find((token) => {
    const resolved = style.getPropertyValue(token).trim()
    return resolved !== "" && Math.abs(Number.parseFloat(resolved) - number) < 0.01
  }) ?? null
}
