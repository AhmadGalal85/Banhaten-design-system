import { Button } from "@/components/ui/button"
import {
  Slideout,
  SlideoutBody,
  SlideoutClose,
  SlideoutContent,
  SlideoutFooter,
  SlideoutHeader,
  SlideoutTitle,
  SlideoutTrigger,
} from "@/components/ui/slideout"

export function SlideoutDemo() {
  return (
    <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
      {(["floating", "full"] as const).map((variant) => (
        <Slideout key={variant}>
          <SlideoutTrigger asChild>
            <Button size="md" variant="outline">
              {variant === "floating" ? "Open floating" : "Open full"}
            </Button>
          </SlideoutTrigger>
          <SlideoutContent variant={variant}>
            <SlideoutHeader
              action={
                <Button inline size="lg" type="button" variant="link">
                  Clear all
                </Button>
              }
            >
              <SlideoutTitle>Filters</SlideoutTitle>
            </SlideoutHeader>
            <SlideoutBody>
              <p className="text-[length:var(--bh-text-body-md-regular-font-size)] leading-[var(--bh-text-body-md-regular-line-height)] text-[var(--bh-content-subtle)]">
                Showing all client tasks
              </p>
            </SlideoutBody>
            <SlideoutFooter>
              <SlideoutClose asChild>
                <Button size="lg" variant="soft">
                  Cancel
                </Button>
              </SlideoutClose>
              <SlideoutClose asChild>
                <Button size="lg">Apply</Button>
              </SlideoutClose>
            </SlideoutFooter>
          </SlideoutContent>
        </Slideout>
      ))}
    </div>
  )
}
