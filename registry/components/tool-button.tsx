"use client"

import * as React from "react"
import { KeyboardArrowDownIcon } from "@/components/ui/icons"

import { cn } from "@/lib/utils"

import "./tool-button.css"

type ToolButtonProps = Omit<React.ComponentProps<"button">, "children"> & {
  /** The label. It stays the accessible name when `iconOnly` hides it. */
  children?: React.ReactNode
  /** Adds a trailing chevron, for a button that opens a menu. */
  chevron?: boolean
  /** Leading icon. */
  icon?: React.ReactNode
  /** Hides the label visually and keeps it for assistive technology. */
  iconOnly?: boolean
  /** Called with the next state when a toggle button is clicked. */
  onPressedChange?: (pressed: boolean) => void
  /** Makes the button a toggle and sets its state. */
  pressed?: boolean
}

/**
 * Compact text button for a dense toolbar, such as the one inside Agent Input:
 * the height of a small Button with tighter side padding. Use it as a plain
 * action, as a toggle with `pressed`, or as a menu trigger with `chevron`.
 */
const ToolButton = React.forwardRef<HTMLButtonElement, ToolButtonProps>(
  function ToolButton(
    {
      children,
      chevron = false,
      className,
      icon,
      iconOnly = false,
      onClick,
      onPressedChange,
      pressed,
      type = "button",
      ...props
    },
    ref
  ) {
    return (
      <button
        aria-pressed={pressed}
        data-icon-only={iconOnly ? "true" : "false"}
        data-slot="tool-button"
        onClick={(event) => {
          onClick?.(event)
          if (!event.defaultPrevented && pressed !== undefined) onPressedChange?.(!pressed)
        }}
        ref={ref}
        type={type}
        className={cn("bh-press min-w-0", iconOnly && "[--bh-press-scale-current:var(--bh-scale-press-icon)]", className)}
        {...props}
      >
        {icon ? (
          <span aria-hidden="true" data-slot="tool-button-icon">
            {icon}
          </span>
        ) : null}
        {children === undefined || children === null ? null : (
          <span className={iconOnly ? "sr-only" : undefined} data-slot="tool-button-label">
            {children}
          </span>
        )}
        {chevron ? (
          <span aria-hidden="true" data-slot="tool-button-chevron">
            <KeyboardArrowDownIcon />
          </span>
        ) : null}
      </button>
    )
  }
)

export { ToolButton }
export type { ToolButtonProps }
