import * as React from "react"
import { inertProps } from "@/lib/inert-props"

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { cn } from "@/lib/utils"
import type { Theme } from "../app/types"
import { lookBrands } from "../landing/home-look"
import { CourseCard, InvoiceCard, TicketCard } from "../landing/ShowcaseCards"
import { Chapter, Control, Readout, Scene, useAutoplay } from "./kit"

/** The same three cards, laid out the same way, for each half of the split. */
function Screen({ brand, mode, live, sceneRef }: { brand: (typeof lookBrands)[number]["id"]; mode: Theme; live: boolean; sceneRef?: React.Ref<HTMLDivElement> }) {
  return (
    <Scene
      ref={sceneRef}
      brand={brand}
      mode={mode}
      data-slot="craft-brands-screen"
      // Only one copy is reachable; the other is the same screen in the other mode.
      aria-hidden={live ? undefined : true}
      {...(live ? {} : inertProps)}
      className={cn(
        "absolute top-0 w-[100cqw] bg-[var(--bh-bg-muted)] p-[var(--bh-space-3xl-16)] md:p-[var(--bh-space-6xl-32)]",
        mode === "light" ? "left-0" : "right-0 min-h-full"
      )}
    >
      <div className="grid items-start gap-[var(--bh-space-5xl-24)] md:grid-cols-3">
        <CourseCard />
        <div className="max-md:hidden"><TicketCard /></div>
        <div className="max-md:hidden"><InvoiceCard /></div>
      </div>
    </Scene>
  )
}

export function BrandsChapter() {
  const [brand, setBrand] = React.useState(0)
  const autoplay = useAutoplay(() => setBrand((index) => (index + 1) % lookBrands.length))
  const theme = lookBrands[brand]
  const light = React.useRef<HTMLDivElement>(null)
  const [height, setHeight] = React.useState<number>()

  // Both halves are positioned copies, so the stage takes its height from the light one.
  React.useLayoutEffect(() => {
    const screen = light.current
    if (!screen) return
    const measure = () => setHeight(screen.offsetHeight || undefined)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(screen)
    return () => observer.disconnect()
  }, [])

  return (
    <Chapter
      id="brands"
      number="04"
      title="One screen, ten brands, two modes"
      claim="The cards below never change. Only the theme does. Pick a brand, then drag the handle to wipe between light and dark."
      autoplay={autoplay}
      controls={
        <Control label="Brand">
          <SegmentedControl aria-label="Brand theme" density="compact" value={theme.id} onValueChange={(value) => { const next = lookBrands.findIndex((item) => item.id === value); if (next >= 0) setBrand(next) }}>
            {lookBrands.map((item) => (
              <SegmentedControlItem key={item.id} value={item.id}>
                <span aria-hidden="true" className="size-[var(--bh-space-xl-12)] shrink-0 rounded-[var(--bh-radius-full)]" style={{ backgroundColor: item.swatch }} />
                {item.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </Control>
      }
    >
      <div data-slot="craft-brands-stage" data-theme={theme.id} data-cycling={autoplay.playing ? "" : undefined} className="bh-craft-split overflow-hidden rounded-[var(--bh-radius-6xl-28)]">
        <ResizablePanelGroup direction="horizontal" className="min-h-[var(--bh-space-19xl-384)]" style={{ height }} dir="ltr">
          <ResizablePanel defaultSize="50%" minSize="8%" contentTabIndex={-1} className="relative overflow-hidden">
            <Screen brand={theme.id} mode="light" live sceneRef={light} />
          </ResizablePanel>
          <ResizableHandle withHandle aria-label="Light and dark split" />
          <ResizablePanel defaultSize="50%" minSize="8%" contentTabIndex={-1} className="relative overflow-hidden">
            <Screen brand={theme.id} mode="dark" live={false} />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
      <Readout>
        <span aria-hidden="true" className="size-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-full)]" style={{ backgroundColor: theme.swatch }} />
        <span>{theme.label} · theme {brand + 1} of {lookBrands.length} · light on the left, dark on the right</span>
      </Readout>
    </Chapter>
  )
}
