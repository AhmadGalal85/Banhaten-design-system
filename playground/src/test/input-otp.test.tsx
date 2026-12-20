import * as React from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test, vi } from "vitest"

import { InputOTP, arabicInputOTPMessages } from "@/components/ui/input-otp"

test.each(["123456", "١٢٣٤٥٦", "۱۲۳۴۵۶"])("InputOTP preserves %s through typing, completion and submission", (code) => {
  const onComplete = vi.fn()
  const form = React.createRef<HTMLFormElement>()
  render(
    <form ref={form}>
      <InputOTP name="code" dir="rtl" label="رمز التحقق" messages={arabicInputOTPMessages} onComplete={onComplete} />
    </form>
  )
  const slots = screen.getAllByRole("textbox")
  slots[0]!.focus()
  slots.forEach((slot, index) => {
    expect(slot).toHaveFocus()
    expect(slot).toHaveAccessibleName(`رمز التحقق، الخانة ${index + 1} من 6`)
    fireEvent.change(slot, { target: { value: code[index] } })
    expect(slot).toHaveValue(code[index])
  })
  expect(onComplete).toHaveBeenCalledExactlyOnceWith(code)
  expect(form.current!.checkValidity()).toBe(true)
  expect(new FormData(form.current!).get("code")).toBe(code)
})

test("InputOTP completes a mixed-digit paste only after an invalid slot is corrected", () => {
  const onComplete = vi.fn()
  const onValueChange = vi.fn()
  render(<InputOTP dir="rtl" onComplete={onComplete} onValueChange={onValueChange} />)
  const first = screen.getByRole("textbox", { name: "One-time code character 1 of 6" })
  const last = screen.getByRole("textbox", { name: "One-time code character 6 of 6" })
  fireEvent.paste(first, { clipboardData: { getData: () => "١٢ ۳۴ 5x" } })
  expect(onValueChange).toHaveBeenLastCalledWith("١٢۳۴5x")
  expect(last).toBeInvalid()
  expect(screen.getByRole("group")).not.toHaveAttribute("data-complete")
  expect(onComplete).not.toHaveBeenCalled()

  fireEvent.paste(first, { clipboardData: { getData: () => "١٢ ۳۴ 5٦" } })
  expect(last).toBeValid()
  expect(screen.getByRole("group")).toHaveAttribute("data-complete", "true")
  expect(onComplete).toHaveBeenCalledExactlyOnceWith("١٢۳۴5٦")
})

test("custom patterns apply per slot on paste and override the default digits", () => {
  const onComplete = vi.fn()
  render(<InputOTP length={3} pattern="[A-Z]" onComplete={onComplete} />)
  const first = screen.getAllByRole("textbox")[0]!
  fireEvent.paste(first, { clipboardData: { getData: () => "١٢٣" } })
  expect(first).toBeInvalid()
  expect(onComplete).not.toHaveBeenCalled()
  fireEvent.paste(first, { clipboardData: { getData: () => "ABC" } })
  expect(first).toBeValid()
  expect(onComplete).toHaveBeenCalledExactlyOnceWith("ABC")
})
