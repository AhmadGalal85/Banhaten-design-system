import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function FieldPage() {
  return (
    <section id="field" className="pb-8">
      <ComponentPageHeader
        title="Field"
        description="Accessible form field composition with label, control slot, description, error, grouped fields, fieldsets, validation state, and responsive layout."
      />

      <RegistryComponentDocs componentId="field" />
    </section>
  )
}
