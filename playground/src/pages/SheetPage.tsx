import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const bodyTextClassName = "text-sm text-[var(--bh-content-subtle)]"

const baseCode = `import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function SheetBase() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open sheet</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Workspace settings</SheetTitle>
          <SheetDescription>
            Review billing, access, and notification settings.
          </SheetDescription>
        </SheetHeader>
        <SheetBody>
          <p className="text-sm text-[var(--bh-content-subtle)]">
            24 members on the Team plan, EGP 2,400 a month.
          </p>
        </SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button size="md" variant="soft">
              Cancel
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button size="md">Save changes</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}`

export function SheetPage() {
  return (
    <ComponentDocPage
      componentId="sheet"
      title="Sheet"
      description="Deprecated: Sheet is now Slideout, with the same parts. Sheet remains available in 0.15.0."
      base={{
        children: (
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">Open sheet</Button>
            </SheetTrigger>
            <SheetContent data-audit-sheet>
              <SheetHeader>
                <SheetTitle>Workspace settings</SheetTitle>
                <SheetDescription>
                  Review billing, access, and notification settings.
                </SheetDescription>
              </SheetHeader>
              <SheetBody>
                <p className={bodyTextClassName}>
                  24 members on the Team plan, EGP 2,400 a month.
                </p>
              </SheetBody>
              <SheetFooter>
                <SheetClose asChild>
                  <Button size="md" variant="soft">
                    Cancel
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button size="md">Save changes</Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        ),
        code: baseCode,
      }}
      alternatives={sheetAlternatives}
    />
  )
}

function ControlledSheetExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button onClick={() => setOpen(true)} size="md">
        Open from outside
      </Button>
      <p className={bodyTextClassName}>The sheet is {open ? "open" : "closed"}.</p>
      <Sheet onOpenChange={setOpen} open={open}>
        <SheetContent data-audit-sheet side="end">
          <SheetHeader>
            <SheetTitle>Leave approved</SheetTitle>
            <SheetDescription>
              Laila approved your leave for 24–25 November.
            </SheetDescription>
          </SheetHeader>
          <SheetBody>
            <p className={bodyTextClassName}>Your calendar now shows you as away.</p>
          </SheetBody>
          <SheetFooter>
            <Button onClick={() => setOpen(false)} size="md" variant="soft">
              Done
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}

