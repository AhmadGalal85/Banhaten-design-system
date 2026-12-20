import { render } from "@testing-library/react"
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest"

import { Confetti } from "@/components/ui/confetti"
import { mockReducedMotion } from "./ai/helpers"

describe("Confetti", () => {
  beforeAll(() => { vi.stubGlobal("Path2D", class {}) })
  afterAll(() => { vi.unstubAllGlobals() })

  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
      clearRect: vi.fn(),
      setTransform: vi.fn(),
    } as unknown as CanvasRenderingContext2D)
    vi.spyOn(window, "requestAnimationFrame").mockReturnValueOnce(1).mockReturnValue(2)
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {})
  })

  afterEach(() => { vi.restoreAllMocks() })

  it("cancels the previous burst on replay and the pending frame on unmount", () => {
    const { container, rerender, unmount } = render(<Confetti />)
    expect(container.querySelector("canvas[data-slot='confetti']")).toHaveAttribute("aria-hidden", "true")
    expect(window.requestAnimationFrame).toHaveBeenCalledOnce()

    rerender(<Confetti burst={2} />)
    expect(window.cancelAnimationFrame).toHaveBeenCalledWith(1)
    expect(window.requestAnimationFrame).toHaveBeenCalledTimes(2)

    unmount()
    expect(window.cancelAnimationFrame).toHaveBeenCalledWith(2)
  })

  it("does not schedule frames while idle or under external progress control", () => {
    const { rerender } = render(<Confetti burst={0} />)
    rerender(<Confetti progress={0} />)
    expect(window.requestAnimationFrame).not.toHaveBeenCalled()
  })

  it("suppresses automatic bursts when the user prefers reduced motion", () => {
    const motion = mockReducedMotion(true)
    try {
      render(<Confetti />)
      expect(window.requestAnimationFrame).not.toHaveBeenCalled()
    } finally {
      motion.restore()
    }
  })
})
