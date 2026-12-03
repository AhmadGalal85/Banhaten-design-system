import * as React from "react"
import {
  Add as AddIcon,
  Check as CheckIcon,
  Delete as DeleteIcon,
  Download as DownloadIcon,
  Layers as LayersIcon,
  Search as SearchIcon,
  Tune as TuneIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Banner } from "@/banban-components/Banner"
import { Tabs } from "@/components/ui/tabs"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Pagination } from "@/components/ui/pagination"
import { Select, SelectMenu, SelectMenuItem } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Tag } from "@/components/ui/tag"
import { Textarea } from "@/components/ui/textarea"
import { buttonVariants } from "../button-spec"
import { ComponentPageHeader } from "../playground/shared"
import { brandThemes, radiusModes } from "./navigation"
import type { BrandTheme, RadiusMode } from "./types"

const colorModes = ["light", "dark"] as const

type LabColorMode = (typeof colorModes)[number]
type ModeFilter = LabColorMode | "both"
type KitDensity = "compact" | "full"
type Tone = "brand" | "success" | "warning"

const modeOptions: { id: ModeFilter; label: string }[] = [
  { id: "both", label: "Both" },
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
]

const densityOptions: { id: KitDensity; label: string }[] = [
  { id: "compact", label: "Compact" },
  { id: "full", label: "Full" },
]

const toneStyles: Record<
  Tone,
  { background: string; border: string; color: string }
> = {
  brand: {
    background: "var(--bh-bg-brand-subtle)",
    border: "var(--bh-border-brand-subtle)",
    color: "var(--bh-content-brand-default)",
  },
  success: {
    background: "var(--bh-bg-success-subtle)",
    border: "var(--bh-border-success-subtle)",
    color: "var(--bh-content-success-default)",
  },
  warning: {
    background: "var(--bh-bg-warning-subtle)",
    border: "var(--bh-border-warning-subtle)",
    color: "var(--bh-content-warning-default)",
  },
}

