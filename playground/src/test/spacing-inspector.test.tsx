import { fireEvent, render, screen, within } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { Button } from "@/components/ui/button"
import { TemplateSpacingInspector } from "../app/templates/spacing-inspector"
import { siblingDistances, surroundingDistances, spacingEquivalent } from "../app/templates/spacing-measurements"

const box = (left: number, top: number, width: number, height: number) => ({ left, top, right: left + width, bottom: top + height, width, height })

describe("template spacing inspector", () => {
  it("measures the nearest aligned sibling in each direction, ignoring overlaps and hidden boxes", () => {
    const guides = siblingDistances(box(100, 100, 50, 50), [
      box(100, 50, 50, 26), box(100, 0, 50, 10), box(166, 100, 50, 50),
      box(0, 0, 20, 20), box(110, 110, 10, 10), box(100, 80, 0, 0),
    ])
    expect(guides).toEqual([
      { axis: "vertical", side: "Above", x: 125, y: 76, distance: 24 },
      { axis: "horizontal", side: "Right", x: 150, y: 125, distance: 16 },
    ])
  })

  it("reports only exact computed spacing equivalents", () => {
    const style = document.createElement("div").style
    style.setProperty("--bh-space-5xl-24", "24px")
    expect(spacingEquivalent("24px", style)).toBe("--bh-space-5xl-24")
    expect(spacingEquivalent("23px", style)).toBeNull()
    expect(spacingEquivalent("normal", style)).toBeNull()
  })

  it("fills all four directions with nearby elements or enclosing edges, including zero spacing", () => {
    const guides = surroundingDistances(box(20, 20, 40, 40), [box(70, 25, 10, 10)], box(0, 0, 100, 100))
    expect(guides.map(({ side, distance, to }) => ({ side, distance, to }))).toEqual([
      { side: "Above", distance: 20, to: "Container edge" },
      { side: "Right", distance: 10, to: "Nearby element" },
      { side: "Below", distance: 40, to: "Container edge" },
      { side: "Left", distance: 20, to: "Container edge" },
    ])
    expect(surroundingDistances(box(0, 0, 100, 100), [], box(0, 0, 100, 100)).map((guide) => guide.distance)).toEqual([0, 0, 0, 0])
  })

  it("pins an element, inspects its parent, blocks actions in inspection mode, and exits with Escape", () => {
    const action = vi.fn()
    render(<TemplateSpacingInspector><div className="bh-template-canvas__body"><div aria-label="Example container" style={{ padding: 24 }}><Button onClick={action}>Example action</Button></div></div></TemplateSpacingInspector>)
    fireEvent.click(screen.getByRole("button", { name: "Inspect spacing" }))
    const button = screen.getByRole("button", { name: "Example action" })
    fireEvent.pointerOver(button)
    fireEvent.click(button)
    expect(action).not.toHaveBeenCalled()
    const inspector = within(screen.getByRole("complementary", { name: "Template spacing inspector" }))
    expect(inspector.getByText(/Pinned/)).toBeVisible()
    fireEvent.click(inspector.getByRole("button", { name: "Inspect parent" }))
    expect(inspector.getByText("Example container")).toBeVisible()
    expect(inspector.getAllByText("24px")).toHaveLength(4)
    fireEvent.keyDown(window, { key: "Escape" })
    expect(screen.getByRole("button", { name: "Inspect spacing" })).toBeVisible()
    fireEvent.click(button)
    expect(action).toHaveBeenCalledOnce()
  })

  it("stops at the nearby card edges instead of jumping to another card", () => {
    // Reproduces the music footer: another card is 65px right / 116px below,
    // but the enclosing container is only 24px away in both directions.
    const guides = surroundingDistances(box(24, 300, 424, 38), [
      box(24, 260, 424, 20), box(513, 300, 424, 38), box(24, 454, 424, 100),
    ], box(0, 0, 472, 362))
    expect(guides.map(({ side, distance, to }) => ({ side, distance, to }))).toEqual([
      { side: "Above", distance: 20, to: "Nearby element" },
      { side: "Right", distance: 24, to: "Container edge" },
      { side: "Below", distance: 24, to: "Container edge" },
      { side: "Left", distance: 24, to: "Container edge" },
    ])
  })
})
