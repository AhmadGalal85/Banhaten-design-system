import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { expect, it, vi } from "vitest"

import {
  Calendar,
  DatePicker,
  DateRangePicker,
  RangeCalendar,
  type CalendarRange,
} from "@/components/ui/date-picker"

function cell(name: string) {
  return screen.getByRole("gridcell", { name }) as HTMLButtonElement
}

function dayRange(range: CalendarRange) {
  return {
    from: range.from?.getDate(),
    to: range.to?.getDate(),
  }
}

it("renders a valid row-based ARIA grid hierarchy", () => {
  const { container } = render(
    <Calendar displayMonth={new Date(2050, 6, 1)} value={new Date(2050, 6, 18)} />
  )

  const grid = screen.getByRole("grid", { name: "July 2050" })
  expect(grid).toHaveAttribute("aria-colcount", "7")
  expect(grid).toHaveAttribute("aria-rowcount", "7")
  expect(screen.getAllByRole("columnheader")).toHaveLength(7)

  for (const gridCell of screen.getAllByRole("gridcell")) {
    expect(gridCell.closest('[role="row"]')).toBeTruthy()
    expect(gridCell.closest('[role="grid"]')).toBe(grid)
  }

  expect(container.querySelector('[role="rowgroup"]')).toContainElement(
    cell("July 18").closest('[role="row"]')
  )
})

it("orders range selections when the end date is chosen before the start date", () => {
  const selections: CalendarRange[] = []

  render(
    <RangeCalendar
      defaultValue={{}}
      displayMonth={new Date(2050, 6, 1)}
      onSelect={(range) => selections.push(range)}
      type="single"
    />
  )

  fireEvent.click(cell("July 20"))
  expect(dayRange(selections.at(-1) ?? {})).toEqual({ from: 20, to: undefined })

  fireEvent.click(cell("July 10"))
  expect(dayRange(selections.at(-1) ?? {})).toEqual({ from: 10, to: 20 })
  expect(cell("July 10")).toHaveAttribute("aria-selected", "true")
  expect(cell("July 20")).toHaveAttribute("aria-selected", "true")
})

it("keeps DatePicker selection controlled while still reporting selected dates", () => {
  const onSelect = vi.fn()

  render(
    <DatePicker
      defaultOpen
      onSelect={onSelect}
      value={new Date(2050, 6, 18)}
    />
  )

  fireEvent.click(cell("July 20"))

  expect(onSelect).toHaveBeenCalledWith(new Date(2050, 6, 20))
  expect(screen.getByRole("button", { name: "July 18" })).toBeInTheDocument()
  expect(cell("July 18")).toHaveAttribute("aria-selected", "true")
  expect(cell("July 20")).not.toHaveAttribute("aria-selected")

  fireEvent.click(screen.getByRole("button", { name: "Next month" }))
  expect(screen.getByText("August 2050")).toBeInTheDocument()
  expect(screen.getByRole("button", { name: "July 18" })).toBeInTheDocument()
})

it("moves focus through the calendar grid with keyboard navigation", async () => {
  render(<Calendar value={new Date(2050, 6, 18)} />)

  cell("July 18").focus()
  fireEvent.keyDown(cell("July 18"), { key: "ArrowRight" })
  expect(cell("July 19")).toHaveFocus()

  fireEvent.keyDown(cell("July 19"), { key: "PageDown" })

  await waitFor(() => {
    expect(screen.getByText("August 2050")).toBeInTheDocument()
    expect(cell("August 19")).toHaveFocus()
  })
})

it("follows reading direction for left and right arrows in a right-to-left calendar", () => {
  render(<Calendar dir="rtl" value={new Date(2050, 6, 18)} />)

  // In RTL the next day sits to the left, so ArrowLeft moves forward.
  cell("July 18").focus()
  fireEvent.keyDown(cell("July 18"), { key: "ArrowLeft" })
  expect(cell("July 19")).toHaveFocus()

  fireEvent.keyDown(cell("July 19"), { key: "ArrowRight" })
  expect(cell("July 18")).toHaveFocus()

  // Up and down still move by a week.
  fireEvent.keyDown(cell("July 18"), { key: "ArrowDown" })
  expect(cell("July 25")).toHaveFocus()
})

it("supports uncontrolled and controlled popover open state", () => {
  const uncontrolledOpenChanges: boolean[] = []
  const controlledOpenChanges: boolean[] = []

  const { rerender } = render(
    <DatePicker
      onOpenChange={(open) => uncontrolledOpenChanges.push(open)}
      placeholder="Pick day"
    />
  )

  expect(screen.queryByRole("grid")).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole("button", { name: "Pick day" }))
  expect(screen.getByRole("grid")).toBeInTheDocument()
  expect(uncontrolledOpenChanges).toEqual([true])

  fireEvent.click(screen.getByRole("button", { name: "Pick day" }))
  expect(screen.queryByRole("grid")).not.toBeInTheDocument()
  expect(uncontrolledOpenChanges).toEqual([true, false])

  rerender(
    <DatePicker
      onOpenChange={(open) => controlledOpenChanges.push(open)}
      open={false}
      placeholder="Controlled day"
    />
  )

  fireEvent.click(screen.getByRole("button", { name: "Controlled day" }))
  expect(controlledOpenChanges).toEqual([true])
  expect(screen.queryByRole("grid")).not.toBeInTheDocument()
})

