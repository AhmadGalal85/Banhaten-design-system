import * as React from "react"
import { DataChart } from "@/components/ui/data-chart"
import type { ChartCurve, ChartSpec } from "@/components/ui/chart-options"
import { NativeSelect } from "@/components/ui/native-select"
import { DocsExampleCard } from "../shared/docs"
import { chartExamples, chartExampleCode } from "./chart-examples"

export function ChartControlsGallery() {
  const [indicator, setIndicator] = React.useState<NonNullable<ChartSpec["legendIndicator"]>>("circle")
  const [dot, setDot] = React.useState<"default" | "border" | "colored-border">("default")
  const [surface, setSurface] = React.useState<NonNullable<ChartSpec["tooltipSurface"]>>("default")
  const [radius, setRadius] = React.useState<NonNullable<ChartSpec["tooltipRadius"]>>("md")
  const [position, setPosition] = React.useState<NonNullable<ChartSpec["tooltipPosition"]>>("variable")
  const [curve, setCurve] = React.useState<ChartCurve>("linear")
  const [cursor, setCursor] = React.useState(true)
  const spec: ChartSpec = React.useMemo(() => ({
    ...chartExamples.line[0].spec,
    series: chartExamples.line[0].spec.series!.map(series => ({ ...series, dots: true, dotStyle: dot, activeDotStyle: dot })),
    legendIndicator: indicator, tooltipSurface: surface, tooltipRadius: radius, tooltipPosition: position, tooltipCursor: cursor, curve, brush: true,
  }), [indicator, dot, surface, radius, position, cursor, curve])
  const options = (values: string[]) => values.map(value => ({ value, label: value.replaceAll("-", " ") }))
  return (
    <div className="bh-chart-gallery">
      <div className="bh-chart-gallery__filters">
        <NativeSelect label="Legend marker" size="md" value={indicator} onChange={event => setIndicator(event.target.value as typeof indicator)} options={options(["square", "circle", "circle-outline", "rounded-square", "rounded-square-outline", "vertical-bar", "horizontal-bar"])} />
        <NativeSelect label="Point marker" size="md" value={dot} onChange={event => setDot(event.target.value as typeof dot)} options={options(["default", "border", "colored-border"])} />
        <NativeSelect label="Tooltip surface" size="md" value={surface} onChange={event => setSurface(event.target.value as typeof surface)} options={options(["default", "translucent"])} />
        <NativeSelect label="Tooltip radius" size="md" value={radius} onChange={event => setRadius(event.target.value as typeof radius)} options={options(["sm", "md", "lg", "xl"])} />
        <NativeSelect label="Tooltip position" size="md" value={position} onChange={event => setPosition(event.target.value as typeof position)} options={options(["variable", "fixed"])} />
        <NativeSelect label="Line curve" size="md" value={curve} onChange={event => setCurve(event.target.value as ChartCurve)} options={options(["linear", "smooth", "bump", "monotone", "monotoneX", "monotoneY", "natural", "step"])} />
        <NativeSelect label="Axis cursor" size="md" value={cursor ? "visible" : "hidden"} onChange={event => setCursor(event.target.value === "visible")} options={options(["visible", "hidden"])} />
      </div>
      <DocsExampleCard id="chart-components-preview" title="Tooltip, legend, dots, and brush" description="Choose a style, hover for values, toggle legend entries, and drag the range handles. The code updates with your selection." code={chartExampleCode({ id: "companions", title: "Chart components", description: "Shared interactive chart components", spec })}>
        <DataChart label="Chart components" spec={spec} />
      </DocsExampleCard>
      <div className="bh-chart-gallery__grid">
        <DocsExampleCard id="chart-components-loading" title="Loading" description="A labelled loading state while data is arriving." code={'<DataChart label="Revenue" loading spec={{ family: "line", data: [] }} />'}>
          <DataChart label="Revenue" loading spec={{ family: "line", data: [] }} />
        </DocsExampleCard>
        <DocsExampleCard id="chart-components-empty" title="Empty" description="A clear message when no data is available." code={'<DataChart label="Revenue" spec={{ family: "line", data: [] }} />'}>
          <DataChart label="Revenue" spec={{ family: "line", data: [] }} />
        </DocsExampleCard>
      </div>
    </div>
  )
}
