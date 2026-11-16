import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { ScrollArea } from "@/components/ui/scroll-area"

// A month at Atrib Labs, newest first.
const activityItems = [
  "Menna approved your leave",
  "Malek booked the 8:10 train",
  "Zeina joined Atrib Labs",
  "October payroll processed",
  "Farida closed SUP-2186",
  "Salma shared a report",
  "Wesam won Moshtohor Farms",
  "Naguib booked the bus",
  "Laila posted 2027 holidays",
  "Seif deployed Nile Shipping",
  "Ahmed shared new designs",
  "Hall 4 booked for Sunday",
]

const arabicActivityItems = [
  "وافقت منة على إجازتك",
  "حجز مالك قطار 8:10",
  "انضمت زينة إلى أتريب لابز",
  "صُرفت رواتب أكتوبر",
  "أغلقت فريدة التذكرة SUP-2186",
  "شاركت سلمى تقريرًا",
  "أتم وسام صفقة مزارع مشتهر",
  "حجز نجيب الأتوبيس",
  "نشرت ليلى إجازات 2027",
  "أطلق سيف تحديث النيل للشحن",
]

// Trains from Banha station to Ramses, through the day.
const departures = ["06:40", "07:15", "08:10", "09:05", "10:30", "12:00", "13:45", "15:20", "17:10", "19:30"]

const baseCode = `import { ScrollArea } from "@/components/ui/scroll-area"

// A month at Atrib Labs, newest first.
const activityItems = [
  "Menna approved your leave",
  "Malek booked the 8:10 train",
  "Zeina joined Atrib Labs",
  // ...nine more
]

export function ScrollAreaBase() {
  return (
    <ScrollArea className="h-48 w-72 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
      <div className="grid gap-2 p-4">
        {activityItems.map((item) => (
          <div
            key={item}
            className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm"
          >
            {item}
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
        {activityItems.map((item) => (
          <div
            key={item}
            className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm"
          >
            {item}
          </div>
        ))}
      </div>
    </ScrollArea>
  ))}
</div>`

const clippingCode = `<ScrollArea className="h-48 w-72 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
  <div className="grid gap-2 p-4">
    {["Payslip ready", "Leave approved", "Train booked"].map((item) => (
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

const horizontalCode = `<ScrollArea
  className="relative w-full max-w-md overflow-hidden rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
  orientation="horizontal"
>
    <div className="flex w-max gap-3 p-4">
      {departures.map((time) => (
        <div
          key={time}
          className="grid h-24 w-32 shrink-0 place-items-center rounded-lg bg-[var(--bh-bg-neutral-subtle)] text-sm"
        >
          {time} to Ramses
        </div>
      ))}
    </div>
</ScrollArea>`

const bothAxesCode = `<ScrollArea
  className="relative h-56 w-full max-w-md overflow-hidden rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
  orientation="both"
>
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
</ScrollArea>`

const panelCode = `<div className="w-80 overflow-hidden rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
  <header className="border-b border-[var(--bh-border-subtle)] px-4 py-3 text-sm font-semibold">
    Notifications
  </header>
  <ScrollArea className="h-56">
    <div className="grid gap-2 p-3">
      {activityItems.map((item) => (
        <div key={item} className="grid gap-1 rounded-lg px-3 py-2 text-sm">
          <span className="font-medium">{item}</span>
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
                  {item}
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
                  {item}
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
          {["Payslip ready", "Leave approved", "Train booked"].map((item) => (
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
            {activityItems.map((item, index) => (
              <div
                key={item}
                className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm"
              >
                Always {index + 1}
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
            {activityItems.map((item, index) => (
              <div
                key={item}
                className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm"
              >
                On scroll {index + 1}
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
      "Set the owned `orientation` API to `horizontal`; consumers never need to reach through to the underlying vendor primitive.",
    code: horizontalCode,
    children: (
      <ScrollArea
        className="relative w-full max-w-md overflow-hidden rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
        orientation="horizontal"
      >
        <div className="flex w-max gap-3 p-4">
          {departures.map((time) => (
            <div
              key={time}
              className="grid h-24 w-32 shrink-0 place-items-center rounded-lg bg-[var(--bh-bg-neutral-subtle)] text-sm"
            >
              {time} to Ramses
            </div>
          ))}
        </div>
      </ScrollArea>
    ),
  },
  {
    id: "both-axes",
    title: "Both axes",
    description:
      "The `both` orientation mounts both owned scrollbars and their corner — the pattern for wide tables and boards inside a fixed shell.",
    code: bothAxesCode,
    children: (
      <ScrollArea
        className="relative h-56 w-full max-w-md overflow-hidden rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
        orientation="both"
      >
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
      </ScrollArea>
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
                <span className="font-medium">{item}</span>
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
