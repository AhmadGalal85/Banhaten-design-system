import * as React from "react"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"
import { CloseIcon } from "@/components/ui/icons"
import { ShortcutKeys } from "@/components/ui/kbd"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

type TooltipVariant = "dark" | "default"
type TooltipSize = "sm" | "lg"
type TooltipPointerPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right"
  | "center-right"
  | "center-left"
  | "none"
type TooltipTrackCursor = "none" | "both" | "x" | "y"

const defaultTooltipLabel = "More information"
const defaultTooltipSupportText =
  "You may notice that we've made some updates to our look and feel."
// Radix sideOffset requires numbers; these mirror the tooltip spacing aliases.
const TOOLTIP_POINTER_SIDE_OFFSET_PX = 7
const TOOLTIP_POINTERLESS_SIDE_OFFSET_PX = 6
// Radix collisionPadding requires a number; this mirrors --bh-space-md-8.
const TOOLTIP_COLLISION_PADDING_PX = 8
// Extra distance below or to the right of a followed cursor, where its arrow is drawn; mirrors --bh-space-xl-12.
const TOOLTIP_CURSOR_CLEARANCE_PX = 12

const tooltipContentVariants = cva(
  [
    "bh-tooltip-motion z-[var(--bh-z-overlay)] overflow-visible bg-[var(--bh-tooltip-bg)] text-[var(--bh-tooltip-fg)] shadow-[var(--bh-tooltip-elevation-shadow)] bh-shadow-behind [--bh-shadow-behind:var(--bh-tooltip-elevation-shadow)] bh-surface-ring [--bh-surface-ring:var(--bh-tooltip-ring)]",
    // The body ring is an outline (snapped to whole device pixels) on the ::before layer that bh-shadow-behind adds in
    // the popper; the pointer (z raised) paints over it where they meet. The pointer draws the ring only, no drop shadow.
    "font-[var(--bh-font-family)] tracking-[var(--bh-text-base-letter-spacing)]",
  ],
  {
    variants: {
      variant: {
        dark:
          "[--bh-tooltip-bg:var(--bh-bg-always-dark)] [--bh-tooltip-close-fg:var(--bh-content-on-color)] [--bh-tooltip-fg:var(--bh-content-on-color)] [--bh-tooltip-icon-fg:var(--bh-content-on-color)] [--bh-tooltip-elevation:none] [--bh-tooltip-elevation-shadow:none] [--bh-tooltip-ring:transparent] [--bh-tooltip-shortcut-bg:var(--bh-bg-neutral-soft)] [--bh-tooltip-shortcut-border:var(--bh-border-inverse-subtle)]",
        default:
          "[--bh-tooltip-bg:var(--bh-bg-raised)] [--bh-tooltip-close-fg:var(--bh-content-subtle)] [--bh-tooltip-fg:var(--bh-content-default)] [--bh-tooltip-icon-fg:var(--bh-content-subtle)] [--bh-tooltip-elevation:var(--elevation-04)] [--bh-tooltip-elevation-shadow:var(--elevation-04-shadow)] [--bh-tooltip-ring:var(--elevation-04-ring)] [--bh-tooltip-shortcut-bg:var(--bh-bg-neutral-subtle)] [--bh-tooltip-shortcut-border:var(--bh-border-subtle)]",
      },
      size: {
        sm:
          "inline-flex max-w-[var(--bh-tooltip-sm-max-width)] items-center gap-[var(--bh-space-xs-4)] rounded-[var(--bh-tooltip-sm-radius)] px-[var(--bh-tooltip-sm-padding-x)] py-[var(--bh-tooltip-sm-padding-y)]",
        lg:
          "flex w-[var(--bh-tooltip-lg-width)] max-w-[var(--bh-tooltip-max-width)] items-start gap-[var(--bh-space-md-8)] rounded-[var(--bh-tooltip-lg-radius)] p-[var(--bh-tooltip-lg-padding)]",
      },
    },
    defaultVariants: {
      variant: "dark",
      size: "sm",
    },
  }
)

type TooltipContentProps = Omit<
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>,
  "asChild"
