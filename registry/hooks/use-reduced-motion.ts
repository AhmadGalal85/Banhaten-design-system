"use client"

import * as React from "react"

const query = "(prefers-reduced-motion: reduce)"

function canMatchMedia() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function"
}

function subscribe(onChange: () => void) {
  if (!canMatchMedia()) return () => undefined
  const media = window.matchMedia(query)
  media.addEventListener?.("change", onChange)
  return () => media.removeEventListener?.("change", onChange)
}

function getSnapshot() {
  return canMatchMedia() && window.matchMedia(query).matches
}

/**
 * Whether the user asked for reduced motion. Re-renders when that setting
 * changes, and reads false where it cannot be queried (server, tests).
 */
export function useReducedMotion() {
  return React.useSyncExternalStore(subscribe, getSnapshot, () => false)
}
