/**
 * Examples are full product screens rebuilt in code from the Figma
 * "Examples" page (3.0 file, page 7948:23040). Every part of a screen is a
 * Banhaten component; layout glue is plain flex/grid with tokens.
 */

export type ExampleCategoryId =
  | "dashboards"
  | "details"
  | "settings"
  | "forms"
  | "ai"
  | "mobile"
  | "elements"

/** How the screen is framed: a desktop window, a phone, or a card on a canvas. */
export type ExampleFrameKind = "desktop" | "mobile" | "card"

export type ExampleMeta = {
  /** Kebab-case id; the screen lives in screens/<category>/<id>.tsx. */
  id: string
  title: string
  category: ExampleCategoryId
  /** Sub-heading inside the category page, e.g. "Tables & lists". */
  section: string
  /** One sentence on what the screen shows. */
  summary: string
  frame: ExampleFrameKind
  /** The Figma frame this screen is rebuilt from. */
  figma: { node: string; width: number; height: number }
  /** "original" marks an older design kept next to its newer variation. */
  kind?: "variation" | "original"
  /** Banhaten components the screen is built from, as display names. */
  components: string[]
}

export type ExampleCategory = {
  id: ExampleCategoryId
  label: string
  description: string
  /** Section order on the category page. */
  sections: string[]
}
