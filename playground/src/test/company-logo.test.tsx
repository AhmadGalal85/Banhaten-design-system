import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CompanyLogo } from "@/components/ui/company-logo"

describe("CompanyLogo", () => {
  it("is decorative by default and draws the neutral placeholder", () => {
    const { container } = render(<CompanyLogo />)

    const logo = container.querySelector('[data-slot="company-logo"]')
    expect(logo).toHaveAttribute("aria-hidden", "true")
    expect(logo).not.toHaveAttribute("role")
    expect(logo).toHaveAttribute("data-logo", "default")
    expect(logo?.getAttribute("class")).toContain("size-[var(--bh-space-5xl-24)]")
    expect(screen.queryByRole("img")).toBeNull()
  })

  it("maps logo and size", () => {
    const { container } = render(<CompanyLogo logo="logo04" size="xl" />)

    const logo = container.querySelector('[data-slot="company-logo"]')
    expect(logo).toHaveAttribute("data-logo", "logo04")
    expect(logo?.getAttribute("class")).toContain("size-[var(--bh-space-7xl-40)]")
  })

  it("becomes a named img when it gets an aria-label", () => {
    render(<CompanyLogo aria-label="Banha Labs" logo="logo01" />)

    const logo = screen.getByRole("img", { name: "Banha Labs" })
    expect(logo).not.toHaveAttribute("aria-hidden")
  })

  it("gives each placeholder its own gradient id", () => {
    const { container } = render(
      <>
        <CompanyLogo />
        <CompanyLogo />
      </>
    )

    const ids = [...container.querySelectorAll("linearGradient")].map((gradient) => gradient.id)
    expect(ids).toHaveLength(2)
    expect(new Set(ids).size).toBe(2)
  })
})
