import * as React from "react"
import { act, fireEvent, render, screen } from "@testing-library/react"
import { expect, test, vi } from "vitest"

import { Input, type InputProps } from "@/components/ui/input"

test.each(["quantity", "quantity-2", "quantity-compact"] as const)("%s steps an uncontrolled value and emits native input changes", (kind) => {
  const onChange = vi.fn()
  const onInput = vi.fn()
  const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
  const ref = React.createRef<HTMLInputElement>()
  const { container } = render(
    <form onSubmit={onSubmit}>
      <Input
        ref={ref}
        kind={kind}
        label="Items"
        quantityLabel="Items"
        name="items"
        defaultValue="2"
        onChange={(event) => onChange(event.currentTarget.value, event.target.name)}
        onInput={onInput}
      />
    </form>
  )
  const input = screen.getByRole("spinbutton", { name: "Items" })
  expect(ref.current).toBe(input)
  fireEvent.click(screen.getByRole("button", { name: "Increase Items" }))
  expect(input).toHaveValue(3)
  expect(onChange).toHaveBeenLastCalledWith("3", "items")
  expect(onInput).toHaveBeenCalledTimes(1)
  fireEvent.click(screen.getByRole("button", { name: "Decrease Items" }))
  expect(input).toHaveValue(2)
  fireEvent.input(input, { target: { value: "7" } })
  expect(onChange).toHaveBeenLastCalledWith("7", "items")
  fireEvent.click(screen.getByRole("button", { name: "Increase Items" }))
  expect(input).toHaveValue(8)
  expect(onChange).toHaveBeenCalledTimes(4)
  expect(new FormData(container.querySelector("form")!).get("items")).toBe("8")
  expect(onSubmit).not.toHaveBeenCalled()
  act(() => container.querySelector("form")!.reset())
  expect(input).toHaveValue(2)
})

test("plus and minus quantity kinds center the number, and compact hugs it without dividers", () => {
  const { container, rerender } = render(<Input kind="quantity" aria-label="Items" defaultValue="2" />)
  const surface = () => container.querySelector("[data-slot=input-surface]")!
  expect(screen.getByRole("spinbutton")).toHaveClass("text-center")
  expect(screen.getByRole("spinbutton")).not.toHaveClass("text-start")
  expect(surface()).toHaveClass("w-full")
  expect(screen.getByRole("button", { name: "Decrease" })).toHaveClass("border-e")
  rerender(<Input kind="quantity-compact" aria-label="Items" defaultValue="2" />)
  expect(screen.getByRole("spinbutton")).toHaveClass("text-center")
  expect(surface()).toHaveClass("w-fit")
  expect(surface()).not.toHaveClass("w-full")
  expect(screen.getByRole("button", { name: "Decrease" })).not.toHaveClass("border-e")
  expect(screen.getByRole("button", { name: "Increase" })).not.toHaveClass("border-s")
})

test("quantity-2 stacks the increase arrow over the decrease arrow and keeps the number at the start", () => {
  const { container } = render(<Input kind="quantity-2" aria-label="Seats" quantityLabel="seats" defaultValue="2" />)
  const stepper = container.querySelector("[data-slot=input-stepper]")!
  expect(stepper.previousElementSibling).toHaveAttribute("data-slot", "input-content")
  expect([...stepper.querySelectorAll("button")].map((button) => button.getAttribute("aria-label")))
    .toEqual(["Increase seats", "Decrease seats"])
  expect(screen.getAllByRole("button")).toHaveLength(2)
  expect(screen.getByRole("spinbutton")).toHaveClass("text-start")
  expect(screen.getByRole("spinbutton")).not.toHaveClass("text-center")
})

test("quantity buttons update a controlled value through onChange", () => {
  const onChange = vi.fn()
  function ControlledQuantity() {
    const [value, setValue] = React.useState("1")
    return (
      <Input kind="quantity" label="Items" value={value} onChange={(event) => {
        onChange(event.currentTarget.value)
        setValue(event.currentTarget.value)
      }} />
    )
  }
  render(<ControlledQuantity />)
  fireEvent.click(screen.getByRole("button", { name: "Increase" }))
  expect(screen.getByRole("spinbutton")).toHaveValue(2)
  expect(onChange).toHaveBeenCalledExactlyOnceWith("2")
})

test("a controlled quantity remains owned by its parent", () => {
  const onChange = vi.fn()
  render(<Input kind="quantity" aria-label="Items" value="5" onChange={(event) => onChange(event.currentTarget.value)} />)
  fireEvent.click(screen.getByRole("button", { name: "Increase" }))
  expect(onChange).toHaveBeenCalledExactlyOnceWith("6")
  expect(screen.getByRole("spinbutton")).toHaveValue(5)
})

