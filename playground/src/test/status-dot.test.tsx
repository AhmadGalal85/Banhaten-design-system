import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { StatusDot } from "@/components/ui/status-dot"

describe("StatusDot", () => {
  it("is decorative and defaults to a small success dot", () => {
    const { container } = render(<StatusDot />)

    const slot = container.querySelector('[data-slot="status-dot"]')
    expect(slot).toHaveAttribute("aria-hidden", "true")
    expect(slot).toHaveAttribute("data-color", "success")
    expect(slot?.className).toContain("size-[var(--bh-space-3xl-16)]")
    expect(slot?.className).toContain("[--status-dot-color:var(--bh-bg-success-default)]")
  })

  it("maps color to a data attribute and size to the slot", () => {
    const { container } = render(<StatusDot color="danger" size="lg" />)

    const slot = container.querySelector('[data-slot="status-dot"]')
    expect(slot).toHaveAttribute("data-color", "danger")
    expect(slot?.className).toContain("size-[var(--bh-space-5xl-24)]")
    expect(slot?.className).toContain("[--status-dot-size:var(--bh-space-lg-10)]")
    expect(slot?.className).toContain("[--status-dot-color:var(--bh-bg-danger-default)]")
  })
})
