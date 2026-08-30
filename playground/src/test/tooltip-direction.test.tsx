import { render } from "@testing-library/react"
import { expect, test } from "vitest"

import { TooltipShortcut } from "@/components/ui/tooltip"

test("keeps tooltip shortcut glyphs left-to-right inside RTL content", () => {
  const { container, rerender } = render(
    <div dir="rtl">
      <TooltipShortcut>⌘B</TooltipShortcut>
    </div>
  )

  const shortcut = container.querySelector('[data-slot="tooltip-shortcut"]')
  expect(shortcut).toHaveAttribute("dir", "ltr")
  expect(shortcut).toHaveTextContent("⌘B")

  rerender(
    <div dir="rtl">
      <TooltipShortcut dir="auto">اختصار</TooltipShortcut>
    </div>
  )

  expect(container.querySelector('[data-slot="tooltip-shortcut"]')).toHaveAttribute(
    "dir",
    "auto"
  )
})