export function ThemeLabPage() {
  const allThemeIds = React.useMemo(
    () => brandThemes.map((theme) => theme.id),
    []
  )
  const [selectedThemes, setSelectedThemes] =
    React.useState<BrandTheme[]>(allThemeIds)
  const [modeFilter, setModeFilter] = React.useState<ModeFilter>("both")
  const [radiusMode, setRadiusMode] = React.useState<RadiusMode>("default")
  const [rtl, setRtl] = React.useState(false)
  const [density, setDensity] = React.useState<KitDensity>("compact")

  const visibleModes = React.useMemo<LabColorMode[]>(
    () => (modeFilter === "both" ? [...colorModes] : [modeFilter]),
    [modeFilter]
  )
  const selectedThemeItems = brandThemes.filter((theme) =>
    selectedThemes.includes(theme.id)
  )
  const allSelected = selectedThemes.length === allThemeIds.length
  const matrixColumns = {
    gridTemplateColumns: `minmax(8rem, 0.28fr) repeat(${visibleModes.length}, minmax(19rem, 1fr))`,
  }

  function toggleTheme(theme: BrandTheme) {
    setSelectedThemes((current) =>
      current.includes(theme)
        ? current.filter((item) => item !== theme)
        : [...current, theme]
    )
  }

  function toggleAllThemes() {
    setSelectedThemes(allSelected ? [] : allThemeIds)
  }

  return (
    <section id="theme-lab" className="pb-8">
      <ComponentPageHeader
        title="Theme Lab"
        description="Scoped theme previews for every brand theme across light and dark color modes."
      />

      <div className="mb-6 rounded-md border border-border bg-card p-4">
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(18rem,0.34fr)]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="md"
                variant={allSelected ? "default" : "outline"}
                onClick={toggleAllThemes}
              >
                <LayersIcon data-icon="inline-start" />
                {allSelected ? "All Themes" : "Select All"}
              </Button>
              {brandThemes.map((theme) => (
                <button
                  key={theme.id}
                  aria-pressed={selectedThemes.includes(theme.id)}
                  className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-background px-2.5 text-sm font-medium text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring aria-pressed:border-[var(--bh-border-brand-strong)] aria-pressed:bg-[var(--bh-bg-brand-subtle)] aria-pressed:text-[var(--bh-content-brand-default)]"
                  type="button"
                  onClick={() => toggleTheme(theme.id)}
                >
                  <span
                    aria-hidden="true"
                    className="size-3 rounded-full border border-black/10"
                    style={{ backgroundColor: theme.swatch }}
                  />
                  {theme.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            <SegmentedControl
              label="Modes"
              options={modeOptions}
              value={modeFilter}
              onChange={setModeFilter}
            />
            <SegmentedControl
              label="Radius"
              options={radiusModes}
              value={radiusMode}
              onChange={setRadiusMode}
            />
            <SegmentedControl
              label="Density"
              options={densityOptions}
              value={density}
              onChange={setDensity}
            />
            <div>
              <p className="mb-1.5 text-xs font-medium text-muted-foreground">
                Direction
              </p>
              <Button
                aria-pressed={rtl}
                className="w-full justify-start"
                type="button"
                size="md"
                variant={rtl ? "default" : "outline"}
                onClick={() => setRtl((value) => !value)}
              >
                <TuneIcon data-icon="inline-start" />
                {rtl ? "RTL" : "LTR"}
              </Button>
            </div>
          </div>
        </div>

        <p className="mt-4 rounded-md border border-border bg-muted px-3 py-2 text-xs leading-5 text-muted-foreground">
          Known limitation: portaled overlays such as open Select dropdowns and
          slideouts render to body and follow the global header theme, not the
          cell's scoped theme. This kit shows trigger states and inline menus.
        </p>
      </div>

      <div className="hidden gap-3 px-1 text-xs font-semibold uppercase tracking-normal text-muted-foreground xl:grid" style={matrixColumns}>
        <div>Theme</div>
        {visibleModes.map((mode) => (
          <div key={mode}>{mode}</div>
        ))}
      </div>

      <div className="mt-3 grid gap-4">
        {selectedThemeItems.length > 0 ? (
          selectedThemeItems.map((theme) => (
            <div
              key={theme.id}
              className="grid gap-3 xl:items-start"
              style={matrixColumns}
            >
              <ThemeRowLabel theme={theme} />
              {visibleModes.map((mode) => (
                <ThemePreviewCell
                  key={`${theme.id}-${mode}`}
                  density={density}
                  mode={mode}
                  radiusMode={radiusMode}
                  rtl={rtl}
                  theme={theme.id}
                />
              ))}
            </div>
          ))
        ) : (
          <div className="rounded-md border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
            Select at least one theme to show the matrix.
          </div>
        )}
      </div>
    </section>
  )
}

function SegmentedControl<T extends string>({
  label,
  onChange,
  options,
  value,
}: {
  label: string
  onChange: (value: T) => void
  options: { id: T; label: string }[]
  value: T
}) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium text-muted-foreground">{label}</p>
      <div className="inline-flex w-full rounded-md border border-border bg-muted p-0.5">
        {options.map((option) => (
          <button
            key={option.id}
            className={
              value === option.id
                ? "min-w-0 flex-1 rounded-sm bg-background px-2 py-1.5 text-xs font-medium text-foreground shadow-[var(--elevation-02)]"
                : "min-w-0 flex-1 rounded-sm px-2 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
            }
            type="button"
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function ThemeRowLabel({
  theme,
}: {
  theme: { id: BrandTheme; label: string; swatch: string }
}) {
  return (
    <div className="rounded-md border border-border bg-card p-3 xl:sticky xl:top-4">
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="size-4 rounded-full border border-black/10"
          style={{ backgroundColor: theme.swatch }}
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{theme.label}</p>
          <p className="truncate text-xs text-muted-foreground">
            data-theme="{theme.id}"
          </p>
        </div>
      </div>
    </div>
  )
}

function ThemePreviewCell({
  density,
  mode,
  radiusMode,
  rtl,
  theme,
}: {
  density: KitDensity
  mode: LabColorMode
  radiusMode: RadiusMode
  rtl: boolean
  theme: BrandTheme
}) {
  return (
    <div className={mode === "dark" ? "dark" : undefined}>
      <div
        className="overflow-hidden rounded-md border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] text-[var(--bh-content-default)] shadow-[var(--elevation-02)]"
        data-density={density}
        data-radius={radiusMode}
        data-theme={theme}
        data-theme-lab-cell={`${theme}-${mode}`}
        dir={rtl ? "rtl" : "ltr"}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] px-4 py-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-normal text-[var(--bh-content-muted)] xl:hidden">
              {mode}
            </p>
            <p className="truncate text-sm font-semibold">
              {theme} / {mode}
            </p>
          </div>
          <BrandChip>Brand</BrandChip>
        </div>

        <div className={density === "compact" ? "grid gap-4 p-4" : "grid gap-5 p-5"}>
          <ButtonKit />
          <FormKit />
          <ChoiceKit />
          <LabelKit />
          <NavigationKit rtl={rtl} />
          <FeedbackKit rtl={rtl} />
          <DataKit />
        </div>
      </div>
    </div>
  )
}

function ButtonKit() {
  return (
    <KitSection title="Buttons">
      <div className="grid gap-2">
        {buttonVariants.map((variant) => (
          <Button
            className="w-full justify-start"
            key={variant.id}
            size="md"
            type="button"
            variant={variant.id}
          >
            {variant.id === "danger" || variant.id === "soft-danger" ? (
              <DeleteIcon data-icon="inline-start" />
            ) : variant.id === "white" ? (
              <DownloadIcon data-icon="inline-start" />
            ) : (
              <AddIcon data-icon="inline-start" />
            )}
            {variant.label}
          </Button>
        ))}
        <Button className="w-full justify-start" disabled size="md" type="button">
          Disabled
        </Button>
      </div>
    </KitSection>
  )
}

function FormKit() {
  return (
    <KitSection title="Inputs">
      <div className="grid gap-3">
        <Input
          className="[--bh-input-width:100%]"
          defaultValue="Theme audit"
          hasLabel
          label="Input"
          leadingIcon={<SearchIcon />}
          size="sm"
        />
        <Select
          className="[--bh-select-width:100%]"
          hasLeadingIcon={false}
          label="Select"
          size="sm"
          state="filled"
          value="Inline trigger"
        />
      </div>
      <Textarea
        className="[--bh-textarea-width:100%]"
        bodyText="Scoped values stay local to this cell."
        hasLabel
        label="Textarea"
        rows={2}
        state="filled"
      />
    </KitSection>
  )
}

function ChoiceKit() {
  return (
    <KitSection title="Choices">
      <div className="grid gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex items-center gap-2 text-sm font-medium">
            <Checkbox checked aria-label="Checked option" />
            Checked
          </label>
          <label className="inline-flex items-center gap-2 text-sm font-medium">
            <input
              checked
              className="size-4"
              name="theme-lab-radio"
              readOnly
              style={{ accentColor: "var(--bh-interactive-brand-default)" }}
              type="radio"
            />
            Radio
          </label>
        </div>
        <Slider
          aria-label="Theme lab slider"
          defaultValue={[62]}
          showTicks
          size="sm"
          tone="brand"
        />
      </div>
    </KitSection>
  )
}

function LabelKit() {
  return (
    <KitSection title="Badges And Tags">
      <div className="flex flex-wrap items-center gap-2">
        <BrandChip>Brand</BrandChip>
        <Badge color="green" badgeStyle="light" type="dot">
          Success
        </Badge>
        <Badge color="amber" badgeStyle="light" type="dot">
          Warning
        </Badge>
        <Badge color="danger" badgeStyle="light" type="dot">
          Danger
        </Badge>
        <Tag state="active" size="xs">
          Brand tag
        </Tag>
        <Tag type="dot" size="xs">
          Signal tag
        </Tag>
      </div>
    </KitSection>
  )
}

function NavigationKit({ rtl }: { rtl: boolean }) {
  return (
    <KitSection title="Navigation">
      <Tabs
        ariaLabel="Theme lab tabs"
        defaultActiveIndex={1}
        dir={rtl ? "rtl" : "ltr"}
        items={["Overview", "Orders", "Billing"]}
        size="sm"
        variant="segment"
      />
      <div className="grid gap-3">
        <Pagination
          className="[--bh-pagination-numeric-width:100%]"
          page={2}
          pages={[1, 2, 3, "ellipsis"]}
          showCaption={false}
          variant="soft"
        />
        <SelectMenu className="w-full border border-[var(--bh-border-default)] shadow-none">
          <SelectMenuItem label="Edit theme" selected />
          <SelectMenuItem label="Duplicate" addonText="D" />
          <SelectMenuItem disabled label="Retired option" />
        </SelectMenu>
      </div>
    </KitSection>
  )
}

function FeedbackKit({ rtl }: { rtl: boolean }) {
  return (
    <KitSection title="Feedback">
      <Banner
        actionLabel="Review"
        color="brand-light"
        content="title-description"
        description="Brand surface beside status tones."
        dir={rtl ? "rtl" : "ltr"}
        linkLabel="Open"
        showIcon
        size="floating"
        title="Theme check"
        type="single-action-inline"
      />
      <div className="grid gap-2">
        <ToneBanner tone="brand" label="Brand" />
        <ToneBanner tone="success" label="Success" />
        <ToneBanner tone="warning" label="Warning" />
      </div>
      <div className="flex items-center gap-3">
        <AvatarGroup>
          <Avatar>
            <AvatarFallback>BA</AvatarFallback>
            <AvatarBadge />
          </Avatar>
          <Avatar>
            <AvatarFallback>TH</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+3</AvatarGroupCount>
        </AvatarGroup>
        <span className="text-sm text-[var(--bh-content-subtle)]">
          Avatar stack
        </span>
      </div>
    </KitSection>
  )
}

function DataKit() {
  return (
    <KitSection title="Data">
      <div className="overflow-x-auto rounded-md border border-[var(--bh-border-default)]">
        <table className="w-full min-w-[18rem] text-sm">
          <thead className="bg-[var(--bh-bg-neutral-subtle)] text-[var(--bh-content-subtle)]">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Item</th>
              <th>Status</th>
              <th className="text-end">Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--bh-border-subtle)]">
            <tr className="[&>td]:px-3 [&>td]:py-2">
              <td className="font-medium">Button</td>
              <td>
                <Badge color="green" badgeStyle="light">
                  Pass
                </Badge>
              </td>
              <td className="text-end">98</td>
            </tr>
            <tr className="[&>td]:px-3 [&>td]:py-2">
              <td className="font-medium">Warning</td>
              <td>
                <Badge color="amber" badgeStyle="light">
                  Watch
                </Badge>
              </td>
              <td className="text-end">76</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Accordion type="single" defaultValue="contrast" collapsible variant="soft" size="sm">
        <AccordionItem value="contrast">
          <AccordionTrigger>Contrast details</AccordionTrigger>
          <AccordionContent>
            Brand surfaces, borders, and content tones are scoped to this cell.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </KitSection>
  )
}

function KitSection({
  children,
  title,
}: {
  children: React.ReactNode
  title: string
}) {
  return (
    <section className="grid gap-2.5">
      <h3 className="text-xs font-semibold uppercase tracking-normal text-[var(--bh-content-muted)]">
        {title}
      </h3>
      <div className="grid gap-3">{children}</div>
    </section>
  )
}

function BrandChip({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex h-6 items-center rounded-full border px-2 text-xs font-medium"
      style={{
        background: "var(--bh-bg-brand-subtle)",
        borderColor: "var(--bh-border-brand-subtle)",
        color: "var(--bh-content-brand-default)",
      }}
    >
      {children}
    </span>
  )
}

function ToneBanner({ label, tone }: { label: string; tone: Tone }) {
  return (
    <div
      className="flex min-h-10 items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium"
      style={{
        background: toneStyles[tone].background,
        borderColor: toneStyles[tone].border,
        color: toneStyles[tone].color,
      }}
    >
      <CheckIcon aria-hidden="true" className="size-4 shrink-0" />
      <span className="min-w-0 truncate">{label}</span>
    </div>
  )
}