it("forwards accessible trigger attributes while density owns geometry", () => {
  render(
    <DatePicker
      density="compact"
      placeholder="Pick day"
      triggerProps={{ "aria-label": "Start date", id: "start-date" }}
    />
  )

  const trigger = screen.getByRole("button", { name: "Start date" })
  expect(trigger).toHaveAttribute("id", "start-date")
  expect(trigger).toHaveAttribute("data-density", "compact")
})

it("normalizes controlled RTL date ranges without losing inherited direction", () => {
  const { container } = render(
    <DateRangePicker
      defaultOpen
      dir="rtl"
      type="double"
      value={{
        from: new Date(2050, 7, 23),
        to: new Date(2050, 6, 15),
      }}
    />
  )

  expect(screen.getByRole("button", { name: "Jul 15 - Aug 23" })).toBeInTheDocument()
  expect(container.querySelector('[data-slot="date-range-picker"]')).toHaveAttribute(
    "dir",
    "rtl"
  )
  expect(document.querySelector('[data-slot="range-calendar"]')).toHaveAttribute(
    "dir",
    "rtl"
  )
  expect(cell("July 15")).toHaveAttribute("aria-selected", "true")
  expect(cell("August 23")).toHaveAttribute("aria-selected", "true")
})

it("keeps Arabic calendar names, days and the month list on the same Gregorian dates", () => {
  render(
    <DatePicker
      defaultOpen
      dir="rtl"
      locale="ar-SA-u-nu-arab"
      value={new Date(2026, 11, 17)}
      calendarProps={{ showTime: true }}
    />
  )

  expect(screen.getByRole("button", { name: "١٧ ديسمبر" })).toBeInTheDocument()
  expect(screen.getByRole("dialog", { name: "اختر التاريخ" })).toBeInTheDocument()
  const grid = screen.getByRole("grid", { name: "ديسمبر ٢٠٢٦" })
  expect(grid.closest("[lang]")).toHaveAttribute("lang", "ar-SA-u-nu-arab")
  expect(screen.getByRole("columnheader", { name: "الخميس" })).toHaveTextContent("خ")
  const selected = cell("١٧ ديسمبر ٢٠٢٦")
  expect(selected).toHaveTextContent("١٧")
  expect(selected).toHaveAttribute("aria-selected", "true")
  expect(selected).toHaveAttribute("data-calendar-date", "2026-12-17")
  expect(screen.getByText("الوقت")).toBeInTheDocument()
  expect(screen.getByRole("button", { name: "الشهر السابق" })).toBeEnabled()

  fireEvent.click(screen.getByRole("button", { name: "الشهر التالي" }))
  fireEvent.click(screen.getByRole("button", { name: "يناير ٢٠٢٧" }))
  fireEvent.click(screen.getByRole("button", { name: "فبراير ٢٠٢٧" }))
  expect(screen.getByRole("grid", { name: "فبراير ٢٠٢٧" })).toBeInTheDocument()
})

it("keeps Arabic localization independent of direction and respects label overrides", () => {
  const date = new Date(2026, 11, 17)
  const { rerender } = render(<DatePicker locale="ar" />)
  expect(screen.getByRole("button", { name: "اختر التاريخ" })).toBeInTheDocument()

  rerender(<DatePicker locale="ar-SA-u-nu-latn" appearance="field" value={date} dir="ltr" />)
  const trigger = screen.getByRole("button", { name: "17 ديسمبر 2026" })
  expect(trigger.closest("[dir]")).toHaveAttribute("dir", "ltr")

  rerender(
    <DatePicker
      locale="ar"
      open
      value={date}
      formatValue={() => "تاريخ الحجز"}
      calendarProps={{ nextLabel: "التالي" }}
    />
  )
  expect(screen.getByRole("button", { name: "تاريخ الحجز" })).toBeInTheDocument()
  expect(screen.getByRole("button", { name: "التالي" })).toBeEnabled()
})

it("localizes range endpoints and presets using the chosen numbering system", () => {
  const onSelect = vi.fn()
  render(
    <DateRangePicker
      defaultOpen
      locale="ar-SA-u-nu-latn"
      type="double-with-presets"
      value={{ from: new Date(2026, 11, 17), to: new Date(2027, 0, 14) }}
      onSelect={onSelect}
    />
  )

  expect(screen.getByRole("button", { name: "17 ديسمبر - 14 يناير" })).toBeInTheDocument()
  expect(cell("14 يناير 2027")).toHaveAttribute("aria-selected", "true")
  fireEvent.click(screen.getByRole("button", { name: "آخر 7 أيام" }))
  expect(onSelect).toHaveBeenCalledWith({ from: expect.any(Date), to: expect.any(Date) })
})

