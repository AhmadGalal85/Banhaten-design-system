import * as React from "react"
import { inertProps } from "@/lib/inert-props"

import tokenCatalogJson from "../../../tokens/banhaten.tokens.json"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import {
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRoot,
  TableRowElement,
} from "@/components/ui/table-elements"
import { cn } from "@/lib/utils"
import { AppearanceContext, UpdateAppearanceContext, appearanceLink } from "./appearance"
import { getArabicFontOption, getEnglishFontOption } from "./font-options"
import { ComponentPageHeader, parseShadowLayers } from "../playground/shared"
import {
  typographyGroups,
  typographyStyles,
  type TypographyGroup,
  type TypographyStyle,
} from "../typography-spec"
import {
  EmptyResult,
  FoundationCanvas,
  FoundationSection,
  FoundationToolbar,
  TokenPopover,
  checkerboard,
  matchesQuery,
} from "./foundation-kit"
import {
  copyTextToClipboard,
  elevationFamilies,
  getElevationPreviewClassName,
  type ElevationFamily,
} from "./token-pages"
import type { BrandTheme, RadiusMode } from "./types"

type NumberToken = { type: "number"; value: number; alias?: string | null }
type ColorToken = { type: "color"; value: string; alias?: string | null }
const catalog = tokenCatalogJson as unknown as {
  modes: { radius: RadiusMode[]; theme: BrandTheme[] }
  tokens: {
    numbers: Record<string, NumberToken>
    radius: Record<RadiusMode, Record<string, NumberToken>>
    theme: Record<BrandTheme, Record<string, ColorToken>>
  }
}

function toCssVar(path: string) {
  return `--bh-${path.replace(/\//g, "-").replace(/\s+/g, "-")}`
}

function lastSegment(path: string) {
  return path.split("/").at(-1) ?? path
}

function titleCase(value: string) {
  return value
    .split(/[\s-]+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

/** "space/xs-4" → "xs", "radius/full" → "full". */
function scaleName(path: string) {
  return lastSegment(path).replace(/-\d+$/, "")
}

/* ========================================================================== */
/* Spacing                                                                     */
/* ========================================================================== */

const spacingRanges = [
  {
    id: "tight",
    title: "Tight",
    max: 8,
    description: "Gaps inside a control: icon to label, badge padding, stacked hints.",
  },
  {
    id: "component",
    title: "Component",
    max: 24,
    description: "Padding and gaps inside components, cards, and form rows.",
  },
  {
    id: "layout",
    title: "Layout",
    max: 96,
    description: "Space between components and between page regions.",
  },
  {
    id: "page",
    title: "Page",
    max: Infinity,
    description: "Hero spacing and page-level breathing room.",
  },
] as const

const spacingTokens = Object.entries(catalog.tokens.numbers)
  .filter(([path]) => path.startsWith("space/"))
  .map(([path, token]) => ({ path, value: Number(token.value), cssVar: toCssVar(path) }))
  .sort((a, b) => a.value - b.value)

export function SpacingPage() {
  const [rawQuery, setRawQuery] = React.useState("")
  const [range, setRange] = React.useState<string>("all")
  const query = rawQuery.trim().toLowerCase()
  const matches = spacingTokens.filter((token) =>
    matchesQuery(query, token.path, token.cssVar, `${token.value}px`)
  )

  const sections = spacingRanges
    .map((section, index) => {
      const min = index === 0 ? -1 : spacingRanges[index - 1]!.max
      return {
        ...section,
        tokens: matches.filter((token) => token.value > min && token.value <= section.max),
      }
    })
    .filter((section) => section.tokens.length > 0 && (range === "all" || range === section.id))

  return (
    <section id="spacing" className="@container/page pb-8">
      <ComponentPageHeader
        title="Spacing"
        description="One spacing scale for padding, gaps, and layout, shown at real size."
      />
      <FoundationToolbar
        count={sections.reduce((count, section) => count + section.tokens.length, 0)}
        filter={range}
        filterLabel="Range"
        filterOptions={[
          { value: "all", label: "All" },
          ...spacingRanges.map((section) => ({ value: section.id, label: section.title })),
        ]}
        note="Bars are drawn at their real pixel size. Click a step for its variable."
        query={rawQuery}
        total={spacingTokens.length}
        onFilterChange={setRange}
        onQueryChange={setRawQuery}
      />

      {sections.length === 0 ? (
        <EmptyResult query={rawQuery} />
      ) : (
        sections.map((section) => (
          <FoundationSection
            key={section.id}
            id={`spacing-${section.id}`}
            title={section.title}
            description={section.description}
          >
            <FoundationCanvas className="grid gap-1 p-2 sm:p-3">
              {section.tokens.map((token) => (
                <TokenPopover
                  key={token.path}
                  label={`${token.path} details`}
                  details={{
                    title: token.path,
                    rows: [
                      ["Value", `${token.value}px`],
                      ["Name", scaleName(token.path)],
                    ],
                    cssVar: token.cssVar,
                    utility: `gap-[var(${token.cssVar})]`,
                  }}
                >
                  <span className="grid min-h-10 grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-3 rounded-md px-2 py-1.5 transition-colors group-hover/token:bg-[var(--bh-bg-subtle-hover)] @md:grid-cols-[7rem_minmax(0,1fr)]">
                    <span className="flex items-baseline gap-2">
                      <span className="text-sm font-semibold">{scaleName(token.path)}</span>
                      <span className="text-xs tabular-nums text-muted-foreground">{token.value}px</span>
                    </span>
                    <span className="flex min-w-0 items-center overflow-hidden">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "block h-5 shrink-0 rounded-[2px] bg-[var(--bh-bg-accent-sky-soft)] shadow-[inset_0_0_0_1px_var(--bh-border-accent-sky-strong)]",
                          token.value === 0 && "w-px bg-[var(--bh-border-accent-sky-strong)] shadow-none"
                        )}
                        style={token.value === 0 ? undefined : { width: `var(${token.cssVar})` }}
                      />
                    </span>
                  </span>
                </TokenPopover>
              ))}
            </FoundationCanvas>
          </FoundationSection>
        ))
      )}
    </section>
  )
}