> &
  VariantProps<typeof tooltipContentVariants> & {
    closeLabel?: string
    /** Element the tooltip is portalled into. Defaults to document.body. */
    container?: React.ComponentPropsWithoutRef<
      typeof TooltipPrimitive.Portal
    >["container"]
    /** Leading icon beside the title. Large size only; decorative. */
    icon?: React.ReactNode
    onCloseClick?: React.MouseEventHandler<HTMLButtonElement>
    pointerPosition?: TooltipPointerPosition
    shortcut?: React.ReactNode
    showCloseButton?: boolean
    showPointer?: boolean
    showShortcut?: boolean
    supportText?: React.ReactNode
  }

type TooltipProps = React.ComponentPropsWithoutRef<
  typeof TooltipPrimitive.Root
> & {
  /**
   * Keeps the tooltip beside the cursor while it moves over the trigger: in both directions, sideways only (`x`) or
   * up and down only (`y`). Keyboard focus still places it at the trigger.
   */
  trackCursor?: TooltipTrackCursor
}

type TooltipShortcutProps = React.ComponentProps<"span">
type TooltipCloseButtonProps = React.ComponentProps<"button"> & {
  label?: string
}

const TooltipProvider = TooltipPrimitive.Provider
const TooltipPortal = TooltipPrimitive.Portal

type TooltipCursorPoint = { trigger: HTMLElement; x: number; y: number }
type TooltipCursor = {
  listeners: Set<() => void>
  /** Where the cursor is over the trigger, or null when it is not over it. */
  point: TooltipCursorPoint | null
}

const TooltipCursorContext = React.createContext<{
  cursor: TooltipCursor
  trackCursor: TooltipTrackCursor
} | null>(null)

function Tooltip({
  disableHoverableContent,
  trackCursor = "none",
  ...props
}: TooltipProps) {
  const [cursor] = React.useState<TooltipCursor>(() => ({
    listeners: new Set(),
    point: null,
  }))
  const context = React.useMemo(
    () => ({ cursor, trackCursor }),
    [cursor, trackCursor]
  )
  // The cursor can never reach a tooltip that moves away from it, so leaving the trigger closes it at once.
  const followsUpAndDown = trackCursor === "both" || trackCursor === "y"

  return (
    <TooltipCursorContext.Provider value={context}>
      <TooltipPrimitive.Root
        disableHoverableContent={
          disableHoverableContent ?? (followsUpAndDown || undefined)
        }
        {...props}
      />
    </TooltipCursorContext.Provider>
  )
}

const TooltipRoot = Tooltip

const TooltipTrigger = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Trigger>
>(function TooltipTrigger({ onPointerLeave, onPointerMove, ...props }, ref) {
  const cursor = React.useContext(TooltipCursorContext)?.cursor

  return (
    <TooltipPrimitive.Trigger
      // The tooltip is placed against the trigger, so a button used here keeps its size while it is pressed.
      data-press="still"
      ref={ref}
      onPointerLeave={(event) => {
        onPointerLeave?.(event)
        // Listeners are not told, so the tooltip closes where it is.
        if (cursor) cursor.point = null
      }}
      onPointerMove={(event) => {
        onPointerMove?.(event)
        if (!cursor || event.pointerType === "touch") return
        cursor.point = {
          trigger: event.currentTarget,
          x: event.clientX,
          y: event.clientY,
        }
        cursor.listeners.forEach((listener) => listener())
      }}
      {...props}
    />
  )
})

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  TooltipContentProps
>(function TooltipContent(
  {
    align,
    children,
    className,
    closeLabel,
    container,
    collisionPadding = TOOLTIP_COLLISION_PADDING_PX,
    icon,
    onCloseClick,
    pointerPosition,
    shortcut,
    showCloseButton,
    showPointer = true,
    showShortcut,
    side,
    sideOffset,
    size = "sm",
    supportText,
    variant = "dark",
    ...props
  },
  ref
) {
  const trackCursor =
    React.useContext(TooltipCursorContext)?.trackCursor ?? "none"
  // Above the cursor and without a pointer is the clearest place for a tooltip that follows it.
  const resolvedPointerPosition =
    pointerPosition ?? (trackCursor === "none" ? "top-left" : "none")
  const resolvedSize = (size ?? "sm") as TooltipSize
  const resolvedVariant = (variant ?? "dark") as TooltipVariant
  const placement = getTooltipPlacement(resolvedPointerPosition)
  const label = children ?? defaultTooltipLabel
  const renderedSupportText =
    supportText ??
    (children === undefined && resolvedSize === "lg"
      ? defaultTooltipSupportText
      : undefined)
  const shouldShowCloseButton = showCloseButton ?? resolvedSize === "lg"
  const shouldShowShortcut = showShortcut ?? resolvedSize === "sm"
  const shouldShowPointer =
    showPointer && resolvedPointerPosition !== "none"

  return (
    <TooltipPrimitive.Portal container={container}>
      <TooltipPositioner
        data-size={resolvedSize}
        data-slot="tooltip-content"
        data-variant={resolvedVariant}
        ref={ref}
        side={side ?? placement.side}
        align={align ?? placement.align}
        collisionPadding={collisionPadding}
        pointerPosition={resolvedPointerPosition}
        showPointer={shouldShowPointer}
        sideOffset={
          sideOffset ??
          (shouldShowPointer
            ? TOOLTIP_POINTER_SIDE_OFFSET_PX
            : TOOLTIP_POINTERLESS_SIDE_OFFSET_PX)
        }
        className={cn(
          tooltipContentVariants({
            variant: resolvedVariant,
            size: resolvedSize,
          }),
          className
        )}
        {...props}
      >
        {resolvedSize === "lg" ? (
          <TooltipLargeContent
            closeLabel={closeLabel}
            icon={icon}
            onCloseClick={onCloseClick}
            showCloseButton={shouldShowCloseButton}
            supportText={renderedSupportText}
          >
            {label}
          </TooltipLargeContent>
        ) : (
          <TooltipSmallContent
            shortcut={shortcut}
            showShortcut={shouldShowShortcut}
          >
            {label}
          </TooltipSmallContent>
        )}
      </TooltipPositioner>
    </TooltipPrimitive.Portal>
  )
})

