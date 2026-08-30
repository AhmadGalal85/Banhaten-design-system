import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"

import { Input } from "@/components/ui/input"

test("Input keeps visual and assistive required states aligned", () => {
  const { container, rerender } = render(
    <Input isRequired label="Email address" />
  )
  const input = screen.getByRole("textbox", { name: "Email address" })

  expect(input).toHaveAttribute("aria-required", "true")
  expect(input).not.toHaveAttribute("required")
  expect(
    container.querySelector('[data-slot="input-label-required"]')
  ).toBeInTheDocument()

  rerender(<Input label="Email address" required />)

  expect(input).toHaveAttribute("aria-required", "true")
  expect(input).toHaveAttribute("required")
  expect(
    container.querySelector('[data-slot="input-label-required"]')
  ).toBeInTheDocument()

  rerender(<Input label="Email address" />)

  expect(input).not.toHaveAttribute("aria-required")
  expect(input).not.toHaveAttribute("required")
  expect(
    container.querySelector('[data-slot="input-label-required"]')
  ).not.toBeInTheDocument()

  rerender(
    <Input aria-label="Email address" hasLabel={false} isRequired />
  )

  expect(input).toHaveAttribute("aria-required", "true")
  expect(input).not.toHaveAttribute("required")
  expect(
    container.querySelector('[data-slot="input-label-required"]')
  ).not.toBeInTheDocument()
})
