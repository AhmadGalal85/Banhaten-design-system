import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  type TooltipPointerPosition,
  type TooltipTrackCursor,
} from "@/components/ui/tooltip"

// jsdom has no layout. A 400 x 40 trigger, a 100 x 30 tooltip and a 10px pointer that starts 12px in.
let triggerTop = 300

beforeEach(() => {
  triggerTop = 300
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(100)
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(30)
  vi.spyOn(document.documentElement, "clientWidth", "get").mockReturnValue(1000)
  vi.spyOn(document.documentElement, "clientHeight", "get").mockReturnValue(800)
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(
    function (this: Element) {
      if (this.matches("button")) return new DOMRect(200, triggerTop, 400, 40)
      if (this.matches('[data-slot="tooltip-pointer"]')) return new DOMRect(12, 0, 10, 10)
      return new DOMRect(0, 0, 100, 30)
    }
  )
})

afterEach(() => {
  vi.restoreAllMocks()
})

async function hoverAt(
  x: number,
  y: number,
  options: { pointerPosition?: TooltipPointerPosition; trackCursor?: TooltipTrackCursor }
) {
  render(
    <TooltipProvider delayDuration={0}>
      <Tooltip trackCursor={options.trackCursor}>
        <TooltipTrigger>Parcel</TooltipTrigger>
        <TooltipContent pointerPosition={options.pointerPosition} showShortcut={false}>
          Out for delivery
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
  fireEvent(
    screen.getByRole("button"),
    new MouseEvent("pointermove", { bubbles: true, clientX: x, clientY: y })
  )

  return waitFor(() => {
    const content = document.querySelector<HTMLElement>('[data-slot="tooltip-content"]')!
    // Radix keeps it off the page with a percentage until it has a place.
    const place = content.parentElement!.style.transform.match(
      /^translate\(([\d.-]+)px, ([\d.-]+)px\)$/
    )!
    return { content, left: Number(place[1]), top: Number(place[2]) }
  })
}

test("stays at the trigger by default and keeps its pointer", async () => {
  const { content, left } = await hoverAt(500, 320, {})

  expect(left).toBe(200)
  expect(content).toHaveAttribute("data-side", "bottom")
  expect(content).toHaveAttribute("data-pointer-position", "top-left")
  expect(content).not.toHaveAttribute("data-track-cursor")
})

test("sits centered above the cursor without a pointer while it follows", async () => {
  const { content, left, top } = await hoverAt(500, 320, { trackCursor: "both" })

  expect({ left, top }).toEqual({ left: 450, top: 320 - 6 - 30 })
  expect(content).toHaveAttribute("data-pointer-position", "none")
  expect(content.style.pointerEvents).toBe("none")
})

test("lines its pointer up with the cursor", async () => {
  const { left, top } = await hoverAt(500, 320, {
    pointerPosition: "bottom-left",
    trackCursor: "x",
  })

  // The tip is 17px into the tooltip, and x leaves the height to the trigger.
  expect({ left, top }).toEqual({ left: 483, top: 300 - 7 - 30 })
})

test("turns its pointer around when it flips below the cursor", async () => {
  triggerTop = 0
  const { content, top } = await hoverAt(500, 20, {
    pointerPosition: "bottom-left",
    trackCursor: "both",
  })

  expect(content).toHaveAttribute("data-side", "bottom")
  expect(content).toHaveAttribute("data-pointer-position", "top-left")
  expect(top).toBe(20 + 7 + 12)
})
