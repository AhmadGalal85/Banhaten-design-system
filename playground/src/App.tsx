import * as React from "react"
import {
  BookOpenIcon,
  BlocksIcon,
  CommandIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
  TablePropertiesIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { isBackgroundPageId } from "./app/backgrounds/registry"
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
  getNavItem,
  getFilteredNavGroups,
  NavGroupSection,
  radiusModes,
  type PlaygroundPage,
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
  const isMatrixPage = page === "component-matrix"
  const filteredNavGroups = React.useMemo(
    () => getFilteredNavGroups(navQuery),
    [navQuery]
  )

  useDocumentMode(theme, direction, brandTheme, radiusMode)

  React.useLayoutEffect(() => {
    window.scrollTo({ left: 0, top: 0 })
  }, [page])

  const tokens = useTokenValues(theme, brandTheme, radiusMode, direction)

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

  const activeNavItem = getNavItem(page)
  const isBackgroundExamplePage = isBackgroundPageId(page)
  const isIconsPage = page === "icons"
  const isWideContentPage = isBackgroundExamplePage || isMatrixPage || isIconsPage
  const showDocsToc = !isBackgroundExamplePage && !isMatrixPage

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/75">
        <div className="mx-auto flex h-14 max-w-[1536px] items-center gap-4 px-4 lg:px-6">
          <a
            className="flex min-w-0 shrink-0 items-center gap-2 text-foreground"
            href="#overview"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-md border border-border bg-background">
              <BlocksIcon className="size-4" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold tracking-normal">
                Banhaten
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 text-sm md:flex">
            <a
              className="rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              href="#overview"
            >
              Docs
            </a>
            <a
              className="rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              href="#button"
            >
              Components
            </a>
            <a
              className="rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              href="#colors"
            >
              Tokens
            </a>
            <a
              className="rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              href="#audit"
            >
              Audit
            </a>
          </nav>

          <form
            className="ms-auto hidden min-w-[14rem] max-w-md flex-1 sm:block"
            onSubmit={handleSearchSubmit}
          >
            <label className="relative block">
              <span className="sr-only">Search playground</span>
              <SearchIcon
                aria-hidden="true"
                className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                className="h-9 w-full rounded-md border border-input bg-muted/30 px-9 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:bg-background focus:ring-4 focus:ring-ring/20"
                onChange={(event) => setNavQuery(event.currentTarget.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault()
                    navigateToSearchResult(event.currentTarget.value)
                  }
                }}
                name="playground-search"
                placeholder="Search documentation..."
                type="search"
                value={navQuery}
              />
              <span className="pointer-events-none absolute end-3 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded-sm border border-border bg-card px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground md:inline-flex">
                <CommandIcon className="size-3" aria-hidden="true" />
                K
              </span>
            </label>
          </form>

          <Button
            asChild
            aria-label="Open component matrix"
            size="icon"
            title="Component matrix"
            variant={isMatrixPage ? "default" : "outline"}
          >
            <a href="#component-matrix">
              <TablePropertiesIcon aria-hidden="true" />
            </a>
          </Button>

          <div className="hidden items-center gap-1 lg:flex">
            <Button
              aria-label="Use light theme"
              title="Light theme"
              variant={theme === "light" ? "secondary" : "ghost"}
              size="icon-sm"
              onClick={() => setTheme("light")}
            >
              <SunIcon />
            </Button>
            <Button
              aria-label="Use dark theme"
              title="Dark theme"
              variant={theme === "dark" ? "secondary" : "ghost"}
              size="icon-sm"
              onClick={() => setTheme("dark")}
            >
              <MoonIcon />
            </Button>
            {brandThemes.map((item) => (
              <Button
                key={item.id}
                aria-label={`Use ${item.label} brand theme`}
                title={`${item.label} brand theme`}
                variant={brandTheme === item.id ? "secondary" : "ghost"}
                size="icon-sm"
                onClick={() => setBrandTheme(item.id)}
              >
                <span
                  aria-hidden="true"
                  className="size-3.5 rounded-full border border-border shadow-sm"
                  style={{ background: item.swatch }}
                />
              </Button>
            ))}
            <Button
              aria-label={direction === "rtl" ? "Use LTR direction" : "Use RTL direction"}
              title={direction === "rtl" ? "Use LTR direction" : "Use RTL direction"}
              variant={direction === "rtl" ? "secondary" : "ghost"}
              size="sm"
              onClick={() =>
                setDirection((current) => (current === "rtl" ? "ltr" : "rtl"))
              }
            >
              {direction.toUpperCase()}
            </Button>
            {radiusModes.map((item) => (
              <Button
                key={item.id}
                title={`${item.label} radius`}
                variant={radiusMode === item.id ? "secondary" : "ghost"}
                size="xs"
                onClick={() => setRadiusMode(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>
      </header>

      <div
        className={
          isMatrixPage
            ? "mx-auto grid w-full max-w-[1920px] gap-0"
            : "docs-grid grid w-full gap-0"
        }
        data-docs-toc={showDocsToc ? "true" : "false"}
      >
        {!isMatrixPage && (
          <aside className="border-b border-border bg-background px-4 py-4 lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto lg:border-b-0 lg:border-e lg:px-6 lg:py-5">
            <details className="group lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-md border border-border bg-muted/25 px-3 py-2 text-sm [&::-webkit-details-marker]:hidden">
                <span className="flex min-w-0 items-center gap-2">
                  <BookOpenIcon
                    className="size-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <span className="truncate font-medium">
                    {activeNavItem.label}
                  </span>
                </span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  Menu
                </span>
              </summary>
              <nav className="mt-3 grid max-h-[70vh] gap-6 overflow-y-auto rounded-md border border-border bg-background p-3 text-sm">
                {filteredNavGroups.map((group) => (
                  <NavGroupSection
                    activePage={page}
                    group={group}
                    key={group.title}
                  />
                ))}
              </nav>
            </details>

            <nav className="hidden gap-6 text-sm lg:grid">
              {filteredNavGroups.map((group) => (
                <NavGroupSection
                  activePage={page}
                  group={group}
                  key={group.title}
                />
              ))}
            </nav>
          </aside>
        )}

        <main
          className={
            isIconsPage
              ? "min-w-0 px-0 py-8 lg:py-10"
              : "min-w-0 px-4 py-8 md:px-8 lg:px-10 lg:py-10"
          }
          data-docs-content="true"
        >
          <div
            className={
              isWideContentPage
                ? "mx-auto w-full max-w-none"
                : "mx-auto w-full max-w-[900px]"
            }
          >
            <PlaygroundRoute
              brandTheme={brandTheme}
              direction={direction}
              page={page}
              radiusMode={radiusMode}
              theme={theme}
              tokens={tokens}
            />
          </div>
        </main>

        {showDocsToc && <DocsOnThisPage page={page} />}
      </div>
    </div>
  )
}

type DocsTocItem = {
  depth: 2 | 3
  id: string
  label: string
}

function DocsOnThisPage({ page }: { page: PlaygroundPage }) {
  const [items, setItems] = React.useState<DocsTocItem[]>([])

  React.useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const content = document.querySelector<HTMLElement>("[data-docs-content]")

      if (!content) {
        setItems([])
        return
      }

      const seen = new Set<string>()
      const nextItems = Array.from(
        content.querySelectorAll<HTMLElement>("section[id], h2[id], h3[id]")
      )
        .map((node) => {
          if (!node.id || node.id === page || seen.has(node.id)) {
            return null
          }

          seen.add(node.id)

          const heading = node.matches("h2,h3")
            ? node
            : node.querySelector<HTMLElement>("h2,h3")
          const label = heading?.textContent?.trim() || titleFromId(node.id)

          if (!label) {
            return null
          }

          return {
            depth: heading?.tagName === "H3" ? 3 : 2,
            id: node.id,
            label,
          } satisfies DocsTocItem
        })
        .filter((item): item is DocsTocItem => Boolean(item))
        .slice(0, 12)

      setItems(nextItems)
    })

    return () => window.cancelAnimationFrame(frame)
  }, [page])

  if (items.length === 0) {
    return null
  }

  return (
    <aside className="hidden border-s border-border px-6 py-10 xl:block">
      <div className="sticky top-24 grid gap-3 text-sm">
        <p className="font-medium">On This Page</p>
        <nav className="grid gap-2">
          {items.map((item) => (
            <a
              key={item.id}
              className={
                item.depth === 3
                  ? "ms-3 block truncate text-xs text-muted-foreground transition-colors hover:text-foreground"
                  : "block truncate text-xs text-muted-foreground transition-colors hover:text-foreground"
              }
              href={`#${item.id}`}
              title={item.label}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  )
}

function titleFromId(id: string) {
  return id
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}
