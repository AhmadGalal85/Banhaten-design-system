import type { ChartSeries, ChartSpec, ChartFamily, ChartVariant } from "@/components/ui/chart-options"

export type ChartExample = { id: string; title: string; description: string; spec: ChartSpec }
export const chartFamilyLabels: Record<ChartFamily, string> = {
  area: "Area", line: "Line", bar: "Bar", composed: "Composed",
  radar: "Radar", pie: "Pie", radial: "Radial", sankey: "Sankey",
}

const monthly = [
  { name: "Jan", desktop: 186, mobile: 80 }, { name: "Feb", desktop: 305, mobile: 200 },
  { name: "Mar", desktop: 237, mobile: 120 }, { name: "Apr", desktop: 173, mobile: 190 },
  { name: "May", desktop: 209, mobile: 130 }, { name: "Jun", desktop: 284, mobile: 140 },
]
// Each family tells its own everyday story over the same monthly figures.
const pair = (desktop: string, mobile: string): ChartSeries[] => [{ key: "desktop", label: desktop }, { key: "mobile", label: mobile }]
const marketSales = pair("Produce", "Poultry")
const clinicVisits = pair("Booked", "Walk-in")
const trainTrips = pair("Express", "Regular")
const kosharyOrders = pair("Delivery", "Dine-in")
const outingRatings = pair("Corniche", "Park")
const familySeries: Partial<Record<ChartFamily, ChartSeries[]>> = {
  area: marketSales, line: clinicVisits, bar: trainTrips, composed: kosharyOrders, radar: outingRatings,
}
// Crates of each mango variety sold this season.
const shares = [
  { name: "Ewais", value: 340 }, { name: "Zebda", value: 280 },
  { name: "Sukkari", value: 220 }, { name: "Keitt", value: 160 },
]
// Share of each leave allowance used this year.
const goals = [{ name: "Annual", value: 78 }, { name: "Medical", value: 62 }, { name: "Casual", value: 45 }]
const radar = [
  { name: "Shade", desktop: 85, mobile: 70 }, { name: "Food", desktop: 92, mobile: 80 },
  { name: "Seating", desktop: 78, mobile: 90 }, { name: "Parking", desktop: 88, mobile: 65 },
  { name: "Price", desktop: 75, mobile: 95 },
]
// A delivery company's revenue streams.
const flow: Pick<ChartSpec, "nodes" | "links"> = {
  nodes: ["Revenue", "River freight", "Storage", "Customs", "Operations", "Profit"].map(name => ({ name })),
  links: [
    { source: "Revenue", target: "River freight", value: 70 },
    { source: "Revenue", target: "Storage", value: 30 },
    { source: "River freight", target: "Customs", value: 35 },
    { source: "River freight", target: "Profit", value: 35 },
    { source: "Storage", target: "Operations", value: 20 },
    { source: "Storage", target: "Profit", value: 10 },
  ],
}

function example(family: ChartFamily, id: string, title: string, description: string, options: Partial<ChartSpec> = {}): ChartExample {
  const series = familySeries[family]
  return { id: `${family}-${id}`, title, description, spec: { family, data: monthly, ...(series ? { series } : {}), legend: true, ...options } }
}

function fillExamples(family: "area" | "bar", variants: [ChartVariant, string, string][]): ChartExample[] {
  return variants.map(([variant, title, description]) => example(family, variant, title, description, { variant }))
}

