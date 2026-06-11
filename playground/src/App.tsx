import * as React from "react"
import {
  BookOpenIcon,
  BlocksIcon,
  CheckIcon,
  ChevronDownIcon,
  CircleDotIcon,
  CommandIcon,
  LanguagesIcon,
  MoonIcon,
  PaletteIcon,
  SearchIcon,
  Settings2Icon,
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
  const isThemeTestPage = page === "theme-test"
  const isFullCanvasPage = isMatrixPage || isThemeTestPage
  const filteredNavGroups = React.useMemo(
    () => getFilteredNavGroups(navQuery),
    [navQuery]
  )

  useDocumentMode(theme, direction, brandTheme, radiusMode)

  React.useLayoutEffect(() => {
    window.scrollTo({ left: 0, top: 0 })
  }, [page])

  const tokens = useTokenValues(theme, brandTheme, radiusMode, direction)
  const activeBrandTheme =
    brandThemes.find((item) => item.id === brandTheme) || brandThemes[0]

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
  const isWideContentPage =
    isBackgroundExamplePage || isFullCanvasPage || isIconsPage
  const showDocsToc = !isBackgroundExamplePage && !isFullCanvasPage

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

          <DisplaySettingsMenu
            activeBrandTheme={activeBrandTheme}
            brandTheme={brandTheme}
            direction={direction}
            radiusMode={radiusMode}
            theme={theme}
            onBrandThemeChange={setBrandTheme}
            onDirectionChange={setDirection}
            onRadiusModeChange={setRadiusMode}
            onThemeChange={setTheme}
          />
        </div>
      </header>

      <div
        className={
          isFullCanvasPage
            ? "mx-auto grid w-full max-w-none gap-0"
            : "docs-grid grid w-full gap-0"
        }
        data-docs-toc={showDocsToc ? "true" : "false"}
      >
        {!isFullCanvasPage && (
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
            isThemeTestPage
              ? "min-w-0 p-0"
              : isIconsPage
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

function DisplaySettingsMenu({
  activeBrandTheme,
  brandTheme,
  direction,
  onBrandThemeChange,
  onDirectionChange,
  onRadiusModeChange,
  onThemeChange,
  radiusMode,
  theme,
}: {
  activeBrandTheme: { id: BrandTheme; label: string; swatch: string }
  brandTheme: BrandTheme
  direction: Direction
  onBrandThemeChange: (theme: BrandTheme) => void
  onDirectionChange: (direction: Direction) => void
  onRadiusModeChange: (radiusMode: RadiusMode) => void
  onThemeChange: (theme: Theme) => void
  radiusMode: RadiusMode
  theme: Theme
}) {
  const [open, setOpen] = React.useState(false)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const panelId = React.useId()

  React.useEffect(() => {
    if (!open) return

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative shrink-0">
      <Button
        aria-controls={open ? panelId : undefined}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Display settings"
        className="shrink-0 justify-between px-2"
        size="sm"
        title="Display settings"
        variant="outline"
        onClick={() => setOpen((value) => !value)}
      >
        <Settings2Icon aria-hidden="true" className="size-4" />
        <span className="hidden min-w-0 px-1 sm:inline">Display</span>
        <span
          aria-hidden="true"
          className="size-3 shrink-0 rounded-full border border-border"
          style={{ background: activeBrandTheme.swatch }}
        />
        <ChevronDownIcon
          aria-hidden="true"
          className={
            open
              ? "size-4 rotate-180 transition-transform"
              : "size-4 transition-transform"
          }
        />
      </Button>

      {open ? (
        <div
          aria-label="Display settings"
          className="fixed inset-x-4 top-14 z-50 max-h-[calc(100vh-var(--bh-space-8xl-64))] w-auto max-w-none overflow-y-auto rounded-[var(--bh-menu-radius)] bg-[var(--bh-menu-bg)] shadow-[var(--shadow-menu)] sm:absolute sm:inset-x-auto sm:end-0 sm:top-[calc(100%+var(--bh-space-xs-4))] sm:max-h-[min(80vh,42rem)] sm:w-[calc(100vw-var(--bh-space-6xl-32))] sm:max-w-[25rem]"
          data-display-panel="true"
          id={panelId}
          role="dialog"
        >
          <div className="grid w-full gap-4 p-4">
            <div className="flex min-w-0 items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold text-[var(--bh-content-default)]">
                  Display
                </h2>
                <p className="mt-0.5 truncate text-xs text-[var(--bh-content-subtle)]">
                  {activeBrandTheme.label} / {theme === "light" ? "Light" : "Dark"} /{" "}
                  {direction.toUpperCase()} /{" "}
                  {radiusModes.find((item) => item.id === radiusMode)?.label}
                </p>
              </div>
            </div>

            <DisplayMenuSection icon={PaletteIcon} title="Mode">
              <div className="grid grid-cols-2 gap-2" role="group" aria-label="Mode">
                <Button
                  className="justify-start"
                  data-display-option="mode-light"
                  size="sm"
                  type="button"
                  variant={theme === "light" ? "default" : "outline"}
                  onClick={() => onThemeChange("light")}
                >
                  <SunIcon aria-hidden="true" data-icon="inline-start" />
                  Light
                </Button>
                <Button
                  className="justify-start"
                  data-display-option="mode-dark"
                  size="sm"
                  type="button"
                  variant={theme === "dark" ? "default" : "outline"}
                  onClick={() => onThemeChange("dark")}
                >
                  <MoonIcon aria-hidden="true" data-icon="inline-start" />
                  Dark
                </Button>
              </div>
            </DisplayMenuSection>

            <DisplayMenuSection icon={PaletteIcon} title="Theme">
              <div
                className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                role="group"
                aria-label="Brand theme"
              >
                {brandThemes.map((item) => (
                  <ThemeTile
                    key={item.id}
                    selected={brandTheme === item.id}
                    theme={item}
                    onSelect={() => onBrandThemeChange(item.id)}
                  />
                ))}
              </div>
            </DisplayMenuSection>

            <DisplayMenuSection icon={LanguagesIcon} title="Direction">
              <div
                className="grid grid-cols-2 gap-2"
                role="group"
                aria-label="Direction"
              >
                {(["ltr", "rtl"] as const).map((item) => (
                  <Button
                    className="justify-start"
                    data-display-option={`direction-${item}`}
                    key={item}
                    size="sm"
                    type="button"
                    variant={direction === item ? "default" : "outline"}
                    onClick={() => onDirectionChange(item)}
                  >
                    <LanguagesIcon aria-hidden="true" data-icon="inline-start" />
                    {item.toUpperCase()}
                  </Button>
                ))}
              </div>
            </DisplayMenuSection>

            <DisplayMenuSection icon={CircleDotIcon} title="Radius">
              <div className="grid grid-cols-3 gap-2" role="group" aria-label="Radius">
                {radiusModes.map((item) => (
                  <Button
                    className="justify-start"
                    data-display-option={`radius-${item.id}`}
                    key={item.id}
                    size="sm"
                    type="button"
                    variant={radiusMode === item.id ? "default" : "outline"}
                    onClick={() => onRadiusModeChange(item.id)}
                  >
                    <CircleDotIcon aria-hidden="true" data-icon="inline-start" />
                    {item.label}
                  </Button>
                ))}
              </div>
            </DisplayMenuSection>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function DisplayMenuSection({
  children,
  icon: Icon,
  title,
}: {
  children: React.ReactNode
  icon: React.ElementType
  title: string
}) {
  return (
    <section className="grid gap-2">
      <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-normal text-[var(--bh-content-muted)]">
        <Icon className="size-3.5" aria-hidden="true" />
        {title}
      </h3>
      {children}
    </section>
  )
}

function ThemeTile({
  onSelect,
  selected,
  theme,
}: {
  onSelect: () => void
  selected: boolean
  theme: { id: BrandTheme; label: string; swatch: string }
}) {
  return (
    <button
      aria-label={`Use ${theme.label} brand theme`}
      aria-pressed={selected}
      data-display-option={`theme-${theme.id}`}
      className={
        selected
          ? "relative grid min-h-14 min-w-0 place-items-center gap-1 rounded-[var(--bh-control-default)] border border-[var(--bh-border-brand-strong)] bg-[var(--bh-bg-brand-subtle)] px-2 py-2 text-center text-xs font-medium text-[var(--bh-content-brand-default)] outline-none transition-[background-color,border-color,box-shadow] focus-visible:shadow-[var(--shadow-button-focus)]"
          : "relative grid min-h-14 min-w-0 place-items-center gap-1 rounded-[var(--bh-control-default)] border border-[var(--bh-border-default)] bg-[var(--bh-interactive-outlined-default)] px-2 py-2 text-center text-xs font-medium text-[var(--bh-content-default)] outline-none transition-[background-color,border-color,box-shadow] hover:bg-[var(--bh-interactive-outlined-hover)] focus-visible:border-[var(--bh-border-brand-strong)] focus-visible:shadow-[var(--shadow-button-focus)]"
      }
      type="button"
      onClick={onSelect}
    >
      <span
        aria-hidden="true"
        className="size-5 rounded-full border border-[var(--bh-border-subtle)] shadow-sm"
        style={{ background: theme.swatch }}
      />
      <span className="w-full truncate">{theme.label}</span>
      {selected ? (
        <span className="absolute end-1.5 top-1.5 flex size-4 items-center justify-center rounded-[var(--bh-radius-full)] bg-[var(--bh-interactive-brand-default)] text-[var(--bh-content-on-color)]">
          <CheckIcon aria-hidden="true" className="size-3" />
        </span>
      ) : null}
    </button>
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
