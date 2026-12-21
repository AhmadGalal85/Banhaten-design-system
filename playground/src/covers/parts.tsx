import * as React from "react"
import { inertProps } from "@/lib/inert-props"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import packageManifest from "../../../package.json"
import { examples } from "../app/examples/catalog"
import { ExampleCanvas } from "../app/examples/example-frame"
import type { ExampleCategoryId } from "../app/examples/types"
import { staticPageDefinitions } from "../app/page-definitions"
import type { BrandTheme } from "../app/types"
import { Scene } from "../craft/kit"
import { lookBrands } from "../landing/home-look"

/** Every cover is drawn at this size and scaled down to preview. */
export const COVER_WIDTH = 1920
export const COVER_HEIGHT = 1080

/** The numbers a cover can quote. Read from the system, so they stay true. */
export const coverFacts = {
  version: packageManifest.version,
  components: staticPageDefinitions.filter((page) => page.group === "Components").length,
  screens: examples.length,
  brands: lookBrands.length,
}

/**
 * The Banhaten mark: eight squares turning around a centre, on a brand circle.
 * Drawn here so it takes the active brand instead of a fixed blue.
 */
export function Mark({ size = 48, className }: { size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" className={cn("shrink-0", className)} width={size} height={size} viewBox="0 0 28 28" fill="none">
      <rect width="28" height="28" rx="14" fill="var(--bh-bg-brand-default)" />
      <g fill="var(--bh-content-on-brand)">
        <path d="M13.9999 10.6946L10.6944 7.389L13.9999 4.08345L17.3055 7.389L13.9999 10.6946Z" />
        <path d="M20.6111 10.6946H17.3055V7.389H20.6111V10.6946Z" />
        <path d="M20.6111 17.3057L23.9166 14.0001L20.6111 10.6946L17.3055 14.0001L20.6111 17.3057Z" />
        <path d="M17.3055 20.6112H20.6111V17.3057H17.3055V20.6112Z" />
        <path d="M10.6944 20.6112L13.9999 23.9168L17.3055 20.6112L13.9999 17.3057L10.6944 20.6112Z" />
        <path d="M7.38883 17.3057V20.6112H10.6944V17.3057H7.38883Z" />
        <path d="M7.38883 10.6946L10.6944 14.0001L7.38883 17.3057L4.08328 14.0001L7.38883 10.6946Z" />
        <path d="M7.38883 10.6946V7.389H10.6944V10.6946H7.38883Z" />
      </g>
    </svg>
  )
}

/** Mark plus name, for a cover's corner. */
export function Wordmark({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <div className={cn("flex items-center gap-[var(--bh-space-xl-12)]", className)}>
      <Mark size={44} className={inverse ? "[&_rect]:fill-[var(--bh-content-on-brand)] [&_g]:fill-[var(--bh-bg-brand-default)]" : undefined} />
      <span className={cn("text-[30px] font-semibold leading-none tracking-[-0.01em]", inverse ? "text-[var(--bh-content-on-brand)]" : "text-[var(--bh-content-default)]")}>
        Banhaten
      </span>
    </div>
  )
}

/** Version and the counts, as library Badges. */
export function FactBadges({ className, onBrand = false }: { className?: string; onBrand?: boolean }) {
  const items = [
    `v${coverFacts.version}`,
    `${coverFacts.components} components`,
    `${coverFacts.screens} screens`,
    `${coverFacts.brands} brands`,
    "English + العربية",
  ]
  return (
    <div className={cn("flex flex-wrap items-center gap-[var(--bh-space-md-8)]", className)}>
      {items.map((item, index) => (
        <Badge
          key={item}
          size="lg"
          color="neutral"
          badgeStyle={index === 0 ? "solid" : onBrand ? "light" : "outline"}
        >
          {item}
        </Badge>
      ))}
    </div>
  )
}

/** One Examples screen at its native size, scaled. Cards render bare on their own surface. */
export function ExampleShot({
  category,
  id,
  scale = 1,
  className,
  style,
}: {
  category: ExampleCategoryId
  id: string
  scale?: number
  className?: string
  style?: React.CSSProperties
}) {
  const meta = examples.find((example) => example.category === category && example.id === id)
  if (!meta) return null
  return (
    <div className={cn("absolute origin-top-left", className)} style={{ transform: `scale(${scale})`, ...style }}>
      <ExampleCanvas meta={meta} bare />
    </div>
  )
}

export type CoverProps = { brand: BrandTheme }

/** The 1920 × 1080 canvas every cover draws on. Inert: a cover is a picture, not a form. */
export function Canvas({ brand, className, children, direction = "ltr" }: CoverProps & { className?: string; children: React.ReactNode; direction?: "ltr" | "rtl" }) {
  return (
    <Scene
      brand={brand}
      direction={direction}
      {...inertProps}
      data-slot="cover"
      className={cn("relative overflow-hidden", className)}
      style={{ width: COVER_WIDTH, height: COVER_HEIGHT }}
    >
      {children}
    </Scene>
  )
}

/**
 * One Examples screen as a finished app window: sized to its scaled native
 * width, cropped to `height` native px, rounded and lifted. Phones get a bezel.
 * Position it with className/style (it is a normal box, so it can sit in a grid).
 */
export function Screen({
  category,
  id,
  scale,
  height,
  crop,
  className,
  style,
}: {
  category: ExampleCategoryId
  id: string
  scale: number
  /** Native px to show from the top; defaults to the screen's own height. */
  height?: number
  /** Show only part of the screen, in native px: where to start and how wide. */
  crop?: { x?: number; y?: number; width?: number }
  className?: string
  style?: React.CSSProperties
}) {
  const meta = examples.find((example) => example.category === category && example.id === id)
  if (!meta) return null
  const phone = meta.frame === "mobile"
  const bezel = phone ? 8 : 0
  const width = (crop?.width ?? meta.figma.width) * scale
  const shown = (height ?? (phone ? meta.figma.height : Math.min(meta.figma.height, 900))) * scale
  return (
    <div
      data-slot="cover-screen"
      data-screen={`${category}/${id}`}
      className={cn(
        "shrink-0 overflow-hidden bg-[var(--bh-bg-default)] shadow-[var(--elevation-06)]",
        phone ? "rounded-[48px] border-[length:8px] border-[var(--bh-bg-default)] outline outline-1 outline-[color:var(--bh-border-subtle)]" : "rounded-[var(--bh-radius-4xl-20)] outline outline-1 outline-[color:var(--bh-border-subtle)]",
        className
      )}
      style={{ width: width + bezel * 2, height: shown + bezel * 2, ...style }}
    >
      <div className={cn("relative size-full overflow-hidden", phone && "rounded-[40px]")}>
        <ExampleShot
          category={category}
          id={id}
          scale={scale}
          style={{ left: -(crop?.x ?? 0) * scale, top: -(crop?.y ?? 0) * scale }}
        />
      </div>
    </div>
  )
}
