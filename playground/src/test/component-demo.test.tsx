import { fireEvent, render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { demos } from "../app/demos/catalog"
import { DemosPage } from "../app/demos"

// Each test renders every demo twice (light and dark), which runs past
// vitest's 5s default when the whole suite runs in parallel.
describe("component demos page", { timeout: 20_000 }, () => {
  it("lists every demo in the anchor nav and as its own section", () => {
    const { container } = render(<DemosPage />)

    expect(demos.length).toBeGreaterThanOrEqual(1)
    // The section bar is the DS Tabs: each tab controls (and jumps to) its section.
    const nav = screen.getByRole("tablist", { name: "Page sections" })
    for (const demo of demos) {
      expect(within(nav).getByRole("tab", { name: demo.title })).toHaveAttribute(
        "aria-controls",
        `demos-${demo.id}`
      )
      expect(container.querySelector(`#demos-${demo.id}`)).not.toBeNull()
    }
  })

  it("renders every demo in a light and a dark frame", () => {
    const { container } = render(<DemosPage />)

    for (const demo of demos) {
      const card = container.querySelector<HTMLElement>(`#demos-${demo.id}-card`)!
      const frames = card.querySelectorAll<HTMLElement>("[data-demo-mode]")

      expect(Array.from(frames).map((frame) => frame.dataset.demoMode)).toEqual([
        "light",
        "dark",
      ])
      expect(frames[0].closest(".dark")).toBeNull()
      expect(frames[1].closest(".dark")).not.toBeNull()
      expect(frames[0].textContent?.trim()).not.toBe("")
    }
  })

  it("switches the field demo to Arabic copy in RTL", () => {
    const { container } = render(<DemosPage />)
    const card = container.querySelector<HTMLElement>("#demos-field-card")!

    fireEvent.mouseDown(within(card).getByRole("tab", { name: "RTL" }))

    card.querySelectorAll<HTMLElement>("[data-demo-mode]").forEach((frame) => {
      expect(frame).toHaveAttribute("dir", "rtl")
      expect(within(frame).getByText("إعدادات المشروع")).toBeVisible()
    })
  })

  it("shows each entry file's own source on the Code tab", () => {
    const { container } = render(<DemosPage />)
    const card = container.querySelector<HTMLElement>("#demos-field-card")!

    fireEvent.mouseDown(within(card).getByRole("tab", { name: /^Code/ }))

    expect(within(card).getByLabelText("Scrollable code example")).toHaveTextContent(
      "export function Demo"
    )
  })
})
