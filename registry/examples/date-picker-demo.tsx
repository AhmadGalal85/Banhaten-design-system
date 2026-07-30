import {
  Calendar,
  DatePicker,
  DateRangePicker,
  RangeCalendar,
  type CalendarRange,
} from "@/components/ui/date-picker"

const selectedDate = new Date(2050, 6, 18)
const selectedRange: CalendarRange = {
  from: new Date(2050, 6, 15),
  to: new Date(2050, 7, 23),
}

const staticPopoverClassName =
  "static left-auto top-auto mt-[var(--bh-space-md-8)] translate-x-0"
const datePickerClassName =
  "w-[var(--bh-date-surface-width-picker)] max-w-full"
const dateRangePickerClassName = "w-max max-w-none"

export function DatePickerDemo() {
  return (
    <div className="grid gap-[var(--bh-space-6xl-32)]">
      <div className="grid gap-[var(--bh-space-5xl-24)] lg:grid-cols-[repeat(auto-fit,minmax(calc(var(--bh-space-16xl-256)_+_var(--bh-space-xs-4)),max-content))]">
        <div data-date-demo-item>
          <Calendar value={selectedDate} />
        </div>
        <div data-date-demo-item>
          <Calendar view="month-year" value={selectedDate} />
        </div>
      </div>

      <div className="grid gap-[var(--bh-space-5xl-24)] xl:grid-cols-2">
        <div data-date-demo-item>
          <DatePicker
            calendarProps={{ className: staticPopoverClassName }}
            className={datePickerClassName}
            defaultValue={selectedDate}
          />
        </div>
        <div data-date-demo-item dir="rtl">
          <DatePicker
            calendarProps={{ className: staticPopoverClassName }}
            className={datePickerClassName}
            dir="rtl"
            placeholder={"\u0627\u062e\u062a\u0631 \u062a\u0627\u0631\u064a\u062e"}
          />
        </div>
      </div>

      <div className="grid gap-[var(--bh-space-5xl-24)] xl:grid-cols-2">
        <div data-date-demo-item>
          <DatePicker
            calendarProps={{ className: staticPopoverClassName }}
            className={datePickerClassName}
            defaultOpen
            defaultValue={selectedDate}
          />
        </div>
        <div data-date-demo-item dir="rtl">
          <DatePicker
            calendarProps={{ className: staticPopoverClassName }}
            className={datePickerClassName}
            defaultOpen
            defaultValue={selectedDate}
            dir="rtl"
            placeholder={"\u0627\u062e\u062a\u0631 \u062a\u0627\u0631\u064a\u062e"}
          />
        </div>
      </div>

      <div className="grid gap-[var(--bh-space-5xl-24)] overflow-x-auto">
        <div data-date-demo-item>
          <RangeCalendar value={selectedRange} />
        </div>
        <div data-date-demo-item>
          <RangeCalendar type="double-with-presets" value={selectedRange} />
        </div>
        <div data-date-demo-item>
          <RangeCalendar type="single" value={selectedRange} />
        </div>
      </div>

      <div className="grid gap-[var(--bh-space-5xl-24)] xl:grid-cols-2">
        <div data-date-demo-item className="overflow-x-auto pb-[var(--bh-space-md-8)]">
          <DateRangePicker
            calendarProps={{ className: staticPopoverClassName }}
            className={dateRangePickerClassName}
            value={selectedRange}
          />
        </div>
        <div data-date-demo-item className="overflow-x-auto pb-[var(--bh-space-md-8)]" dir="rtl">
          <DateRangePicker
            calendarProps={{ className: staticPopoverClassName }}
            className={dateRangePickerClassName}
            dir="rtl"
            placeholder={"\u0627\u062e\u062a\u0631 \u0646\u0637\u0627\u0642 \u0627\u0644\u062a\u0627\u0631\u064a\u062e"}
            value={selectedRange}
          />
        </div>
      </div>

      <div className="grid gap-[var(--bh-space-5xl-24)]">
        <div data-date-demo-item className="overflow-x-auto pb-[var(--bh-space-md-8)]">
          <DateRangePicker
            calendarProps={{ className: staticPopoverClassName }}
            className={dateRangePickerClassName}
            defaultOpen
            type="double-with-presets"
            value={selectedRange}
          />
        </div>
        <div data-date-demo-item className="overflow-x-auto pb-[var(--bh-space-md-8)]" dir="rtl">
          <DateRangePicker
            calendarProps={{ className: staticPopoverClassName }}
            className={dateRangePickerClassName}
            defaultOpen
            dir="rtl"
            placeholder={"\u064a\u0648\u0645 / \u0634\u0647\u0631 / \u0633\u0646\u0629"}
            type="double-with-presets"
            value={selectedRange}
          />
        </div>
      </div>
    </div>
  )
}
