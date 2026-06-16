import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Calendar,
  DatePicker,
  DateRangePicker,
  RangeCalendar,
  type CalendarRange,
  type CalendarView,
  type RangeCalendarType,
} from "@/components/ui/date-picker"
import {
  ComponentPageHeader,
  PropertySection,
  SectionHeader,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import {
  calendarViews,
  datePickerDirections,
  datePickerTokenNames,
  rangeCalendarTypes,
} from "./shared/specs"

const selectedDate = new Date(2050, 6, 18)
const selectedRange: CalendarRange = {
  from: new Date(2050, 6, 15),
  to: new Date(2050, 7, 23),
}
const rtlDatePlaceholder =
  "\u0627\u062e\u062a\u0631 \u062a\u0627\u0631\u064a\u062e"
const rtlRangePlaceholder =
  "\u0627\u062e\u062a\u0631 \u0646\u0637\u0627\u0642 \u0627\u0644\u062a\u0627\u0631\u064a\u062e"

type DatePickerPreviewKind =
  | "calendar"
  | "date-picker"
  | "range-calendar"
  | "date-range-picker"

const previewKinds: { id: DatePickerPreviewKind; label: string }[] = [
  { id: "calendar", label: "Calendar" },
  { id: "date-picker", label: "Date Picker" },
  { id: "range-calendar", label: "Range Calendar" },
  { id: "date-range-picker", label: "Date Range Picker" },
]

export function DatePickerPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="date-picker" className="pb-8">
      <ComponentPageHeader
        title="Date Picker"
        description="Calendar, Range Calendar, Date Picker, and Date Range Picker from Figma nodes 259:10140, 259:10563, 259:10081, and 259:11360, including month/year, date lists, open states, and RTL."
      />

      <RegistryComponentDocs componentId="date-picker" omitSections={["visualReference"]} />

            <DatePickerUseCases />
          </section>
  )
}
function DatePickerPreview({
  calendarView,
  direction,
  kind,
  open,
  rangeType,
}: {
  calendarView: CalendarView
  direction: Direction
  kind: DatePickerPreviewKind
  open: boolean
  rangeType: RangeCalendarType
}) {
  if (kind === "calendar") {
    return <Calendar dir={direction} value={selectedDate} view={calendarView} />
  }

  if (kind === "range-calendar") {
    return (
      <RangeCalendar dir={direction} type={rangeType} value={selectedRange} />
    )
  }

  if (kind === "date-range-picker") {
    return (
      <DateRangePicker
        dir={direction}
        open={open}
        placeholder={direction === "rtl" ? rtlRangePlaceholder : "Select date range"}
        type={rangeType}
        value={selectedRange}
      />
    )
  }

  return (
    <DatePicker
      defaultValue={selectedDate}
      dir={direction}
      open={open}
      placeholder={direction === "rtl" ? rtlDatePlaceholder : "Select date"}
    />
  )
}

function DatePickerUseCases() {
  return (
    <section id="date-picker-matrix" className="border-b border-border py-8">
      <SectionHeader
        title="Figma Use Cases"
        description="The linked Figma component groups rendered as code: calendar, month/year, picker wrappers, range calendars, date presets, and RTL."
      />

      <div className="mt-5 grid gap-5">
        <div className="grid gap-5 xl:grid-cols-2">
          <UseCaseCard title="Calendar">
            <Calendar value={selectedDate} />
          </UseCaseCard>
          <UseCaseCard title="Calendar Month + Year">
            <Calendar value={selectedDate} view="month-year" />
          </UseCaseCard>
        </div>

        <div className="grid gap-5 xl:grid-cols-2">
          <UseCaseCard title="Date Picker Closed">
            <DatePicker defaultValue={selectedDate} />
          </UseCaseCard>
          <UseCaseCard title="Date Picker Open" tall>
            <DatePicker defaultOpen defaultValue={selectedDate} />
          </UseCaseCard>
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

        <UseCaseCard title="Range Calendar Double" scroll>
          <RangeCalendar value={selectedRange} />
        </UseCaseCard>
        <UseCaseCard title="Range Calendar Double + Dates List" scroll>
          <RangeCalendar type="double-with-presets" value={selectedRange} />
        </UseCaseCard>

        <div className="grid gap-5 xl:grid-cols-2">
          <UseCaseCard title="Range Calendar Single" scroll>
            <RangeCalendar type="single" value={selectedRange} />
          </UseCaseCard>
          <UseCaseCard title="Date Range Picker Closed">
            <DateRangePicker value={selectedRange} />
          </UseCaseCard>
          <UseCaseCard title="Date Range Picker Open" scroll tall>
            <DateRangePicker defaultOpen type="double" value={selectedRange} />
          </UseCaseCard>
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
      </div>
    </section>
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
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">{title}</h3>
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
