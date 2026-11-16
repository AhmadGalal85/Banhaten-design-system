import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { FocusWidget, SavingsWidget } from "../app/templates/widgets/personal"
import { LearningWidget } from "../app/templates/widgets/growth"

afterEach(() => vi.useRealTimers())

it("runs the focus timer from elapsed time, pauses, and resets when changing mode", () => {
  vi.useFakeTimers()
  render(<FocusWidget />)
  fireEvent.click(screen.getByRole("button", { name: "Start session" }))
  act(() => vi.advanceTimersByTime(2000))
  expect(screen.getByRole("timer")).toHaveTextContent("24:58")
  fireEvent.click(screen.getByRole("button", { name: "Pause session" }))
  act(() => vi.advanceTimersByTime(3000))
  expect(screen.getByRole("timer")).toHaveTextContent("24:58")
  fireEvent.click(screen.getByRole("button", { name: "Short break" }))
  expect(screen.getByRole("timer")).toHaveTextContent("05:00")
  fireEvent.click(screen.getByRole("button", { name: "Start session" }))
  act(() => {
    vi.setSystemTime(Date.now() + 300000)
    vi.advanceTimersByTime(250)
  })
  expect(screen.getByRole("timer")).toHaveTextContent("00:00")
  expect(screen.getByRole("button", { name: "New session" })).toBeVisible()
})

it("caps savings contributions at the goal", () => {
  render(<SavingsWidget />)
  const add = screen.getByRole("button", { name: "Add EGP 1,000 to demo goal" })
  for (let i = 0; i < 14; i++) fireEvent.click(add)
  expect(screen.getByRole("progressbar", { name: "Studio savings" })).toHaveAttribute("aria-valuenow", "50000")
  expect(screen.getByRole("button", { name: "Goal reached" })).toBeDisabled()
})

it("completes and restarts the learning checklist", () => {
  render(<LearningWidget />)
  for (let i = 0; i < 3; i++) fireEvent.click(screen.getByRole("button", { name: "Complete next demo lesson" }))
  expect(screen.getByRole("progressbar", { name: "Course completion" })).toHaveAttribute("aria-valuenow", "4")
  fireEvent.click(screen.getByRole("button", { name: "Course complete · Start again" }))
  expect(screen.getByRole("progressbar", { name: "Course completion" })).toHaveAttribute("aria-valuenow", "0")
})
