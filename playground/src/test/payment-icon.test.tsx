import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { PaymentIcon } from "@/components/ui/payment-icon"

describe("PaymentIcon", () => {
  it("is a named img by default", () => {
    render(
      <>
        <PaymentIcon type="visa" />
        <PaymentIcon type="amex" />
        <PaymentIcon type="apple-pay" />
        <PaymentIcon />
      </>
    )

    expect(screen.getByRole("img", { name: "Visa" })).toHaveAttribute("data-type", "visa")
    expect(screen.getByRole("img", { name: "American Express" })).toHaveAttribute("data-type", "amex")
    expect(screen.getByRole("img", { name: "Apple Pay" })).toHaveAttribute("data-type", "apple-pay")
    expect(screen.getByRole("img", { name: "Card" })).toHaveAttribute("data-type", "default")
  })

  it("takes a custom aria-label", () => {
    render(<PaymentIcon aria-label="Mastercard ending 4242" type="mastercard" />)

    expect(screen.getByRole("img", { name: "Mastercard ending 4242" })).toBeInTheDocument()
  })

  it("drops its name and role when hidden with aria-hidden", () => {
    const { container } = render(<PaymentIcon aria-hidden type="paypal" />)

    const icon = container.querySelector('[data-slot="payment-icon"]')
    expect(icon).toHaveAttribute("aria-hidden", "true")
    expect(icon).not.toHaveAttribute("role")
    expect(icon).not.toHaveAttribute("aria-label")
    expect(screen.queryByRole("img")).toBeNull()
  })

  it("maps size to the tile classes", () => {
    const { container } = render(<PaymentIcon size="lg" type="visa" />)

    const icon = container.querySelector('[data-slot="payment-icon"]')
    expect(icon?.getAttribute("class")).toContain("h-[var(--bh-space-7xl-40)]")
  })
})
