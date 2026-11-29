"use client"

/**
 * Deprecated: Sheet is now Slideout. Removal is planned for 0.15.0.
 *
 * Every Sheet part forwards to the Slideout part of the same name. The only
 * difference is the size name: Sheet's `default` is Slideout's `md`.
 */

import * as React from "react"

import {
  Slideout,
  SlideoutBody,
  SlideoutClose,
  SlideoutCloseButton,
  SlideoutContent,
  SlideoutDescription,
  SlideoutFooter,
  SlideoutHeader,
  SlideoutOverlay,
  SlideoutPortal,
  SlideoutTitle,
  SlideoutTrigger,
  slideoutContentVariants,
  type SlideoutBodyProps,
  type SlideoutCloseButtonProps,
  type SlideoutCloseProps,
  type SlideoutContentProps,
  type SlideoutDescriptionProps,
  type SlideoutFooterProps,
  type SlideoutHeaderProps,
  type SlideoutOverlayProps,
  type SlideoutPortalProps,
  type SlideoutProps,
  type SlideoutSide,
  type SlideoutTitleProps,
  type SlideoutTriggerProps,
} from "@/components/ui/slideout"

type SheetSide = SlideoutSide
type SheetSize = "sm" | "default" | "lg"

type SheetRootProps = SlideoutProps
type SheetTriggerProps = SlideoutTriggerProps
type SheetCloseProps = SlideoutCloseProps
type SheetPortalProps = SlideoutPortalProps
type SheetOverlayProps = SlideoutOverlayProps
type SheetContentProps = Omit<SlideoutContentProps, "size"> & {
  size?: SheetSize | null
}
type SheetHeaderProps = SlideoutHeaderProps
type SheetFooterProps = SlideoutFooterProps
type SheetBodyProps = SlideoutBodyProps
type SheetTitleProps = SlideoutTitleProps
type SheetDescriptionProps = SlideoutDescriptionProps
type SheetCloseButtonProps = SlideoutCloseButtonProps

function toSlideoutSize(size: SheetSize | null | undefined) {
  return size === "default" || size == null ? "md" : size
}

/** @deprecated Use Slideout. */
const Sheet = Slideout
/** @deprecated Use SlideoutTrigger. */
const SheetTrigger = SlideoutTrigger
/** @deprecated Use SlideoutClose. */
const SheetClose = SlideoutClose
/** @deprecated Use SlideoutPortal. */
const SheetPortal = SlideoutPortal
/** @deprecated Use SlideoutOverlay. */
const SheetOverlay = SlideoutOverlay
/** @deprecated Use SlideoutHeader. */
const SheetHeader = SlideoutHeader
/** @deprecated Use SlideoutBody. */
const SheetBody = SlideoutBody
/** @deprecated Use SlideoutFooter. */
const SheetFooter = SlideoutFooter
/** @deprecated Use SlideoutTitle. */
const SheetTitle = SlideoutTitle
/** @deprecated Use SlideoutDescription. */
const SheetDescription = SlideoutDescription
/** @deprecated Use SlideoutCloseButton. */
const SheetCloseButton = SlideoutCloseButton

/** @deprecated Use SlideoutContent (size `default` is now `md`). */
const SheetContent = React.forwardRef<
  React.ElementRef<typeof SlideoutContent>,
  SheetContentProps
>(function SheetContent({ size, ...props }, ref) {
  return <SlideoutContent ref={ref} size={toSlideoutSize(size)} {...props} />
})

/** @deprecated Use slideoutContentVariants (size `default` is now `md`). */
function sheetContentVariants({
  className,
  side,
  size,
}: {
  className?: string
  side?: SheetSide | null
  size?: SheetSize | null
} = {}) {
  return slideoutContentVariants({ className, side, size: toSlideoutSize(size) })
}

export {
  Sheet,
  SheetBody,
  SheetClose,
  SheetCloseButton,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
  sheetContentVariants,
}
export type {
  SheetBodyProps,
  SheetCloseButtonProps,
  SheetCloseProps,
  SheetContentProps,
  SheetDescriptionProps,
  SheetFooterProps,
  SheetHeaderProps,
  SheetOverlayProps,
  SheetPortalProps,
  SheetRootProps,
  SheetSide,
  SheetSize,
  SheetTitleProps,
  SheetTriggerProps,
}
