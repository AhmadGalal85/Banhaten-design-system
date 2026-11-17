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
            <Button size="md" variant="outline">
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
                <p>Atrib Labs has 24 members on the Team plan, billed EGP 2,400 a month.</p>
                <p>Invoices go to Naguib Fawzy at naguib@banhaten.com.</p>
              </div>
            </SheetBody>
            <SheetFooter>
              <Button size="md" variant="soft">
                Cancel
              </Button>
              <Button size="md">Save changes</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  )
}
