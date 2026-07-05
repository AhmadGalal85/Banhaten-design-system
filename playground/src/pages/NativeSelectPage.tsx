import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function NativeSelectPage() {
  return (
    <section id="native-select" className="pb-8">
      <ComponentPageHeader
        title="Native Select"
        description="Tokenized native select field for platform forms, mobile fallback, and lightweight option sets."
      />

      <RegistryComponentDocs componentId="native-select" />
    </section>
  )
}
