import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CloseButton, closeButtonVariants } from "@/components/ui/button"
import { CheckboxField } from "@/components/ui/checkbox"

describe("CloseButton", () => {
  it("renders a named ghost md button with its own icon", () => {
    const onClick = vi.fn()
    render(<CloseButton onClick={onClick} />)

    const button = screen.getByRole("button", { name: "Close" })
    expect(button).toHaveAttribute("type", "button")
    expect(button).toHaveAttribute("data-slot", "close-button")
    expect(button).toHaveAttribute("data-variant", "ghost")
    expect(button).toHaveAttribute("data-size", "md")
    expect(button.querySelector("[data-slot=close-button-icon]")).not.toBeNull()
    expect(button.className).toContain("rounded-[var(--bh-radius-full)]")
    expect(button.className).toContain(
      "focus-visible:shadow-[var(--elevation-component-focus-ring-sm)]"
    )

    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("maps sizes to the Figma close button tokens", () => {
    for (const size of ["xs", "sm", "md", "lg"] as const) {
      const classes = closeButtonVariants({ size })
      expect(classes).toContain(`var(--bh-button-close-${size}-size)`)
      expect(classes).toContain(`var(--bh-button-close-${size}-icon-size)`)
    }
  })

  it("styles the white and outlined variants and honors label and aria-label", () => {
    render(
      <>
        <CloseButton label="Dismiss banner" variant="white" disabled />
        <CloseButton aria-label="Remove filter" label="ignored" variant="outlined" />
      </>
    )

    const white = screen.getByRole("button", { name: "Dismiss banner" })
    expect(white).toBeDisabled()
    expect(white.className).toContain("text-[var(--bh-content-on-color)]")
    expect(white.className).toContain("disabled:opacity-[var(--bh-opacity-50)]")

    const outlined = screen.getByRole("button", { name: "Remove filter" })
    expect(outlined.className).toContain("bg-[var(--bh-interactive-secondary-default)]")
    expect(outlined.className).toContain("var(--bh-border-subtle)")
    expect(outlined.className).toContain("hover:bg-[var(--bh-interactive-secondary-hover)]")
  })
})

describe("CheckboxField", () => {
  it("toggles from the label and names the checkbox from its label", () => {
    const onCheckedChange = vi.fn()
    render(<CheckboxField label="Email me updates" onCheckedChange={onCheckedChange} />)

    const checkbox = screen.getByRole("checkbox", { name: "Email me updates" })
    expect(checkbox).toHaveAttribute("data-state", "unchecked")

    fireEvent.click(screen.getByText("Email me updates"))
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(checkbox).toHaveAttribute("data-state", "checked")
    expect(checkbox.closest("[data-slot=checkbox-field]")).toHaveAttribute(
      "data-state",
      "checked"
    )
  })

  it("uses the Figma Checkbox Label gap and type, medium with support text", () => {
    const { container } = render(
      <>
        <CheckboxField label="Plain" />
        <CheckboxField label="With support" description="Support text" />
      </>
    )

    const [plain, withSupport] = Array.from(
      container.querySelectorAll<HTMLElement>("[data-slot=checkbox-field]")
    )
    expect(plain.className).toContain("gap-[var(--bh-checkbox-field-gap)]")
    expect(plain.className).toContain("items-center")
    expect(withSupport.className).toContain("items-start")

    const plainLabel = plain.querySelector("[data-slot=checkbox-field-label]")!
    expect(plainLabel.className).toContain("font-[var(--bh-text-body-sm-regular-font-weight)]")

    const supportLabel = withSupport.querySelector("[data-slot=checkbox-field-label]")!
    expect(supportLabel.className).toContain("font-[var(--bh-text-body-sm-medium-font-weight)]")

    const description = withSupport.querySelector<HTMLElement>(
      "[data-slot=checkbox-field-description]"
    )!
    expect(description.className).toContain("text-[var(--bh-content-subtle)]")
    expect(description.className).toContain("var(--bh-text-body-xs-regular-font-size)")

    const checkbox = screen.getByRole("checkbox", { name: "With support" })
    expect(checkbox.getAttribute("aria-describedby")).toBe(description.id)
  })

  it("places the control at the end and respects disabled", () => {
    const onCheckedChange = vi.fn()
    const { container } = render(
      <CheckboxField
        controlPosition="end"
        disabled
        label="Locked"
        onCheckedChange={onCheckedChange}
      />
    )

    const field = container.querySelector<HTMLElement>("[data-slot=checkbox-field]")!
    expect(field.lastElementChild).toHaveAttribute("data-slot", "checkbox-field-control")
    expect(field).toHaveAttribute("data-disabled", "true")

    fireEvent.click(screen.getByText("Locked"))
    expect(onCheckedChange).not.toHaveBeenCalled()
    expect(screen.getByRole("checkbox", { name: "Locked" })).toBeDisabled()
  })
})
