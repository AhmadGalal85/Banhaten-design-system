import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Slider } from "@/components/ui/slider"

it("follows an inherited right-to-left direction for left and right arrows", () => {
  render(
    <div dir="rtl">
      <Slider aria-label="Volume" defaultValue={[50]} max={100} step={1} />
    </div>
  )

  // In RTL the fill grows from the right, so ArrowLeft raises the value.
  const thumb = screen.getByRole("slider")
  thumb.focus()
  fireEvent.keyDown(thumb, { key: "ArrowLeft" })
  expect(thumb).toHaveAttribute("aria-valuenow", "51")

  fireEvent.keyDown(thumb, { key: "ArrowRight" })
  expect(thumb).toHaveAttribute("aria-valuenow", "50")
})
