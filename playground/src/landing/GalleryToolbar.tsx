import {
  ArrowOutward as ArrowOutwardIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { AppHeader, AppHeaderEnd, AppHeaderStart } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { DirectionProvider } from "@/hooks/use-direction"
import type { BrandTheme, Direction, RadiusMode, Theme } from "../app/types"

const logo = new URL("../../../Logo/Banhaten logo.png", import.meta.url).href

// Swatches preview the other palettes, so they can't come from the active theme's tokens.
const palettes: { id: BrandTheme; label: string; swatch: string }[] = [
  { id: "purple", label: "Bloom", swatch: "#8756d9" },
  { id: "blue", label: "Ocean", swatch: "#3276ff" },
  { id: "green", label: "Forest", swatch: "#047857" },
  { id: "gray", label: "Mono", swatch: "#52525b" },
]
const corners: { id: RadiusMode; label: string }[] = [
  { id: "default", label: "Default" },
  { id: "rounded", label: "Rounded" },
  { id: "sharp", label: "Sharp" },
]

type GalleryToolbarProps = {
  direction: Direction
  theme: Theme
  brand: BrandTheme
  radius: RadiusMode
  onDirectionChange: (direction: Direction) => void
  onThemeChange: (theme: Theme) => void
  onBrandChange: (brand: BrandTheme) => void
  onRadiusChange: (radius: RadiusMode) => void
}

export function GalleryToolbar({ direction, theme, brand, radius, onDirectionChange, onThemeChange, onBrandChange, onRadiusChange }: GalleryToolbarProps) {
  return (
    <DirectionProvider dir="ltr">
      <AppHeader dir="ltr" lang="en" className="sticky top-0 z-40 flex-wrap gap-y-[var(--bh-space-md-8)] py-[var(--bh-space-md-8)]">
        <AppHeaderStart className="min-w-0">
          <a href="#landing" className="flex items-center gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-lg-8)] text-[var(--bh-content-default)] focus-visible:shadow-[var(--elevation-component-focus-ring)] focus-visible:outline-none">
            <img src={logo} alt="" width={32} height={32} className="size-[var(--bh-space-6xl-32)] rounded-[var(--bh-radius-lg-8)]" />
            <span className="bh-text-body-md-semibold">Banhaten</span>
            <span className="bh-text-body-sm-regular text-[var(--bh-content-muted)] max-sm:hidden">Gallery</span>
          </a>
        </AppHeaderStart>

        <div role="group" aria-label="Gallery appearance" className="order-last flex w-full items-center gap-[var(--bh-space-xl-12)] overflow-x-auto lg:order-none lg:w-auto lg:overflow-visible">
          <SegmentedControl aria-label="Language" density="compact" className="shrink-0" value={direction} onValueChange={(value) => { if (value === "ltr" || value === "rtl") onDirectionChange(value) }}>
            <SegmentedControlItem value="ltr" lang="en">English</SegmentedControlItem>
            <SegmentedControlItem value="rtl" lang="ar">العربية</SegmentedControlItem>
          </SegmentedControl>
          <Divider direction="vertical" decorative className="h-[var(--bh-space-4xl-20)] shrink-0" />
          <SegmentedControl aria-label="Palette" density="compact" className="shrink-0" value={brand} onValueChange={(value) => { const next = palettes.find((item) => item.id === value); if (next) onBrandChange(next.id) }}>
            {palettes.map((item) => (
              <SegmentedControlItem key={item.id} value={item.id} aria-label={item.label} title={item.label}>
                <span aria-hidden="true" className="size-[var(--bh-space-xl-12)] shrink-0 rounded-[var(--bh-radius-full)]" style={{ background: item.swatch }} />
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          <Divider direction="vertical" decorative className="h-[var(--bh-space-4xl-20)] shrink-0" />
          <SegmentedControl aria-label="Corners" density="compact" className="shrink-0" value={radius} onValueChange={(value) => { const next = corners.find((item) => item.id === value); if (next) onRadiusChange(next.id) }}>
            {corners.map((item) => <SegmentedControlItem key={item.id} value={item.id}>{item.label}</SegmentedControlItem>)}
          </SegmentedControl>
        </div>

        <AppHeaderEnd className="ms-auto lg:ms-0">
          <Button variant="ghost" size="icon-md" aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"} onClick={() => onThemeChange(theme === "light" ? "dark" : "light")}>
            {theme === "light" ? <DarkModeIcon aria-hidden="true" /> : <LightModeIcon aria-hidden="true" />}
          </Button>
          <Button asChild variant="outline" size="md">
            <a href="#showcase">Showcase<ArrowOutwardIcon aria-hidden="true" /></a>
          </Button>
        </AppHeaderEnd>
      </AppHeader>
    </DirectionProvider>
  )
}