type TooltipSide = NonNullable<TooltipContentProps["side"]>
type TooltipPositionerProps = React.ComponentPropsWithoutRef<
  typeof TooltipPrimitive.Content
> & {
  align: NonNullable<TooltipContentProps["align"]>
  collisionPadding: NonNullable<TooltipContentProps["collisionPadding"]>
  pointerPosition: TooltipPointerPosition
  showPointer: boolean
  side: TooltipSide
  sideOffset: number
}

// Radix places the tooltip against the trigger. While it follows the cursor, this works out where the tooltip would go
// if the trigger were the cursor, and hands Radix the matching offsets from the trigger.
const TooltipPositioner = React.forwardRef<
  HTMLDivElement,
  TooltipPositionerProps
>(function TooltipPositioner(
  {
    align,
    alignOffset = 0,
    avoidCollisions = true,
    children,
    collisionPadding,
    pointerPosition,
    showPointer,
    side,
    sideOffset,
    style,
    ...props
  },
  forwardedRef
) {
  const context = React.useContext(TooltipCursorContext)
  const cursor = context?.cursor
  const trackCursor = context?.trackCursor ?? "none"
  const contentRef = React.useRef<HTMLDivElement | null>(null)
  const ref = React.useCallback(
    (node: HTMLDivElement | null) => {
      contentRef.current = node
      if (typeof forwardedRef === "function") forwardedRef(node)
      else if (forwardedRef) forwardedRef.current = node
    },
    [forwardedRef]
  )
  const [placement, setPlacement] =
    React.useState<TrackedTooltipPlacement | null>(null)

  // Runs after every render too, so a label that changes size while it follows the cursor stays in place.
  React.useLayoutEffect(() => {
    if (!cursor || trackCursor === "none") return

    const follow = () => {
      if (!contentRef.current || !cursor.point) return
      const next = getTrackedTooltipPlacement({
        align,
        alignOffset,
        avoidCollisions,
        collisionPadding,
        content: contentRef.current,
        point: cursor.point,
        side,
        sideOffset,
        trackCursor,
      })
      setPlacement((current) =>
        current && isSamePlacement(current, next) ? current : next
      )
    }

    follow()
    cursor.listeners.add(follow)
    return () => {
      cursor.listeners.delete(follow)
    }
  })

  const tracked = trackCursor === "none" ? null : placement
  const placedPointerPosition =
    tracked && tracked.side !== side
      ? flipPointerPosition(pointerPosition)
      : pointerPosition

  return (
    <TooltipPrimitive.Content
      data-pointer-position={placedPointerPosition}
      data-track-cursor={trackCursor === "none" ? undefined : trackCursor}
      ref={ref}
      align={tracked ? "start" : align}
      alignOffset={tracked ? tracked.alignOffset : alignOffset}
      avoidCollisions={tracked ? false : avoidCollisions}
      collisionPadding={collisionPadding}
      side={tracked ? tracked.side : side}
      sideOffset={tracked ? tracked.sideOffset : sideOffset}
      style={
        tracked
          ? {
              // Never sits between a fast cursor and the trigger it is following.
              pointerEvents: tracked.blocksCursor ? "none" : undefined,
              transformOrigin: tracked.transformOrigin,
              ...style,
            }
          : style
      }
      {...props}
    >
      {children}
      {showPointer ? (
        <TooltipPointer pointerPosition={placedPointerPosition} />
      ) : null}
    </TooltipPrimitive.Content>
  )
})

