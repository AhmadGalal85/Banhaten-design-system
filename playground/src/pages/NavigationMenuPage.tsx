import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function NavigationMenuPage() {
  return (
    <section id="navigation-menu" className="pb-8">
      <ComponentPageHeader
        title="Navigation Menu"
        description="Radix NavigationMenu-backed top navigation with trigger, content, link, viewport, and indicator parts."
      />

      <RegistryComponentDocs componentId="navigation-menu" />
    </section>
  )
}
