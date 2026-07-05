import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function TabsPage() {
  return (
    <section id="tabs" className="pb-8">
      <ComponentPageHeader
        title="Tabs"
        description="Radix Tabs-backed local navigation with underline, segmented, and rounded treatments across size, full-width, controlled, LTR, and RTL states."
      />

      <RegistryComponentDocs componentId="tabs" />
    </section>
  )
}
