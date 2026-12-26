"use client"

import * as React from "react"
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area"

import { cn } from "@/lib/utils"

type ScrollAreaOrientation = "vertical" | "horizontal" | "both"
type ScrollAreaProps = React.ComponentPropsWithoutRef<
  typeof ScrollAreaPrimitive.Root
> & {
  orientation?: ScrollAreaOrientation
  viewportProps?: React.ComponentPropsWithoutRef<
    typeof ScrollAreaPrimitive.Viewport
  >
}
type ScrollBarProps = React.ComponentPropsWithoutRef<
  typeof ScrollAreaPrimitive.ScrollAreaScrollbar
>

const ScrollArea = React.forwardRef<
  React.ElementRef<typeof ScrollAreaPrimitive.Root>,
  ScrollAreaProps
>(function ScrollArea(
  {
    children,
    className,
    orientation = "vertical",
    viewportProps,
    ...props
  },
  ref
) {
  const hasVerticalScrollbar =
    orientation === "vertical" || orientation === "both"
  const hasHorizontalScrollbar =
    orientation === "horizontal" || orientation === "both"

  return (
    <ScrollAreaPrimitive.Root
      data-orientation={orientation}
      data-slot="scroll-area"
      ref={ref}
      // A flex column lets the viewport shrink to the root, so a root with
      // only a max height (no height) still scrolls instead of clipping.
      className={cn("relative flex flex-col overflow-hidden", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        {...viewportProps}
        tabIndex={viewportProps?.tabIndex ?? 0}
        className={cn("bh-scroll-surface size-full min-h-0 flex-1 rounded-[inherit] outline-none focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-[calc(var(--bh-border-width-default)*-1)] focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring)]", viewportProps?.className)}
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      {hasVerticalScrollbar ? <ScrollBar orientation="vertical" /> : null}
      {hasHorizontalScrollbar ? <ScrollBar orientation="horizontal" /> : null}
      {orientation === "both" ? <ScrollAreaPrimitive.Corner /> : null}
    </ScrollAreaPrimitive.Root>
  )
})

const ScrollBar = React.forwardRef<
  React.ElementRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>,
  ScrollBarProps
>(function ScrollBar({ className, orientation = "vertical", ...props }, ref) {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      data-orientation={orientation}
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      ref={ref}
      className={cn(
        "flex touch-none select-none bg-transparent p-[var(--bh-space-xxs-2)] data-[state=visible]:animate-[bh-backdrop-in_var(--bh-duration-fast)_var(--bh-easing-out)] data-[state=hidden]:animate-[bh-backdrop-out_var(--bh-duration-default)_var(--bh-easing-out)]",
        orientation === "vertical" &&
          "h-full w-[var(--bh-space-lg-10)] border-s border-s-transparent",
        orientation === "horizontal" &&
          "h-[var(--bh-space-lg-10)] flex-col border-t border-t-transparent",
        className
      )}
      {...props}
    >
      <ScrollAreaPrimitive.ScrollAreaThumb
        data-slot="scroll-area-thumb"
        className="relative flex-1 rounded-[var(--bh-radius-full)] bg-[var(--bh-border-default)]"
      />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  )
})

export { ScrollArea, ScrollBar }
export type { ScrollAreaOrientation, ScrollAreaProps, ScrollBarProps }
