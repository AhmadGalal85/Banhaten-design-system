import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ShimmerText } from "@/components/ui/shimmer-text"
import { ThinkingState } from "@/components/ui/thinking-state"

describe("ThinkingState", () => {
  it("announces a shimmering status label and stops the sweep when done", () => {
    const { rerender } = render(<ThinkingState />)

    const status = screen.getByRole("status")
    expect(status).toHaveTextContent("Thinking")
    expect(status).toHaveAttribute("data-state", "thinking")
    expect(status.querySelector('[data-slot="shimmer-text"]')).toHaveAttribute(
      "data-animated",
      "true"
    )

    rerender(<ThinkingState status="done">Thought</ThinkingState>)
    expect(screen.getByRole("status")).toHaveAttribute("data-state", "done")
    expect(screen.getByText("Thought")).toHaveAttribute("data-animated", "false")
  })
})

describe("ShimmerText", () => {
  it("exposes a tone", () => {
    render(<ShimmerText tone="default">billing.ts</ShimmerText>)
    expect(screen.getByText("billing.ts")).toHaveAttribute("data-tone", "default")
  })

  it("keeps the shimmer slot when a consumer passes its own data-slot", () => {
    render(<ShimmerText data-slot="custom-hook">Reading</ShimmerText>)
    expect(screen.getByText("Reading")).toHaveAttribute("data-slot", "shimmer-text")
  })
})
