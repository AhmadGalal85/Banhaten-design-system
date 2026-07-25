import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts"

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const revenueData = [
  { month: "Jan", revenue: 120 },
  { month: "Feb", revenue: 180 },
  { month: "Mar", revenue: 150 },
  { month: "Apr", revenue: 220 },
]

const channelData = [
  { direct: 90, month: "Jan", referral: 40, revenue: 120 },
  { direct: 120, month: "Feb", referral: 70, revenue: 180 },
  { direct: 100, month: "Mar", referral: 55, revenue: 150 },
  { direct: 140, month: "Apr", referral: 95, revenue: 220 },
]

const categoricalData = [
  { color: "var(--bh-chart-categorical-brand)", name: "Brand", value: 92 },
  { color: "var(--bh-chart-categorical-success)", name: "Success", value: 78 },
  { color: "var(--bh-chart-categorical-warning)", name: "Warning", value: 64 },
  { color: "var(--bh-chart-categorical-danger)", name: "Danger", value: 52 },
  {
    color: "var(--bh-chart-categorical-information)",
    name: "Information",
    value: 44,
  },
  { color: "var(--bh-chart-categorical-purple)", name: "Purple", value: 36 },
  { color: "var(--bh-chart-categorical-aqua)", name: "Aqua", value: 28 },
  { color: "var(--bh-chart-categorical-fuchsia)", name: "Fuchsia", value: 20 },
]

const rtlData = [
  { month: "يناير", revenue: 120 },
  { month: "فبراير", revenue: 180 },
  { month: "مارس", revenue: 150 },
  { month: "أبريل", revenue: 220 },
]

const revenueConfig: ChartConfig = {
  revenue: { color: "var(--bh-chart-1)", label: "Revenue" },
}

const channelConfig: ChartConfig = {
  direct: { label: "Direct" },
  referral: { label: "Referral" },
}

const rtlConfig: ChartConfig = {
  revenue: { color: "var(--bh-chart-1)", label: "الإيراد" },
}

const baseCode = `import { Line, LineChart, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const data = [
  { month: "Jan", revenue: 120 },
  { month: "Feb", revenue: 180 },
  { month: "Mar", revenue: 150 },
  { month: "Apr", revenue: 220 },
]

export function ChartBase() {
  return (
    <ChartContainer config={{ revenue: { color: "var(--bh-chart-1)", label: "Revenue" } }}>
      <LineChart data={data}>
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} width={32} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Line
          dataKey="revenue"
          type="monotone"
          stroke="var(--color-revenue)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  )
}`

const barCode = `<ChartContainer
  className="h-[var(--bh-space-17xl-288)]"
  config={{ revenue: { color: "var(--bh-chart-1)", label: "Revenue" } }}
>
  <BarChart data={revenueData}>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="month" tickLine={false} axisLine={false} />
    <YAxis tickLine={false} axisLine={false} width={32} />
    <ChartTooltip content={<ChartTooltipContent />} />
    <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
  </BarChart>
</ChartContainer>`

const areaCode = `<ChartContainer
  className="h-[var(--bh-space-17xl-288)]"
  config={{ revenue: { color: "var(--bh-chart-1)", label: "Revenue" } }}
>
  <AreaChart data={revenueData}>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="month" tickLine={false} axisLine={false} />
    <YAxis tickLine={false} axisLine={false} width={32} />
    <ChartTooltip content={<ChartTooltipContent />} />
    <Area
      dataKey="revenue"
      type="monotone"
      fill="var(--color-revenue)"
      fillOpacity={0.15}
      stroke="var(--color-revenue)"
      strokeWidth={2}
    />
  </AreaChart>
</ChartContainer>`

const seriesCode = `// No explicit colors: the config order maps onto the categorical tokens.
<ChartContainer
  className="h-[var(--bh-space-17xl-288)]"
  config={{ direct: { label: "Direct" }, referral: { label: "Referral" } }}
>
  <BarChart data={channelData}>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="month" tickLine={false} axisLine={false} />
    <YAxis tickLine={false} axisLine={false} width={32} />
    <ChartTooltip content={<ChartTooltipContent />} />
    <ChartLegend content={<ChartLegendContent />} />
    <Bar dataKey="direct" fill="var(--color-direct)" radius={4} />
    <Bar dataKey="referral" fill="var(--color-referral)" radius={4} />
  </BarChart>
</ChartContainer>`

