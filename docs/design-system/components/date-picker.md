# Date Picker

Date Picker is the calendar and range-selection suite for Banhaten forms. It covers single calendars, month/year views, double calendars, preset lists, date-picker triggers, date-range pickers, open/closed states, time rows, and RTL use cases.

## Install

```bash
npx banhaten add date-picker
```

## Anatomy

- `Calendar`: single calendar surface with day and month/year views.
- `RangeCalendar`: single or double range calendar with optional preset list.
- `DatePicker`: trigger plus single-date calendar surface.
- `DateRangePicker`: trigger plus range calendar surface.
- `DatePickerTrigger`: standalone tokenized trigger.

## Example

```tsx
import { DatePicker, DateRangePicker } from "@/components/ui/date-picker"

export function Example() {
  return (
    <div className="grid gap-4">
      <DatePicker defaultOpen />
      <DateRangePicker type="double" />
    </div>
  )
}
```

## Variants

| API | Values |
| --- | --- |
| `Calendar view` | `days`, `month-year` |
| `RangeCalendar type` | `single`, `double`, `double-with-presets` |
| `DatePicker state` | `open`, `closed` |
| `dir` | inherited, `ltr`, `rtl` |

## RTL

The trigger, calendar header, preset list, day cells, range fill, and time rows use logical spacing and borders. Range endpoints keep their visual start/end rounding in both LTR and RTL.
