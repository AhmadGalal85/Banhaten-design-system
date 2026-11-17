import { render } from "@testing-library/react"
import { expect, test } from "vitest"

import { Autocomplete } from "@/components/ui/autocomplete"
import { Input } from "@/components/ui/input"

test("Input shows the label information icon only when asked", () => {
  const { container, rerender } = render(<Input label="Email" />)
  expect(
    container.querySelector('[data-slot="input-label-info-icon"]')
  ).not.toBeInTheDocument()

  rerender(<Input hasLabelInformationIcon label="Email" />)
  const icon = container.querySelector('[data-slot="input-label-info-icon"]')
  expect(icon).toBeInTheDocument()
  expect(icon).toHaveAttribute("aria-hidden", "true")
  expect(icon?.closest('[data-slot="input-label"]')).not.toBeNull()
  // The label icon does not turn on the trailing field icon.
  expect(container.querySelector('[data-slot="input-info-icon"]')).not.toBeInTheDocument()
})

test("Autocomplete tags use the xs Tag at every field size", () => {
  for (const size of ["md", "sm"] as const) {
    const { container, unmount } = render(
      <Autocomplete
        defaultValue={["a"]}
        label="People"
        options={[{ label: "Ahmad", value: "a" }]}
        selectionMode="multiple"
        size={size}
      />
    )
    expect(container.querySelector('[data-slot="tag"]')).toHaveAttribute(
      "data-size",
      "xs"
    )
    unmount()
  }
})
