import * as React from "react"
import { ArrowForward as ArrowForwardIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { AppHeader, AppHeaderEnd, AppHeaderStart } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { DirectionProvider } from "@/hooks/use-direction"
import { useDocumentMode } from "../app/app-mode"
import { BrandsChapter } from "./BrandsChapter"
import { BuildChapter } from "./BuildChapter"
import { ControlsChapter } from "./ControlsChapter"
import { DetailsChapter } from "./DetailsChapter"
import { ElevationChapter } from "./ElevationChapter"
import { MirrorChapter } from "./MirrorChapter"
import { PartsChapter } from "./PartsChapter"
import { XrayChapter } from "./XrayChapter"
import "./craft.css"

const logo = new URL("../../../Logo/Banhaten logo.png", import.meta.url).href

/** The chapters in reading order. Each one is a single claim with a live proof. */
export const craftChapters = [
  { id: "elevation", label: "Shadows", Chapter: ElevationChapter },
  { id: "xray", label: "Spacing", Chapter: XrayChapter },
  { id: "controls", label: "Control sizes", Chapter: ControlsChapter },
  { id: "brands", label: "Brands and modes", Chapter: BrandsChapter },
  { id: "mirror", label: "Arabic", Chapter: MirrorChapter },
  { id: "details", label: "Details", Chapter: DetailsChapter },
  { id: "parts", label: "Real screens", Chapter: PartsChapter },
  { id: "build", label: "Built in steps", Chapter: BuildChapter },
] as const

/** The page routes by hash, so chapter links scroll instead of changing the hash. */
function goToChapter(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  document.getElementById(`craft-${id}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
}

export default function CraftPage() {
  // The page itself stays one calm look; each chapter themes its own stage.
  useDocumentMode("light", "ltr", "gray", "default", "inter", "noto-sans-arabic")
  React.useEffect(() => { document.title = "Banhaten — Craft" }, [])
  React.useEffect(() => { window.scrollTo({ top: 0 }) }, [])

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

        <main id="craft-main" tabIndex={-1} className="mx-auto grid w-full max-w-[1280px] gap-[var(--bh-space-11xl-96)] px-[var(--bh-space-3xl-16)] pb-[var(--bh-space-11xl-96)] focus:outline-none md:px-[var(--bh-space-6xl-32)]">
          <section aria-labelledby="craft-title" className="grid max-w-[760px] gap-[var(--bh-space-5xl-24)] pt-[var(--bh-space-8xl-48)] md:pt-[var(--bh-space-9xl-64)]">
            <div className="grid gap-[var(--bh-space-xl-12)]">
              <span className="bh-text-body-sm-medium text-[var(--bh-content-subtle)]">Craft</span>
              {/* A display lockup, a step above the type scale's top heading, like the home page wordmark. */}
              <h1 id="craft-title" className="text-balance font-[var(--bh-font-weight-semibold)] text-[length:clamp(32px,5vw,52px)] leading-[1.05] tracking-[-0.03em] text-[var(--bh-content-default)]">
                Seven things Banhaten gets right, and how to check each one.
              </h1>
              <p className="bh-text-body-lg-regular text-pretty text-[var(--bh-content-muted)]">
                Every stage on this page is the real library, not a picture of it. Change one thing and watch the rest hold. Each chapter has a Play button that runs its loop. The last chapter rebuilds three parts step by step.
              </p>
            </div>
            <nav aria-label="Chapters">
              <ol className="flex flex-wrap gap-[var(--bh-space-md-8)]">
                {craftChapters.map((chapter, index) => (
                  <li key={chapter.id}>
                    <Button variant="secondary" size="sm" onClick={() => goToChapter(chapter.id)}>
                      <span aria-hidden="true" className="tabular-nums text-[var(--bh-content-subtle)]">{String(index + 1).padStart(2, "0")}</span>
                      {chapter.label}
                    </Button>
                  </li>
                ))}
              </ol>
            </nav>
          </section>

          {craftChapters.map(({ id, Chapter }) => <Chapter key={id} />)}
        </main>

        <footer className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-[var(--bh-space-xl-12)] px-[var(--bh-space-3xl-16)] pb-[var(--bh-space-8xl-48)] bh-text-body-sm-regular text-[var(--bh-content-muted)] md:px-[var(--bh-space-6xl-32)]">
          <span>Banhaten · made in Banha, for Arabic and English</span>
          <Button asChild variant="link" size="sm">
            <a href="#welcome">Back to the home page</a>
          </Button>
        </footer>
      </DirectionProvider>
    </div>
  )
}
