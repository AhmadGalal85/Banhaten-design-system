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

it("orders range selections when the end date is chosen before the start date", () => {
  const selections: CalendarRange[] = []

  render(
    <RangeCalendar
      defaultValue={{}}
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
  expect(container.querySelector('[data-slot="range-calendar"]')).toHaveAttribute(
    "dir",
    "rtl"
  )
  expect(cell("July 15")).toHaveAttribute("aria-selected", "true")
  expect(cell("August 23")).toHaveAttribute("aria-selected", "true")
})
