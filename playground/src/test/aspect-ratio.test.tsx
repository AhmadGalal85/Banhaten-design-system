import * as React from "react"
import { render } from "@testing-library/react"
import { expect, it } from "vitest"

import { AspectRatio } from "@/components/ui/aspect-ratio"

function getBox(container: HTMLElement) {
  return container.querySelector<HTMLElement>('[data-slot="aspect-ratio"]')!
}

it("renders one box, with no sizing wrapper around it", () => {
  const { container } = render(
    <AspectRatio ratio={16 / 9}>
      <img alt="Cover" src="/cover.jpg" />
    </AspectRatio>
  )

  const box = getBox(container)
  expect(box.tagName).toBe("DIV")
  expect(box.parentElement).toBe(container)
  expect(box.firstElementChild?.tagName).toBe("IMG")
  expect(container.querySelector("[data-radix-aspect-ratio-wrapper]")).toBeNull()
})

it("sets the ratio with the CSS aspect-ratio property and defaults to 1", () => {
  const { container, rerender } = render(<AspectRatio ratio={4 / 3} />)

  expect(getBox(container).getAttribute("style")).toContain(
    `aspect-ratio: ${4 / 3}`
  )

  rerender(<AspectRatio />)
  expect(getBox(container).getAttribute("style")).toContain("aspect-ratio: 1")
})

it("is full width until a width class replaces it", () => {
  const { container, rerender } = render(<AspectRatio />)
  expect(getBox(container)).toHaveClass("w-full")

  rerender(<AspectRatio className="w-24 shrink-0" />)
  const box = getBox(container)
  expect(box).toHaveClass("w-24", "shrink-0")
  expect(box).not.toHaveClass("w-full")
})

it("fills the gaps in a responsive ratio so every breakpoint is set", () => {
  const { container } = render(
    <AspectRatio ratio={{ base: 1, md: 16 / 9 }} />
  )

  const box = getBox(container)
  expect(box.style.getPropertyValue("--aspect-ratio-base")).toBe("1")
  expect(box.style.getPropertyValue("--aspect-ratio-sm")).toBe("1")
  expect(box.style.getPropertyValue("--aspect-ratio-md")).toBe(String(16 / 9))
  expect(box.style.getPropertyValue("--aspect-ratio-lg")).toBe(String(16 / 9))
  expect(box.style.getPropertyValue("--aspect-ratio-2xl")).toBe(String(16 / 9))
  expect(box).toHaveClass("[aspect-ratio:var(--aspect-ratio-base)]")
  expect(box).toHaveClass("md:[aspect-ratio:var(--aspect-ratio-md,var(--aspect-ratio-base))]")
  // The variables drive the ratio, not an inline aspect-ratio.
  expect(box.getAttribute("style")).not.toMatch(/(^|[;\s])aspect-ratio:/)
})

it("lets a style prop override the ratio and keeps other styles", () => {
  const { container } = render(
    <AspectRatio ratio={2} style={{ maxHeight: 200 }} />
  )

  const style = getBox(container).getAttribute("style")
  expect(style).toContain("aspect-ratio: 2")
  expect(style).toContain("max-height: 200px")
})

it("renders the child as the box with asChild and forwards the ref", () => {
  const ref = React.createRef<HTMLDivElement>()
  const { container } = render(
    <AspectRatio asChild ratio={1} ref={ref}>
      <img alt="Avatar" src="/avatar.jpg" />
    </AspectRatio>
  )

  const box = getBox(container)
  expect(box.tagName).toBe("IMG")
  expect(ref.current).toBe(box)
  expect(box.getAttribute("style")).toContain("aspect-ratio: 1")
  expect(container.querySelectorAll("img")).toHaveLength(1)
})
