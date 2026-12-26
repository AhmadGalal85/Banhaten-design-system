"use client"

import * as React from "react"

type WindowPortal = {
  /** Where the window itself is portalled. Undefined means document.body. */
  container?: Element | DocumentFragment | null
}

const WindowPortalContext = React.createContext<WindowPortal | null>(null)

export type WindowPortalProviderProps = WindowPortal & {
  children: React.ReactNode
  /** False for a part that already picked its own portal. */
  enabled?: boolean
}

/**
 * Modal, Alert Dialog and Slideout clip their content. They wrap it in this, so
 * a list opened inside knows to open beside the window instead of inside it.
 */
export function WindowPortalProvider({
  children,
  container,
  enabled = true,
}: WindowPortalProviderProps) {
  const value = React.useMemo(
    () => (enabled ? { container } : null),
    [container, enabled]
  )

  return React.createElement(WindowPortalContext.Provider, { value }, children)
}

/**
 * A window locks wheel and touch scrolling everywhere outside itself, from a
 * listener on the document. A layer opened beside it keeps its own scrolling by
 * not letting those events travel that far. Spread it on the scrolling layer.
 */
export function getWindowScrollProps<T extends Element>(
  inWindow: boolean,
  props: Pick<React.DOMAttributes<T>, "onTouchMove" | "onWheel"> = {}
): Pick<React.DOMAttributes<T>, "onTouchMove" | "onWheel"> {
  if (!inWindow) return props

  return {
    onTouchMove: (event) => {
      props.onTouchMove?.(event)
      event.stopPropagation()
    },
    onWheel: (event) => {
      props.onWheel?.(event)
      event.stopPropagation()
    },
  }
}

/** Null on a page, where lists open in place and keep the theme around them. */
export function useWindowPortal() {
  return React.useContext(WindowPortalContext)
}
