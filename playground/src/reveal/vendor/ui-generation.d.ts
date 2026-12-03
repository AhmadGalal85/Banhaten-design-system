/** Types for the transitions.dev UI generation runtime (ui-generation.js), which ships as plain JavaScript. */
export type GenerateOptions = {
  variant?: "ui" | "text" | "small-text" | "image" | "auto"
  mode?: "skeleton" | "skeleton-texts"
  /** ms of drawing; the whole run is about 9% longer. */
  duration?: number
  delay?: number
  steps?: string[]
  done?: string
  code?: string[]
  title?: string
  maxParts?: number
  keys?: number
  guides?: boolean
  focus?: boolean
  readout?: boolean
  particles?: boolean
  onDone?: ((element: Element) => void) | null
}

export type GenerateRun = {
  finished: Promise<unknown>
  cancel: () => void
  element: Element
}

export function generate(element: Element, options?: GenerateOptions): GenerateRun
export function auto(root?: ParentNode): void