type TrackedTooltipPlacement = {
  alignOffset: number
  /** The tooltip moves along the axis that separates it from the cursor. */
  blocksCursor: boolean
  side: TooltipSide
  sideOffset: number
  transformOrigin: string
}

const oppositeSide = {
  bottom: "top",
  left: "right",
  right: "left",
  top: "bottom",
} as const satisfies Record<TooltipSide, TooltipSide>

function getTrackedTooltipPlacement({
  align,
  alignOffset,
  avoidCollisions,
  collisionPadding,
  content,
  point,
  side: preferredSide,
  sideOffset,
  trackCursor,
}: Pick<
  TooltipPositionerProps,
  "align" | "collisionPadding" | "side" | "sideOffset"
> & {
  alignOffset: number
  avoidCollisions: boolean
  content: HTMLElement
  point: TooltipCursorPoint
  trackCursor: TooltipTrackCursor
}): TrackedTooltipPlacement {
  const followsX = trackCursor === "both" || trackCursor === "x"
  const followsY = trackCursor === "both" || trackCursor === "y"
  const trigger = point.trigger.getBoundingClientRect()
  // The trigger's box, shrunk to the cursor on each axis the tooltip follows.
  const anchor = {
    bottom: followsY ? point.y : trigger.bottom,
    left: followsX ? point.x : trigger.left,
    right: followsX ? point.x : trigger.right,
    top: followsY ? point.y : trigger.top,
  }
  const width = content.offsetWidth
  const height = content.offsetHeight
  const { clientHeight, clientWidth } = content.ownerDocument.documentElement
  const padding =
    typeof collisionPadding === "number"
      ? {
          bottom: collisionPadding,
          left: collisionPadding,
          right: collisionPadding,
          top: collisionPadding,
        }
      : { bottom: 0, left: 0, right: 0, top: 0, ...collisionPadding }
  const gap = {
    bottom: sideOffset + (followsY ? TOOLTIP_CURSOR_CLEARANCE_PX : 0),
    left: sideOffset,
    right: sideOffset + (followsX ? TOOLTIP_CURSOR_CLEARANCE_PX : 0),
    top: sideOffset,
  }

  // Flip when the preferred side has no room and the other side has more.
  const room = {
    bottom: clientHeight - padding.bottom - anchor.bottom - gap.bottom - height,
    left: anchor.left - gap.left - width - padding.left,
    right: clientWidth - padding.right - anchor.right - gap.right - width,
    top: anchor.top - gap.top - height - padding.top,
  }
  const flips =
    avoidCollisions &&
    room[preferredSide] < 0 &&
    room[oppositeSide[preferredSide]] > room[preferredSide]
  const side = flips ? oppositeSide[preferredSide] : preferredSide

  // Line the tooltip up along its side, then keep it inside the viewport.
  const stacked = side === "top" || side === "bottom"
  const mirrored = stacked && getComputedStyle(content).direction === "rtl"
  const size = stacked ? width : height
  const [start, end] = stacked
    ? [anchor.left, anchor.right]
    : [anchor.top, anchor.bottom]
  const pointerRatio =
    (stacked ? followsX : followsY) && getPointerRatio(content, stacked)
  let position = (start + end - size) / 2
  if (typeof pointerRatio === "number") {
    position = start - size * pointerRatio
  } else if (align !== "center") {
    const atStart = (align === "start") !== mirrored
    position = atStart ? start + alignOffset : end - size - alignOffset
  }
  if (avoidCollisions) {
    const min = stacked ? padding.left : padding.top
    const max = stacked
      ? clientWidth - padding.right - size
      : clientHeight - padding.bottom - size
    position = Math.max(min, Math.min(position, max))
  }

  const origin = `${(start + end) / 2 - position}px`
  return {
    alignOffset: !stacked
      ? position - trigger.top
      : mirrored
        ? trigger.right - size - position
        : position - trigger.left,
    blocksCursor: stacked ? followsY : followsX,
    side,
    sideOffset:
      gap[side] +
      {
        bottom: anchor.bottom - trigger.bottom,
        left: trigger.left - anchor.left,
        right: anchor.right - trigger.right,
        top: trigger.top - anchor.top,
      }[side],
    transformOrigin: {
      bottom: `${origin} 0`,
      left: `100% ${origin}`,
      right: `0 ${origin}`,
      top: `${origin} 100%`,
    }[side],
  }
}