/* ========================================================================== */
/* Opacity                                                                     */
/* ========================================================================== */

const opacityTokens = Object.entries(catalog.tokens.numbers)
  .filter(([path]) => path.startsWith("opacity/"))
  .map(([path, token]) => ({ path, value: Number(token.value), cssVar: toCssVar(path) }))
  .sort((a, b) => a.value - b.value)

export function OpacityPage() {
  const [rawQuery, setRawQuery] = React.useState("")
  const query = rawQuery.trim().toLowerCase()
  // Catalog values are percentages; the CSS variables hold the 0–1 fraction.
  const matches = opacityTokens.filter((token) =>
    matchesQuery(query, token.path, token.cssVar, `${token.value}%`, token.value / 100)
  )

  return (
    <section id="opacity" className="@container/page pb-8">
      <ComponentPageHeader
        title="Opacity"
        description="Twenty-one opacity steps for disabled states, overlays, and soft layers."
      />
      <FoundationToolbar
        count={matches.length}
        note="Each step lays the default text color over a checkerboard, so you can see how much shows through."
        query={rawQuery}
        total={opacityTokens.length}
        onQueryChange={setRawQuery}
      />

      {matches.length === 0 ? (
        <EmptyResult query={rawQuery} />
      ) : (
        <FoundationSection
          id="opacity-scale"
          title="Scale"
          description="Steps of five from fully clear to fully solid."
        >
          <FoundationCanvas>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-x-3 gap-y-4">
              {matches.map((token) => {
                const percent = `${token.value}%`
                return (
                  <TokenPopover
                    key={token.path}
                    label={`${token.path} details`}
                    details={{
                      title: token.path,
                      rows: [
                        ["Value", `${token.value / 100} (${percent})`],
                      ],
                      cssVar: token.cssVar,
                      utility: `opacity-[var(${token.cssVar})]`,
                    }}
                  >
                    <span className="grid gap-1.5">
                      <span
                        aria-hidden="true"
                        className="relative block h-16 overflow-hidden rounded-lg after:absolute after:inset-0 after:z-[1] after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_var(--bh-border-subtle)] after:transition-shadow after:content-[''] group-hover/token:after:shadow-[inset_0_0_0_1px_var(--bh-border-strong)]"
                        style={checkerboard}
                      >
                        <span
                          className="absolute inset-0 bg-[var(--bh-content-default)]"
                          style={{ opacity: `var(${token.cssVar})` }}
                        />
                      </span>
                      <span className="text-xs font-medium tabular-nums">{percent}</span>
                    </span>
                  </TokenPopover>
                )
              })}
            </div>
          </FoundationCanvas>
        </FoundationSection>
      )}
    </section>
  )
}

/* ========================================================================== */
/* Radius                                                                      */
/* ========================================================================== */

const radiusModes = catalog.modes.radius
const radiusPaths = Object.keys(catalog.tokens.radius[radiusModes[0] ?? "default"] ?? {})
const controlOrder = ["sm", "md", "default", "lg"]

function radiusValue(mode: RadiusMode, path: string) {
  return Number(catalog.tokens.radius[mode]?.[path]?.value)
}

function formatRadius(value: number) {
  if (!Number.isFinite(value)) return "-"
  return value >= 9999 ? "full" : `${value}px`
}

function radiusCss(value: number) {
  return value >= 9999 ? "9999px" : `${value}px`
}

