import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ToolButton } from "@/components/ui/tool-button"

describe("ToolButton", () => {
  it("is a plain button with no pressed state by default", () => {
    const onClick = vi.fn()
    render(<ToolButton onClick={onClick}>Tools</ToolButton>)

    const button = screen.getByRole("button", { name: "Tools" })
    expect(button).toHaveAttribute("type", "button")
    expect(button).not.toHaveAttribute("aria-pressed")
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("announces a toggle through aria-pressed and reports the next state", () => {
    const onPressedChange = vi.fn()
    const { rerender } = render(
      <ToolButton onPressedChange={onPressedChange} pressed={false}>
        Search
      </ToolButton>
    )

    const button = screen.getByRole("button", { name: "Search" })
    expect(button).toHaveAttribute("aria-pressed", "false")
    fireEvent.click(button)
    expect(onPressedChange).toHaveBeenCalledWith(true)

    // Controlled: the host decides, the button reflects it.
    rerender(
      <ToolButton onPressedChange={onPressedChange} pressed>
        Search
      </ToolButton>
    )
    expect(button).toHaveAttribute("aria-pressed", "true")
    fireEvent.click(button)
    expect(onPressedChange).toHaveBeenLastCalledWith(false)
  })

  it("does not toggle when the click is prevented", () => {
    const onPressedChange = vi.fn()
    render(
      <ToolButton
        onClick={(event) => event.preventDefault()}
        onPressedChange={onPressedChange}
        pressed={false}
      >
        Search
      </ToolButton>
    )

    fireEvent.click(screen.getByRole("button", { name: "Search" }))
    expect(onPressedChange).not.toHaveBeenCalled()
  })

  it("keeps the label as the accessible name when only the icon shows", () => {
    render(
      <ToolButton icon={<svg data-testid="icon" />} iconOnly>
        Tools
      </ToolButton>
    )

    const button = screen.getByRole("button", { name: "Tools" })
    expect(button).toHaveAttribute("data-icon-only", "true")
    expect(screen.getByText("Tools")).toHaveClass("sr-only")
    expect(screen.getByTestId("icon").parentElement).toHaveAttribute("aria-hidden", "true")
  })

  it("adds a decorative chevron for a menu trigger and disables like a button", () => {
    const { container } = render(
      <ToolButton chevron disabled>
        Atlas 2
      </ToolButton>
    )

    expect(screen.getByRole("button", { name: "Atlas 2" })).toBeDisabled()
    expect(container.querySelector('[data-slot="tool-button-chevron"]')).toHaveAttribute(
      "aria-hidden",
      "true"
    )
  })
})
