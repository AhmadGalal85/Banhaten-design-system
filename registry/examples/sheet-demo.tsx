import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function SheetDemo() {
  return (
    <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
      {(["start", "end", "top", "bottom"] as const).map((side) => (
        <Sheet key={side}>
          <SheetTrigger asChild>
            <Button size="sm" variant="outline">
              {side}
            </Button>
          </SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Workspace settings</SheetTitle>
              <SheetDescription>
                Review billing, access, and notification settings.
              </SheetDescription>
            </SheetHeader>
            <SheetBody>
              <div className="grid gap-[var(--bh-space-md-8)] text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-subtle)]">
                <p>Sheets are suited to contextual workflows that need more space than a popover.</p>
                <p>Use logical start and end sides so the panel mirrors in RTL surfaces.</p>
              </div>
            </SheetBody>
            <SheetFooter>
              <Button size="sm" variant="soft">
                Cancel
              </Button>
              <Button size="sm">Save changes</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  )
}
