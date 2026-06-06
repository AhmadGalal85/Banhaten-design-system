import * as React from "react"
import {
  BlocksIcon,
  CommandIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  getInitialBrandTheme,
  getInitialDirection,
  getInitialRadiusMode,
  getInitialTheme,
  useDocumentMode,
  usePlaygroundPage,
  useTokenValues,
} from "./app/app-mode"
import {
  brandThemes,
  getFilteredNavGroups,
  NavGroupSection,
  radiusModes,
} from "./app/navigation"
import { PlaygroundRoute } from "./app/page-router"
import type { BrandTheme, Direction, RadiusMode, Theme } from "./app/types"

export function App() {
  const [theme, setTheme] = React.useState<Theme>(() => getInitialTheme())
  const [brandTheme, setBrandTheme] = React.useState<BrandTheme>(() =>
    getInitialBrandTheme()
  )
  const [radiusMode, setRadiusMode] = React.useState<RadiusMode>(() =>
    getInitialRadiusMode()
  )
  const [direction, setDirection] = React.useState<Direction>(() =>
    getInitialDirection()
  )
  const [navQuery, setNavQuery] = React.useState("")
  const page = usePlaygroundPage()
  const filteredNavGroups = React.useMemo(
    () => getFilteredNavGroups(navQuery),
    [navQuery]
  )

  useDocumentMode(theme, direction, brandTheme, radiusMode)

  const tokens = useTokenValues(theme, brandTheme, radiusMode)

  const navigateToSearchResult = (query: string) => {
    const firstResult = getFilteredNavGroups(query).flatMap(
      (group) => group.pages
    )[0]

    if (firstResult) {
      window.location.hash = firstResult.href
      setNavQuery("")
    }
  }
  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const submittedQuery = String(formData.get("playground-search") || navQuery)

    navigateToSearchResult(submittedQuery)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1600px] items-center gap-5 px-5 py-3 lg:px-8">
          <a
            className="flex min-w-0 items-center gap-3 text-foreground"
            href="#overview"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground shadow-[var(--shadow-button-soft)]">
              <BlocksIcon className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <h1 className="block truncate text-base font-semibold tracking-normal">
                Banhaten design system
              </h1>
              <span className="block truncate text-xs text-muted-foreground">
                Design-system inspector
              </span>
            </span>
          </a>

          <form
            className="ms-auto hidden min-w-[18rem] max-w-xl flex-1 sm:block"
            onSubmit={handleSearchSubmit}
          >
            <label className="relative block">
              <span className="sr-only">Search playground</span>
              <SearchIcon
                aria-hidden="true"
                className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                className="h-10 w-full rounded-md border border-input bg-background px-10 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-4 focus:ring-ring/20"
                onChange={(event) => setNavQuery(event.currentTarget.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault()
                    navigateToSearchResult(event.currentTarget.value)
                  }
                }}
                name="playground-search"
                placeholder="Search components, tokens, pages..."
                type="search"
                value={navQuery}
              />
              <span className="pointer-events-none absolute end-3 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded-sm border border-border bg-card px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground md:inline-flex">
                <CommandIcon className="size-3" aria-hidden="true" />
                K
              </span>
            </label>
          </form>

          <div className="hidden">
            <Button
              variant={theme === "light" ? "default" : "outline"}
              size="sm"
              onClick={() => setTheme("light")}
            >
              <SunIcon data-icon="inline-start" />
              Light
            </Button>
            <Button
              variant={theme === "dark" ? "default" : "outline"}
              size="sm"
              onClick={() => setTheme("dark")}
            >
              <MoonIcon data-icon="inline-start" />
              Dark
            </Button>
            <Button
              variant={direction === "ltr" ? "default" : "outline"}
              size="sm"
              onClick={() => setDirection("ltr")}
            >
              EN
            </Button>
            <Button
              variant={direction === "rtl" ? "default" : "outline"}
              size="sm"
              onClick={() => setDirection("rtl")}
            >
              AR
            </Button>
            {brandThemes.map((item) => (
              <Button
                key={item.id}
                variant={brandTheme === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setBrandTheme(item.id)}
              >
                {item.label}
              </Button>
            ))}
            {radiusModes.map((item) => (
              <Button
                key={item.id}
                variant={radiusMode === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setRadiusMode(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>
      </header>

      <div className="playground-grid mx-auto grid max-w-[1600px] gap-0">
        <aside className="border-b border-border bg-muted/20 px-5 py-5 lg:sticky lg:top-[65px] lg:h-[calc(100vh-65px)] lg:overflow-y-auto lg:border-b-0 lg:border-e lg:px-6">
          <nav className="grid gap-5 text-sm">
            {filteredNavGroups.map((group) => (
              <NavGroupSection
                activePage={page}
                group={group}
                key={group.title}
              />
            ))}
          </nav>

          <div className="mt-6 hidden rounded-md border border-border bg-card p-4 text-xs lg:block">
            <div className="flex items-center justify-between gap-3">
              <p className="font-medium">Token source</p>
              <span className="inline-flex items-center gap-1 rounded-sm bg-success/10 px-2 py-0.5 font-medium text-success">
                Healthy
              </span>
            </div>
            <dl className="mt-3 grid gap-2 text-muted-foreground">
              <div className="flex items-center justify-between gap-3">
                <dt>Sources</dt>
                <dd className="font-medium text-foreground">4 / 4</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt>Brand</dt>
                <dd className="font-medium text-foreground">
                  {brandThemes.find((item) => item.id === brandTheme)?.label}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt>Radius</dt>
                <dd className="font-medium text-foreground">
                  {radiusModes.find((item) => item.id === radiusMode)?.label}
                </dd>
              </div>
            </dl>
          </div>
        </aside>

        <main className="min-w-0 px-5 py-6 lg:px-8 lg:py-8">
          <PlaygroundRoute
            brandTheme={brandTheme}
            direction={direction}
            page={page}
            radiusMode={radiusMode}
            theme={theme}
            tokens={tokens}
          />
        </main>
      </div>
    </div>
  )
}
