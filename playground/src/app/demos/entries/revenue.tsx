import * as React from "react"
import {
  TrendingDown as TrendingDownIcon,
  TrendingUp as TrendingUpIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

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

// Revenue per bucket in thousands of Egyptian pounds, plus order counts and deltas.
const series: Record<
  Period,
  { deltas: number[]; orders: number; revenue: number[] }
> = {
  "7d": { deltas: [12.4, 9.2, -1.8], orders: 3120, revenue: [910, 1070, 990, 1230, 1355, 1115, 1025] },
  "30d": { deltas: [8.1, 5.4, 2.5], orders: 13480, revenue: [4800, 5200, 4950, 5900, 6300, 6550] },
  "90d": { deltas: [21.6, 17.3, 3.7], orders: 28900, revenue: [10600, 11550, 11300, 12400, 13100, 14550] },
}

const copy = {
  ltr: {
    chart: "Revenue over time",
    labels: {
      "30d": ["Oct 1", "Oct 6", "Oct 11", "Oct 16", "Oct 21", "Oct 26"],
      "7d": ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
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
      "30d": ["1 أكتوبر", "6 أكتوبر", "11 أكتوبر", "16 أكتوبر", "21 أكتوبر", "26 أكتوبر"],
      "7d": ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
      "90d": ["1 أغسطس", "16 أغسطس", "1 سبتمبر", "16 سبتمبر", "1 أكتوبر", "16 أكتوبر"],
    },
    metrics: ["إجمالي الإيرادات", "الطلبات", "متوسط قيمة الطلب"],
    period: "فترة التقرير",
    periodNames: { "30d": "30 يوماً", "7d": "7 أيام", "90d": "90 يوماً" },
    title: "نظرة عامة على الإيرادات",
    vsPrevious: "مقارنة بالفترة السابقة",
  },
} as const

// English reads "EGP 7.7M", Arabic puts the currency after the amount.
function pounds(amount: string, direction: DemoDirection) {
  return direction === "rtl" ? `${amount} ج.م` : `EGP ${amount}`
}

const compact = (thousands: number) =>
  thousands >= 1000 ? `${(thousands / 1000).toFixed(1)}M` : `${thousands.toFixed(0)}K`

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [period, setPeriod] = React.useState<Period>("7d")
  const { deltas, orders, revenue } = series[period]
  const total = revenue.reduce((sum, value) => sum + value, 0)
  const values = [
    pounds(compact(total), direction),
    orders.toLocaleString("en-US"),
    pounds(Math.round((total * 1000) / orders).toLocaleString("en-US"), direction),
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
