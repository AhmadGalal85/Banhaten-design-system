import * as React from "react"

import tokenCatalogJson from "../../../tokens/banhaten.tokens.json"
import assetsManifest from "../assets/image-assets.json"
import { DocsSection } from "../pages/shared/docs"
import { ComponentPageHeader } from "../playground/shared"
import { typographyStyles } from "../typography-spec"
import { AppearanceContext } from "./appearance"
import { FirstForm, libraryHref } from "./first-form"
import pageExampleCounts from "./page-example-counts.json"
import {
  getNavItem,
  getVisibleNavGroups,
  type PlaygroundPage,
} from "./navigation"

type TokenPrimitive = {
  type: "color" | "number"
  value: string | number
  alias?: string | null
}
type TokenGroup = Record<string, TokenPrimitive>
type BanhatenTokenCatalog = {
  name: string
  sourceFiles: string[]
  modes: {
    color: string[]
    theme: string[]
    radius: string[]
    numbers: string[]
  }
  tokens: {
    colorMode: Record<string, TokenGroup>
    theme: Record<string, TokenGroup>
    numbers: TokenGroup
    radius: Record<string, TokenGroup>
  }
}
export type ElevationPreviewType = "surface" | "control" | "ring" | "menu" | "thumb" | "none"
export type ElevationAlias = {
  token: string
  description?: string
}
export type ElevationFamily = {
  group: string
  title: string
  token: string
  usage: string
  preview: ElevationPreviewType
  aliases?: readonly ElevationAlias[]
}

