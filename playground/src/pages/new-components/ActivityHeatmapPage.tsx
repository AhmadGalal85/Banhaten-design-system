import * as React from "react"

import {
  ActivityHeatmap,
  type ActivityHeatmapItem,
  type ActivityHeatmapLevel,
} from "@/banban-components/ActivityHeatmap"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"

type ActivityPeriod = "weekly" | "monthly" | "yearly"

const periods: ActivityPeriod[] = ["weekly", "monthly", "yearly"]
const periodLabels: Record<ActivityPeriod, string> = {
  monthly: "Monthly",
  weekly: "Weekly",
  yearly: "Yearly",
}
const periodOffsets: Record<ActivityPeriod, number> = {
  monthly: 6,
  weekly: 0,
  yearly: 11,
}

function levelFromSeed(seed: number): ActivityHeatmapLevel {
  if (seed < 4) return 0
  if (seed < 9) return 1
  if (seed < 14) return 2
  if (seed < 16) return 3
  return 4
}

function createActivityItems(
  seedOffset = 0,
  columns = 36,
  locale: "en" | "ar" = "en"
): ActivityHeatmapItem[] {
  return Array.from({ length: columns * 7 }, (_, index) => {
    const column = Math.floor(index / 7)
    const row = index % 7
    const seed =
      (column * 11 + row * 7 + column * row * 5 + seedOffset) % 17
    const level = levelFromSeed(seed)

    return {
      id: `${seedOffset}-${index}`,
      label:
        locale === "ar"
          ? `الأسبوع ${column + 1}، اليوم ${row + 1}، مستوى النشاط ${level} من 4`
          : `Week ${column + 1}, day ${row + 1}, activity level ${level} of 4`,
      level,
    }
  })
}

const baseItems = createActivityItems()
const rtlItems = createActivityItems(0, 36, "ar")

// The sample data the period and RTL examples generate, as copyable code.
const activityItemsCode = `function levelFromSeed(seed: number): ActivityHeatmapLevel {
  if (seed < 4) return 0
  if (seed < 9) return 1
  if (seed < 14) return 2
  if (seed < 16) return 3
  return 4
}

function createActivityItems(
  seedOffset = 0,
  columns = 36,
  locale: "en" | "ar" = "en"
): ActivityHeatmapItem[] {
  return Array.from({ length: columns * 7 }, (_, index) => {
    const column = Math.floor(index / 7)
    const row = index % 7
    const seed =
      (column * 11 + row * 7 + column * row * 5 + seedOffset) % 17
    const level = levelFromSeed(seed)

    return {
      id: \`\${seedOffset}-\${index}\`,
      label:
        locale === "ar"
          ? \`الأسبوع \${column + 1}، اليوم \${row + 1}، مستوى النشاط \${level} من 4\`
          : \`Week \${column + 1}, day \${row + 1}, activity level \${level} of 4\`,
      level,
    }
  })
}`

const baseCode = `import {
  ActivityHeatmap,
  type ActivityHeatmapItem,
} from "@/components/ui/expanded/ActivityHeatmap"

const items: ActivityHeatmapItem[] = activity.map((level, index) => ({
  id: String(index),
  label: \`Day \${index + 1}, activity level \${level} of 4\`,
  level,
}))

export function ActivityHeatmapBase() {
  return (
    <ActivityHeatmap
      ariaLabel="Weekly visits to the clinic over the last 36 weeks"
      items={items}
    />
  )
}`

const levelsCode = `<ActivityHeatmap
  ariaLabel="Activity intensity levels from zero through four"
  items={([0, 1, 2, 3, 4] as ActivityHeatmapLevel[]).flatMap((level) =>
    Array.from({ length: 7 }, (_, row) => ({
      id: \`\${level}-\${row}\`,
      label: \`Activity level \${level} of 4\`,
      level,
    }))
  )}
/>`

