import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it } from "vitest"
import { TodaysJobsWidget } from "../app/templates/widgets/todays-jobs"

it("filters jobs and shows an honest empty completed state", () => {
  render(<TodaysJobsWidget />)
  expect(screen.getAllByRole("button", { name: /^View .*JOB-/ })).toHaveLength(3)
  fireEvent.click(screen.getByRole("button", { name: "Completed 0" }))
  expect(screen.getByText("No completed jobs yet")).toBeVisible()
  fireEvent.click(screen.getByRole("button", { name: "View all" }))
  expect(screen.getAllByRole("button", { name: /^View .*JOB-/ })).toHaveLength(4)
})

it("moves a scheduled job through in-progress and completed with accurate counts", () => {
  render(<TodaysJobsWidget />)
  fireEvent.click(screen.getByRole("button", { name: "Scheduled 1" }))
  fireEvent.click(screen.getByRole("button", { name: "View Farid Nada Pharmacy chat, JOB-2454, Scheduled" }))
  fireEvent.click(screen.getByRole("button", { name: "Start job" }))
  expect(screen.getByRole("button", { name: "Scheduled 0" })).toBeVisible()
  fireEvent.click(screen.getByRole("button", { name: "In progress 4" }))
  fireEvent.click(screen.getByRole("button", { name: "View Farid Nada Pharmacy chat, JOB-2454, In progress" }))
  fireEvent.click(screen.getByRole("button", { name: "Mark complete" }))
  expect(screen.getByRole("status")).toHaveTextContent("JOB-2454 marked complete.")
  fireEvent.click(screen.getByRole("button", { name: "Completed 1" }))
  expect(screen.getByRole("button", { name: "View Farid Nada Pharmacy chat, JOB-2454, Completed" })).toBeVisible()
})
