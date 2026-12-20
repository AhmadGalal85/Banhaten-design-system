import * as React from "react"

import { useDocumentMode } from "../app-mode"
import { AppearanceContext, readAppearance } from "../appearance"
import { getExample, starterIds } from "./catalog"
import { ExampleCanvas } from "./example-frame"
import type { ExampleCategoryId } from "./types"

/**
 * #example-view/<category>/<id>: one example alone at its native size, with
 * no docs chrome. Used by "Open full screen" and by visual review captures.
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

  const responsive = starterIds.includes(meta.id)
  return (
    <div
      className={
        meta.frame === "desktop"
          ? (responsive ? "min-h-screen w-full bg-background" : "min-h-screen w-max bg-background")
          : "flex min-h-screen w-full items-start justify-center bg-[var(--bh-bg-subtle)] p-8"
      }
      data-example-view={meta.id}
    >
      <div className={meta.frame === "mobile" ? "overflow-hidden rounded-[44px] border border-border" : undefined}>
        <AppearanceContext.Provider value={settings}>
          <ExampleCanvas key={meta.id} meta={meta} responsive={responsive} />
        </AppearanceContext.Provider>
      </div>
    </div>
  )
}
