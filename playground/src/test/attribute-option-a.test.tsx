import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  AttributeCard,
  AttributeHeader,
  AttributeItem,
  AttributeList,
} from "@/components/ui/attribute"

// Option A of the Figma Attributes Test page (7689:12721): 36px rows 4px apart, a 128px label
// column, 16px before the value, a 20 / 12 card and a one-row header with an action.
describe("Attribute option A", () => {
  it("builds 36px inline rows from 32px cells, 4px apart", () => {
    const { container } = render(
      <AttributeList>
        <AttributeItem label="Item">Mango box</AttributeItem>
      </AttributeList>
    )

    const list = container.querySelector('[data-slot="attribute-list"]') as HTMLElement
    expect(list.className).toContain("gap-y-[var(--bh-space-xs-4)]")

    const item = container.querySelector('[data-slot="attribute-item"]') as HTMLElement
    expect(item.className).toContain("sm:py-[var(--bh-space-xxs-2)]")
    expect(item.className).toContain("sm:gap-x-[var(--bh-space-3xl-16)]")
    expect(item.className).toContain("items-start")

    for (const slot of ["attribute-label", "attribute-value"]) {
      const cell = container.querySelector(`[data-slot="${slot}"]`) as HTMLElement
      expect(cell.className).toContain("sm:min-h-[var(--bh-space-6xl-32)]")
      expect(cell.className).toContain("items-center")
    }
    // String text carries 6px of its own, so a wrapped value keeps the label on its first line.
    for (const slot of ["attribute-label-text", "attribute-value-text"]) {
      expect(container.querySelector(`[data-slot="${slot}"]`)?.className).toContain(
        "sm:py-[var(--bh-space-sm-6)]"
      )
    }
  })

  it("keeps compact rows touching and leaves comfortable and stacked rows without cells", () => {
    const { container } = render(
      <>
        <AttributeList density="compact">
          <AttributeItem label="Item">Mango box</AttributeItem>
        </AttributeList>
        <AttributeList density="comfortable">
          <AttributeItem label="Item">Mango box</AttributeItem>
        </AttributeList>
        <AttributeList layout="stacked">
          <AttributeItem label="Item">Mango box</AttributeItem>
        </AttributeList>
      </>
    )

    const [compact, comfortable, stacked] = container.querySelectorAll('[data-slot="attribute-list"]')
    expect(compact.className).not.toContain("gap-y-")
    expect(compact.querySelector('[data-slot="attribute-value"]')?.className).toContain("sm:min-h-")
    expect(comfortable.querySelector('[data-slot="attribute-value"]')?.className).not.toContain("sm:min-h-")
    expect(stacked.querySelector('[data-slot="attribute-value"]')?.className).not.toContain("sm:min-h-")
  })

  it("pads the card 20 inline and 12 block", () => {
    const { container } = render(<AttributeCard />)
    const card = container.querySelector('[data-slot="attribute-card"]') as HTMLElement
    expect(card.className).toContain("px-[var(--bh-space-4xl-20)]")
    expect(card.className).toContain("py-[var(--bh-space-xl-12)]")
  })

  it("puts the title, description and action in one header row", () => {
    const { container } = render(
      <AttributeHeader
        action={<button type="button">Edit</button>}
        description="Home delivery"
        title="Order #2048"
      />
    )

    const header = container.querySelector('[data-slot="attribute-header"]') as HTMLElement
    expect(header.className).toContain("items-center")
    expect(header.className).toContain("py-[var(--bh-space-md-8)]")
    expect(header.className).not.toContain("flex-col")
    expect(container.querySelector('[data-slot="attribute-header-title"]')?.className).toContain(
      "heading-xs-semibold-font-size"
    )
    expect(container.querySelector('[data-slot="attribute-header-description"]')?.className).toContain(
      "body-sm-regular-font-size"
    )
    expect(
      container.querySelector('[data-slot="attribute-header-action"]')
    ).toContainElement(screen.getByRole("button", { name: "Edit" }))
  })

  it("shows an em dash for an empty value and reads it as Not set", () => {
    const { container } = render(
      <AttributeList>
        <AttributeItem label="Middle name" />
        <AttributeItem emptyLabel="Unknown" label="Phone">
          {" "}
        </AttributeItem>
        <AttributeItem label="Plan">Pro</AttributeItem>
      </AttributeList>
    )

    const empties = container.querySelectorAll('[data-slot="attribute-value-empty"]')
    expect(empties).toHaveLength(2)
    expect(empties[0].querySelector('[aria-hidden="true"]')).toHaveTextContent("—")
    expect(empties[0]).toHaveTextContent("Not set")
    expect(empties[1]).toHaveTextContent("Unknown")
    expect(empties[0].className).toContain("text-[var(--bh-content-muted)]")
  })

  it("lets a truncated value fill its column so it can end in an ellipsis", () => {
    const { container } = render(
      <AttributeList>
        <AttributeItem label="File path" truncate>
          /Users/menna/Documents/Projects/parcel-tracker/src
        </AttributeItem>
      </AttributeList>
    )

    const value = container.querySelector('[data-slot="attribute-value"]') as HTMLElement
    expect(value.className).toContain("w-full")
    expect(value.className).toContain("flex-nowrap")
    expect(value.className).not.toContain("justify-self-start")
    expect(container.querySelector('[data-slot="attribute-label"]')?.className).toContain(
      "[&_[data-slot='attribute-label-text']]:truncate"
    )
  })
})
