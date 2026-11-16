import { fireEvent, render, screen, within } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"

import LandingPage from "../landing/LandingPage"

vi.mock("@/components/ui/data-chart", () => ({
  DataChart: ({ label }: { label: string }) => <div role="img" aria-label={label} />,
}))

afterEach(() => { vi.restoreAllMocks() })

const WIDGET_COUNT = 15

it("switches every widget's language without moving the toolbar or resetting widget state", () => {
  window.history.replaceState({}, "", "/#landing")
  vi.spyOn(window, "scrollTo").mockImplementation(() => {})
  render(<LandingPage />)

  const toolbar = screen.getByRole("banner")
  const gallery = screen.getByRole("main")
  const cards = within(gallery).getAllByRole("article")
  expect(cards).toHaveLength(WIDGET_COUNT)
  // Every widget is named by its title.
  cards.forEach((card) => expect(card).toHaveAccessibleName())

  const task = within(gallery).getByRole("checkbox", { name: "Meet your buddy" })
  expect(task).not.toBeChecked()
  fireEvent.click(task)
  expect(task).toBeChecked()

  fireEvent.click(within(toolbar).getByText("العربية"))
  expect(toolbar).toHaveAttribute("dir", "ltr")
  expect(document.documentElement).toHaveAttribute("dir", "ltr")
  expect(gallery).toHaveAttribute("lang", "ar")
  expect(within(gallery).getByRole("article", { name: "الأسبوع الأول" })).toBeInTheDocument()
  expect(within(gallery).getByRole("checkbox", { name: "لقاء زميلك المرشد" })).toBeChecked()
  const arabicCards = within(gallery).getAllByRole("article")
  expect(arabicCards).toHaveLength(WIDGET_COUNT)
  arabicCards.forEach((card, index) => {
    expect(card).toBe(cards[index])
    expect(card).toHaveAttribute("dir", "rtl")
  })

  fireEvent.click(within(toolbar).getByText("English"))
  expect(toolbar).toHaveAttribute("dir", "ltr")
  expect(gallery).toHaveAttribute("lang", "en")
  expect(within(gallery).getByRole("checkbox", { name: "Meet your buddy" })).toBeChecked()
  within(gallery).getAllByRole("article").forEach((card, index) => {
    expect(card).toBe(cards[index])
    expect(card).toHaveAttribute("dir", "ltr")
  })
})
