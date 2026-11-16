import { DataChart } from "@/components/ui/data-chart"

const data = [
  { month: "Jan", revenue: 120 },
  { month: "Feb", revenue: 180 },
  { month: "Mar", revenue: 150 },
  { month: "Apr", revenue: 220 },
]

export function ChartDemo() {
  return (
    <DataChart
      label="Nile Shipping revenue"
      description="Illustrative Nile Shipping revenue from January through April."
      spec={{ family: "area", data, categoryKey: "month", variant: "gradient", series: [{ key: "revenue", label: "Revenue" }], legend: true }}
    />
  )
}
