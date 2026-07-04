import { ComponentPageHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function AlertDialogPage() {
  return (
    <section id="alert-dialog" className="pb-8">
      <ComponentPageHeader
        title="Alert Dialog"
        description="Radix AlertDialog-backed confirmation surface for destructive or consequential actions with focus safety, semantic intents, and RTL-safe copy."
      />

      <RegistryComponentDocs componentId="alert-dialog" />
    </section>
  )
}
