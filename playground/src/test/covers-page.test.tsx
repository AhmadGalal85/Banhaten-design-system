import { fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { covers, getCover, productCovers } from "../covers/catalog"
import CoversPage, { coverViewHref } from "../covers/CoversPage"
import { coverFacts } from "../covers/parts"

vi.mock("@/components/ui/data-chart", () => ({
  DataChart: ({ label }: { label: string }) => <div role="img" aria-label={label} />,
}))

beforeEach(() => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {})
})
afterEach(() => {
  vi.restoreAllMocks()
})

it("leads with the Product family, each with a full-size link", () => {
  expect(new Set(covers.map((cover) => cover.id)).size).toBe(covers.length)
  expect(getCover("mirror")?.letter).toBe("B")
  expect(getCover("phones")?.letter).toBe("D6")
  expect(getCover("missing")).toBeUndefined()

  render(<CoversPage />)
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Covers")
  for (const cover of productCovers) {
    expect(screen.getByRole("heading", { name: `${cover.letter} · ${cover.name}` })).toBeInTheDocument()
  }
  const links = screen.getAllByRole("link", { name: /Open 1920 × 1080/ })
  expect(links.map((link) => link.getAttribute("href"))).toEqual(productCovers.map((cover) => coverViewHref(cover.id, "blue")))
})

it("keeps the earlier directions behind a closed Earlier options section", () => {
  render(<CoversPage />)
  expect(screen.queryByRole("heading", { name: "A · Wall" })).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole("button", { name: /Earlier options/ }))
  expect(screen.getByRole("heading", { name: "A · Wall" })).toBeInTheDocument()
})

it("opens the covers in the brand picked on the page", () => {
  render(<CoversPage />)
  fireEvent.click(screen.getByText("Green").closest("button")!)
  expect(screen.getAllByRole("link", { name: /Open 1920 × 1080/ })[0]).toHaveAttribute("href", "#cover-view/product/green")
})

it("quotes counts read from the system", () => {
  expect(coverFacts.components).toBeGreaterThan(40)
  expect(coverFacts.screens).toBeGreaterThan(50)
  expect(coverFacts.brands).toBe(10)
  expect(coverFacts.version).toMatch(/^\d+\.\d+\.\d+$/)
})
