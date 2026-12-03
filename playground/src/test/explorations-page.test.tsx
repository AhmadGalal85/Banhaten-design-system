import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { explorationSections, ExplorationsPage } from "../app/explorations-page"
import { getPageFromHash, isInternalPage } from "../app/navigation"
import mainSource from "../main.tsx?raw"

const items = explorationSections.flatMap((section) => section.items)

// Full-screen pages are the exact-hash routes in main.tsx (#example-view/ and #cover-view/ are per-item views).
const fullScreenRoutes = [...mainSource.matchAll(/hash === "(#[a-z-]+)"/g)].map((match) => match[1])

it("lists every full-screen page main.tsx routes", () => {
  expect(fullScreenRoutes).toEqual(
    expect.arrayContaining(["#craft", "#reveal", "#wall", "#cole", "#covers", "#welcome", "#landing"])
  )
  const listed = items.filter((item) => item.fullScreen).map((item) => item.href)
  expect([...listed].sort()).toEqual([...fullScreenRoutes].sort())
})

it("links docs pages that exist", () => {
  for (const item of items.filter((entry) => !entry.fullScreen)) {
    expect(getPageFromHash(item.href), item.href).toBe(item.href.slice(1))
  }
  const hrefs = items.map((item) => item.href)
  expect(new Set(hrefs).size).toBe(hrefs.length)
})

it("is an internal page whose section links stay on it", () => {
  expect(isInternalPage("explorations")).toBe(true)
  expect(getPageFromHash("#explorations")).toBe("explorations")
  for (const section of explorationSections) {
    expect(getPageFromHash(`#${section.id}`)).toBe("explorations")
  }
})

it("renders a card for every exploration", () => {
  render(<ExplorationsPage />)
  expect(screen.getByRole("heading", { level: 1, name: "Explorations" })).toBeInTheDocument()
  for (const item of items) {
    expect(document.querySelector(`a[href="${item.href}"][data-exploration]`), item.href).not.toBeNull()
  }
})
