# Date Picker

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=259-5370), main components [Date Picker](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=259-10081), [Date Range Picker](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=259-11360), [Calendar](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=259-10140), [Range Calendar](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=259-10563).
<!-- component-status:end -->

Date Picker is the calendar and range-selection suite for Banhaten forms. It covers single calendars, month/year views, double calendars, preset lists, date-picker triggers, date-range pickers, open/closed states, time rows, and RTL use cases.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Single date selection
- Date-range filters with a calendar UI

### Avoid

- Building calendar fields from a generic Input and browser date affordances
<!-- usage-guidance:end -->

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

Trigger and previous/next navigation glyphs are 20px, filling their 20px slots. Smaller title chevrons and calendar indicators keep their component-specific sizes.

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
| `DatePicker appearance` | `calendar` (calendar icon, “December 1”), `select` (“15 Nov 2026” and a trailing chevron, like a Select field), `field` (“1 December 2026” and no icon, like a text Input) |
| `dir` | inherited, `ltr`, `rtl` |

The selected day and range endpoints use `--bh-date-day-selected-bg` (`--bh-bg-brand-default`) with `--bh-date-day-selected-color` (`--bh-content-inverse`); day hover uses `--bh-date-day-hover-bg` (`--bh-bg-brand-subtle`) with `--bh-date-day-hover-color` (`--bh-content-brand-strong`). `RangeCalendar` sizes to its months: `single` 256px, `double` 496px (two 224px months, 16px padding and gap), `double-with-presets` 656px.

Today is marked automatically with `--bh-date-today-color` (`--bh-content-brand-default`) and a 4px `--bh-date-today-dot-bg` (`--bh-bg-brand-default`) dot, matching the library Calendar Cell Today type; it also gets `aria-current="date"`. Pass `showToday={false}` to hide it or `today` to set the reference date. `isDateDisabled={(date) => boolean}` greys out dates that cannot be picked (`--bh-content-disabled`): they stay focusable for keyboard navigation, carry `aria-disabled`, and ignore clicks. All four props work on `Calendar` and `RangeCalendar`, and through `calendarProps` on the pickers.

`DatePicker` and `DateRangePicker` fill their container, like every Banhaten form field, so a date field lines up with the Inputs in the same form. Where the container sizes to its content (a filter row, a toolbar) they are `256px` (`--bh-date-picker-width`). The calendar popover keeps its own width.

The calendar header row is 36px: the month title is `--bh-date-title-height` (36px) between 32px previous/next buttons. The comfortable trigger puts 12px before the 20px icon, 8px (`--bh-date-trigger-gap`) before the value, and 10px after it, so the value starts 40px in.

## RTL

The trigger, calendar header, preset list, day cells, range fill, and time rows use logical spacing and borders. Range endpoints keep their visual start/end rounding in both LTR and RTL.

### Arabic dates

Set `locale` on `Calendar`, `RangeCalendar`, `DatePicker` or `DateRangePicker` to format dates for your audience. Set `dir` separately to control layout and keyboard navigation. With no locale, labels and dates stay in English even when the layout runs right to left.

```tsx
<DatePicker
  dir="rtl"
  locale="ar-SA-u-nu-arab"
  appearance="field"
  defaultValue={new Date(2026, 11, 17)}
/>
```

The field above displays **١٧ ديسمبر ٢٠٢٦**. Choose `ar-SA-u-nu-latn` to display **17 ديسمبر 2026**. Both use the Gregorian calendar with a Sunday-first grid. Selection callbacks still receive JavaScript dates.

Arabic locales also translate the picker prompts, navigation buttons, range presets and time label. The trigger passes its locale to the popup calendar. You can still supply your own `placeholder`, `formatValue` on `DatePicker`, or calendar labels through `calendarProps`. Other locales use the date formats available in `Intl` and English control labels.

## API

Supported runtime exports: `Calendar`, `DatePicker`, `DatePickerTrigger`, `DateRangePicker`, `RangeCalendar`, `calendarSurface`, `pickerTrigger`, `addDays`, `addMonths`, `formatCalendarDate`, `formatCalendarFullDate`, `formatCalendarRange`, `formatMonthTitle`, `getCalendarCells`, `getCalendarDayState`, `getCalendarKeyboardTarget`, `getNextRange`, `isAfterOrSameDay`, `isBeforeDay`, `isBeforeOrSameDay`, `isSameDay`, `isSameMonth`, `normalizeRange`, `startOfDay`, `startOfMonth`, `toCalendarDateId`.