export function RadiusTokensPage({ activeMode }: { activeMode: RadiusMode }) {
  const [rawQuery, setRawQuery] = React.useState("")
  const [mode, setMode] = React.useState<RadiusMode>(activeMode)
  const query = rawQuery.trim().toLowerCase()
  const matches = radiusPaths.filter((path) =>
    matchesQuery(query, path, toCssVar(path), formatRadius(radiusValue(mode, path)))
  )
  const scale = matches
    .filter((path) => path.startsWith("radius/"))
    .sort((a, b) => radiusValue("default", a) - radiusValue("default", b))
  const controls = matches
    .filter((path) => path.startsWith("control/"))
    .sort((a, b) => controlOrder.indexOf(lastSegment(a)) - controlOrder.indexOf(lastSegment(b)))

  function details(path: string) {
    const value = radiusValue(mode, path)
    return {
      title: path,
      rows: [
        ...radiusModes.map(
          (item): [string, string] => [
            `${titleCase(item)}${item === activeMode ? " (on)" : ""}`,
            formatRadius(radiusValue(item, path)),
          ]
        ),
      ],
      cssVar: toCssVar(path),
      utility: `rounded-[var(${toCssVar(path)})]`,
      preview: (
        <span className="flex h-20 items-center justify-center rounded-lg bg-[var(--bh-bg-subtle)]">
          <span
            className="block h-12 w-20 bg-[var(--bh-bg-default)] shadow-[inset_0_0_0_1.5px_var(--bh-border-strong)]"
            style={{ borderRadius: radiusCss(value) }}
          />
        </span>
      ),
    }
  }

  return (
    <section id="radius" className="@container/page pb-8">
      <ComponentPageHeader
        title="Radius"
        description="Corner radius in three modes, Default, Rounded, and Sharp, that change every component at once."
      />
      <FoundationToolbar
        count={matches.length}
        extraLabel="Radius mode"
        extraOptions={radiusModes.map((item) => ({
          value: item,
          label: `${titleCase(item)}${item === activeMode ? " (on)" : ""}`,
        }))}
        extraValue={mode}
        note="Switch the mode to preview it here. Use Customize to apply a mode to the whole site."
        query={rawQuery}
        total={radiusPaths.length}
        onExtraChange={setMode}
        onQueryChange={setRawQuery}
      />

      {matches.length === 0 && <EmptyResult query={rawQuery} />}

      {scale.length > 0 && (
        <FoundationSection
          id="radius-scale"
          title="Scale"
          description="Pick a step by the size of the thing you round: small chips use small steps, sheets and dialogs use large ones."
        >
          <FoundationCanvas>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(7rem,1fr))] gap-x-3 gap-y-4">
              {scale.map((path) => {
                const value = radiusValue(mode, path)
                return (
                  <TokenPopover key={path} label={`${path} details`} details={details(path)}>
                    <span className="grid gap-1.5">
                      <span className="flex h-24 items-center justify-center rounded-lg bg-[var(--bh-bg-subtle)] transition-colors group-hover/token:bg-[var(--bh-bg-subtle-hover)]">
                        <span
                          aria-hidden="true"
                          className="block h-14 w-20 bg-[var(--bh-bg-default)] shadow-[inset_0_0_0_1.5px_var(--bh-border-strong)]"
                          style={{ borderRadius: radiusCss(value) }}
                        />
                      </span>
                      <span className="flex items-baseline justify-between gap-2 text-xs">
                        <span className="font-semibold">{scaleName(path)}</span>
                        <span className="tabular-nums text-muted-foreground">{formatRadius(value)}</span>
                      </span>
                    </span>
                  </TokenPopover>
                )
              })}
            </div>
          </FoundationCanvas>
        </FoundationSection>
      )}

      {controls.length > 0 && (
        <FoundationSection
          id="radius-controls"
          title="Controls"
          description="Buttons, inputs, and selects take their corners from these four, by control size."
        >
          <FoundationCanvas>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-x-3 gap-y-4">
              {controls.map((path) => {
                const value = radiusValue(mode, path)
                return (
                  <TokenPopover key={path} label={`${path} details`} details={details(path)}>
                    <span className="grid gap-1.5">
                      <span className="flex h-24 items-center justify-center rounded-lg bg-[var(--bh-bg-subtle)] transition-colors group-hover/token:bg-[var(--bh-bg-subtle-hover)]">
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-28 items-center justify-center bg-[var(--bh-bg-default)] text-xs font-medium shadow-[inset_0_0_0_1px_var(--bh-border-strong)]"
                          style={{ borderRadius: radiusCss(value) }}
                        >
                          {titleCase(lastSegment(path))}
                        </span>
                      </span>
                      <span className="flex items-baseline justify-between gap-2 text-xs">
                        <span className="font-semibold">{lastSegment(path)}</span>
                        <span className="tabular-nums text-muted-foreground">{formatRadius(value)}</span>
                      </span>
                    </span>
                  </TokenPopover>
                )
              })}
            </div>
          </FoundationCanvas>
        </FoundationSection>
      )}

      {matches.length > 0 && (
        <FoundationSection
          id="radius-compare"
          title="Compare modes"
          description="The same token in each mode."
        >
          <TableContainer>
            <TableRoot className="min-w-[32rem]" size="comfortable">
              <TableHeader>
                <TableRowElement>
                  <TableHead>Token</TableHead>
                  {radiusModes.map((item) => (
                    <TableHead key={item}>
                      {titleCase(item)}
                      {item === activeMode ? " (on)" : ""}
                    </TableHead>
                  ))}
                </TableRowElement>
              </TableHeader>
              <TableBody>
                {[...scale, ...controls].map((path) => (
                  <TableRowElement key={path} className="border-t border-border">
                    <TableCell className="font-medium">{path}</TableCell>
                    {radiusModes.map((item) => {
                      const value = radiusValue(item, path)
                      return (
                        <TableCell key={item} className={cn(item === mode && "bg-[var(--bh-bg-subtle)]")}>
                          <span className="flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className="size-5 shrink-0 bg-[var(--bh-bg-default)] shadow-[inset_0_0_0_1.5px_var(--bh-border-strong)]"
                              style={{ borderRadius: radiusCss(Math.min(value, 10)) }}
                            />
                            <span className="tabular-nums">{formatRadius(value)}</span>
                          </span>
                        </TableCell>
                      )
                    })}
                  </TableRowElement>
                ))}
              </TableBody>
            </TableRoot>
          </TableContainer>
        </FoundationSection>
      )}
    </section>
  )
}

/* ========================================================================== */
/* Elevation                                                                   */
/* ========================================================================== */

/** Slider has a single token, so it sits with the other control edges. */
function elevationGroup(family: ElevationFamily) {
  return family.group === "Slider" ? "Control Strokes" : family.group
}