const periodsCode = `${activityItemsCode}

const periodLabels = { monthly: "Monthly", weekly: "Weekly", yearly: "Yearly" }
const periodOffsets = { monthly: 6, weekly: 0, yearly: 11 }

const [period, setPeriod] = React.useState<keyof typeof periodLabels>("weekly")

return (
  <section className="grid min-w-0 gap-[var(--bh-space-3xl-16)]">
    <header className="flex min-w-0 items-baseline justify-between gap-[var(--bh-space-3xl-16)]">
      <span className="text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] text-[var(--bh-content-subtle)]">
        Clinic visits
      </span>
      <SegmentedControl
        aria-label="Activity period"
        onValueChange={(value) => {
          if (typeof value === "string" && value) {
            setPeriod(value as keyof typeof periodLabels)
          }
        }}
        value={period}
      >
        {(["weekly", "monthly", "yearly"] as const).map((option) => (
          <SegmentedControlItem key={option} value={option}>
            {periodLabels[option]}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </header>

    <ActivityHeatmap
      ariaLabel={\`\${periodLabels[period]} visits to the clinic over the last 36 weeks\`}
      items={createActivityItems(periodOffsets[period])}
    />
  </section>
)`

const rtlCode = `${activityItemsCode}

<ActivityHeatmap
  ariaLabel="زيارات العيادة خلال آخر ٣٦ أسبوعاً"
  dir="rtl"
  items={createActivityItems(0, 36, "ar")}
/>`

function PeriodExample() {
  const [period, setPeriod] = React.useState<ActivityPeriod>("weekly")

  return (
    <section className="grid min-w-0 gap-[var(--bh-space-3xl-16)]">
      <header className="flex min-w-0 items-baseline justify-between gap-[var(--bh-space-3xl-16)]">
        <span className="text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] text-[var(--bh-content-subtle)]">
          Clinic visits
        </span>
        <SegmentedControl
          aria-label="Activity period"
          onValueChange={(value) => {
            if (typeof value === "string" && value) {
              setPeriod(value as ActivityPeriod)
            }
          }}
          value={period}
        >
          {periods.map((option) => (
            <SegmentedControlItem key={option} value={option}>
              {periodLabels[option]}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </header>

      <ActivityHeatmap
        ariaLabel={`${periodLabels[period]} visits to the clinic over the last 36 weeks`}
        items={createActivityItems(periodOffsets[period])}
      />
    </section>
  )
}

export default function ActivityHeatmapPage() {
  return (
    <ComponentDocPage
      componentId="activity-heatmap"
      title="Activity Heatmap"
      description="A grid that shades each day by how much activity it had."
      base={{
        children: (
          <ActivityHeatmap
            ariaLabel="Weekly visits to the clinic over the last 36 weeks"
            items={baseItems}
          />
        ),
        code: baseCode,
        description:
          "Thirty-six week columns reproduce the selected dashboard pattern. Cell size, gap, radius, and every intensity color resolve through existing Banhaten tokens.",
      }}
      anatomy={{
        description:
          "The cell is the repeated atomic part. Its dimensions and radius stay fixed while only the semantic intensity token changes.",
        measureSelector: ".ds-activity-heatmap__cell",
        options: [
          {
            id: "level",
            label: "Level",
            values: ([0, 1, 2, 3, 4] as ActivityHeatmapLevel[]).map(
              (level) => ({ id: String(level), label: String(level) })
            ),
          },
        ],
        render: (selection) => {
          const level = Number(selection.level) as ActivityHeatmapLevel

          return (
            <ActivityHeatmap
              ariaLabel={`Activity level ${level} of 4`}
              items={Array.from({ length: 7 }, (_, index) => ({
                id: `${level}-${index}`,
                label: `Activity level ${level} of 4`,
                level,
              }))}
            />
          )
        },
      }}
      alternatives={activityHeatmapAlternatives}
    />
  )
}

const activityHeatmapAlternatives: DocAlternative[] = [
  {
    id: "levels",
    title: "Intensity levels",
    code: levelsCode,
    children: (
      <ActivityHeatmap
        ariaLabel="Activity intensity levels from zero through four"
        items={([0, 1, 2, 3, 4] as ActivityHeatmapLevel[]).flatMap((level) =>
          Array.from({ length: 7 }, (_, row) => ({
            id: `${level}-${row}`,
            label: `Activity level ${level} of 4`,
            level,
          }))
        )}
      />
    ),
  },
  {
    id: "periods",
    title: "Period switch",
    code: periodsCode,
    children: <PeriodExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <ActivityHeatmap
        ariaLabel="زيارات العيادة خلال آخر ٣٦ أسبوعاً"
        dir="rtl"
        items={rtlItems}
      />
    ),
  },
]
