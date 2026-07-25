import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

const activityItems = Array.from({ length: 12 }, (_, index) => index + 1)

const arabicActivityItems = [
  "تم تحديث الملف الشخصي",
  "تمت إضافة عضو جديد",
  "تم رفع مستند العقد",
  "تمت الموافقة على الطلب",
  "تم تغيير صلاحيات الوصول",
  "تم إنشاء تقرير الأداء",
  "تم إغلاق المهمة",
  "تم إرسال الفاتورة",
  "تمت مزامنة البيانات",
  "تم أرشفة المشروع",
]

const baseCode = `import { ScrollArea } from "@/components/ui/scroll-area"

export function ScrollAreaBase() {
  return (
    <ScrollArea className="h-48 w-72 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
      <div className="grid gap-2 p-4">
        {Array.from({ length: 12 }, (_, index) => (
          <div
            key={index}
            className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm"
          >
            Activity item {index + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}`

const heightsCode = `<div className="flex flex-wrap items-start gap-4">
  {[
    { id: "sm", height: "h-32" },
    { id: "md", height: "h-48" },
    { id: "lg", height: "h-72" },
  ].map((panel) => (
    <ScrollArea
      key={panel.id}
      className={\`w-56 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] \${panel.height}\`}
    >
      <div className="grid gap-2 p-4">
        {Array.from({ length: 12 }, (_, index) => (
          <div
            key={index}
            className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm"
          >
            Activity item {index + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  ))}
</div>`

const clippingCode = `<ScrollArea className="h-48 w-72 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
  <div className="grid gap-2 p-4">
    {["Draft saved", "Invite sent", "Report ready"].map((item) => (
      <div
        key={item}
        className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm"
      >
        {item}
      </div>
    ))}
  </div>
</ScrollArea>`

const visibilityCode = `<div className="flex flex-wrap items-start gap-4">
  <ScrollArea
    className="h-48 w-64 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
    type="always"
  >
    {/* ... */}
  </ScrollArea>
  <ScrollArea
    className="h-48 w-64 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
    scrollHideDelay={1200}
    type="scroll"
  >
    {/* ... */}
  </ScrollArea>
</div>`

const horizontalCode = `import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area"

import { ScrollBar } from "@/components/ui/scroll-area"

<ScrollAreaPrimitive.Root className="relative w-full max-w-md overflow-hidden rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
  <ScrollAreaPrimitive.Viewport className="size-full rounded-[inherit]">
    <div className="flex w-max gap-3 p-4">
      {Array.from({ length: 10 }, (_, index) => (
        <div
          key={index}
          className="grid h-24 w-32 shrink-0 place-items-center rounded-lg bg-[var(--bh-bg-neutral-subtle)] text-sm"
        >
          Card {index + 1}
        </div>
      ))}
    </div>
  </ScrollAreaPrimitive.Viewport>
  <ScrollBar orientation="horizontal" />
  <ScrollAreaPrimitive.Corner />
</ScrollAreaPrimitive.Root>`

const bothAxesCode = `<ScrollAreaPrimitive.Root className="relative h-56 w-full max-w-md overflow-hidden rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
  <ScrollAreaPrimitive.Viewport className="size-full rounded-[inherit]">
    <div className="grid w-max gap-2 p-4">
      {Array.from({ length: 12 }, (_, row) => (
        <div key={row} className="flex gap-2">
          {Array.from({ length: 6 }, (_, column) => (
            <div
              key={column}
              className="grid h-10 w-28 shrink-0 place-items-center rounded-lg bg-[var(--bh-bg-neutral-subtle)] text-sm"
            >
              R{row + 1}C{column + 1}
            </div>
          ))}
        </div>
      ))}
    </div>
  </ScrollAreaPrimitive.Viewport>
  <ScrollBar orientation="vertical" />
  <ScrollBar orientation="horizontal" />
  <ScrollAreaPrimitive.Corner />
</ScrollAreaPrimitive.Root>`

