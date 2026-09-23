"use client"

import * as React from "react"

/**
 * Active-option state for a listbox that a text field drives through
 * `aria-activedescendant`. Arrow moves wrap and skip disabled options; the
 * active option stays put while it remains valid and otherwise falls back to
 * the first enabled one, so filtering never strands it.
 */
export function useListboxNavigation<T>({
  idPrefix,
  isDisabled,
  open,
  options,
}: {
  idPrefix: string
  isDisabled?: (option: T) => boolean
  open: boolean
  options: readonly T[]
}) {
  const [activeIndex, setActiveIndex] = React.useState(-1)
  const isDisabledRef = React.useRef(isDisabled)
  isDisabledRef.current = isDisabled

  const enabledIndexes = () =>
    options.flatMap((option, index) =>
      isDisabledRef.current?.(option) ? [] : [index]
    )

  React.useEffect(() => {
    if (!open) {
      setActiveIndex(-1)
      return
    }
    setActiveIndex((current) => {
      const enabled = options.flatMap((option, index) =>
        isDisabledRef.current?.(option) ? [] : [index]
      )
      return enabled.includes(current) ? current : enabled[0] ?? -1
    })
  }, [open, options])

  /** Moves by one enabled option, wrapping at either end. */
  const move = (offset: 1 | -1) => {
    const enabled = enabledIndexes()
    setActiveIndex((current) => {
      if (enabled.length === 0) return -1
      const position = enabled.indexOf(current)
      if (position === -1) return offset > 0 ? enabled[0] : enabled[enabled.length - 1]
      return enabled[(position + offset + enabled.length) % enabled.length]
    })
  }

  /** Jumps to the first or last enabled option. */
  const moveToEdge = (edge: "first" | "last") => {
    const enabled = enabledIndexes()
    setActiveIndex((edge === "first" ? enabled[0] : enabled[enabled.length - 1]) ?? -1)
  }

  const optionId = (index: number) => `${idPrefix}-option-${index}`
  const current =
    open && activeIndex >= 0 && activeIndex < options.length ? activeIndex : -1

  return {
    activeIndex: current,
    activeOptionId: current >= 0 ? optionId(current) : undefined,
    move,
    moveToEdge,
    optionId,
    setActiveIndex,
  }
}
