import * as React from "react"

import { useDocumentMode } from "../app-mode"
import { AppearanceContext, readAppearance } from "../appearance"
import { getExample } from "./catalog"
import { ExampleCanvas } from "./example-frame"
import type { ExampleCategoryId } from "./types"

/**
 * #example-view/<category>/<id>: one example alone at the available width, with
 * no docs chrome. Used by standalone links and visual review captures.
 * Uses the same committed appearance and language settings as the playground.
 */
export default function ExampleViewPage({ hash }: { hash: string }) {
  const [, category, id] = hash.replace(/^#/, "").split("/")
  const meta = getExample(category as ExampleCategoryId, id ?? "")

  const settings = React.useMemo(readAppearance, [hash])
  const { theme, direction, brandTheme, radiusMode, englishFont, arabicFont } = settings
  useDocumentMode(theme, direction, brandTheme, radiusMode, englishFont, arabicFont)

  if (!meta) {
    return (
      <p className="p-8 text-sm" role="status">
        No example at {hash}.
      </p>
    )
  }

  return (
    <div
      className={meta.frame === "desktop" ? "min-h-screen bg-background" : "flex min-h-screen items-center justify-center bg-[var(--bh-bg-subtle)]"}
      data-example-view={meta.id}
    >
      <AppearanceContext.Provider value={settings}>
        <ExampleCanvas key={meta.id} meta={meta} size="viewport" />
      </AppearanceContext.Provider>
    </div>
  )
}