/** How far along the tooltip its pointer sits, from 0 to 1. Null without a pointer. */
function getPointerRatio(content: HTMLElement, stacked: boolean) {
  const pointer = content.querySelector('[data-slot="tooltip-pointer"]')
  if (!pointer) return null

  const box = content.getBoundingClientRect()
  const tip = pointer.getBoundingClientRect()
  const ratio = stacked
    ? (tip.left + tip.width / 2 - box.left) / box.width
    : (tip.top + tip.height / 2 - box.top) / box.height
  return Number.isFinite(ratio) ? ratio : null
}

function isSamePlacement(
  a: TrackedTooltipPlacement,
  b: TrackedTooltipPlacement
) {
  return (
    a.alignOffset === b.alignOffset &&
    a.blocksCursor === b.blocksCursor &&
    a.side === b.side &&
    a.sideOffset === b.sideOffset &&
    a.transformOrigin === b.transformOrigin
  )
}

function TooltipSmallContent({
  children,
  shortcut,
  showShortcut,
}: {
  children: React.ReactNode
  shortcut?: React.ReactNode
  showShortcut: boolean
}) {
  return (
    <>
      <span
        data-slot="tooltip-label"
        dir="auto"
        className="min-w-0 whitespace-normal break-words text-pretty text-start text-[length:var(--bh-text-body-2xs-medium-font-size)] font-[var(--bh-text-body-2xs-medium-font-weight)] leading-[var(--bh-text-body-2xs-medium-line-height)] tracking-[var(--bh-text-body-2xs-medium-letter-spacing)]"
      >
        {children}
      </span>
      {showShortcut ? <TooltipShortcut>{shortcut ?? "/"}</TooltipShortcut> : null}
    </>
  )
}

function TooltipLargeContent({
  children,
  closeLabel,
  icon,
  onCloseClick,
  showCloseButton,
  supportText,
}: {
  children: React.ReactNode
  closeLabel?: string
  icon?: React.ReactNode
  onCloseClick?: React.MouseEventHandler<HTMLButtonElement>
  showCloseButton: boolean
  supportText?: React.ReactNode
}) {
  return (
    <>
      {hasRenderableContent(icon) ? (
        <span
          aria-hidden="true"
          data-slot="tooltip-icon"
          className="flex h-[var(--bh-text-body-sm-medium-line-height)] shrink-0 items-center text-[var(--bh-tooltip-icon-fg)] [&_svg]:size-[var(--bh-tooltip-icon-size)] [&_svg]:shrink-0"
        >
          {icon}
        </span>
      ) : null}
      <span
        data-slot="tooltip-text"
        className="flex min-w-0 flex-1 flex-col items-start gap-[var(--bh-space-xs-4)] text-start rtl:items-end rtl:text-right"
      >
        <span
          data-slot="tooltip-label"
          dir="auto"
          className="w-full min-w-0 text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]"
        >
          {children}
        </span>
        {hasRenderableContent(supportText) ? (
          <span
            data-slot="tooltip-support-text"
            dir="auto"
            className="w-full min-w-0 text-pretty text-[length:var(--bh-text-body-2xs-regular-font-size)] font-[var(--bh-text-body-2xs-regular-font-weight)] leading-[var(--bh-text-body-2xs-regular-line-height)] tracking-[var(--bh-text-body-2xs-regular-letter-spacing)]"
          >
            {supportText}
          </span>
        ) : null}
      </span>
      {showCloseButton ? (
        <TooltipCloseButton label={closeLabel} onClick={onCloseClick} />
      ) : null}
    </>
  )
}

