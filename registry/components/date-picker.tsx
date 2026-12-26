"use client"

import * as React from "react"
import {
  CalendarMonthIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  KeyboardArrowDownIcon,
} from "@/components/ui/icons"
import { cva } from "class-variance-authority"

import { useInteractionSound } from "@/hooks/use-interaction-sound"
import { cn } from "@/lib/utils"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"
import {
  addMonths,
  formatCalendarDate,
  formatCalendarFullDate,
  formatCalendarRange,
  formatMonthTitle,
  getCalendarCells,
  getCalendarDayState,
  getCalendarKeyboardTarget,
  getNextRange,
  isSameDay,
  isSameMonth,
  normalizeRange,
  startOfMonth,
  toCalendarDateId,
} from "./date-picker-state"
import type {
  CalendarCell,
  CalendarMode,
  CalendarRange,
  CalendarView,
  DatePickerDirection,
  RangeCalendarType,
} from "./date-picker-state"

type ControlDensity = "compact" | "default" | "comfortable"

type CalendarTimeValue = {
  hours?: string
  minutes?: string
  period?: string
  zone?: string
}

type CalendarMonthYearItem = {
  id?: string
  month: React.ReactNode
  year: React.ReactNode
  value?: Date
  selected?: boolean
  disabled?: boolean
}

type CalendarPreset = {
  id?: string
  label: React.ReactNode
  range?: CalendarRange
  disabled?: boolean
}

type CalendarProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "dir" | "onSelect"
> & {
  defaultValue?: Date
  dir?: DatePickerDirection
  displayMonth?: Date
  events?: Date[]
  /** Dates that cannot be picked. They stay focusable for keyboard navigation but read as disabled. */
  isDateDisabled?: (date: Date) => boolean
  /** BCP 47 locale for Gregorian dates and labels. Independent of direction. */
  locale?: string
  monthYearItems?: CalendarMonthYearItem[]
  nextLabel?: string
  onDisplayMonthChange?: (month: Date) => void
  onSelect?: (date: Date) => void
  onViewChange?: (view: CalendarView) => void
  previousLabel?: string
  selectedDate?: Date
  showTime?: boolean
  /** Marks today with brand text and a dot. Defaults to true. */
  showToday?: boolean
  /** The date treated as today. Defaults to the current date. */
  today?: Date
  surfaceSize?: "calendar" | "picker"
  timeLabel?: React.ReactNode
  timeValue?: CalendarTimeValue
  title?: React.ReactNode
  value?: Date
  view?: CalendarView
}

type RangeCalendarProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "dir" | "onSelect"
> & {
  defaultValue?: CalendarRange
  dir?: DatePickerDirection
  displayMonth?: Date
  /** Dates that cannot be picked. They stay focusable for keyboard navigation but read as disabled. */
  isDateDisabled?: (date: Date) => boolean
  /** BCP 47 locale for Gregorian dates and labels. Independent of direction. */
  locale?: string
  nextLabel?: string
  onDisplayMonthChange?: (month: Date) => void
  onPresetSelect?: (preset: CalendarPreset) => void
  onSelect?: (range: CalendarRange) => void
  presets?: CalendarPreset[]
  previousLabel?: string
  showPresets?: boolean
  showTime?: boolean
  /** Marks today with brand text and a dot. Defaults to true. */
  showToday?: boolean
  /** The date treated as today. Defaults to the current date. */
  today?: Date
  timeLabel?: React.ReactNode
  timeValue?: CalendarTimeValue
  type?: RangeCalendarType
  value?: CalendarRange
}

type DatePickerProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "dir" | "onSelect"
> & {
  /** `calendar` leads with a calendar icon and shows "December 1"; `select` reads like a Select: "15 Nov 2026" and a trailing chevron; `field` reads like a text Input: "1 December 2026" and no icon. */
  appearance?: DatePickerAppearance
  calendarProps?: Omit<
    CalendarProps,
    "defaultValue" | "selectedDate" | "value"
  >
  defaultOpen?: boolean
  defaultValue?: Date
  density?: ControlDensity
  dir?: DatePickerDirection
  disabled?: boolean
  /** Replaces the trigger's date text, for a format of your own. */
  formatValue?: (date: Date) => React.ReactNode
  icon?: React.ReactNode
  /** BCP 47 locale for the trigger and its calendar, e.g. "ar-SA". */
  locale?: string
  onOpenChange?: (open: boolean) => void
  onSelect?: (date: Date) => void
  open?: boolean
  placeholder?: React.ReactNode
  triggerClassName?: string
  triggerProps?: Omit<
    DatePickerTriggerProps,
    "appearance" | "density" | "icon" | "open" | "placeholder" | "value"
  >
  value?: Date
}

type DateRangePickerProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "dir" | "onSelect"
> & {
  calendarProps?: Omit<
    RangeCalendarProps,
    "defaultValue" | "type" | "value"
  >
  defaultOpen?: boolean
  defaultValue?: CalendarRange
  density?: ControlDensity
  dir?: DatePickerDirection
  disabled?: boolean
  icon?: React.ReactNode
  /** BCP 47 locale for the trigger and its calendar, e.g. "ar-SA". */
  locale?: string
  onOpenChange?: (open: boolean) => void
  onSelect?: (range: CalendarRange) => void
  open?: boolean
  placeholder?: React.ReactNode
  triggerClassName?: string
  triggerProps?: Omit<
    DatePickerTriggerProps,
    "density" | "icon" | "open" | "placeholder" | "value"
  >
  type?: RangeCalendarType
  value?: CalendarRange
}

function isArabicLocale(locale?: string) {
  return /^ar(?:-|$)/i.test(locale ?? "")
}

function pickerPrompt(locale: string | undefined, mode: CalendarMode) {
  if (mode === "range") return isArabicLocale(locale) ? "اختر نطاق التاريخ" : "Select date range"
  return isArabicLocale(locale) ? "اختر التاريخ" : "Select date"
}

