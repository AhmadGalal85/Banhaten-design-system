import { Slideout } from "@/components/ui/expanded/Slideout"

export function SlideoutDemo() {
  return (
    <Slideout
      actionLabel="Clear all"
      closeLabel="Close"
      primaryActionLabel="Apply"
      secondaryActionLabel="Cancel"
      title="Filters"
    >
      <p>Showing all client tasks</p>
    </Slideout>
  )
}
