import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { ThinkingReasoning } from "@/components/ui/thinking-reasoning"

import { stubReasoningLayout } from "./helpers"

afterEach(() => {
  vi.useRealTimers()
})

const steps = ["Reading the request.", "Locating the verify call."]

describe("ThinkingReasoning", () => {
  it("locks the header while thinking and folds into a toggleable summary when done", () => {
    const { rerender } = render(<ThinkingReasoning status="thinking" steps={steps} />)

    const trigger = screen.getByRole("button")
    expect(trigger).toBeDisabled()
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(trigger).toHaveTextContent("Thinking…")
    expect(screen.getAllByText(/Reading the request|Locating the verify/)).toHaveLength(2)

    rerender(<ThinkingReasoning duration={5} status="done" steps={steps} />)
    // Named by the summary it shows, so the visible words are the name.
    const summary = screen.getByRole("button", { name: "Thought for 5s" })
    expect(summary).toBeEnabled()
    expect(summary).toHaveAttribute("aria-expanded", "false")

    fireEvent.click(summary)
    expect(summary).toHaveAttribute("aria-expanded", "true")
  })

  it("shimmers the header only while thinking", () => {
    const { container, rerender } = render(<ThinkingReasoning status="thinking" steps={steps} />)
    const shimmer = () =>
      container.querySelector(
        '[data-slot="thinking-reasoning-label"] [data-slot="shimmer-text"][data-animated="true"]'
      )
    expect(shimmer()).toBeInTheDocument()

    rerender(<ThinkingReasoning duration={2} status="done" steps={steps} />)
    expect(shimmer()).toBeNull()
  })

  it("measures how long it thought when no duration is given", () => {
    vi.useFakeTimers()
    const { rerender } = render(<ThinkingReasoning status="thinking" steps={steps} />)
    act(() => {
      vi.advanceTimersByTime(4200)
    })

    rerender(<ThinkingReasoning status="done" steps={steps} />)
    expect(screen.getByRole("button", { name: "Thought for 4s" })).toBeInTheDocument()
  })

  it("shows the verb alone when a finished block has no duration to report", () => {
    render(<ThinkingReasoning status="done" steps={["Done."]} />)
    expect(screen.getByRole("button", { name: "Thought" })).toHaveTextContent(/^Thought$/)
  })

  it("leaves a controlled fold to its parent", () => {
    const onOpenChange = vi.fn()
    const { rerender } = render(
      <ThinkingReasoning duration={2} onOpenChange={onOpenChange} open={false} status="done" steps={steps} />
    )
    const summary = screen.getByRole("button", { name: "Thought for 2s" })

    fireEvent.click(summary)
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(summary).toHaveAttribute("aria-expanded", "false")
    expect(screen.queryByText("Reading the request.")).toBeNull()

    rerender(<ThinkingReasoning duration={2} onOpenChange={onOpenChange} open status="done" steps={steps} />)
    expect(summary).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByText("Reading the request.")).toBeInTheDocument()
  })

  it("shows only the thinking header before the first step arrives", () => {
    const { container } = render(<ThinkingReasoning status="thinking" steps={[]} />)

    expect(screen.getByRole("button")).toHaveTextContent("Thinking…")
    expect(container.querySelectorAll('[data-slot="thinking-reasoning-step"]')).toHaveLength(0)
    expect(container.querySelector('[data-slot="thinking-reasoning-viewport"]')).toHaveStyle({
      height: "0px",
    })
  })

  it("accepts localized labels", () => {
    render(
      <ThinkingReasoning
        duration={3}
        labels={{ duration: (seconds) => ` لمدة ${seconds} ث`, thought: "فكّر" }}
        status="done"
        steps={steps}
      />
    )
    expect(screen.getByRole("button", { name: "فكّر لمدة 3 ث" })).toBeInTheDocument()
  })
})

describe("ThinkingReasoning height cap", () => {
  // Five 40px steps overflow a 120px cap that fades its edges over 24px.
  const fiveSteps = ["One", "Two", "Three", "Four", "Five"]
  let restoreLayout = () => {}

  beforeEach(() => {
    restoreLayout = stubReasoningLayout({ fade: 24, maxHeight: 120, stepHeight: 40 })
  })

  afterEach(() => {
    restoreLayout()
  })

  const parts = (container: HTMLElement) => ({
    stream: container.querySelector<HTMLElement>('[data-slot="thinking-reasoning-stream"]')!,
    viewport: container.querySelector<HTMLElement>('[data-slot="thinking-reasoning-viewport"]')!,
  })

  it("grows with its steps until capped, then keeps the newest step above the fade", () => {
    const { container, rerender } = render(
      <ThinkingReasoning status="thinking" steps={fiveSteps.slice(0, 2)} />
    )
    const { stream, viewport } = parts(container)
    expect(viewport).toHaveStyle({ height: "80px" })
    expect(viewport).toHaveAttribute("data-capped", "false")
    expect(viewport).toHaveAttribute("data-fade-bottom", "false")
    expect(stream).toHaveStyle({ transform: "translateY(0px)" })

    rerender(<ThinkingReasoning status="thinking" steps={fiveSteps} />)
    expect(viewport).toHaveStyle({ height: "120px" })
    expect(viewport).toHaveAttribute("data-capped", "true")
    expect(viewport).toHaveAttribute("data-fade-top", "true")
    expect(viewport).toHaveAttribute("data-fade-bottom", "true")
    // 200px of steps in a 120px window: the last step ends where the fade starts.
    expect(stream).toHaveStyle({ transform: "translateY(-104px)" })
  })

  it("scrolls from the top once unfolded and fades only the edges with more to read", () => {
    const { container } = render(<ThinkingReasoning duration={3} status="done" steps={fiveSteps} />)
    fireEvent.click(screen.getByRole("button", { name: "Thought for 3s" }))
    const { stream, viewport } = parts(container)

    expect(viewport).toHaveAttribute("data-scrollable", "true")
    expect(viewport).toHaveAttribute("tabindex", "0")
    expect(viewport).toHaveStyle({ height: "120px" })
    expect(stream).toHaveStyle({ transform: "translateY(0px)" })
    expect(viewport).toHaveAttribute("data-fade-top", "false")
    expect(viewport).toHaveAttribute("data-fade-bottom", "true")

    Object.defineProperty(viewport, "clientHeight", { configurable: true, value: 120 })
    Object.defineProperty(viewport, "scrollHeight", { configurable: true, value: 200 })
    Object.defineProperty(viewport, "scrollTop", { configurable: true, value: 80, writable: true })
    fireEvent.scroll(viewport)
    expect(viewport).toHaveAttribute("data-fade-top", "true")
    expect(viewport).toHaveAttribute("data-fade-bottom", "false")
  })
})