// Share the formatters across all visible months and cells. The grid always
// starts on Sunday, regardless of the locale's preferred first weekday.
function useCalendarFormatters(locale = "en-US") {
  return React.useMemo(() => {
    const format = (options: Intl.DateTimeFormatOptions) =>
      new Intl.DateTimeFormat(locale, { ...options, calendar: "gregory" })
    const arabic = isArabicLocale(locale)
    const full = format({ weekday: "long" })
    const short = format({ weekday: "narrow" })
    return {
      locale,
      arabic,
      number: new Intl.NumberFormat(locale, { useGrouping: false }),
      date: format({ month: "long", day: "numeric", year: arabic ? "numeric" : undefined }),
      month: format({ month: "long" }),
      weekdays: Array.from({ length: 7 }, (_, index) => {
        const day = new Date(2023, 0, 1 + index) // January 1, 2023 was Sunday.
        return { full: full.format(day), short: short.format(day) }
      }),
    }
  }, [locale])
}

type CalendarFormatters = ReturnType<typeof useCalendarFormatters>

const calendarSurface = cva(
  [
    "relative bg-[var(--bh-bg-raised)]",
    "[--bh-date-surface-border:var(--bh-border-subtle)]",
    "shadow-[var(--elevation-date-surface-shadow)] bh-shadow-behind [--bh-shadow-behind:var(--elevation-date-surface-shadow)] bh-surface-ring [--bh-surface-ring:var(--elevation-date-surface-ring)]",
  ],
  {
    variants: {
      layout: {
        single:
          "flex flex-col items-start rounded-[var(--bh-radius-2xl-12)] p-[var(--bh-space-md-8)]",
        range:
          "inline-flex max-w-[var(--bh-date-range-surface-max-width)] items-start gap-[var(--bh-space-3xl-16)] overflow-auto rounded-[var(--bh-radius-2xl-12)] p-[var(--bh-space-3xl-16)]",
      },
      surfaceSize: {
        calendar: "w-[var(--bh-date-surface-width-calendar)]",
        picker: "w-[var(--bh-date-surface-width-picker)]",
      },
    },
    defaultVariants: {
      layout: "single",
      surfaceSize: "calendar",
    },
  }
)

const pickerTrigger = cva(
  [
    "group/date-trigger relative flex w-full max-w-full items-center rounded-[var(--bh-radius-lg-8)]",
    "bg-[var(--bh-interactive-input-default)] text-start",
    // The 1px line is an inset outline, not an inset box-shadow: browsers snap outlines to whole device pixels,
    // so the line is one even pixel all round at 125–175% screen scaling. The shadow keeps the drop and the halo.
    // Scoped to the trigger's own data attribute: PopoverTrigger asChild appends its outline-none unmerged.
    "data-[date-picker-trigger]:outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-date-trigger-border)]",
    "[--bh-date-trigger-border:var(--bh-border-input)] [--bh-date-trigger-elevation:var(--elevation-component-default)]",
    "text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)]",
    "text-[var(--bh-content-default)] shadow-[var(--bh-date-trigger-elevation)] transition-[background-color]",
    "hover:bg-[var(--bh-bg-default-hover)] focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring)]",
    "disabled:pointer-events-none disabled:bg-[var(--bh-interactive-input-disabled)] disabled:text-[var(--bh-content-disabled)] disabled:shadow-none disabled:outline-[color:var(--bh-border-disabled)]",
  ],
  {
    variants: {
      density: {
        compact: "h-[var(--bh-button-sm-height)] px-[var(--bh-space-md-8)]",
        default: "h-[var(--bh-button-md-height)] px-[var(--bh-space-lg-10)]",
        // Library Date Picker field: 12px before the icon, 10px after the value.
        comfortable: "h-[var(--bh-date-trigger-height)] ps-[var(--bh-space-xl-12)] pe-[var(--bh-space-lg-10)]",
      },
    },
    defaultVariants: {
      density: "comfortable",
    },
  }
)

const monthButton = cva(
  [
    "flex size-[var(--bh-date-nav-button-size)] shrink-0 items-center justify-center rounded-[var(--bh-control-default)]",
    "bg-[var(--bh-interactive-soft-default)] text-[var(--bh-content-default)] outline-none bh-press [--bh-press-scale-current:var(--bh-scale-press-icon)]",
    "hover:bg-[var(--bh-interactive-soft-hover)] focus-visible:shadow-[var(--elevation-button-focus)] disabled:opacity-[var(--bh-opacity-0)]",
    "[&_[data-slot=date-picker-nav-icon]>svg]:size-[var(--bh-date-nav-icon-size)]",
    "rtl:[&_svg[data-rtl-flip='true']]:-scale-x-100",
  ]
)

const calendarTitleButton = cva(
  [
    "flex h-[var(--bh-date-title-height)] min-w-0 flex-1 items-center justify-center gap-[var(--bh-space-xs-4)] rounded-[var(--bh-radius-lg-8)]",
    "px-[var(--bh-space-sm-6)] text-center transition-[background-color]",
    "text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)] text-[var(--bh-content-default)]",
    "hover:bg-[var(--bh-interactive-ghost-hover)] focus-visible:shadow-[var(--elevation-button-focus)]",
  ],
  {
    variants: {
      framed: {
        true:
          "outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-border-subtle)]",
        false: "outline-none",
      },
      active: {
        true: "bg-[var(--bh-interactive-ghost-hover)]",
        false: "",
      },
    },
    defaultVariants: {
      active: false,
      framed: false,
    },
  }
)