function TooltipShortcut({
  children = "/",
  className,
  dir = "ltr",
  ...props
}: TooltipShortcutProps) {
  return (
    <span
      data-slot="tooltip-shortcut"
      dir={dir}
      className={cn(
        "flex h-[var(--bh-tooltip-shortcut-height)] min-w-[var(--bh-tooltip-shortcut-min-width)] shrink-0 items-center justify-center rounded-[var(--bh-radius-sm-4)] border border-[var(--bh-tooltip-shortcut-border)] bg-[var(--bh-tooltip-shortcut-bg)] px-[var(--bh-space-xs-4)] text-center text-[length:var(--bh-text-body-2xs-medium-font-size)] font-[var(--bh-text-body-2xs-medium-font-weight)] leading-[var(--bh-text-body-2xs-medium-line-height)] tracking-[var(--bh-text-body-2xs-medium-letter-spacing)]",
        className
      )}
      {...props}
    >
      <ShortcutKeys>{children}</ShortcutKeys>
    </span>
  )
}

function TooltipCloseButton({
  className,
  label = "Close tooltip",
  type,
  ...props
}: TooltipCloseButtonProps) {
  return (
    <button
      aria-label={label}
      data-slot="tooltip-close"
      type={type || "button"}
      className={cn(
        "inline-flex size-[var(--bh-tooltip-close-size)] shrink-0 items-center justify-center rounded-[var(--bh-radius-full)] border-0 bg-transparent p-0 text-[var(--bh-tooltip-close-fg)] outline-none bh-press [--bh-press-scale-current:var(--bh-scale-press-icon)] hover:bg-[var(--bh-interactive-ghost-hover)] focus-visible:shadow-[var(--elevation-button-focus)]",
        className
      )}
      {...props}
    >
      <CloseIcon
        aria-hidden="true"
        className="size-[var(--bh-tooltip-close-icon-size)]"
      />
    </button>
  )
}

function TooltipPointer({
  pointerPosition,
}: {
  pointerPosition: TooltipPointerPosition
}) {
  const side = getPointerSide(pointerPosition)
  if (!side) return null

  return (
    <span
      aria-hidden="true"
      data-pointer-side={side}
      data-slot="tooltip-pointer"
      className={cn(
        "pointer-events-none absolute z-[var(--bh-z-raised)]",
        pointerPlacement[pointerPosition as Exclude<TooltipPointerPosition, "none">]
      )}
    >
      {/* A square turned 45deg and cut along the surface edge. It takes the
          surface's fill and ring, so its outline is the same ring as
          the body in every color mode and theme. */}
      <span
        data-slot="tooltip-pointer-shape"
        className={cn(
          "absolute inset-[var(--bh-space-none)] overflow-visible",
          pointerClip[side]
        )}
      >
        <span className="absolute left-1/2 top-1/2 size-[calc(var(--bh-tooltip-pointer-width)*0.7071)] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[var(--bh-tooltip-bg)] shadow-[0_0_0_var(--bh-border-width-default)_var(--bh-tooltip-ring)]" />
      </span>
    </span>
  )
}

function getTooltipPlacement(pointerPosition: TooltipPointerPosition): {
  align: NonNullable<TooltipContentProps["align"]>
  side: TooltipSide
} {
  if (pointerPosition.startsWith("bottom")) {
    return {
      side: "top",
      align: pointerPosition.endsWith("left")
        ? "start"
        : pointerPosition.endsWith("right")
          ? "end"
          : "center",
    }
  }

  if (pointerPosition === "center-left") {
    return { side: "right", align: "center" }
  }

  if (pointerPosition === "center-right") {
    return { side: "left", align: "center" }
  }

  if (pointerPosition === "none") {
    return { side: "top", align: "center" }
  }

  return {
    side: "bottom",
    align: pointerPosition.endsWith("left")
      ? "start"
      : pointerPosition.endsWith("right")
        ? "end"
        : "center",
  }
}

