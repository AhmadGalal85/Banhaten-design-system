import { render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ContextWindow } from "@/components/ui/context-window"

const segments = [
  { id: "system", label: "System and instructions", value: 6000, valueLabel: "6k" },
  { id: "tools", label: "Tools", value: 12000, valueLabel: "12k" },
  { id: "messages", label: "Messages", tone: "green" as const, value: 48000 },
]

describe("ContextWindow", () => {
  it("is a group named by its title that shows the rounded percentage", () => {
    render(<ContextWindow summary="84k of 200k tokens used" total={200000} used={84000} />)

    const group = screen.getByRole("group", { name: "Context window" })
    expect(within(group).getByText("42%")).toBeInTheDocument()
    expect(within(group).getByText("84k of 200k tokens used")).toBeInTheDocument()
    expect(within(group).getByRole("img", { name: "42% of context used" })).toBeInTheDocument()
  })

  it("draws one fill and no legend without segments", () => {
    const { container } = render(<ContextWindow total={200} used={50} />)

    const fills = container.querySelectorAll('[data-slot="context-window-segment"]')
    expect(fills).toHaveLength(1)
    expect(fills[0]).toHaveAttribute("data-tone", "brand")
    expect(fills[0]).toHaveStyle({ inlineSize: "25%" })
    expect(container.querySelector('[data-slot="context-window-legend"]')).toBeNull()
  })

  it("sizes each segment by its share and reads the legend as terms and values", () => {
    const { container } = render(<ContextWindow segments={segments} total={200000} used={66000} />)

    const fills = [...container.querySelectorAll<HTMLElement>('[data-slot="context-window-segment"]')]
    expect(fills.map((fill) => fill.style.inlineSize)).toEqual(["3%", "6%", "24%"])
    // Tones without one take the fixed order; an explicit tone wins.
    expect(fills.map((fill) => fill.getAttribute("data-tone"))).toEqual(["purple", "sky", "green"])

    const terms = screen.getAllByRole("term").map((term) => term.textContent)
    expect(terms).toEqual(["System and instructions", "Tools", "Messages"])
    const values = screen.getAllByRole("definition").map((value) => value.textContent)
    expect(values).toEqual(["6k", "12k", "48000"])
  })

  it("renders the note and the actions, and drops the card on a plain surface", () => {
    const { container } = render(
      <ContextWindow
        actions={<button type="button">Compact now</button>}
        labels={{ bar: (percent) => `${percent} percent` }}
        note="Compacts on its own at 90%."
        surface="plain"
        title="Context"
        total={0}
        used={10}
      />
    )

    expect(screen.getByRole("group", { name: "Context" })).toHaveAttribute("data-surface", "plain")
    expect(screen.getByText("Compacts on its own at 90%.")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Compact now" })).toBeInTheDocument()
    // A total of zero cannot divide: the bar reads empty instead of breaking.
    expect(screen.getByRole("img", { name: "0 percent" })).toBeInTheDocument()
    expect(container.querySelector('[data-slot="context-window-segment"]')).toHaveStyle({
      inlineSize: "0%",
    })
  })
})
