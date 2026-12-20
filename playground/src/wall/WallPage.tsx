import * as React from "react"
import { inertProps } from "@/lib/inert-props"
import {
  ArrowForward as ArrowForwardIcon,
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
  Replay as ReplayIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { AppHeader, AppHeaderEnd, AppHeaderStart } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { DirectionProvider } from "@/hooks/use-direction"
import { useDocumentMode } from "../app/app-mode"
import type { BrandTheme } from "../app/types"
import { revealOrder, Tile, WallClock } from "./kit"
import { wallColumns, wallTileCount } from "./tiles"
import "./wall.css"

const logo = new URL("../../../Logo/Banhaten logo.png", import.meta.url).href

export const wallBrands: { value: BrandTheme; label: string }[] = [
  { value: "gray", label: "Gray" },
  { value: "blue", label: "Blue" },
  { value: "green", label: "Green" },
  { value: "purple", label: "Purple" },
  { value: "orange", label: "Orange" },
]

/** Exploration, Twitter version: the whole system on one screen, every component playing itself. */
export default function WallPage() {
  const reduce = React.useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, [])
  const [brand, setBrand] = React.useState<BrandTheme>("gray")
  const [playing, setPlaying] = React.useState(!reduce)
  const [run, setRun] = React.useState(0)
  const clock = React.useMemo(() => ({ playing, run, instant: reduce }), [playing, run, reduce])

  useDocumentMode("light", "ltr", brand, "default", "inter", "noto-sans-arabic")
  React.useEffect(() => { document.title = "Banhaten — Live wall" }, [])

  let index = 0

  return (
    <div className="min-h-screen bg-[var(--bh-bg-default)] text-[var(--bh-content-default)]" dir="ltr" lang="en">
      <DirectionProvider dir="ltr">
        <AppHeader dir="ltr" lang="en" className="sticky top-0 z-40">
          <AppHeaderStart className="min-w-0">
            <a href="#welcome" className="flex items-center gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-lg-8)] text-[var(--bh-content-default)] focus-visible:shadow-[var(--elevation-component-focus-ring)] focus-visible:outline-none">
              <img src={logo} alt="" width={28} height={28} className="size-[28px] rounded-[var(--bh-radius-md-6)]" />
              <span className="bh-text-body-md-semibold">Banhaten</span>
            </a>
          </AppHeaderStart>
          <AppHeaderEnd className="ms-auto">
            <Button asChild size="sm">
              <a href="#overview">Playground<ArrowForwardIcon aria-hidden="true" data-icon="inline-end" data-rtl-flip="true" /></a>
            </Button>
          </AppHeaderEnd>
        </AppHeader>

        <main id="wall-main" className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-[var(--bh-space-5xl-24)] px-[var(--bh-space-3xl-16)] pb-[var(--bh-space-9xl-64)] pt-[var(--bh-space-6xl-32)] md:px-[var(--bh-space-6xl-32)]">
          <header className="flex flex-wrap items-end justify-between gap-[var(--bh-space-3xl-16)]">
            <div className="grid max-w-[640px] gap-[var(--bh-space-md-8)]">
              <span className="bh-text-body-sm-medium text-[var(--bh-content-subtle)]">Exploration · Twitter version</span>
              <h1 id="wall-title" className="m-0 text-balance bh-text-heading-lg-semibold text-[var(--bh-content-default)]">
                The whole system, alive on one screen.
              </h1>
              <p className="m-0 bh-text-body-sm-regular text-pretty text-[var(--bh-content-muted)]">
                {wallTileCount} real components telling one story, a Friday five-a-side in Banha. They start as skeletons, then each one plays itself.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
              <SegmentedControl
                aria-label="Brand"
                density="compact"
                onValueChange={(value) => { const next = wallBrands.find((item) => item.value === value); if (next) setBrand(next.value) }}
                value={brand}
              >
                {wallBrands.map((item) => <SegmentedControlItem key={item.value} value={item.value}>{item.label}</SegmentedControlItem>)}
              </SegmentedControl>
              <Button onClick={() => setPlaying((value) => !value)} size="sm" variant="secondary">
                {playing ? <PauseIcon aria-hidden="true" data-icon="inline-start" /> : <PlayArrowIcon aria-hidden="true" data-icon="inline-start" />}
                {playing ? "Pause" : "Play"}
              </Button>
              <Button onClick={() => { setRun((value) => value + 1); setPlaying(true) }} size="sm" variant="secondary">
                <ReplayIcon aria-hidden="true" data-icon="inline-start" />
                Replay
              </Button>
            </div>
          </header>

          {/* A film of the components, so it is one image to assistive technology and takes no focus. */}
          <WallClock.Provider value={clock}>
            <div aria-label={`${wallTileCount} Banhaten components playing a football booking`} className="bh-wall" data-slot="wall" role="img">
              <div className="contents" {...inertProps}>
                {wallColumns.map((column, columnIndex) => (
                  <div key={columnIndex} className="bh-wall__column">
                    {column.map((tile) => (
                      <Tile key={tile.id} data-wall-tile={tile.id} label={tile.label} order={revealOrder(index++, wallTileCount)} tone={tile.tone}>
                        {tile.render()}
                      </Tile>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </WallClock.Provider>
        </main>
      </DirectionProvider>
    </div>
  )
}