function getPointerSide(pointerPosition: TooltipPointerPosition) {
  if (pointerPosition.startsWith("top")) return "top"
  if (pointerPosition.startsWith("bottom")) return "bottom"
  if (pointerPosition === "center-left") return "left"
  if (pointerPosition === "center-right") return "right"

  return null
}

/** The same place on the opposite edge, for a tooltip that flipped sides. */
function flipPointerPosition(
  pointerPosition: TooltipPointerPosition
): TooltipPointerPosition {
  if (pointerPosition === "none") return "none"
  if (pointerPosition === "center-left") return "center-right"
  if (pointerPosition === "center-right") return "center-left"

  return (
    pointerPosition.startsWith("top")
      ? pointerPosition.replace("top", "bottom")
      : pointerPosition.replace("bottom", "top")
  ) as TooltipPointerPosition
}

function hasRenderableContent(content: React.ReactNode) {
  return (
    content !== undefined &&
    content !== null &&
    content !== false &&
    content !== ""
  )
}

// The pointer box is a pointer-width square centred on the surface edge, so the
// turned square inside it pokes out by half the pointer width (a 90deg tip).
const pointerPlacement: Record<Exclude<TooltipPointerPosition, "none">, string> = {
  "top-left":
    "top-[calc(var(--bh-tooltip-pointer-width)/-2)] size-[var(--bh-tooltip-pointer-width)] [inset-inline-start:var(--bh-tooltip-pointer-inline-offset)]",
  "top-center":
    "top-[calc(var(--bh-tooltip-pointer-width)/-2)] left-1/2 size-[var(--bh-tooltip-pointer-width)] -translate-x-1/2 rtl:translate-x-1/2",
  "top-right":
    "top-[calc(var(--bh-tooltip-pointer-width)/-2)] size-[var(--bh-tooltip-pointer-width)] [inset-inline-end:var(--bh-tooltip-pointer-inline-offset)]",
  "bottom-left":
    "bottom-[calc(var(--bh-tooltip-pointer-width)/-2)] size-[var(--bh-tooltip-pointer-width)] [inset-inline-start:var(--bh-tooltip-pointer-inline-offset)]",
  "bottom-center":
    "bottom-[calc(var(--bh-tooltip-pointer-width)/-2)] left-1/2 size-[var(--bh-tooltip-pointer-width)] -translate-x-1/2 rtl:translate-x-1/2",
  "bottom-right":
    "bottom-[calc(var(--bh-tooltip-pointer-width)/-2)] size-[var(--bh-tooltip-pointer-width)] [inset-inline-end:var(--bh-tooltip-pointer-inline-offset)]",
  "center-right":
    "right-[calc(var(--bh-tooltip-pointer-width)/-2)] top-1/2 size-[var(--bh-tooltip-pointer-width)] -translate-y-1/2",
  "center-left":
    "left-[calc(var(--bh-tooltip-pointer-width)/-2)] top-1/2 size-[var(--bh-tooltip-pointer-width)] -translate-y-1/2",
}

// Keep only the half of the turned square that sits outside the surface, with
// room past the tip and sides for its outline and shadow.
const pointerClip = {
  top: "[clip-path:polygon(-100%_-100%,200%_-100%,200%_50%,-100%_50%)]",
  bottom: "[clip-path:polygon(-100%_50%,200%_50%,200%_200%,-100%_200%)]",
  left: "[clip-path:polygon(-100%_-100%,50%_-100%,50%_200%,-100%_200%)]",
  right: "[clip-path:polygon(50%_-100%,200%_-100%,200%_200%,50%_200%)]",
} as const

export {
  Tooltip,
  TooltipCloseButton,
  TooltipContent,
  TooltipPortal,
  TooltipProvider,
  TooltipRoot,
  TooltipShortcut,
  TooltipTrigger,
  tooltipContentVariants,
}
export type {
  TooltipCloseButtonProps,
  TooltipContentProps,
  TooltipPointerPosition,
  TooltipProps,
  TooltipShortcutProps,
  TooltipSize,
  TooltipTrackCursor,
  TooltipVariant,
}
