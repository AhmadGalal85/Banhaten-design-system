"use client"

import * as React from "react"

/**
 * State a parent may control. While `value` is undefined the hook keeps its
 * own copy, seeded from `defaultValue`; either way `onChange` hears every
 * change made through the returned setter.
 */
export function useControllableState<T>({
  defaultValue,
  onChange,
  value,
}: {
  defaultValue: T
  onChange?: (value: T) => void
  value?: T
}) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const controlled = value !== undefined
  const onChangeRef = React.useRef(onChange)
  onChangeRef.current = onChange

  const setValue = React.useCallback(
    (next: T) => {
      if (!controlled) setUncontrolled(next)
      onChangeRef.current?.(next)
    },
    [controlled]
  )

  return [controlled ? value : uncontrolled, setValue] as const
}
