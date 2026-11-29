import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Item, ItemContent, ItemTitle } from "@/components/ui/item"
import { ScrollArea } from "@/components/ui/scroll-area"

// A month of team updates, newest first.
const activityItems = [
  "Menna approved your leave",
  "Your train ticket is booked",
  "A new teammate joined",
  "October payroll processed",
  "Support ticket closed",
  "Monthly report shared",
  "New client signed",
  "Invoice paid",
  "2027 holidays posted",
  "App update released",
  "Malek shared new designs",
  "Room 4 booked for Sunday",
]

const arabicActivityItems = [
  "وافقت منة على إجازتك",
  "تم حجز تذكرة القطار",
  "انضم زميل جديد",
  "صُرفت رواتب أكتوبر",
  "أُغلقت تذكرة الدعم",
  "تمت مشاركة التقرير الشهري",
  "تم التعاقد مع عميل جديد",
  "دُفعت الفاتورة",
  "نُشرت إجازات 2027",
  "صدر تحديث التطبيق",
]

const photos = [
  { alt: "Landscape photo 1", src: new URL("../assets/images/nature-01.jpg", import.meta.url).href },
  { alt: "Landscape photo 2", src: new URL("../assets/images/nature-02.jpg", import.meta.url).href },
  { alt: "Landscape photo 3", src: new URL("../assets/images/nature-03.jpg", import.meta.url).href },
  { alt: "Landscape photo 4", src: new URL("../assets/images/nature-04.jpg", import.meta.url).href },
  { alt: "Landscape photo 5", src: new URL("../assets/images/nature-05.jpg", import.meta.url).href },
  { alt: "Landscape photo 6", src: new URL("../assets/images/nature-06.jpg", import.meta.url).href },
]

// Trains from Banha to Cairo, through the day.
const departures = ["06:40", "07:15", "08:10", "09:05", "10:30", "12:00", "13:45", "15:20", "17:10", "19:30"]
const stations = ["Banha", "Qaha", "Qalyub", "Shubra", "Cairo"]