const elevationGroupNotes: Record<string, string> = {
  Elevation: "The seven-level scale. Higher levels sit closer to the viewer.",
  "Component Elevation": "Resting lift for cards, panels, and in-flow surfaces.",
  "Overlay Surfaces": "Menus, popovers, dialogs, and other surfaces that float above the page.",
  "Control Strokes": "Edges and lift for buttons, inputs, and other controls.",
  "Focus Strokes": "The focus line and halo, combined with each control's own edge.",
}

function elevationSlug(group: string) {
  return group.toLowerCase().replace(/\s+/g, "-")
}

function layerSummary(value: string | undefined) {
  if (!value) return "-"
  if (value === "none") return "No layers"
  if (/^var\(--elevation-[^)]+\)$/.test(value)) return "Alias"
  const count = parseShadowLayers(value).length
  return `${count} ${count === 1 ? "layer" : "layers"}`
}

export function ElevationPage({ tokens }: { tokens: Record<string, string> }) {
  const [rawQuery, setRawQuery] = React.useState("")
  const [group, setGroup] = React.useState("all")
  const query = rawQuery.trim().toLowerCase()

  const families = elevationFamilies.filter((family) =>
    matchesQuery(
      query,
      family.title,
      family.token,
      family.usage,
      ...(family.aliases ?? []).map((alias) => alias.token)
    )
  )
  const groups = Array.from(new Set(elevationFamilies.map(elevationGroup)))
  const visibleGroups = groups.filter(
    (name) => (group === "all" || group === name) && families.some((family) => elevationGroup(family) === name)
  )
  const total = elevationFamilies.length
  const count = families.filter((family) => visibleGroups.includes(elevationGroup(family))).length

  return (
    <section id="elevation" className="@container/page pb-8">
      <ComponentPageHeader
        title="Elevation"
        description="Shadows and edges that place a surface above the page, from flat cards to floating menus."
      />
      <FoundationToolbar
        count={count}
        filter={group}
        filterOptions={[
          { value: "all", label: "All" },
          ...groups.map((name) => ({ value: name, label: name.replace(" Elevation", "") })),
        ]}
        note="Click a sample for its full shadow value and the component aliases that use it."
        query={rawQuery}
        total={total}
        onFilterChange={setGroup}
        onQueryChange={setRawQuery}
      />

      {visibleGroups.length === 0 && <EmptyResult query={rawQuery} />}

      {visibleGroups.map((name) => (
        <FoundationSection
          key={name}
          id={`elevation-${elevationSlug(name)}`}
          title={name}
          description={elevationGroupNotes[name]}
        >
          <FoundationCanvas tone="grouped">
            <div className="grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-3">
              {families
                .filter((family) => elevationGroup(family) === name)
                .map((family) => (
                  <ElevationTile key={family.token} family={family} value={tokens[family.token]} />
                ))}
            </div>
          </FoundationCanvas>
        </FoundationSection>
      ))}
    </section>
  )
}

function ElevationTile({ family, value }: { family: ElevationFamily; value?: string }) {
  const aliases = family.aliases ?? []
  const specimen = componentSpecimens[family.token]

  const tile = (
    <TokenPopover
      label={`${family.token} details`}
      details={{
        title: family.title,
        rows: [
          ["Use", specimen?.use ?? family.usage],
          ["Layers", layerSummary(value)],
          ...(aliases.length
            ? ([["Aliases", aliases.map((alias) => alias.token.replace("--elevation-", "")).join(", ")]] as [string, string][])
            : []),
        ],
        cssVar: family.token,
        utility: `shadow-[var(${family.token})]`,
        preview: specimen ? (
          <ShadowLayerList note={specimen.note} token={family.token} />
        ) : (
          <code className="block max-h-32 overflow-auto rounded-md bg-[var(--bh-bg-subtle)] px-3 py-2 font-mono text-xs leading-5 text-muted-foreground [overflow-wrap:anywhere]">
            {value || "-"}
          </code>
        ),
      }}
    >
      <span className="grid grid-cols-[minmax(0,1fr)] content-start gap-3 self-stretch rounded-lg p-2 transition-colors group-hover/token:bg-[var(--bh-bg-dim)]">
        <span className="flex h-28 items-center justify-center">
          {/* A real component is drawn over this space by the wrapper, outside the trigger button. */}
          {!specimen?.demo && (
            <span
              aria-hidden="true"
              className={getElevationPreviewClassName(family.preview)}
              style={{ boxShadow: `var(${family.token})` }}
            >
              {family.preview === "none" ? (
                <span className="text-xs font-medium text-muted-foreground">None</span>
              ) : null}
            </span>
          )}
        </span>
        <span className="grid grid-cols-[minmax(0,1fr)] gap-0.5">
          <span className="truncate text-sm font-semibold">{family.title}</span>
          <span className="line-clamp-2 text-xs leading-5 text-muted-foreground">{specimen?.use ?? family.usage}</span>
          {aliases.length > 0 && (
            <span className="text-xs font-medium text-[var(--bh-content-brand-default)]">
              +{aliases.length} {aliases.length === 1 ? "alias" : "aliases"}
            </span>
          )}
        </span>
      </span>
    </TokenPopover>
  )

  if (!specimen?.demo) return tile

  // Real controls can't sit inside the trigger button, so they overlay its preview area and let clicks through.
  return (
    <div className="relative flex min-w-0">
      {tile}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 top-2 flex h-28 items-center justify-center"
        {...inertProps}
      >
        <SpecimenDemo demo={specimen.demo} />
      </span>
    </div>
  )
}

type SpecimenDemo = "input" | "primary" | "secondary" | "soft"

