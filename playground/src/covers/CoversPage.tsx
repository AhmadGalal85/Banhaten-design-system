import * as React from "react"
import { ArrowForward as ArrowForwardIcon, OpenInNew as OpenInNewIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { AppHeader, AppHeaderEnd, AppHeaderStart } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { DirectionProvider } from "@/hooks/use-direction"
import { useDocumentMode } from "../app/app-mode"
import { ScaledFrame, WhenVisible } from "../app/examples/example-frame"
import type { BrandTheme } from "../app/types"
import { lookBrands } from "../landing/home-look"
import { earlierCovers, productCovers } from "./catalog"
import { COVER_HEIGHT, COVER_WIDTH, type CoverProps, Mark } from "./parts"

/** The brand a cover link opens in; blue is the logo's own colour. */
export const DEFAULT_COVER_BRAND: BrandTheme = "blue"

export function coverViewHref(id: string, brand: BrandTheme) {
  return `#cover-view/${id}/${brand}`
}

type CoverEntry = { id: string; letter: string; name: string; idea: string; Cover: React.ComponentType<CoverProps> }

function CoverCard({ cover, brand }: { cover: CoverEntry; brand: BrandTheme }) {
  const { id, letter, name, idea, Cover } = cover
  return (
    <section id={`cover-${id}`} aria-labelledby={`cover-${id}-title`} className="flex min-w-0 flex-col gap-[var(--bh-space-3xl-16)]">
      <div className="overflow-hidden rounded-[var(--bh-radius-4xl-20)] outline outline-[length:var(--bh-border-width-default)] outline-[color:var(--bh-border-subtle)]">
        <WhenVisible minHeight={320}>
          <ScaledFrame width={COVER_WIDTH}>
            <Cover brand={brand} />
          </ScaledFrame>
        </WhenVisible>
      </div>
      <div className="flex items-start justify-between gap-[var(--bh-space-3xl-16)]">
        <div className="flex min-w-0 flex-col gap-[var(--bh-space-xs-4)]">
          <h3 id={`cover-${id}-title`} className="bh-text-heading-sm-semibold">{letter} · {name}</h3>
          <p className="bh-text-body-sm-regular text-[var(--bh-content-muted)]">{idea}</p>
        </div>
        <Button asChild size="sm" variant="secondary" className="shrink-0">
          <a href={coverViewHref(id, brand)} target="_blank" rel="noreferrer">
            Open {COVER_WIDTH} × {COVER_HEIGHT}<OpenInNewIcon aria-hidden="true" data-icon="inline-end" />
          </a>
        </Button>
      </div>
    </section>
  )
}

const coverGrid = "grid gap-x-[var(--bh-space-6xl-32)] gap-y-[var(--bh-space-8xl-48)] xl:grid-cols-2"

/**
 * #covers: cover options for showing Banhaten to people (site, social cards,
 * Figma file cover, slides). Every cover is drawn from live components at
 * 1920 × 1080 and previewed scaled; "Open 1920 × 1080" shows one alone for export.
 */
export default function CoversPage() {
  useDocumentMode("light", "ltr", "gray", "default", "inter", "noto-sans-arabic")
  React.useEffect(() => { document.title = "Banhaten — Covers" }, [])
  React.useEffect(() => { window.scrollTo({ top: 0 }) }, [])
  const [brand, setBrand] = React.useState<BrandTheme>(DEFAULT_COVER_BRAND)

  return (
    <div className="min-h-screen bg-[var(--bh-bg-default)] text-[var(--bh-content-default)]" dir="ltr" lang="en">
      <DirectionProvider dir="ltr">
        <AppHeader dir="ltr" lang="en" className="sticky top-0 z-40">
          <AppHeaderStart className="min-w-0">
            <a href="#welcome" className="flex items-center gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-lg-8)] text-[var(--bh-content-default)] focus-visible:shadow-[var(--elevation-component-focus-ring)] focus-visible:outline-none">
              <span data-theme="blue"><Mark size={28} /></span>
              <span className="bh-text-body-md-semibold">Banhaten</span>
            </a>
          </AppHeaderStart>
          <AppHeaderEnd className="ms-auto">
            <Button asChild size="sm">
              <a href="#overview">Playground<ArrowForwardIcon aria-hidden="true" data-icon="inline-end" data-rtl-flip="true" /></a>
            </Button>
          </AppHeaderEnd>
        </AppHeader>

        <main className="mx-auto flex max-w-[1600px] flex-col gap-[var(--bh-space-8xl-48)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-8xl-48)] md:px-[var(--bh-space-6xl-32)]">
          <header className="flex flex-col gap-[var(--bh-space-5xl-24)]">
            <div className="flex flex-col gap-[var(--bh-space-md-8)]">
              <h1 className="bh-text-heading-2xl-bold">Covers</h1>
              <p className="bh-text-body-md-regular max-w-[640px] text-[var(--bh-content-muted)]">
                Each cover is drawn at {COVER_WIDTH} × {COVER_HEIGHT} from live components and real Examples screens. Pick a brand, then open one at full size to export it.
              </p>
            </div>
            <div className="max-w-full overflow-x-auto">
              <SegmentedControl aria-label="Brand theme" density="compact" value={brand} onValueChange={(value) => { if (typeof value === "string" && value) setBrand(value as BrandTheme) }}>
                {lookBrands.map((item) => (
                  <SegmentedControlItem key={item.id} value={item.id}>
                    <span aria-hidden="true" className="size-[var(--bh-space-xl-12)] shrink-0 rounded-[var(--bh-radius-full)]" style={{ backgroundColor: item.swatch }} />
                    {item.label}
                  </SegmentedControlItem>
                ))}
              </SegmentedControl>
            </div>
          </header>

          <section aria-labelledby="covers-product" className="flex flex-col gap-[var(--bh-space-5xl-24)]">
            <h2 id="covers-product" className="bh-text-heading-md-semibold">Product</h2>
            <div className={coverGrid}>
              {productCovers.map((cover) => <CoverCard key={cover.id} cover={cover} brand={brand} />)}
            </div>
          </section>

          <Accordion type="single" collapsible>
            <AccordionItem value="earlier">
              <AccordionTrigger>Earlier options ({earlierCovers.length})</AccordionTrigger>
              <AccordionContent>
                <div className={coverGrid}>
                  {earlierCovers.map((cover) => <CoverCard key={cover.id} cover={cover} brand={brand} />)}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </main>
      </DirectionProvider>
    </div>
  )
}
