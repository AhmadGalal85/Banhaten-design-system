import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function ChartPage() {
  return (
    <section id="chart" className="pb-8">
      <ComponentPageHeader
        title="Chart"
        description="Recharts wrapper with Banhaten chart tokens, responsive container, tooltip content, and legend content."
      />

      <RegistryComponentDocs componentId="chart" />
    </section>
  )
}
