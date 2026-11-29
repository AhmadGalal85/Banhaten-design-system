import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Scrubber, SteppedSlider } from "@/components/ui/slider"

describe("SteppedSlider", () => {
  it("renders one mark per step and a dash at the marker step", () => {
    const { container } = render(
      <SteppedSlider aria-label="Effort" defaultValue={3} markerStep={2} steps={5} />
    )
    const marks = container.querySelectorAll("[data-mark]")

    expect(marks).toHaveLength(5)
    expect([...marks].map((mark) => mark.getAttribute("data-mark"))).toEqual([
      "dot",
      "dash",
      "dot",
      "dot",
      "dot",
    ])
  })

  it("exposes the step as a 1-based slider value", () => {
    render(<SteppedSlider aria-label="Effort" defaultValue={3} steps={5} />)
    const thumb = screen.getByRole("slider", { name: "Effort" })

    expect(thumb).toHaveAttribute("aria-valuemin", "1")
    expect(thumb).toHaveAttribute("aria-valuemax", "5")
    expect(thumb).toHaveAttribute("aria-valuenow", "3")
  })

  it("fills the indicator to the end of the thumb", () => {
    const { container } = render(
      <SteppedSlider aria-label="Effort" defaultValue={3} steps={5} />
    )
    const indicator = container.querySelector<HTMLElement>(
      '[data-slot="stepped-slider-indicator"]'
    )

    expect(indicator?.style.inlineSize).toContain("* 0.5)")
  })

  it("moves one step with the keyboard and reports it", () => {
    const onValueChange = vi.fn()
    render(
      <SteppedSlider
        aria-label="Effort"
        defaultValue={2}
        onValueChange={onValueChange}
        steps={4}
      />
    )
    const thumb = screen.getByRole("slider", { name: "Effort" })

    fireEvent.keyDown(thumb, { key: "ArrowRight" })

    expect(onValueChange).toHaveBeenCalledWith(3)
    expect(thumb).toHaveAttribute("aria-valuenow", "3")
  })

  it("follows the inherited direction", () => {
    const onValueChange = vi.fn()
    render(
      <div dir="rtl">
        <SteppedSlider
          aria-label="Effort"
          defaultValue={2}
          onValueChange={onValueChange}
          steps={4}
        />
      </div>
    )
    const thumb = screen.getByRole("slider", { name: "Effort" })

    expect(thumb.closest('[data-slot="stepped-slider"]')).toHaveAttribute("dir", "rtl")
    fireEvent.keyDown(thumb, { key: "ArrowLeft" })
    expect(onValueChange).toHaveBeenCalledWith(3)
  })

  it("keeps a controlled value in range and names it", () => {
    render(
      <SteppedSlider
        aria-label="Effort"
        ariaValueText={(step, steps) => `Step ${step} of ${steps}`}
        steps={3}
        value={9}
      />
    )

    expect(screen.getByRole("slider", { name: "Effort" })).toHaveAttribute(
      "aria-valuetext",
      "Step 3 of 3"
    )
  })

  it("shows end labels without adding them to the accessible name", () => {
    const { container } = render(
      <SteppedSlider aria-label="Effort" endLabel="Smarter" startLabel="Faster" steps={5} />
    )
    const labels = container.querySelector('[data-slot="stepped-slider-labels"]')

    expect(labels).toHaveAttribute("aria-hidden", "true")
    expect(labels).toHaveTextContent("FasterSmarter")
  })

  it("marks the whole control disabled", () => {
    const { container } = render(
      <SteppedSlider aria-label="Effort" disabled steps={5} />
    )

    expect(container.querySelector('[data-slot="stepped-slider"]')).toHaveAttribute(
      "data-disabled"
    )
    expect(screen.getByRole("slider", { name: "Effort" })).toHaveAttribute(
      "data-disabled"
    )
  })
})