const tokenCatalog = tokenCatalogJson as unknown as BanhatenTokenCatalog
export const elevationFamilies: readonly ElevationFamily[] = [
  {
    group: "Elevation",
    title: "Elevation 01",
    token: "--elevation-01",
    usage: "Flat surfaces that need only the ambient ring defined by Figma elevation/01.",
    preview: "surface",
  },
  {
    group: "Elevation",
    title: "Elevation 02",
    token: "--elevation-02",
    usage: "Subtle lift for inner cards, inset panels, and compact raised details.",
    preview: "surface",
  },
  {
    group: "Elevation",
    title: "Elevation 03",
    token: "--elevation-03",
    usage: "Card and surface elevation, including detached slider and toggle handles.",
    preview: "surface",
  },
  {
    group: "Elevation",
    title: "Elevation 04",
    token: "--elevation-04",
    usage: "Popover and dropdown elevation for menus, tooltips, and date surfaces.",
    preview: "surface",
  },
  {
    group: "Elevation",
    title: "Elevation 05",
    token: "--elevation-05",
    usage: "Sticky and floating surfaces such as detached banners.",
    preview: "surface",
  },
  {
    group: "Elevation",
    title: "Elevation 06",
    token: "--elevation-06",
    usage: "Modal and dialog elevation.",
    preview: "surface",
  },
  {
    group: "Elevation",
    title: "Elevation 07",
    token: "--elevation-07",
    usage: "Maximum depth for full-overlay surfaces.",
    preview: "surface",
  },
  {
    group: "Component Elevation",
    title: "Component default",
    token: "--elevation-component-default",
    usage: "Default component elevation for cards, panels, handles, and composed shells.",
    preview: "surface",
    aliases: [
      {
        token: "--elevation-radio-card-surface",
        description: "Radio card surface alias.",
      },
    ],
  },
  {
    group: "Component Elevation",
    title: "Component raised",
    token: "--elevation-component-raised",
    usage: "Raised control elevation with inset affordance and compact drop lift.",
    preview: "control",
    aliases: [
      { token: "--elevation-button-raised", description: "Filled button raised surface." },
      { token: "--elevation-button", description: "Base button alias." },
      { token: "--elevation-button-hover", description: "Button hover alias." },
      { token: "--elevation-button-active", description: "Button active alias." },
      { token: "--elevation-pagination-active", description: "Active pagination item." },
    ],
  },
  {
    group: "Component Elevation",
    title: "Component surface",
    token: "--elevation-component-surface",
    usage: "Shared pressed-surface lift for secondary and outlined control treatments.",
    preview: "control",
    aliases: [
      { token: "--elevation-button-surface", description: "Secondary button surface lift." },
    ],
  },
  {
    group: "Component Elevation",
    title: "Soft inset",
    token: "--elevation-button-soft",
    usage: "Soft control inset treatment with no visible drop lift.",
    preview: "control",
    aliases: [
      { token: "--elevation-pagination-control", description: "Pagination control alias." },
    ],
  },
  {
    group: "Component Elevation",
    title: "Sidebar",
    token: "--elevation-sidebar",
    usage: "Directional sidebar edge inset stacked with the shared component surface effect.",
    preview: "surface",
  },
  {
    group: "Control Strokes",
    title: "Secondary button",
    token: "--elevation-button-secondary",
    usage: "Secondary button border stroke stacked with the shared surface elevation.",
    preview: "control",
  },
  {
    group: "Control Strokes",
    title: "Button group",
    token: "--elevation-button-group",
    usage: "Connected button group container stroke plus shared component elevation.",
    preview: "control",
  },
  {
    group: "Control Strokes",
    title: "Social button",
    token: "--elevation-social-button",
    usage: "Social sign-in button stroke plus shared component elevation.",
    preview: "control",
  },
  {
    group: "Control Strokes",
    title: "Input",
    token: "--elevation-input",
    usage: "Input border stroke stacked above shared component elevation.",
    preview: "control",
  },
  {
    group: "Control Strokes",
    title: "Textarea",
    token: "--elevation-textarea",
    usage: "Textarea border stroke stacked above shared component elevation.",
    preview: "surface",
  },
  {
    group: "Control Strokes",
    title: "Select trigger",
    token: "--elevation-select-trigger",
    usage: "Select trigger border stroke plus shared component elevation.",
    preview: "control",
  },
  {
    group: "Control Strokes",
    title: "Select checkbox",
    token: "--elevation-select-checkbox",
    usage: "Select menu checkbox stroke plus shared component elevation.",
    preview: "thumb",
  },
  {
    group: "Control Strokes",
    title: "Checkbox control",
    token: "--elevation-checkbox-control",
    usage: "Checkbox control stroke plus shared component elevation.",
    preview: "thumb",
    aliases: [
      { token: "--elevation-checkbox", description: "Checkbox root alias." },
    ],
  },
  {
    group: "Control Strokes",
    title: "Checkbox card",
    token: "--elevation-checkbox-card",
    usage: "Checkbox card border stroke stacked above shared component elevation.",
    preview: "surface",
  },
  {
    group: "Control Strokes",
    title: "Radio card",
    token: "--elevation-radio-card",
    usage: "Radio card border stroke stacked above the default component surface.",
    preview: "surface",
  },
  {
    group: "Control Strokes",
    title: "Radio card disabled",
    token: "--elevation-radio-card-disabled",
    usage: "Disabled radio card border-only treatment with no elevation.",
    preview: "surface",
  },
  {
    group: "Control Strokes",
    title: "Radio control",
    token: "--elevation-radio-control",
    usage: "Radio control border stroke plus shared component elevation.",
    preview: "thumb",
  },
  {
    group: "Control Strokes",
    title: "Date time input",
    token: "--elevation-date-time-input",
    usage: "Date picker time input border-only inset.",
    preview: "control",
  },
  {
    group: "Control Strokes",
    title: "Date month/year list",
    token: "--elevation-date-month-year-list",
    usage: "Month and year list inset border.",
    preview: "menu",
  },
  {
    group: "Overlay Surfaces",
    title: "Menu",
    token: "--elevation-menu",
    usage: "Menu surface stroke stacked with Figma elevation/04.",
    preview: "menu",
  },
  {
    group: "Overlay Surfaces",
    title: "Popover",
    token: "--elevation-popover",
    usage: "Popover surface stroke stacked with Figma elevation/04.",
    preview: "menu",
  },
  {
    group: "Overlay Surfaces",
    title: "Select menu",
    token: "--elevation-select-menu",
    usage: "Select dropdown menu stroke stacked with Figma elevation/04.",
    preview: "menu",
  },
  {
    group: "Overlay Surfaces",
    title: "Date surface",
    token: "--elevation-date-surface",
    usage: "Date picker popover surface stroke stacked with Figma elevation/04.",
    preview: "menu",
  },
  {
    group: "Overlay Surfaces",
    title: "Slider tooltip",
    token: "--elevation-slider-tooltip",
    usage: "Slider value tooltip using Figma elevation/04.",
    preview: "menu",
  },
  {
    group: "Slider",
    title: "Slider thumb",
    token: "--elevation-slider-thumb",
    usage: "Slider thumb using Figma elevation/03.",
    preview: "thumb",
  },
  {
    group: "Focus Strokes",
    title: "Component focus ring",
    token: "--elevation-component-focus-ring",
    usage: "The 3px focus halo at 40%, for controls that already own their border or surface. Buttons use the same 3px halo at 30%.",
    preview: "ring",
    aliases: [
      { token: "--elevation-button-focus", description: "Button focus ring: 3px at 30%, on every style including Danger." },
      { token: "--elevation-button-group-focus-ring", description: "Button group focus ring." },
      { token: "--elevation-pagination-focus", description: "Pagination focus alias." },
      { token: "--elevation-social-button-focus-ring", description: "Social button focus ring." },
      {
        token: "--elevation-progress-slider-thumb-focus",
        description: "Progress slider thumb focus ring.",
      },
    ],
  },
  {
    group: "Focus Strokes",
    title: "Component focus stroke",
    token: "--elevation-component-focus-stroke",
    usage: "A 1px focus line on the edge plus the 3px halo at 40%, for inputs, selects, textareas and borderless rows such as accordion triggers.",
    preview: "ring",
    aliases: [
      { token: "--elevation-input-focus-ring", description: "Input focus stroke." },
      { token: "--elevation-select-focus-ring", description: "Select trigger focus stroke." },
    ],
  },
  {
    group: "Focus Strokes",
    title: "Component focus outline",
    token: "--elevation-component-focus-outline",
    usage: "The 1px focus line just outside the box, then the 3px halo at 40%, for text links and tabs.",
    preview: "ring",
  },
  {
    group: "Focus Strokes",
    title: "Inset focus ring",
    token: "--elevation-component-focus-ring-inset",
    usage: "The 3px halo at 40% drawn inside the edge, for a tab panel that sits in a clipping card. Pair it with a 1px focus outline 4px inside.",
    preview: "ring",
  },
  {
    group: "Focus Strokes",
    title: "Invalid ring",
    token: "--elevation-component-danger-focus-ring",
    usage: "A red 3px halo that marks an invalid control. Focus itself is never red: Danger buttons use the regular focus ring.",
    preview: "ring",
    aliases: [
      { token: "--elevation-button-danger-focus", description: "Ring on an invalid (aria-invalid) button." },
    ],
  },
  {
    group: "Focus Strokes",
    title: "Danger focus stroke",
    token: "--elevation-component-danger-focus-stroke",
    usage: "A red 1px border plus a red 3px halo, for a select trigger in error while it has focus.",
    preview: "ring",
    aliases: [
      {
        token: "--elevation-select-danger-focus-ring",
        description: "Error select trigger focus stroke.",
      },
    ],
  },
  {
    group: "Focus Strokes",
    title: "Secondary button focus",
    token: "--elevation-button-secondary-focus",
    usage: "Secondary button focus state with border, surface lift, and shared focus ring.",
    preview: "ring",
  },
  {
    group: "Focus Strokes",
    title: "Button group focus",
    token: "--elevation-button-group-focus",
    usage: "Focused button group item with container stroke and shared focus ring.",
    preview: "ring",
  },
  {
    group: "Focus Strokes",
    title: "Slider thumb focus",
    token: "--elevation-slider-thumb-focus",
    usage: "Focused slider thumb with thumb elevation and focus ring.",
    preview: "ring",
  },
  {
    group: "Focus Strokes",
    title: "Social button focus",
    token: "--elevation-social-button-focus",
    usage: "Focused social button with the default social surface and shared focus ring.",
    preview: "ring",
  },
  {
    group: "Focus Strokes",
    title: "Checkbox focus",
    token: "--elevation-checkbox-focus",
    usage: "Focused checkbox control with the checkbox elevation and focus ring.",
    preview: "ring",
  },
  {
    group: "Focus Strokes",
    title: "Checkbox card focus",
    token: "--elevation-checkbox-card-focus",
    usage: "Focused checkbox card with border, surface elevation, and focus ring.",
    preview: "ring",
  },
] as const

