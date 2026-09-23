import { act } from "@testing-library/react"
import { vi } from "vitest"

import { StreamingText, useTypewriter } from "@/components/ui/streaming-text"

/**
 * Stands in for the CSS motion jsdom never runs: elements matching `selector`
 * report one running animation that finishes when the test calls `finish`.
 */
export function simulateMotion(selector: string) {
  const pending = new Map<Element, () => void>()
  const original = Element.prototype.getAnimations
  Element.prototype.getAnimations = function (this: Element) {
    if (!this.matches(selector)) return []
    let finish = () => {}
    const finished = new Promise<void>((resolve) => {
      finish = resolve
    })
    pending.set(this, finish)
    return [{ effect: { getTiming: () => ({ iterations: 1 }) }, finished } as unknown as Animation]
  }
  return {
    finish: async (element: Element) => {
      await act(async () => pending.get(element)?.())
    },
    restore: () => {
      if (original) Element.prototype.getAnimations = original
      else Reflect.deleteProperty(Element.prototype, "getAnimations")
    },
  }
}

/** A promise the test settles itself, inside act, so React flushes in step. */
export function deferred<T>() {
  let resolve = (_value: T) => {}
  let reject = (_error: unknown) => {}
  const promise = new Promise<T>((settle, fail) => {
    resolve = settle
    reject = fail
  })
  return {
    promise,
    reject: (error: unknown) => act(async () => reject(error)),
    resolve: (value: T) => act(async () => resolve(value)),
  }
}

/** Runs requestAnimationFrame callbacks on the fake clock. */
export function fakeFrames() {
  vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame"] })
}

/**
 * Answers `prefers-reduced-motion` queries. `set` changes the answer and
 * notifies listeners, the way a change to the system setting would.
 */
export function mockReducedMotion(initial: boolean) {
  const original = window.matchMedia
  const listeners = new Set<() => void>()
  let reduce = initial
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    addEventListener: (_type: string, listener: () => void) => listeners.add(listener),
    addListener: vi.fn(),
    dispatchEvent: vi.fn(),
    get matches() {
      return reduce && query.includes("reduce")
    },
    media: query,
    onchange: null,
    removeEventListener: (_type: string, listener: () => void) => listeners.delete(listener),
    removeListener: vi.fn(),
  }))
  return {
    restore: () => {
      window.matchMedia = original
    },
    set: (next: boolean) => {
      reduce = next
      act(() => listeners.forEach((listener) => listener()))
    },
  }
}

/**
 * Gives jsdom the layout ThinkingReasoning measures: every step is
 * `stepHeight` tall, and the viewport reads its cap and fade tokens.
 */
export function stubReasoningLayout({
  fade,
  maxHeight,
  stepHeight,
}: {
  fade: number
  maxHeight: number
  stepHeight: number
}) {
  const offsetHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "offsetHeight")
  Object.defineProperty(HTMLElement.prototype, "offsetHeight", {
    configurable: true,
    get(this: HTMLElement) {
      if (this.dataset.slot === "thinking-reasoning-stream") {
        return this.querySelectorAll('[data-slot="thinking-reasoning-step"]').length * stepHeight
      }
      return offsetHeight?.get?.call(this) ?? 0
    },
  })

  const tokens: Record<string, string> = {
    "--thinking-reasoning-fade": `${fade}px`,
    "--thinking-reasoning-max-height": `${maxHeight}px`,
  }
  const getComputedStyle = window.getComputedStyle
  const computedStyle = vi
    .spyOn(window, "getComputedStyle")
    .mockImplementation((element, pseudo) => {
      const style = getComputedStyle.call(window, element, pseudo)
      if ((element as HTMLElement).dataset?.slot !== "thinking-reasoning-viewport") return style
      return new Proxy(style, {
        get(target, property) {
          if (property === "getPropertyValue") {
            return (name: string) => tokens[name] ?? target.getPropertyValue(name)
          }
          const value = Reflect.get(target, property)
          return typeof value === "function" ? value.bind(target) : value
        },
      })
    })

  return () => {
    if (offsetHeight) Object.defineProperty(HTMLElement.prototype, "offsetHeight", offsetHeight)
    computedStyle.mockRestore()
  }
}

/** A locally revealed text: useTypewriter feeding StreamingText. */
export function Typed({
  onComplete,
  speed,
  text,
}: {
  onComplete?: () => void
  speed?: number
  text: string
}) {
  const typed = useTypewriter(text, { onComplete, speed })
  return <StreamingText streaming={typed.typing} text={typed.text} />
}
