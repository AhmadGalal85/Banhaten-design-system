import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function ItemPage() {
  return (
    <section id="item" className="pb-8">
      <ComponentPageHeader
        title="Item"
        description="A content-neutral Banhaten row primitive for lists, settings, results, files, and compact summaries, with media, copy, actions, grouping, and RTL-safe composition."
      />
      <RegistryComponentDocs componentId="item" />
    </section>
  )
}
