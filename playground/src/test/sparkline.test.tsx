import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Sparkline } from "@/components/ui/sparkline"

const numbers = (path: string | null | undefined) => (path ?? "").match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? []

describe("Sparkline", () => {
  it("is decorative by default, in brand, with an area fade from the chart area opacity", () => {
    const { container } = render(<Sparkline data={[1, 3, 2, 5]} />)

    const svg = container.querySelector('[data-slot="sparkline"]')
    expect(svg).toHaveAttribute("aria-hidden", "true")
    expect(svg).not.toHaveAttribute("role")
    expect(svg).toHaveAttribute("data-color", "brand")
    expect(svg).toHaveAttribute("viewBox", "0 0 96 28")
    expect(svg?.getAttribute("class")).toContain("text-[var(--bh-chart-categorical-brand)]")
    expect(svg?.getAttribute("class")).toContain("rtl:-scale-x-100")

    const stops = container.querySelectorAll("stop")
    expect(stops[0].getAttribute("class")).toContain("[stop-opacity:var(--bh-chart-area-opacity)]")
    expect(stops[1]).toHaveAttribute("stop-opacity", "0")

    const gradientId = container.querySelector("linearGradient")?.getAttribute("id")
    expect(gradientId).toMatch(/^sparkline-[A-Za-z0-9_-]+$/)
    expect(container.querySelector('[data-slot="sparkline-area"]')).toHaveAttribute("fill", `url(#${gradientId})`)

    const line = container.querySelector('[data-slot="sparkline-line"]')
    expect(line).toHaveAttribute("stroke-linecap", "round")
    expect(line?.getAttribute("class")).toContain("[stroke-width:var(--bh-icon-stroke-200)]")
  })

  it("is a named image when it has a label", () => {
    const { getByRole } = render(<Sparkline color="neutral" data={[1, 2]} label="Revenue, rising" />)

    const svg = getByRole("img", { name: "Revenue, rising" })
    expect(svg).not.toHaveAttribute("aria-hidden")
    expect(svg.getAttribute("class")).toContain("text-[var(--bh-chart-neutral-default)]")
  })

  it("keeps the curve inside the plotted range", () => {
    const { container } = render(<Sparkline area={false} data={[0, 10, 0, 10, 0]} height={40} strokeWidth={2} width={100} />)

    expect(container.querySelector('[data-slot="sparkline-area"]')).toBeNull()
    const values = numbers(container.querySelector('[data-slot="sparkline-line"]')?.getAttribute("d"))
    const ys = values.filter((_, index) => index % 2 === 1)
    expect(Math.min(...ys)).toBe(2)
    expect(Math.max(...ys)).toBe(32)
  })

  it("draws a flat centered line for no data, one value, or equal values", () => {
    for (const data of [[], [4], [3, 3, 3]]) {
      const { container, unmount } = render(<Sparkline data={data} />)
      const values = numbers(container.querySelector('[data-slot="sparkline-line"]')?.getAttribute("d"))
      expect(values.filter((_, index) => index % 2 === 1).every((y) => y === 14)).toBe(true)
      unmount()
    }
  })
})
