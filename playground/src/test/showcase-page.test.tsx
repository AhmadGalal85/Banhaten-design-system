import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { getPageFromHash, getVisibleNavGroups, isInternalPage } from "../app/navigation"
import { showcaseItems, showcaseSections, ShowcasePage } from "../app/showcase-page"
import mainSource from "../main.tsx?raw"

// Full-screen pages are the exact-hash routes in main.tsx (#example-view/ and #cover-view/ are per-item views).
const fullScreenRoutes = [...mainSource.matchAll(/hash === "(#[a-z-]+)"/g)].map((match) => match[1])

it("shows every full-screen page main.tsx routes", () => {
  expect(fullScreenRoutes).toEqual(expect.arrayContaining(["#welcome", "#film", "#craft", "#covers"]))
  const listed = showcaseItems.filter((item) => item.fullScreen).map((item) => item.href)
  expect([...listed].sort()).toEqual([...fullScreenRoutes].sort())
})

it("links docs pages that exist, each once", () => {
  for (const item of showcaseItems.filter((entry) => !entry.fullScreen)) {
    expect(getPageFromHash(item.href), item.href).toBe(item.href.slice(1))
  }
  const hrefs = showcaseItems.map((item) => item.href)
  expect(new Set(hrefs).size).toBe(hrefs.length)
})

it("has a captured thumbnail for every item", () => {
  const files = Object.keys(import.meta.glob("../../public/showcase/*.jpg")).map((file) => file.split("/").pop())
  expect([...files].sort()).toEqual(showcaseItems.map((item) => `${item.id}.jpg`).sort())
})

it("is a public sidebar group holding the screens and widgets", () => {
  expect(isInternalPage("showcase")).toBe(false)
  expect(getPageFromHash("#showcase")).toBe("showcase")
  for (const section of showcaseSections) {
    expect(getPageFromHash(`#${section.id}`)).toBe("showcase")
  }
  const group = getVisibleNavGroups(false).find((entry) => entry.title === "Showcase")
  expect(group?.pages).toEqual(
    expect.arrayContaining(["showcase", "examples"])
  )
})

it("renders a card for every item", () => {
  render(<ShowcasePage />)
  expect(screen.getByRole("heading", { level: 1, name: "Showcase" })).toBeInTheDocument()
  for (const item of showcaseItems) {
    expect(document.querySelector(`a[href="${item.href}"][data-showcase-item="${item.id}"]`), item.href).not.toBeNull()
  }
})