/** Component Elevation tokens shown on the real component that uses them. */
const componentSpecimens: Record<string, { demo?: SpecimenDemo; use: string; note?: string }> = {
  "--elevation-component-default": {
    demo: "input",
    use: "Inputs, checkboxes, radios, and cards.",
    note: "Each component adds its own 1px stroke on top. Same lines as Component surface, in a different order.",
  },
  "--elevation-component-raised": {
    demo: "primary",
    use: "Filled buttons and the active pagination item.",
    note: "The 1px inner line on the bottom edge reads as a pressed edge on color. The white top highlight turns on only in dark mode.",
  },
  "--elevation-component-surface": {
    demo: "secondary",
    use: "Secondary buttons, under their 1px stroke.",
  },
  "--elevation-button-soft": {
    demo: "soft",
    use: "Soft buttons and pagination controls.",
    note: "Its only layer is a top highlight that is transparent in light mode, so soft buttons show no shadow here.",
  },
  "--elevation-sidebar": {
    use: "A 1px line on the right edge plus the surface lift.",
    note: "No component reads this token yet.",
  },
}

type ComputedLayer = { color: string; alpha: number; x: number; y: number; blur: number; spread: number; inset: boolean }

/** Reads a resolved box-shadow, e.g. "rgba(0, 0, 0, 0.08) 0px -1px 0px 0px inset, ...". */
function parseComputedShadow(value: string): ComputedLayer[] {
  if (!value || value === "none") return []
  const layers: ComputedLayer[] = []
  const pattern = /rgba?\(([^)]+)\)\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px(\s+inset)?/g
  for (const match of value.matchAll(pattern)) {
    const channels = match[1]!.split(",").map((part) => Number.parseFloat(part))
    layers.push({
      color: channels.slice(0, 3).map((channel) => Math.round(channel).toString(16).padStart(2, "0")).join("").toUpperCase(),
      alpha: channels[3] ?? 1,
      x: Number(match[2]),
      y: Number(match[3]),
      blur: Number(match[4]),
      spread: Number(match[5]),
      inset: Boolean(match[6]),
    })
  }
  return layers
}

function describeLayer(layer: ComputedLayer) {
  if (!layer.inset) return `Drop shadow, y ${layer.y} blur ${layer.blur}`
  if (layer.spread > 0 && layer.x === 0 && layer.y === 0) return `Inner stroke, ${layer.spread}px`
  if (layer.x < 0) return "Inner line, right edge"
  if (layer.x > 0) return "Inner line, left edge"
  if (layer.y < 0) return "Inner line, bottom edge"
  return "Inner highlight, top edge"
}

function layerColor(layer: ComputedLayer) {
  if (layer.alpha === 0) return "Off in this mode"
  const percent = `${Math.round(layer.alpha * 100)}%`
  if (layer.color === "FFFFFF") return `White ${percent}`
  if (layer.color === "000000") return `Black ${percent}`
  return `#${layer.color} ${percent}`
}

/** Popover body: each resolved layer of the token, read from the page in the current mode. */
function ShadowLayerList({ note, token }: { note?: string; token: string }) {
  const probeRef = React.useRef<HTMLSpanElement>(null)
  const [layers, setLayers] = React.useState<ComputedLayer[]>([])

  React.useLayoutEffect(() => {
    if (probeRef.current) setLayers(parseComputedShadow(getComputedStyle(probeRef.current).boxShadow))
  }, [token])

  return (
    <div className="grid gap-2">
      <span ref={probeRef} aria-hidden="true" className="hidden" style={{ boxShadow: `var(${token})` }} />
      <ul className="grid gap-1 rounded-md bg-[var(--bh-bg-subtle)] px-3 py-2 text-xs">
        {layers.map((layer, index) => (
          <li key={index} className={cn("flex justify-between gap-3", layer.alpha === 0 && "text-muted-foreground")}>
            <span>{describeLayer(layer)}</span>
            <span className="shrink-0 tabular-nums text-muted-foreground">{layerColor(layer)}</span>
          </li>
        ))}
      </ul>
      {note && <p className="text-xs leading-5 text-muted-foreground">{note}</p>}
    </div>
  )
}

/** The real component that carries the token, drawn over the tile's preview area. */
function SpecimenDemo({ demo }: { demo: SpecimenDemo }) {
  if (demo === "input") return <Input aria-label="Sample input" className="w-28" placeholder="Name" tabIndex={-1} />
  if (demo === "primary") return <Button size="sm" tabIndex={-1}>Save</Button>
  if (demo === "secondary") return <Button size="sm" tabIndex={-1} variant="secondary">Cancel</Button>
  return <Button size="sm" tabIndex={-1} variant="soft">Filter</Button>
}

/* ========================================================================== */
/* Typography                                                                  */
/* ========================================================================== */

type SampleLanguage = "en" | "ar"
const variantOrder = ["regular", "medium", "semibold", "bold", "underline"]
const typographyNotes: Record<TypographyGroup, string> = {
  Display: "Marketing headlines and hero numbers. One per screen at most.",
  Heading: "Page, section, and card titles. Each size comes in two weights.",
  Body: "Everything people read: paragraphs, labels, table cells, and help text.",
  Code: "IDs, keys, and tabular tags in the mono family, at the body-xs to body-3xs sizes.",
}
const typographySamples: Record<TypographyGroup, Record<SampleLanguage, string>> = {
  Display: { en: "Banhaten", ar: "بنهاتن" },
  Heading: { en: "Plan the week ahead", ar: "خطط لأسبوعك القادم" },
  Body: {
    en: "Clear words keep a busy screen calm and easy to scan.",
    ar: "الكلمات الواضحة تجعل الشاشة المزدحمة هادئة وسهلة القراءة.",
  },
  Code: { en: "FN-214 · NO CONTACT 14D", ar: "FN-214 · NO CONTACT 14D" },
}