const tooltipCode = `<div className="grid w-full gap-6 xl:grid-cols-2">
  <ChartContainer
    className="h-[var(--bh-space-17xl-288)]"
    config={{ revenue: { color: "var(--bh-chart-1)", label: "Revenue" } }}
  >
    <LineChart data={revenueData}>
      <XAxis dataKey="month" tickLine={false} axisLine={false} />
      <ChartTooltip content={<ChartTooltipContent />} />
      <Line
        dataKey="revenue"
        type="monotone"
        stroke="var(--color-revenue)"
        strokeWidth={2}
        dot={false}
      />
    </LineChart>
  </ChartContainer>

  <ChartContainer
    className="h-[var(--bh-space-17xl-288)]"
    config={{ revenue: { color: "var(--bh-chart-2)", label: "Revenue" } }}
  >
    <LineChart data={revenueData}>
      <XAxis dataKey="month" tickLine={false} axisLine={false} />
      <ChartTooltip content={<ChartTooltipContent hideLabel />} />
      <Line
        dataKey="revenue"
        type="monotone"
        stroke="var(--color-revenue)"
        strokeWidth={2}
        dot={false}
      />
    </LineChart>
  </ChartContainer>
</div>`

const colorsCode = `const categoricalData = [
  { color: "var(--bh-chart-categorical-brand)", name: "Brand", value: 92 },
  { color: "var(--bh-chart-categorical-success)", name: "Success", value: 78 },
  { color: "var(--bh-chart-categorical-warning)", name: "Warning", value: 64 },
  { color: "var(--bh-chart-categorical-danger)", name: "Danger", value: 52 },
  { color: "var(--bh-chart-categorical-information)", name: "Information", value: 44 },
  { color: "var(--bh-chart-categorical-purple)", name: "Purple", value: 36 },
  { color: "var(--bh-chart-categorical-aqua)", name: "Aqua", value: 28 },
  { color: "var(--bh-chart-categorical-fuchsia)", name: "Fuchsia", value: 20 },
]

<ChartContainer className="h-[var(--bh-space-17xl-288)]">
  <BarChart data={categoricalData}>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="name" tickLine={false} axisLine={false} />
    <YAxis tickLine={false} axisLine={false} width={32} />
    <ChartTooltip content={<ChartTooltipContent hideLabel />} />
    <Bar dataKey="value" radius={4}>
      {categoricalData.map((entry) => (
        <Cell key={entry.name} fill={entry.color} />
      ))}
    </Bar>
  </BarChart>
</ChartContainer>`

const rtlCode = `const rtlData = [
  { month: "يناير", revenue: 120 },
  { month: "فبراير", revenue: 180 },
  { month: "مارس", revenue: 150 },
  { month: "أبريل", revenue: 220 },
]

<div dir="rtl" className="w-full min-w-0">
  <ChartContainer
    className="h-[var(--bh-space-17xl-288)]"
    config={{ revenue: { color: "var(--bh-chart-1)", label: "الإيراد" } }}
  >
    <BarChart data={rtlData}>
      <CartesianGrid vertical={false} />
      <XAxis dataKey="month" tickLine={false} axisLine={false} reversed />
      <YAxis orientation="right" tickLine={false} axisLine={false} width={40} />
      <ChartTooltip content={<ChartTooltipContent />} />
      <Bar
        dataKey="revenue"
        fill="var(--color-revenue)"
        name="الإيراد"
        radius={4}
      />
    </BarChart>
  </ChartContainer>
</div>`

export function ChartPage() {
  return (
    <ComponentDocPage
      componentId="chart"
      title="Chart"
      description="Recharts wrapper with Banhaten chart tokens: a responsive container, config-driven categorical colors, tokenized tooltip and legend content, line, area, and bar compositions, and RTL-safe axis placement."
      base={{
        children: (
          <div className="w-full min-w-0">
            <ChartContainer config={revenueConfig}>
              <LineChart data={revenueData}>
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} width={32} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  dataKey="revenue"
                  type="monotone"
                  stroke="var(--color-revenue)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          </div>
        ),
        code: baseCode,
        description:
          "A single-series line chart in the default container height, with the tokenized tooltip attached. Every alternative below varies one axis of this component.",
      }}
      alternatives={chartAlternatives}
    />
  )
}

