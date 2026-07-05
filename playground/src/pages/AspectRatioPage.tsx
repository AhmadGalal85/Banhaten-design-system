import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function AspectRatioPage() {
  return (
    <section id="aspect-ratio" className="pb-8">
      <ComponentPageHeader
        title="Aspect Ratio"
        description="Radix Aspect Ratio wrapper for media, previews, and fixed-format product surfaces."
      />

      <RegistryComponentDocs componentId="aspect-ratio" />
    </section>
  )
}