function styleVariant(style: TypographyStyle) {
  const parts = style.id.split("-")
  const last = parts.at(-1) ?? ""
  return variantOrder.includes(last) ? last : style.fontStyle.toLowerCase().replace(/\s+/g, "")
}

function styleSize(style: TypographyStyle) {
  const parts = style.id.split("-")
  return variantOrder.includes(parts.at(-1) ?? "") ? parts.slice(0, -1).join("-") : style.id
}

function typographyRows(styles: TypographyStyle[]) {
  const rows = new Map<string, TypographyStyle[]>()
  for (const style of styles) {
    const key = styleSize(style)
    rows.set(key, [...(rows.get(key) ?? []), style])
  }
  return Array.from(rows, ([size, items]) => ({
    size,
    styles: [...items].sort(
      (a, b) => variantOrder.indexOf(styleVariant(a)) - variantOrder.indexOf(styleVariant(b))
    ),
  }))
}

function typographyStyleCss(style: TypographyStyle): React.CSSProperties {
  return {
    fontFamily: style.group === "Code" ? "var(--bh-font-family-mono)" : "var(--bh-font-family)",
    fontSize: `var(${style.token}-font-size)`,
    fontWeight: `var(${style.token}-font-weight)`,
    letterSpacing: `var(${style.token}-letter-spacing)`,
    lineHeight: `var(${style.token}-line-height)`,
    textDecorationLine: style.textDecoration === "underline" ? "underline" : "none",
  }
}

export function TypographyPage() {
  const [rawQuery, setRawQuery] = React.useState("")
  const [group, setGroup] = React.useState<string>("all")
  const [language, setLanguage] = React.useState<SampleLanguage>("en")
  const query = rawQuery.trim().toLowerCase()
  const matches = typographyStyles.filter((style) =>
    matchesQuery(
      query,
      style.id,
      style.figmaName,
      style.token,
      style.fontStyle,
      `${style.fontSize}/${style.lineHeight}`,
      `${style.fontSize}px`
    )
  )
  const visibleGroups = typographyGroups.filter(
    (name) => (group === "all" || group === name) && matches.some((style) => style.group === name)
  )
  const count = matches.filter((style) => visibleGroups.includes(style.group)).length

  return (
    <section id="typography" className="@container/page pb-8">
      <ComponentPageHeader
        title="Typography"
        description="Display, heading, and body styles from one type scale, with Arabic and English shown alike."
      />
      <FoundationToolbar
        count={count}
        extraLabel="Sample language"
        extraOptions={[
          { value: "en", label: "English" },
          { value: "ar", label: "العربية" },
        ]}
        extraValue={language}
        filter={group}
        filterOptions={[
          { value: "all", label: "All" },
          ...typographyGroups.map((name) => ({ value: name, label: name })),
        ]}
        note="Pick a weight on each row. Click the sample for sizes, spacing, and the CSS to copy."
        query={rawQuery}
        total={typographyStyles.length}
        unit="styles"
        onExtraChange={setLanguage}
        onFilterChange={setGroup}
        onQueryChange={setRawQuery}
      />

      {visibleGroups.length === 0 && <EmptyResult query={rawQuery} />}

      {visibleGroups.map((name) => (
        <FoundationSection
          key={name}
          id={`typography-${name.toLowerCase()}`}
          title={name}
          description={typographyNotes[name]}
        >
          <FoundationCanvas className="py-1 sm:py-1">
            <div className="divide-y divide-border">
              {typographyRows(matches.filter((style) => style.group === name)).map((row) => (
                <TypographyRow
                  key={row.size}
                  language={language}
                  sample={typographySamples[name][language]}
                  size={row.size}
                  styles={row.styles}
                />
              ))}
            </div>
          </FoundationCanvas>
        </FoundationSection>
      ))}
    </section>
  )
}

