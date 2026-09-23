import { act, render, screen } from "@testing-library/react"
import { createRef } from "react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { StreamingText } from "@/components/ui/streaming-text"

import { fakeFrames, mockReducedMotion, Typed } from "./helpers"

afterEach(() => {
  vi.useRealTimers()
})

const streamingRoot = (container: HTMLElement) =>
  container.querySelector<HTMLElement>('[data-slot="streaming-text"]')!

describe("StreamingText", () => {
  it("reports caller-driven streaming state and hides the caret on request", () => {
    const { container, rerender } = render(<StreamingText streaming text="Partial answer" />)

    const root = streamingRoot(container)
    expect(root).toHaveTextContent("Partial answer")
    expect(root).toHaveAttribute("data-state", "streaming")
    expect(root).toHaveAttribute("aria-busy", "true")
    expect(container.querySelector('[data-slot="streaming-text-caret"]')).toBeInTheDocument()

    rerender(<StreamingText caret={false} text="Full answer" />)
    expect(root).toHaveAttribute("data-state", "complete")
    expect(root).not.toHaveAttribute("aria-busy")
    expect(container.querySelector('[data-slot="streaming-text-caret"]')).toBeNull()
  })

  it("renders the given text as complete unless told it is streaming", () => {
    render(<StreamingText text="Done" />)
    expect(screen.getByText("Done")).toHaveAttribute("data-state", "complete")
  })

  it("forwards its ref to whichever element it renders", () => {
    const ref = createRef<HTMLSpanElement>()
    render(<StreamingText as="span" ref={ref} text="Inline" />)
    expect(ref.current?.tagName).toBe("SPAN")
  })
})

describe("useTypewriter", () => {
  it("reveals the text over frames and reports completion once", () => {
    fakeFrames()
    const onComplete = vi.fn()
    const { container } = render(<Typed onComplete={onComplete} speed={100} text="Hello world" />)
    const root = streamingRoot(container)
    expect(root).toHaveAttribute("data-state", "streaming")

    act(() => {
      vi.advanceTimersByTime(64)
    })
    const partial = root.textContent ?? ""
    expect(partial.length).toBeGreaterThan(0)
    expect(partial.length).toBeLessThan("Hello world".length)
    expect("Hello world".startsWith(partial)).toBe(true)
    expect(root).toHaveAttribute("aria-busy", "true")

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(root).toHaveTextContent("Hello world")
    expect(root).toHaveAttribute("data-state", "complete")
    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it("continues appended text from what is shown and restarts different text", () => {
    fakeFrames()
    const { container, rerender } = render(<Typed speed={100} text="Hello" />)
    const root = streamingRoot(container)
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(root.textContent).toBe("Hello")

    rerender(<Typed speed={100} text="Hello world" />)
    expect(root.textContent).toBe("Hello")
    act(() => {
      vi.advanceTimersByTime(48)
    })
    expect(root.textContent?.startsWith("Hello")).toBe(true)
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(root.textContent).toBe("Hello world")

    // Unrelated text never shows a stale prefix of the old one.
    rerender(<Typed speed={100} text="Goodbye" />)
    expect(root.textContent).toBe("")
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(root.textContent).toBe("Goodbye")
  })

  it("keeps its place when the speed changes mid-reveal", () => {
    fakeFrames()
    const text = "The migration touches three files."
    const onComplete = vi.fn()
    const { container, rerender } = render(<Typed onComplete={onComplete} speed={60} text={text} />)
    const root = streamingRoot(container)
    act(() => {
      vi.advanceTimersByTime(200)
    })
    const before = root.textContent ?? ""
    expect(before.length).toBeGreaterThan(0)

    rerender(<Typed onComplete={onComplete} speed={1200} text={text} />)
    expect(root.textContent).toBe(before)
    act(() => {
      vi.advanceTimersByTime(48)
    })
    expect(root.textContent?.startsWith(before)).toBe(true)
    expect(root.textContent!.length).toBeGreaterThan(before.length)

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(root.textContent).toBe(text)
    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it("replays from the start when its owner remounts", () => {
    fakeFrames()
    const { container, rerender } = render(<Typed key="first" speed={100} text="Hello" />)
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(streamingRoot(container).textContent).toBe("Hello")

    rerender(<Typed key="replay" speed={100} text="Hello" />)
    expect(streamingRoot(container).textContent).toBe("")
    expect(streamingRoot(container)).toHaveAttribute("data-state", "streaming")
  })

  it("treats an empty response as complete and still reports it", () => {
    const onComplete = vi.fn()
    const { container } = render(<Typed onComplete={onComplete} text="" />)

    expect(streamingRoot(container)).toHaveAttribute("data-state", "complete")
    expect(streamingRoot(container)).not.toHaveAttribute("aria-busy")
    expect(onComplete).toHaveBeenCalledTimes(1)
  })
})

describe("useTypewriter under reduced motion", () => {
  let motion: ReturnType<typeof mockReducedMotion> | undefined

  afterEach(() => {
    motion?.restore()
  })

  it("reports completion once for each text", () => {
    motion = mockReducedMotion(true)
    const onComplete = vi.fn()
    const { rerender } = render(<Typed onComplete={onComplete} text="Done" />)

    expect(screen.getByText("Done")).toHaveAttribute("data-state", "complete")
    expect(onComplete).toHaveBeenCalledTimes(1)

    rerender(<Typed onComplete={onComplete} speed={50} text="Done" />)
    expect(onComplete).toHaveBeenCalledTimes(1)

    rerender(<Typed onComplete={onComplete} text="Done again" />)
    expect(onComplete).toHaveBeenCalledTimes(2)
  })

  it("finishes the reveal at once when reduced motion turns on mid-stream", () => {
    motion = mockReducedMotion(false)
    const onComplete = vi.fn()
    const { container } = render(<Typed onComplete={onComplete} text="A long streamed answer" />)
    const root = streamingRoot(container)
    expect(root).toHaveAttribute("data-state", "streaming")

    motion.set(true)
    expect(root).toHaveAttribute("data-state", "complete")
    expect(root).toHaveTextContent("A long streamed answer")
    expect(onComplete).toHaveBeenCalledTimes(1)
  })
})