it("inherits RTL from an ancestor when no direction prop is supplied", () => {
  render(
    <div dir="rtl">
      <DatePicker defaultOpen placeholder="Inherited direction" />
    </div>
  )

  const picker = screen.getByRole("button", { name: "Inherited direction" })
    .closest('[data-slot="date-picker"]')
  const calendar = document.querySelector('[data-slot="calendar"]')

  expect(picker).not.toHaveAttribute("dir")
  expect(picker?.closest("[dir]")).toHaveAttribute("dir", "rtl")
  expect(calendar).not.toHaveAttribute("dir")
  expect(calendar?.closest("[dir]")).toHaveAttribute("dir", "rtl")
})

it("opens on the current month without inventing a selected date or time row", () => {
  const now = new Date()
  const currentMonth = new Intl.DateTimeFormat(undefined, {
    month: "long",
    year: "numeric",
  }).format(now)
  const { container } = render(<Calendar />)

  expect(screen.getByText(currentMonth)).toBeInTheDocument()
  expect(container.querySelector('[aria-selected="true"]')).toBeNull()
  expect(container.querySelector('[data-slot="calendar-time"]')).toBeNull()
})

it("default range presets select real ranges relative to today", () => {
  const onSelect = vi.fn()
  const today = new Date()
  const expectedTo = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const expectedFrom = new Date(expectedTo)
  expectedFrom.setDate(expectedFrom.getDate() - 6)

  render(<RangeCalendar onSelect={onSelect} type="double-with-presets" />)
  fireEvent.click(screen.getByRole("button", { name: "Last 7 days" }))

  expect(onSelect).toHaveBeenCalledWith({
    from: expectedFrom,
    to: expectedTo,
  })
})

it("marks today and keeps disabled dates focusable but unselectable", () => {
  const onSelect = vi.fn()
  render(
    <Calendar
      displayMonth={new Date(2050, 6, 1)}
      isDateDisabled={(date) => date.getDate() === 20}
      onSelect={onSelect}
      today={new Date(2050, 6, 12)}
    />
  )

  expect(cell("July 12")).toHaveAttribute("data-today", "true")
  expect(cell("July 12")).toHaveAttribute("aria-current", "date")
  expect(cell("July 13")).not.toHaveAttribute("data-today")

  const disabledDay = cell("July 20")
  expect(disabledDay).toHaveAttribute("aria-disabled", "true")
  expect(disabledDay).toHaveAttribute("data-disabled", "true")
  expect(disabledDay).not.toBeDisabled()
  fireEvent.click(disabledDay)
  expect(onSelect).not.toHaveBeenCalled()

  fireEvent.click(cell("July 21"))
  expect(onSelect).toHaveBeenCalledTimes(1)
})

it("hides the today marker when showToday is false", () => {
  render(
    <Calendar
      displayMonth={new Date(2050, 6, 1)}
      showToday={false}
      today={new Date(2050, 6, 12)}
    />
  )

  expect(cell("July 12")).not.toHaveAttribute("data-today")
})

it("shows a select-style trigger with the full date, or a format of your own", () => {
  const { rerender } = render(<DatePicker appearance="select" value={new Date(2026, 10, 15)} />)

  const trigger = screen.getByRole("button", { name: "15 Nov 2026" })
  expect(trigger).toHaveAttribute("data-appearance", "select")
  expect(trigger.querySelector('[data-slot="date-picker-trigger-icon"]')).toBeNull()
  expect(trigger.querySelector('[data-slot="date-picker-trigger-chevron"] svg')).toBeTruthy()

  rerender(<DatePicker formatValue={(date) => `Day ${date.getDate()}`} value={new Date(2026, 10, 15)} />)
  const custom = screen.getByRole("button", { name: "Day 15" })
  expect(custom).toHaveAttribute("data-appearance", "calendar")
  expect(custom.querySelector('[data-slot="date-picker-trigger-icon"] svg')).toBeTruthy()
})

it("shows a field-style trigger with the long date and no icon", () => {
  render(<DatePicker appearance="field" density="default" value={new Date(2026, 11, 1)} />)

  const trigger = screen.getByRole("button", { name: "1 December 2026" })
  expect(trigger).toHaveAttribute("data-appearance", "field")
  expect(trigger.querySelector('[data-slot="date-picker-trigger-icon"]')).toBeNull()
  expect(trigger.querySelector('[data-slot="date-picker-trigger-chevron"]')).toBeNull()
  expect(trigger.className).toContain("ps-[calc(var(--bh-input-content-padding-x)+var(--bh-input-value-inset))]")
})
