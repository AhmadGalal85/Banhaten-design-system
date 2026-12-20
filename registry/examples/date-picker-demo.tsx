import {
  Calendar,
  DatePicker,
  DateRangePicker,
  RangeCalendar,
  type CalendarRange,
} from "@/components/ui/date-picker"

// A March appointment and a February to March report period.
const selectedDate = new Date(2027, 2, 18)
const selectedRange: CalendarRange = {
  from: new Date(2027, 1, 15),
  to: new Date(2027, 2, 23),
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
        <div data-date-demo-item dir="rtl" lang="ar">
          <DatePicker
            calendarProps={{ className: staticPopoverClassName }}
            className={datePickerClassName}
            dir="rtl"
            locale="ar-EG"
            placeholder={"اختر يومًا"}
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
        <div data-date-demo-item dir="rtl" lang="ar">
          <DatePicker
            calendarProps={{ className: staticPopoverClassName }}
            className={datePickerClassName}
            defaultOpen
            defaultValue={selectedDate}
            dir="rtl"
            locale="ar-EG"
            placeholder={"اختر يومًا"}
          />
        </div>
      </div>

      <div className="grid gap-[var(--bh-space-5xl-24)] overflow-x-auto">
        <div data-date-demo-item>
          <RangeCalendar defaultValue={selectedRange} />
        </div>
        <div data-date-demo-item>
          <RangeCalendar type="double-with-presets" defaultValue={selectedRange} />
        </div>
        <div data-date-demo-item>
          <RangeCalendar type="single" defaultValue={selectedRange} />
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
        <div data-date-demo-item className="overflow-x-auto pb-[var(--bh-space-md-8)]" dir="rtl" lang="ar">
          <DateRangePicker
            calendarProps={{ className: staticPopoverClassName }}
            className={dateRangePickerClassName}
            dir="rtl"
            locale="ar-EG"
            placeholder={"اختر فترة التقرير"}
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
        <div data-date-demo-item className="overflow-x-auto pb-[var(--bh-space-md-8)]" dir="rtl" lang="ar">
          <DateRangePicker
            calendarProps={{ className: staticPopoverClassName }}
            className={dateRangePickerClassName}
            defaultOpen
            dir="rtl"
            locale="ar-EG"
            placeholder={"يوم / شهر / سنة"}
            type="double-with-presets"
            value={selectedRange}
          />
        </div>
      </div>
    </div>
  )
}
