import * as React from "react"
import { TrendingDownIcon, TrendingUpIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { CardSurface } from "@/components/ui/card"
import { DataChart } from "@/components/ui/data-chart"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"

import type { DemoDirection } from "../types"

type Period = "7d" | "30d" | "90d"

const periods = ["7d", "30d", "90d"] as const

// Revenue per bucket in thousands of dollars, plus order counts and deltas.
const series: Record<
  Period,
  { deltas: number[]; orders: number; revenue: number[] }
> = {
  "7d": { deltas: [12.4, 9.2, -1.8], orders: 3120, revenue: [18.2, 21.4, 19.8, 24.6, 27.1, 22.3, 20.5] },
  "30d": { deltas: [8.1, 5.4, 2.5], orders: 13480, revenue: [96, 104, 99, 118, 126, 131] },
  "90d": { deltas: [21.6, 17.3, 3.7], orders: 28900, revenue: [212, 231, 226, 248, 262, 291] },
}

const copy = {
  ltr: {
    chart: "Revenue over time",
    labels: {
      "30d": ["Oct 1", "Oct 6", "Oct 11", "Oct 16", "Oct 21", "Oct 26"],
      "7d": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      "90d": ["Aug 1", "Aug 16", "Sep 1", "Sep 16", "Oct 1", "Oct 16"],
    },
    metrics: ["Total revenue", "Orders", "Average order value"],
    period: "Reporting period",
    periodNames: { "30d": "30D", "7d": "7D", "90d": "90D" },
    title: "Revenue overview",
    vsPrevious: "vs previous period",
  },
  rtl: {
    chart: "الإيرادات عبر الزمن",
    labels: {
      "30d": ["1 أكت", "6 أكت", "11 أكت", "16 أكت", "21 أكت", "26 أكت"],
      "7d": ["الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"],
      "90d": ["1 أغس", "16 أغس", "1 سبت", "16 سبت", "1 أكت", "16 أكت"],
    },
    metrics: ["إجمالي الإيرادات", "الطلبات", "متوسط قيمة الطلب"],
    period: "فترة التقرير",
    periodNames: { "30d": "30 يوماً", "7d": "7 أيام", "90d": "90 يوماً" },
    title: "نظرة عامة على الإيرادات",
    vsPrevious: "مقارنة بالفترة السابقة",
  },
} as const

const dollars = (thousands: number) =>
  thousands >= 1000
    ? `$${(thousands / 1000).toFixed(2)}M`
    : `$${thousands.toFixed(thousands < 100 ? 1 : 0)}K`

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [period, setPeriod] = React.useState<Period>("7d")
  const { deltas, orders, revenue } = series[period]
  const total = revenue.reduce((sum, value) => sum + value, 0)
  const values = [
    dollars(total),
    orders.toLocaleString("en-US"),
    `$${((total * 1000) / orders).toFixed(2)}`,
  ]

  const spec = React.useMemo(
    () => ({
      categoryKey: "label",
      curve: "smooth" as const,
      data: revenue.map((value, index) => ({
        label: text.labels[period][index],
        revenue: value,
      })),
      family: "area" as const,
      series: [{ key: "revenue", label: text.chart }],
      variant: "gradient" as const,
    }),
    [period, revenue, text]
  )

  return (
    <div className="flex w-full flex-col gap-[var(--bh-space-3xl-16)]" dir={direction}>
      <div className="flex flex-wrap items-center justify-between gap-[var(--bh-space-xl-12)]">
        <h3 className="m-0 text-base font-semibold text-foreground">{text.title}</h3>
        <SegmentedControl
          aria-label={text.period}
          onValueChange={(value) => value && setPeriod(value as Period)}
          value={period}
        >
          {periods.map((id) => (
            <SegmentedControlItem key={id} value={id}>
              {text.periodNames[id]}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(11rem,1fr))] gap-[var(--bh-space-xl-12)]">
        {text.metrics.map((metric, index) => {
          const delta = deltas[index]
          const up = delta >= 0

          return (
            <CardSurface
              className="flex flex-col gap-[var(--bh-space-md-8)] p-[var(--bh-space-3xl-16)]"
              key={metric}
            >
              <p className="m-0 text-sm text-muted-foreground">{metric}</p>
              <p className="m-0 text-2xl font-semibold text-foreground" dir="ltr">
                {values[index]}
              </p>
              <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
                <Badge color={up ? "green" : "danger"} dir="ltr" type="leading-icon">
                  {up ? <TrendingUpIcon aria-hidden="true" /> : <TrendingDownIcon aria-hidden="true" />}
                  {`${up ? "+" : ""}${delta.toFixed(1)}%`}
                </Badge>
                <span className="text-xs text-muted-foreground">{text.vsPrevious}</span>
              </div>
            </CardSurface>
          )
        })}
      </div>

      <CardSurface className="w-full p-[var(--bh-space-3xl-16)]">
        <DataChart
          className="w-full"
          description={`${text.chart}, ${text.periodNames[period]}`}
          dir={direction}
          label={text.chart}
          spec={spec}
        />
      </CardSurface>
    </div>
  )
}
