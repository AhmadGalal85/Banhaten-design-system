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
  type SheetSide,
  type SheetSize,
} from "@/components/ui/sheet"

const bodyTextClassName =
  "grid gap-[var(--bh-space-md-8)] text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-subtle)]"

const sheetSides: Array<{ id: SheetSide; label: string }> = [
  { id: "start", label: "start" },
  { id: "end", label: "end" },
  { id: "top", label: "top" },
  { id: "bottom", label: "bottom" },
]

const sheetSizes: Array<{ id: SheetSize; label: string }> = [
  { id: "sm", label: "sm" },
  { id: "default", label: "default" },
  { id: "lg", label: "lg" },
]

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
          <p>Atrib Labs has 24 members on the Team plan, billed EGP 2,400 a month.</p>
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

const sidesCode = `<div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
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
          <p>Atrib Labs has 24 members on the Team plan, billed EGP 2,400 a month.</p>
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
</div>`

const sizesCode = `<div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
  {(["sm", "default", "lg"] as const).map((size) => (
    <Sheet key={size}>
      <SheetTrigger asChild>
        <Button size="md" variant="outline">
          {size}
        </Button>
      </SheetTrigger>
      <SheetContent side="end" size={size}>
        {/* header, body, footer */}
      </SheetContent>
    </Sheet>
  ))}
</div>`

const closeCode = `<Sheet>
  <SheetTrigger asChild>
    <Button size="md" variant="outline">
      No close button
    </Button>
  </SheetTrigger>
  <SheetContent showCloseButton={false}>
    <SheetHeader>
      <SheetTitle>Confirm handover</SheetTitle>
      <SheetDescription>
        Farida Mostafa takes over the 12 open support tickets.
      </SheetDescription>
    </SheetHeader>
    <SheetBody>
      <p>She gets the notes on each one, including the Nile Shipping refund of EGP 850.</p>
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
</Sheet>`

const scrollableCode = `<Sheet>
  <SheetTrigger asChild>
    <Button size="md" variant="outline">
      Long content
    </Button>
  </SheetTrigger>
  <SheetContent side="end" size="lg">
    <SheetHeader>
      <SheetTitle>Scan log</SheetTitle>
      <SheetDescription>Today’s parcel scans at the Nile Shipping hub in Banha.</SheetDescription>
    </SheetHeader>
    <SheetBody>
      <div className="grid gap-2">
        {Array.from({ length: 24 }, (_, index) => (
          <div key={index} className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm">
            Parcel NS-{2071 + index} scanned
          </div>
        ))}
      </div>
    </SheetBody>
    <SheetFooter>
      <SheetClose asChild>
        <Button size="md" variant="soft">
          Close
        </Button>
      </SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>`

const controlledCode = `import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"

export function ControlledSheet() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button onClick={() => setOpen(true)} size="md">
        Open from outside
      </Button>
      <p className="text-sm text-muted-foreground">
        open: <code>{String(open)}</code>
      </p>
      <Sheet onOpenChange={setOpen} open={open}>
        <SheetContent side="end">
          <SheetHeader>
            <SheetTitle>Leave approved</SheetTitle>
            <SheetDescription>
              Laila Mansour approved your leave for 24–25 November.
            </SheetDescription>
          </SheetHeader>
          <SheetBody>
            <p>Your calendar now shows you as away, and the team has been told.</p>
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
}`

const rtlCode = `<div dir="rtl" className="flex flex-wrap gap-[var(--bh-space-md-8)]">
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
          <p>لدى أتريب لابز 24 عضوًا في باقة الفريق، بتكلفة 2,400 ج.م شهريًا.</p>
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
</div>`

