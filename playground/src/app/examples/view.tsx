import * as React from "react"

import { getInitialBrandTheme, getInitialTheme } from "../app-mode"
import { getExample } from "./catalog"
import { ExampleCanvas } from "./example-frame"
import type { ExampleCategoryId } from "./types"

/**
 * #example-view/<category>/<id>: one example alone at its native size, with
 * no docs chrome. Used by "Open full screen" and by visual review captures.
 * Reads ?brand= and ?theme= like the playground.
 */
export default function ExampleViewPage({ hash }: { hash: string }) {
  const [, category, id] = hash.replace(/^#/, "").split("/")
  const meta = getExample(category as ExampleCategoryId, id ?? "")

  React.useLayoutEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", getInitialTheme() === "dark")
    root.setAttribute("data-theme", getInitialBrandTheme())
    root.setAttribute("data-radius", "default")
    root.setAttribute("dir", "ltr")
    root.setAttribute("lang", "en")
  }, [])

  if (!meta) {
    return (
      <p className="p-8 text-sm" role="status">
        No example at {hash}.
      </p>
    )
  }

  return (
    <div
      className={
        meta.frame === "desktop"
          ? "min-h-screen w-max bg-background"
          : "flex min-h-screen w-full items-start justify-center bg-[var(--bh-bg-subtle)] p-8"
      }
      data-example-view={meta.id}
    >
      <div className={meta.frame === "mobile" ? "overflow-hidden rounded-[44px] border border-border" : undefined}>
        <ExampleCanvas meta={meta} />
      </div>
    </div>
  )
}
