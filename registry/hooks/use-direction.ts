"use client"

import * as React from "react"

export type Direction = "ltr" | "rtl"

const DirectionContext = React.createContext<Direction | undefined>(undefined)

export type DirectionProviderProps = {
  children: React.ReactNode
  dir: Direction
}

export function DirectionProvider({
  children,
  dir,
}: DirectionProviderProps) {
  return React.createElement(DirectionContext.Provider, { value: dir }, children)
}

export function resolveDirection(
  explicitDirection?: Direction,
  element?: Element | null
): Direction {
  if (explicitDirection) return explicitDirection

  const inheritedDirection = element?.parentElement
    ?.closest<HTMLElement>("[dir]")
    ?.getAttribute("dir")
  if (inheritedDirection === "ltr" || inheritedDirection === "rtl") {
    return inheritedDirection
  }

  if (typeof document !== "undefined") {
    const documentDirection = document.documentElement.getAttribute("dir")
    if (documentDirection === "ltr" || documentDirection === "rtl") {
      return documentDirection
    }
  }

  return "ltr"
}

export function useResolvedDirection<T extends Element>(
  explicitDirection: Direction | undefined,
  elementRef: React.RefObject<T | null>
) {
  const contextDirection = React.useContext(DirectionContext)
  const preferredDirection = explicitDirection ?? contextDirection
  const [direction, setDirection] = React.useState<Direction>(() =>
    resolveDirection(preferredDirection)
  )

  React.useLayoutEffect(() => {
    const updateDirection = () => {
      setDirection(resolveDirection(preferredDirection, elementRef.current))
    }

    updateDirection()

    const ownerDocument = elementRef.current?.ownerDocument
    const directionRoot = ownerDocument?.documentElement

    if (!directionRoot || typeof MutationObserver === "undefined") {
      return undefined
    }

    const observer = new MutationObserver(updateDirection)
    observer.observe(directionRoot, {
      attributeFilter: ["dir"],
      attributes: true,
      subtree: true,
    })

    return () => observer.disconnect()
  }, [elementRef, preferredDirection])

  return direction
}

export function useDirection(defaultDirection?: Direction) {
  const contextDirection = React.useContext(DirectionContext)
  const [direction, setDirection] = React.useState<Direction>(() =>
    resolveDirection(defaultDirection ?? contextDirection)
  )

  React.useEffect(() => {
    if (defaultDirection === undefined && contextDirection) {
      setDirection(contextDirection)
    }
  }, [contextDirection, defaultDirection])

  return [direction, setDirection] as const
}
