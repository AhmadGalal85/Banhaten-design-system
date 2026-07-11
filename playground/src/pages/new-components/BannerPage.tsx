import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Banner,
  type BannerColor,
  type BannerContent,
  type BannerDirection,
  type BannerSize,
  type BannerType,
} from "@/banban-components/Banner"
import { BannerBoard } from "@/banban-components/BannerBoard"
import {
  PropertySection,
  SectionHeader,
} from "../../playground/shared"
import { MatrixFrame } from "./shared"

const bannerTypes: BannerType[] = [
  "slim",
  "single-action-inline",
  "single-action",
  "input",
]
const bannerSizes: BannerSize[] = ["floating", "full-width"]
const bannerColors: BannerColor[] = ["brand", "grey", "brand-light"]
const bannerContents: BannerContent[] = ["title", "title-description"]
const bannerDirections: BannerDirection[] = ["ltr", "rtl"]

export default function BannerPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      
      <section>
        <SectionHeader
          title="Banner Matrix"
          description="Slim, action, inline-action, input, floating, full-width, brand, grey, brand-light, and RTL banner states."
        />
        <div className="mt-5">
          <MatrixFrame label="Banner matrix">
            <BannerBoard />
          </MatrixFrame>
        </div>
      </section>
    </div>
  )
}
