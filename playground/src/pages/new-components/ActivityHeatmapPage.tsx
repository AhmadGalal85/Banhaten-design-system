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
const periodCopy: Record<
  "en" | "ar",
  Record<ActivityPeriod, string>
> = {
  en: { monthly: "Monthly", weekly: "Weekly", yearly: "Yearly" },
  ar: { monthly: "شهري", weekly: "أسبوعي", yearly: "سنوي" },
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
  columns = 39,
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
      ariaLabel="Weekly visits to Atrib Clinics over the last 39 weeks"
      items={items}
    />
  )
}`

const levelsCode = `<ActivityHeatmap
  ariaLabel="Activity intensity levels from zero through four"
  items={[0, 1, 2, 3, 4].flatMap((level) =>
    Array.from({ length: 7 }, (_, row) => ({
      id: \`\${level}-\${row}\`,
      label: \`Level \${level} of 4\`,
      level,
    })),
  )}
/>`

const periodsCode = `const [period, setPeriod] = useState("weekly")

<>
  <SegmentedControl
    aria-label="Activity period"
    onValueChange={(value) => value && setPeriod(value)}
    value={period}
  >
    {(["weekly", "monthly", "yearly"] as const).map((option) => (
      <SegmentedControlItem key={option} value={option}>
        {option}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
  <ActivityHeatmap
    ariaLabel={\`\${period} visits to Atrib Clinics\`}
    items={itemsByPeriod[period]}
  />
</>`

const rtlCode = `<div dir="rtl">
  <ActivityHeatmap
    ariaLabel="زيارات عيادات أتريب خلال آخر ٣٩ أسبوعاً، عرض أسبوعي"
    dir="rtl"
    items={items}
  />
</div>`

function PeriodDemo({ locale = "en" }: { locale?: "en" | "ar" }) {
  const [period, setPeriod] = React.useState<ActivityPeriod>("weekly")
  const rtl = locale === "ar"
  const offsets: Record<ActivityPeriod, number> = {
    monthly: 6,
    weekly: 0,
    yearly: 11,
  }

  return (
    <section
      className="grid min-w-0 gap-[var(--bh-space-3xl-16)]"
      dir={rtl ? "rtl" : "ltr"}
    >
      <header className="flex min-w-0 items-baseline justify-between gap-[var(--bh-space-3xl-16)]">
        <span className="text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] text-[var(--bh-content-subtle)]">
          {rtl ? "زيارات العيادة" : "Clinic visits"}
        </span>
        <SegmentedControl
          aria-label={rtl ? "فترة النشاط" : "Activity period"}
          onValueChange={(value) => {
            if (typeof value === "string" && value) {
              setPeriod(value as ActivityPeriod)
            }
          }}
          value={period}
        >
          {periods.map((option) => (
            <SegmentedControlItem key={option} value={option}>
              {periodCopy[locale][option]}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </header>

      <ActivityHeatmap
        ariaLabel={
          rtl
            ? `زيارات عيادات أتريب خلال آخر ٣٩ أسبوعاً، عرض ${periodCopy.ar[period]}`
            : `${periodCopy.en[period]} visits to Atrib Clinics over the last 39 weeks`
        }
        dir={rtl ? "rtl" : "ltr"}
        items={createActivityItems(offsets[period], 39, locale)}
      />
    </section>
  )
}

export default function ActivityHeatmapPage() {
  return (
    <ComponentDocPage
      componentId="activity-heatmap"
      title="Activity Heatmap"
      description="A token-only seven-day activity grid with five semantic intensity levels, period-ready composition, responsive horizontal overflow, descriptive cells, and logical RTL placement."
      base={{
        children: (
          <ActivityHeatmap
            ariaLabel="Weekly visits to Atrib Clinics over the last 39 weeks"
            items={baseItems}
          />
        ),
        code: baseCode,
        description:
          "Thirty-nine week columns reproduce the selected dashboard pattern. Cell size, gap, radius, and every intensity color resolve through existing Banhaten tokens.",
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
    description:
      "Seven cells per level show the complete neutral-to-purple scale without introducing a component-specific color ramp.",
    code: levelsCode,
    children: (
      <ActivityHeatmap
        ariaLabel="Activity intensity levels from zero through four"
        items={([0, 1, 2, 3, 4] as ActivityHeatmapLevel[]).flatMap(
          (level) =>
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
    title: "Period switching",
    description:
      "The heatmap stays data-only; a product can compose its own weekly, monthly, or yearly controls around the stable grid API.",
    code: periodsCode,
    children: <PeriodDemo />,
  },
  {
    id: "rtl",
    title: "RTL activity",
    description:
      "Arabic copy and `dir=rtl` place the first supplied week at the logical start edge while retaining the same token contract.",
    code: rtlCode,
    children: <PeriodDemo locale="ar" />,
  },
]
