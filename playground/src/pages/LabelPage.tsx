import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function LabelPage() {
  return (
    <section id="label" className="pb-8">
      <ComponentPageHeader
        title="Label"
        description="Radix-backed accessible label primitive with required markers, optional text, tone variants, disabled styling, and RTL-safe copy."
      />

      <RegistryComponentDocs componentId="label" />
    </section>
  )
}
