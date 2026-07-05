import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function CarouselPage() {
  return (
    <section id="carousel" className="pb-8">
      <ComponentPageHeader
        title="Carousel"
        description="Embla-backed carousel with content, item, previous, and next controls."
      />

      <RegistryComponentDocs componentId="carousel" />
    </section>
  )
}
