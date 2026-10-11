import * as React from "react"
import { DataChart } from "@/components/ui/data-chart"
import { ChartBlock, chartBlocks } from "@/components/ui/chart-block"
import type { ChartFamily } from "@/components/ui/chart-options"
import { Button } from "@/components/ui/button"
import { NativeSelect } from "@/components/ui/native-select"
import { DocsExampleCard } from "../shared/docs"
import { chartExamples, chartExampleCode, chartFamilyLabels } from "./chart-examples"
import "./charts.css"

export function ChartGallery({ family: providedFamily, idPrefix = "chart-example" }: { family?: ChartFamily; idPrefix?: string }) {
  const [selectedFamily, setFamily] = React.useState<ChartFamily>("area")
  const family = providedFamily ?? selectedFamily
  const examples = chartExamples[family]
  return (
    <div className="bh-chart-gallery">
      {!providedFamily && <div className="bh-chart-gallery__filters" role="group" aria-label="Chart family">
        {Object.entries(chartFamilyLabels).map(([id, label]) => (
          <Button key={id} size="sm" variant={family === id ? "default" : "secondary"} aria-pressed={family === id} onClick={() => setFamily(id as ChartFamily)}>
            {label}
          </Button>
        ))}
      </div>}
      <p className="bh-chart-gallery__caption" aria-live="polite">{examples.length} {chartFamilyLabels[family].toLowerCase()} examples · illustrative data</p>
      <div className="bh-chart-gallery__grid">
        {examples.map(item => (
          <DocsExampleCard key={item.id} id={`${idPrefix}-${item.id}`} title={item.title} description={item.description} code={chartExampleCode(item)}>
            <DataChart label={item.title} description={item.description} spec={item.spec} />
          </DocsExampleCard>
        ))}
      </div>
    </div>
  )
}

export function ChartBlockGallery({ family: providedFamily, idPrefix = "chart-blocks" }: { family?: ChartFamily; idPrefix?: string }) {
  const [selectedFamily, setFamily] = React.useState("all")
  const family = providedFamily ?? selectedFamily
  const blocks = chartBlocks.filter(block => family === "all" || block.family === family)
  return (
    <div className="bh-chart-gallery">
      {!providedFamily && <NativeSelect label="Block family" size="md" value={family} onChange={event => setFamily(event.target.value)} options={[
        { value: "all", label: "All 18 blocks" },
        ...Object.entries(chartFamilyLabels).filter(([id]) => !["composed", "radar"].includes(id)).map(([value, label]) => ({ value, label })),
      ]} />}
      <div className="bh-chart-gallery__grid">
        {blocks.map(block => (
          <DocsExampleCard key={block.id} id={`${idPrefix}-${block.id}`} title={block.title} description={block.description} code={`import { ChartBlock } from "@/components/ui/chart-block"\n\nexport function Example() {\n  return <ChartBlock block="${block.id}" />\n}`}>
            <ChartBlock block={block.id} />
          </DocsExampleCard>
        ))}
      </div>
    </div>
  )
}
