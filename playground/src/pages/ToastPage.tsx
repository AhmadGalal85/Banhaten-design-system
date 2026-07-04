import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function ToastPage() {
  return (
    <section id="toast" className="pb-8">
      <ComponentPageHeader
        title="Toast"
        description="Sonner-style transient feedback primitive with semantic intents, action slot support, token styling, and logical LTR or RTL placement."
      />

      <RegistryComponentDocs componentId="toast" />
    </section>
  )
}
