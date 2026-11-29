import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ContextMeter } from "@/components/ui/context-meter"

describe("ContextMeter", () => {
  it("is a meter named by its percentage, with the ring hidden from assistive technology", () => {
    const { container } = render(<ContextMeter value={42.4} />)

    const meter = screen.getByRole("meter", { name: "42% of context used" })
    expect(meter).toHaveAttribute("aria-valuenow", "42")
    expect(meter).toHaveAttribute("aria-valuemin", "0")
    expect(meter).toHaveAttribute("aria-valuemax", "100")
    expect(container.querySelector('[data-slot="context-meter-ring"]')).toHaveAttribute(
      "aria-hidden",
      "true"
    )
    expect(screen.queryByText("42%")).toBeNull()
  })

  it("moves from low to medium to high at the thresholds", () => {
    const { rerender } = render(<ContextMeter value={69} />)
    const level = () => screen.getByRole("meter").getAttribute("data-level")
    expect(level()).toBe("low")

    rerender(<ContextMeter value={70} />)
    expect(level()).toBe("medium")

    rerender(<ContextMeter value={90} />)
    expect(level()).toBe("high")

    rerender(<ContextMeter dangerAt={80} value={60} warningAt={50} />)
    expect(level()).toBe("medium")
  })

  it("clamps the value and shows the percentage on request", () => {
    const { rerender } = render(<ContextMeter showValue value={140} />)
    expect(screen.getByRole("meter", { name: "100% of context used" })).toHaveTextContent("100%")

    rerender(<ContextMeter showValue value={-5} />)
    expect(screen.getByRole("meter", { name: "0% of context used" })).toHaveTextContent("0%")
  })

  it("becomes a button when it gets a click handler", () => {
    const onClick = vi.fn()
    render(<ContextMeter label={(percent) => `${percent} percent full`} onClick={onClick} value={96} />)

    expect(screen.queryByRole("meter")).toBeNull()
    const button = screen.getByRole("button", { name: "96 percent full" })
    expect(button).toHaveAttribute("data-level", "high")
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("states the number in a tooltip on focus without repeating it as a description", async () => {
    render(<ContextMeter value={42} />)

    const meter = screen.getByRole("meter", { name: "42% of context used" })
    expect(meter).toHaveAttribute("tabindex", "0")
    fireEvent.focus(meter)

    expect(await screen.findByRole("tooltip")).toHaveTextContent("42% of context used")
    expect(meter).not.toHaveAttribute("aria-describedby")
  })

  it("takes custom tooltip text and describes the meter with it", async () => {
    render(<ContextMeter tooltip="84k of 200k tokens used" value={42} />)

    const meter = screen.getByRole("meter", { name: "42% of context used" })
    fireEvent.focus(meter)

    const tooltip = await screen.findByRole("tooltip")
    expect(tooltip).toHaveTextContent("84k of 200k tokens used")
    expect(meter).toHaveAttribute("aria-describedby", tooltip.id)
  })

  it("has no tooltip when the percentage is visible or it is turned off", () => {
    const { rerender } = render(<ContextMeter showValue value={42} />)
    expect(screen.getByRole("meter")).not.toHaveAttribute("tabindex")

    rerender(<ContextMeter tooltip={false} value={42} />)
    const meter = screen.getByRole("meter")
    expect(meter).not.toHaveAttribute("tabindex")
    fireEvent.focus(meter)
    expect(screen.queryByRole("tooltip")).toBeNull()

    rerender(<ContextMeter showValue tooltip value={42} />)
    expect(screen.getByRole("meter")).toHaveAttribute("tabindex", "0")
  })

  it("keeps the tooltip closed while it is an expanded trigger", () => {
    render(<ContextMeter aria-expanded onClick={() => {}} value={42} />)

    fireEvent.focus(screen.getByRole("button", { name: "42% of context used" }))
    expect(screen.queryByRole("tooltip")).toBeNull()
  })

  it("disables the button form", () => {
    render(<ContextMeter disabled onClick={() => {}} value={10} />)
    expect(screen.getByRole("button")).toBeDisabled()
  })
})