const panelCode = `<div className="w-80 overflow-hidden rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
  <header className="border-b border-[var(--bh-border-subtle)] px-4 py-3 text-sm font-semibold">
    Notifications
  </header>
  <ScrollArea className="h-56">
    <div className="grid gap-2 p-3">
      {Array.from({ length: 12 }, (_, index) => (
        <div key={index} className="grid gap-1 rounded-lg px-3 py-2 text-sm">
          <span className="font-medium">Activity item {index + 1}</span>
          <span className="text-xs text-muted-foreground">2 hours ago</span>
        </div>
      ))}
    </div>
  </ScrollArea>
  <footer className="border-t border-[var(--bh-border-subtle)] px-4 py-3 text-xs text-muted-foreground">
    12 unread
  </footer>
</div>`

const rtlCode = `<div dir="rtl">
  <ScrollArea
    className="h-48 w-72 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
    dir="rtl"
  >
    <div className="grid gap-2 p-4">
      {arabicActivityItems.map((item) => (
        <div
          key={item}
          className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm"
        >
          {item}
        </div>
      ))}
    </div>
  </ScrollArea>
</div>`

export function ScrollAreaPage() {
  return (
    <ComponentDocPage
      componentId="scroll-area"
      title="Scroll Area"
      description="Radix Scroll Area wrapper with a tokenized viewport, scrollbar, and thumb: bounded panel heights, viewport clipping, scrollbar visibility modes, horizontal and two-axis composition, and RTL-safe placement."
      base={{
        children: (
          <ScrollArea className="h-48 w-72 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
            <div className="grid gap-2 p-4">
              {activityItems.map((item) => (
                <div
                  key={item}
                  className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm"
                >
                  Activity item {item}
                </div>
              ))}
            </div>
          </ScrollArea>
        ),
        code: baseCode,
        description:
          "A bounded viewport with the default hover-revealed vertical scrollbar. The scroll area owns no size of its own — the height and width come from the class you pass it.",
      }}
      alternatives={scrollAreaAlternatives}
    />
  )
}

