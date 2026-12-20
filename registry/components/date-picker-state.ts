export type DatePickerDirection = "ltr" | "rtl" | "auto"
export type CalendarView = "days" | "month-year"
export type CalendarMode = "single" | "range"
export type RangeCalendarType = "single" | "double" | "double-with-presets"

export type CalendarRange = {
  from?: Date
  to?: Date
}

export type CalendarCell = {
  date: Date
  weekday: number
}

export type CalendarDayStateName =
  | "default"
  | "disabled"
  | "event"
  | "outside"
  | "range"
  | "selected"
  | "today"

export type CalendarDayState = {
  disabled: boolean
  hasEvent: boolean
  inRange: boolean
  isToday: boolean
  outside: boolean
  rangeEndpoint: boolean
  selected: boolean
  state: CalendarDayStateName
}

export function getCalendarCells(month: Date): CalendarCell[] {
  const first = startOfMonth(month)
  const start = addDays(first, -first.getDay())
  const last = new Date(first.getFullYear(), first.getMonth() + 1, 0)
  const end = addDays(last, 6 - last.getDay())
  const dayCount = differenceInCalendarDays(end, start) + 1

  return Array.from({ length: dayCount }, (_, index) => {
    const date = addDays(start, index)
    return {
      date,
      weekday: date.getDay(),
    }
  })
}

export function getCalendarDayState({
  date,
  displayMonth,
  eventDates,
  isDateDisabled,
  mode,
  range,
  selectedDate,
  today,
}: {
  date: Date
  displayMonth: Date
  eventDates?: Date[]
  isDateDisabled?: (date: Date) => boolean
  mode: CalendarMode
  range?: CalendarRange
  selectedDate?: Date
  /** The day to mark as today; leave undefined for no marker. */
  today?: Date
}): CalendarDayState {
  const outside = !isSameMonth(date, displayMonth)
  const disabled = !outside && Boolean(isDateDisabled?.(date))
  const hasEvent = eventDates?.some((eventDate) => isSameDay(eventDate, date)) ?? false
  const isToday = Boolean(today && isSameDay(today, date))
  const selected =
    mode === "single"
      ? Boolean(selectedDate && isSameDay(selectedDate, date))
      : Boolean(
          range?.from &&
            (isSameDay(range.from, date) ||
              (range.to && isSameDay(range.to, date)))
        )
  const inRange =
    mode === "range" &&
    Boolean(
      range?.from &&
        range?.to &&
        isAfterOrSameDay(date, range.from) &&
        isBeforeOrSameDay(date, range.to)
    )
  const rangeEndpoint =
    mode === "range" &&
    Boolean(
      range?.from &&
        (isSameDay(range.from, date) ||
          (range.to && isSameDay(range.to, date)))
    )
  // A day from the next or previous month only echoes the range: it keeps the
  // fill but never the solid endpoint, so the range reads once, in its own month.
  const showsAsSelected = selected && !(mode === "range" && outside && inRange)
  const state: CalendarDayStateName = showsAsSelected
    ? "selected"
    : inRange
      ? "range"
      : outside
        ? "outside"
        : disabled
          ? "disabled"
          : hasEvent
            ? "event"
            : isToday
              ? "today"
              : "default"

  return {
    disabled,
    hasEvent,
    inRange,
    isToday,
    outside,
    rangeEndpoint,
    selected,
    state,
  }
}

/**
 * The date a calendar key moves focus to. Left and right follow what the
 * reader sees: in a right-to-left grid the next day sits to the left, so
 * ArrowLeft moves forward.
 */
export function getCalendarKeyboardTarget(
  date: Date,
  key: string,
  direction: "ltr" | "rtl" = "ltr"
) {
  const forward = direction === "rtl" ? -1 : 1

  switch (key) {
    case "ArrowLeft":
      return addDays(date, -forward)
    case "ArrowRight":
      return addDays(date, forward)
    case "ArrowUp":
      return addDays(date, -7)
    case "ArrowDown":
      return addDays(date, 7)
    case "Home":
      return addDays(date, -date.getDay())
    case "End":
      return addDays(date, 6 - date.getDay())
    case "PageUp":
      return addCalendarMonthsPreservingDay(date, -1)
    case "PageDown":
      return addCalendarMonthsPreservingDay(date, 1)
    default:
      return undefined
  }
}

