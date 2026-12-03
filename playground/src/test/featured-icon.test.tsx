import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FeaturedIcon } from "@/components/ui/featured-icon"

describe("FeaturedIcon", () => {
  it("is decorative by default with its defaults on data attributes", () => {
    const { container } = render(
      <FeaturedIcon>
        <svg />
      </FeaturedIcon>
    )

    const tile = container.querySelector('[data-slot="featured-icon"]')
    expect(tile).toHaveAttribute("aria-hidden", "true")
    expect(tile).not.toHaveAttribute("role")
    expect(tile).toHaveAttribute("data-variant", "circle-light")
    expect(tile).toHaveAttribute("data-color", "default")
    expect(tile).toHaveAttribute("data-size", "sm")
    expect(screen.queryByRole("img")).toBeNull()
  })

  it("maps variant, color and size to data attributes and classes", () => {
    const { container } = render(
      <FeaturedIcon color="danger" size="xl" variant="solid-square">
        <svg />
      </FeaturedIcon>
    )

    const tile = container.querySelector('[data-slot="featured-icon"]')
    expect(tile).toHaveAttribute("data-variant", "solid-square")
    expect(tile).toHaveAttribute("data-color", "danger")
    expect(tile).toHaveAttribute("data-size", "xl")
    expect(tile?.className).toContain("bg-[var(--bh-bg-danger-default)]")
    expect(tile?.className).toContain("rounded-[var(--bh-radius-3xl-16)]")
  })

  it("becomes a named img when it gets an aria-label", () => {
    render(
      <FeaturedIcon aria-label="Payment failed" color="danger">
        <svg />
      </FeaturedIcon>
    )

    const tile = screen.getByRole("img", { name: "Payment failed" })
    expect(tile).not.toHaveAttribute("aria-hidden")
  })
})
