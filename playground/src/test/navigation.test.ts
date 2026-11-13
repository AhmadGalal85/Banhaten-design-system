import { expect, it } from "vitest"

import {
  getFilteredNavGroups,
  getNavItem,
  getPageFromHash,
  isInternalPage,
  navGroups,
} from "@/app/navigation"

it("lists Components A–Z", () => {
  const labels = (navGroups.find(group => group.title === "Components")?.pages ?? []).map(
    page => getNavItem(page).label
  )

  expect(labels.length).toBeGreaterThan(40)
  expect(labels).toEqual([...labels].sort((left, right) => left.localeCompare(right, "en")))
})

it("hides internal groups unless they are turned on", () => {
  const internalTitles = navGroups.filter(group => group.internal).map(group => group.title)

  expect(internalTitles).toEqual(["Internal", "Internal: Visual QA"])
  expect(getFilteredNavGroups("").map(group => group.title)).not.toEqual(
    expect.arrayContaining(internalTitles)
  )
  expect(getFilteredNavGroups("lab").map(group => group.title)).not.toContain("Internal")
  expect(getFilteredNavGroups("", { showInternal: true }).map(group => group.title)).toEqual(
    expect.arrayContaining(internalTitles)
  )
  expect(isInternalPage("component-matrix")).toBe(true)
  expect(isInternalPage("missing")).toBe(true)
  expect(isInternalPage("button")).toBe(false)
})

it("keeps component section anchors on their owning documentation page", () => {
  expect(getPageFromHash("#input-alternatives")).toBe("input")
  expect(getPageFromHash("#button-group-api")).toBe("button-group")
  expect(getPageFromHash("#date-picker-rtl-api")).toBe("date-picker")
})

it("resolves direct aliases and falls back only for unknown hashes", () => {
  expect(getPageFromHash("#inputs")).toBe("input")
  expect(getPageFromHash("#not-a-page-or-section")).toBe("overview")
})

it("routes each template collection and preserves existing template links", () => {
  expect(getPageFromHash("#templates-pages")).toBe("templates-pages")
  expect(getPageFromHash("#templates-flows")).toBe("templates-flows")
  expect(getPageFromHash("#templates-widgets")).toBe("templates-widgets")
  expect(getPageFromHash("#templates")).toBe("templates-pages")
  expect(getPageFromHash("#templates-task-progress-widget")).toBe("templates-pages")
})

it("routes the component demos page and each demo deep link to it", () => {
  expect(getPageFromHash("#demos")).toBe("demos")
  expect(getPageFromHash("#demos-field")).toBe("demos")
  expect(getPageFromHash("#demo")).toBe("demos")
})

it("keeps chart collections and their deep links in a dedicated Charts section", () => {
  const families = ["area", "line", "bar", "composed", "radar", "pie", "radial", "sankey"]
  const chartPages = ["chart", ...families.map(family => `${family}-chart`), "chart-blocks", "chart-components"]

  expect(navGroups.find(group => group.title === "Charts")?.pages).toEqual(chartPages)
  expect(navGroups.find(group => group.title === "Components")?.pages).not.toContain("chart")
  for (const page of chartPages) {
    expect(getPageFromHash(`#${page}`)).toBe(page)
    expect(getPageFromHash(`#${page}-examples`)).toBe(page)
  }
  expect(getPageFromHash("#charts")).toBe("chart")
  expect(getPageFromHash("#chart-installation")).toBe("chart")
  expect(getPageFromHash("#radar")).toBe("radar-chart")
  expect(getPageFromHash("#sankey")).toBe("sankey-chart")
  expect(getPageFromHash("#chart-blocks-latency")).toBe("chart-blocks")
  expect(getPageFromHash("#chart-components-loading")).toBe("chart-components")
})
