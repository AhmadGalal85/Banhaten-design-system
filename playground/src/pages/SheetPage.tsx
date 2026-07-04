import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function SheetPage() {
  return (
    <section id="sheet" className="pb-8">
      <ComponentPageHeader
        title="Sheet"
        description="Radix Dialog-based edge panel with logical start/end placement, top and bottom placement, size variants, overlay, close control, and RTL-safe layout."
      />

      <RegistryComponentDocs componentId="sheet" />
    </section>
  )
}
