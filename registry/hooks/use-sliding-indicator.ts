"use client"

import * as React from "react"

import { waitForMotion } from "@/hooks/use-motion-end"

type SlidingIndicatorOptions = {
  /** Matches the item that is selected, for example `[aria-pressed="true"]`. */
  selected: string
  /**
   * What travels. `fill` is the background only, for items whose border is a
   * divider or whose shadow is their focus ring. `surface` adds the item's
   * own border, outline and shadow.
   */
  look?: "fill" | "surface"
}

type Box = { x: number; y: number; width: number; height: number }

const corners = ["top-left", "top-right", "bottom-right", "bottom-left"].map(
  (corner) => `border-${corner}-radius`
)
const fill = ["background-color", "background-image", ...corners]
const surface = [
  ...fill,
  "box-shadow",
  "outline-color",
  "outline-style",
  "outline-width",
  "outline-offset",
  ...["top", "right", "bottom", "left"].flatMap((side) =>
    ["color", "style", "width"].map((part) => `border-${side}-${part}`)
  ),
]
const selectionAttributes = ["aria-current", "aria-pressed", "aria-selected", "data-active", "data-state"]

/**
 * Slides the selected look from the item that had it to the item that has it
 * now. At rest nothing is added: items draw their own selected state, so the
 * first render, server markup and screenshots stay as they are. When exactly
 * one item hands over to exactly one other, a copy of the look travels between
 * them (`.bh-sliding-indicator`) and the item takes over when it lands. A
 * second change on the way continues from wherever the copy is.
 *
 * The container must be positioned and isolated, so the copy sits above the
 * container's background and under its items.
 */
export function useSlidingIndicator<T extends HTMLElement>(
  forwardedRef: React.ForwardedRef<T> | undefined,
  { look = "surface", selected }: SlidingIndicatorOptions
) {
  const containerRef = React.useRef<T | null>(null)
  const setContainer = React.useCallback(
    (node: T | null) => {
      containerRef.current = node
      if (typeof forwardedRef === "function") forwardedRef(node)
      else if (forwardedRef) forwardedRef.current = node
    },
    [forwardedRef]
  )

  React.useEffect(() => {
    const container = containerRef.current
    if (!container || typeof MutationObserver === "undefined") return
    return trackSelection(container, selected, look)
  }, [look, selected])

  return setContainer
}

function trackSelection(container: HTMLElement, selected: string, look: "fill" | "surface") {
  let current = onlyMatch(container, selected)
  let ghost: HTMLElement | null = null
  let covered: HTMLElement | null = null
  let cancelWait = () => {}

  const land = () => {
    cancelWait()
    if (covered) {
      const item = covered
      withoutFade(item, () => item.removeAttribute("data-indicator-moving"))
      covered = null
    }
    ghost?.remove()
    ghost = null
  }

  const observer = new MutationObserver(() => {
    const next = onlyMatch(container, selected)
    if (next === current) return
    const previous = current
    current = next

    const from = ghost ? measure(ghost) : previous?.isConnected ? measure(previous) : null
    land()
    const to = next ? measure(next) : null
    if (!next || !from?.width || !to?.width || !canSlide()) return

    if (previous) withoutFade(previous)
    ghost = document.createElement("span")
    ghost.setAttribute("aria-hidden", "true")
    ghost.className = "bh-sliding-indicator"
    copyLook(next, ghost, look === "fill" ? fill : surface)
    place(ghost, from)
    withoutFade(next, () => next.setAttribute("data-indicator-moving", look))
    covered = next
    container.append(ghost)
    // Read the starting position once, so the browser has something to move from.
    void ghost.offsetWidth
    place(ghost, to)
    cancelWait = waitForMotion(ghost, land)
  })

  observer.observe(container, {
    attributeFilter: selectionAttributes,
    attributes: true,
    childList: true,
    subtree: true,
  })

  return () => {
    observer.disconnect()
    land()
  }
}

/** Several selected items (a multiple-choice group) or none have no single place to slide from. */
function onlyMatch(container: HTMLElement, selected: string) {
  const matches = container.querySelectorAll<HTMLElement>(selected)
  return matches.length === 1 ? matches[0] : null
}

function canSlide() {
  return (
    typeof Element.prototype.getAnimations === "function" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/**
 * The item's box from the container's padding edge. A pressed item or an
 * opening dialog is scaled for a moment; the layout box ignores that.
 */
function measure(item: HTMLElement): Box {
  const container = item.offsetParent
  const box = item.getBoundingClientRect()
  if (!container || Math.abs(box.width - item.offsetWidth) > 1) {
    return { x: item.offsetLeft, y: item.offsetTop, width: item.offsetWidth, height: item.offsetHeight }
  }
  const origin = container.getBoundingClientRect()
  return {
    x: box.left - origin.left - container.clientLeft + container.scrollLeft,
    y: box.top - origin.top - container.clientTop + container.scrollTop,
    width: box.width,
    height: box.height,
  }
}

function place(ghost: HTMLElement, { height, width, x, y }: Box) {
  ghost.style.translate = `${x}px ${y}px`
  ghost.style.width = `${width}px`
  ghost.style.height = `${height}px`
}

function copyLook(item: HTMLElement, ghost: HTMLElement, properties: string[]) {
  withoutFade(item, () => {
    const style = getComputedStyle(item)
    for (const property of properties) {
      ghost.style.setProperty(property, style.getPropertyValue(property))
    }
  })
}

/** Runs `change` so its result shows at once; only the label color and the press scale keep fading. */
function withoutFade(item: HTMLElement, change?: () => void) {
  const inline = item.style.transitionProperty
  item.style.transitionProperty = "color, scale"
  change?.()
  void getComputedStyle(item).backgroundColor
  item.style.transitionProperty = inline
}

export type { SlidingIndicatorOptions }
