import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function ContextMenuPage() {
  return (
    <section id="context-menu" className="pb-8">
      <ComponentPageHeader
        title="Context Menu"
        description="Radix ContextMenu-backed right-click menu with submenus, checks, radios, labels, and shortcuts."
      />

      <RegistryComponentDocs componentId="context-menu" />
    </section>
  )
}