const chartAlternatives: DocAlternative[] = [
  {
    id: "bar",
    title: "Bar chart",
    description:
      "The same container and tooltip around a bar series. The cartesian grid picks up the subtle border token automatically.",
    code: barCode,
    children: (
      <div className="w-full min-w-0">
        <ChartContainer
          className="h-[var(--bh-space-17xl-288)]"
          config={revenueConfig}
        >
          <BarChart data={revenueData}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width={32} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
          </BarChart>
        </ChartContainer>
      </div>
    ),
  },
  {
    id: "area",
    title: "Area chart",
    description:
      "An area series reusing the same `--color-revenue` variable for both stroke and fill, so a single config entry controls the whole mark.",
    code: areaCode,
    children: (
      <div className="w-full min-w-0">
        <ChartContainer
          className="h-[var(--bh-space-17xl-288)]"
          config={revenueConfig}
        >
          <AreaChart data={revenueData}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width={32} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              dataKey="revenue"
              type="monotone"
              fill="var(--color-revenue)"
              fillOpacity={0.15}
              stroke="var(--color-revenue)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </div>
    ),
  },
  {
    id: "multi-series",
    title: "Multiple series and legend",
    description:
      "A config entry with no explicit color falls back to the categorical token at its position, so two series stay distinguishable without hand-picked hex values. `ChartLegendContent` renders the tokenized key.",
    code: seriesCode,
    children: (
      <div className="w-full min-w-0">
        <ChartContainer
          className="h-[var(--bh-space-17xl-288)]"
          config={channelConfig}
        >
          <BarChart data={channelData}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width={32} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="direct" fill="var(--color-direct)" radius={4} />
            <Bar dataKey="referral" fill="var(--color-referral)" radius={4} />
          </BarChart>
        </ChartContainer>
      </div>
    ),
  },
  {
    id: "tooltip",
    title: "Tooltip content",
    description:
      "`ChartTooltipContent` renders the popover surface, the series swatch, and the value. `hideLabel` drops the category heading when the axis already carries it.",
    code: tooltipCode,
    children: (
      <div className="grid w-full min-w-0 gap-6 xl:grid-cols-2">
        <ChartContainer
          className="h-[var(--bh-space-17xl-288)]"
          config={revenueConfig}
        >
          <LineChart data={revenueData}>
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              dataKey="revenue"
              type="monotone"
              stroke="var(--color-revenue)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>

        <ChartContainer
          className="h-[var(--bh-space-17xl-288)]"
          config={{ revenue: { color: "var(--bh-chart-2)", label: "Revenue" } }}
        >
          <LineChart data={revenueData}>
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Line
              dataKey="revenue"
              type="monotone"
              stroke="var(--color-revenue)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </div>
    ),
  },
  {
    id: "colors",
    title: "Categorical palette",
    description:
      "All eight `--bh-chart-categorical-*` tokens in the order the container assigns them, applied per bar with Recharts `Cell`.",
    code: colorsCode,
    children: (
      <div className="w-full min-w-0">
        <ChartContainer className="h-[var(--bh-space-17xl-288)]">
          <BarChart data={categoricalData}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="name" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width={32} />
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Bar dataKey="value" radius={4}>
              {categoricalData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic series and category keys with a reversed category axis and the value axis moved to the right, so the chart reads from the right edge inward.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="w-full min-w-0">
        <ChartContainer
          className="h-[var(--bh-space-17xl-288)]"
          config={rtlConfig}
        >
          <BarChart data={rtlData}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} reversed />
            <YAxis
              orientation="right"
              tickLine={false}
              axisLine={false}
              width={40}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar
              dataKey="revenue"
              fill="var(--color-revenue)"
              name="الإيراد"
              radius={4}
            />
          </BarChart>
        </ChartContainer>
      </div>
    ),
  },
]
