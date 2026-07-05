import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function MenubarPage() {
  return (
    <section id="menubar" className="pb-8">
      <ComponentPageHeader
        title="Menubar"
        description="Radix Menubar-backed application menu with keyboard navigation and menu item slots."
      />

      <RegistryComponentDocs componentId="menubar" />
    </section>
  )
}