test("quantity stepping respects decimal steps and bounds without redundant changes", () => {
  const onChange = vi.fn()
  render(<Input kind="quantity" aria-label="Amount" defaultValue="0.2" min="0.1" max="0.3" step="0.1" onChange={(event) => onChange(event.currentTarget.value)} />)
  const input = screen.getByRole("spinbutton")
  const increase = screen.getByRole("button", { name: "Increase" })
  const decrease = screen.getByRole("button", { name: "Decrease" })
  fireEvent.click(increase)
  expect(input).toHaveValue(0.3)
  fireEvent.click(increase)
  expect(onChange).toHaveBeenCalledTimes(1)
  fireEvent.click(decrease)
  fireEvent.click(decrease)
  expect(input).toHaveValue(0.1)
  fireEvent.click(decrease)
  expect(onChange.mock.calls.map(([value]) => value)).toEqual(["0.3", "0.2", "0.1"])
})

test("empty quantities and step=any have usable stepping defaults", () => {
  const { rerender } = render(<Input kind="quantity" aria-label="Amount" />)
  fireEvent.click(screen.getByRole("button", { name: "Increase" }))
  expect(screen.getByRole("spinbutton")).toHaveValue(1)
  rerender(<Input key="any" kind="quantity" aria-label="Amount" defaultValue="0.5" step="any" />)
  fireEvent.click(screen.getByRole("button", { name: "Increase" }))
  expect(screen.getByRole("spinbutton")).toHaveValue(1.5)
  expect(screen.getByRole("spinbutton")).toHaveAttribute("step", "any")
})

test.each([
  { disabled: true },
  { state: "disabled" },
  { readOnly: true },
] satisfies Partial<InputProps>[]) ("quantity buttons respect %j", (props) => {
  const onChange = vi.fn()
  const onClick = vi.fn()
  render(<Input kind="quantity" aria-label="Items" defaultValue="1" {...props}
    onChange={onChange} increaseButtonProps={{ disabled: false, onClick }} />)
  for (const button of screen.getAllByRole("button")) {
    expect(button).toBeDisabled()
    fireEvent.click(button)
  }
  expect(screen.getByRole("spinbutton")).toHaveValue(1)
  expect(onChange).not.toHaveBeenCalled()
  expect(onClick).not.toHaveBeenCalled()
})

test("quantity button props support localized labels, refs, and cancellation in RTL", () => {
  const onChange = vi.fn()
  const increaseRef = React.createRef<HTMLButtonElement>()
  render(<Input kind="quantity-2" dir="rtl" label="الكمية" defaultValue="1" onChange={onChange}
    decreaseButtonProps={{ "aria-label": "تقليل", disabled: true }}
    increaseButtonProps={{ ref: increaseRef, "aria-label": "زيادة", onClick: (event) => event.preventDefault() }} />)
  const increase = screen.getByRole("button", { name: "زيادة" })
  expect(increaseRef.current).toBe(increase)
  expect(screen.getByRole("button", { name: "تقليل" })).toBeDisabled()
  fireEvent.click(increase)
  expect(screen.getByRole("spinbutton")).toHaveValue(1)
  expect(onChange).not.toHaveBeenCalled()
})

test.each(["leading-button", "trailing-button", "leading-dropdown", "trailing-dropdown"] as const)("%s exposes native action and accessibility props without stealing focus", (kind) => {
  const onClick = vi.fn()
  const onParentClick = vi.fn()
  const onKeyDown = vi.fn()
  const ref = React.createRef<HTMLButtonElement>()
  render(<div onClick={onParentClick}>
    <Input kind={kind} label="Search" buttonLabel="Open" buttonProps={{
      ref, onClick, onKeyDown,
      "aria-label": "Open choices", "aria-haspopup": "listbox",
      "aria-expanded": true, "aria-controls": "choices",
    }} />
  </div>)
  const button = screen.getByRole("button", { name: "Open choices" })
  expect(ref.current).toBe(button)
  expect(button).toHaveAttribute("type", "button")
  expect(button).toHaveAttribute("aria-expanded", "true")
  expect(button).toHaveAttribute("aria-controls", "choices")
  expect(button).toHaveAttribute("aria-haspopup", "listbox")
  button.focus()
  fireEvent.keyDown(button, { key: "Enter" })
  expect(onKeyDown).toHaveBeenCalledTimes(1)
  fireEvent.click(button)
  expect(onClick).toHaveBeenCalledTimes(1)
  expect(onParentClick).toHaveBeenCalledTimes(1)
  expect(button).toHaveFocus()
})

test.each([true, false])("action buttons respect field and per-button disabling (%s)", (disabled) => {
  const onClick = vi.fn()
  render(<Input kind="trailing-button" label="Search" buttonLabel="Go" disabled={disabled}
    buttonProps={{ onClick, disabled: !disabled }} />)
  const button = screen.getByRole("button", { name: "Go" })
  expect(button).toBeDisabled()
  fireEvent.click(button)
  expect(onClick).not.toHaveBeenCalled()
})
