import { Line, LineChart, XAxis, YAxis } from "recharts"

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

export function ChartDemo() {
  return (
    <ChartContainer config={{ revenue: { color: "var(--bh-chart-1)" } }}>
      <LineChart data={data}>
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} width={32} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Line
          dataKey="revenue"
          type="monotone"
          stroke="var(--color-revenue)"
          strokeWidth="var(--bh-icon-stroke-200)"
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  )
}
