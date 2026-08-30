import * as React from "react"
import {
  BookOpenIcon,
  CheckIcon,
  ChevronDownIcon,
  CircleDotIcon,
  LanguagesIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from "lucide-react"
import packageManifest from "../../package.json"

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

type DisplaySettingsPreview = Partial<{
  arabicFont: ArabicFont
  brandTheme: BrandTheme
  englishFont: EnglishFont
  radiusMode: RadiusMode
  theme: Theme
}>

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
  const [displayPreview, setDisplayPreview] =
    React.useState<DisplaySettingsPreview | null>(null)
  const [navQuery, setNavQuery] = React.useState("")
  const page = usePlaygroundPage()
  const isFullCanvas = isFullCanvasPage(page)
  const filteredNavGroups = React.useMemo(
    () => getFilteredNavGroups(navQuery),
    [navQuery]
  )

  const previewTheme = displayPreview?.theme ?? theme
  const previewBrandTheme = displayPreview?.brandTheme ?? brandTheme
  const previewRadiusMode = displayPreview?.radiusMode ?? radiusMode
  const previewEnglishFont = displayPreview?.englishFont ?? englishFont
  const previewArabicFont = displayPreview?.arabicFont ?? arabicFont

  useDocumentMode(
    previewTheme,
    direction,
    previewBrandTheme,
    previewRadiusMode,
    previewEnglishFont,
    previewArabicFont
  )

  React.useLayoutEffect(() => {
    window.scrollTo({ left: 0, top: 0 })
  }, [page])

  const tokens = useTokenValues(
    previewTheme,
    previewBrandTheme,
    previewRadiusMode,
    direction,
    previewEnglishFont,
    previewArabicFont
  )
  const activeBrandTheme =
    brandThemes.find((item) => item.id === brandTheme) || brandThemes[0]

  const activeNavItem = getNavItem(page)
  const showDocsToc = shouldShowDocsToc(page)

  React.useEffect(() => {
    document.title = `${activeNavItem.label} – Banhaten design system`
  }, [activeNavItem.label])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        className="fixed start-4 top-4 z-[var(--bh-z-overlay)] -translate-y-[calc(100%+var(--bh-space-4xl-20))] rounded-[var(--bh-control-default)] bg-[var(--bh-bg-raised)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-lg-10)] text-sm font-medium text-[var(--bh-content-default)] shadow-[var(--elevation-button-focus)] transition-transform focus:translate-y-0"
        href="#main-content"
      >
        Skip to main content
      </a>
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
            previewedBrandTheme={displayPreview?.brandTheme}
            onArabicFontChange={setArabicFont}
            onBrandThemeChange={setBrandTheme}
            onDirectionChange={setDirection}
            onEnglishFontChange={setEnglishFont}
            onPreviewChange={setDisplayPreview}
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
          <aside className="docs-sidebar-scroll border-b border-border bg-background px-4 py-4 lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto lg:border-b-0 lg:border-e lg:px-6 lg:py-5">
            <label className="relative mb-4 block">
              <span className="sr-only">Search documentation</span>
              <SearchIcon
                aria-hidden="true"
                className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                aria-label="Search documentation"
                className="h-9 w-full rounded-[var(--bh-control-default)] border border-border bg-background ps-9 pe-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:shadow-[var(--elevation-input-focus-ring)]"
                placeholder="Search pages and components"
                type="search"
                value={navQuery}
                onChange={(event) => setNavQuery(event.target.value)}
              />
            </label>

            {filteredNavGroups.length === 0 ? (
              <p className="rounded-md border border-border bg-muted/25 p-3 text-sm text-muted-foreground">
                No documentation pages match “{navQuery}”.
              </p>
            ) : null}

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

            <p className="mt-6 border-t border-border pt-4 text-xs text-muted-foreground">
              Banhaten v{packageManifest.version} · Launch candidate
            </p>
          </aside>
        )}

        <main
          className={getMainContentClassName(page)}
          data-docs-content="true"
          id="main-content"
          tabIndex={-1}
        >
          <div
            className={
              isWideContentPage(page)
                ? "mx-auto w-full max-w-none"
                : "mx-auto w-full max-w-[900px]"
            }
          >
            <PlaygroundRoute
              brandTheme={previewBrandTheme}
              direction={direction}
              page={page}
              radiusMode={previewRadiusMode}
              theme={previewTheme}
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
  onPreviewChange,
  onRadiusModeChange,
  onThemeChange,
  previewedBrandTheme,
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
  onPreviewChange: (preview: DisplaySettingsPreview | null) => void
  onRadiusModeChange: (radiusMode: RadiusMode) => void
  onThemeChange: (theme: Theme) => void
  previewedBrandTheme?: BrandTheme
  radiusMode: RadiusMode
  theme: Theme
}) {
  const [open, setOpen] = React.useState(false)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const panelRef = React.useRef<HTMLDivElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const panelId = React.useId()
  const panelTitleId = React.useId()
  const activeEnglishFont = getEnglishFontOption(englishFont)
  const activeArabicFont = getArabicFontOption(arabicFont)
  const previewedBrandThemeOption = previewedBrandTheme
    ? brandThemes.find((item) => item.id === previewedBrandTheme)
    : undefined
  const visibleBrandTheme = previewedBrandThemeOption || activeBrandTheme

  React.useEffect(
    () => () => {
      onPreviewChange(null)
    },
    [onPreviewChange]
  )

  const closeMenu = React.useCallback(() => {
    onPreviewChange(null)
    setOpen(false)
  }, [onPreviewChange])

  const commitChange = React.useCallback((change: () => void) => {
    change()
    onPreviewChange(null)
  }, [onPreviewChange])

  React.useEffect(() => {
    if (!open) return

    const focusFrame = window.requestAnimationFrame(() => {
      getDialogFocusableElements(panelRef.current)[0]?.focus()
    })

    function handlePointerDown(event: PointerEvent) {
      const target = event.target

      if (!(target instanceof Node)) return
      if (rootRef.current?.contains(target)) return
      if (isSelectMenuPointerEvent(event)) return

      closeMenu()
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault()
        closeMenu()
        return
      }

      if (event.key === "Tab") {
        keepFocusInsideDialog(event, panelRef.current)
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)

    return () => {
      window.cancelAnimationFrame(focusFrame)
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
      triggerRef.current?.focus()
    }
  }, [closeMenu, open])

  return (
    <div ref={rootRef} className="relative ms-auto shrink-0">
      <Button
        aria-controls={open ? panelId : undefined}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Customize settings"
        className="shrink-0 justify-between px-3"
        ref={triggerRef}
        size="sm"
        title="Customize settings"
        variant="outline"
        onClick={() => {
          if (open) onPreviewChange(null)
          setOpen((value) => !value)
        }}
      >
        <span className="min-w-0 px-1">Customize</span>
        <span
          aria-hidden="true"
          className="size-3 shrink-0 rounded-full border border-border"
          style={{ background: visibleBrandTheme.swatch }}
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
          aria-labelledby={panelTitleId}
          aria-modal="true"
          className="fixed inset-x-4 top-14 z-50 max-h-[calc(100vh-var(--bh-space-8xl-64))] w-auto max-w-none overflow-y-auto rounded-[var(--bh-menu-radius)] bg-[var(--bh-menu-bg)] shadow-[var(--elevation-menu)] sm:absolute sm:inset-x-auto sm:end-0 sm:top-[calc(100%+var(--bh-space-xs-4))] sm:max-h-[min(80vh,42rem)] sm:w-[calc(100vw-var(--bh-space-6xl-32))] sm:max-w-[25rem]"
          data-display-panel="true"
          id={panelId}
          ref={panelRef}
          role="dialog"
        >
          <div className="grid w-full gap-4 p-4">
            <div className="flex min-w-0 items-start justify-between gap-3">
              <div className="min-w-0">
                <h2
                  className="truncate text-sm font-semibold text-[var(--bh-content-default)]"
                  id={panelTitleId}
                >
                  Customize
                </h2>
                <p className="mt-0.5 truncate text-xs text-[var(--bh-content-subtle)]">
                  {previewedBrandThemeOption
                    ? `Previewing ${previewedBrandThemeOption.label} · move away to restore`
                    : `${activeBrandTheme.label} / ${
                        theme === "light" ? "Light" : "Dark"
                      } / ${direction.toUpperCase()} / ${
                        radiusModes.find((item) => item.id === radiusMode)?.label
                      } / ${getFontOptionLabel(activeEnglishFont)} / ${getFontOptionLabel(
                        activeArabicFont
                      )}`}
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
                  onClick={() => commitChange(() => onThemeChange("light"))}
                  {...getDisplayPreviewProps(
                    { theme: "light" },
                    onPreviewChange
                  )}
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
                  onClick={() => commitChange(() => onThemeChange("dark"))}
                  {...getDisplayPreviewProps(
                    { theme: "dark" },
                    onPreviewChange
                  )}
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
                onPointerLeave={() => onPreviewChange(null)}
              >
                {brandThemes.map((item) => (
                  <ThemeTile
                    key={item.id}
                    previewed={previewedBrandTheme === item.id}
                    selected={brandTheme === item.id}
                    theme={item}
                    onPreviewChange={onPreviewChange}
                    onSelect={() =>
                      commitChange(() => onBrandThemeChange(item.id))
                    }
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
                  onChange={(value) =>
                    commitChange(() => onEnglishFontChange(value))
                  }
                  onPreviewChange={(value) =>
                    onPreviewChange(
                      value ? { englishFont: value } : null
                    )
                  }
                />
                <FontSelect
                  ariaLabel="Arabic font"
                  dir="rtl"
                  label="Arabic"
                  options={arabicFontOptions}
                  value={arabicFont}
                  onChange={(value) =>
                    commitChange(() => onArabicFontChange(value))
                  }
                  onPreviewChange={(value) =>
                    onPreviewChange(
                      value ? { arabicFont: value } : null
                    )
                  }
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
                    onClick={() =>
                      commitChange(() => onRadiusModeChange(item.id))
                    }
                    {...getDisplayPreviewProps(
                      { radiusMode: item.id },
                      onPreviewChange
                    )}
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

const dialogFocusableSelector = [
  "a[href]",
  "button:not(:disabled)",
  "input:not(:disabled)",
  "select:not(:disabled)",
  "textarea:not(:disabled)",
  "[tabindex]:not([tabindex='-1'])",
].join(",")

function getDialogFocusableElements(dialog: HTMLElement | null) {
  if (!dialog) return []

  return [...dialog.querySelectorAll<HTMLElement>(dialogFocusableSelector)].filter(
    (element) => !element.hasAttribute("hidden") && element.getAttribute("aria-hidden") !== "true"
  )
}

function keepFocusInsideDialog(event: KeyboardEvent, dialog: HTMLElement | null) {
  const focusable = getDialogFocusableElements(dialog)
  if (focusable.length === 0) {
    event.preventDefault()
    dialog?.focus()
    return
  }

  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  const active = document.activeElement

  if (event.shiftKey && (active === first || !dialog?.contains(active))) {
    event.preventDefault()
    last?.focus()
  } else if (!event.shiftKey && (active === last || !dialog?.contains(active))) {
    event.preventDefault()
    first?.focus()
  }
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

function getDisplayPreviewProps(
  preview: DisplaySettingsPreview,
  onPreviewChange: (preview: DisplaySettingsPreview | null) => void
) {
  return {
    onPointerEnter: () => onPreviewChange(preview),
    onPointerLeave: () => onPreviewChange(null),
  }
}

function FontSelect<T extends string>({
  ariaLabel,
  dir,
  label,
  onChange,
  onPreviewChange,
  options,
  value,
}: {
  ariaLabel: string
  dir: Direction
  label: string
  onChange: (value: T) => void
  onPreviewChange: (value: T | null) => void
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
          onPointerEnter={() => onPreviewChange(option.id)}
          onPointerLeave={() => onPreviewChange(null)}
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
  onPreviewChange,
  onSelect,
  previewed,
  selected,
  theme,
}: {
  onPreviewChange: (preview: DisplaySettingsPreview | null) => void
  onSelect: () => void
  previewed: boolean
  selected: boolean
  theme: { id: BrandTheme; label: string; swatch: string }
}) {
  return (
    <button
      aria-label={`Use ${theme.label} brand theme`}
      aria-pressed={selected}
      data-display-option={`theme-${theme.id}`}
      data-previewing={previewed ? "true" : undefined}
      className={
        selected
          ? "relative grid min-h-14 min-w-0 place-items-center gap-1 rounded-[var(--bh-control-default)] border border-[var(--bh-border-brand-strong)] bg-[var(--bh-bg-brand-subtle)] px-2 py-2 text-center text-xs font-medium text-[var(--bh-content-brand-default)] outline-none transition-[background-color,border-color,box-shadow] focus-visible:shadow-[var(--elevation-button-focus)]"
          : "relative grid min-h-14 min-w-0 place-items-center gap-1 rounded-[var(--bh-control-default)] border border-[var(--bh-border-default)] bg-[var(--bh-interactive-outlined-default)] px-2 py-2 text-center text-xs font-medium text-[var(--bh-content-default)] outline-none transition-[background-color,border-color,box-shadow] hover:bg-[var(--bh-interactive-outlined-hover)] focus-visible:border-[var(--bh-border-brand-strong)] focus-visible:shadow-[var(--elevation-button-focus)]"
      }
      style={
        previewed
          ? { boxShadow: "0 0 0 2px var(--bh-border-brand-strong)" }
          : undefined
      }
      type="button"
      onClick={onSelect}
      onPointerEnter={() => onPreviewChange({ brandTheme: theme.id })}
    >
      <span
        aria-hidden="true"
        className="size-5 rounded-full border border-[var(--bh-border-subtle)] shadow-[var(--elevation-02)]"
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