export function getNextRange(currentRange: CalendarRange, date: Date): CalendarRange {
  const nextDate = startOfDay(date)
  const from = currentRange.from ? startOfDay(currentRange.from) : undefined
  const to = currentRange.to ? startOfDay(currentRange.to) : undefined

  if (!from || to) {
    return { from: nextDate, to: undefined }
  }

  if (isBeforeDay(nextDate, from)) {
    return { from: nextDate, to: from }
  }

  return { from, to: nextDate }
}

export function normalizeRange(range: CalendarRange): CalendarRange {
  if (!range.from || !range.to) return range

  return isBeforeDay(range.to, range.from)
    ? { from: range.to, to: range.from }
    : range
}

export function formatCalendarRange(range: CalendarRange, locale?: string) {
  if (!range.from && !range.to) return undefined
  const from = formatCalendarDate(range.from, { locale })
  const to = formatCalendarDate(range.to, { locale })
  return `${from} - ${to}`.trim()
}

export function formatCalendarDate(
  date: Date | undefined,
  options?: { locale?: string; month?: "short" | "long" }
) {
  if (!date) return ""
  // The grid and selection model use Gregorian dates even in locales such as
  // ar-SA whose default calendar can be Umm al-Qura.
  return new Intl.DateTimeFormat(options?.locale ?? "en", {
    calendar: "gregory",
    day: "numeric",
    month: options?.month ?? "short",
  }).format(date)
}

/** A full date as day, month and year: short for select-style triggers ("15 Nov 2026"), long for field-style ones ("1 December 2026"). */
export function formatCalendarFullDate(
  date: Date | undefined,
  locale = "en-GB",
  options?: { month?: "short" | "long" }
) {
  if (!date) return ""
  return new Intl.DateTimeFormat(locale, {
    calendar: "gregory",
    day: "numeric",
    month: options?.month ?? "short",
    year: "numeric",
  }).format(date)
}

export function formatMonthTitle(date: Date, locale = "en") {
  return new Intl.DateTimeFormat(locale, {
    calendar: "gregory",
    month: "long",
    year: "numeric",
  }).format(date)
}

export function toCalendarDateId(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")

  return `${year}-${month}-${day}`
}

export function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

export function addDays(date: Date, amount: number) {
  const next = new Date(date)
  next.setDate(next.getDate() + amount)
  return startOfDay(next)
}

export function addMonths(date: Date, amount: number) {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1)
}

export function isSameMonth(left: Date, right: Date) {
  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth()
  )
}

export function isSameDay(left: Date, right: Date) {
  return startOfDay(left).getTime() === startOfDay(right).getTime()
}

export function isBeforeDay(left: Date, right: Date) {
  return startOfDay(left).getTime() < startOfDay(right).getTime()
}

export function isAfterOrSameDay(left: Date, right: Date) {
  return startOfDay(left).getTime() >= startOfDay(right).getTime()
}

export function isBeforeOrSameDay(left: Date, right: Date) {
  return startOfDay(left).getTime() <= startOfDay(right).getTime()
}

function addCalendarMonthsPreservingDay(date: Date, amount: number) {
  const targetMonth = new Date(date.getFullYear(), date.getMonth() + amount, 1)
  const lastDay = new Date(
    targetMonth.getFullYear(),
    targetMonth.getMonth() + 1,
    0
  ).getDate()

  return startOfDay(
    new Date(
      targetMonth.getFullYear(),
      targetMonth.getMonth(),
      Math.min(date.getDate(), lastDay)
    )
  )
}

function differenceInCalendarDays(left: Date, right: Date) {
  const dayLength = 24 * 60 * 60 * 1000
  return Math.round(
    (startOfDay(left).getTime() - startOfDay(right).getTime()) / dayLength
  )
}
