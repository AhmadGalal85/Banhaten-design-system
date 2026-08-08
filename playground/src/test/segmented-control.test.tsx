import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it, vi } from "vitest"

import {
  SegmentedControl,
  SegmentedControlItem,
  SegmentedControlLabel,
} from "@/components/ui/segmented-control"

it("provides a content-width single-selection control with a static label", () => {
  const onValueChange = vi.fn()
  const { container } = render(
    <SegmentedControl
      aria-label="Cards per row"
      defaultValue="4"
      density="default"
      onValueChange={onValueChange}
    >
      <SegmentedControlLabel>Cards / row</SegmentedControlLabel>
      <SegmentedControlItem value="3">3</SegmentedControlItem>
      <SegmentedControlItem value="4">4</SegmentedControlItem>
    </SegmentedControl>
  )

  const group = screen.getByRole("group", { name: "Cards per row" })
  expect(group).toHaveAttribute("data-density", "default")
  expect(group).toHaveAttribute("data-item-width", "content")
  expect(container.querySelector('[data-slot="segmented-control-label"]')).not.toHaveAttribute(
    "role",
    "button"
  )
  expect(screen.getByRole("button", { name: "4" })).toHaveAttribute(
    "aria-pressed",
    "true"
  )

  fireEvent.click(screen.getByRole("button", { name: "3" }))
  expect(onValueChange).toHaveBeenCalledWith("3")
  expect(screen.getByRole("button", { name: "3" })).toHaveAttribute(
    "aria-pressed",
    "true"
  )
})
