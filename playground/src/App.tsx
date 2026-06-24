import * as React from "react"
import {
  BookOpenIcon,
  CheckIcon,
  ChevronDownIcon,
  CircleDotIcon,
  LanguagesIcon,
  MoonIcon,
  SunIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Select, SelectMenuItem } from "@/components/ui/select"
import {
  getInitialBrandTheme,
  getInitialArabicFont,
  getInitialDirection,
  getInitialEnglishFont,
  getInitialRadiusMode,
  getInitialTheme,
  useDocumentMode,
  usePlaygroundPage,
  useTokenValues,
} from "./app/app-mode"
import {
  arabicFontOptions,
  englishFontOptions,
  getArabicFontOption,
  getEnglishFontOption,
  getFontOptionLabel,
  type FontOption,
} from "./app/font-options"
import {
  brandThemes,
  getMainContentClassName,
  getNavItem,
  getFilteredNavGroups,
  NavGroupSection,
  radiusModes,
  isFullCanvasPage,
  isWideContentPage,
  shouldShowDocsToc,
  type PlaygroundPage,
} from "./app/navigation"
import { PlaygroundRoute } from "./app/page-router"
import type {
  ArabicFont,
  BrandTheme,
  Direction,
  EnglishFont,
  RadiusMode,
  Theme,
} from "./app/types"

