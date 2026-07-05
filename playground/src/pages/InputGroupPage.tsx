import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function InputGroupPage() {
  return (
    <section id="input-group" className="pb-8">
      <ComponentPageHeader
        title="Input Group"
        description="Grouped input shell for protocol add-ons, inline actions, prefixes, suffixes, and compact form rows."
      />

      <RegistryComponentDocs componentId="input-group" />
    </section>
  )
}