export const chartExamples: Record<ChartFamily, ChartExample[]> = {
  area: [
    ...fillExamples("area", [
      ["gradient", "Gradient area", "A gentle fade beneath each series, using the categorical palette."],
      ["gradient-reverse", "Reverse gradient", "A fade that builds toward the baseline."],
      ["solid", "Solid area", "A flat translucent fill derived from the area opacity token."],
      ["dotted", "Dotted area", "Dot patterns distinguish areas without relying only on color."],
      ["lines", "Lined area", "Horizontal texture with token-sized spacing."],
      ["hatched", "Hatched area", "Diagonal texture beneath the series."],
    ]),
    example("area", "stacked", "Stacked area", "Compare each series contribution to the total.", { stack: "stacked", variant: "solid" }),
    example("area", "expanded", "Expanded area", "Each category is normalized to 100%.", { stack: "percent", variant: "solid" }),
    example("area", "step", "Stepped area", "Discrete changes between reporting periods.", { curve: "step", variant: "gradient" }),
    example("area", "brush", "Area with brush", "Drag the handles to inspect a smaller range.", { brush: true, variant: "gradient" }),
  ],
  line: [
    example("line", "default", "Line chart", "Clean series strokes with interactive legend and tooltip."),
    example("line", "smooth", "Smooth line", "Continuous curves for trends.", { curve: "smooth" }),
    example("line", "step", "Stepped line", "A step curve for discrete changes.", { curve: "step" }),
    example("line", "dots", "Line with dots", "Visible data points at every observation.", { series: clinicVisits.map(s => ({ ...s, dots: true })) }),
    example("line", "dashed", "Dashed line", "A dashed comparison series.", { series: [clinicVisits[0], { ...clinicVisits[1], stroke: "dashed" }] }),
    example("line", "animated", "Animated dashed line", "Moving dashes respect the reduced motion preference.", { series: [{ ...clinicVisits[0], stroke: "animated-dashed" }] }),
    example("line", "buffer", "Buffer tail", "The final segment is styled as provisional data.", { series: [{ ...clinicVisits[0], buffer: true }] }),
    example("line", "highlight", "Hover highlight", "Hover a series to focus its path.", { hoverHighlight: true }),
    example("line", "reveal", "Hover reveal", "Explore the series progressively with the pointer.", { hoverReveal: true }),
    example("line", "brush", "Line with brush", "Inspect a range while keeping the underlying data available.", { brush: true }),
  ],
  bar: [
    ...fillExamples("bar", [
      ["default", "Bar chart", "Grouped bars with the shared categorical palette."],
      ["hatched", "Hatched bars", "Diagonal pattern fill."],
      ["duotone", "Duotone bars", "Two intensities from the same series color."],
      ["duotone-reverse", "Reverse duotone", "The lighter segment leads the bar."],
      ["gradient", "Gradient bars", "A directional fade within each bar."],
      ["stripped", "Striped bars", "A crisp split between solid and translucent fills."],
      ["blocks", "Block bars", "Discrete stacked marks visualize each value."],
      ["expandable", "Expandable bars", "Bars expand on pointer focus."],
    ]),
    example("bar", "horizontal", "Horizontal bars", "Categories on the vertical axis.", { horizontal: true }),
    example("bar", "stacked", "Stacked bars", "Show contribution and total in the same bar.", { stack: "stacked" }),
    example("bar", "percent", "Percentage bars", "Normalize each category to a percentage.", { stack: "percent" }),
    example("bar", "buffer", "Buffer bar", "The last bar identifies provisional data.", { series: [{ ...trainTrips[0], buffer: true }] }),
    example("bar", "maximum", "Highlight maximum", "Emphasize the highest value in the series.", { series: [trainTrips[0]], highlightMax: true }),
    example("bar", "brush", "Bar with brush", "Select the reporting range with a brush.", { brush: true }),
  ],
  composed: [
    ...(["default", "hatched", "duotone", "gradient", "stripped"] as const).map(variant =>
      example("composed", variant, `${variant === "default" ? "Bar and line" : variant.charAt(0).toUpperCase() + variant.slice(1) + " composition"}`, "Combine bar volume with a line trend on one shared axis.", {
        series: [{ ...kosharyOrders[0], type: "bar", variant }, { ...kosharyOrders[1], type: "line", dots: true }],
      })),
  ],
  radar: [
    ...(["filled", "lines"] as const).flatMap(variant => (["polygon", "circle"] as const).map(grid =>
      example("radar", `${variant}-${grid}`, `${variant === "filled" ? "Filled" : "Line"} radar · ${grid}`, "Compare several dimensions using a consistent value scale.", { data: radar, variant, grid, max: 100 }))),
  ],
  pie: [
    ...(["solid", "donut", "padded", "petal"] as const).map(variant =>
      example("pie", variant, `${variant === "solid" ? "Pie" : variant.charAt(0).toUpperCase() + variant.slice(1)} chart`, "Inspect each category's share of the whole.", { data: shares, series: [{ key: "value", label: "Crates" }], variant })),
    example("pie", "inside", "Inside labels", "Add each slice's percentage on top of it.", { data: shares, series: [{ key: "value", label: "Crates" }], labels: "inside" }),
    example("pie", "outside", "Outside labels", "Labels sit beside the slices with leader lines.", { data: shares, series: [{ key: "value" }], variant: "donut", labels: "outside" }),
  ],
  radial: [
    example("radial", "full", "Full radial", "Concentric progress rings against a shared maximum.", { data: goals, series: [{ key: "value" }], max: 100, variant: "full" }),
    example("radial", "semi", "Semi radial", "A compact half-circle view of progress.", { data: goals, series: [{ key: "value" }], max: 100, variant: "semi" }),
  ],
  sankey: [
    ...(["gradient", "solid", "source", "target"] as const).map(variant =>
      example("sankey", variant, `${variant.charAt(0).toUpperCase() + variant.slice(1)} flow`, "Trace the distribution of values between connected stages.", { data: [], ...flow, variant, labels: "outside", legend: false })),
    example("sankey", "inside", "Inside node labels", "Keep labels within the flow's node columns.", { data: [], ...flow, variant: "gradient", labels: "inside", legend: false }),
  ],
}

export function chartExampleCode(item: ChartExample): string {
  return `import { DataChart } from "@/components/ui/data-chart"\nimport type { ChartSpec } from "@/components/ui/chart-options"\n\nconst spec: ChartSpec = ${JSON.stringify(item.spec, null, 2)}\n\nexport function Example() {\n  return <DataChart label=${JSON.stringify(item.title)} spec={spec} />\n}`
}