const scrollAreaAlternatives: DocAlternative[] = [
  {
    id: "heights",
    title: "Bounded heights",
    description:
      "The same content in three viewport heights. Scroll Area only clips and scrolls; every dimension is supplied by the surface around it.",
    code: heightsCode,
    children: (
      <div className="flex flex-wrap items-start gap-4">
        {[
          { id: "sm", height: "h-32" },
          { id: "md", height: "h-48" },
          { id: "lg", height: "h-72" },
        ].map((panel) => (
          <ScrollArea
            key={panel.id}
            data-size={panel.id}
            className={`w-56 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] ${panel.height}`}
          >
            <div className="grid gap-2 p-4">
              {activityItems.map((item) => (
                <div
                  key={item}
                  className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm"
                >
                  Activity item {item}
                </div>
              ))}
            </div>
          </ScrollArea>
        ))}
      </div>
    ),
  },
  {
    id: "clipping",
    title: "Content shorter than the viewport",
    description:
      "When the content fits, no thumb is rendered and the viewport keeps the inherited radius — the panel reads as a plain bounded surface.",
    code: clippingCode,
    children: (
      <ScrollArea className="h-48 w-72 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
        <div className="grid gap-2 p-4">
          {["Draft saved", "Invite sent", "Report ready"].map((item) => (
            <div
              key={item}
              className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </ScrollArea>
    ),
  },
  {
    id: "visibility",
    title: "Scrollbar visibility",
    description:
      "`type` is forwarded to Radix: `always` pins the scrollbar open, and `scroll` with a `scrollHideDelay` fades it out after scrolling stops.",
    code: visibilityCode,
    children: (
      <div className="flex flex-wrap items-start gap-4">
        <ScrollArea
          className="h-48 w-64 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
          type="always"
        >
          <div className="grid gap-2 p-4">
            {activityItems.map((item) => (
              <div
                key={item}
                className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm"
              >
                Always {item}
              </div>
            ))}
          </div>
        </ScrollArea>
        <ScrollArea
          className="h-48 w-64 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
          scrollHideDelay={1200}
          type="scroll"
        >
          <div className="grid gap-2 p-4">
            {activityItems.map((item) => (
              <div
                key={item}
                className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm"
              >
                On scroll {item}
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    ),
  },
  {
    id: "horizontal",
    title: "Horizontal scrollbar",
    description:
      "The `ScrollArea` wrapper mounts a vertical bar only, so a horizontal rail composes the exported `ScrollBar` onto the Radix root directly.",
    code: horizontalCode,
    children: (
      <ScrollAreaPrimitive.Root className="relative w-full max-w-md overflow-hidden rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
        <ScrollAreaPrimitive.Viewport className="size-full rounded-[inherit]">
          <div className="flex w-max gap-3 p-4">
            {Array.from({ length: 10 }, (_, index) => (
              <div
                key={index}
                className="grid h-24 w-32 shrink-0 place-items-center rounded-lg bg-[var(--bh-bg-neutral-subtle)] text-sm"
              >
                Card {index + 1}
              </div>
            ))}
          </div>
        </ScrollAreaPrimitive.Viewport>
        <ScrollBar orientation="horizontal" />
        <ScrollAreaPrimitive.Corner />
      </ScrollAreaPrimitive.Root>
    ),
  },
  {
    id: "both-axes",
    title: "Both axes",
    description:
      "Mounting both scrollbars plus the corner gives a two-axis viewport — the pattern for wide tables and boards inside a fixed shell.",
    code: bothAxesCode,
    children: (
      <ScrollAreaPrimitive.Root className="relative h-56 w-full max-w-md overflow-hidden rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
        <ScrollAreaPrimitive.Viewport className="size-full rounded-[inherit]">
          <div className="grid w-max gap-2 p-4">
            {Array.from({ length: 12 }, (_, row) => (
              <div key={row} className="flex gap-2">
                {Array.from({ length: 6 }, (_, column) => (
                  <div
                    key={column}
                    className="grid h-10 w-28 shrink-0 place-items-center rounded-lg bg-[var(--bh-bg-neutral-subtle)] text-sm"
                  >
                    R{row + 1}C{column + 1}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </ScrollAreaPrimitive.Viewport>
        <ScrollBar orientation="vertical" />
        <ScrollBar orientation="horizontal" />
        <ScrollAreaPrimitive.Corner />
      </ScrollAreaPrimitive.Root>
    ),
  },
  {
    id: "panel",
    title: "Inside a panel",
    description:
      "A fixed header and footer with a scrolling middle: the scroll area takes the height, and the surrounding surface owns the border and radius.",
    code: panelCode,
    children: (
      <div className="w-80 overflow-hidden rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
        <header className="border-b border-[var(--bh-border-subtle)] px-4 py-3 text-sm font-semibold">
          Notifications
        </header>
        <ScrollArea className="h-56">
          <div className="grid gap-2 p-3">
            {activityItems.map((item) => (
              <div key={item} className="grid gap-1 rounded-lg px-3 py-2 text-sm">
                <span className="font-medium">Activity item {item}</span>
                <span className="text-xs text-muted-foreground">2 hours ago</span>
              </div>
            ))}
          </div>
        </ScrollArea>
        <footer className="border-t border-[var(--bh-border-subtle)] px-4 py-3 text-xs text-muted-foreground">
          12 unread
        </footer>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content with `dir=\"rtl\"`: the scrollbar rail moves to the left edge and the viewport padding mirrors, with no per-locale overrides.",
    code: rtlCode,
    children: (
      <div dir="rtl">
        <ScrollArea
          className="h-48 w-72 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
          dir="rtl"
        >
          <div className="grid gap-2 p-4">
            {arabicActivityItems.map((item) => (
              <div
                key={item}
                className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    ),
  },
]
