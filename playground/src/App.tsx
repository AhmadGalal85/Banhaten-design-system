import * as React from "react"
import {
  Check as CheckIcon,
  DarkMode as DarkModeIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  LightMode as LightModeIcon,
  MenuBook as MenuBookIcon,
  Search as SearchIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import packageManifest from "../../package.json"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectMenuItem } from "@/components/ui/select"
import {
  useDocumentMode,
  usePlaygroundPage,
  useTokenValues,
} from "./app/app-mode"
import {
  arabicFontOptions,
  englishFontOptions,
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
  isInternalPage,
  isWideContentPage,
  shouldShowDocsToc,
} from "./app/navigation"
import { AppearanceContext, UpdateAppearanceContext, useAppearanceSettings, type Appearance } from "./app/appearance"
import { DocsOnThisPage } from "./app/docs-on-this-page"
import { useSoundSettings } from "./app/sound-settings"
import {
  readShowInternalPages,
  writeShowInternalPages,
} from "./app/internal-pages"
import { PlaygroundRoute, usePreloadLinkedPages } from "./app/page-router"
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
  const { settings, update } = useAppearanceSettings()
  const { theme, brandTheme, radiusMode, direction, language, englishFont, arabicFont } = settings
  const [displayPreview, setDisplayPreview] =
    React.useState<DisplaySettingsPreview | null>(null)
  const [navQuery, setNavQuery] = React.useState("")
  const [showInternalPages, setShowInternalPages] = React.useState(
    readShowInternalPages
  )
  const { page, isPending: isPagePending } = usePlaygroundPage()
  usePreloadLinkedPages()
  const isFullCanvas = isFullCanvasPage(page)
  // A direct link to an internal page still shows its group, so the reader
  // can see where they are.
  const navShowsInternal = showInternalPages || isInternalPage(page)
  const filteredNavGroups = React.useMemo(
    () => getFilteredNavGroups(navQuery, { showInternal: navShowsInternal }),
    [navQuery, navShowsInternal]
  )
  const matchCount = filteredNavGroups.reduce((total, group) => total + group.pages.length, 0)
  const toggleInternalPages = () => {
    const next = !showInternalPages
    writeShowInternalPages(next)
    setShowInternalPages(next)
  }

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
  }, [activeNavItem.label, page])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        className="fixed start-4 top-4 z-[var(--bh-z-overlay)] -translate-y-[calc(100%+var(--bh-space-4xl-20))] rounded-[var(--bh-control-default)] bg-[var(--bh-bg-raised)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-lg-10)] text-sm font-medium text-[var(--bh-content-default)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-border-focus)] shadow-[var(--elevation-component-focus-ring)] outline-none transition-transform focus:translate-y-0"
        href="#main-content"
      >
        Skip to main content
      </a>
      {/* Opaque, no backdrop blur: a blurred sticky header gets its own GPU
          layer, and at 150% scaling Chrome draws its text without ClearType. */}
      <header className="sticky top-0 z-40 border-b border-border bg-background" data-app-header>
        <div className="flex h-14 w-full items-center gap-2 px-2 sm:gap-4 sm:px-4 lg:px-6">
          <a
            className="-mx-0.5 flex min-w-0 shrink-0 items-center gap-2 rounded-md px-0.5 text-foreground outline-none focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-0 focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-outline-halo)]"
            href="#overview"
          >
            <img
              alt=""
              aria-hidden="true"
              className="size-8 shrink-0 rounded-md"
              src={banhatenLogoUrl}
            />
            {/* Below 640px only the logo shows, so the bar fits a 324px phone; the name stays for screen readers. */}
            <span className="min-w-0 max-sm:sr-only">
              <span className="block truncate text-sm font-semibold tracking-normal">
                Banhaten
              </span>
            </span>
          </a>

          <a className="-mx-0.5 rounded-sm px-0.5 text-sm text-muted-foreground hover:text-foreground outline-none focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-0 focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-outline-halo)]" href="#landing">
            Gallery
          </a>

          <a className="hidden sm:inline -mx-0.5 rounded-sm px-0.5 text-sm text-muted-foreground hover:text-foreground outline-none focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-0 focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-outline-halo)]" href="#showcase">
            Showcase
          </a>

          <a className="hidden sm:inline -mx-0.5 rounded-sm px-0.5 text-sm text-muted-foreground hover:text-foreground outline-none focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-0 focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-outline-halo)]" href="#covers">
            Covers
          </a>

          {/* Work under review; hidden with the other internal pages, and below 768px where the bar is full. */}
          {showInternalPages ? (
            <a className="hidden md:inline -mx-0.5 rounded-sm px-0.5 text-sm text-muted-foreground hover:text-foreground outline-none focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-0 focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-outline-halo)]" href="#explorations">
              Explorations
            </a>
          ) : null}

          <DisplaySettingsMenu
            activeBrandTheme={activeBrandTheme}
            arabicFont={arabicFont}
            onArabicFontChange={(arabicFont) => update({ arabicFont })}
            brandTheme={brandTheme}
            direction={direction}
            englishFont={englishFont}
            radiusMode={radiusMode}
            theme={theme}
            previewedBrandTheme={displayPreview?.brandTheme}
            onBrandThemeChange={(brandTheme) => update({ brandTheme })}
            onDirectionChange={(direction) => update({ direction })}
            language={language}
            onLanguageChange={(language) => update({ language })}
            onEnglishFontChange={(englishFont) => update({ englishFont })}
            onPreviewChange={setDisplayPreview}
            onRadiusModeChange={(radiusMode) => update({ radiusMode })}
            onThemeChange={(theme) => update({ theme })}
          />

          <Button asChild className="shrink-0" size="sm" variant="secondary">
            <a href="#inspect">Landing page</a>
          </Button>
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
          // lg:z-10 paints the sticky sidebar after the page content. Chrome puts a
          // sticky scroller on its own GPU layer at 150% scaling, and content
          // painted after it is promoted too, which drops ClearType on that text.
          <aside className="docs-sidebar-scroll border-b border-border bg-background px-4 py-4 lg:sticky lg:top-14 lg:z-10 lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto lg:border-b-0 lg:border-e lg:px-6 lg:py-5">
            <Input
              aria-label={language === "ar" ? "البحث في الدليل" : "Search documentation"}
              lang={language}
              className="mb-4 w-full"
              hasHelperText={false}
              hasLabel={false}
              leadingIcon={<SearchIcon aria-hidden="true" />}
              placeholder={language === "ar" ? "ابحث في الدليل" : "Search docs"}
              state={navQuery ? "filled" : "default"}
              type="search"
              value={navQuery}
              clearButtonLabel={language === "ar" ? "مسح البحث" : "Clear search"}
              onChange={(event) => setNavQuery(event.currentTarget.value)}
            />

            <p
              role="status"
              aria-atomic="true"
              lang={language}
              className={matchCount === 0
                ? "break-words rounded-md border border-border bg-muted/25 p-3 text-sm text-muted-foreground"
                : "sr-only"}
            >
              {matchCount === 0 ? (
                language === "ar" ? <>لا توجد صفحات مطابقة لعبارة «<bdi>{navQuery}</bdi>».</> : <>No documentation pages match “<bdi>{navQuery}</bdi>”.</>
              ) : navQuery.trim() ? (
                language === "ar" ? `عدد الصفحات المطابقة ${matchCount}` : `${matchCount} matching ${matchCount === 1 ? "page" : "pages"}`
              ) : null}
            </p>

            <details className="group lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-md border border-border bg-muted/25 px-3 py-2 text-sm outline-none focus-visible:border-[var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring)] [&::-webkit-details-marker]:hidden">
                <span className="flex min-w-0 items-center gap-2">
                  <MenuBookIcon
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

            <div className="mt-6 grid gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
              <p>Banhaten v{packageManifest.version} · Launch candidate</p>
              <button
                className="justify-self-start rounded-sm underline-offset-4 hover:text-foreground hover:underline focus-visible:shadow-[var(--elevation-input-focus-ring)] focus-visible:outline-none"
                type="button"
                onClick={toggleInternalPages}
              >
                {showInternalPages ? "Hide internal pages" : "Show internal pages"}
              </button>
            </div>
          </aside>
        )}

        <main
          aria-busy={isPagePending || undefined}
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
            <AppearanceContext.Provider value={settings}>
              <UpdateAppearanceContext.Provider value={update}>
                <PlaygroundRoute
                  brandTheme={previewBrandTheme}
                  direction={direction}
                  page={page}
                  radiusMode={previewRadiusMode}
                  theme={previewTheme}
                  tokens={tokens}
                />
              </UpdateAppearanceContext.Provider>
            </AppearanceContext.Provider>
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
  language,
  onLanguageChange,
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
  language: Appearance["language"]
  onLanguageChange: (language: Appearance["language"]) => void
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
  const { settings: sounds, update: updateSounds } = useSoundSettings()
  const rootRef = React.useRef<HTMLDivElement>(null)
  const panelRef = React.useRef<HTMLDivElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const panelId = React.useId()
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
        size="md"
        title="Customize settings"
        variant="outline"
        onClick={() => {
          if (open) onPreviewChange(null)
          setOpen((value) => !value)
        }}
      >
        {/* The button keeps its aria-label; below 640px the swatch and chevron carry it visually. */}
        <span className="min-w-0 px-1 max-sm:hidden">Customize</span>
        <span
          aria-hidden="true"
          className="size-3 shrink-0 rounded-full border border-border"
          style={{ background: visibleBrandTheme.swatch }}
        />
        <KeyboardArrowDownIcon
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
          aria-label="Customize"
          aria-modal="true"
          className="fixed inset-x-4 top-14 z-50 max-h-[calc(100vh-var(--bh-space-8xl-64))] w-auto max-w-none overflow-y-auto rounded-[var(--bh-menu-radius)] bg-[var(--bh-menu-bg)] shadow-[var(--elevation-menu)] sm:absolute sm:inset-x-auto sm:end-0 sm:top-[calc(100%+var(--bh-space-xs-4))] sm:max-h-[min(80vh,42rem)] sm:w-[calc(100vw-var(--bh-space-6xl-32))] sm:max-w-[22rem]"
          data-display-panel="true"
          id={panelId}
          ref={panelRef}
          role="dialog"
        >
          <div className="grid w-full gap-4 p-5">

            <DisplayMenuSection title="Mode">
              <div className="grid grid-cols-2 gap-2" role="group" aria-label="Mode">
                <Button
                  className="justify-start"
                  data-display-option="mode-light"
                  size="md"
                  type="button"
                  variant={theme === "light" ? "default" : "outline"}
                  onClick={() => commitChange(() => onThemeChange("light"))}
                  {...getDisplayPreviewProps(
                    { theme: "light" },
                    onPreviewChange
                  )}
                >
                  <LightModeIcon aria-hidden="true" data-icon="inline-start" />
                  Light
                </Button>
                <Button
                  className="justify-start"
                  data-display-option="mode-dark"
                  size="md"
                  type="button"
                  variant={theme === "dark" ? "default" : "outline"}
                  onClick={() => commitChange(() => onThemeChange("dark"))}
                  {...getDisplayPreviewProps(
                    { theme: "dark" },
                    onPreviewChange
                  )}
                >
                  <DarkModeIcon aria-hidden="true" data-icon="inline-start" />
                  Dark
                </Button>
              </div>
            </DisplayMenuSection>

            <div className="flex items-center justify-between gap-2">
              <a href="#sounds" onClick={closeMenu} className="text-sm font-medium underline underline-offset-4">
                {language === "ar" ? "أصوات الواجهة" : "Interface sounds"}
              </a>
              <Button
                aria-checked={sounds.enabled}
                aria-label={language === "ar" ? "أصوات الواجهة" : "Interface sounds"}
                onClick={() => updateSounds({ enabled: !sounds.enabled })}
                role="switch"
                size="sm"
                type="button"
                variant={sounds.enabled ? "default" : "outline"}
              >
                {language === "ar" ? (sounds.enabled ? "مفعّلة" : "متوقفة") : (sounds.enabled ? "On" : "Off")}
              </Button>
            </div>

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
                    aria-pressed={item === direction}
                    data-display-option={`direction-${item}`}
                    key={item}
                    size="md"
                    type="button"
                    variant={direction === item ? "default" : "outline"}
                    onClick={() => onDirectionChange(item)}
                  >
                    {item.toUpperCase()}
                  </Button>
                ))}
              </div>
            </DisplayMenuSection>

            <DisplayMenuSection title="Guide and starter language">
              <div className="grid grid-cols-2 gap-2" role="group" aria-label="Example language">
                {(["en", "ar"] as const).map((locale) => (
                  <Button
                    key={locale}
                    lang={locale}
                    aria-pressed={language === locale}
                    data-display-option={`language-${locale}`}
                    variant={language === locale ? "default" : "outline"}
                    onClick={() => onLanguageChange(locale)}
                  >
                    {locale === "en" ? "English" : "العربية"}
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
                    // Each option previews its own corner style.
                    data-display-option={`radius-${item.id}`}
                    data-radius={item.id}
                    key={item.id}
                    size="md"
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
      className="min-w-0 w-full"
      dir={dir}
      hasHelperText={false}
      hasInformationIcon={false}
      hasLeadingIcon={false}
      hasTrailingIcon={false}
      label={label}
      selectValue={value}
      size="sm"
      triggerClassName="min-w-0"
      value={activeOption.label}
      onValueChange={(nextValue) => onChange(nextValue as T)}
      triggerProps={{ "aria-label": ariaLabel }}
    >
      {options.map((option) => (
        <SelectMenuItem
          key={option.id}
          label={option.label}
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
