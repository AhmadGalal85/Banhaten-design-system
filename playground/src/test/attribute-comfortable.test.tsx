import { render } from "@testing-library/react"
import { expect, it } from "vitest"

import { AttributeItem, AttributeList } from "@/components/ui/attribute"

it("lays out comfortable rows with a gap, a small label and the app-shell label column", () => {
  const { container } = render(
    <AttributeList density="comfortable">
      <AttributeItem label="Requester">Naguib Fawzy</AttributeItem>
      <AttributeItem label="Start date">1 December 2026</AttributeItem>
    </AttributeList>
  )

  const list = container.querySelector('[data-slot="attribute-list"]') as HTMLElement
  expect(list).toHaveAttribute("data-density", "comfortable")
  expect(list.className).toContain("gap-y-[var(--bh-space-3xl-16)]")
  expect(list.style.getPropertyValue("--bh-attribute-label-width")).toBe(
    "var(--bh-attribute-comfortable-label-width)"
  )

  const item = container.querySelector('[data-slot="attribute-item"]') as HTMLElement
  expect(item.className).toContain("py-[var(--bh-space-none)]")
  expect(item.className).toContain("gap-x-[var(--bh-space-3xl-16)]")
  expect(item.className).toContain("items-start")
  expect(item.className).not.toContain("items-center")

  const label = container.querySelector('[data-slot="attribute-label"]') as HTMLElement
  expect(label.className).toContain("text-[length:var(--bh-text-body-sm-regular-font-size)]")
  expect(label.className).not.toContain("body-md-regular-font-size")
})

it("keeps the default density's padding, label size and label width", () => {
  const { container } = render(
    <AttributeList>
      <AttributeItem label="Requester">Naguib Fawzy</AttributeItem>
    </AttributeList>
  )

  const list = container.querySelector('[data-slot="attribute-list"]') as HTMLElement
  // The 128px token applies as is; setting the variable to itself would be a cycle.
  expect(list.style.getPropertyValue("--bh-attribute-label-width")).toBe("")
  expect(container.querySelector('[data-slot="attribute-item"]')?.className).toContain("sm:py-[var(--bh-space-xxs-2)]")
  expect(container.querySelector('[data-slot="attribute-label"]')?.className).toContain(
    "text-[length:var(--bh-text-body-sm-regular-font-size)]"
  )
})
