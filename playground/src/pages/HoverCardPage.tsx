import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function HoverCardPage() {
  return (
    <section id="hover-card" className="pb-8">
      <ComponentPageHeader
        title="Hover Card"
        description="Radix HoverCard-backed preview surface for rich hover and focus context."
      />

      <RegistryComponentDocs componentId="hover-card" />
    </section>
  )
}
