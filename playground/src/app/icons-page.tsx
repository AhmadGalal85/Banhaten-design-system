import * as React from "react"
import * as BanhatenIcons from "@/components/ui/icons"
import type { Icon } from "@/components/ui/icons"
import { NativeSelect } from "@/components/ui/native-select"

import { ComponentPageHeader } from "../playground/shared"
import {
  EmptyResult,
  FoundationCanvas,
  FoundationSection,
  FoundationToolbar,
  TokenPopover,
  matchesQuery,
} from "./foundation-kit"
import { iconCount, iconGroups, iconName, iconUsage } from "./icon-catalog"

type IconStyle = "outline" | "filled"

// This page draws the whole set, so it loads the whole icon file.
const icons = BanhatenIcons as unknown as Record<string, Icon>
const { CheckCircleIcon, InfoIcon } = BanhatenIcons

/** The same icon in both styles, for the anatomy panel. */
const stylePairs: [string, Icon, Icon][] = [
  ["Star", BanhatenIcons.StarIcon, BanhatenIcons.StarFilledIcon],
  ["Check circle", BanhatenIcons.CheckCircleIcon, BanhatenIcons.CheckCircleFilledIcon],
  ["Error", BanhatenIcons.ErrorIcon, BanhatenIcons.ErrorFilledIcon],
]

function IconPreview({
  icon: Icon,
  size = "var(--bh-icon-size-default)",
  className,
}: {
  icon: Icon
  size?: number | string
  className?: string
}) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <Icon aria-hidden="true" className={className} size={size} />
    </span>
  )
}

