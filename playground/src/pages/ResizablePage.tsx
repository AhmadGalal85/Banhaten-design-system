import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function ResizablePage() {
  return (
    <section id="resizable" className="pb-8">
      <ComponentPageHeader
        title="Resizable"
        description="react-resizable-panels-backed split pane primitive with tokenized resize handle."
      />

      <RegistryComponentDocs componentId="resizable" />
    </section>
  )
}