const banhatenLogoUrl = new URL("../../Logo/Banhaten logo.png", import.meta.url).href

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
  const [englishFont, setEnglishFont] = React.useState<EnglishFont>(() =>
    getInitialEnglishFont()
  )
  const [arabicFont, setArabicFont] = React.useState<ArabicFont>(() =>
    getInitialArabicFont()
  )
  const page = usePlaygroundPage()
  const isFullCanvas = isFullCanvasPage(page)
  const filteredNavGroups = React.useMemo(() => getFilteredNavGroups(""), [])

  useDocumentMode(
    theme,
    direction,
    brandTheme,
    radiusMode,
    englishFont,
    arabicFont
  )

  React.useLayoutEffect(() => {
    window.scrollTo({ left: 0, top: 0 })
  }, [page])

  const tokens = useTokenValues(
    theme,
    brandTheme,
    radiusMode,
    direction,
    englishFont,
    arabicFont
  )
  const activeBrandTheme =
    brandThemes.find((item) => item.id === brandTheme) || brandThemes[0]

  const activeNavItem = getNavItem(page)
  const showDocsToc = shouldShowDocsToc(page)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/75">
        <div className="flex h-14 w-full items-center gap-4 px-4 lg:px-6">
          <a
            className="flex min-w-0 shrink-0 items-center gap-2 text-foreground"
            href="#overview"
          >
            <img
              alt=""
              aria-hidden="true"
              className="size-8 shrink-0 rounded-md"
              src={banhatenLogoUrl}
            />
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold tracking-normal">
                Banhaten
              </span>
            </span>
          </a>

          <DisplaySettingsMenu
            activeBrandTheme={activeBrandTheme}
            arabicFont={arabicFont}
            brandTheme={brandTheme}
            direction={direction}
            englishFont={englishFont}
            radiusMode={radiusMode}
            theme={theme}
            onArabicFontChange={setArabicFont}
            onBrandThemeChange={setBrandTheme}
            onDirectionChange={setDirection}
            onEnglishFontChange={setEnglishFont}
            onRadiusModeChange={setRadiusMode}
            onThemeChange={setTheme}
          />
        </div>
      </header>

      <div
        className={
          isFullCanvas
            ? "mx-auto grid w-full max-w-none gap-0"
            : "docs-grid grid w-full gap-0"
        }
        data-docs-toc={showDocsToc ? "true" : "false"}
      >
        {!isFullCanvas && (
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
          className={getMainContentClassName(page)}
          data-docs-content="true"
        >
          <div
            className={
              isWideContentPage(page)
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
  arabicFont,
  brandTheme,
  direction,
  englishFont,
  onArabicFontChange,
  onBrandThemeChange,
  onDirectionChange,
  onEnglishFontChange,
  onRadiusModeChange,
  onThemeChange,
  radiusMode,
  theme,
}: {
  activeBrandTheme: { id: BrandTheme; label: string; swatch: string }
  arabicFont: ArabicFont
  brandTheme: BrandTheme
  direction: Direction
  englishFont: EnglishFont
  onArabicFontChange: (font: ArabicFont) => void
  onBrandThemeChange: (theme: BrandTheme) => void
  onDirectionChange: (direction: Direction) => void
  onEnglishFontChange: (font: EnglishFont) => void
  onRadiusModeChange: (radiusMode: RadiusMode) => void
  onThemeChange: (theme: Theme) => void
  radiusMode: RadiusMode
  theme: Theme
}) {
  const [open, setOpen] = React.useState(false)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const panelId = React.useId()
  const activeEnglishFont = getEnglishFontOption(englishFont)
  const activeArabicFont = getArabicFontOption(arabicFont)

  React.useEffect(() => {
    if (!open) return

    function handlePointerDown(event: PointerEvent) {
      const target = event.target

      if (!(target instanceof Node)) return
      if (rootRef.current?.contains(target)) return
      if (isSelectMenuPointerEvent(event)) return

      setOpen(false)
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
    <div ref={rootRef} className="relative ms-auto shrink-0">
      <Button
        aria-controls={open ? panelId : undefined}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Customize settings"
        className="shrink-0 justify-between px-3"
        size="sm"
        title="Customize settings"
        variant="outline"
        onMouseDown={(event) => {
          if (event.button === 0) {
            event.preventDefault()
          }
        }}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="min-w-0 px-1">Customize</span>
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
          aria-label="Customize settings"
          className="fixed inset-x-4 top-14 z-50 max-h-[calc(100vh-var(--bh-space-8xl-64))] w-auto max-w-none overflow-y-auto rounded-[var(--bh-menu-radius)] bg-[var(--bh-menu-bg)] shadow-[var(--shadow-menu)] sm:absolute sm:inset-x-auto sm:end-0 sm:top-[calc(100%+var(--bh-space-xs-4))] sm:max-h-[min(80vh,42rem)] sm:w-[calc(100vw-var(--bh-space-6xl-32))] sm:max-w-[25rem]"
          data-display-panel="true"
          id={panelId}
          role="dialog"
        >
          <div className="grid w-full gap-4 p-4">
            <div className="flex min-w-0 items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold text-[var(--bh-content-default)]">
                  Customize
                </h2>
                <p className="mt-0.5 truncate text-xs text-[var(--bh-content-subtle)]">
                  {activeBrandTheme.label} / {theme === "light" ? "Light" : "Dark"} /{" "}
                  {direction.toUpperCase()} /{" "}
                  {radiusModes.find((item) => item.id === radiusMode)?.label} /{" "}
                  {getFontOptionLabel(activeEnglishFont)} /{" "}
                  {getFontOptionLabel(activeArabicFont)}
                </p>
              </div>
            </div>

            <DisplayMenuSection title="Mode">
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

            <DisplayMenuSection title="Theme">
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

            <DisplayMenuSection title="Direction">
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

            <DisplayMenuSection title="Fonts">
              <div className="grid min-w-0 grid-cols-2 gap-2">
                <FontSelect
                  ariaLabel="English font"
                  dir="ltr"
                  label="English"
                  options={englishFontOptions}
                  value={englishFont}
                  onChange={onEnglishFontChange}
                />
                <FontSelect
                  ariaLabel="Arabic font"
                  dir="rtl"
                  label="Arabic"
                  options={arabicFontOptions}
                  value={arabicFont}
                  onChange={onArabicFontChange}
                />
              </div>
            </DisplayMenuSection>

            <DisplayMenuSection title="Radius">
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

function isSelectMenuPointerEvent(event: PointerEvent) {
  return event.composedPath().some((target) => {
    if (!(target instanceof HTMLElement)) return false

    return (
      target.dataset.slot === "select-menu" ||
      target.dataset.slot === "select-menu-list" ||
      target.dataset.slot === "select-menu-item" ||
      target.hasAttribute("data-radix-popper-content-wrapper")
    )
  })
}

function FontSelect<T extends string>({
  ariaLabel,
  dir,
  label,
  onChange,
  options,
  value,
}: {
  ariaLabel: string
  dir: Direction
  label: string
  onChange: (value: T) => void
  options: FontOption<T>[]
  value: T
}) {
  const activeOption =
    options.find((option) => option.id === value) || options[0]

  return (
    <Select
      className="min-w-0 [--bh-select-width:100%]"
      dir={dir}
      hasHelperText={false}
      hasInformationIcon={false}
      hasLeadingIcon={false}
      hasTrailingIcon={false}
      label={label}
      selectValue={value}
      size="md"
      triggerClassName="min-w-0"
      value={getFontOptionLabel(activeOption)}
      onValueChange={(nextValue) => onChange(nextValue as T)}
      triggerProps={{ "aria-label": ariaLabel }}
    >
      {options.map((option) => (
        <SelectMenuItem
          addonText={option.isDefault ? "Default" : undefined}
          key={option.id}
          label={option.label}
          media={
            <span
              className="text-sm font-medium"
              dir={dir}
              style={{ fontFamily: option.cssFamily }}
            >
              {option.sample}
            </span>
          }
          selected={value === option.id}
          value={option.id}
        />
      ))}
    </Select>
  )
}

function DisplayMenuSection({
  children,
  title,
}: {
  children: React.ReactNode
  title: string
}) {
  return (
    <section className="grid gap-2">
      <h3 className="text-xs font-semibold uppercase tracking-normal text-[var(--bh-content-muted)]">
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
