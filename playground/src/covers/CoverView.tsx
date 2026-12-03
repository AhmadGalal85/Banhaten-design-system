import * as React from "react"

import { useDocumentMode } from "../app/app-mode"
import type { BrandTheme } from "../app/types"
import { lookBrands } from "../landing/home-look"
import { getCover } from "./catalog"
import { DEFAULT_COVER_BRAND } from "./CoversPage"

/**
 * #cover-view/<id>/<brand>: one cover alone at 1920 × 1080 with no chrome,
 * for screenshots and export (playground/scripts/capture-covers.mjs).
 */
export default function CoverView({ hash }: { hash: string }) {
  const [, id = "", brandId = ""] = hash.replace(/^#/, "").split("/")
  const brand = (lookBrands.some((item) => item.id === brandId) ? brandId : DEFAULT_COVER_BRAND) as BrandTheme
  const cover = getCover(id)
  useDocumentMode("light", "ltr", brand, "default", "inter", "noto-sans-arabic")
  React.useEffect(() => { document.title = `Banhaten — Cover ${cover?.letter ?? ""}` }, [cover])

  if (!cover) {
    return <p className="p-8 text-sm" role="status">No cover at {hash}.</p>
  }
  const { Cover } = cover
  return (
    <div className="w-max bg-[var(--bh-bg-default)]" data-cover-view={cover.id}>
      <Cover brand={brand} />
    </div>
  )
}
