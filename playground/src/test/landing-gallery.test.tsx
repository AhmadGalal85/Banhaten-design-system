import { fireEvent, render, screen, within } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"

import LandingPage from "../landing/LandingPage"

vi.mock("@/components/ui/data-chart", () => ({
  DataChart: ({ label }: { label: string }) => <div role="img" aria-label={label} />,
}))

afterEach(() => { vi.restoreAllMocks() })

it("switches every example's language without moving the toolbar or resetting example state", () => {
  window.history.replaceState({}, "", "/#landing")
  vi.spyOn(window, "scrollTo").mockImplementation(() => {})
  render(<LandingPage />)

  const toolbar = screen.getByRole("banner")
  const gallery = screen.getByRole("main")
  const cards = within(gallery).getAllByRole("article")
  expect(cards).toHaveLength(16)

  const task = within(gallery).getByRole("checkbox", { name: "Design the components" })
  expect(task).not.toBeChecked()
  fireEvent.click(task)
  expect(task).toBeChecked()

  fireEvent.click(within(toolbar).getByRole("button", { name: "العربية" }))
  expect(toolbar).toHaveAttribute("dir", "ltr")
  expect(document.documentElement).toHaveAttribute("dir", "ltr")
  expect(gallery).toHaveAttribute("lang", "ar")
  expect(within(gallery).getByRole("heading", { name: "مساحة عمل الاستوديو" })).toBeInTheDocument()
  expect(within(gallery).getByRole("checkbox", { name: "تصميم المكونات" })).toBeChecked()
  const arabicCards = within(gallery).getAllByRole("article")
  expect(arabicCards).toHaveLength(16)
  arabicCards.forEach((card, index) => {
    expect(card).toBe(cards[index])
    expect(card).toHaveAttribute("dir", "rtl")
  })

  fireEvent.click(within(toolbar).getByRole("button", { name: "English" }))
  expect(toolbar).toHaveAttribute("dir", "ltr")
  expect(document.documentElement).toHaveAttribute("dir", "ltr")
  expect(gallery).toHaveAttribute("lang", "en")
  expect(within(gallery).getByRole("checkbox", { name: "Design the components" })).toBeChecked()
  const englishCards = within(gallery).getAllByRole("article")
  expect(englishCards).toHaveLength(16)
  englishCards.forEach((card, index) => {
    expect(card).toBe(cards[index])
    expect(card).toHaveAttribute("dir", "ltr")
  })
})
