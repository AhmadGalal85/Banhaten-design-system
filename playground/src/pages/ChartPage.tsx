import { ArrowForward as ArrowForwardIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"
import { ChartBlock, chartBlocks } from "@/components/ui/chart-block"
import { DataChart } from "@/components/ui/data-chart"
import type { ChartFamily } from "@/components/ui/chart-options"
import { ComponentPageHeader } from "./shared/inspector"
import { DocsAnchorNav, DocsExampleCard, DocsSection } from "./shared/docs"
import {
  RegistryComponentDocs,
  RegistryPageActions,
} from "./shared/registry-docs"
import { ChartGallery, ChartBlockGallery } from "./charts/chart-gallery"
import { ChartControlsGallery } from "./charts/chart-controls-gallery"
import { chartExamples, chartFamilyLabels } from "./charts/chart-examples"

const chartFamilyDescriptions: Record<ChartFamily, string> = {
  area: "Show trends and totals with filled, textured, and stacked areas.",
  line: "Compare trends with curves, point markers, and interactive series.",
  bar: "Compare categories with grouped, stacked, and patterned bars.",
  composed: "Combine bars, lines, and areas in a single view.",
  radar: "Compare multiple dimensions around a shared scale.",
  pie: "Show a whole and its parts with pie and donut charts.",
  radial: "Track progress and compare values with circular bars.",
  sankey: "Follow the size and direction of flows between stages.",
}

function ChartDirectory() {
  return (
    <ul className="bh-chart-directory" aria-label="Chart listing">
      {(Object.keys(chartFamilyLabels) as ChartFamily[]).map(family => {
        const blockCount = chartBlocks.filter(block => block.family === family).length
        return (
          <li key={family}>
            <a className="bh-chart-directory__link" href={`#${family}-chart`}>
              <span className="bh-chart-directory__heading">{chartFamilyLabels[family]} Chart <ArrowForwardIcon aria-hidden="true" /></span>
              <span className="bh-chart-directory__description">{chartFamilyDescriptions[family]}</span>
              <span className="bh-chart-directory__count">{chartExamples[family].length} examples{blockCount > 0 ? ` · ${blockCount} blocks` : ""}</span>
            </a>
          </li>
        )
      })}
      <li>
        <a className="bh-chart-directory__link" href="#chart-blocks">
          <span className="bh-chart-directory__heading">Blocks <ArrowForwardIcon aria-hidden="true" /></span>
          <span className="bh-chart-directory__description">Ready-made chart cards with metrics and time ranges.</span>
          <span className="bh-chart-directory__count">{chartBlocks.length} blocks</span>
        </a>
      </li>
      <li>
        <a className="bh-chart-directory__link" href="#chart-components">
          <span className="bh-chart-directory__heading">Chart components <ArrowForwardIcon aria-hidden="true" /></span>
          <span className="bh-chart-directory__description">Explore tooltips, legends, markers, brushes, and chart states.</span>
          <span className="bh-chart-directory__count">Shared controls and styles</span>
        </a>
      </li>
    </ul>
  )
}

export function ChartPage() {
  return (
    <section id="chart" className="bh-chart-page">
      <ComponentPageHeader
        actions={<RegistryPageActions componentId="chart" />}
        description="Charts for showing trends, comparisons and parts of a whole."
        title="Charts"
      />
      <p className="bh-chart-page__intro">
        Adapted from <a href="https://evilcharts.com/docs/echarts/area-chart/blocks" target="_blank" rel="noreferrer">EvilCharts</a>, powered by Apache ECharts. Change the site theme or typography to see every chart follow your tokens. Colored glows are removed. All preview data is illustrative.
      </p>
      <DocsAnchorNav items={[
        { href: "#chart-directory", label: "Browse charts" },
        { href: "#chart-preview", label: "Preview" },
        { href: "#chart-rtl", label: "RTL" },
        { href: "#chart-installation", label: "Installation" },
        { href: "#chart-api", label: "API reference" },
      ]} />
      <DocsSection id="chart-directory" title="Browse charts">
        <ChartDirectory />
      </DocsSection>
      <DocsSection id="chart-preview" title="Overview">
        <DocsExampleCard id="chart-base-card" title="Latency percentiles" code={'import { ChartBlock } from "@/components/ui/chart-block"\n\nexport function Example() {\n  return <ChartBlock block="latency" />\n}'}>
          <ChartBlock block="latency" />
        </DocsExampleCard>
      </DocsSection>
      <DocsSection id="chart-rtl" title="Right to left">
        <DocsExampleCard id="chart-rtl-card" title="Arabic monthly revenue" code={'import { DataChart } from "@/components/ui/data-chart"\n\nexport function Example() {\n  return <DataChart dir="rtl" label="الإيرادات الشهرية" spec={{\n    family: "bar",\n    data: [{ name: "يناير", value: 120 }, { name: "فبراير", value: 180 }, { name: "مارس", value: 150 }, { name: "أبريل", value: 220 }],\n    series: [{ key: "value", label: "الإيرادات" }]\n  }} />\n}'}>
          <DataChart dir="rtl" label="الإيرادات الشهرية" spec={{ family: "bar", data: [{ name: "يناير", value: 120 }, { name: "فبراير", value: 180 }, { name: "مارس", value: 150 }, { name: "أبريل", value: 220 }], series: [{ key: "value", label: "الإيرادات" }] }} />
        </DocsExampleCard>
      </DocsSection>
      <RegistryComponentDocs componentId="chart" showNav={false} omitSections={["preview"]} />
    </section>
  )
}

export function ChartFamilyPage({ family }: { family: ChartFamily }) {
  const id = `${family}-chart`
  const label = chartFamilyLabels[family]
  const blockCount = chartBlocks.filter(block => block.family === family).length
  return (
    <section id={id} className="bh-chart-page">
      <ComponentPageHeader description={chartFamilyDescriptions[family]} title={`${label} Chart`} />
      <DocsAnchorNav items={[
        { href: "#chart", label: "All charts" },
        { href: `#${id}-examples`, label: "Examples" },
        ...(blockCount > 0 ? [{ href: `#${id}-blocks`, label: "Blocks" }] : []),
        { href: "#chart-components", label: "Chart components" },
        { href: "#chart-installation", label: "Installation" },
      ]} />
      <DocsSection id={`${id}-examples`} title="Examples">
        <ChartGallery family={family} idPrefix={`${id}-example`} />
      </DocsSection>
      {blockCount > 0 && (
        <DocsSection id={`${id}-blocks`} title={`${label} chart blocks`}>
          <ChartBlockGallery family={family} idPrefix={`${id}-block`} />
        </DocsSection>
      )}
    </section>
  )
}

export function ChartBlocksPage() {
  return (
    <section id="chart-blocks" className="bh-chart-page">
      <ComponentPageHeader
        description="Ready-made chart cards with a title, figures and a chart, to drop into a dashboard."
        title="Chart blocks"
      />
      <DocsAnchorNav items={[
        { href: "#chart", label: "All charts" },
        { href: "#chart-blocks-gallery", label: "Blocks" },
        { href: "#chart-components", label: "Chart components" },
        { href: "#chart-installation", label: "Installation" },
      ]} />
      <DocsSection id="chart-blocks-gallery" title="Ready-made blocks">
        <ChartBlockGallery />
      </DocsSection>
    </section>
  )
}

export function ChartComponentsPage() {
  return (
    <section id="chart-components" className="bh-chart-page">
      <ComponentPageHeader
        description="The shared chart parts: tooltips, legends, markers and the axis cursor, plus loading and empty states."
        title="Chart components"
      />
      <DocsAnchorNav items={[
        { href: "#chart", label: "All charts" },
        { href: "#chart-components-preview", label: "Interactive styles" },
        { href: "#chart-components-loading", label: "Loading" },
        { href: "#chart-components-empty", label: "Empty" },
        { href: "#chart-api", label: "API reference" },
      ]} />
      <DocsSection id="chart-components-styles" title="Interactive styles and states">
        <ChartControlsGallery />
      </DocsSection>
    </section>
  )
}