export function SheetPage() {
  return (
    <ComponentDocPage
      componentId="sheet"
      title="Sheet"
      description="Radix Dialog-based edge panel with logical start/end placement, top and bottom placement, size variants, overlay, optional close control, scrollable body, controlled state, and RTL-safe layout."
      base={{
        children: (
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
                <div className={bodyTextClassName}>
                  <p>
                    Atrib Labs has 24 members on the Team plan, billed EGP 2,400
                    a month.
                  </p>
                </div>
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
        description:
          "The default panel: `side=\"end\"` at the default size, with an overlay, a trapped focus scope, and the corner close control. Everything below varies one axis of this same sheet.",
      }}
      alternatives={sheetAlternatives}
    />
  )
}

const sheetAlternatives: DocAlternative[] = [
  {
    id: "sides",
    title: "Sides",
    description:
      "Logical `start` and `end` plus physical `top` and `bottom`. Start and end read from document direction, so neither needs a per-locale override.",
    code: sidesCode,
    children: (
      <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
        {sheetSides.map((side) => (
          <SheetExample
            key={side.id}
            label={side.label}
            side={side.id}
            title="Workspace settings"
            description="Review billing, access, and notification settings."
            body="Atrib Labs has 24 members on the Team plan, billed EGP 2,400 a month."
          />
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Three sizes. On the inline sides they set the panel width; on top and bottom they set a minimum height, both clamped to the viewport.",
    code: sizesCode,
    children: (
      <div className="grid w-full gap-4">
        <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
          {sheetSizes.map((size) => (
            <SheetExample
              key={`inline-${size.id}`}
              label={`end · ${size.label}`}
              side="end"
              size={size.id}
              title="Workspace settings"
              description={`Inline size ${size.label}.`}
              body="Atrib Labs has 24 members on the Team plan, billed EGP 2,400 a month."
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
          {sheetSizes.map((size) => (
            <SheetExample
              key={`block-${size.id}`}
              label={`bottom · ${size.label}`}
              side="bottom"
              size={size.id}
              title="Workspace settings"
              description={`Block size ${size.label}.`}
              body="Atrib Labs has 24 members on the Team plan, billed EGP 2,400 a month."
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "no-close-button",
    title: "Without the close button",
    description:
      "`showCloseButton={false}` removes the corner affordance only — Escape, the overlay, and any `SheetClose` in the footer still dismiss the panel.",
    code: closeCode,
    children: (
      <SheetExample
        label="No close button"
        showCloseButton={false}
        side="end"
        title="Confirm handover"
        description="Farida Mostafa takes over the 12 open support tickets."
        body="She gets the notes on each one, including the Nile Shipping refund of EGP 850."
        cancelLabel="Not now"
        confirmLabel="Hand over"
      />
    ),
  },
  {
    id: "scrollable",
    title: "Scrollable body",
    description:
      "`SheetBody` is the only scrolling region, so a long list keeps the header and the footer actions pinned to the panel edges.",
    code: scrollableCode,
    children: (
      <Sheet>
        <SheetTrigger asChild>
          <Button size="md" variant="outline">
            Long content
          </Button>
        </SheetTrigger>
        <SheetContent side="end" size="lg">
          <SheetHeader>
            <SheetTitle>Scan log</SheetTitle>
            <SheetDescription>
              Today’s parcel scans at the Nile Shipping hub in Banha.
            </SheetDescription>
          </SheetHeader>
          <SheetBody>
            <div className="grid gap-2">
              {Array.from({ length: 24 }, (_, index) => (
                <div
                  key={index}
                  className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm"
                >
                  Parcel NS-{2071 + index} scanned
                </div>
              ))}
            </div>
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
    description:
      "`open` plus `onOpenChange` moves the state outside the component, so a sheet can be opened from anywhere and the trigger becomes optional.",
    code: controlledCode,
    children: <ControlledSheetExample />,
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic copy with `dir=\"rtl\"` on the portalled content: `end` lands on the left edge, the close control moves with it, and the slide-in animation flips.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="flex flex-wrap gap-[var(--bh-space-md-8)]">
        <SheetExample
          dir="rtl"
          label="لوحة البداية"
          side="start"
          title="إعدادات مساحة العمل"
          description="راجع الفوترة والصلاحيات وإعدادات الإشعارات."
          body="لدى أتريب لابز 24 عضوًا في باقة الفريق، بتكلفة 2,400 ج.م شهريًا."
          cancelLabel="إلغاء"
          confirmLabel="حفظ التغييرات"
        />
        <SheetExample
          dir="rtl"
          label="لوحة النهاية"
          side="end"
          title="إعدادات مساحة العمل"
          description="راجع الفوترة والصلاحيات وإعدادات الإشعارات."
          body="لدى أتريب لابز 24 عضوًا في باقة الفريق، بتكلفة 2,400 ج.م شهريًا."
          cancelLabel="إلغاء"
          confirmLabel="حفظ التغييرات"
        />
      </div>
    ),
  },
]

function SheetExample({
  body,
  cancelLabel = "Cancel",
  confirmLabel = "Save changes",
  description,
  dir,
  label,
  showCloseButton = true,
  side = "end",
  size = "default",
  title,
}: {
  body: string
  cancelLabel?: string
  confirmLabel?: string
  description: string
  dir?: "ltr" | "rtl"
  label: string
  showCloseButton?: boolean
  side?: SheetSide
  size?: SheetSize
  title: string
}) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size="md" variant="outline">
          {label}
        </Button>
      </SheetTrigger>
      <SheetContent
        data-audit-sheet
        dir={dir}
        showCloseButton={showCloseButton}
        side={side}
        size={size}
      >
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <SheetBody>
          <div className={bodyTextClassName}>
            <p>{body}</p>
          </div>
        </SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button size="md" variant="soft">
              {cancelLabel}
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button size="md">{confirmLabel}</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

function ControlledSheetExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button onClick={() => setOpen(true)} size="md">
        Open from outside
      </Button>
      <p className="text-sm text-muted-foreground">
        open: <code>{String(open)}</code>
      </p>
      <Sheet onOpenChange={setOpen} open={open}>
        <SheetContent side="end">
          <SheetHeader>
            <SheetTitle>Leave approved</SheetTitle>
            <SheetDescription>
              Laila Mansour approved your leave for 24–25 November.
            </SheetDescription>
          </SheetHeader>
          <SheetBody>
            <div className={bodyTextClassName}>
              <p>
                Your calendar now shows you as away, and the team has been told.
              </p>
            </div>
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
