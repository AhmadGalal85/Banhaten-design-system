import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function ScrollAreaPage() {
  return (
    <section id="scroll-area" className="pb-8">
      <ComponentPageHeader
        title="Scroll Area"
        description="Radix Scroll Area wrapper with tokenized viewport, scrollbar, and thumb styling."
      />

      <RegistryComponentDocs componentId="scroll-area" />
    </section>
  )
}