/** Adds minutes to an "HH:MM" time. */
function addMinutes(time: string, minutes: number) {
  const [hours, mins] = time.split(":").map(Number)
  const total = hours * 60 + mins + minutes
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`
}

const activityItemsCode = `const activityItems = [
  "Menna approved your leave",
  "Your train ticket is booked",
  "A new teammate joined",
  "October payroll processed",
  "Support ticket closed",
  "Monthly report shared",
  "New client signed",
  "Invoice paid",
  "2027 holidays posted",
  "App update released",
  "Malek shared new designs",
  "Room 4 booked for Sunday",
]`

const baseCode = `import { Item, ItemContent, ItemTitle } from "@/components/ui/item"
import { ScrollArea } from "@/components/ui/scroll-area"

// A month of team updates, newest first.
${activityItemsCode}

export function ScrollAreaBase() {
  return (
    <ScrollArea className="h-48 w-72 rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
      <div className="grid gap-[var(--bh-space-xs-4)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-2xl-14)] [--bh-item-min-height-sm:var(--bh-space-6xl-32)] [--bh-item-padding-x:var(--bh-space-md-8)] [--bh-item-padding-y:calc(var(--bh-space-sm-6)_-_var(--bh-space-xxs-2)_/_2)] [--bh-item-radius:var(--bh-radius-lg-8)]">
        {activityItems.map((item) => (
          <Item key={item} size="sm" variant="muted">
            <ItemContent>
              <ItemTitle className="text-[length:var(--bh-text-body-sm-medium-font-size)] leading-[calc(var(--bh-text-body-sm-medium-line-height)_+_var(--bh-space-xxs-2))] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]">{item}</ItemTitle>
            </ItemContent>
          </Item>
        ))}
      </div>
    </ScrollArea>
  )
}`

const heightsCode = `${activityItemsCode}

return (
  <div className="flex flex-wrap items-start gap-4">
    {["h-32", "h-48", "h-72"].map((height) => (
      <ScrollArea
        key={height}
        className={\`w-56 rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] \${height}\`}
      >
        <div className="grid gap-[var(--bh-space-xs-4)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-2xl-14)] [--bh-item-min-height-sm:var(--bh-space-6xl-32)] [--bh-item-padding-x:var(--bh-space-md-8)] [--bh-item-padding-y:calc(var(--bh-space-sm-6)_-_var(--bh-space-xxs-2)_/_2)] [--bh-item-radius:var(--bh-radius-lg-8)]">
          {activityItems.map((item) => (
            <Item key={item} size="sm" variant="muted">
              <ItemContent>
                <ItemTitle className="text-[length:var(--bh-text-body-sm-medium-font-size)] leading-[calc(var(--bh-text-body-sm-medium-line-height)_+_var(--bh-space-xxs-2))] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]">{item}</ItemTitle>
              </ItemContent>
            </Item>
          ))}
        </div>
      </ScrollArea>
    ))}
  </div>
)`

const clippingCode = `<ScrollArea className="h-48 w-72 rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
  <div className="grid gap-[var(--bh-space-xs-4)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-2xl-14)] [--bh-item-min-height-sm:var(--bh-space-6xl-32)] [--bh-item-padding-x:var(--bh-space-md-8)] [--bh-item-padding-y:calc(var(--bh-space-sm-6)_-_var(--bh-space-xxs-2)_/_2)] [--bh-item-radius:var(--bh-radius-lg-8)]">
    {["Payslip ready", "Leave approved", "Train booked"].map((item) => (
      <Item key={item} size="sm" variant="muted">
        <ItemContent>
          <ItemTitle className="text-[length:var(--bh-text-body-sm-medium-font-size)] leading-[calc(var(--bh-text-body-sm-medium-line-height)_+_var(--bh-space-xxs-2))] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]">{item}</ItemTitle>
        </ItemContent>
      </Item>
    ))}
  </div>
</ScrollArea>`

const maxHeightCode = `${activityItemsCode}

return (
  <ScrollArea className="max-h-48 w-72 rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
    <div className="grid gap-[var(--bh-space-xs-4)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-2xl-14)] [--bh-item-min-height-sm:var(--bh-space-6xl-32)] [--bh-item-padding-x:var(--bh-space-md-8)] [--bh-item-padding-y:calc(var(--bh-space-sm-6)_-_var(--bh-space-xxs-2)_/_2)] [--bh-item-radius:var(--bh-radius-lg-8)]">
      {activityItems.map((item) => (
        <Item key={item} size="sm" variant="muted">
          <ItemContent>
            <ItemTitle className="text-[length:var(--bh-text-body-sm-medium-font-size)] leading-[calc(var(--bh-text-body-sm-medium-line-height)_+_var(--bh-space-xxs-2))] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]">{item}</ItemTitle>
          </ItemContent>
        </Item>
      ))}
    </div>
  </ScrollArea>
)`

const visibilityCode = `${activityItemsCode}

return (
  <div className="flex flex-wrap items-start gap-4">
    <ScrollArea
      className="h-48 w-64 rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
      type="always"
    >
      <div className="grid gap-[var(--bh-space-xs-4)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-2xl-14)] [--bh-item-min-height-sm:var(--bh-space-6xl-32)] [--bh-item-padding-x:var(--bh-space-md-8)] [--bh-item-padding-y:calc(var(--bh-space-sm-6)_-_var(--bh-space-xxs-2)_/_2)] [--bh-item-radius:var(--bh-radius-lg-8)]">
        {activityItems.map((item) => (
          <Item key={item} size="sm" variant="muted">
            <ItemContent>
              <ItemTitle className="text-[length:var(--bh-text-body-sm-medium-font-size)] leading-[calc(var(--bh-text-body-sm-medium-line-height)_+_var(--bh-space-xxs-2))] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]">{item}</ItemTitle>
            </ItemContent>
          </Item>
        ))}
      </div>
    </ScrollArea>
    <ScrollArea
      className="h-48 w-64 rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
      scrollHideDelay={1200}
      type="scroll"
    >
      <div className="grid gap-[var(--bh-space-xs-4)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-2xl-14)] [--bh-item-min-height-sm:var(--bh-space-6xl-32)] [--bh-item-padding-x:var(--bh-space-md-8)] [--bh-item-padding-y:calc(var(--bh-space-sm-6)_-_var(--bh-space-xxs-2)_/_2)] [--bh-item-radius:var(--bh-radius-lg-8)]">
        {activityItems.map((item) => (
          <Item key={item} size="sm" variant="muted">
            <ItemContent>
              <ItemTitle className="text-[length:var(--bh-text-body-sm-medium-font-size)] leading-[calc(var(--bh-text-body-sm-medium-line-height)_+_var(--bh-space-xxs-2))] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]">{item}</ItemTitle>
            </ItemContent>
          </Item>
        ))}
      </div>
    </ScrollArea>
  </div>
)`

const horizontalCode = `const photos = [
  { alt: "Landscape photo 1", src: new URL("../assets/images/nature-01.jpg", import.meta.url).href },
  { alt: "Landscape photo 2", src: new URL("../assets/images/nature-02.jpg", import.meta.url).href },
  { alt: "Landscape photo 3", src: new URL("../assets/images/nature-03.jpg", import.meta.url).href },
  { alt: "Landscape photo 4", src: new URL("../assets/images/nature-04.jpg", import.meta.url).href },
  { alt: "Landscape photo 5", src: new URL("../assets/images/nature-05.jpg", import.meta.url).href },
  { alt: "Landscape photo 6", src: new URL("../assets/images/nature-06.jpg", import.meta.url).href },
]

return (
  <ScrollArea
    className="relative w-full max-w-md overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
    orientation="horizontal"
  >
    <div className="flex w-max gap-3 p-4">
      {photos.map((photo) => (
        <img
          key={photo.src}
          alt={photo.alt}
          className="h-32 w-48 shrink-0 rounded-lg object-cover"
          src={photo.src}
        />
      ))}
    </div>
  </ScrollArea>
)`

const bothAxesCode = `const departures = ["06:40", "07:15", "08:10", "09:05", "10:30", "12:00", "13:45", "15:20", "17:10", "19:30"]
const stations = ["Banha", "Qaha", "Qalyub", "Shubra", "Cairo"]

function addMinutes(time: string, minutes: number) {
  const [hours, mins] = time.split(":").map(Number)
  const total = hours * 60 + mins + minutes
  return \`\${String(Math.floor(total / 60)).padStart(2, "0")}:\${String(total % 60).padStart(2, "0")}\`
}

return (
  <ScrollArea
    className="relative h-56 w-full max-w-md overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
    orientation="both"
  >
    <div className="grid w-max gap-2 p-4 text-sm">
      <div className="flex gap-2 font-medium">
        {stations.map((station) => (
          <div key={station} className="w-28 shrink-0 px-3">
            {station}
          </div>
        ))}
      </div>
      {departures.map((time) => (
        <div key={time} className="flex gap-2">
          {stations.map((station, stop) => (
            <div
              key={station}
              className="h-10 w-28 shrink-0 content-center rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3"
            >
              {addMinutes(time, stop * 12)}
            </div>
          ))}
        </div>
      ))}
    </div>
  </ScrollArea>
)`

const panelCode = `${activityItemsCode}

return (
  <div className="w-80 overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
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
)`

const rtlCode = `const activityItems = [
  "وافقت منة على إجازتك",
  "تم حجز تذكرة القطار",
  "انضم زميل جديد",
  "صُرفت رواتب أكتوبر",
  "أُغلقت تذكرة الدعم",
  "تمت مشاركة التقرير الشهري",
  "تم التعاقد مع عميل جديد",
  "دُفعت الفاتورة",
  "نُشرت إجازات 2027",
  "صدر تحديث التطبيق",
]

return (
  <div dir="rtl">
    <ScrollArea
      className="h-48 w-72 rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
      dir="rtl"
    >
      <div className="grid gap-[var(--bh-space-xs-4)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-2xl-14)] [--bh-item-min-height-sm:var(--bh-space-6xl-32)] [--bh-item-padding-x:var(--bh-space-md-8)] [--bh-item-padding-y:calc(var(--bh-space-sm-6)_-_var(--bh-space-xxs-2)_/_2)] [--bh-item-radius:var(--bh-radius-lg-8)]">
        {activityItems.map((item) => (
          <Item key={item} size="sm" variant="muted">
            <ItemContent>
              <ItemTitle className="text-[length:var(--bh-text-body-sm-medium-font-size)] leading-[calc(var(--bh-text-body-sm-medium-line-height)_+_var(--bh-space-xxs-2))] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]">{item}</ItemTitle>
            </ItemContent>
          </Item>
        ))}
      </div>
    </ScrollArea>
  </div>
)`

export function ScrollAreaPage() {
  return (
    <ComponentDocPage
      componentId="scroll-area"
      title="Scroll Area"
      description="A scrolling region with slim scrollbars that match the system."
      base={{
        children: (
          <ScrollArea className="h-48 w-72 rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
            <div className="grid gap-[var(--bh-space-xs-4)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-2xl-14)] [--bh-item-min-height-sm:var(--bh-space-6xl-32)] [--bh-item-padding-x:var(--bh-space-md-8)] [--bh-item-padding-y:calc(var(--bh-space-sm-6)_-_var(--bh-space-xxs-2)_/_2)] [--bh-item-radius:var(--bh-radius-lg-8)]">
              {activityItems.map((item) => (
                <Item key={item} size="sm" variant="muted">
                  <ItemContent>
                    <ItemTitle className="text-[length:var(--bh-text-body-sm-medium-font-size)] leading-[calc(var(--bh-text-body-sm-medium-line-height)_+_var(--bh-space-xxs-2))] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]">{item}</ItemTitle>
                  </ItemContent>
                </Item>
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

function ActivityList() {
  return (
    <div className="grid gap-[var(--bh-space-xs-4)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-2xl-14)] [--bh-item-min-height-sm:var(--bh-space-6xl-32)] [--bh-item-padding-x:var(--bh-space-md-8)] [--bh-item-padding-y:calc(var(--bh-space-sm-6)_-_var(--bh-space-xxs-2)_/_2)] [--bh-item-radius:var(--bh-radius-lg-8)]">
      {activityItems.map((item) => (
        <Item key={item} size="sm" variant="muted">
          <ItemContent>
            <ItemTitle className="text-[length:var(--bh-text-body-sm-medium-font-size)] leading-[calc(var(--bh-text-body-sm-medium-line-height)_+_var(--bh-space-xxs-2))] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]">{item}</ItemTitle>
          </ItemContent>
        </Item>
      ))}
    </div>
  )
}

const scrollAreaAlternatives: DocAlternative[] = [
  {
    id: "heights",
    title: "Heights",
    code: heightsCode,
    children: (
      <div className="flex flex-wrap items-start gap-4">
        {["h-32", "h-48", "h-72"].map((height) => (
          <ScrollArea
            key={height}
            className={`w-56 rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] ${height}`}
          >
            <ActivityList />
          </ScrollArea>
        ))}
      </div>
    ),
  },
  {
    id: "clipping",
    title: "Short content",
    code: clippingCode,
    children: (
      <ScrollArea className="h-48 w-72 rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
        <div className="grid gap-[var(--bh-space-xs-4)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-2xl-14)] [--bh-item-min-height-sm:var(--bh-space-6xl-32)] [--bh-item-padding-x:var(--bh-space-md-8)] [--bh-item-padding-y:calc(var(--bh-space-sm-6)_-_var(--bh-space-xxs-2)_/_2)] [--bh-item-radius:var(--bh-radius-lg-8)]">
          {["Payslip ready", "Leave approved", "Train booked"].map((item) => (
            <Item key={item} size="sm" variant="muted">
              <ItemContent>
                <ItemTitle className="text-[length:var(--bh-text-body-sm-medium-font-size)] leading-[calc(var(--bh-text-body-sm-medium-line-height)_+_var(--bh-space-xxs-2))] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]">{item}</ItemTitle>
              </ItemContent>
            </Item>
          ))}
        </div>
      </ScrollArea>
    ),
  },
  {
    id: "max-height",
    title: "Max height",
    code: maxHeightCode,
    children: (
      <ScrollArea className="max-h-48 w-72 rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
        <ActivityList />
      </ScrollArea>
    ),
  },
  {
    id: "visibility",
    title: "Scrollbar visibility",
    code: visibilityCode,
    children: (
      <div className="flex flex-wrap items-start gap-4">
        <ScrollArea
          className="h-48 w-64 rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
          type="always"
        >
          <ActivityList />
        </ScrollArea>
        <ScrollArea
          className="h-48 w-64 rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
          scrollHideDelay={1200}
          type="scroll"
        >
          <ActivityList />
        </ScrollArea>
      </div>
    ),
  },
  {
    id: "horizontal",
    title: "Horizontal",
    code: horizontalCode,
    children: (
      <ScrollArea
        className="relative w-full max-w-md overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
        orientation="horizontal"
      >
        <div className="flex w-max gap-3 p-4">
          {photos.map((photo) => (
            <img
              key={photo.src}
              alt={photo.alt}
              className="h-32 w-48 shrink-0 rounded-lg object-cover"
              src={photo.src}
            />
          ))}
        </div>
      </ScrollArea>
    ),
  },
  {
    id: "both-axes",
    title: "Both axes",
    code: bothAxesCode,
    children: (
      <ScrollArea
        className="relative h-56 w-full max-w-md overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
        orientation="both"
      >
        <div className="grid w-max gap-2 p-4 text-sm">
          <div className="flex gap-2 font-medium">
            {stations.map((station) => (
              <div key={station} className="w-28 shrink-0 px-3">
                {station}
              </div>
            ))}
          </div>
          {departures.map((time) => (
            <div key={time} className="flex gap-2">
              {stations.map((station, stop) => (
                <div
                  key={station}
                  className="h-10 w-28 shrink-0 content-center rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3"
                >
                  {addMinutes(time, stop * 12)}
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
    code: panelCode,
    children: (
      <div className="w-80 overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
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
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl">
        <ScrollArea
          className="h-48 w-72 rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
          dir="rtl"
        >
          <div className="grid gap-[var(--bh-space-xs-4)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-2xl-14)] [--bh-item-min-height-sm:var(--bh-space-6xl-32)] [--bh-item-padding-x:var(--bh-space-md-8)] [--bh-item-padding-y:calc(var(--bh-space-sm-6)_-_var(--bh-space-xxs-2)_/_2)] [--bh-item-radius:var(--bh-radius-lg-8)]">
            {arabicActivityItems.map((item) => (
              <Item key={item} size="sm" variant="muted">
                <ItemContent>
                  <ItemTitle className="text-[length:var(--bh-text-body-sm-medium-font-size)] leading-[calc(var(--bh-text-body-sm-medium-line-height)_+_var(--bh-space-xxs-2))] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]">{item}</ItemTitle>
                </ItemContent>
              </Item>
            ))}
          </div>
        </ScrollArea>
      </div>
    ),
  },
]
