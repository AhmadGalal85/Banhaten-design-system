import * as React from "react"

import tokenCatalogJson from "../../../tokens/banhaten.tokens.json"
import { ToggleField } from "@/components/ui/toggle"
import {
  ComponentPageHeader,
  SectionHeader,
  parseShadowLayers,
} from "../playground/shared"
import {
  getNavItem,
  getVisibleNavGroups,
  type PlaygroundPage,
} from "./navigation"
import type { BrandTheme, RadiusMode, Theme } from "./types"
import {
  typographyGroups,
  typographyStyles,
  type TypographyStyle,
} from "../typography-spec"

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
type CatalogToken = {
  path: string
  type: TokenPrimitive["type"]
  value: string | number
  alias?: string | null
  cssVar: string
}
type ElevationPreviewType = "surface" | "control" | "ring" | "menu" | "thumb" | "none"
type ElevationAlias = {
  token: string
  description?: string
}
type ElevationFamily = {
  group: string
  title: string
  token: string
  usage: string
  preview: ElevationPreviewType
  aliases?: readonly ElevationAlias[]
}

const tokenCatalog = tokenCatalogJson as unknown as BanhatenTokenCatalog
const elevationFamilies: readonly ElevationFamily[] = [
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
    usage: "The 2px focus halo at 40%, for controls that already own their border or surface. Buttons use the same 2px halo at 30%.",
    preview: "ring",
    aliases: [
      { token: "--elevation-button-focus", description: "Button focus ring: 2px at 30%, on every style including Danger." },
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
    usage: "A 1px focus line on the edge plus the 2px halo at 40%, for inputs, selects, textareas and borderless rows such as accordion triggers.",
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
    usage: "The 1px focus line just outside the box, then the 2px halo at 40%, for text links and tabs.",
    preview: "ring",
  },
  {
    group: "Focus Strokes",
    title: "Inset focus ring",
    token: "--elevation-component-focus-ring-inset",
    usage: "The 2px halo at 40% drawn inside the edge, for a tab panel that sits in a clipping card. Pair it with a 1px focus outline 3px inside.",
    preview: "ring",
  },
  {
    group: "Focus Strokes",
    title: "Invalid ring",
    token: "--elevation-component-danger-focus-ring",
    usage: "A red 2px halo that marks an invalid control. Focus itself is never red: Danger buttons use the regular focus ring.",
    preview: "ring",
    aliases: [
      { token: "--elevation-button-danger-focus", description: "Ring on an invalid (aria-invalid) button." },
    ],
  },
  {
    group: "Focus Strokes",
    title: "Danger focus stroke",
    token: "--elevation-component-danger-focus-stroke",
    usage: "A red 1px border plus a red 2px halo, for a select trigger in error while it has focus.",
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

const noElevationAliases = [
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
  // Overview is the public front door: maintainer tools never appear here.
  const overviewGroups = getVisibleNavGroups(false)
    .map((group) => ({
      title: group.title,
      items: group.pages
        .filter((page) => page !== "overview")
        .map(getNavItem),
    }))
    .filter((group) => group.items.length > 0)

  return (
    <section id="overview" className="pb-8">
      <PageLead
        title="Banhaten Design System"
        description="Arabic and English-first React components built from one canonical token contract, with inherited RTL behavior, source installation, accessible interaction, and explicit launch-quality evidence."
      />

      <section className="border-b border-border py-8 first:pt-5">
        <SectionHeader
          title="Quick Start"
          description="Initialize a React project, install only the source components you need, then review changes safely before updating."
        />
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <pre className="overflow-x-auto rounded-md border border-border bg-card p-4 text-sm"><code>{`npx banhaten init\nnpx banhaten add button input select`}</code></pre>
          <div className="rounded-md border border-border bg-card p-4 text-sm leading-6 text-muted-foreground">
            <p><strong className="text-foreground">Token rule:</strong> distributable components consume Banhaten variables only.</p>
            <p className="mt-2"><strong className="text-foreground">Update rule:</strong> <code>banhaten diff</code> shows a unified diff and local edits require explicit <code>--force</code>.</p>
            <p className="mt-2"><strong className="text-foreground">Contrast rule:</strong> current color values are preserved and every failing combination is documented on Color Contrast.</p>
          </div>
        </div>
      </section>

      {overviewGroups.map((group) => (
        <OverviewLinkGrid key={group.title} title={group.title} items={group.items} />
      ))}
    </section>
  )
}

function OverviewLinkGrid({
  title,
  items,
}: {
  title: string
  items: { id: PlaygroundPage; label: string; href: string }[]
}) {
  return (
    <section className="border-b border-border py-8 first:pt-5 last:border-b-0">
      <SectionHeader
        title={title}
        description={`Open one of the ${title.toLowerCase()} for focused visual review.`}
      />
      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <a
            key={item.id}
            className="rounded-md border border-border bg-card p-4 text-sm font-semibold transition-colors hover:bg-accent"
            href={item.href}
          >
            {item.label}
          </a>
        ))}
      </div>
    </section>
  )
}