const sheetAlternatives: DocAlternative[] = [
  {
    id: "sides",
    title: "Placement",
    code: `<div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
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
          <p className="text-sm text-[var(--bh-content-subtle)]">
            24 members on the Team plan, EGP 2,400 a month.
          </p>
        </SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button size="md" variant="soft">
              Cancel
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button size="md">Save changes</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ))}
</div>`,
    children: (
      <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
        {(["start", "end", "top", "bottom"] as const).map((side) => (
          <Sheet key={side}>
            <SheetTrigger asChild>
              <Button size="md" variant="outline">
                {side}
              </Button>
            </SheetTrigger>
            <SheetContent data-audit-sheet side={side}>
              <SheetHeader>
                <SheetTitle>Workspace settings</SheetTitle>
                <SheetDescription>
                  Review billing, access, and notification settings.
                </SheetDescription>
              </SheetHeader>
              <SheetBody>
                <p className={bodyTextClassName}>
                  24 members on the Team plan, EGP 2,400 a month.
                </p>
              </SheetBody>
              <SheetFooter>
                <SheetClose asChild>
                  <Button size="md" variant="soft">
                    Cancel
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button size="md">Save changes</Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: `<div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
  {(["sm", "default", "lg"] as const).map((size) => (
    <Sheet key={size}>
      <SheetTrigger asChild>
        <Button size="md" variant="outline">
          {size}
        </Button>
      </SheetTrigger>
      <SheetContent side="end" size={size}>
        <SheetHeader>
          <SheetTitle>Workspace settings</SheetTitle>
          <SheetDescription>
            Review billing, access, and notification settings.
          </SheetDescription>
        </SheetHeader>
        <SheetBody>
          <p className="text-sm text-[var(--bh-content-subtle)]">
            24 members on the Team plan, EGP 2,400 a month.
          </p>
        </SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button size="md" variant="soft">
              Cancel
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button size="md">Save changes</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ))}
</div>`,
    children: (
      <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
        {(["sm", "default", "lg"] as const).map((size) => (
          <Sheet key={size}>
            <SheetTrigger asChild>
              <Button size="md" variant="outline">
                {size}
              </Button>
            </SheetTrigger>
            <SheetContent data-audit-sheet side="end" size={size}>
              <SheetHeader>
                <SheetTitle>Workspace settings</SheetTitle>
                <SheetDescription>
                  Review billing, access, and notification settings.
                </SheetDescription>
              </SheetHeader>
              <SheetBody>
                <p className={bodyTextClassName}>
                  24 members on the Team plan, EGP 2,400 a month.
                </p>
              </SheetBody>
              <SheetFooter>
                <SheetClose asChild>
                  <Button size="md" variant="soft">
                    Cancel
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button size="md">Save changes</Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        ))}
      </div>
    ),
  },
  {
    id: "no-close-button",
    title: "Without close button",
    code: `<Sheet>
  <SheetTrigger asChild>
    <Button size="md" variant="outline">
      Hand over tickets
    </Button>
  </SheetTrigger>
  <SheetContent showCloseButton={false}>
    <SheetHeader>
      <SheetTitle>Confirm handover</SheetTitle>
      <SheetDescription>Farida takes over your 12 open tickets.</SheetDescription>
    </SheetHeader>
    <SheetBody>
      <p className="text-sm text-[var(--bh-content-subtle)]">
        She will see your notes on each one.
      </p>
    </SheetBody>
    <SheetFooter>
      <SheetClose asChild>
        <Button size="md" variant="soft">
          Not now
        </Button>
      </SheetClose>
      <SheetClose asChild>
        <Button size="md">Hand over</Button>
      </SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>`,
    children: (
      <Sheet>
        <SheetTrigger asChild>
          <Button size="md" variant="outline">
            Hand over tickets
          </Button>
        </SheetTrigger>
        <SheetContent data-audit-sheet showCloseButton={false}>
          <SheetHeader>
            <SheetTitle>Confirm handover</SheetTitle>
            <SheetDescription>Farida takes over your 12 open tickets.</SheetDescription>
          </SheetHeader>
          <SheetBody>
            <p className={bodyTextClassName}>She will see your notes on each one.</p>
          </SheetBody>
          <SheetFooter>
            <SheetClose asChild>
              <Button size="md" variant="soft">
                Not now
              </Button>
            </SheetClose>
            <SheetClose asChild>
              <Button size="md">Hand over</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    ),
  },
  {
    id: "scrollable",
    title: "Scrollable body",
    code: `<Sheet>
  <SheetTrigger asChild>
    <Button size="md" variant="outline">
      Scan log
    </Button>
  </SheetTrigger>
  <SheetContent side="end" size="lg">
    <SheetHeader>
      <SheetTitle>Scan log</SheetTitle>
      <SheetDescription>Today’s parcel scans at the Banha hub.</SheetDescription>
    </SheetHeader>
    <SheetBody>
      <ul className="grid gap-2 text-sm text-[var(--bh-content-default)]">
        {Array.from({ length: 24 }, (_, index) => (
          <li key={index}>Parcel NS-{2071 + index} scanned</li>
        ))}
      </ul>
    </SheetBody>
    <SheetFooter>
      <SheetClose asChild>
        <Button size="md" variant="soft">
          Close
        </Button>
      </SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>`,
    children: (
      <Sheet>
        <SheetTrigger asChild>
          <Button size="md" variant="outline">
            Scan log
          </Button>
        </SheetTrigger>
        <SheetContent data-audit-sheet side="end" size="lg">
          <SheetHeader>
            <SheetTitle>Scan log</SheetTitle>
            <SheetDescription>Today’s parcel scans at the Banha hub.</SheetDescription>
          </SheetHeader>
          <SheetBody>
            <ul className="grid gap-2 text-sm text-[var(--bh-content-default)]">
              {Array.from({ length: 24 }, (_, index) => (
                <li key={index}>Parcel NS-{2071 + index} scanned</li>
              ))}
            </ul>
          </SheetBody>
          <SheetFooter>
            <SheetClose asChild>
              <Button size="md" variant="soft">
                Close
              </Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: `const [open, setOpen] = React.useState(false)

return (
  <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
    <Button onClick={() => setOpen(true)} size="md">
      Open from outside
    </Button>
    <p className="text-sm text-[var(--bh-content-subtle)]">
      The sheet is {open ? "open" : "closed"}.
    </p>
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetContent side="end">
        <SheetHeader>
          <SheetTitle>Leave approved</SheetTitle>
          <SheetDescription>
            Laila approved your leave for 24–25 November.
          </SheetDescription>
        </SheetHeader>
        <SheetBody>
          <p className="text-sm text-[var(--bh-content-subtle)]">
            Your calendar now shows you as away.
          </p>
        </SheetBody>
        <SheetFooter>
          <Button onClick={() => setOpen(false)} size="md" variant="soft">
            Done
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  </div>
)`,
    children: <ControlledSheetExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="flex flex-wrap gap-[var(--bh-space-md-8)]">
  {(["start", "end"] as const).map((side) => (
    <Sheet key={side}>
      <SheetTrigger asChild>
        <Button size="md" variant="outline">
          {side === "start" ? "لوحة البداية" : "لوحة النهاية"}
        </Button>
      </SheetTrigger>
      <SheetContent dir="rtl" side={side}>
        <SheetHeader>
          <SheetTitle>إعدادات مساحة العمل</SheetTitle>
          <SheetDescription>راجع الفوترة والصلاحيات وإعدادات الإشعارات.</SheetDescription>
        </SheetHeader>
        <SheetBody>
          <p className="text-sm text-[var(--bh-content-subtle)]">
            24 عضوًا في باقة الفريق، 2,400 ج.م شهريًا.
          </p>
        </SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button size="md" variant="soft">
              إلغاء
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button size="md">حفظ التغييرات</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ))}
</div>`,
    children: (
      <div dir="rtl" className="flex flex-wrap gap-[var(--bh-space-md-8)]">
        {(["start", "end"] as const).map((side) => (
          <Sheet key={side}>
            <SheetTrigger asChild>
              <Button size="md" variant="outline">
                {side === "start" ? "لوحة البداية" : "لوحة النهاية"}
              </Button>
            </SheetTrigger>
            <SheetContent data-audit-sheet dir="rtl" side={side}>
              <SheetHeader>
                <SheetTitle>إعدادات مساحة العمل</SheetTitle>
                <SheetDescription>راجع الفوترة والصلاحيات وإعدادات الإشعارات.</SheetDescription>
              </SheetHeader>
              <SheetBody>
                <p className={bodyTextClassName}>
                  24 عضوًا في باقة الفريق، 2,400 ج.م شهريًا.
                </p>
              </SheetBody>
              <SheetFooter>
                <SheetClose asChild>
                  <Button size="md" variant="soft">
                    إلغاء
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button size="md">حفظ التغييرات</Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        ))}
      </div>
    ),
  },
]
