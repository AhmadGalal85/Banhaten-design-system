import type { ChartDatum, ChartSpec } from "./chart-options"

export type ChartBlockDefinition = {
  title: string
  description: string
  spec: ChartSpec
  periods?: { label: string; count: number }[]
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const monthly = (keys: string[], values: number[][]): ChartDatum[] => values.map((row, index) => ({
  name: months[index % 12] + (values.length > 12 ? ` '${24 + Math.floor(index / 12)}` : ""),
  ...Object.fromEntries(keys.map((key, column) => [key, row[column]])),
}))
const monthPeriods = [{ label: "3 months", count: 3 }, { label: "6 months", count: 6 }, { label: "All", count: Infinity }]
const series = (key: string, label: string, colorIndex: number) => ({ key, label, colorIndex })

// Illustrative source datasets, adapted from EvilCharts' MIT-licensed ECharts blocks.
// All visual decisions live in the shared token-aware option builders and block CSS.
export const chartBlockDefinitions = {
  latency: {
    title: "Ticket Queue Wait",
    description: "Banha station ticket wait by percentile, in seconds.",
    periods: [{ label: "5 minutes", count: 5 }, { label: "15 minutes", count: 15 }, { label: "All", count: Infinity }],
    spec: {
      family: "area", curve: "linear", variant: "gradient", hoverHighlight: true,
      series: [series("p99", "P99 (s)", 3), series("p95", "P95 (s)", 2), series("p75", "P75 (s)", 4), series("p50", "P50 (s)", 0)],
      data: [
        [188, 92, 44, 20], [196, 95, 46, 21], [181, 89, 43, 20], [192, 94, 47, 22],
        [205, 99, 45, 21], [187, 91, 44, 20], [179, 88, 42, 19], [198, 96, 46, 21],
        [210, 101, 48, 22], [194, 93, 45, 21], [202, 97, 47, 22], [215, 104, 49, 23],
        [231, 112, 52, 23], [278, 131, 57, 24], [306, 142, 61, 25], [289, 135, 58, 24],
        [247, 118, 53, 23], [216, 105, 49, 22], [201, 97, 46, 21], [193, 94, 45, 21],
        [186, 90, 44, 20], [199, 96, 46, 21], [207, 100, 47, 22], [191, 92, 45, 20],
        [184, 89, 43, 20], [196, 95, 46, 21], [209, 101, 48, 22], [198, 96, 46, 21], [204, 98, 46, 21],
      ].map(([p99, p95, p75, p50], index) => ({ name: `13:${String(index + 6).padStart(2, "0")}`, p99, p95, p75, p50 })),
    },
  },
  portfolio: {
    title: "Pharmacy Branch Sales", description: "Compare daily sales at two Farid Nada Pharmacy branches, in EGP.",
    periods: [{ label: "7 days", count: 7 }, { label: "14 days", count: 14 }, { label: "All", count: Infinity }],
    spec: {
      family: "area", curve: "step", variant: "dotted", hoverReveal: true,
      series: [series("portfolioA", "Atrib branch (EGP)", 0), series("portfolioB", "Toukh branch (EGP)", 1)],
      data: [
        [53916, 53670], [54380, 53080], [54760, 52460], [54480, 51880], [54060, 51340],
        [53820, 50900], [53520, 50520], [53240, 50200], [53080, 49960], [52840, 49760],
        [52700, 49640], [52520, 49600], [52420, 49720], [52340, 49980], [52240, 50360],
        [52140, 50820], [52080, 51340], [52020, 51900], [51960, 52440], [51900, 52960],
        [51860, 53420], [51800, 53780], [51740, 54040], [51700, 54200], [51640, 54300],
        [51580, 54320], [51538, 54287],
      ].map(([portfolioA, portfolioB], index) => ({ name: index < 10 ? `Dec ${index + 22}` : `Jan ${index - 9}`, portfolioA, portfolioB })),
    },
  },
  benchmark: {
    title: "Course Enrollment", description: "Weekly Banha University enrollments vs the target.",
    periods: [{ label: "Recent 4", count: 4 }, { label: "Recent 12", count: 12 }, { label: "All", count: Infinity }],
    spec: {
      family: "area", curve: "step", legend: true,
      series: [{ ...series("actual", "Actual", 0), variant: "hatched" }, { ...series("target", "Target", 4), type: "line", stroke: "dashed" }],
      data: [
        ["Jan 1", 240, 125], ["Jan 8", 240, 125], ["Jan 15", 175, 200], ["Jan 22", 175, 200],
        ["Feb 1", 175, 200], ["Feb 8", 260, 125], ["Feb 15", 260, 125], ["Feb 22", 260, 125],
        ["Mar 1", 260, 190], ["Mar 8", 335, 190], ["Mar 15", 335, 190], ["Mar 22", 335, 390],
        ["Apr 1", 335, 390], ["Apr 8", 335, 390], ["Apr 15", 190, 390], ["Apr 22", 215, 305],
        ["May 1", 215, 305], ["May 8", 215, 175], ["May 15", 215, 175], ["May 22", 275, 175], ["Jun 1", 275, 245],
      ].map(([name, actual, target]) => ({ name, actual, target })),
    },
  },
  audience: {
    title: "Library Visits", description: "Monthly visits to the Banha University library.", periods: monthPeriods,
    spec: { family: "area", curve: "monotone", variant: "gradient", series: [{ key: "listeners", label: "Visits", colorIndices: [1, 4, 5] }],
      data: monthly(["listeners"], [[2980], [3120], [3460], [3380], [3720], [4180], [4560]]) },
  },
  payouts: {
    title: "Overtime Pay", description: "Your overtime, paid and pending by month, in EGP.", periods: monthPeriods,
    spec: { family: "line", curve: "monotone", legend: true,
      series: [{ key: "payouts", label: "Paid (EGP)", colorIndices: [2, 7] }, { key: "pending", label: "Pending (EGP)", colorIndices: [4, 5] }],
      data: monthly(["payouts", "pending"], [[312, 548], [388, 502], [342, 561], [455, 470], [521, 398], [486, 441], [573, 372], [640, 316], [598, 358], [662, 284], [617, 331], [690, 262]]) },
  },
  shipments: {
    title: "Parcel Pickups", description: "Nile Shipping pickups in Banha, slot by slot, this week and last week.",
    periods: [{ label: "2 days", count: 8 }, { label: "4 days", count: 16 }, { label: "All", count: Infinity }],
    spec: { family: "line", curve: "linear", legend: true,
      series: [series("current", "This week", 0), { ...series("previous", "Last week", 4), stroke: "dashed" }],
      data: [[14, 34], [9, 41], [18, 37], [26, 29], [31, 24], [27, 33], [19, 45], [12, 52], [16, 47], [22, 39], [15, 44], [11, 50], [17, 43], [24, 31], [20, 26], [13, 22], [21, 28], [29, 36], [34, 42], [28, 55], [23, 49], [30, 40], [36, 35], [32, 44]]
        .map(([current, previous], index) => ({ name: `${["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"][Math.floor(index / 4)]} ${index % 4 + 1}`, current, previous })) },
  },
  peak: {
    title: "Peak Week", description: "Walk-in and booked visits at Atrib Clinics, with the busiest week highlighted.",
    periods: [{ label: "4 weeks", count: 4 }, { label: "8 weeks", count: 8 }, { label: "All", count: Infinity }],
    spec: { family: "bar", stack: "stacked", highlightMax: true, legend: true,
      series: [series("organic", "Walk-in", 0), series("paid", "Booked", 4)],
      data: [[128, 74], [164, 91], [142, 66], [199, 108], [176, 84], [231, 167], [208, 96], [287, 158], [244, 112], [196, 88], [221, 103], [173, 79]]
        .map(([organic, paid], index) => ({ name: `W${String(index + 1).padStart(2, "0")}`, organic, paid })) },
  },
  grid: {
    title: "Grid Bar Chart", description: "Hourly ticket sales at Banha station, shown as columns of cells.",
    periods: [{ label: "6 hours", count: 6 }, { label: "12 hours", count: 12 }, { label: "All", count: Infinity }],
    spec: { family: "bar", variant: "blocks", series: [series("sessions", "Tickets", 0)],
      data: [42, 28, 19, 14, 12, 18, 34, 66, 98, 124, 147, 163, 158, 171, 186, 174, 152, 138, 119, 96, 84, 71, 58, 47]
        .map((sessions, index) => ({ name: `${String(index).padStart(2, "0")}:00`, sessions })) },
  },
  monospace: {
    title: "Monospace Bar Chart", description: "Monthly Qalyubia Fresh sales, with bars that expand on hover.", periods: monthPeriods,
    spec: { family: "bar", variant: "expandable", series: [series("sales", "Sales (EGP)", 0)],
      data: monthly(["sales"], [342, 876, 512, 629, 458, 781, 394, 925, 647, 532, 803, 271, 388, 912, 564, 671, 499, 838, 427, 968, 702, 585, 861, 314].map((value) => [value])) },
  },
  "market-share": {
    title: "Market Share", description: "Illustrative courier market value by company, in billions of EGP.",
    spec: { family: "pie", variant: "padded", series: [series("value", "Value (EGP billions)", 0)],
      data: [{ name: "Nile Shipping", value: 27 }, { name: "Delta Express", value: 21 }, { name: "Qalyub Post", value: 13 }, { name: "Atrib Couriers", value: 21 }, { name: "Corniche Cargo", value: 6 }, { name: "Toukh Freight", value: 12 }] },
  },
  "progress-rings": {
    title: "Progress Rings", description: "What slows Atrib Labs projects: illustrative findings from 1,240 survey responses.",
    spec: { family: "pie", series: [series("value", "Respondents (%)", 0)], data: [
      { name: "Waiting on client feedback", value: 48 }, { name: "Unclear estimates", value: 67 },
    ] },
  },
  "revenue-mix": {
    title: "Revenue Mix", description: "Qalyubia Fresh revenue by sales channel, in EGP.",
    spec: { family: "pie", variant: "padded", series: [series("value", "Revenue (EGP)", 0)], data: [
      { name: "Shop counter", value: 52400 }, { name: "Delivery app", value: 38900 }, { name: "Wholesale", value: 24150 }, { name: "Friday market", value: 16300 },
    ] },
  },
  "reliability-score": {
    title: "Reliability Score", description: "Nile Shipping delivery reliability: 842 out of 1,000, in the excellent band.",
    spec: { family: "pie", variant: "padded", data: [
      { name: "At risk", from: 0, value: 450 }, { name: "Fair", from: 450, value: 200 }, { name: "Good", from: 650, value: 170 }, { name: "Excellent", from: 820, value: 180 },
    ], series: [series("value", "Band width", 0)] },
  },
  budget: {
    title: "Monthly Budget", description: "The share and amount of the Atrib Labs monthly budget in each category.",
    spec: { family: "radial", max: 100, series: [series("value", "Share (%)", 0)], data: [
      { name: "Payroll", value: 46, amount: 920000 }, { name: "Office and utilities", value: 21, amount: 420000 }, { name: "Marketing", value: 14, amount: 280000 }, { name: "Software", value: 10, amount: 200000 }, { name: "Training", value: 9, amount: 180000 },
    ] },
  },
  ride: {
    title: "Ride Summary", description: "A Friday ride along the Banha corniche: distance, elevation, energy and cadence against their goals.",
    spec: { family: "radial", data: [
      { name: "Distance", value: 18.4, goal: 25, unit: "km" }, { name: "Elevation", value: 312, goal: 450, unit: "m" },
      { name: "Energy", value: 684, goal: 1200, unit: "kJ" }, { name: "Cadence", value: 82, goal: 95, unit: "rpm" },
    ] },
  },
  "cache-tiers": {
    title: "Cache Tiers", description: "How the Nile Shipping tracker served 1,000 requests across four cache tiers.",
    spec: { family: "radial", variant: "semi", max: 100, series: [series("value", "Share (%)", 0)], data: [
      { name: "L1 Memory", value: 61, count: 610 }, { name: "L2 Regional", value: 24, count: 240 },
      { name: "Edge Overflow", value: 10, count: 100 }, { name: "Origin Fetch", value: 5, count: 50 },
    ] },
  },
  allocation: {
    title: "Fund Allocation", description: "Where the Atrib Labs savings fund flows, in thousands of EGP.",
    spec: { family: "sankey", variant: "gradient", labels: "inside", data: [],
      nodes: ["Inflow", "Equities", "Bonds", "Cash", "Growth", "Income", "Reserve"].map((name) => ({ name })),
      links: [[0, 1, 78], [0, 2, 46], [0, 3, 24], [1, 4, 52], [1, 5, 26], [2, 5, 19], [2, 6, 27], [3, 4, 9], [3, 6, 15]]
        .map(([source, target, value]) => ({ source, target, value })) },
  },
  pipeline: {
    title: "Revenue Pipeline", description: "Qalyubia Fresh's four sales channels flow into four uses, in EGP.",
    spec: { family: "sankey", variant: "gradient", labels: "outside", data: [],
      nodes: ["Shop counter", "Wholesale", "Delivery app", "Friday market", "Pipeline", "New branch", "Equipment", "Staff", "Reserve"].map((name) => ({ name })),
      links: [[0, 4, 31480], [1, 4, 46220], [2, 4, 14960], [3, 4, 28340], [4, 5, 52640], [4, 6, 9180], [4, 7, 12470], [4, 8, 46710]]
        .map(([source, target, value]) => ({ source, target, value })) },
  },
} satisfies Record<string, ChartBlockDefinition>

export type ChartBlockId = keyof typeof chartBlockDefinitions

export const chartBlocks = (Object.entries(chartBlockDefinitions) as [ChartBlockId, ChartBlockDefinition][])
  .map(([id, definition]) => ({ id, title: definition.title, description: definition.description, family: definition.spec.family }))

export function getChartBlockSpec(block: ChartBlockId, period = "All"): ChartSpec {
  const definition: ChartBlockDefinition = chartBlockDefinitions[block]
  const count = definition.periods?.find((entry) => entry.label === period)?.count ?? Infinity
  return { ...definition.spec, data: definition.spec.data.slice(-count) }
}
