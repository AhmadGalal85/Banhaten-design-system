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

// A March appointment and a February to March report period.
const selectedDate = new Date(2027, 2, 18)
const selectedRange: CalendarRange = {
  from: new Date(2027, 1, 15),
  to: new Date(2027, 2, 23),
}
const rtlDatePlaceholder = "اختر يومًا"
const rtlRangePlaceholder = "اختر فترة التقرير"

// Booked days in March, and Friday as the weekly day off.
const bookedDays = [new Date(2027, 2, 4), new Date(2027, 2, 11), new Date(2027, 2, 25)]
const isFriday = (date: Date) => date.getDay() === 5

const rangeSnippet = `const selectedRange = {
  from: new Date(2027, 1, 15),
  to: new Date(2027, 2, 23),
}`

const baseCode = `import { DatePicker } from "@/components/ui/date-picker"

export function DatePickerBase() {
  return <DatePicker defaultValue={new Date(2027, 2, 18)} />
}`

const rtlCode = `${rangeSnippet}

<div dir="rtl" lang="ar" className="grid w-full gap-5">
  <DatePicker dir="rtl" locale="ar-EG" placeholder="اختر يومًا" />
  <div className="min-h-[380px]">
    <DatePicker
      defaultOpen
      defaultValue={new Date(2027, 2, 18)}
      dir="rtl"
      locale="ar-EG"
      placeholder="اختر يومًا"
    />
  </div>
  <div className="min-h-[400px]">
    <DateRangePicker
      defaultOpen
      dir="rtl"
      locale="ar-EG"
      placeholder="اختر فترة التقرير"
      type="double-with-presets"
      value={selectedRange}
    />
  </div>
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
      description="Lets people pick a date or a date range from a calendar."
      tokens={tokens}
      base={{
        children: (
          <DatePicker
            defaultValue={selectedDate}
            dir={direction}
            locale={direction === "rtl" ? "ar-EG" : undefined}
          />
        ),
        code: direction === "rtl"
          ? `import { DatePicker } from "@/components/ui/date-picker"

<DatePicker defaultValue={new Date(2027, 2, 18)} dir="rtl" locale="ar-EG" />`
          : baseCode,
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
      alternatives={getDatePickerAlternatives(direction)}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ControlledExample({ locale }: { locale?: string }) {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2027, 2, 18)
  )

  return (
    <div className="grid gap-3">
      <DatePicker locale={locale} onSelect={setDate} value={date} />
      <p className="text-sm text-[var(--bh-content-subtle)]">
        {locale ? "الموعد" : "Appointment"}{" "}
        {date
          ? date.toLocaleDateString(locale ?? "en-GB", { day: "numeric", month: "long" })
          : locale ? "لم يحدد" : "none"}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

function getDatePickerAlternatives(direction: Direction): DocAlternative[] {
  const locale = direction === "rtl" ? "ar-EG" : undefined
  const localeCode = locale ? ` dir="rtl" locale="${locale}"` : ""
  const placeholder = locale ? rtlDatePlaceholder : "Pick a day"

  const calendarCode = `<Calendar${localeCode} defaultValue={new Date(2027, 2, 18)} />`

  const monthYearCode = `<Calendar${localeCode} value={new Date(2027, 2, 18)} view="month-year" />`

  const eventsCode = `<Calendar${localeCode}
  defaultValue={new Date(2027, 2, 18)}
  events={[new Date(2027, 2, 4), new Date(2027, 2, 11), new Date(2027, 2, 25)]}
/>`

  const disabledDatesCode = `<Calendar${localeCode}
  defaultValue={new Date(2027, 2, 18)}
  isDateDisabled={(date) => date.getDay() === 5}
/>`

  const timeCode = `<Calendar${localeCode} defaultValue={new Date(2027, 2, 18)} showTime />`

  const rangeCalendarCode = `${rangeSnippet}

<RangeCalendar${localeCode} defaultValue={selectedRange} />`

  const presetsCode = `${rangeSnippet}

<RangeCalendar${localeCode} defaultValue={selectedRange} type="double-with-presets" />`

  const singleMonthCode = `${rangeSnippet}

<RangeCalendar${localeCode} defaultValue={selectedRange} type="single" />`

  const openCode = `<div className="min-h-[380px]">
  <DatePicker${localeCode} defaultOpen defaultValue={new Date(2027, 2, 18)} />
</div>`

  const placeholderCode = `<DatePicker${localeCode} placeholder="${placeholder}" />`

  const appearanceCode = `<div className="flex flex-wrap items-start gap-4">
  <DatePicker${localeCode} appearance="calendar" defaultValue={new Date(2027, 2, 18)} />
  <DatePicker${localeCode} appearance="select" defaultValue={new Date(2027, 2, 18)} />
  <DatePicker${localeCode} appearance="field" defaultValue={new Date(2027, 2, 18)} />
</div>`

  const sizesCode = `<div className="flex flex-wrap items-center gap-4">
  <DatePicker${localeCode} defaultValue={new Date(2027, 2, 18)} density="compact" />
  <DatePicker${localeCode} defaultValue={new Date(2027, 2, 18)} density="default" />
  <DatePicker${localeCode} defaultValue={new Date(2027, 2, 18)} density="comfortable" />