const dayCellButton = cva(
  [
    "relative flex h-[var(--bh-date-day-cell-height)] min-w-0 flex-1 items-center justify-center text-center outline-none",
    "text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)]",
    "focus-visible:z-[var(--bh-z-raised)] focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-[calc(var(--bh-border-width-default)*-1)] focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring)]",
  ],
  {
    variants: {
      state: {
        default:
          "rounded-[var(--bh-control-default)] text-[var(--bh-content-default)] hover:bg-[var(--bh-date-day-hover-bg)] hover:text-[var(--bh-date-day-hover-color)]",
        outside:
          "rounded-[var(--bh-control-default)] text-[var(--bh-content-disabled)]",
        disabled:
          "cursor-not-allowed rounded-[var(--bh-control-default)] text-[var(--bh-content-disabled)]",
        today:
          "rounded-[var(--bh-control-default)] text-[var(--bh-date-today-color)] hover:bg-[var(--bh-date-day-hover-bg)] after:absolute after:bottom-[var(--bh-date-event-dot-offset-bottom)] after:left-1/2 after:size-[var(--bh-date-event-dot-size)] after:-translate-x-1/2 after:rounded-[var(--bh-radius-full)] after:bg-[var(--bh-date-today-dot-bg)]",
        event:
          "rounded-[var(--bh-control-default)] text-[var(--bh-content-brand-default)] after:absolute after:bottom-[var(--bh-date-event-dot-offset-bottom)] after:left-1/2 after:size-[var(--bh-date-event-dot-size)] after:-translate-x-1/2 after:rounded-[var(--bh-radius-full)] after:bg-[var(--bh-content-brand-default)]",
        selected:
          "rounded-[var(--bh-control-default)] bg-[var(--bh-date-day-selected-bg)] text-[var(--bh-date-day-selected-color)] hover:bg-[var(--bh-date-day-selected-bg)] hover:shadow-[inset_0_0_0_var(--bh-border-width-default)_var(--bh-border-focus)]",
        range:
          "rounded-none bg-[var(--bh-bg-brand-subtle)] text-[var(--bh-content-brand-strong)] hover:bg-[var(--bh-bg-brand-subtle)]",
      },
    },
    defaultVariants: {
      state: "default",
    },
  }
)

const dateListItem = cva(
  [
    "flex h-[var(--bh-date-list-item-height)] w-full items-center rounded-[var(--bh-radius-lg-8)] px-[var(--bh-space-md-8)] py-[var(--bh-space-sm-6)] text-start outline-none",
    "text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]",
    "text-[var(--bh-content-default)] hover:bg-[var(--bh-interactive-ghost-hover)] focus-visible:bg-[var(--bh-interactive-ghost-hover)] disabled:pointer-events-none disabled:text-[var(--bh-content-disabled)]",
  ]
)

function Calendar({
  className,
  defaultValue,
  dir,
  displayMonth,
  events,
  isDateDisabled,
  locale,
  monthYearItems,
  nextLabel,
  onDisplayMonthChange,
  onSelect,
  onViewChange,
  previousLabel,
  selectedDate,
  showTime = false,
  showToday = true,
  surfaceSize = "calendar",
  today,
  timeLabel,
  timeValue,
  title,
  value,
  view,
  ...props
}: CalendarProps) {
  const play = useInteractionSound()
  const formatters = useCalendarFormatters(locale)
  const controlledValue = value ?? selectedDate
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const [internalDisplayMonth, setInternalDisplayMonth] = React.useState(() =>
    startOfMonth(displayMonth ?? controlledValue ?? defaultValue ?? new Date())
  )
  const [internalView, setInternalView] = React.useState<CalendarView>("days")
  const [currentDay] = React.useState(() => startOfDay(new Date()))
  const selected = controlledValue ?? internalValue
  const activeDisplayMonth = startOfMonth(displayMonth ?? internalDisplayMonth)
  const activeView = view ?? internalView
  const eventDates = events ?? []
  const surfaceRef = useMonthMotion(activeDisplayMonth)

  function updateDisplayMonth(nextMonth: Date) {
    const normalized = startOfMonth(nextMonth)
    if (displayMonth === undefined) {
      setInternalDisplayMonth(normalized)
    }
    play?.("navigate")
    onDisplayMonthChange?.(normalized)
  }

  function updateView(nextView: CalendarView) {
    if (view === undefined) {
      setInternalView(nextView)
    }
    onViewChange?.(nextView)
  }

  function selectDate(nextDate: Date) {
    play?.("select")
    if (value === undefined && selectedDate === undefined) {
      setInternalValue(nextDate)
    }
    onSelect?.(nextDate)
  }

  return (
    <div
      data-slot="calendar"
      data-view={activeView}
      ref={surfaceRef}
      dir={dir}
      lang={locale}
      className={cn(calendarSurface({ layout: "single", surfaceSize }), className)}
      {...props}
    >
      <CalendarMonth
        displayMonth={activeDisplayMonth}
        eventDates={eventDates}
        formatters={formatters}
        isDateDisabled={isDateDisabled}
        mode="single"
        today={showToday ? (today ?? currentDay) : undefined}
        className="w-full"
        nextLabel={nextLabel}
        onDisplayMonthChange={updateDisplayMonth}
        onSelectDate={selectDate}
        onToggleView={() =>
          updateView(activeView === "days" ? "month-year" : "days")
        }
        previousLabel={previousLabel}
        selectedDate={selected}
        showTime={showTime && activeView === "days"}
        timeLabel={timeLabel}
        timeValue={timeValue}
        title={title}
        view={activeView}
      />

      {activeView === "month-year" ? (
        <>
          <div aria-hidden="true" className="h-[var(--bh-date-month-year-spacer-height)] w-full" />
          <MonthYearList
            items={monthYearItems ?? createMonthYearItems(activeDisplayMonth, formatters)}
            onSelect={(item) => {
              if (!item.value) return
              updateDisplayMonth(item.value)
              updateView("days")
            }}
          />
        </>
      ) : null}
    </div>
  )
}

