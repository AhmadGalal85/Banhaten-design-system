import * as React from "react"

import {
  Calendar,
  DatePicker,
  DateRangePicker,
  RangeCalendar,
  type CalendarRange,
} from "@/components/ui/date-picker"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"

// The 8:10 train to Ramses, and the Banha University hall booking.
const selectedDate = new Date(2027, 2, 18)
const selectedRange: CalendarRange = {
  from: new Date(2027, 1, 15),
  to: new Date(2027, 2, 23),
}
const rtlDatePlaceholder = "اختر يومًا"
const rtlRangePlaceholder = "اختر فترة التقرير"

const baseCode = `import { DatePicker } from "@/components/ui/date-picker"

export function DatePickerBase() {
  return <DatePicker defaultValue={new Date(2027, 2, 18)} />
}`

const calendarCode = `{/* Day grid */}
<Calendar value={selectedDate} />

{/* Month and year picker */}
<Calendar value={selectedDate} view="month-year" />`

const datePickerCode = `{/* Closed */}
<DatePicker defaultValue={selectedDate} />

{/* Open, anchored to the trigger */}
<DatePicker defaultOpen defaultValue={selectedDate} />`

const rangeCalendarCode = `{/* Two months side by side */}
<RangeCalendar defaultValue={selectedRange} />

{/* Two months plus the presets list */}
<RangeCalendar type="double-with-presets" defaultValue={selectedRange} />

{/* One month */}
<RangeCalendar type="single" defaultValue={selectedRange} />`

const dateRangePickerCode = `{/* Closed */}
<DateRangePicker value={selectedRange} />

{/* Open on the double calendar */}
<DateRangePicker defaultOpen type="double" value={selectedRange} />`

const disabledCode = `<DatePicker disabled defaultValue={selectedDate} />
<DatePicker disabled placeholder="Pick a day" />
<DateRangePicker disabled value={selectedRange} />`

const rtlCode = `<div dir="rtl">
  <DatePicker dir="rtl" placeholder="اختر يومًا" />
</div>

<div dir="rtl">
  <DatePicker
    defaultOpen
    defaultValue={selectedDate}
    dir="rtl"
    placeholder="اختر يومًا"
  />
</div>

<div dir="rtl">
  <DateRangePicker
    defaultOpen
    dir="rtl"
    placeholder="اختر فترة التقرير"
    type="double-with-presets"
    value={selectedRange}
  />
</div>`

export function DatePickerPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="date-picker"
      title="Date Picker"
      description="Calendar, Range Calendar, Date Picker, and Date Range Picker from Figma nodes 259:10140, 259:10563, 259:10081, and 259:11360: day and month/year views, single and double range calendars, preset date lists, open and disabled triggers, and RTL."
      tokens={tokens}
      base={{
        children: <DatePicker defaultValue={selectedDate} />,
        code: baseCode,
        description:
          "The closed Date Picker trigger with no options applied: input surface, leading calendar icon, and the formatted selected date.",
      }}
      anatomy={{
        description:
          "Measured from the closed trigger, the only inline surface the pickers share. The calendar itself is an overlay and is documented in the alternatives below.",
        measureSelector: "[data-date-picker-trigger]",
        options: [
          {
            id: "picker",
            label: "Picker",
            values: [
              { id: "date", label: "date" },
              { id: "range", label: "range" },
            ],
          },
          {
            id: "state",
            label: "State",
            values: [
              { id: "default", label: "default" },
              { id: "empty", label: "placeholder" },
              { id: "disabled", label: "disabled" },
            ],
          },
        ],
        render: (selection) =>
          selection.picker === "range" ? (
            <DateRangePicker
              disabled={selection.state === "disabled"}
              value={selection.state === "empty" ? {} : selectedRange}
            />
          ) : (
            <DatePicker
              disabled={selection.state === "disabled"}
              value={selection.state === "empty" ? undefined : selectedDate}
            />
          ),
      }}
      alternatives={datePickerAlternatives}
    />
  )
}

function UseCaseCard({
  children,
  scroll = false,
  tall = false,
  title,
}: {
  children: React.ReactNode
  scroll?: boolean
  tall?: boolean
  title: string
}) {
  return (
    <div className="min-w-0 rounded-md border border-border bg-card p-4">
      <h4 className="text-sm font-semibold">{title}</h4>
      <div
        className={
          scroll
            ? "mt-4 min-h-[360px] overflow-x-auto p-1"
            : tall
              ? "mt-4 min-h-[380px] p-1"
              : "mt-4 min-h-[72px] p-1"
        }
      >
        {children}
      </div>
    </div>
  )
}

