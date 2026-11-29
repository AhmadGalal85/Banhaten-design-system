import { render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { UsageCard } from "@/components/ui/usage-card"

const items = [
  { hint: "Resets Monday at 9:00", id: "messages", label: "Messages this week", value: 62, valueLabel: "62% used" },
  { id: "research", label: "Deep research", max: 5, value: 2, valueLabel: "2 of 5 used" },
]

describe("UsageCard", () => {
  it("is a group named by its title with one list row per limit", () => {
    render(<UsageCard items={items} />)

    const group = screen.getByRole("group", { name: "Usage" })
    const rows = within(group).getAllByRole("listitem")
    expect(rows).toHaveLength(2)
    expect(rows[0]).toHaveTextContent("Messages this week")
    expect(rows[0]).toHaveTextContent("62% used")
    expect(rows[0]).toHaveTextContent("Resets Monday at 9:00")
  })

  it("labels each bar by its row and scales it to the row's maximum", () => {
    render(<UsageCard items={items} />)

    const messages = screen.getByRole("progressbar", { name: "Messages this week" })
    expect(messages).toHaveAttribute("aria-valuenow", "62")
    expect(messages).toHaveAttribute("aria-valuemax", "100")

    const research = screen.getByRole("progressbar", { name: "Deep research" })
    expect(research).toHaveAttribute("aria-valuenow", "2")
    expect(research).toHaveAttribute("aria-valuemax", "5")
  })

  it("leaves out the value and the hint when a row has none", () => {
    const { container } = render(<UsageCard items={[{ id: "images", label: "Images", value: 10 }]} />)

    expect(container.querySelector('[data-slot="usage-card-item-value"]')).toBeNull()
    expect(container.querySelector('[data-slot="usage-card-item-hint"]')).toBeNull()
  })

  it("shows a badge beside a custom title and a footer under the rows", () => {
    const { container } = render(
      <UsageCard
        badge={<span>Pro plan</span>}
        footer={<button type="button">See plans</button>}
        items={items}
        title="This month"
      />
    )

    expect(screen.getByRole("group", { name: "This month" })).toBeInTheDocument()
    expect(container.querySelector('[data-slot="usage-card-header"]')).toHaveTextContent("Pro plan")
    expect(
      within(container.querySelector('[data-slot="usage-card-footer"]')!).getByRole("button", {
        name: "See plans",
      })
    ).toBeInTheDocument()
  })
})
