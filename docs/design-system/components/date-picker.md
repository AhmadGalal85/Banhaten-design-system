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

## API

Public exports: `Calendar`, `RangeCalendar`, `DatePicker`, `DateRangePicker`, `DatePickerTrigger`.

| Contract | Values |
| --- | --- |
| `modes` | `single-calendar`, `single-month-year`, `double-calendar`, `double-calendar-with-presets`, `single-range-calendar`, `date-picker`, `date-range-picker` |
| `states` | `open`, `closed` |

## Examples

Primary registry example: `examples/date-picker-demo.tsx`.

Open the live component page or run `npx banhaten docs date-picker` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/date-picker.tsx`, `components/date-picker-state.ts`.

## RTL Rules

- `inheritsDirection`: true
- `triggerLayout`: The trigger uses inherited direction so the calendar icon and value mirror naturally.
- `calendarLayout`: Calendar headers, range presets, date cells, and time rows use logical borders, spacing, and text alignment for LTR and RTL surfaces.
- `rangeSelection`: Range fill uses logical start/end rounding for week edges and keeps selected endpoints tokenized with brand colors.

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.