function RangeCalendar({
  className,
  defaultValue = {},
  dir,
  displayMonth,
  isDateDisabled,
  locale,
  nextLabel,
  onDisplayMonthChange,
  onPresetSelect,
  onSelect,
  presets,
  previousLabel,
  showPresets,
  showTime = false,
  showToday = true,
  timeLabel,
  timeValue,
  today,
  type = "double",
  value,
  ...props
}: RangeCalendarProps) {
  const play = useInteractionSound()
  const formatters = useCalendarFormatters(locale)
  const [internalRange, setInternalRange] = React.useState(defaultValue)
  const [internalDisplayMonth, setInternalDisplayMonth] = React.useState(() =>
    startOfMonth(displayMonth ?? defaultValue.from ?? new Date())
  )
  const [presetReferenceDate] = React.useState(() => startOfDay(new Date()))
  const selectedRange = normalizeRange(value ?? internalRange)
  const activeDisplayMonth = startOfMonth(displayMonth ?? internalDisplayMonth)
  const monthsToRender = type === "single" ? 1 : 2
  const shouldShowPresets = showPresets ?? type === "double-with-presets"
  const presetItems = presets ?? createDefaultPresets(presetReferenceDate, formatters)
  const monthNodes = Array.from({ length: monthsToRender }, (_, index) =>
    addMonths(activeDisplayMonth, index)
  )
  const surfaceRef = useMonthMotion(activeDisplayMonth)

  function updateDisplayMonth(nextMonth: Date) {
    const normalized = startOfMonth(nextMonth)
    if (displayMonth === undefined) {
      setInternalDisplayMonth(normalized)
    }
    play?.("navigate")
    onDisplayMonthChange?.(normalized)
  }

  function selectRangeDate(nextDate: Date) {
    play?.("select")
    const nextRange = getNextRange(selectedRange, nextDate)
    if (value === undefined) {
      setInternalRange(nextRange)
    }
    onSelect?.(nextRange)
  }

  function selectPreset(preset: CalendarPreset) {
    if (preset.disabled) return
    if (preset.range) {
      play?.("select")
      const nextRange = normalizeRange(preset.range)
      if (value === undefined) {
        setInternalRange(nextRange)
      }
      onSelect?.(nextRange)
    }
    onPresetSelect?.(preset)
  }

  return (
    <div
      data-slot="range-calendar"
      data-type={type}
      ref={surfaceRef}
      dir={dir}
      lang={locale}
      // bh-fill-children: the range calendar scrolls sideways when it is narrow,
      // and its months and presets need the surface background to keep ClearType.
      className={cn(calendarSurface({ layout: "range", surfaceSize: null }), "bh-fill-children", className)}
      {...props}
    >
      {shouldShowPresets ? (
        <div
          data-slot="range-calendar-presets"
          className="grid w-[var(--bh-date-presets-width)] shrink-0 border-e border-[var(--bh-border-subtle)] pe-[var(--bh-space-md-8)]"
        >
          {presetItems.map((preset, index) => {
            const disabled =
              Boolean(preset.disabled) ||
              (!preset.range && onPresetSelect === undefined)

            return (
            <button
              aria-disabled={disabled || undefined}
              className={dateListItem()}
              data-slot="range-calendar-preset"
              disabled={disabled}
              key={preset.id || index}
              type="button"
              onClick={() => selectPreset(preset)}
            >
              <span dir="auto" className="min-w-0 truncate">
                {preset.label}
              </span>
            </button>
            )
          })}
        </div>
      ) : null}

      <div
        data-slot="range-calendar-months"
        className="flex min-w-max gap-[var(--bh-space-3xl-16)]"
      >
        {monthNodes.map((month, index) => (
          <CalendarMonth
            displayMonth={month}
            formatters={formatters}
            isDateDisabled={isDateDisabled}
            key={month.toISOString()}
            mode="range"
            today={showToday ? (today ?? presetReferenceDate) : undefined}
            className="w-[var(--bh-date-range-month-width)]"
            nextLabel={nextLabel}
            onDisplayMonthChange={updateDisplayMonth}
            onSelectDate={selectRangeDate}
            previousLabel={previousLabel}
            range={selectedRange}
            showNextButton={index === monthNodes.length - 1}
            showPreviousButton={index === 0}
            showTime={showTime}
            timeLabel={timeLabel}
            timeValue={timeValue}
          />
        ))}
      </div>
    </div>
  )
}

