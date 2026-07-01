import * as React from "react"

import tokenCatalogJson from "../../../tokens/banhaten.tokens.json"
import { ToggleField } from "@/components/ui/toggle"
import {
  ComponentPageHeader,
  SectionHeader,
  parseShadowLayers,
} from "../playground/shared"
import {
  navItems,
  pageIcons,
  tokenPageIds,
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
type ShadowPreviewType = "surface" | "control" | "ring" | "menu" | "thumb" | "none"
type ShadowAlias = {
  token: string
  description?: string
}
type ShadowFamily = {
  group: string
  title: string
  token: string
  usage: string
  preview: ShadowPreviewType
  aliases?: readonly ShadowAlias[]
}

const tokenCatalog = tokenCatalogJson as unknown as BanhatenTokenCatalog
const shadowFamilies: readonly ShadowFamily[] = [
  {
    group: "General Shadow Scale",
    title: "Extra small",
    token: "--shadow-xs",
    usage: "Small standalone elevation step for compact raised details.",
    preview: "surface",
  },
  {
    group: "General Shadow Scale",
    title: "Small",
    token: "--shadow-sm",
    usage: "Low elevation for quiet surfaces that need more separation than extra small.",
    preview: "surface",
  },
  {
    group: "General Shadow Scale",
    title: "Medium",
    token: "--shadow-md",
    usage: "Shared overlay elevation used by compact floating surfaces and tooltips.",
    preview: "surface",
  },
  {
    group: "General Shadow Scale",
    title: "Large",
    token: "--shadow-lg",
    usage: "Stronger elevation for prominent layered surfaces.",
    preview: "surface",
  },
  {
    group: "General Shadow Scale",
    title: "Extra large",
    token: "--shadow-xl",
    usage: "Highest general elevation step for the most prominent floating surfaces.",
    preview: "surface",
  },
  {
    group: "Component Shadows",
    title: "Component default",
    token: "--shadow-component-default",
    usage: "Default component surface shadow for cards, panels, handles, and composed shells.",
    preview: "surface",
    aliases: [
      {
        token: "--shadow-radio-card-surface",
        description: "Radio card surface alias.",
      },
    ],
  },
  {
    group: "Component Shadows",
    title: "Component raised",
    token: "--shadow-component-raised",
    usage: "Raised control shadow with inset affordance and compact drop lift.",
    preview: "control",
    aliases: [
      { token: "--shadow-button-raised", description: "Filled button raised surface." },
      { token: "--shadow-button", description: "Base button alias." },
      { token: "--shadow-button-hover", description: "Button hover alias." },
      { token: "--shadow-button-active", description: "Button active alias." },
      { token: "--shadow-pagination-active", description: "Active pagination item." },
    ],
  },
  {
    group: "Component Shadows",
    title: "Component surface",
    token: "--shadow-component-surface",
    usage: "Shared pressed-surface lift for secondary and outlined control treatments.",
    preview: "control",
    aliases: [
      { token: "--shadow-button-surface", description: "Secondary button surface lift." },
    ],
  },
  {
    group: "Component Shadows",
    title: "Soft inset",
    token: "--shadow-button-soft",
    usage: "Soft control inset treatment with no visible drop lift.",
    preview: "control",
    aliases: [
      { token: "--shadow-pagination-control", description: "Pagination control alias." },
    ],
  },
  {
    group: "Control Strokes",
    title: "Secondary button",
    token: "--shadow-button-secondary",
    usage: "Secondary button border stroke stacked with the shared surface shadow.",
    preview: "control",
  },
  {
    group: "Control Strokes",
    title: "Button group",
    token: "--shadow-button-group",
    usage: "Connected button group container stroke plus shared component elevation.",
    preview: "control",
  },
  {
    group: "Control Strokes",
    title: "Social button",
    token: "--shadow-social-button",
    usage: "Social sign-in button stroke plus shared component elevation.",
    preview: "control",
  },
  {
    group: "Control Strokes",
    title: "Input",
    token: "--shadow-input",
    usage: "Input border stroke stacked above shared component elevation.",
    preview: "control",
  },
  {
    group: "Control Strokes",
    title: "Textarea",
    token: "--shadow-textarea",
    usage: "Textarea border stroke stacked above shared component elevation.",
    preview: "surface",
  },
  {
    group: "Control Strokes",
    title: "Select trigger",
    token: "--shadow-select-trigger",
    usage: "Select trigger border stroke plus shared component elevation.",
    preview: "control",
  },
  {
    group: "Control Strokes",
    title: "Select checkbox",
    token: "--shadow-select-checkbox",
    usage: "Select menu checkbox stroke plus shared component elevation.",
    preview: "thumb",
  },
  {
    group: "Control Strokes",
    title: "Checkbox control",
    token: "--shadow-checkbox-control",
    usage: "Checkbox control stroke plus shared component elevation.",
    preview: "thumb",
    aliases: [
      { token: "--shadow-checkbox", description: "Checkbox root alias." },
    ],
  },
  {
    group: "Control Strokes",
    title: "Checkbox card",
    token: "--shadow-checkbox-card",
    usage: "Checkbox card border stroke stacked above shared component elevation.",
    preview: "surface",
  },
  {
    group: "Control Strokes",
    title: "Radio card",
    token: "--shadow-radio-card",
    usage: "Radio card border stroke stacked above the default component surface.",
    preview: "surface",
  },
  {
    group: "Control Strokes",
    title: "Radio card disabled",
    token: "--shadow-radio-card-disabled",
    usage: "Disabled radio card border-only treatment with no elevation.",
    preview: "surface",
  },
  {
    group: "Control Strokes",
    title: "Radio control",
    token: "--shadow-radio-control",
    usage: "Radio control border stroke plus shared component elevation.",
    preview: "thumb",
  },
  {
    group: "Control Strokes",
    title: "Date time input",
    token: "--shadow-date-time-input",
    usage: "Date picker time input border-only inset.",
    preview: "control",
  },
  {
    group: "Control Strokes",
    title: "Date month/year list",
    token: "--shadow-date-month-year-list",
    usage: "Month and year list inset border.",
    preview: "menu",
  },
  {
    group: "Overlay Surfaces",
    title: "Menu",
    token: "--shadow-menu",
    usage: "Menu surface stroke plus shared component elevation.",
    preview: "menu",
  },
  {
    group: "Overlay Surfaces",
    title: "Popover",
    token: "--shadow-popover",
    usage: "Popover surface stroke plus shared component elevation.",
    preview: "menu",
  },
  {
    group: "Overlay Surfaces",
    title: "Select menu",
    token: "--shadow-select-menu",
    usage: "Select dropdown menu stroke plus shared component elevation.",
    preview: "menu",
  },
  {
    group: "Overlay Surfaces",
    title: "Date surface",
    token: "--shadow-date-surface",
    usage: "Date picker popover surface stroke stacked with medium overlay elevation.",
    preview: "menu",
  },
  {
    group: "Overlay Surfaces",
    title: "Slider tooltip",
    token: "--shadow-slider-tooltip",
    usage: "Slider value tooltip elevation using the medium general scale.",
    preview: "menu",
  },
  {
    group: "Slider",
    title: "Slider thumb",
    token: "--shadow-slider-thumb",
    usage: "Slider thumb drop shadow.",
    preview: "thumb",
  },
  {
    group: "Focus Strokes",
    title: "Component focus ring",
    token: "--shadow-component-focus-ring",
    usage: "Shared ring-only focus treatment for controls that already own their border or surface.",
    preview: "ring",
    aliases: [
      { token: "--shadow-button-focus", description: "Button focus ring." },
      { token: "--shadow-button-group-focus-ring", description: "Button group focus ring." },
      { token: "--shadow-pagination-focus", description: "Pagination focus alias." },
      { token: "--shadow-social-button-focus-ring", description: "Social button focus ring." },
      {
        token: "--shadow-progress-slider-thumb-focus",
        description: "Progress slider thumb focus ring.",
      },
    ],
  },
  {
    group: "Focus Strokes",
    title: "Component focus stroke",
    token: "--shadow-component-focus-stroke",
    usage: "Shared 1px focus outline plus adjacent outer focus ring for field-like components.",
    preview: "ring",
    aliases: [
      { token: "--shadow-input-focus-ring", description: "Input focus stroke." },
      { token: "--shadow-select-focus-ring", description: "Select trigger focus stroke." },
    ],
  },
  {
    group: "Focus Strokes",
    title: "Danger focus ring",
    token: "--shadow-component-danger-focus-ring",
    usage: "Danger action focus ring.",
    preview: "ring",
    aliases: [
      { token: "--shadow-button-danger-focus", description: "Danger button focus ring." },
    ],
  },
  {
    group: "Focus Strokes",
    title: "Danger focus stroke",
    token: "--shadow-component-danger-focus-stroke",
    usage: "Danger 1px focus outline plus adjacent outer focus ring for field-like components.",
    preview: "ring",
    aliases: [
      {
        token: "--shadow-select-danger-focus-ring",
        description: "Error select trigger focus stroke.",
      },
    ],
  },
  {
    group: "Focus Strokes",
    title: "Secondary button focus",
    token: "--shadow-button-secondary-focus",
    usage: "Secondary button focus state with border, surface lift, and shared focus ring.",
    preview: "ring",
  },
  {
    group: "Focus Strokes",
    title: "Button group focus",
    token: "--shadow-button-group-focus",
    usage: "Focused button group item with container stroke and shared focus ring.",
    preview: "ring",
  },
  {
    group: "Focus Strokes",
    title: "Slider thumb focus",
    token: "--shadow-slider-thumb-focus",
    usage: "Focused slider thumb with thumb shadow and focus ring.",
    preview: "ring",
  },
  {
    group: "Focus Strokes",
    title: "Social button focus",
    token: "--shadow-social-button-focus",
    usage: "Focused social button with the default social surface and shared focus ring.",
    preview: "ring",
  },
  {
    group: "Focus Strokes",
    title: "Checkbox focus",
    token: "--shadow-checkbox-focus",
    usage: "Focused checkbox control with the checkbox shadow and focus ring.",
    preview: "ring",
  },
  {
    group: "Focus Strokes",
    title: "Checkbox card focus",
    token: "--shadow-checkbox-card-focus",
    usage: "Focused checkbox card with border, surface elevation, and focus ring.",
    preview: "ring",
  },
] as const

const noElevationShadowAliases = [
  { token: "--shadow-avatar-badge", description: "Avatar badge." },
  { token: "--shadow-accordion-item", description: "Accordion item." },
  { token: "--shadow-badge", description: "Badge." },
] as const satisfies readonly ShadowAlias[]

const shadowCssTokenNames = Array.from(
  new Set([
    ...shadowFamilies.flatMap((shadow) => [
      shadow.token,
      ...(shadow.aliases || []).map((alias) => alias.token),
    ]),
    ...noElevationShadowAliases.map((alias) => alias.token),
  ])
)
export const catalogCssTokenNames = Array.from(
  new Set([...collectCatalogTokenPaths().map(toCssCustomProperty), ...shadowCssTokenNames])
)

export function OverviewPage() {
  const tokenPages = navItems.filter((item) => tokenPageIds.has(item.id))
  const componentPages = navItems.filter(
    (item) => item.id !== "overview" && !tokenPageIds.has(item.id)
  )

  return (
    <section id="overview" className="pb-8">
      <PageLead
        title="Playground Pages"
        description="Dedicated inspection pages for Banhaten tokens and components, with visual previews, raw token values, and computed CSS readouts."
      />

      <OverviewLinkGrid title="Token Pages" items={tokenPages} />
      <OverviewLinkGrid title="Component Pages" items={componentPages} />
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
            className="group rounded-md border border-border bg-card p-4 transition-colors hover:bg-accent"
            href={item.href}
          >
            <span className="flex items-center gap-2 text-sm font-semibold">
              {React.createElement(pageIcons[item.id], {
                "aria-hidden": true,
                className:
                  "size-4 text-muted-foreground transition-colors group-hover:text-foreground",
              })}
              {item.label}
            </span>
            <span className="mt-2 block text-sm leading-6 text-muted-foreground">
              Open the focused {item.label.toLowerCase()} review surface.
            </span>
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
            `${modes.reduce(
              (count, mode) =>
                count + Object.keys(tokenCatalog.tokens.colorMode[mode] || {}).length,
              0
            )} color values`,
          ],
        ]}
      />

      <div className="mt-8 grid gap-10">
        {modes.map((mode) => {
          const entries = tokenEntries(tokenCatalog.tokens.colorMode[mode] || {})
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
  const entries = sortedNumericTokens(
    tokenEntries(tokenCatalog.tokens.numbers).filter((token) =>
      token.path.startsWith("space/")
    )
  )

  return (
    <section id="spacing" className="pb-8">
      <ComponentPageHeader
        title="Spacing"
        description="Number tokens from the spacing scale, shown as pixel values and proportional bars."
      />

      <TokenSummaryGrid
        items={[
          ["Source", "Numbers.zip"],
          ["Scale", `${entries.length} spacing steps`],
          ["Range", `${entries[0]?.value ?? 0}px - ${entries.at(-1)?.value ?? 0}px`],
        ]}
      />

      <div className="mt-8 grid gap-3">
        {entries.map((token) => (
          <SpacingTokenRow key={token.path} token={token} tokens={tokens} />
        ))}
      </div>
    </section>
  )
}

export function OpacityPage({ tokens }: { tokens: Record<string, string> }) {
  const entries = sortedNumericTokens(
    tokenEntries(tokenCatalog.tokens.numbers).filter((token) =>
      token.path.startsWith("opacity/")
    )
  )

  return (
    <section id="opacity" className="pb-8">
      <ComponentPageHeader
        title="Opacity"
        description="Number tokens from the opacity scale, rendered over a checkerboard so transparent steps are easy to compare."
      />

      <TokenSummaryGrid
        items={[
          ["Source", "Numbers.zip"],
          ["Scale", `${entries.length} opacity steps`],
          ["Range", `${entries[0]?.value ?? 0}% - ${entries.at(-1)?.value ?? 0}%`],
        ]}
      />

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

      <div className="mt-8 grid gap-10">
        {modes.map((mode) => {
          const entries = sortedNumericTokens(
            tokenEntries(tokenCatalog.tokens.radius[mode] || {})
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

export function ShadowsPage({ tokens }: { tokens: Record<string, string> }) {
  const groups = groupShadowFamilies()
  const coreShadowCount = shadowFamilies.filter(
    (shadow) =>
      shadow.group === "General Shadow Scale" ||
      shadow.group === "Component Shadows"
  ).length
  const aliasCount =
    shadowFamilies.reduce(
      (count, shadow) => count + (shadow.aliases?.length || 0),
      0
    ) + noElevationShadowAliases.length

  return (
    <section id="shadows" className="pb-8">
      <ComponentPageHeader
        title="Shadows"
        description="Canonical Banhaten shadow families with semantic component aliases folded under the matching visual effect."
      />

      <TokenSummaryGrid
        items={[
          ["Source", "registry/styles/globals.css"],
          ["Core", `${coreShadowCount} elevation shadows`],
          ["Aliases", `${aliasCount} folded aliases`],
          ["Tokens", `${shadowCssTokenNames.length} documented vars`],
        ]}
      />

      <div className="mt-8 grid gap-8">
        {groups.map((group) => (
          <CatalogTokenGroup
            key={group.label}
            count={group.tokens.length}
            title={group.label}
          >
            <div className="grid gap-4 lg:grid-cols-2">
              {group.tokens.map((shadow) => (
                <ShadowFamilyCard
                  key={shadow.token}
                  shadow={shadow}
                  value={tokens[shadow.token]}
                  aliasValues={tokens}
                />
              ))}
            </div>
          </CatalogTokenGroup>
        ))}

        <CatalogTokenGroup
          count={noElevationShadowAliases.length}
          title="No Elevation"
        >
          <div className="grid gap-4 lg:grid-cols-3">
            {noElevationShadowAliases.map((alias) => (
              <NoElevationShadowCard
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

      <div className="mt-8 grid gap-10">
        {modes.map((mode) => {
          const entries = tokenEntries(tokenCatalog.tokens.theme[mode] || {})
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
          className="h-14 w-20 border border-primary bg-background shadow-sm"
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

function ShadowFamilyCard({
  aliasValues,
  shadow,
  value,
}: {
  aliasValues: Record<string, string>
  shadow: ShadowFamily
  value?: string
}) {
  const cssValue = value || "-"
  const layers = parseShadowLayers(cssValue)
  const layerLabel =
    cssValue === "none"
      ? "No layers"
      : isShadowAlias(cssValue)
        ? "Alias"
        : `${layers.length} ${layers.length === 1 ? "layer" : "layers"}`

  return (
    <article className="grid min-w-0 gap-4 rounded-md border border-border bg-card p-4">
      <div className="grid min-w-0 gap-4">
        <ShadowPreview preview={shadow.preview} token={shadow.token} />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-semibold">{shadow.title}</p>
              <code className="mt-1 block min-w-0 font-mono text-[11px] text-muted-foreground [overflow-wrap:anywhere]">
                {shadow.token}
              </code>
            </div>
            <span className="shrink-0 rounded-sm bg-secondary px-2 py-1 text-xs font-medium">
              {layerLabel}
            </span>
          </div>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {shadow.usage}
          </p>
        </div>
      </div>

      <div className="rounded-md bg-muted px-3 py-2 font-mono text-[11px] leading-5 text-muted-foreground [overflow-wrap:anywhere]">
        {cssValue}
      </div>

      {shadow.aliases?.length ? (
        <div className="grid gap-2 border-t border-border pt-4">
          <p className="text-xs font-medium text-muted-foreground">
            Aliases
          </p>
          <div className="flex flex-wrap gap-2">
            {shadow.aliases.map((alias) => (
              <ShadowAliasChip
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

function ShadowAliasChip({
  alias,
  value,
}: {
  alias: ShadowAlias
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
      {value && isShadowAlias(value) ? (
        <span className="shrink-0 text-muted-foreground">alias</span>
      ) : null}
    </span>
  )
}

function NoElevationShadowCard({
  alias,
  value,
}: {
  alias: ShadowAlias
  value?: string
}) {
  return (
    <article className="grid min-w-0 gap-4 rounded-md border border-border bg-card p-4">
      <ShadowPreview preview="none" token={alias.token} />
      <div className="min-w-0">
        <p className="text-sm font-semibold">{alias.description}</p>
        <code className="mt-1 block font-mono text-[11px] text-muted-foreground [overflow-wrap:anywhere]">
          {alias.token}
        </code>
      </div>
      <div className="rounded-md bg-muted px-3 py-2 font-mono text-[11px] leading-5 text-muted-foreground [overflow-wrap:anywhere]">
        {value || "-"}
      </div>
    </article>
  )
}

function ShadowPreview({
  preview,
  token,
}: {
  preview: ShadowPreviewType
  token: string
}) {
  const previewStyle: React.CSSProperties = {
    boxShadow: `var(${token})`,
  }

  return (
    <div className="flex h-32 w-full shrink-0 items-center justify-center rounded-md bg-[var(--bh-bg-grouped)] p-8">
      <div
        aria-hidden="true"
        className={getShadowPreviewClassName(preview)}
        style={previewStyle}
      >
        {preview === "none" ? (
          <span className="text-xs font-medium text-muted-foreground">None</span>
        ) : null}
      </div>
    </div>
  )
}

function getShadowPreviewClassName(preview: ShadowPreviewType) {
  const base =
    "grid place-items-center bg-[var(--bh-bg-always-white)] text-[var(--bh-bg-always-dark)]"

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

function groupShadowFamilies() {
  const grouped = new Map<string, ShadowFamily[]>()

  shadowFamilies.forEach((shadow) => {
    grouped.set(shadow.group, [...(grouped.get(shadow.group) || []), shadow])
  })

  return Array.from(grouped, ([label, groupTokens]) => ({
    label,
    tokens: groupTokens,
  }))
}

function isShadowAlias(value: string) {
  return /^var\(--shadow-[^)]+\)$/.test(value)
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
  return (
    <div className={compact ? "mt-1 text-xs" : "mt-3 grid gap-1 text-xs"}>
      <p className="truncate text-muted-foreground" title={cssVar}>
        {cssVar}
      </p>
      {computedValue && (
        <p className="truncate text-muted-foreground" title={computedValue}>
          CSS {computedValue}
        </p>
      )}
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
          className="w-full rounded-md border border-border bg-card p-[var(--bh-space-3xl-16)] shadow-[var(--shadow-component-default)] lg:w-[18rem]"
          controlPosition="end"
          description="Show baseline overlay"
          label="Vertical grid"
          onCheckedChange={setShowGrid}
          showIcon
        />
      </div>

      <div className="mt-[var(--bh-space-5xl-24)] overflow-hidden rounded-md border border-border bg-card shadow-[var(--shadow-component-default)]">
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
