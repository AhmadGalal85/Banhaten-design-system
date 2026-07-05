import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function CollapsiblePage() {
  return (
    <section id="collapsible" className="pb-8">
      <ComponentPageHeader
        title="Collapsible"
        description="Radix Collapsible wrapper for disclosure sections with tokenized trigger and content slots."
      />

      <RegistryComponentDocs componentId="collapsible" />
    </section>
  )
}