function DatePicker({
  appearance = "calendar",
  calendarProps,
  className,
  defaultOpen = false,
  defaultValue,
  density,
  dir,
  disabled,
  formatValue,
  icon,
  locale = calendarProps?.locale,
  onOpenChange,
  onSelect,
  open,
  placeholder = pickerPrompt(locale, "single"),
  triggerClassName,
  triggerProps,
  value,
  ...props
}: DatePickerProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const [internalDisplayMonth, setInternalDisplayMonth] = React.useState(() =>
    startOfMonth(value ?? defaultValue ?? new Date())
  )
  const selected = value ?? internalValue
  const isOpen = open ?? internalOpen
  const selectedTime = selected?.getTime()

  React.useEffect(() => {
    if (!isOpen || calendarProps?.displayMonth || !selected) return

    setInternalDisplayMonth(startOfMonth(selected))
  }, [calendarProps?.displayMonth, isOpen, selectedTime])

  function updateOpen(nextOpen: boolean) {
    if (open === undefined) {
      setInternalOpen(nextOpen)
    }
    onOpenChange?.(nextOpen)
  }

  function selectDate(nextDate: Date) {
    if (value === undefined) {
      setInternalValue(nextDate)
    }
    onSelect?.(nextDate)
  }

  function updateDisplayMonth(nextMonth: Date) {
    const normalized = startOfMonth(nextMonth)
    if (calendarProps?.displayMonth === undefined) {
      setInternalDisplayMonth(normalized)
    }
    calendarProps?.onDisplayMonthChange?.(normalized)
  }

  return (
    <Popover
      open={isOpen}
      onOpenChange={updateOpen}
      data-open={isOpen ? "true" : "false"}
      data-slot="date-picker"
      dir={dir}
      lang={locale}
      className={cn("relative min-w-0 max-w-full [contain:inline-size] [contain-intrinsic-inline-size:var(--bh-date-picker-width)]", className)}
      {...props}
    >
      <PopoverTrigger asChild className="focus-visible:shadow-[var(--elevation-component-focus-ring)]">
        <DatePickerTrigger
          {...triggerProps}
          appearance={appearance}
          disabled={disabled ?? triggerProps?.disabled}
          density={density}
          icon={icon}
          open={isOpen}
          placeholder={placeholder}
          value={
            selected
              ? formatValue
                ? formatValue(selected)
                : appearance === "select"
                  ? formatCalendarFullDate(selected, locale)
                  : appearance === "field"
                    ? formatCalendarFullDate(selected, locale, { month: "long" })
                    : formatCalendarDate(selected, { locale, month: "long" })
              : undefined
          }
          className={cn(triggerClassName, triggerProps?.className)}
        />
      </PopoverTrigger>

      <PopoverContent
        align="center"
        aria-label={pickerPrompt(locale, "single")}
        lang={locale}
        showArrow={false}
        size="auto"
        className="w-auto bg-transparent p-0 shadow-none [--bh-shadow-behind:none]"
        data-bh-surface-shell=""
      >
        <Calendar
          {...calendarProps}
          locale={calendarProps?.locale ?? locale}
          defaultValue={defaultValue}
          displayMonth={calendarProps?.displayMonth ?? internalDisplayMonth}
          selectedDate={selected}
          surfaceSize="picker"
          className={calendarProps?.className}
          dir={calendarProps?.dir ?? dir}
          onDisplayMonthChange={updateDisplayMonth}
          onSelect={(nextDate) => {
            selectDate(nextDate)
            calendarProps?.onSelect?.(nextDate)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

function DateRangePicker({
  calendarProps,
  className,
  defaultOpen = false,
  defaultValue,
  density,
  dir,
  disabled,
  icon,
  locale = calendarProps?.locale,
  onOpenChange,
  onSelect,
  open,
  placeholder = pickerPrompt(locale, "range"),
  triggerClassName,
  triggerProps,
  type = "double",
  value,
  ...props
}: DateRangePickerProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const selectedRange = normalizeRange(value ?? internalValue ?? {})
  const isOpen = open ?? internalOpen
  const [internalDisplayMonth, setInternalDisplayMonth] = React.useState(() =>
    startOfMonth(selectedRange.from ?? defaultValue?.from ?? new Date())
  )
  const selectedRangeFromTime = selectedRange.from?.getTime()

  React.useEffect(() => {
    if (!isOpen || calendarProps?.displayMonth || !selectedRange.from) return

    setInternalDisplayMonth(startOfMonth(selectedRange.from))
  }, [calendarProps?.displayMonth, isOpen, selectedRangeFromTime])

  function updateOpen(nextOpen: boolean) {
    if (open === undefined) {
      setInternalOpen(nextOpen)
    }
    onOpenChange?.(nextOpen)
  }

  function selectRange(nextRange: CalendarRange) {
    if (value === undefined) {
      setInternalValue(nextRange)
    }
    onSelect?.(nextRange)
  }

  function updateDisplayMonth(nextMonth: Date) {
    const normalized = startOfMonth(nextMonth)
    if (calendarProps?.displayMonth === undefined) {
      setInternalDisplayMonth(normalized)
    }
    calendarProps?.onDisplayMonthChange?.(normalized)
  }

  return (
    <Popover
      open={isOpen}
      onOpenChange={updateOpen}
      data-open={isOpen ? "true" : "false"}
      data-slot="date-range-picker"
      data-type={type}
      dir={dir}
      lang={locale}
      className={cn("relative min-w-0 max-w-full [contain:inline-size] [contain-intrinsic-inline-size:var(--bh-date-picker-width)]", className)}
      {...props}
    >
      <PopoverTrigger asChild className="focus-visible:shadow-[var(--elevation-component-focus-ring)]">
        <DatePickerTrigger
          {...triggerProps}
          disabled={disabled ?? triggerProps?.disabled}
          density={density}
          icon={icon}
          open={isOpen}
          placeholder={placeholder}
          value={formatCalendarRange(selectedRange, locale)}
          className={cn(triggerClassName, triggerProps?.className)}
        />
      </PopoverTrigger>

      <PopoverContent
        align="center"
        aria-label={pickerPrompt(locale, "range")}
        lang={locale}
        showArrow={false}
        size="auto"
        className="w-auto bg-transparent p-0 shadow-none [--bh-shadow-behind:none]"
        data-bh-surface-shell=""
      >
        <RangeCalendar
          {...calendarProps}
          locale={calendarProps?.locale ?? locale}
          defaultValue={defaultValue ?? {}}
          displayMonth={calendarProps?.displayMonth ?? internalDisplayMonth}
          type={type}
          value={selectedRange}
          className={calendarProps?.className}
          dir={calendarProps?.dir ?? dir}
          onDisplayMonthChange={updateDisplayMonth}
          onSelect={(nextRange) => {
            selectRange(nextRange)
            calendarProps?.onSelect?.(nextRange)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

type DatePickerAppearance = "calendar" | "select" | "field"

type DatePickerTriggerProps = Omit<
  React.ComponentProps<"button">,
  "children" | "value"
> & {
  appearance?: DatePickerAppearance
  density?: ControlDensity
  icon?: React.ReactNode
  open?: boolean
  placeholder: React.ReactNode
  value?: React.ReactNode
}

// The field appearance at default density lines its text up with a 36px Input: 8px content padding plus the 4px value inset.
const fieldDefaultPadding =
  "ps-[calc(var(--bh-input-content-padding-x)+var(--bh-input-value-inset))] pe-[var(--bh-input-content-padding-x)]"

const triggerIconSlot =
  "flex size-[var(--bh-date-trigger-icon-slot-size)] shrink-0 items-center justify-center text-[var(--bh-content-muted)] group-disabled/date-trigger:text-[var(--bh-content-disabled)] [&_svg:not([class*='size-'])]:size-[var(--bh-date-trigger-icon-size)]"

function DatePickerTrigger({
  appearance = "calendar",
  className,
  density,
  disabled,
  icon,
  onClick,
  open,
  placeholder,
  type = "button",
  value,
  ...props
}: DatePickerTriggerProps) {
  const hasValue = hasRenderableContent(value)
  const selectLike = appearance === "select"
  const iconless = appearance !== "calendar"

  return (
    <button
      aria-expanded={open || undefined}
      data-appearance={appearance}
      data-date-picker-trigger=""
      data-density={density ?? "comfortable"}
      data-slot="date-picker-trigger"
      disabled={disabled}
      type={type}
      className={cn(
        pickerTrigger({ density }),
        appearance === "field" && density === "default" && fieldDefaultPadding,
        className
      )}
      onClick={onClick}
      {...props}
    >
      <span
        data-slot="date-picker-trigger-content"
        className="flex min-w-0 flex-1 items-center gap-[var(--bh-date-trigger-gap)]"
      >
        {iconless ? null : (
          <span aria-hidden="true" data-slot="date-picker-trigger-icon" className={triggerIconSlot}>
            {icon ?? <CalendarMonthIcon />}
          </span>
        )}
        <span
          data-slot="date-picker-trigger-value"
          dir="auto"
          className={cn(
            "min-w-0 flex-1 truncate text-start",
            hasValue ? "text-[var(--bh-content-default)]" : "text-[var(--bh-content-muted)]",
            disabled && "text-[var(--bh-content-disabled)]"
          )}
        >
          {hasValue ? value : placeholder}
        </span>
      </span>
      {selectLike ? (
        <span aria-hidden="true" data-slot="date-picker-trigger-chevron" className={triggerIconSlot}>
          {icon ?? <KeyboardArrowDownIcon />}
        </span>
      ) : null}
    </button>
  )
}

/**
 * Slides the days in from the side the person is going to. The motion restarts on the elements that are there, not on
 * new ones, so a focused day keeps its focus.
 */
function useMonthMotion(displayMonth: Date) {
  const surfaceRef = React.useRef<HTMLDivElement>(null)
  const shownMonthRef = React.useRef(displayMonth.getTime())
  const month = displayMonth.getTime()

  React.useLayoutEffect(() => {
    const shownMonth = shownMonthRef.current
    shownMonthRef.current = month
    if (month === shownMonth) return

    surfaceRef.current
      ?.querySelectorAll<HTMLElement>('[data-slot="calendar-days"]')
      .forEach((days) => {
        days.removeAttribute("data-motion")
        void days.offsetWidth
        days.setAttribute("data-motion", month > shownMonth ? "from-end" : "from-start")
      })
  }, [month])

  return surfaceRef
}

function CalendarMonth({
  className,
  displayMonth,
  eventDates,
  formatters,
  isDateDisabled,
  mode,
  nextLabel = formatters.arabic ? "الشهر التالي" : "Next month",
  onDisplayMonthChange,
  onSelectDate,
  onToggleView,
  previousLabel = formatters.arabic ? "الشهر السابق" : "Previous month",
  range,
  selectedDate,
  showNextButton = true,
  showPreviousButton = true,
  showTime,
  timeLabel = formatters.arabic ? "الوقت" : "Time",
  timeValue,
  title,
  today,
  view = "days",
}: {
  className?: string
  displayMonth: Date
  eventDates?: Date[]
  formatters: CalendarFormatters
  isDateDisabled?: (date: Date) => boolean
  mode: CalendarMode
  nextLabel?: string
  onDisplayMonthChange: (month: Date) => void
  onSelectDate: (date: Date) => void
  onToggleView?: () => void
  previousLabel?: string
  range?: CalendarRange
  selectedDate?: Date
  showNextButton?: boolean
  showPreviousButton?: boolean
  showTime?: boolean
  timeLabel?: React.ReactNode
  timeValue?: CalendarTimeValue
  title?: React.ReactNode
  today?: Date
  view?: CalendarView
}) {
  const cells = React.useMemo(() => getCalendarCells(displayMonth), [displayMonth])
  const gridRef = React.useRef<HTMLDivElement>(null)
  const titleId = React.useId()
  const pendingFocusDateRef = React.useRef<Date | undefined>(undefined)
  const monthTitle = title ?? formatMonthTitle(displayMonth, formatters.locale)
  const hasMonthToggle = mode === "single"

  React.useLayoutEffect(() => {
    if (!pendingFocusDateRef.current) return

    focusCalendarDate(pendingFocusDateRef.current)
    pendingFocusDateRef.current = undefined
  }, [cells])

  function focusCalendarDate(date: Date) {
    const target = gridRef.current?.querySelector<HTMLButtonElement>(
      `[data-calendar-date="${toCalendarDateId(date)}"]`
    )

    target?.focus()
  }

  function handleKeyboardNavigateDate(nextDate: Date) {
    if (isSameMonth(nextDate, displayMonth)) {
      focusCalendarDate(nextDate)
      return
    }

    pendingFocusDateRef.current = nextDate
    onDisplayMonthChange(startOfMonth(nextDate))
  }

  return (
    <div
      data-slot="calendar-month"
      className={cn(
        "flex shrink-0 flex-col items-start gap-[var(--bh-space-md-8)]",
        className
      )}
    >
      <div
        data-slot="calendar-header"
        // A 4px gap and 6px title inset leave room for the longest month
        // ("September 2026") in a monospace font inside the 240px calendar.
        className="flex w-full items-center gap-[var(--bh-space-xs-4)]"
      >
        <button
          aria-label={previousLabel}
          disabled={!showPreviousButton || view === "month-year"}
          type="button"
          className={monthButton()}
          onClick={() => onDisplayMonthChange(addMonths(displayMonth, -1))}
        >
          <span
            aria-hidden="true"
            data-slot="date-picker-nav-icon"
            className="inline-flex size-[var(--bh-date-nav-icon-slot-size)] items-center justify-center"
          >
            <ChevronLeftIcon data-rtl-flip="true" />
          </span>
        </button>

        {hasMonthToggle ? (
          <button
            aria-expanded={view === "month-year"}
            data-slot="calendar-title"
            id={titleId}
            type="button"
            className={calendarTitleButton({
              active: view === "month-year",
              framed: true,
            })}
            onClick={onToggleView}
          >
            <span className="min-w-0 truncate">{monthTitle}</span>
            <KeyboardArrowDownIcon
              aria-hidden="true"
              className={cn(
                "size-[var(--bh-date-title-chevron-size)] transition-transform duration-[var(--bh-duration-moderate)] ease-[var(--bh-easing-emphasized)]",
                view === "month-year" && "rotate-180"
              )}
            />
          </button>
        ) : (
          <div
            data-slot="calendar-title"
            id={titleId}
            className={calendarTitleButton({ framed: false })}
          >
            <span className="min-w-0 truncate">{monthTitle}</span>
          </div>
        )}

        <button
          aria-label={nextLabel}
          disabled={!showNextButton || view === "month-year"}
          type="button"
          className={monthButton()}
          onClick={() => onDisplayMonthChange(addMonths(displayMonth, 1))}
        >
          <span
            aria-hidden="true"
            data-slot="date-picker-nav-icon"
            className="inline-flex size-[var(--bh-date-nav-icon-slot-size)] items-center justify-center"
          >
            <ChevronRightIcon data-rtl-flip="true" />
          </span>
        </button>
      </div>

      {view === "days" ? (
        <>
          <div
            aria-colcount={7}
            aria-labelledby={titleId}
            aria-rowcount={Math.ceil(cells.length / 7) + 1}
            data-slot="calendar-grid"
            role="grid"
            ref={gridRef}
            className="grid w-full gap-[var(--bh-space-md-8)]"
          >
            <div
              data-slot="calendar-weekdays"
              role="row"
              className="grid w-full grid-cols-7"
            >
              {formatters.weekdays.map((day) => (
                <div
                  aria-label={day.full}
                  className="flex h-[var(--bh-date-day-cell-height)] min-w-0 items-center justify-center rounded-[var(--bh-radius-lg-8)] text-center text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
                  key={day.full}
                  role="columnheader"
                >
                  {day.short}
                </div>
              ))}
            </div>

            <div data-slot="calendar-days" role="rowgroup" className="bh-page-motion grid w-full">
              {chunkCalendarRows(cells).map((row, rowIndex) => (
                <div
                  className="grid w-full grid-cols-7"
                  key={row[0]?.date.toISOString() ?? rowIndex}
                  role="row"
                >
                  {row.map((cell) => (
                    <CalendarDayCell
                      cell={cell}
                      displayMonth={displayMonth}
                      eventDates={eventDates}
                      formatters={formatters}
                      isDateDisabled={isDateDisabled}
                      key={cell.date.toISOString()}
                      mode={mode}
                      onKeyboardNavigateDate={handleKeyboardNavigateDate}
                      onSelectDate={onSelectDate}
                      range={range}
                      selectedDate={selectedDate}
                      today={today}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {showTime ? (
            <CalendarTime
              label={timeLabel}
              locale={formatters.locale}
              value={timeValue}
            />
          ) : null}
        </>
      ) : null}
    </div>
  )
}

function chunkCalendarRows(cells: CalendarCell[]) {
  const rows: CalendarCell[][] = []

  for (let index = 0; index < cells.length; index += 7) {
    rows.push(cells.slice(index, index + 7))
  }

  return rows
}

function CalendarDayCell({
  cell,
  displayMonth,
  eventDates,
  formatters,
  isDateDisabled,
  mode,
  onKeyboardNavigateDate,
  onSelectDate,
  range,
  selectedDate,
  today,
}: {
  cell: CalendarCell
  displayMonth: Date
  eventDates?: Date[]
  formatters: CalendarFormatters
  isDateDisabled?: (date: Date) => boolean
  mode: CalendarMode
  onKeyboardNavigateDate: (date: Date) => void
  onSelectDate: (date: Date) => void
  range?: CalendarRange
  selectedDate?: Date
  today?: Date
}) {
  const { disabled, inRange, isToday, outside, rangeEndpoint, selected, state } = getCalendarDayState({
    date: cell.date,
    displayMonth,
    eventDates,
    isDateDisabled,
    mode,
    range,
    selectedDate,
    today,
  })
  // Once a range spans more than one day, each end keeps its rounding only on
  // the outer side so it joins the fill instead of leaving notches beside it.
  const rangeSpansDays = Boolean(
    rangeEndpoint && range?.from && range.to && !isSameDay(range.from, range.to)
  )
  const joinsFillAfter = rangeSpansDays && Boolean(range?.from && isSameDay(range.from, cell.date))
  const joinsFillBefore = rangeSpansDays && Boolean(range?.to && isSameDay(range.to, cell.date))

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    const direction =
      getComputedStyle(event.currentTarget).direction === "rtl" ? "rtl" : "ltr"
    const nextDate = getCalendarKeyboardTarget(cell.date, event.key, direction)

    if (!nextDate) return

    event.preventDefault()
    onKeyboardNavigateDate(nextDate)
  }

  return (
    <button
      aria-current={isToday && !outside ? "date" : undefined}
      aria-disabled={outside || disabled || undefined}
      aria-label={formatters.date.format(cell.date)}
      aria-selected={selected || undefined}
      data-calendar-date={toCalendarDateId(cell.date)}
      data-disabled={disabled ? "true" : undefined}
      data-outside={outside ? "true" : undefined}
      data-today={isToday && !outside ? "true" : undefined}
      data-range-endpoint={rangeEndpoint ? "true" : undefined}
      data-slot="calendar-cell"
      disabled={outside}
      role="gridcell"
      type="button"
      className={cn(
        dayCellButton({ state }),
        joinsFillAfter && "rounded-s-[var(--bh-control-default)] rounded-e-none",
        joinsFillBefore && "rounded-e-[var(--bh-control-default)] rounded-s-none",
        outside && inRange && "text-[var(--bh-content-disabled)]",
        inRange && cell.weekday === 0 && "rounded-s-[var(--bh-control-default)]",
        inRange && cell.weekday === 6 && "rounded-e-[var(--bh-control-default)]"
      )}
      onClick={() => {
        if (!disabled) onSelectDate(cell.date)
      }}
      onKeyDown={handleKeyDown}
    >
      {formatters.number.format(cell.date.getDate())}
    </button>
  )
}

function CalendarTime({
  label,
  locale,
  value,
}: {
  label: React.ReactNode
  locale: string
  value?: CalendarTimeValue
}) {
  const defaultTimeValue = React.useMemo(() => getCurrentTimeValue(locale), [locale])
  const resolved = {
    ...defaultTimeValue,
    ...value,
  }

  return (
    <div
      data-slot="calendar-time"
      className="flex w-full items-center gap-[var(--bh-space-5xl-24)] ps-[var(--bh-space-md-8)]"
    >
      <span
        data-slot="calendar-time-label"
        dir="auto"
        className="shrink-0 text-[length:var(--bh-text-body-2xs-regular-font-size)] font-[var(--bh-text-body-2xs-regular-font-weight)] leading-[var(--bh-text-body-2xs-regular-line-height)] tracking-[var(--bh-text-body-2xs-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
      >
        {label}
      </span>
      <span
        data-slot="calendar-time-value"
        className="flex min-h-[var(--bh-date-time-input-min-height)] min-w-0 flex-1 items-center gap-[var(--bh-space-xs-4)] rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-interactive-input-default)] px-[var(--bh-space-md-8)] py-[var(--bh-space-sm-6)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-border-input)]"
      >
        <span dir="ltr" className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
          <CalendarTimeSegment active>{resolved.hours}</CalendarTimeSegment>
          <span className="text-[var(--bh-content-subtle)]">:</span>
          <CalendarTimeSegment>{resolved.minutes}</CalendarTimeSegment>
        </span>
        <CalendarTimeSegment>{resolved.period}</CalendarTimeSegment>
        <CalendarTimeSegment subtle>{resolved.zone}</CalendarTimeSegment>
      </span>
    </div>
  )
}

function CalendarTimeSegment({
  active,
  children,
  subtle,
}: {
  active?: boolean
  children: React.ReactNode
  subtle?: boolean
}) {
  return (
    <span
      data-active={active ? "true" : undefined}
      className={cn(
        "inline-flex min-w-0 items-center justify-center rounded-[var(--bh-radius-sm-4)] px-[var(--bh-space-xxs-2)] text-[length:var(--bh-text-body-2xs-medium-font-size)] font-[var(--bh-text-body-2xs-medium-font-weight)] leading-[var(--bh-text-body-2xs-medium-line-height)] tracking-[var(--bh-text-body-2xs-medium-letter-spacing)]",
        active && "bg-[var(--bh-interactive-ghost-hover)]",
        subtle ? "text-[var(--bh-content-subtle)]" : "text-[var(--bh-content-default)]"
      )}
    >
      {children}
    </span>
  )
}

function MonthYearList({
  items,
  onSelect,
}: {
  items: CalendarMonthYearItem[]
  onSelect: (item: CalendarMonthYearItem) => void
}) {
  return (
    <div
      data-slot="calendar-month-year-list"
      className="absolute bottom-[var(--bh-space-md-8)] left-1/2 top-[var(--bh-date-month-year-list-top)] flex w-[var(--bh-date-month-year-list-width)] -translate-x-1/2 flex-col justify-center overflow-hidden rounded-[var(--bh-radius-md-6)] bg-[var(--bh-bg-default)] p-[var(--bh-space-md-8)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-border-subtle)]"
    >
      {items.map((item, index) => (
        <button
          className={cn(
            "grid h-[var(--bh-date-month-year-item-height)] grid-cols-2 items-center rounded-[var(--bh-radius-md-6)] px-[var(--bh-space-md-8)] py-[var(--bh-space-xs-4)] text-center outline-none",
            "text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-default)]",
            "hover:bg-[var(--bh-interactive-ghost-hover)] focus-visible:bg-[var(--bh-interactive-ghost-hover)] disabled:text-[var(--bh-content-disabled)]",
            item.selected && "bg-[var(--bh-interactive-ghost-hover)]"
          )}
          data-selected={item.selected ? "true" : undefined}
          data-slot="calendar-month-year-item"
          disabled={item.disabled || !item.value}
          key={item.id || index}
          onClick={() => onSelect(item)}
          type="button"
        >
          <span className="truncate">{item.month}</span>{" "}
          <span className="truncate">{item.year}</span>
        </button>
      ))}
    </div>
  )
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function addDays(date: Date, amount: number) {
  const next = startOfDay(date)
  next.setDate(next.getDate() + amount)
  return next
}

function createDefaultPresets(today: Date, { arabic, number }: CalendarFormatters): CalendarPreset[] {
  const quarterStartMonth = Math.floor(today.getMonth() / 3) * 3

  return [
    { id: "today", label: arabic ? "اليوم" : "Today", range: { from: today, to: today } },
    {
      id: "last-7-days",
      label: arabic ? `آخر ${number.format(7)} أيام` : "Last 7 days",
      range: { from: addDays(today, -6), to: today },
    },
    {
      id: "last-14-days",
      label: arabic ? `آخر ${number.format(14)} يومًا` : "Last 14 days",
      range: { from: addDays(today, -13), to: today },
    },
    {
      id: "last-30-days",
      label: arabic ? `آخر ${number.format(30)} يومًا` : "Last 30 days",
      range: { from: addDays(today, -29), to: today },
    },
    {
      id: "last-3-months",
      label: arabic ? `آخر ${number.format(3)} أشهر` : "Last 3 months",
      range: { from: addMonths(today, -3), to: today },
    },
    {
      id: "last-12-months",
      label: arabic ? `آخر ${number.format(12)} شهرًا` : "Last 12 months",
      range: { from: addMonths(today, -12), to: today },
    },
    {
      id: "quarter-to-date",
      label: arabic ? "منذ بداية الربع" : "Quarter to date",
      range: {
        from: new Date(today.getFullYear(), quarterStartMonth, 1),
        to: today,
      },
    },
    {
      id: "year-to-date",
      label: arabic ? "منذ بداية السنة" : "Year to date",
      range: { from: new Date(today.getFullYear(), 0, 1), to: today },
    },
  ]
}

function createMonthYearItems(
  displayMonth: Date,
  formatters: CalendarFormatters
): CalendarMonthYearItem[] {
  return Array.from({ length: 7 }, (_, index) => {
    const value = addMonths(displayMonth, index - 3)

    return {
      id: `${value.getFullYear()}-${value.getMonth()}`,
      month: formatters.month.format(value),
      selected: index === 3,
      value,
      year: formatters.number.format(value.getFullYear()),
    }
  })
}

function getCurrentTimeValue(locale: string): Required<CalendarTimeValue> {
  const parts = new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    hour12: true,
    minute: "2-digit",
    timeZoneName: "short",
  }).formatToParts(new Date())
  const getPart = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? ""

  return {
    hours: getPart("hour"),
    minutes: getPart("minute"),
    period: getPart("dayPeriod"),
    zone: getPart("timeZoneName") || "UTC",
  }
}

function hasRenderableContent(content: React.ReactNode) {
  return (
    content !== undefined &&
    content !== null &&
    content !== false &&
    content !== ""
  )
}

export {
  Calendar,
  DatePicker,
  DatePickerTrigger,
  DateRangePicker,
  RangeCalendar,
  calendarSurface,
  pickerTrigger,
}
export type {
  CalendarMonthYearItem,
  CalendarPreset,
  CalendarProps,
  CalendarRange,
  CalendarTimeValue,
  CalendarView,
  DatePickerAppearance,
  DatePickerDirection,
  DatePickerProps,
  DatePickerTriggerProps,
  DateRangePickerProps,
  ControlDensity,
  RangeCalendarProps,
  RangeCalendarType,
}
