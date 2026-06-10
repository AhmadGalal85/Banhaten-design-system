import { Slideout, SlideoutFiltersExample } from "@/components/ui/expanded/Slideout"

export function SlideoutDemo() {
  return (
    <Slideout
      actionLabel="Action"
      closeLabel="Close"
      primaryActionLabel="Apply"
      secondaryActionLabel="Cancel"
      title="Heading"
    >
      <SlideoutFiltersExample />
    </Slideout>
  )
}
