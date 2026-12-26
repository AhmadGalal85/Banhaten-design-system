import * as React from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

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
        (tick) => Number(/\* ([\d.]+)/.exec(tick.style.insetInlineStart)?.[1])
      )

    expect(positions()).toEqual([0.25, 0.5, 0.75])

    rerender(<Scrubber defaultValue={2} label="Rating" max={100} />)
    expect(positions()).toHaveLength(9)
    expect(positions()[0]).toBe(0.1)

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

describe("Scrubber dragging", () => {
  // jsdom has no layout: a 230px bar with a 30px minimum fill leaves 200px of travel,
  // and the handle sits 20px in at the minimum.
  const geometry = {
    "--bh-scrubber-fill-min": "30px",
    "--bh-scrubber-handle-gap": "8px",
    "--bh-scrubber-handle-width": "4px",
  } as React.CSSProperties
  const pointer = (type: string, node: Element, clientX: number) =>
    fireEvent(node, new MouseEvent(type, { bubbles: true, button: 0, cancelable: true, clientX }))
  const setup = (props: Partial<React.ComponentProps<typeof Scrubber>> = {}) => {
    const onValueChange = vi.fn()
    const onValueCommit = vi.fn()
    const { container } = render(
      <Scrubber
        defaultValue={50}
        onValueChange={onValueChange}
        onValueCommit={onValueCommit}
        step={10}
        style={geometry}
        {...props}
      />
    )
    return {
      onValueChange,
      onValueCommit,
      root: container.querySelector('[data-slot="scrubber"]') as HTMLElement,
    }
  }

  beforeEach(() => {
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(230)
    HTMLElement.prototype.setPointerCapture = vi.fn()
  })
  afterEach(() => {
    vi.restoreAllMocks()
    Reflect.deleteProperty(HTMLElement.prototype, "setPointerCapture")
  })

  it("keeps the value on press and moves it by the distance dragged", () => {
    const { onValueChange, onValueCommit, root } = setup()

    pointer("pointerdown", root, 10)
    expect(root).toHaveAttribute("data-pressed")
    expect(onValueChange).not.toHaveBeenCalled()

    pointer("pointermove", root, 18)
    expect(onValueChange).not.toHaveBeenCalled()
    pointer("pointermove", root, 22)
    expect(onValueChange).toHaveBeenLastCalledWith(60)
    pointer("pointermove", root, 50)
    expect(onValueChange).toHaveBeenLastCalledWith(70)
    expect(onValueCommit).not.toHaveBeenCalled()

    pointer("pointerup", root, 50)
    expect(onValueCommit).toHaveBeenCalledExactlyOnceWith(70)
    expect(root).not.toHaveAttribute("data-pressed")
  })

  it("moves to the pointer on a click", () => {
    const { onValueCommit, root } = setup()

    pointer("pointerdown", root, 180)
    pointer("pointerup", root, 180)

    expect(onValueCommit).toHaveBeenCalledExactlyOnceWith(80)
  })

  it("stretches past an end and settles on release", () => {
    const { onValueChange, root } = setup()

    pointer("pointerdown", root, 100)
    pointer("pointermove", root, 236)
    expect(onValueChange).toHaveBeenLastCalledWith(100)
    expect(root).toHaveAttribute("data-stretch")
    // 36px past the end gives half of the 12px maximum.
    expect(root.style.getPropertyValue("--bh-slider-stretch-end")).toBe("6px")
    expect(root.style.getPropertyValue("--bh-slider-stretch-start")).toBe("0px")

    pointer("pointerup", root, 236)
    expect(root).not.toHaveAttribute("data-stretch")
    expect(root.style.getPropertyValue("--bh-slider-stretch-end")).toBe("0px")
  })

  it("gives up keyboard focus styles when a drag starts", () => {
    const { root } = setup()
    const thumb = screen.getByRole("slider")
    thumb.focus()
    const matches = vi.spyOn(thumb, "matches").mockImplementation((selector) => selector === ":focus-visible")
    const blur = vi.spyOn(thumb, "blur")

    pointer("pointerdown", root, 100)

    expect(blur).toHaveBeenCalledOnce()
    expect(thumb).toHaveFocus()
    matches.mockRestore()
  })

  it("raises the value when dragged left in RTL", () => {
    const { onValueChange, root } = setup({ dir: "rtl" })

    pointer("pointerdown", root, 100)
    pointer("pointermove", root, 60)

    expect(onValueChange).toHaveBeenLastCalledWith(70)
  })

  it("glides between wide steps but tracks the pointer on fine ones", () => {
    const wide = setup()
    pointer("pointerdown", wide.root, 100)
    pointer("pointermove", wide.root, 140)
    expect(wide.root).toHaveAttribute("data-glide")

    const fine = setup({ step: 1 })
    pointer("pointerdown", fine.root, 100)
    pointer("pointermove", fine.root, 140)
    expect(fine.root).not.toHaveAttribute("data-glide")
    pointer("pointerup", fine.root, 140)
    expect(fine.root).toHaveAttribute("data-glide")
  })

  it("marks the ticks behind the fill", () => {
    const { root } = setup()

    expect(root.querySelectorAll('[data-slot="scrubber-tick"][data-passed]')).toHaveLength(5)
    expect(root.querySelectorAll('[data-slot="scrubber-tick"]:not([data-passed])')).toHaveLength(4)
  })
})
