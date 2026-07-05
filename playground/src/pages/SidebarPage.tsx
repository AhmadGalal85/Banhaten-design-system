import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function SidebarPage() {
  return (
    <section id="sidebar" className="pb-8">
      <ComponentPageHeader
        title="Sidebar"
        description="Composable app sidebar with collapse state, menu groups, logical start/end placement, and generated sidebar tokens."
      />

      <RegistryComponentDocs componentId="sidebar" />
    </section>
  )
}
