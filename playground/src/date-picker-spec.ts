import type { CalendarView, RangeCalendarType } from "@/components/ui/date-picker"

export const datePickerDirections = [
  { id: "ltr", label: "LTR" },
  { id: "rtl", label: "RTL" },
] as const

export const calendarViews: { id: CalendarView; label: string }[] = [
  { id: "days", label: "Days" },
  { id: "month-year", label: "Month + Year" },
]

export const rangeCalendarTypes: { id: RangeCalendarType; label: string }[] = [
  { id: "double", label: "Double Calendar" },
  { id: "double-with-presets", label: "Double + Dates List" },
  { id: "single", label: "Single Calendar" },
]

export const datePickerTokenNames = [
  "--bh-interactive-input-default",
  "--bh-border-input",
  "--bh-border-subtle",
  "--bh-bg-raised",
  "--bh-bg-default",
  "--bh-bg-brand-default",
  "--bh-bg-brand-subtle",
  "--bh-content-default",
  "--bh-content-muted",
  "--bh-content-disabled",
  "--bh-content-brand-default",
  "--bh-content-brand-strong",
  "--bh-content-on-color",
  "--bh-interactive-soft-default",
  "--bh-interactive-ghost-hover",
  "--bh-control-default",
  "--bh-radius-lg-8",
  "--bh-radius-2xl-12",
  "--elevation-component-default",
  "--elevation-input-focus-ring",
] as const

export const datePickerUseCases = [
  "Calendar",
  "Calendar Month + Year",
  "Date Picker Closed",
  "Date Picker Open",
  "Range Calendar Double",
  "Range Calendar Double + Dates List",
  "Range Calendar Single",
  "Date Range Picker Closed",
  "Date Range Picker Open",
] as const