const datePickerAlternatives: DocAlternative[] = [
  {
    id: "calendar",
    title: "Calendar",
    description:
      "The standalone surface. `view=\"days\"` renders the day grid; `view=\"month-year\"` swaps the grid for the month and year list behind the title button.",
    code: calendarCode,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-2">
        <UseCaseCard title="Calendar">
          <Calendar value={selectedDate} />
        </UseCaseCard>
        <UseCaseCard title="Calendar Month + Year">
          <Calendar value={selectedDate} view="month-year" />
        </UseCaseCard>
      </div>
    ),
  },
  {
    id: "date-picker",
    title: "Date Picker",
    description:
      "The trigger plus its popover calendar. The closed trigger shows the formatted value; opening it anchors the picker-width calendar surface below.",
    code: datePickerCode,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-2">
        <UseCaseCard title="Date Picker Closed">
          <DatePicker defaultValue={selectedDate} />
        </UseCaseCard>
        <UseCaseCard title="Date Picker Open" tall>
          <DatePicker defaultOpen defaultValue={selectedDate} />
        </UseCaseCard>
      </div>
    ),
  },
  {
    id: "range-calendar",
    title: "Range Calendar",
    description:
      "Range selection across one or two months, optionally with the presets list. Days between the endpoints take the subtle brand range fill.",
    code: rangeCalendarCode,
    children: (
      <div className="grid w-full gap-5">
        <UseCaseCard title="Range Calendar Double" scroll>
          <RangeCalendar defaultValue={selectedRange} />
        </UseCaseCard>
        <UseCaseCard title="Range Calendar Double + Dates List" scroll>
          <RangeCalendar type="double-with-presets" defaultValue={selectedRange} />
        </UseCaseCard>
        <UseCaseCard title="Range Calendar Single" scroll>
          <RangeCalendar type="single" defaultValue={selectedRange} />
        </UseCaseCard>
      </div>
    ),
  },
  {
    id: "date-range-picker",
    title: "Date Range Picker",
    description:
      "The same trigger contract as Date Picker, formatting both endpoints and opening the range calendar chosen by `type`.",
    code: dateRangePickerCode,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-2">
        <UseCaseCard title="Date Range Picker Closed">
          <DateRangePicker value={selectedRange} />
        </UseCaseCard>
        <UseCaseCard title="Date Range Picker Open" scroll tall>
          <DateRangePicker defaultOpen type="double" value={selectedRange} />
        </UseCaseCard>
      </div>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    description:
      "Disabled triggers keep their box and icon but swap to the disabled input surface, disabled content color, and disabled border, and stop opening.",
    code: disabledCode,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-2">
        <UseCaseCard title="Date Picker Disabled">
          <DatePicker disabled defaultValue={selectedDate} />
        </UseCaseCard>
        <UseCaseCard title="Date Picker Disabled Placeholder">
          <DatePicker disabled placeholder="Pick a day" />
        </UseCaseCard>
        <UseCaseCard title="Date Range Picker Disabled">
          <DateRangePicker disabled value={selectedRange} />
        </UseCaseCard>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic placeholders on a mirrored layout: the trigger icon, month navigation, weekday order, and the presets list all flip without any per-locale override.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-5">
        <div className="grid gap-5 xl:grid-cols-2">
          <UseCaseCard title="Date Picker RTL Closed">
            <div dir="rtl">
              <DatePicker dir="rtl" placeholder={rtlDatePlaceholder} />
            </div>
          </UseCaseCard>
          <UseCaseCard title="Date Picker RTL Open" tall>
            <div dir="rtl">
              <DatePicker
                defaultOpen
                defaultValue={selectedDate}
                dir="rtl"
                placeholder={rtlDatePlaceholder}
              />
            </div>
          </UseCaseCard>
        </div>
        <UseCaseCard title="Date Range Picker RTL + Dates List" scroll tall>
          <div dir="rtl">
            <DateRangePicker
              defaultOpen
              dir="rtl"
              placeholder={rtlRangePlaceholder}
              type="double-with-presets"
              value={selectedRange}
            />
          </div>
        </UseCaseCard>
      </div>
    ),
  },
]
