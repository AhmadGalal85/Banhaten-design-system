import { render } from "@testing-library/react"
import { expect, it } from "vitest"

import { inertProps } from "@/lib/inert-props"

it("keeps a preview inert until it becomes the live copy", () => {
  const { container, rerender } = render(<div {...inertProps}>Preview</div>)
  expect(container.firstChild).toHaveAttribute("inert", "")
  rerender(<div>Live</div>)
  expect(container.firstChild).not.toHaveAttribute("inert")
})
