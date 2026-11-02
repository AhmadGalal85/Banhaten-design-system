export type DemoDirection = "ltr" | "rtl"

export type DemoMeta = {
  /** Components the composition is built from, as their display names. */
  components: string[]
  description: string
  /** Matches the entry file name: entries/<id>.tsx and entries/<id>.meta.ts. */
  id: string
  order?: number
  /** Stack the light and dark frames at full width instead of side by side. */
  wide?: boolean
  title: string
}
