import { render } from "@testing-library/react"
import { expect, it } from "vitest"

import { Card, CardSurface } from "@/components/ui/card"

it("gives CardSurface the comfortable radius token", () => {
  const { container } = render(
    <CardSurface size="comfortable">
      <h2>Position details</h2>
    </CardSurface>
  )

  const surface = container.querySelector('[data-slot="card-surface"]')
  expect(surface).toHaveAttribute("data-size", "comfortable")
  expect(surface?.className).toContain("[--bh-card-radius:var(--bh-card-comfortable-radius)]")
  expect(surface?.className).not.toContain("[--bh-card-radius:var(--bh-radius-3xl-16)]")
})

it("keeps the library radius by default", () => {
  const { container } = render(<CardSurface>Content</CardSurface>)

  const surface = container.querySelector('[data-slot="card-surface"]')
  expect(surface).toHaveAttribute("data-size", "default")
  expect(surface?.className).toContain("[--bh-card-radius:var(--bh-radius-3xl-16)]")
})

it("passes the size through Card", () => {
  const { container } = render(<Card size="comfortable" title="Plan review" />)

  const card = container.querySelector('[data-slot="card"]')
  expect(card).toHaveAttribute("data-size", "comfortable")
  expect(card?.className).toContain("[--bh-card-radius:var(--bh-card-comfortable-radius)]")
})
