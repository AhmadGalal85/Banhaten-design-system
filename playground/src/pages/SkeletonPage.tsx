import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function SkeletonPage() {
  return (
    <section id="skeleton" className="pb-8">
      <ComponentPageHeader
        title="Skeleton"
        description="Token-built loading placeholders for text, media, avatars, actions, forms, cards, lists, tables, and RTL product surfaces."
      />

      <RegistryComponentDocs componentId="skeleton" />
    </section>
  )
}
