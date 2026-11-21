import { fireEvent, render, screen, within } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import { ComponentDocPage } from "../pages/shared/component-doc-page"
import { DocsAnchorNav } from "../pages/shared/docs"

/*
 * The section bar under every docs page title must be the design system's
 * underline Tabs. It was once a row of hand-styled links that did not look
 * like our Tabs; these tests keep it from drifting back.
 */

afterEach(() => {
  window.location.hash = ""
})

const items = [
  { href: "#demo-base", label: "Preview" },
  { href: "#demo-installation", label: "Installation" },
  { href: "#demo-api", label: "API Reference" },
]

test("renders the section bar as the DS underline Tabs", () => {
  render(<DocsAnchorNav items={items} />)

  const list = screen.getByRole("tablist", { name: "Page sections" })
  expect(list).toHaveAttribute("data-slot", "tabs-list")
  expect(list).toHaveAttribute("data-variant", "underline")
  expect(list).toHaveAttribute("data-size", "md")
  expect(list).toHaveClass("ds-tabs", "ds-tabs--underline")
  expect(list.querySelector("a")).toBeNull()

  const tabs = within(list).getAllByRole("tab")
  expect(tabs.map((tab) => tab.textContent)).toEqual([
    "Preview",
    "Installation",
    "API Reference",
  ])
  for (const tab of tabs) {
    expect(tab).toHaveAttribute("data-slot", "tabs-trigger")
    expect(tab).toHaveClass("ds-tabs__tab")
  }
  expect(tabs.map((tab) => tab.getAttribute("aria-controls"))).toEqual([
    "demo-base",
    "demo-installation",
    "demo-api",
  ])
  expect(tabs[0]).toHaveAttribute("aria-selected", "true")
})

test("a tab jumps to its section and becomes the selected tab", () => {
  render(<DocsAnchorNav items={items} />)

  const tab = screen.getByRole("tab", { name: "API Reference" })
  fireEvent.mouseDown(tab)
  fireEvent.click(tab)

  expect(window.location.hash).toBe("#demo-api")
  expect(tab).toHaveAttribute("aria-selected", "true")
})

test("every component page uses the DS Tabs section bar", () => {
  const { container } = render(
    <ComponentDocPage
      alternatives={[]}
      base={{ children: <span>Base</span>, code: "<Button />" }}
      componentId="button"
      description="Starts an action."
      title="Button"
    />
  )

  const nav = container.querySelector("[data-docs-anchor-nav]")
  expect(nav).not.toBeNull()
  const list = within(nav as HTMLElement).getByRole("tablist")
  expect(list).toHaveClass("ds-tabs--underline")
  expect(within(list).getByRole("tab", { name: "Examples" })).toBeInTheDocument()
})