</div>`

  const disabledCode = `${rangeSnippet}

<div className="flex flex-wrap items-start gap-4">
  <DatePicker${localeCode} defaultValue={new Date(2027, 2, 18)} disabled />
  <DateRangePicker${localeCode} disabled value={selectedRange} />
</div>`

  const dateRangePickerCode = `${rangeSnippet}

<DateRangePicker${localeCode} defaultValue={selectedRange} />`

  const controlledCode = `const [date, setDate] = React.useState<Date | undefined>(
  new Date(2027, 2, 18)
)

return (
  <div className="grid gap-3">
    <DatePicker${localeCode} onSelect={setDate} value={date} />
    <p className="text-sm text-[var(--bh-content-subtle)]">
      ${locale ? "الموعد" : "Appointment"}{" "}
      {date
        ? date.toLocaleDateString("${locale ?? "en-GB"}", { day: "numeric", month: "long" })
        : "${locale ? "لم يحدد" : "none"}"}
    </p>
  </div>
)`

  return [
    {
      id: "calendar",
      title: "Calendar",
      code: calendarCode,
      children: <Calendar locale={locale} defaultValue={selectedDate} />,
    },
    {
      id: "month-year",
      title: "Month and year view",
      code: monthYearCode,
      children: <Calendar locale={locale} value={selectedDate} view="month-year" />,
    },
    {
      id: "events",
      title: "Events",
      code: eventsCode,
      children: <Calendar locale={locale} defaultValue={selectedDate} events={bookedDays} />,
    },
    {
      id: "disabled-dates",
      title: "Disabled dates",
      code: disabledDatesCode,
      children: <Calendar locale={locale} defaultValue={selectedDate} isDateDisabled={isFriday} />,
    },
    {
      id: "time",
      title: "With time",
      code: timeCode,
      children: <Calendar locale={locale} defaultValue={selectedDate} showTime />,
    },
    {
      id: "range-calendar",
      title: "Range calendar",
      code: rangeCalendarCode,
      children: <RangeCalendar locale={locale} defaultValue={selectedRange} />,
    },
    {
      id: "range-presets",
      title: "Presets",
      code: presetsCode,
      children: (
        <RangeCalendar locale={locale} defaultValue={selectedRange} type="double-with-presets" />
      ),
    },
    {
      id: "range-single",
      title: "Single month range",
      code: singleMonthCode,
      children: <RangeCalendar locale={locale} defaultValue={selectedRange} type="single" />,
    },
    {
      id: "date-picker",
      title: "Open",
      code: openCode,
      children: (
        <div className="min-h-[380px]">
          <DatePicker locale={locale} defaultOpen defaultValue={selectedDate} />
        </div>
      ),
    },
    {
      id: "placeholder",
      title: "Placeholder",
      code: placeholderCode,
      children: <DatePicker locale={locale} placeholder={placeholder} />,
    },
    {
      id: "appearance",
      title: "Appearance",
      code: appearanceCode,
      children: (
        <div className="flex flex-wrap items-start gap-4">
          <DatePicker locale={locale} appearance="calendar" defaultValue={selectedDate} />
          <DatePicker locale={locale} appearance="select" defaultValue={selectedDate} />
          <DatePicker locale={locale} appearance="field" defaultValue={selectedDate} />
        </div>
      ),
    },
    {
      id: "sizes",
      title: "Sizes",
      code: sizesCode,
      children: (
        <div className="flex flex-wrap items-center gap-4">
          <DatePicker locale={locale} defaultValue={selectedDate} density="compact" />
          <DatePicker locale={locale} defaultValue={selectedDate} density="default" />
          <DatePicker locale={locale} defaultValue={selectedDate} density="comfortable" />
        </div>
      ),
    },
    {
      id: "disabled",
      title: "Disabled",
      code: disabledCode,
      children: (
        <div className="flex flex-wrap items-start gap-4">
          <DatePicker locale={locale} defaultValue={selectedDate} disabled />
          <DateRangePicker locale={locale} disabled value={selectedRange} />
        </div>
      ),
    },
    {
      id: "date-range-picker",
      title: "Date range picker",
      code: dateRangePickerCode,
      children: <DateRangePicker locale={locale} defaultValue={selectedRange} />,
    },
    {
      id: "controlled",
      title: "Controlled",
      code: controlledCode,
      children: <ControlledExample locale={locale} />,
    },
    {
      id: "rtl",
      title: "Right to left",
      code: rtlCode,
      children: (
        <div dir="rtl" lang="ar" className="grid w-full gap-5">
          <DatePicker dir="rtl" locale="ar-EG" placeholder={rtlDatePlaceholder} />
          <div className="min-h-[380px]">
            <DatePicker
              defaultOpen
              defaultValue={selectedDate}
              dir="rtl"
              locale="ar-EG"
              placeholder={rtlDatePlaceholder}
            />
          </div>
          <div className="min-h-[400px]">
            <DateRangePicker
              defaultOpen
              dir="rtl"
              locale="ar-EG"
              placeholder={rtlRangePlaceholder}
              type="double-with-presets"
              value={selectedRange}
            />
          </div>
        </div>
      ),
    },
  ]
}
