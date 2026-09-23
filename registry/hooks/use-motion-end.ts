"use client"

import * as React from "react"

/**
 * Calls `done` once the CSS animations and transitions running on `element`
 * have finished, so script timing follows the stylesheet and its motion
 * tokens instead of copying their values. When nothing is running (styles
 * missing, `animation: none`, or no Web Animations support) it calls `done`
 * right away. Returns a function that cancels the pending call.
 */
export function waitForMotion(element: Element, done: () => void) {
  let pending = true
  const running =
    typeof element.getAnimations === "function"
      ? element
          .getAnimations()
          .filter(
            (animation) => animation.effect?.getTiming().iterations !== Infinity
          )
      : []

  if (running.length === 0) {
    done()
  } else {
    void Promise.allSettled(running.map((animation) => animation.finished)).then(
      () => {
        if (pending) done()
      }
    )
  }

  return () => {
    pending = false
  }
}

/**
 * Calls `onDone` after the motion that turning `active` on starts on the
 * element in `ref`, for example an exit animation before unmounting.
 */
export function useMotionEnd(
  ref: React.RefObject<Element | null>,
  active: boolean,
  onDone: () => void
) {
  const onDoneRef = React.useRef(onDone)
  onDoneRef.current = onDone

  React.useLayoutEffect(() => {
    const element = ref.current
    if (!active || !element) return
    return waitForMotion(element, () => onDoneRef.current())
  }, [active, ref])
}
