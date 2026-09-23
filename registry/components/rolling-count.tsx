"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { useMotionEnd } from "@/hooks/use-motion-end"

import "./rolling-count.css"

/** One character slot that rolls the old glyph out and the new one in. */
function RollingDigit({ char }: { char: string }) {
  const previous = React.useRef(char)
  const [roll, setRoll] = React.useState<{
    direction: "up" | "down"
    from: string
    to: string
  } | null>(null)
  const [shifted, setShifted] = React.useState(false)
  const trackRef = React.useRef<HTMLSpanElement>(null)

  // Swap back to the plain glyph once the roll transition has finished.
  useMotionEnd(trackRef, roll !== null && shifted, () => setRoll(null))

  React.useEffect(() => {
    if (char === previous.current) return
    const from = previous.current
    previous.current = char
    const fromNumber = Number.parseInt(from, 10)
    const toNumber = Number.parseInt(char, 10)
    // Digits roll like an odometer: 9 → 0 keeps rolling up, 0 → 9 rolls down.
    const numeric = Number.isFinite(fromNumber) && Number.isFinite(toNumber)
    const wrapsUp = numeric && fromNumber === 9 && toNumber === 0
    const wrapsDown = numeric && fromNumber === 0 && toNumber === 9
    const direction =
      wrapsDown || (numeric && !wrapsUp && toNumber < fromNumber)
        ? "down"
        : "up"
    setRoll({ direction, from, to: char })
    setShifted(false)
    let second = 0
    const first = window.requestAnimationFrame(() => {
      second = window.requestAnimationFrame(() => setShifted(true))
    })
    return () => {
      window.cancelAnimationFrame(first)
      window.cancelAnimationFrame(second)
    }
  }, [char])

  if (!roll) {
    return <span data-slot="rolling-digit">{char}</span>
  }

  const top = roll.direction === "down" ? roll.to : roll.from
  const bottom = roll.direction === "down" ? roll.from : roll.to

  return (
    <span data-slot="rolling-digit">
      <span
        data-direction={roll.direction}
        data-shifted={shifted ? "true" : "false"}
        data-slot="rolling-digit-track"
        ref={trackRef}
      >
        <span>{top}</span>
        <span>{bottom}</span>
      </span>
    </span>
  )
}

type RollingCountProps = Omit<React.ComponentProps<"span">, "children"> & {
  value: string
}

/**
 * Tabular figures where each changed character rolls into place. Assistive
 * technology reads the plain value; the rolling glyphs are presentational.
 */
const RollingCount = React.forwardRef<HTMLSpanElement, RollingCountProps>(
  function RollingCount(
    { "aria-label": ariaLabel, className, dir = "ltr", value, ...props },
    ref
  ) {
    // Digits stay in reading order for numbers even inside RTL copy; each
    // glyph is its own box, so without an explicit direction bidi reorders
    // them around the separator.
    return (
      <span
        data-slot="rolling-count"
        dir={dir}
        ref={ref}
        className={cn("inline-flex items-baseline", className)}
        {...props}
      >
        <span className="sr-only">{ariaLabel ?? value}</span>
        <span aria-hidden="true" data-slot="rolling-count-digits">
          {/* Keyed from the end so a value that grows a digit (9/11 → 10/11)
              rolls the existing glyphs in place instead of shifting them. */}
          {Array.from(value).map((char, index, chars) => (
            <RollingDigit char={char} key={chars.length - 1 - index} />
          ))}
        </span>
      </span>
    )
  }
)

export { RollingCount }
export type { RollingCountProps }
