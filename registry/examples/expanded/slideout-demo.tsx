import { Slideout } from "@/components/ui/expanded/Slideout"

export function SlideoutDemo() {
  return (
    <Slideout
      actionLabel="Action"
      closeLabel="Close"
      primaryActionLabel="Apply"
      secondaryActionLabel="Cancel"
      title="Heading"
    >
      <p>Slideout content</p>
    </Slideout>
  )
}