describe("Scrubber", () => {
  it("uses a text label as the accessible name and shows a percentage", () => {
    render(<Scrubber defaultValue={50} label="Brightness" />)

    expect(screen.getByRole("slider", { name: "Brightness" })).toHaveAttribute(
      "aria-valuenow",
      "50"
    )
    expect(screen.getByText("50%")).toBeInTheDocument()
  })

  it("updates the shown value with the keyboard", () => {
    const onValueChange = vi.fn()
    render(
      <Scrubber
        defaultValue={50}
        label="Brightness"
        onValueChange={onValueChange}
        step={5}
      />
    )

    fireEvent.keyDown(screen.getByRole("slider", { name: "Brightness" }), {
      key: "ArrowRight",
    })

    expect(onValueChange).toHaveBeenCalledWith(55)
    expect(screen.getByText("55%")).toBeInTheDocument()
  })

  it("formats the value against its own range", () => {
    render(<Scrubber defaultValue={50} label="Volume" max={200} />)

    expect(screen.getByText("25%")).toBeInTheDocument()
  })

  it("accepts a custom value format", () => {
    render(
      <Scrubber
        defaultValue={3}
        formatValue={(value) => `${value}s`}
        label="Delay"
        max={10}
      />
    )

    expect(screen.getByText("3s")).toBeInTheDocument()
  })

  it("can hide the value and the handle", () => {
    const { container } = render(
      <Scrubber defaultValue={40} label="Brightness" showHandle={false} showValue={false} />
    )

    expect(container.querySelector('[data-slot="scrubber-value"]')).toBeNull()
    expect(screen.getByRole("slider", { name: "Brightness" })).toHaveAttribute(
      "data-handle",
      "hidden"
    )
  })

  it("draws one tick per step up to 10 steps, otherwise one every 10%", () => {
    const { container, rerender } = render(
      <Scrubber defaultValue={2} label="Rating" max={4} />
    )
    const positions = () =>
      [...container.querySelectorAll<HTMLElement>('[data-slot="scrubber-tick"]')].map(
        (tick) => tick.style.insetInlineStart
      )

    expect(positions()).toEqual(["25%", "50%", "75%"])

    rerender(<Scrubber defaultValue={2} label="Rating" max={100} />)
    expect(positions()).toHaveLength(9)
    expect(positions()[0]).toBe("10%")

    rerender(<Scrubber defaultValue={2} label="Rating" max={100} showTicks={false} />)
    expect(container.querySelector('[data-slot="scrubber-ticks"]')).toBeNull()
  })

  it("opens a value field on Enter and commits the typed value to the step", () => {
    const onValueCommit = vi.fn()
    render(
      <Scrubber
        defaultValue={40}
        label="Brightness"
        onValueCommit={onValueCommit}
        step={5}
      />
    )

    fireEvent.keyDown(screen.getByRole("slider", { name: "Brightness" }), { key: "Enter" })
    const input = screen.getByRole("textbox", { name: "Brightness value" })
    expect(input).toHaveValue("40")

    fireEvent.change(input, { target: { value: "63" } })
    fireEvent.keyDown(input, { key: "Enter" })

    expect(onValueCommit).toHaveBeenCalledWith(65)
    expect(screen.queryByRole("textbox")).toBeNull()
    expect(screen.getByRole("slider", { name: "Brightness" })).toHaveAttribute(
      "aria-valuenow",
      "65"
    )
  })

  it("clamps a typed value and drops it on Escape", () => {
    render(<Scrubber defaultValue={40} label="Brightness" />)
    const slider = screen.getByRole("slider", { name: "Brightness" })

    fireEvent.keyDown(slider, { key: "Enter" })
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "250" } })
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Escape" })
    expect(slider).toHaveAttribute("aria-valuenow", "40")

    fireEvent.keyDown(slider, { key: "Enter" })
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "250" } })
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter" })
    expect(slider).toHaveAttribute("aria-valuenow", "100")
  })

  it("keeps the value read-only when editableValue is false", () => {
    render(<Scrubber defaultValue={40} editableValue={false} label="Brightness" />)

    fireEvent.keyDown(screen.getByRole("slider", { name: "Brightness" }), { key: "Enter" })

    expect(screen.queryByRole("textbox")).toBeNull()
  })

  it("reports its size and tone", () => {
    const { container } = render(
      <Scrubber label="Brightness" size="sm" tone="brand" />
    )
    const root = container.querySelector('[data-slot="scrubber"]')

    expect(root).toHaveAttribute("data-size", "sm")
    expect(root).toHaveAttribute("data-tone", "brand")
  })
})