export const noElevationAliases = [
  { token: "--elevation-avatar-badge", description: "Avatar badge." },
  { token: "--elevation-accordion-item", description: "Accordion item." },
  { token: "--elevation-badge", description: "Badge." },
] as const satisfies readonly ElevationAlias[]

const elevationCssTokenNames = Array.from(
  new Set([
    ...elevationFamilies.flatMap((elevation) => [
      elevation.token,
      ...(elevation.aliases || []).map((alias) => alias.token),
    ]),
    ...noElevationAliases.map((alias) => alias.token),
  ])
)
export const catalogCssTokenNames = Array.from(
  new Set([...collectCatalogTokenPaths().map(toCssCustomProperty), ...elevationCssTokenNames])
)

export function OverviewPage() {
  const { language } = React.useContext(AppearanceContext)
  const ar = language === "ar"
  // The landing page can link to a section before this lazy route has mounted.
  React.useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id.startsWith("overview-")) document.getElementById(id)?.scrollIntoView()
  }, [])

  // Overview is the public front door: maintainer tools never appear here.
  const overviewGroups = getVisibleNavGroups(false)
    .map((group) => ({
      title: group.title,
      items: group.pages
        .filter((page) => page !== "overview")
        .map(getNavItem),
    }))
    .filter((group) => group.items.length > 0)

  const lazyCounts = useLazyFoundationCounts()
  const counts = { ...foundationCounts, ...exampleCounts, ...lazyCounts }

  return (
    <section id="overview" className="pb-8">
      <ComponentPageHeader
        title="Overview"
        description="Arabic and English React components built on one set of tokens, with right-to-left support built in."
      />

      <DocsSection id="overview-installation" title="Build your first form">
        <div lang={language} className="grid min-w-0 overflow-hidden rounded-2xl border border-border md:grid-cols-2">
          <ol className="grid content-center gap-6 p-5 sm:p-7">
            {[
              ["#installation", ar ? "تثبيت المكوّنات" : "Follow the four installation steps",
                ar ? "جهّز مشروعك وأضف زرًا وحمّل ملف الأنماط." : "Set up Banhaten, add a button, load the CSS and try it."],
              [libraryHref, ar ? "فتح مكتبة فيجما" : "Start in Figma ↗",
                ar ? "اختر السمة الرمادية وحجم ٤٠ بكسل للحقول والأزرار." : "Start with Gray. Use 40 px fields and buttons for a standalone form."],
              ["#layout-form", ar ? "ضبط تخطيط النموذج" : "Size the form for a phone",
                ar ? "قارن الهوامش والمسافات على الهاتف والحاسوب." : "See how margins and spacing change from phone to desktop."],
            ].map(([href, title, note], i) => (
              <li key={href}>
                <a className="group flex items-start gap-3 rounded-md text-sm" href={href}
                  {...(href === libraryHref ? { target: "_blank", rel: "noreferrer" } : {})}>
                  <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold">{i + 1}</span>
                  <span>
                    <span className="block font-semibold group-hover:underline">{title}</span>
                    <span className="mt-1 block text-muted-foreground">{note}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <div className="grid min-w-0 items-center bg-muted/50 p-5 sm:p-7">
            <FirstForm />
          </div>
        </div>
      </DocsSection>

      {overviewGroups.map((group) => (
        <OverviewLinkGrid
          key={group.title}
          // Foundation and the documented groups; galleries (Templates, Demos) have no line.
          counts={
            group.title === "Foundation" || group.items.some((item) => item.id in exampleCounts)
              ? counts
              : undefined
          }
          items={group.items}
          title={group.title}
        />
      ))}
    </section>
  )
}

function plural(count: number, noun: string) {
  return `${count} ${noun}${count === 1 ? "" : "s"}`
}

const numberTokenPaths = Object.keys(tokenCatalog.tokens.numbers)
function countNumberTokens(prefix: string) {
  return numberTokenPaths.filter((path) => path.startsWith(prefix)).length
}

/** What each Foundation page shows, counted from the same sources the pages read. */
const foundationCounts: Partial<Record<PlaygroundPage, string>> = {
  installation: "Set up your first component",
  colors: plural(
    new Set([
      ...Object.keys(tokenCatalog.tokens.colorMode.light ?? {}),
      ...Object.keys(tokenCatalog.tokens.colorMode.dark ?? {}),
    ]).size,
    "color token"
  ),
  spacing: plural(countNumberTokens("space/"), "token"),
  layout: `${plural(countNumberTokens("width/"), "width")} · ${plural(countNumberTokens("breakpoint/"), "breakpoint")}`,
  opacity: plural(countNumberTokens("opacity/"), "token"),
  radius: plural(
    Object.keys(tokenCatalog.tokens.radius[tokenCatalog.modes.radius[0] ?? "default"] ?? {}).length,
    "token"
  ),
  elevation: plural(elevationFamilies.length, "token"),
  themes: plural(tokenCatalog.modes.theme.length, "theme"),
  typography: plural(typographyStyles.length, "style"),
  assets: plural(assetsManifest.assets.length, "image"),
}

/**
 * Examples on each component, pattern, AI and chart page. Examples are built
 * when a page renders, so the numbers live in page-example-counts.json and the
 * docs-consistency e2e test fails, with the new number, when a page drifts.
 */
const exampleCounts: Partial<Record<PlaygroundPage, string>> = Object.fromEntries(
  Object.entries(pageExampleCounts as Record<string, number>).map(([page, count]) => [
    page,
    plural(count, "example"),
  ])
)

/**
 * Icons and Changelog are counted from their own (heavier) page chunks, so
 * those load after the Overview paints instead of with it.
 */
function useLazyFoundationCounts() {
  const [counts, setCounts] = React.useState<Partial<Record<PlaygroundPage, string>>>({})

  React.useEffect(() => {
    let cancelled = false
    Promise.all([import("./icons-page"), import("./changelog-page")])
      .then(([icons, changelog]) => {
        if (cancelled) return
        setCounts({
          changelog: plural(changelog.releaseCount, "release"),
          icons: plural(icons.iconCount, "icon"),
        })
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  return counts
}

function OverviewLinkGrid({
  counts,
  items,
  title,
}: {
  /** One line under each card, such as "235 color tokens" or "19 examples". */
  counts?: Partial<Record<PlaygroundPage, string>>
  items: { id: PlaygroundPage; label: string; href: string }[]
  title: string
}) {
  return (
    <DocsSection id={`overview-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} title={title}>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <a
            key={item.id}
            className="grid gap-0.5 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent"
            href={item.href}
          >
            <span className="text-sm font-semibold">{item.label}</span>
            {counts && (
              // A blank line holds the height until a lazily counted page reports in.
              <span className="text-xs text-muted-foreground">{counts[item.id] ?? " "}</span>
            )}
          </a>
        ))}
      </div>
    </DocsSection>
  )
}

export function getElevationPreviewClassName(preview: ElevationPreviewType) {
  const base =
    "grid place-items-center bg-[var(--bh-bg-grouped-surface)] text-[var(--bh-content-default)]"

  if (preview === "menu") {
    return `${base} h-20 w-28 rounded-[var(--bh-radius-lg-8)]`
  }

  if (preview === "thumb") {
    return `${base} size-12 rounded-[var(--bh-radius-full)]`
  }

  if (preview === "control" || preview === "ring") {
    return `${base} h-10 w-28 rounded-[var(--bh-control-default)]`
  }

  return `${base} h-16 w-24 rounded-[var(--bh-radius-lg-8)]`
}

function collectCatalogTokenPaths() {
  const groups: TokenGroup[] = [
    ...Object.values(tokenCatalog.tokens.colorMode),
    ...Object.values(tokenCatalog.tokens.theme),
    tokenCatalog.tokens.numbers,
    ...Object.values(tokenCatalog.tokens.radius),
  ]

  return groups.flatMap((group) => Object.keys(group))
}

export async function copyTextToClipboard(value: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value)
    return
  }

  const textarea = document.createElement("textarea")
  textarea.value = value
  textarea.setAttribute("readonly", "")
  textarea.style.position = "fixed"
  textarea.style.opacity = "0"
  document.body.append(textarea)
  textarea.select()
  document.execCommand("copy")
  textarea.remove()
}

function toCssCustomProperty(path: string) {
  return `--bh-${path.replace(/\//g, "-").replace(/\s+/g, "-")}`
}
