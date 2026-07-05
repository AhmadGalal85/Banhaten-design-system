import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function KbdPage() {
  return (
    <section id="kbd" className="pb-8">
      <ComponentPageHeader
        title="Kbd"
        description="Keyboard hint primitive for shortcuts, command rows, and form help text."
      />

      <RegistryComponentDocs componentId="kbd" />
    </section>
  )
}
