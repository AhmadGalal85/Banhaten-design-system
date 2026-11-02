import type * as React from "react"

import type { DemoDirection, DemoMeta } from "./types"

type DemoComponent = React.ComponentType<{ direction: DemoDirection }>

export type DemoEntry = DemoMeta & {
  Demo: DemoComponent
  /** The entry file's own source, shown on the Code tab. */
  source: string
}

const metaModules = import.meta.glob<{ meta: DemoMeta }>("./entries/*.meta.ts", {
  eager: true,
})
const demoModules = import.meta.glob<{ Demo: DemoComponent }>(
  ["./entries/*.tsx"],
  { eager: true }
)
const sourceModules = import.meta.glob<string>(["./entries/*.tsx"], {
  eager: true,
  import: "default",
  query: "?raw",
})

export const demos: DemoEntry[] = Object.values(metaModules)
  .map(({ meta }) => {
    const path = `./entries/${meta.id}.tsx`
    const demo = demoModules[path]
    const source = sourceModules[path]

    if (!demo || source === undefined) {
      throw new Error(`Demo "${meta.id}" is missing entries/${meta.id}.tsx`)
    }

    return { ...meta, Demo: demo.Demo, source }
  })
  .sort(
    (left, right) =>
      (left.order ?? 100) - (right.order ?? 100) ||
      left.title.localeCompare(right.title)
  )
