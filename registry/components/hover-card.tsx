"use client"

import * as React from "react"
import * as HoverCardPrimitive from "@radix-ui/react-hover-card"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Hover Card shares Popover's surface: the same padding, radius, width scale,
// max width, arrow and elevation, so the two floating cards match.
const hoverCardContentVariants = cva(
  [
    "bh-popup-motion z-[var(--bh-z-overlay)] grid max-w-[var(--bh-popover-max-width)] gap-[var(--bh-space-xl-12)]",
    "rounded-[var(--bh-popover-radius)] bg-[var(--bh-popover-bg)] p-[var(--bh-popover-padding)]",
    "text-start text-[var(--bh-content-default)] shadow-[var(--elevation-popover-shadow)] bh-shadow-behind [--bh-shadow-behind:var(--elevation-popover-shadow)] bh-surface-ring [--bh-surface-ring:var(--elevation-popover-ring)]",
    "font-[var(--bh-font-family)] tracking-[var(--bh-text-base-letter-spacing)]",
  ],
  {
    variants: {
      size: {
        sm: "w-[var(--bh-popover-sm-width)]",
        md: "w-[var(--bh-popover-md-width)]",
        lg: "w-[var(--bh-popover-lg-width)]",
        auto: "w-max",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

type HoverCardProps = React.ComponentProps<typeof HoverCardPrimitive.Root>
type HoverCardTriggerProps = React.ComponentPropsWithoutRef<
  typeof HoverCardPrimitive.Trigger
>
type HoverCardContentProps = React.ComponentPropsWithoutRef<
  typeof HoverCardPrimitive.Content
> &
  VariantProps<typeof hoverCardContentVariants> & {
    /** Shows Popover's 12 × 8 arrow pointing at the trigger. Off by default. */
    showArrow?: boolean
  }
type HoverCardHeaderProps = React.ComponentProps<"div">
type HoverCardHeadingProps = React.ComponentProps<"div">
type HoverCardTitleProps = React.ComponentProps<"p">
type HoverCardSubtitleProps = React.ComponentProps<"p">
type HoverCardDescriptionProps = React.ComponentProps<"p">
type HoverCardMetaProps = React.ComponentProps<"ul">
type HoverCardMetaItemProps = React.ComponentProps<"li">
type HoverCardFooterProps = React.ComponentProps<"div">

type HoverCardContextValue = {
  contentId: string
  open: boolean
}

const HoverCardContext = React.createContext<HoverCardContextValue | null>(null)

// Tracks open state (controlled or not) so the trigger can point
// aria-describedby at the card while it is open.
function HoverCard({
  defaultOpen = false,
  onOpenChange,
  open: openProp,
  ...props
}: HoverCardProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const open = openProp ?? uncontrolledOpen
  const contentId = `bh-hover-card-${React.useId().replace(/:/g, "")}`
  const handleOpenChange = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setUncontrolledOpen(next)
      onOpenChange?.(next)
    },
    [onOpenChange, openProp]
  )
  const context = React.useMemo(() => ({ contentId, open }), [contentId, open])

  return (
    <HoverCardContext.Provider value={context}>
      <HoverCardPrimitive.Root
        onOpenChange={handleOpenChange}
        open={open}
        {...props}
      />
    </HoverCardContext.Provider>
  )
}

// Radix renders the trigger as an <a>. Without an href an <a> is not
// focusable, so keyboard and touch users could never open the card. A plain
// text trigger joins the tab order; an href or an asChild element keeps its
// own focus behaviour. A mouse click also focuses the trigger; that focus does
// not count, or the card a click just closed would open again.
const HoverCardTrigger = React.forwardRef<
  React.ElementRef<typeof HoverCardPrimitive.Trigger>,
  HoverCardTriggerProps
>(function HoverCardTrigger(
  {
    "aria-describedby": describedBy,
    asChild,
    className,
    href,
    onFocus,
    onPointerDown,
    tabIndex,
    ...props
  },
  ref
) {
  const context = React.useContext(HoverCardContext)
  const pressedRef = React.useRef(false)
  const release = React.useCallback(() => {
    pressedRef.current = false
  }, [])
  const describedByIds =
    [describedBy, context?.open ? context.contentId : undefined]
      .filter(Boolean)
      .join(" ") || undefined

  return (
    <HoverCardPrimitive.Trigger
      aria-describedby={describedByIds}
      asChild={asChild}
      // The card is placed against the trigger, so a button used here keeps its size while it is pressed.
      data-press="still"
      data-slot="hover-card-trigger"
      href={href}
      onFocus={(event) => {
        onFocus?.(event)
        // Radix opens the card on focus unless the event is prevented. Focus itself still moves.
        if (pressedRef.current) event.preventDefault()
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        // A tap has no hover, so its focus still opens the card.
        if (event.pointerType === "touch") return
        pressedRef.current = true
        const { ownerDocument } = event.currentTarget
        ownerDocument.addEventListener("pointerup", release, { once: true })
        ownerDocument.addEventListener("pointercancel", release, { once: true })
      }}
      ref={ref}
      tabIndex={tabIndex ?? (asChild || href !== undefined ? undefined : 0)}
      className={cn(
        !asChild &&
          "rounded-[var(--bh-radius-sm-4)] outline-none focus-visible:shadow-[var(--elevation-component-focus-ring-sm)]",
        className
      )}
      {...props}
    />
  )
})

const HoverCardPortal = HoverCardPrimitive.Portal

// Radix sideOffset and collisionPadding are numeric; these mirror
// --bh-popover-offset-default (8) and Popover's collision padding (8).
const HOVER_CARD_SIDE_OFFSET_PX = 8
const HOVER_CARD_COLLISION_PADDING_PX = 8

const HoverCardContent = React.forwardRef<
  React.ElementRef<typeof HoverCardPrimitive.Content>,
  HoverCardContentProps
>(function HoverCardContent(
  {
    align = "center",
    children,
    className,
    collisionPadding = HOVER_CARD_COLLISION_PADDING_PX,
    id,
    showArrow = false,
    sideOffset = HOVER_CARD_SIDE_OFFSET_PX,
    size,
    ...props
  },
  ref
) {
  const context = React.useContext(HoverCardContext)

  return (
    <HoverCardPortal>
      <HoverCardPrimitive.Content
        align={align}
        collisionPadding={collisionPadding}
        data-size={size ?? "md"}
        data-slot="hover-card-content"
        id={context?.contentId ?? id}
        ref={ref}
        sideOffset={sideOffset}
        className={cn(hoverCardContentVariants({ size }), className)}
        {...props}
      >
        {showArrow ? (
          <HoverCardPrimitive.Arrow asChild>
            <HoverCardArrowShape data-slot="hover-card-arrow" />
          </HoverCardPrimitive.Arrow>
        ) : null}
        {children}
      </HoverCardPrimitive.Content>
    </HoverCardPortal>
  )
})

type HoverCardArrowShapeProps = React.ComponentPropsWithoutRef<"span"> & {
  // Radix's Arrow passes SVG attributes through asChild; a span has no use for them.
  height?: number
  preserveAspectRatio?: string
  viewBox?: string
  width?: number
}

// Same arrow as Popover: a square turned 45deg and cut along the surface edge,
// on the surface's fill and ring (no drop shadow, which would turn with it).
const HoverCardArrowShape = React.forwardRef<HTMLSpanElement, HoverCardArrowShapeProps>(
  function HoverCardArrowShape(
    {
      className,
      height: _height,
      preserveAspectRatio: _preserveAspectRatio,
      viewBox: _viewBox,
      width: _width,
      ...props
    },
    ref
  ) {
    return (
      <span
        aria-hidden="true"
        ref={ref}
        className={cn(
          "pointer-events-none relative block h-[var(--bh-popover-arrow-depth)] w-[var(--bh-popover-arrow-width)]",
          "[clip-path:polygon(-100%_0,200%_0,200%_400%,-100%_400%)]",
          className
        )}
        {...props}
      >
        <span className="absolute left-1/2 top-0 size-[calc(var(--bh-popover-arrow-width)*0.7071)] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[var(--bh-popover-bg)] shadow-[0_0_0_var(--bh-border-width-default)_var(--elevation-popover-ring)]" />
      </span>
    )
  }
)

/** Media (an Avatar), the heading and an optional trailing Badge in one row. */
function HoverCardHeader({ className, ...props }: HoverCardHeaderProps) {
  return (
    <div
      data-slot="hover-card-header"
      className={cn("flex min-w-0 items-center gap-[var(--bh-space-xl-12)]", className)}
      {...props}
    />
  )
}

/** Stacks the title and subtitle; takes the free width in the header. */
function HoverCardHeading({ className, ...props }: HoverCardHeadingProps) {
  return (
    <div
      data-slot="hover-card-heading"
      className={cn("grid min-w-0 flex-1", className)}
      {...props}
    />
  )
}

function HoverCardTitle({ className, dir = "auto", ...props }: HoverCardTitleProps) {
  return (
    <p
      data-slot="hover-card-title"
      dir={dir}
      className={cn(
        "m-0 min-w-0 break-words text-start text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)] text-[var(--bh-content-default)]",
        className
      )}
      {...props}
    />
  )
}

const hoverCardSmallTextClassName =
  "m-0 min-w-0 break-words text-start text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)] text-[var(--bh-content-subtle)]"

/** Role, domain, file type or date under the title. */
function HoverCardSubtitle({ className, dir = "auto", ...props }: HoverCardSubtitleProps) {
  return (
    <p
      data-slot="hover-card-subtitle"
      dir={dir}
      className={cn(hoverCardSmallTextClassName, className)}
      {...props}
    />
  )
}

function HoverCardDescription({ className, dir = "auto", ...props }: HoverCardDescriptionProps) {
  return (
    <p
      data-slot="hover-card-description"
      dir={dir}
      className={cn(hoverCardSmallTextClassName, className)}
      {...props}
    />
  )
}

/** A short list of icon + text facts. Keep it to two to four rows. */
function HoverCardMeta({ className, ...props }: HoverCardMetaProps) {
  return (
    <ul
      data-slot="hover-card-meta"
      className={cn("m-0 grid min-w-0 list-none gap-[var(--bh-space-xs-4)] p-0", className)}
      {...props}
    />
  )
}

/** One meta row. Its icon is one step quieter (muted) than its subtle text. */
function HoverCardMetaItem({ className, ...props }: HoverCardMetaItemProps) {
  return (
    <li
      data-slot="hover-card-meta-item"
      className={cn(
        hoverCardSmallTextClassName,
        "flex items-center gap-[var(--bh-space-sm-6)] [&_svg]:size-[var(--bh-space-3xl-16)] [&_svg]:shrink-0 [&_svg]:text-[var(--bh-content-muted)]",
        className
      )}
      {...props}
    />
  )
}

/** Links (Link Button sm), at most two. Never destructive actions. */
function HoverCardFooter({ className, ...props }: HoverCardFooterProps) {
  return (
    <div
      data-slot="hover-card-footer"
      className={cn("flex min-w-0 flex-wrap items-center gap-[var(--bh-space-xl-12)]", className)}
      {...props}
    />
  )
}

export {
  HoverCard,
  HoverCardContent,
  HoverCardDescription,
  HoverCardFooter,
  HoverCardHeader,
  HoverCardHeading,
  HoverCardMeta,
  HoverCardMetaItem,
  HoverCardPortal,
  HoverCardSubtitle,
  HoverCardTitle,
  HoverCardTrigger,
  hoverCardContentVariants,
}
export type {
  HoverCardContentProps,
  HoverCardDescriptionProps,
  HoverCardFooterProps,
  HoverCardHeaderProps,
  HoverCardHeadingProps,
  HoverCardMetaItemProps,
  HoverCardMetaProps,
  HoverCardProps,
  HoverCardSubtitleProps,
  HoverCardTitleProps,
  HoverCardTriggerProps,
}