export function IconsPage() {
  const [rawQuery, setRawQuery] = React.useState("")
  const [group, setGroup] = React.useState("all")
  const [style, setStyle] = React.useState<IconStyle>("outline")
  const query = rawQuery.trim().toLowerCase()
  const filled = style === "filled"

  const groups = iconGroups
    .filter((item) => group === "all" || group === item.id)
    .map((item) => ({
      ...item,
      icons: item.icons.filter(([name, label]) =>
        matchesQuery(query, name, label, iconName(name), ...(iconUsage[iconName(name)] ?? []))
      ),
    }))
    .filter((item) => item.icons.length > 0)

  return (
    <section id="icons" className="@container/page pb-8">
      <ComponentPageHeader
        title="Icons"
        description="Banhaten's own icons, drawn on one 24px grid in two styles, so they line up with our text and controls."
      />
      <FoundationToolbar
        count={groups.reduce((count, item) => count + item.icons.length, 0)}
        extra={
          <NativeSelect
            aria-label="Icon group"
            className="w-auto"
            size="sm"
            value={group}
            onChange={(event) => setGroup(event.currentTarget.value)}
          >
            <option value="all">All groups</option>
            {iconGroups.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </NativeSelect>
        }
        filter={style}
        filterLabel="Style"
        filterOptions={[
          { value: "outline", label: "Outline" },
          { value: "filled", label: "Filled" },
        ]}
        note="Every icon installs with the first component you add. Names match the Banhaten Icons page in Figma."
        placeholder="Search by icon or component name"
        query={rawQuery}
        total={iconCount}
        unit="icons"
        onFilterChange={setStyle}
        onQueryChange={setRawQuery}
      />

      {!query && group === "all" && <IconAnatomy />}

      {groups.length === 0 && <EmptyResult query={rawQuery} />}

      {groups.map((item) => (
        <FoundationSection key={item.id} id={`icons-${item.id}`} title={item.title}>
          <FoundationCanvas>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2">
              {item.icons.map(([name, label]) => {
                const component = iconName(name, filled)
                const importLine = `import { ${component} } from "@/components/ui/icons"`
                return (
                  <TokenPopover
                    key={name}
                    label={`${label} icon details`}
                    details={{
                      title: label,
                      rows: [
                        ["Component", component],
                        ["Figma", name],
                        ["Used in", iconUsage[component]?.join(", ") || "-"],
                      ],
                      copyLabel: `Copy import for ${component}`,
                      copyValue: importLine,
                      cssVar: importLine,
                      preview: (
                        <span className="flex h-20 items-center justify-center gap-6 rounded-lg bg-[var(--bh-bg-subtle)]">
                          {[16, 20, 24].map((size) => (
                            <IconPreview key={size} icon={icons[component]} size={size} />
                          ))}
                        </span>
                      ),
                    }}
                  >
                    <span className="grid justify-items-center gap-2 rounded-lg px-1 py-3 transition-colors group-hover/token:bg-[var(--bh-bg-subtle-hover)]">
                      <IconPreview icon={icons[component]} className="text-foreground" />
                      <span className="max-w-full truncate text-xs text-muted-foreground">
                        {label}
                      </span>
                    </span>
                  </TokenPopover>
                )
              })}
            </div>
          </FoundationCanvas>
        </FoundationSection>
      ))}
    </section>
  )
}

function IconAnatomy() {
  return (
    <FoundationSection
      id="icons-anatomy"
      title="Size and style"
      description="Icons draw at 20px and fill a 20px slot, so they sit on the same line as 14 and 15px text."
    >
      <div className="grid gap-3 @[44rem]/page:grid-cols-2">
        <FoundationCanvas className="grid content-start gap-4">
          <p className="text-xs font-medium text-muted-foreground">Size</p>
          <div className="flex flex-wrap items-end gap-6">
            <TokenPopover
              className="w-auto"
              label="Icon slot details"
              details={{
                title: "Icon slot",
                rows: [
                  ["Icon", "20px"],
                  ["Slot", "20px (space/4xl-20)"],
                  ["Inset", "0"],
                ],
                cssVar: "--bh-icon-size-default",
                utility: "size-[var(--bh-icon-size-default)]",
              }}
            >
              <span className="grid justify-items-center gap-2">
                {/* Drawn four times larger so the slot is visible. */}
                <span className="bh-smooth-icon relative flex size-20 items-center justify-center rounded-sm bg-[var(--bh-bg-accent-sky-subtle)] shadow-[inset_0_0_0_1px_var(--bh-border-accent-sky-strong)]">
                  <InfoIcon aria-hidden="true" className="size-20" />
                </span>
                <span className="text-xs text-muted-foreground">20 in 20, at 4×</span>
              </span>
            </TokenPopover>
            <div className="grid gap-3">
              {[
                ["Body 15/24", "--bh-text-body-md-regular"],
                ["Control 14/20", "--bh-text-body-sm-medium"],
              ].map(([label, token]) => (
                <span key={label} className="flex items-center gap-2">
                  <span className="bh-smooth-icon flex size-[var(--bh-icon-slot-size-default)] items-center justify-center">
                    <CheckCircleIcon
                      aria-hidden="true"
                      className="size-[var(--bh-icon-size-default)] text-[var(--bh-content-success-default)]"
                    />
                  </span>
                  <span
                    style={{
                      fontSize: `var(${token}-font-size)`,
                      fontWeight: `var(${token}-font-weight)`,
                      lineHeight: `var(${token}-line-height)`,
                    }}
                  >
                    Payment received
                  </span>
                  <span className="text-xs text-muted-foreground">{label}</span>
                </span>
              ))}
            </div>
          </div>
        </FoundationCanvas>

        <FoundationCanvas className="grid content-start gap-4">
          <p className="text-xs font-medium text-muted-foreground">Style</p>
          <div className="grid grid-cols-3 gap-2">
            {stylePairs.map(([label, Outline, Filled]) => (
              <span key={label} className="grid justify-items-center gap-2 rounded-lg py-2">
                <span className="flex items-center gap-3">
                  <IconPreview icon={Outline} size="var(--bh-space-6xl-32)" />
                  <IconPreview icon={Filled} size="var(--bh-space-6xl-32)" />
                </span>
                <span className="text-xs font-medium">{label}</span>
              </span>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Use the outline by default. For selected or finished states, use the filled icon.
          </p>
        </FoundationCanvas>
      </div>
    </FoundationSection>
  )
}