function TypographyRow({
  language,
  sample,
  size,
  styles,
}: {
  language: SampleLanguage
  sample: string
  size: string
  styles: TypographyStyle[]
}) {
  const initial = styles.find((style) => style.isBase) ?? styles.find((style) => styleVariant(style) === "regular") ?? styles[0]!
  const [selectedId, setSelectedId] = React.useState(initial.id)
  const style = styles.find((item) => item.id === selectedId) ?? initial
  const css = [
    ...(style.group === "Code" ? ["font-family: var(--bh-font-family-mono);"] : []),
    `font-size: var(${style.token}-font-size);`,
    `line-height: var(${style.token}-line-height);`,
    `font-weight: var(${style.token}-font-weight);`,
    `letter-spacing: var(${style.token}-letter-spacing);`,
    ...(style.textDecoration === "underline" ? ["text-decoration-line: underline;"] : []),
  ].join("\n")

  return (
    <div className="grid gap-3 py-5">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold">{size.replace(/^(display|heading|body|code)-/, "")}</span>
          <span className="text-xs tabular-nums text-muted-foreground">
            {style.fontSize} / {style.lineHeight}
          </span>
          {styles.some((item) => item.isBase) && (
            <Badge badgeStyle="light" color="blue">
              Base
            </Badge>
          )}
        </div>
        {styles.length > 1 ? (
          <div className="max-w-full">
            <SegmentedControl
              aria-label={`${size} weight`}
              density="compact"
              value={selectedId}
              onValueChange={(value) => typeof value === "string" && value && setSelectedId(value)}
            >
              {styles.map((item) => (
                <SegmentedControlItem key={item.id} value={item.id}>
                  {titleCase(styleVariant(item))}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </div>
        ) : (
          <span className="text-xs text-muted-foreground">{style.fontStyle}</span>
        )}
      </div>
      <TokenPopover
        label={`${style.figmaName} details`}
        details={{
          title: style.figmaName,
          rows: [
            ["Font", `${style.fontFamily} ${style.fontStyle}`],
            ["Size / line", `${style.fontSize}px / ${style.lineHeight}px`],
            ["Weight", String(style.fontWeight)],
            ["Letter", `${style.letterSpacing.figma} (${style.letterSpacing.css})`],
            ["Decoration", style.textDecoration],
          ],
          copyLabel: `Copy CSS for ${style.token}`,
          copyValue: css,
          cssVar: style.token,
        }}
      >
        <span className="-mx-2 block overflow-hidden rounded-md px-2 py-1 transition-colors group-hover/token:bg-[var(--bh-bg-subtle-hover)]">
          {/* Wraps on narrow screens; a single display word wider than the row is clipped. */}
          <span
            data-typography-style={style.id}
            dir={language === "ar" ? "rtl" : "ltr"}
            lang={language}
            className="block text-foreground"
            style={typographyStyleCss(style)}
          >
            {sample}
          </span>
        </span>
      </TokenPopover>
    </div>
  )
}

/* ========================================================================== */
/* Themes                                                                      */
/* ========================================================================== */

const themeNames = catalog.modes.theme
const brandSurfaceOrder = ["subtle-light", "soft-light", "base", "bold-light", "strong-light"]
const themePaletteGroups: {
  id: string
  title: string
  description: string
  match: (path: string) => boolean
  order?: string[]
  checker?: boolean
}[] = [
  {
    id: "neutral",
    title: "Neutral",
    description: "The gray ramp behind surfaces, borders, and text. Each theme tints it slightly.",
    match: (path) => path.startsWith("colors/neutral/"),
  },
  {
    id: "neutral-alpha",
    title: "Neutral alpha",
    description: "See-through neutrals for hover fills and dividers on any surface.",
    match: (path) => path.startsWith("colors/neutral alpha/"),
    checker: true,
  },
  {
    id: "brand-surface",
    title: "Brand fills",
    description: "From the faint selected background to the strongest brand fill.",
    match: (path) => path.startsWith("colors/brand/surface/"),
    order: brandSurfaceOrder,
  },
  {
    id: "brand-controls",
    title: "Brand controls",
    description: "Primary buttons, checkboxes, and radio buttons at rest, hover, and press.",
    match: (path) => /^colors\/brand\/(interactive|checkbox|radiobutton)\//.test(path),
  },
  {
    id: "brand-content",
    title: "Brand text, links, and borders",
    description: "Text and lines in the brand color, plus the focus color and indicator.",
    match: (path) =>
      path.startsWith("colors/brand/border/") ||
      (path.split("/").length === 3 && path.startsWith("colors/brand/")),
  },
]

function isDarkThemeToken(path: string) {
  return /(^|[\s/-])dark($|[\s/-])/.test(path)
}

function themeTokenLabel(path: string) {
  const parts = path.split("/")
  const leaf = (parts.at(-1) ?? path).replace(/-light$/, "").replace(/^border-/, "")
  const parent = parts.at(-2)
  return parent && ["interactive", "checkbox", "radiobutton"].includes(parent)
    ? `${parent === "interactive" ? "button" : parent} ${leaf.replace(/^bg-/, "")}`
    : leaf
}

export function ThemesPage({ activeTheme }: { activeTheme: BrandTheme }) {
  const settings = React.useContext(AppearanceContext)
  const update = React.useContext(UpdateAppearanceContext)
  const { brandTheme: theme, direction, language, radiusMode } = settings
  const [feedback, setFeedback] = React.useState("")
  const en = getEnglishFontOption(settings.englishFont).cssFamily.split(",")[0]
  const ar = getArabicFontOption(settings.arabicFont).cssFamily.split(",")[0]
  const attributes = [
    `lang="${language}"`, `dir="${direction}"`, `data-theme="${theme}"`, `data-radius="${radiusMode}"`,
    ...(settings.theme === "dark" ? ['class="dark"'] : []),
    `style='--bh-font-family-english: ${en}; --bh-font-family-arabic: ${ar}'`,
  ]
  async function copy(kind: "settings" | "link") {
    try {
      await copyTextToClipboard(kind === "settings" ? `<html ${attributes.join(" ")}>` : appearanceLink(settings))
      setFeedback(kind === "settings" ? "Settings copied" : "Link copied")
    } catch {
      setFeedback("Clipboard unavailable. Check browser permissions.")
    }
  }
  React.useEffect(() => setFeedback(""), [settings])
  const matches = Object.entries(catalog.tokens.theme[theme] ?? {}).filter(
    ([path]) => !isDarkThemeToken(path)
  )
  const groups = themePaletteGroups
    .map((group) => {
      const items = matches.filter(([path]) => group.match(path))
      const ordered = group.order
        ? [...items].sort(
            (a, b) => group.order!.indexOf(lastSegment(a[0])) - group.order!.indexOf(lastSegment(b[0]))
          )
        : items
      return { ...group, items: ordered }
    })
    .filter((group) => group.items.length > 0)
  const grouped = new Set(groups.flatMap((group) => group.items.map(([path]) => path)))
  const rest = matches.filter(([path]) => !grouped.has(path))

  return (
    <section id="themes" className="@container/page pb-8">
      <ComponentPageHeader
        title="Themes"
        description="Ten brand themes that recolor every component through the same semantic tokens."
      />
      <FoundationSection
        id="themes-gallery"
        title="Themes side by side"
        description="Apply a theme to this guide, then copy the opening HTML tag into a project with the stylesheet and selected fonts loaded."
      >
        <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl bg-muted/50 p-3">
          <span className="me-auto text-sm font-medium">
            {titleCase(theme)} · {titleCase(settings.theme)} · {titleCase(radiusMode)} corners · {language.toUpperCase()} · {direction.toUpperCase()}
          </span>
          <Button size="sm" onClick={() => copy("settings")}>Copy settings</Button>
          <Button size="sm" variant="secondary" onClick={() => copy("link")}>Copy link</Button>
          <span role="status" className="text-sm empty:hidden">{feedback}</span>
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-3">
          {themeNames.map((name) => (
            <ThemeCard
              key={name}
              active={name === activeTheme}
              name={name}
              selected={name === theme}
              onSelect={() => update({ brandTheme: name })}
            />
          ))}
        </div>
      </FoundationSection>

      {groups.map((group) => (
        <FoundationSection
          key={group.id}
          id={`themes-${group.id}`}
          title={`${group.title}: ${titleCase(theme)}`}
          description={group.description}
        >
          <FoundationCanvas>
            <PaletteRamp checker={group.checker} items={group.items} />
          </FoundationCanvas>
        </FoundationSection>
      ))}

      {rest.length > 0 && (
        <FoundationSection id="themes-other" title={`Other: ${titleCase(theme)}`}>
          <FoundationCanvas>
            <PaletteRamp items={rest} />
          </FoundationCanvas>
        </FoundationSection>
      )}
    </section>
  )
}

function ThemeCard({
  active,
  name,
  onSelect,
  selected,
}: {
  active: boolean
  name: BrandTheme
  onSelect: () => void
  selected: boolean
}) {
  return (
    <div
      data-theme={name}
      className={cn(
        "grid gap-4 rounded-xl border bg-card p-4 transition-colors",
        selected ? "border-[var(--bh-border-brand-strong)]" : "border-border"
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold">{titleCase(name)}</span>
        {active && (
          <Badge badgeStyle="light" color="neutral">
            On
          </Badge>
        )}
      </div>
      <div aria-hidden="true" className="flex h-8 overflow-hidden rounded-md">
        {["subtle", "soft", "default", "bold", "strong"].map((step) => (
          <span
            key={step}
            className="flex-1"
            style={{ background: `var(--bh-bg-brand-${step})` }}
          />
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm">Save</Button>
        <Button size="sm" variant="secondary">
          Cancel
        </Button>
        <Checkbox aria-label={`${titleCase(name)} sample checkbox`} defaultChecked />
        <a
          className="text-sm font-medium text-[var(--bh-content-link)] underline-offset-2 hover:underline"
          href="#themes"
          onClick={(event) => event.preventDefault()}
        >
          Details
        </a>
      </div>
      <Button
        aria-pressed={selected}
        className="justify-self-start"
        size="sm"
        variant={selected ? "soft" : "ghost"}
        onClick={onSelect}
      >
        {selected ? "Applied" : "Apply theme"}
      </Button>
    </div>
  )
}

/** "rgb(0 0 0 / 0.04)" reads as "Black 4%". */
function formatThemeValue(value: string) {
  const match = value.match(/^rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)$/)
  if (!match) return value
  const [, red, green, blue, alpha] = match
  const base = red === "0" && green === "0" && blue === "0"
    ? "Black"
    : red === "255" && green === "255" && blue === "255"
      ? "White"
      : `rgb ${red} ${green} ${blue}`
  return `${base} ${Math.round(Number(alpha) * 100)}%`
}

function PaletteRamp({
  checker = false,
  items,
}: {
  checker?: boolean
  items: [string, ColorToken][]
}) {
  return (
    <div
      className="grid gap-x-1 gap-y-3"
      style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${items.length > 8 ? 3.5 : 6.5}rem), 1fr))` }}
    >
      {items.map(([path, token]) => (
        <TokenPopover
          key={path}
          label={`${path} details`}
          details={{
            title: path,
            rows: [
              ["Value", token.value],
              ...(token.alias ? ([["Alias", token.alias]] as [string, string][]) : []),
            ],
            cssVar: toCssVar(path),
          }}
        >
          <span className="grid gap-1.5">
            <span
              aria-hidden="true"
              className="relative block h-14 overflow-hidden rounded-md after:absolute after:inset-0 after:z-[1] after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_var(--bh-border-subtle)] after:transition-shadow after:content-[''] group-hover/token:after:shadow-[inset_0_0_0_1px_var(--bh-border-strong)]"
              style={checker ? checkerboard : undefined}
            >
              <span className="absolute inset-0" style={{ background: token.value }} />
            </span>
            <span className="truncate text-xs font-medium">{themeTokenLabel(path)}</span>
            <span className="-mt-1.5 truncate text-xs tabular-nums text-muted-foreground">
              {formatThemeValue(token.value)}
            </span>
          </span>
        </TokenPopover>
      ))}
    </div>
  )
}
