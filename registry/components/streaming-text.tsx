"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import "./streaming-text.css"

type StreamingTextElement = "p" | "div" | "span"

type StreamingTextProps = Omit<React.HTMLAttributes<HTMLElement>, "children"> & {
  /** Render element. Defaults to a paragraph. */
  as?: StreamingTextElement
  /** Hides the caret entirely. */
  caret?: boolean
  /**
   * True while more text is on its way: the caret stays solid and the element
   * reports itself busy.
   */
  streaming?: boolean
  /** The text that has arrived so far. */
  text: string
}

type UseTypewriterOptions = {
  /** Called once each time the reveal reaches the end of a text. */
  onComplete?: () => void
  /** Characters revealed per second. */
  speed?: number
}

type TypewriterState = {
  /** The part of the text revealed so far. */
  text: string
  /** True until the whole text is revealed. */
  typing: boolean
}

const DEFAULT_SPEED = 220

/**
 * Reveals a finished text locally, a few characters per frame. Text that grows
 * continues from what is already shown and different text starts over. Under
 * reduced motion the whole text shows at once.
 */
function useTypewriter(
  text: string,
  { onComplete, speed = DEFAULT_SPEED }: UseTypewriterOptions = {}
): TypewriterState {
  const reducedMotion = useReducedMotion()
  const [shown, setShown] = React.useState(() => (reducedMotion ? text : ""))
  const shownRef = React.useRef(shown)
  const onCompleteRef = React.useRef(onComplete)
  // The text each completion was reported for, so a speed change after the
  // reveal (or a reduced-motion rerender) does not report it twice.
  const completedFor = React.useRef<string | null>(null)

  React.useEffect(() => {
    onCompleteRef.current = onComplete
  })

  const reveal = React.useCallback((value: string) => {
    shownRef.current = value
    setShown(value)
  }, [])

  const complete = React.useCallback((value: string) => {
    if (completedFor.current === value) return
    completedFor.current = value
    onCompleteRef.current?.()
  }, [])

  React.useEffect(() => {
    if (reducedMotion) {
      reveal(text)
      complete(text)
      return
    }

    // Continue from the current prefix when more text is appended, restart
    // when the text changes to something unrelated.
    const start = text.startsWith(shownRef.current) ? shownRef.current.length : 0
    // Nothing left to type, including an empty response: report it once so a
    // host waiting on onComplete never hangs.
    if (start >= text.length) {
      reveal(text)
      complete(text)
      return
    }

    const charsPerMs = Math.max(1, speed) / 1000
    let frame = 0
    let origin: number | null = null

    const tick = (now: number) => {
      if (origin === null) origin = now
      const count = Math.min(
        text.length,
        start + Math.floor((now - origin) * charsPerMs)
      )
      const next = text.slice(0, count)
      if (next !== shownRef.current) reveal(next)
      if (count < text.length) {
        frame = window.requestAnimationFrame(tick)
      } else {
        complete(text)
      }
    }

    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [complete, reducedMotion, reveal, speed, text])

  // Always a prefix of the current text, even in the render before the reveal
  // catches up with a new one.
  const visible = text.startsWith(shown) ? shown : ""
  return { text: visible, typing: visible.length < text.length }
}

/**
 * Text that arrives token by token. While `streaming` the caret stays solid;
 * once the text is complete it settles into a slow blink. Pair it with
 * `useTypewriter` to reveal a finished text locally.
 */
const StreamingText = React.forwardRef<HTMLElement, StreamingTextProps>(
  function StreamingText(
    {
      as: Comp = "p",
      caret = true,
      className,
      streaming = false,
      text,
      ...props
    },
    ref
  ) {
    return (
      <Comp
        aria-busy={streaming || undefined}
        data-caret={caret ? "true" : "false"}
        data-slot="streaming-text"
        data-state={streaming ? "streaming" : "complete"}
        // JSX checks a union tag against one member's ref type; every allowed
        // element is an HTMLElement, which is what the public ref promises.
        ref={ref as React.Ref<HTMLDivElement>}
        className={cn("m-0 min-w-0 max-w-full", className)}
        {...props}
      >
        {text}
        {caret ? (
          <span aria-hidden="true" data-slot="streaming-text-caret" />
        ) : null}
      </Comp>
    )
  }
)

export { StreamingText, useTypewriter }
export type {
  StreamingTextElement,
  StreamingTextProps,
  TypewriterState,
  UseTypewriterOptions,
}
