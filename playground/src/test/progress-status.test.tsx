import { render } from "@testing-library/react"
import { expect, it } from "vitest"

import { Progress } from "@/components/ui/progress"

function indicatorOf(container: HTMLElement) {
  return container.querySelector('[data-slot="progress-indicator"]')
}

it("renders the library indicator icons for each status", () => {
  const { container, rerender } = render(<Progress label="Upload" status="loading" value={40} />)
  expect(indicatorOf(container)?.querySelector('[data-slot="progress-indicator-spinner"]')).toBeTruthy()

  rerender(<Progress label="Upload" status="completed" value={100} />)
  expect(container.querySelector('[data-slot="progress"]')).toHaveAttribute("data-status", "completed")
  expect(indicatorOf(container)?.querySelector('[data-slot="progress-indicator-icon"]')).toHaveClass(
    "text-[var(--bh-content-success-default)]"
  )

  rerender(<Progress label="Upload" status="error" value={40} />)
  expect(indicatorOf(container)?.querySelector('[data-slot="progress-indicator-icon"]')).toHaveClass(
    "text-[var(--bh-content-danger-default)]"
  )
})

it("keeps showSpinner working as the loading status", () => {
  const { container } = render(<Progress label="Upload" showSpinner value={40} />)
  expect(container.querySelector('[data-slot="progress"]')).toHaveAttribute("data-status", "loading")
  expect(container.querySelector('[data-slot="progress-indicator-spinner"]')).toBeTruthy()
})

it("renders a custom status icon in place of the status icon", () => {
  const { container } = render(
    <Progress label="Upload" status="error" statusIcon={<svg data-testid="custom" />} value={40} />
  )
  const icon = container.querySelector('[data-slot="progress-indicator-icon"]')
  expect(icon?.querySelector('[data-testid="custom"]')).toBeTruthy()
})

it("turns the helper text danger for errors or when asked", () => {
  const { container, rerender } = render(
    <Progress helperText="Upload failed" label="Upload" status="error" value={40} />
  )
  const helper = () => container.querySelector('[data-slot="progress-helper-text"]')
  expect(helper()).toHaveAttribute("data-tone", "danger")
  expect(helper()).toHaveClass("text-[var(--bh-content-danger-default)]")

  rerender(<Progress helperText="Almost there" label="Upload" value={40} />)
  expect(helper()).toHaveAttribute("data-tone", "default")

  rerender(<Progress helperText="Check the file" helperTone="danger" label="Upload" value={40} />)
  expect(helper()).toHaveAttribute("data-tone", "danger")
})