export function ColorsPage({
  activeMode,
  tokens,
}: {
  activeMode: Theme
  tokens: Record<string, string>
}) {
  const modes = tokenCatalog.modes.color
  const [query, setQuery] = React.useState("")
  const total = modes.reduce(
    (count, mode) =>
      count + Object.keys(tokenCatalog.tokens.colorMode[mode] || {}).length,
    0
  )
  const filteredTotal = modes.reduce(
    (count, mode) =>
      count + filterTokenEntries(tokenEntries(tokenCatalog.tokens.colorMode[mode] || {}), query).length,
    0
  )

  return (
    <section id="colors" className="pb-8">
      <ComponentPageHeader
        title="Colors"
        description="Semantic color-mode tokens rendered as swatches for every available light and dark mode."
      />

      <TokenSummaryGrid
        items={[
          ["Source", "Color mode.zip"],
          ["Modes", modes.join(", ")],
          [
            "Tokens",
            `${total} color values`,
          ],
        ]}
      />

      <TokenSearchField
        filteredCount={filteredTotal}
        query={query}
        totalCount={total}
        onQueryChange={setQuery}
      />

      <div className="mt-8 grid gap-10">
        {modes.map((mode) => {
          const entries = filterTokenEntries(
            tokenEntries(tokenCatalog.tokens.colorMode[mode] || {}),
            query
          )
          const groups = groupCatalogTokens(entries, (path) =>
            getTokenCategory(path)
          )

          return (
            <section
              key={mode}
              className="border-b border-border pb-10 last:border-b-0"
            >
              <TokenModeHeader
                active={mode === activeMode}
                count={entries.length}
                label={mode}
                title={`${titleCase(mode)} Mode`}
              />

              <div className="mt-6 grid gap-8">
                {groups.map((group) => (
                  <CatalogTokenGroup
                    key={`${mode}-${group.label}`}
                    count={group.tokens.length}
                    title={group.label}
                  >
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {group.tokens.map((token) => (
                        <ColorTokenCard
                          key={`${mode}-${token.path}`}
                          token={token}
                          tokens={tokens}
                        />
                      ))}
                    </div>
                  </CatalogTokenGroup>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </section>
  )
}

export function SpacingPage({ tokens }: { tokens: Record<string, string> }) {
  const [query, setQuery] = React.useState("")
  const allEntries = sortedNumericTokens(
    tokenEntries(tokenCatalog.tokens.numbers).filter((token) =>
      token.path.startsWith("space/")
    )
  )
  const entries = filterTokenEntries(allEntries, query)

  return (
    <section id="spacing" className="pb-8">
      <ComponentPageHeader
        title="Spacing"
        description="Number tokens from the spacing scale, shown as pixel values and proportional bars."
      />

      <TokenSummaryGrid
        items={[
          ["Source", "Numbers.zip"],
          ["Scale", `${allEntries.length} spacing steps`],
          ["Range", `${allEntries[0]?.value ?? 0}px - ${allEntries.at(-1)?.value ?? 0}px`],
        ]}
      />

      <TokenSearchField filteredCount={entries.length} query={query} totalCount={allEntries.length} onQueryChange={setQuery} />

      <div className="mt-8 grid gap-3">
        {entries.map((token) => (
          <SpacingTokenRow key={token.path} token={token} tokens={tokens} />
        ))}
      </div>
    </section>
  )
}

export function OpacityPage({ tokens }: { tokens: Record<string, string> }) {
  const [query, setQuery] = React.useState("")
  const allEntries = sortedNumericTokens(
    tokenEntries(tokenCatalog.tokens.numbers).filter((token) =>
      token.path.startsWith("opacity/")
    )
  )
  const entries = filterTokenEntries(allEntries, query)

  return (
    <section id="opacity" className="pb-8">
      <ComponentPageHeader
        title="Opacity"
        description="Number tokens from the opacity scale, rendered over a checkerboard so transparent steps are easy to compare."
      />

      <TokenSummaryGrid
        items={[
          ["Source", "Numbers.zip"],
          ["Scale", `${allEntries.length} opacity steps`],
          ["Range", `${allEntries[0]?.value ?? 0}% - ${allEntries.at(-1)?.value ?? 0}%`],
        ]}
      />

      <TokenSearchField filteredCount={entries.length} query={query} totalCount={allEntries.length} onQueryChange={setQuery} />

      <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {entries.map((token) => (
          <OpacityTokenCard key={token.path} token={token} tokens={tokens} />
        ))}
      </div>
    </section>
  )
}

export function RadiusTokensPage({
  activeMode,
  tokens,
}: {
  activeMode: RadiusMode
  tokens: Record<string, string>
}) {
  const modes = tokenCatalog.modes.radius
  const [query, setQuery] = React.useState("")
  const total = modes.reduce(
    (count, mode) => count + Object.keys(tokenCatalog.tokens.radius[mode] || {}).length,
    0
  )
  const filteredTotal = modes.reduce(
    (count, mode) =>
      count + filterTokenEntries(tokenEntries(tokenCatalog.tokens.radius[mode] || {}), query).length,
    0
  )

  return (
    <section id="radius" className="pb-8">
      <ComponentPageHeader
        title="Radius"
        description="Radius token modes for default, rounded, and sharp geometry, including component control radii."
      />

      <TokenSummaryGrid
        items={[
          ["Source", "Radius.zip"],
          ["Modes", modes.join(", ")],
          ["Active", activeMode],
        ]}
      />

      <TokenSearchField filteredCount={filteredTotal} query={query} totalCount={total} onQueryChange={setQuery} />

      <div className="mt-8 grid gap-10">
        {modes.map((mode) => {
          const entries = sortedNumericTokens(filterTokenEntries(
            tokenEntries(tokenCatalog.tokens.radius[mode] || {}),
            query
          ))
          const groups = groupCatalogTokens(entries, (path) =>
            getTokenCategory(path)
          )

          return (
            <section
              key={mode}
              className="border-b border-border pb-10 last:border-b-0"
            >
              <TokenModeHeader
                active={mode === activeMode}
                count={entries.length}
                label={mode}
                title={`${titleCase(mode)} Radius`}
              />

              <div className="mt-6 grid gap-8">
                {groups.map((group) => (
                  <CatalogTokenGroup
                    key={`${mode}-${group.label}`}
                    count={group.tokens.length}
                    title={group.label}
                  >
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                      {group.tokens.map((token) => (
                        <RadiusTokenCard
                          key={`${mode}-${token.path}`}
                          active={mode === activeMode}
                          token={token}
                          tokens={tokens}
                        />
                      ))}
                    </div>
                  </CatalogTokenGroup>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      <section className="pt-8">
        <SectionHeader
          title="Mode Comparison"
          description="The same radius paths compared across every mode."
        />
        <RadiusComparisonTable />
      </section>
    </section>
  )
}

export function ElevationPage({ tokens }: { tokens: Record<string, string> }) {
  const [query, setQuery] = React.useState("")
  const normalizedQuery = query.trim().toLowerCase()
  const filteredElevations = elevationFamilies.filter((elevation) =>
    [elevation.title, elevation.token, elevation.usage, ...(elevation.aliases || []).map((alias) => alias.token)]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery)
  )
  const filteredNoElevation = noElevationAliases.filter((alias) =>
    `${alias.token} ${alias.description || ""}`.toLowerCase().includes(normalizedQuery)
  )
  const groups = groupElevationFamilies(filteredElevations)
  const elevationCount = elevationFamilies.filter(
    (elevation) => elevation.group === "Elevation"
  ).length
  const aliasCount =
    elevationFamilies.reduce(
      (count, elevation) => count + (elevation.aliases?.length || 0),
      0
    ) + noElevationAliases.length

  return (
    <section id="elevation" className="pb-8">
      <ComponentPageHeader
        title="Elevation"
        description="The seven-level Figma elevation scale, plus semantic component elevation, strokes, and focus treatments."
      />

      <TokenSummaryGrid
        items={[
          ["Source", "registry/styles/globals.css"],
          ["Elevation", `${elevationCount} Figma levels`],
          ["Aliases", `${aliasCount} folded aliases`],
          ["Tokens", `${elevationCssTokenNames.length} documented vars`],
        ]}
      />

      <TokenSearchField
        filteredCount={filteredElevations.length + filteredNoElevation.length}
        query={query}
        totalCount={elevationFamilies.length + noElevationAliases.length}
        onQueryChange={setQuery}
      />

      <div className="mt-8 grid gap-8">
        {groups.map((group) => (
          <CatalogTokenGroup
            key={group.label}
            count={group.tokens.length}
            title={group.label}
          >
            <div className="grid gap-4 lg:grid-cols-2">
              {group.tokens.map((elevation) => (
                <ElevationFamilyCard
                  key={elevation.token}
                  elevation={elevation}
                  value={tokens[elevation.token]}
                  aliasValues={tokens}
                />
              ))}
            </div>
          </CatalogTokenGroup>
        ))}

        <CatalogTokenGroup
          count={filteredNoElevation.length}
          title="No Elevation"
        >
          <div className="grid gap-4 lg:grid-cols-3">
            {filteredNoElevation.map((alias) => (
              <NoElevationCard
                key={alias.token}
                alias={alias}
                value={tokens[alias.token]}
              />
            ))}
          </div>
        </CatalogTokenGroup>
      </div>
    </section>
  )
}

export function ThemesPage({
  activeTheme,
  tokens,
}: {
  activeTheme: BrandTheme
  tokens: Record<string, string>
}) {
  const modes = tokenCatalog.modes.theme
  const [query, setQuery] = React.useState("")
  const total = modes.reduce(
    (count, mode) => count + Object.keys(tokenCatalog.tokens.theme[mode] || {}).length,
    0
  )
  const filteredTotal = modes.reduce(
    (count, mode) =>
      count + filterTokenEntries(tokenEntries(tokenCatalog.tokens.theme[mode] || {}), query).length,
    0
  )

  return (
    <section id="themes" className="pb-8">
      <ComponentPageHeader
        title="Themes"
        description="Theme-level color primitives that feed semantic color modes and component aliases."
      />

      <TokenSummaryGrid
        items={[
          ["Source", "Theme.zip"],
          ["Themes", modes.join(", ")],
          ["Active", activeTheme],
        ]}
      />

      <TokenSearchField filteredCount={filteredTotal} query={query} totalCount={total} onQueryChange={setQuery} />

      <div className="mt-8 grid gap-10">
        {modes.map((mode) => {
          const entries = filterTokenEntries(
            tokenEntries(tokenCatalog.tokens.theme[mode] || {}),
            query
          )
          const groups = groupCatalogTokens(entries, getThemeColorCategory)

          return (
            <section
              key={mode}
              className="border-b border-border pb-10 last:border-b-0"
            >
              <TokenModeHeader
                active={mode === activeTheme}
                count={entries.length}
                label={mode}
                title={`${titleCase(mode)} Theme`}
              />

              <div className="mt-6 grid gap-8">
                {groups.map((group) => (
                  <CatalogTokenGroup
                    key={`${mode}-${group.label}`}
                    count={group.tokens.length}
                    title={group.label}
                  >
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {group.tokens.map((token) => (
                        <ColorTokenCard
                          key={`${mode}-${token.path}`}
                          token={token}
                          tokens={tokens}
                        />
                      ))}
                    </div>
                  </CatalogTokenGroup>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </section>
  )
}

function TokenSummaryGrid({ items }: { items: [string, string][] }) {
  return (
    <div className="grid gap-4 border-b border-border pb-6 md:grid-cols-3">
      {items.map(([label, value]) => (
        <TypographySummaryItem key={label} label={label} value={value} />
      ))}
    </div>
  )
}

function TokenSearchField({
  filteredCount,
  onQueryChange,
  query,
  totalCount,
}: {
  filteredCount: number
  onQueryChange: (query: string) => void
  query: string
  totalCount: number
}) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3 rounded-md border border-border bg-card p-3">
      <label className="min-w-[min(100%,20rem)] flex-1">
        <span className="sr-only">Search tokens</span>
        <input
          aria-label="Search tokens"
          className="h-9 w-full rounded-[var(--bh-control-default)] border border-border bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-[var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring)]"
          placeholder="Search by token, value, alias, or CSS variable"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </label>
      <p aria-live="polite" className="text-xs text-muted-foreground">
        {filteredCount} of {totalCount} tokens
      </p>
    </div>
  )
}

function TokenModeHeader({
  active,
  count,
  label,
  title,
}: {
  active: boolean
  count: number
  label: string
  title: string
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <SectionHeader
        title={title}
        description={`${count} tokens from the ${label} token mode.`}
      />
      {active && (
        <span className="rounded-sm bg-secondary px-2 py-1 text-xs font-medium">
          Active
        </span>
      )}
    </div>
  )
}

function CatalogTokenGroup({
  children,
  count,
  title,
}: {
  children: React.ReactNode
  count: number
  title: string
}) {
  return (
    <section>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold tracking-normal">{title}</h3>
        <span className="text-xs text-muted-foreground">{count} tokens</span>
      </div>
      <div className="mt-3">{children}</div>
    </section>
  )
}

function ColorTokenCard({
  token,
  tokens,
}: {
  token: CatalogToken
  tokens: Record<string, string>
}) {
  const value = String(token.value)
  const computedValue = tokens[token.cssVar]

  return (
    <article className="min-w-0 rounded-md border border-border bg-card p-3">
      <div className="grid grid-cols-[4rem_minmax(0,1fr)] gap-3">
        <ColorSwatch value={value} />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium" title={token.path}>
            {token.path}
          </p>
          <p className="mt-1 truncate text-xs text-muted-foreground" title={value}>
            {value}
          </p>
          {token.alias && (
            <p
              className="mt-1 truncate text-xs text-muted-foreground"
              title={token.alias}
            >
              {token.alias}
            </p>
          )}
        </div>
      </div>

      <TokenCssLine computedValue={computedValue} cssVar={token.cssVar} />
    </article>
  )
}

function ColorSwatch({ value }: { value: string }) {
  return (
    <div
      className="h-16 overflow-hidden rounded-md border border-border"
      style={checkerboardBackground}
    >
      <div className="h-full w-full" style={{ background: value }} />
    </div>
  )
}

function SpacingTokenRow({
  token,
  tokens,
}: {
  token: CatalogToken
  tokens: Record<string, string>
}) {
  const value = Number(token.value)
  const previewWidth = Math.max(1, Math.min(value, 384))

  return (
    <article className="grid gap-4 rounded-md border border-border bg-card p-4 lg:grid-cols-[13rem_minmax(0,1fr)_10rem] lg:items-center">
      <div className="min-w-0">
        <p className="truncate text-sm font-medium" title={token.path}>
          {token.path}
        </p>
        <TokenCssLine
          computedValue={tokens[token.cssVar]}
          cssVar={token.cssVar}
          compact
        />
      </div>

      <div className="min-w-0">
        <div className="h-10 rounded-md bg-muted p-2">
          <div
            className="h-full rounded-sm bg-primary"
            style={{ maxWidth: "100%", width: `${previewWidth}px` }}
          />
        </div>
      </div>

      <p className="text-sm font-semibold lg:text-end">{value}px</p>
    </article>
  )
}

function OpacityTokenCard({
  token,
  tokens,
}: {
  token: CatalogToken
  tokens: Record<string, string>
}) {
  const value = Number(token.value)
  const opacity = Math.max(0, Math.min(value / 100, 1))

  return (
    <article className="rounded-md border border-border bg-card p-3">
      <div
        className="relative h-20 overflow-hidden rounded-md border border-border"
        style={checkerboardBackground}
      >
        <div
          className="absolute inset-0 bg-primary"
          style={{ opacity }}
        />
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium" title={token.path}>
            {token.path}
          </p>
          <TokenCssLine
            computedValue={tokens[token.cssVar]}
            cssVar={token.cssVar}
            compact
          />
        </div>
        <p className="text-sm font-semibold">{value}%</p>
      </div>
    </article>
  )
}

function RadiusTokenCard({
  active,
  token,
  tokens,
}: {
  active: boolean
  token: CatalogToken
  tokens: Record<string, string>
}) {
  const value = Number(token.value)
  const radius = value >= 9999 ? "9999px" : `${value}px`

  return (
    <article className="rounded-md border border-border bg-card p-3">
      <div className="flex h-24 items-center justify-center rounded-md bg-muted">
        <div
          className="h-14 w-20 border border-primary bg-background shadow-[var(--elevation-02)]"
          style={{ borderRadius: radius }}
        />
      </div>
      <div className="mt-3 min-w-0">
        <p className="truncate text-sm font-medium" title={token.path}>
          {token.path}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {formatRadiusValue(value)}
        </p>
        <TokenCssLine
          computedValue={active ? tokens[token.cssVar] : undefined}
          cssVar={token.cssVar}
          compact
        />
      </div>
    </article>
  )
}

function RadiusComparisonTable() {
  const modes = tokenCatalog.modes.radius
  const tokenPaths = Object.keys(
    tokenCatalog.tokens.radius[tokenCatalog.modes.radius[0]] || {}
  )

  return (
    <div className="mt-5 overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Token</th>
              {modes.map((mode) => (
                <th key={mode}>{titleCase(mode)}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {tokenPaths.map((path) => (
              <tr key={path} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{path}</td>
                {modes.map((mode) => {
                  const value = tokenCatalog.tokens.radius[mode]?.[path]?.value
                  return (
                    <td key={`${mode}-${path}`}>
                      {formatRadiusValue(Number(value))}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function ElevationFamilyCard({
  aliasValues,
  elevation,
  value,
}: {
  aliasValues: Record<string, string>
  elevation: ElevationFamily
  value?: string
}) {
  const cssValue = value || "-"
  const layers = parseShadowLayers(cssValue)
  const layerLabel =
    cssValue === "none"
      ? "No layers"
      : isElevationAlias(cssValue)
        ? "Alias"
        : `${layers.length} ${layers.length === 1 ? "layer" : "layers"}`

  return (
    <article className="grid min-w-0 gap-4 rounded-md border border-border bg-card p-4">
      <div className="grid min-w-0 gap-4">
        <ElevationPreview preview={elevation.preview} token={elevation.token} />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-semibold">{elevation.title}</p>
              <code className="mt-1 block min-w-0 font-mono text-[11px] text-muted-foreground [overflow-wrap:anywhere]">
                {elevation.token}
              </code>
            </div>
            <span className="shrink-0 rounded-sm bg-secondary px-2 py-1 text-xs font-medium">
              {layerLabel}
            </span>
          </div>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {elevation.usage}
          </p>
        </div>
      </div>

      <div className="rounded-md bg-muted px-3 py-2 font-mono text-[11px] leading-5 text-muted-foreground [overflow-wrap:anywhere]">
        {cssValue}
      </div>
      <TokenCssLine computedValue={value} cssVar={elevation.token} compact />

      {elevation.aliases?.length ? (
        <div className="grid gap-2 border-t border-border pt-4">
          <p className="text-xs font-medium text-muted-foreground">
            Aliases
          </p>
          <div className="flex flex-wrap gap-2">
            {elevation.aliases.map((alias) => (
              <ElevationAliasChip
                alias={alias}
                key={alias.token}
                value={aliasValues[alias.token]}
              />
            ))}
          </div>
        </div>
      ) : null}
    </article>
  )
}

function ElevationAliasChip({
  alias,
  value,
}: {
  alias: ElevationAlias
  value?: string
}) {
  return (
    <span
      className="inline-flex min-w-0 max-w-full items-center gap-2 rounded-sm border border-border bg-background px-2 py-1 text-xs"
      title={alias.description ? `${alias.token}: ${alias.description}` : alias.token}
    >
      <code className="min-w-0 font-mono [overflow-wrap:anywhere]">
        {alias.token}
      </code>
      {value && isElevationAlias(value) ? (
        <span className="shrink-0 text-muted-foreground">alias</span>
      ) : null}
    </span>
  )
}

function NoElevationCard({
  alias,
  value,
}: {
  alias: ElevationAlias
  value?: string
}) {
  return (
    <article className="grid min-w-0 gap-4 rounded-md border border-border bg-card p-4">
      <ElevationPreview preview="none" token={alias.token} />
      <div className="min-w-0">
        <p className="text-sm font-semibold">{alias.description}</p>
        <code className="mt-1 block font-mono text-[11px] text-muted-foreground [overflow-wrap:anywhere]">
          {alias.token}
        </code>
      </div>
      <div className="rounded-md bg-muted px-3 py-2 font-mono text-[11px] leading-5 text-muted-foreground [overflow-wrap:anywhere]">
        {value || "-"}
      </div>
      <TokenCssLine computedValue={value} cssVar={alias.token} compact />
    </article>
  )
}

function ElevationPreview({
  preview,
  token,
}: {
  preview: ElevationPreviewType
  token: string
}) {
  const previewStyle: React.CSSProperties = {
    boxShadow: `var(${token})`,
  }

  return (
    <div className="flex h-32 w-full shrink-0 items-center justify-center rounded-md bg-[var(--bh-bg-grouped)] p-8">
      <div
        aria-hidden="true"
        className={getElevationPreviewClassName(preview)}
        style={previewStyle}
      >
        {preview === "none" ? (
          <span className="text-xs font-medium text-muted-foreground">None</span>
        ) : null}
      </div>
    </div>
  )
}

function getElevationPreviewClassName(preview: ElevationPreviewType) {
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

function groupElevationFamilies(families: readonly ElevationFamily[] = elevationFamilies) {
  const grouped = new Map<string, ElevationFamily[]>()

  families.forEach((elevation) => {
    grouped.set(elevation.group, [...(grouped.get(elevation.group) || []), elevation])
  })

  return Array.from(grouped, ([label, groupTokens]) => ({
    label,
    tokens: groupTokens,
  }))
}

function isElevationAlias(value: string) {
  return /^var\(--elevation-[^)]+\)$/.test(value)
}

function TokenCssLine({
  compact = false,
  computedValue,
  cssVar,
}: {
  compact?: boolean
  computedValue?: string
  cssVar: string
}) {
  const [copied, setCopied] = React.useState(false)

  async function handleCopy() {
    await copyTextToClipboard(`var(${cssVar})`)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div
      className={
        compact ? "mt-1 min-w-0 text-xs" : "mt-3 grid min-w-0 gap-1 text-xs"
      }
    >
      <div className="flex min-w-0 items-center gap-2">
        <code className="min-w-0 flex-1 truncate text-muted-foreground" title={cssVar}>
          {cssVar}
        </code>
        <button
          aria-label={`Copy var(${cssVar})`}
          className="shrink-0 rounded-[var(--bh-control-default)] px-2 py-1 font-medium text-[var(--bh-content-brand-default)] outline-none hover:bg-accent focus-visible:shadow-[var(--elevation-button-focus)]"
          type="button"
          onClick={handleCopy}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      {computedValue && (
        <p className="truncate text-muted-foreground" title={computedValue}>
          CSS {computedValue}
        </p>
      )}
      <p className="truncate text-muted-foreground" title={`var(${cssVar})`}>
        Use <code>var({cssVar})</code>
      </p>
    </div>
  )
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

function tokenEntries(group: TokenGroup): CatalogToken[] {
  return Object.entries(group).map(([path, token]) => ({
    path,
    type: token.type,
    value: token.value,
    alias: token.alias,
    cssVar: toCssCustomProperty(path),
  }))
}

function filterTokenEntries(entries: CatalogToken[], query: string) {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return entries

  return entries.filter((token) =>
    [token.path, token.cssVar, token.value, token.alias]
      .filter((value) => value !== undefined && value !== null)
      .join(" ")
      .toLowerCase()
      .includes(normalized)
  )
}

async function copyTextToClipboard(value: string) {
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

function groupCatalogTokens(
  entries: CatalogToken[],
  getCategory: (path: string) => string
) {
  const grouped = new Map<string, CatalogToken[]>()

  entries.forEach((entry) => {
    const category = getCategory(entry.path)
    grouped.set(category, [...(grouped.get(category) || []), entry])
  })

  return Array.from(grouped, ([label, groupTokens]) => ({
    label,
    tokens: groupTokens,
  }))
}

function sortedNumericTokens(entries: CatalogToken[]) {
  return [...entries].sort((a, b) => Number(a.value) - Number(b.value))
}

function getTokenCategory(path: string) {
  return path.split("/")[0] || "tokens"
}

function getThemeColorCategory(path: string) {
  const parts = path.split("/")

  if (parts[0] === "colors" && parts[1]) {
    return `${parts[0]}/${parts[1]}`
  }

  return parts[0] || "theme"
}

function toCssCustomProperty(path: string) {
  return `--bh-${path.replace(/\//g, "-").replace(/\s+/g, "-")}`
}

function titleCase(value: string) {
  return value
    .split(/[\s-]+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

function formatRadiusValue(value: number) {
  if (!Number.isFinite(value)) {
    return "-"
  }

  return value >= 9999 ? "full" : `${value}px`
}

const checkerboardBackground: React.CSSProperties = {
  backgroundColor: "var(--background)",
  backgroundImage:
    "linear-gradient(45deg, var(--muted) 25%, transparent 25%), linear-gradient(-45deg, var(--muted) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--muted) 75%), linear-gradient(-45deg, transparent 75%, var(--muted) 75%)",
  backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0",
  backgroundSize: "16px 16px",
}

const typographyRhythmOverlayStyle: React.CSSProperties = {
  backgroundImage:
    "repeating-linear-gradient(to bottom, color-mix(in srgb, var(--bh-border-subtle) 70%, transparent) 0 1px, transparent 1px 4px), repeating-linear-gradient(to bottom, color-mix(in srgb, var(--bh-border-focus) 45%, transparent) 0 1px, transparent 1px 24px)",
}

export function TypographyPage({ tokens }: { tokens: Record<string, string> }) {
  const baseStyle =
    typographyStyles.find((style) => style.isBase) || typographyStyles[0]

  return (
    <section id="typography" className="pb-8">
      <ComponentPageHeader
        title="Typography"
        description="The complete Banhaten text-style ramp pulled from the Figma local text styles: Display, Heading, and Body."
      />

      <div className="grid gap-4 border-b border-border pb-6 md:grid-cols-3">
        <TypographySummaryItem label="Source" value="Figma local text styles" />
        <TypographySummaryItem
          label="Styles"
          value={`${typographyStyles.length} approved styles`}
        />
        <TypographySummaryItem
          label="Base"
          value={`${baseStyle.figmaName} - ${baseStyle.fontSize}px / ${baseStyle.lineHeight}px`}
        />
      </div>

      <TypographyRhythmLab />

      <div className="grid gap-10 pt-8">
        {typographyGroups.map((group) => {
          const groupStyles = typographyStyles.filter(
            (style) => style.group === group
          )

          return (
            <section key={group} className="border-b border-border pb-8 last:border-b-0">
              <SectionHeader
                title={group}
                description={`${groupStyles.length} ${group.toLowerCase()} text styles rendered with their Banhaten typography tokens.`}
              />

              <div className="mt-5 grid gap-4">
                {groupStyles.map((style) => (
                  <TypographyStyleCard
                    key={style.id}
                    style={style}
                    tokens={tokens}
                  />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </section>
  )
}

const rhythmSamples = [
  {
    title: "Account setup",
    body: "Invite the team, confirm default roles, and keep helper copy aligned to the same baseline rhythm.",
  },
  {
    title: "Invoice review",
    body: "Use the grid to spot spacing that feels too tight before the component reaches a production screen.",
  },
]

function TypographyRhythmLab() {
  const [showGrid, setShowGrid] = React.useState(false)

  return (
    <section className="border-b border-border py-8">
      <div className="flex flex-col gap-[var(--bh-space-4xl-20)] lg:flex-row lg:items-start lg:justify-between">
        <SectionHeader
          title="Vertical Rhythm"
          description="Preview real typography tokens against a baseline overlay while checking headings, body copy, and repeated text blocks."
        />
        <ToggleField
          checked={showGrid}
          className="w-full rounded-md border border-border bg-card p-[var(--bh-space-3xl-16)] shadow-[var(--elevation-component-default)] lg:w-[18rem]"
          controlPosition="end"
          description="Show baseline overlay"
          label="Vertical grid"
          onCheckedChange={setShowGrid}
          showIcon
        />
      </div>

      <div className="mt-[var(--bh-space-5xl-24)] overflow-hidden rounded-md border border-border bg-card shadow-[var(--elevation-component-default)]">
        <div className="relative isolate">
          {showGrid ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
              data-typography-rhythm-grid="true"
              style={typographyRhythmOverlayStyle}
            />
          ) : null}

          <div className="relative z-10 grid gap-[var(--bh-space-5xl-24)] p-[var(--bh-space-5xl-24)] lg:grid-cols-[minmax(0,1fr)_18rem]">
            <div className="min-w-0">
              <p
                className="m-0 text-[var(--bh-content-subtle)]"
                style={getTypographyTokenStyle("--bh-text-body-sm-medium")}
              >
                Typography inspection
              </p>
              <h3
                className="m-0 mt-[var(--bh-space-md-8)] text-[var(--bh-content-default)]"
                style={getTypographyTokenStyle("--bh-text-heading-md-semibold")}
              >
                Test readable product copy on the rhythm grid
              </h3>
              <p
                className="m-0 mt-[var(--bh-space-3xl-16)] max-w-[42rem] text-[var(--bh-content-subtle)]"
                style={getTypographyTokenStyle("--bh-text-body-md-regular")}
              >
                The title, subtitle, and supporting paragraphs use Banhaten
                typography tokens with token spacing between each element. Turn
                the grid on to inspect whether the vertical flow feels steady.
              </p>
            </div>

            <div className="grid gap-[var(--bh-space-3xl-16)]">
              {rhythmSamples.map((sample) => (
                <article
                  key={sample.title}
                  className="min-w-0 rounded-md border border-border bg-[var(--bh-bg-subtle)] p-[var(--bh-space-3xl-16)]"
                >
                  <h4
                    className="m-0 text-[var(--bh-content-default)]"
                    style={getTypographyTokenStyle("--bh-text-heading-sm-semibold")}
                  >
                    {sample.title}
                  </h4>
                  <p
                    className="m-0 mt-[var(--bh-space-md-8)] text-[var(--bh-content-subtle)]"
                    style={getTypographyTokenStyle("--bh-text-body-sm-regular")}
                  >
                    {sample.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TypographySummaryItem({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-medium uppercase text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 truncate text-sm font-semibold" title={value}>
        {value}
      </p>
    </div>
  )
}

function TypographyStyleCard({
  style,
  tokens,
}: {
  style: TypographyStyle
  tokens: Record<string, string>
}) {
  const values = [
    ["Font", `${style.fontFamily} ${style.fontStyle}`],
    ["Weight", `${tokenValue(tokens, style.token, "font-weight")}`],
    [
      "Size / line",
      `${tokenValue(tokens, style.token, "font-size")} / ${tokenValue(
        tokens,
        style.token,
        "line-height"
      )}`,
    ],
    [
      "Letter",
      `${style.letterSpacing.figma} Figma - ${tokenValue(
        tokens,
        style.token,
        "letter-spacing"
      )} CSS`,
    ],
    ["Decoration", style.textDecoration],
    ["Token", style.token],
  ]

  return (
    <article className="rounded-md border border-border bg-card p-4">
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold">{style.figmaName}</h3>
            {style.isBase && (
              <span className="rounded-sm bg-secondary px-1.5 py-0.5 text-xs font-medium">
                Base
              </span>
            )}
          </div>

          <div className="mt-4 overflow-x-auto overflow-y-hidden pb-2">
            <p
              data-typography-style={style.id}
              className="inline-block min-w-max max-w-none text-foreground"
              style={getTypographyPreviewStyle(style)}
            >
              {style.sample}
            </p>
          </div>
        </div>

        <div className="grid gap-2 self-start text-xs">
          {values.map(([label, value]) => (
            <div
              key={label}
              className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3"
            >
              <span className="font-medium">{label}</span>
              <span className="truncate text-muted-foreground" title={value}>
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

function getTypographyPreviewStyle(style: TypographyStyle): React.CSSProperties {
  return {
    fontFamily: "var(--bh-font-family)",
    fontSize: `var(${style.token}-font-size)`,
    fontWeight: `var(${style.token}-font-weight)`,
    letterSpacing: `var(${style.token}-letter-spacing)`,
    lineHeight: `var(${style.token}-line-height)`,
    textDecorationLine:
      style.textDecoration === "underline" ? "underline" : "none",
  }
}

function getTypographyTokenStyle(token: string): React.CSSProperties {
  return {
    fontFamily: "var(--bh-font-family)",
    fontSize: `var(${token}-font-size)`,
    fontWeight: `var(${token}-font-weight)`,
    letterSpacing: `var(${token}-letter-spacing)`,
    lineHeight: `var(${token}-line-height)`,
  }
}

function tokenValue(
  tokens: Record<string, string>,
  token: string,
  suffix: "font-size" | "line-height" | "letter-spacing" | "font-weight"
) {
  return tokens[`${token}-${suffix}`] || "-"
}

function PageLead({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="mb-7 max-w-3xl">
      <h2 className="text-2xl font-semibold tracking-normal">{title}</h2>
      <p dir="auto" className="mt-2 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  )
}