| Contract | Values |
| --- | --- |
| `modes` | `single-calendar`, `single-month-year`, `double-calendar`, `double-calendar-with-presets`, `single-range-calendar`, `date-picker`, `date-range-picker` |
| `states` | `open`, `closed` |

Use `appearance="select"` where a form’s other fields are Selects, so the date reads “15 Nov 2026” behind the same chevron, and `appearance="field"` where they are text Inputs, so it reads “1 December 2026” with no icon; pass `formatValue` for any other format of the selected date.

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

<!-- keyboard:start -->
## Keyboard

Generated from `keyboard` in the component's registry contract. Key names follow `KeyboardEvent.key`; `A-Z` means typing letters.

| Where | Keys | Action |
| --- | --- | --- |
| Trigger | `Enter` or `Space` | Opens the calendar. |
| Calendar | `ArrowRight` or `ArrowLeft` | Moves to the next or previous day, following reading direction. In RTL, ArrowLeft moves to the next day. |
| Calendar | `ArrowDown` or `ArrowUp` | Moves one week forward or back. |
| Calendar | `Home` or `End` | Moves to the first or last day of the week row, Sunday to Saturday. |
| Calendar | `PageDown` or `PageUp` | Moves to the same day in the next or previous month. |
| Calendar | `Enter` or `Space` | Selects the focused day. In a range calendar, the first press sets the start and the second sets the end. |
| Calendar | `Escape` | Closes the calendar and returns focus to the trigger. |
<!-- keyboard:end -->

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 2 tests | `playground/src/test/date-picker.test.tsx` (2) |
| Roles, names and states | Tested, 15 tests | `playground/src/test/date-picker.test.tsx` (15) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/src/test/date-picker.test.tsx` (4). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. Showing the latest 6 of 11; the [changelog](../../../CHANGELOG.md) has the rest.

### Next release

- **Changed:** **Date Picker**: a new month slides in from the side you moved to, the chevron in the title turns when the month list opens, and days highlight without a fade.

### 0.15.0 (2026-12-20)

- **Fixed:** `DatePicker`, `DateRangePicker`, `Calendar` and `RangeCalendar` accept a `locale` for Gregorian dates. Arabic locales also translate weekday names, navigation, presets, time prompts and accessible date labels.

### 0.12.0 (2026-11-17)

- **Added:** `Calendar` and `RangeCalendar` mark today automatically (`showToday`, on by default; `today` to override it) and take `isDateDisabled`. Both work through `calendarProps` on the pickers too.
- **Added:** DatePicker `appearance="select"` reads like a Select field: the date as day, short month and year (“15 Nov 2026”) with a trailing chevron and no calendar icon, as in the ATS360 form frames. `appearance="field"` reads like a text Input: day, long month and year (“1 December 2026”) and no icon, as in the ATS360 requisition and job frames. `formatValue` replaces the trigger text with your own format, and `formatCalendarFullDate` formats a date either way, with a short or long month.
- **Changed:** **Date Picker**'s field showed the button halo, because Popover's trigger class won over its own. It shows the field ring.
- **Changed:** **Calendar** selected days and range ends use the brand color with inverse text (`--bh-date-day-selected-bg`, `-color`), and hovered days use the brand subtle fill. In the Gray theme the selected day was a lighter gray.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/date-picker.tsx: Calendar, DatePicker, DatePickerTrigger, DateRangePicker, RangeCalendar, calendarSurface, pickerTrigger`, `components/date-picker-state.ts: addDays, addMonths, formatCalendarDate, formatCalendarFullDate, formatCalendarRange, formatMonthTitle, getCalendarCells, getCalendarDayState, getCalendarKeyboardTarget, getNextRange, isAfterOrSameDay, isBeforeDay, isBeforeOrSameDay, isSameDay, isSameMonth, normalizeRange, startOfDay, startOfMonth, toCalendarDateId` |
| `parts` | `Calendar`, `RangeCalendar`, `DatePicker`, `DateRangePicker`, `DatePickerTrigger` |
| `registryDependencies` | `popover` |
| `props.locale` | `string; default null; BCP 47 locale for Gregorian dates on Calendar, RangeCalendar, DatePicker and DateRangePicker. Arabic locales also translate the built-in labels and presets. Defaults to English.; since 0.15.0` |
| `props.appearance` | `"calendar" \| "select" \| "field"; default "calendar"; DatePicker only. calendar leads with the calendar icon and shows the day and long month; select reads like a Select field, with the date as day, short month and year (15 Nov 2026) and a trailing chevron; field reads like a text Input, with the date as day, long month and year (1 December 2026) and no icon.; since 0.12.0` |
| `props.density` | `"compact" \| "default" \| "comfortable"; default "comfortable"; Aligns DatePicker and DateRangePicker triggers to the shared 32px, 36px, or 40px control contract.` |
| `props.formatValue` | `(date: Date) => React.ReactNode; default null; DatePicker only. Replaces the trigger text with your own format of the selected date.; since 0.12.0` |
| `props.icon` | `React.ReactNode; default "calendar"; Uses the calendar icon by default or accepts an explicit replacement node.` |
| `props.triggerProps` | `React.ComponentProps<"button">; default null; Forwards accessible trigger attributes such as id and aria-label without replacing DatePicker geometry.` |
| `props.isDateDisabled` | `(date: Date) => boolean; default null; Calendar and RangeCalendar (and calendarProps on the pickers): marks dates that cannot be picked. They read as disabled and ignore clicks but stay reachable with the arrow keys.; since 0.12.0` |
| `props.showToday` | `boolean; default true; Calendar and RangeCalendar: marks today with brand text and a 4px dot, matching the library Calendar Cell Today type.; since 0.12.0` |
| `props.today` | `Date; default "current date"; Calendar and RangeCalendar: the date treated as today for the marker.; since 0.12.0` |
| `densities` | `compact`, `default`, `comfortable` |
| `modes` | `single-calendar`, `single-month-year`, `double-calendar`, `double-calendar-with-presets`, `single-range-calendar`, `date-picker`, `date-range-picker` |
| `states` | `open`, `closed` |
| `tokens` | `--bh-bg-brand-subtle`, `--bh-bg-default`, `--bh-bg-default-hover`, `--bh-bg-raised`, `--bh-border-disabled`, `--bh-border-focus`, `--bh-border-input`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-button-md-height`, `--bh-button-sm-height`, `--bh-content-brand-default`, `--bh-content-brand-strong`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-control-default`, `--bh-date-day-cell-height`, `--bh-date-day-hover-bg`, `--bh-date-day-hover-color`, `--bh-date-day-selected-bg`, `--bh-date-day-selected-color`, `--bh-date-event-dot-offset-bottom`, `--bh-date-event-dot-size`, `--bh-date-list-item-height`, `--bh-date-month-year-item-height`, `--bh-date-month-year-list-top`, `--bh-date-month-year-list-width`, `--bh-date-month-year-spacer-height`, `--bh-date-nav-button-size`, `--bh-date-nav-icon-size`, `--bh-date-nav-icon-slot-size`, `--bh-date-picker-width`, `--bh-date-presets-width`, `--bh-date-range-month-width`, `--bh-date-range-surface-max-width`, `--bh-date-surface-border`, `--bh-date-surface-width-calendar`, `--bh-date-surface-width-picker`, `--bh-date-time-input-min-height`, `--bh-date-title-chevron-size`, `--bh-date-title-height`, `--bh-date-today-color`, `--bh-date-today-dot-bg`, `--bh-date-trigger-border`, `--bh-date-trigger-elevation`, `--bh-date-trigger-gap`, `--bh-date-trigger-height`, `--bh-date-trigger-icon-size`, `--bh-date-trigger-icon-slot-size`, `--bh-duration-moderate`, `--bh-easing-emphasized`, `--bh-input-content-padding-x`, `--bh-input-value-inset`, `--bh-interactive-ghost-hover`, `--bh-interactive-input-default`, `--bh-interactive-input-disabled`, `--bh-interactive-soft-default`, `--bh-interactive-soft-hover`, `--bh-opacity-0`, `--bh-press-scale-current`, `--bh-radius-2xl-12`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-radius-md-6`, `--bh-radius-sm-4`, `--bh-scale-press-icon`, `--bh-shadow-behind`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-surface-ring`, `--bh-text-body-2xs-medium-font-size`, `--bh-text-body-2xs-medium-font-weight`, `--bh-text-body-2xs-medium-letter-spacing`, `--bh-text-body-2xs-medium-line-height`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-z-raised`, `--elevation-button-focus`, `--elevation-component-default`, `--elevation-component-focus-ring`, `--elevation-date-surface-ring`, `--elevation-date-surface-shadow` |
<!-- registry-contract:end -->
