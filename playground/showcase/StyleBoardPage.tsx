import * as React from "react"
import { ArrowBack, Check, ContentCopy, Tune as TuneIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { useDocumentMode } from "@/app/app-mode"
import { useAppearanceSettings } from "@/app/appearance"
import { useCopy } from "@/app/foundation-kit"
import { Button } from "@/components/ui/button"
import { Slideout, SlideoutBody, SlideoutContent, SlideoutHeader, SlideoutTitle, SlideoutTrigger } from "@/components/ui/slideout"
import { DirectionProvider } from "@/hooks/use-direction"
import { LanguageProvider } from "@/landing/widget"
import { CardsSection } from "./board-cards"
import { ComponentsSection } from "./board-components"
import { BoardControls, ResetButton, type BoardControlsProps } from "./board-controls"
import { BoardCard, ColorSection, ShapeSection, SpacingSection, TypographySection } from "./board-foundations"
import { PatternsSection } from "./board-patterns"
import { readTune, themeCode, useBoardTheme, writeTune, type Tune } from "./board-theme"

const logo = new URL("../../Logo/Banhaten logo.png", import.meta.url).href

const sections = [
  ["color", "Color"], ["typography", "Typography"], ["spacing", "Spacing"], ["shape", "Corners and elevation"],
  ["components", "Components"], ["patterns", "Patterns"], ["cards", "Cards"],
] as const

/** The section at the top of the window, for the navigation. */
function useCurrentSection() {
  const [current, setCurrent] = React.useState("")
  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return
    const inView = new Set<string>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const id = (entry.target as HTMLElement).dataset.boardSection!
        if (entry.isIntersecting) inView.add(id)
        else inView.delete(id)
      }
      setCurrent(sections.find(([id]) => inView.has(id))?.[0] ?? "")
    }, { rootMargin: "-96px 0px -70% 0px" })
    document.querySelectorAll("[data-board-section]").forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return current
}

export default function StyleBoardPage({ hash }: { hash: string }) {
  const { settings, update } = useAppearanceSettings()
  const [tune, setTune] = React.useState(() => readTune(window.location.search))
  useDocumentMode(settings.theme, "ltr", settings.brandTheme, settings.radiusMode, settings.englishFont, settings.arabicFont)
  const theme = useBoardTheme(settings, tune)
  // The page restyles at once; the printed values may follow a moment later.
  const shown = React.useDeferredValue(theme)
  const { copied, copy } = useCopy()
  const current = useCurrentSection()
  const arabic = settings.direction === "rtl"
  const code = themeCode(settings, tune, theme.shadows)

  // Written after a pause: browsers limit how often a page may change its address.
  React.useEffect(() => {
    const timer = window.setTimeout(() => writeTune(tune), 200)
    return () => window.clearTimeout(timer)
  }, [tune])

  React.useLayoutEffect(() => { document.title = "Style board — Banhaten" }, [])
  React.useLayoutEffect(() => {
    const section = document.getElementById(`board-${hash.split("/")[1]}`)
    if (section) section.scrollIntoView({ behavior: "instant" })
    else window.scrollTo({ top: 0, behavior: "instant" })
  }, [hash])

  const controls: BoardControlsProps = {
    settings, tune, onSettings: update,
    onTune: (patch: Partial<Tune>) => setTune((value) => ({ ...value, ...patch })),
  }

  return (
    <div className="min-h-screen bg-[var(--bh-bg-muted)] text-[var(--bh-content-default)]" lang="en" dir="ltr">
      <header className="sticky top-0 z-40 border-b border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)]">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-3 px-4 max-sm:gap-1 lg:px-6">
          <Button asChild variant="ghost" size="icon-sm"><a href="#showcase" aria-label="Back to Showcase"><ArrowBack aria-hidden /></a></Button>
          <img src={logo} alt="" width={28} height={28} className="rounded-[var(--bh-radius-md-6)] max-sm:hidden" />
          <span className="bh-text-body-sm-semibold whitespace-nowrap">Style board</span>
          <nav aria-label="Sections" className="ms-4 flex min-w-0 flex-1 gap-1 overflow-x-auto max-xl:hidden">
            {sections.map(([id, label]) => (
              <a
                key={id} href={`#style-board/${id}`} aria-current={current === id ? "location" : undefined}
                className="bh-text-body-sm-medium rounded-[var(--bh-radius-md-6)] px-2.5 py-1.5 whitespace-nowrap text-[var(--bh-content-subtle)] outline-none hover:bg-[var(--bh-interactive-ghost-hover)] focus-visible:shadow-[var(--elevation-component-focus-ring-inset)] aria-[current]:bg-[var(--bh-interactive-ghost-hover)] aria-[current]:text-[var(--bh-content-default)]"
                onClick={(event) => {
                  // The same link again changes no hash, so scroll here too.
                  if (window.location.hash !== event.currentTarget.hash) return
                  document.getElementById(`board-${id}`)?.scrollIntoView()
                }}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="ms-auto flex items-center gap-2">
            <Slideout>
              <SlideoutTrigger asChild>
                <Button className="lg:hidden" variant="outline" size="sm"><TuneIcon aria-hidden data-icon="inline-start" />Customize</Button>
              </SlideoutTrigger>
              <SlideoutContent size="sm" aria-describedby={undefined}>
                <SlideoutHeader><SlideoutTitle>Customize</SlideoutTitle></SlideoutHeader>
                <SlideoutBody className="p-0"><BoardControls {...controls} /><div className="px-5 pb-5"><ResetButton {...controls} /></div></SlideoutBody>
              </SlideoutContent>
            </Slideout>
            <Button size="sm" onClick={() => copy(code)}>
              {copied === code ? <Check aria-hidden data-icon="inline-start" /> : <ContentCopy aria-hidden data-icon="inline-start" />}
              {copied === code ? "Copied" : "Copy theme"}
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] items-start gap-8 px-4 lg:grid-cols-[288px_minmax(0,1fr)] lg:px-6">
        <aside aria-label="Customize" className="sticky top-[72px] my-4 max-lg:hidden">
          <BoardCard className="max-h-[calc(100vh-88px)]">
            <div className="flex items-center justify-between border-b border-[var(--bh-border-subtle)] py-3 ps-5 pe-3">
              <h2 className="bh-text-body-md-semibold">Customize</h2>
              <ResetButton {...controls} />
            </div>
            <div className="docs-sidebar-scroll min-h-0 overflow-y-auto"><BoardControls {...controls} /></div>
          </BoardCard>
        </aside>

        <main className="grid min-w-0 grid-cols-1 gap-[var(--bh-space-9xl-64)] py-12">
          <div className="grid max-w-2xl gap-[var(--bh-space-xl-12)]">
            <h1 className="bh-text-heading-2xl-medium text-balance">See all of Banhaten in one look</h1>
            <p className="bh-text-body-lg-regular text-[var(--bh-content-subtle)]">
              Change a color, a font or a corner and the whole page follows, from the tokens to the cards at the end.
              When you like it, copy the theme into your project.
            </p>
          </div>
          <ColorSection theme={shown} dark={settings.theme === "dark"} />
          <TypographySection theme={shown} arabic={arabic} />
          <SpacingSection theme={shown} />
          <ShapeSection theme={shown} />
          <DirectionProvider dir={settings.direction}>
            <LanguageProvider arabic={arabic}>
              <div lang={arabic ? "ar" : "en"} className="contents">
                <ComponentsSection />
                <PatternsSection />
                <CardsSection />
              </div>
            </LanguageProvider>
          </DirectionProvider>
        </main>
      </div>
    </div>
  )
}
