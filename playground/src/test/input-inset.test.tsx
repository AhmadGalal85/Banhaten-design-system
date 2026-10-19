import { render } from "@testing-library/react"
import { expect, it } from "vitest"

import { Input } from "@/components/ui/input"

it("pads md and lg Input content like the library frame and insets a leading value", () => {
  const { container, rerender } = render(<Input aria-label="Search" hasHelperText={false} hasLabel={false} placeholder="Search" />)

  const content = container.querySelector('[data-slot="input-content"]')
  expect(content?.className).toContain("px-[var(--bh-input-content-padding-x)]")
  expect(content?.className).toContain("[&>[data-slot=input-control]:first-child]:ps-[var(--bh-input-value-inset)]")
  expect(content?.firstElementChild).toHaveAttribute("data-slot", "input-control")

  rerender(<Input aria-label="Search" density="comfortable" hasHelperText={false} hasLabel={false} placeholder="Search" />)
  const comfortable = container.querySelector('[data-slot="input-content"]')
  expect(comfortable?.className).toContain("px-[var(--bh-input-comfortable-padding-x)]")
  expect(comfortable?.className).not.toContain("--bh-input-value-inset")
})
