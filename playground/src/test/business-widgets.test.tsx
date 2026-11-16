import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it } from "vitest"
import { ActionCenterWidget, MessagesWidget } from "../app/templates/widgets/business-work"
import { BusinessSummaryWidget } from "../app/templates/widgets/business-insights"
import { businessPeriods, getBusinessSeries, getBusinessSnapshot } from "../app/templates/widgets/business-data"

it("moves a saved reminder into completed actions", () => {
  render(<ActionCenterWidget />)
  fireEvent.click(screen.getByRole("button", { name: "Remind" }))
  fireEvent.click(screen.getByRole("button", { name: "Save reminder draft" }))
  expect(screen.getByRole("status")).toHaveTextContent("Reminder draft saved")
  fireEvent.click(screen.getByRole("button", { name: "Completed 2" }))
  expect(screen.getByText("EGP 2,400 invoice overdue")).toBeVisible()
  expect(screen.queryByRole("button", { name: "Remind" })).not.toBeInTheDocument()
})

it("opens messages and preserves their read status", () => {
  render(<MessagesWidget />)
  fireEvent.click(screen.getByRole("button", { name: "Read message from Menna Hassan" }))
  expect(screen.getByLabelText("1 unread messages")).toBeVisible()
  expect(screen.getByText(/That works for me — can you send the estimate for the Nile Shipping tracker/)).toBeVisible()
  fireEvent.click(screen.getByRole("button", { name: "Mark as unread" }))
  expect(screen.getByLabelText("2 unread messages")).toBeVisible()
  fireEvent.click(screen.getByRole("button", { name: "View all" }))
  expect(screen.getAllByRole("button", { name: /^Read message from/ })).toHaveLength(6)
})

it("answers revenue questions using the displayed snapshot", () => {
  render(<BusinessSummaryWidget />)
  fireEvent.change(screen.getByRole("textbox", { name: "Ask about this business summary" }), { target: { value: "How much did revenue grow?" } })
  fireEvent.click(screen.getByRole("button", { name: "Ask summary" }))
  expect(screen.getByRole("status")).toHaveTextContent("EGP 250,000 to EGP 280,000")
  expect(screen.getByRole("status")).toHaveTextContent("EGP 30,000 (12%)")
})

it.each(businessPeriods)("reconciles chart totals and summary metrics for %s", (period) => {
  const snapshot = getBusinessSnapshot(period)
  const series = getBusinessSeries(period)
  expect(series.reduce((sum, point) => sum + point.current, 0)).toBe(snapshot.revenue)
  expect(series.reduce((sum, point) => sum + point.previous, 0)).toBe(snapshot.previous)
  expect(snapshot.average * snapshot.jobs).toBeCloseTo(snapshot.revenue)
  expect(snapshot.fewerJobs).toBe(snapshot.previousJobs - snapshot.jobs)
})
