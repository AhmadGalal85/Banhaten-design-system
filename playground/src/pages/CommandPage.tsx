import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function CommandPage() {
  return (
    <section id="command" className="pb-8">
      <ComponentPageHeader
        title="Command"
        description="cmdk-backed command menu with search, groups, shortcuts, empty state, and keyboard navigation."
      />

      <RegistryComponentDocs componentId="command" />
    </section>
  )
}
