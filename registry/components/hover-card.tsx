"use client"

import * as React from "react"
import * as HoverCardPrimitive from "@radix-ui/react-hover-card"

import { cn } from "@/lib/utils"

type HoverCardProps = React.ComponentProps<typeof HoverCardPrimitive.Root>
type HoverCardTriggerProps = React.ComponentPropsWithoutRef<
  typeof HoverCardPrimitive.Trigger
>
type HoverCardContentProps = React.ComponentPropsWithoutRef<
  typeof HoverCardPrimitive.Content
>

const HoverCard = HoverCardPrimitive.Root
const HoverCardTrigger = HoverCardPrimitive.Trigger
const HoverCardPortal = HoverCardPrimitive.Portal

// Radix sideOffset is numeric; this mirrors --bh-space-md-8.
const HOVER_CARD_SIDE_OFFSET_PX = 8

const HoverCardContent = React.forwardRef<
  React.ElementRef<typeof HoverCardPrimitive.Content>,
  HoverCardContentProps
>(function HoverCardContent(
  { align = "center", className, sideOffset = HOVER_CARD_SIDE_OFFSET_PX, ...props },
  ref
) {
  return (
    <HoverCardPortal>
      <HoverCardPrimitive.Content
        align={align}
        data-slot="hover-card-content"
        ref={ref}
        sideOffset={sideOffset}
        className={cn(
          "z-[var(--bh-z-popover)] w-[var(--bh-space-18xl-320)] rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-3xl-16)] text-start text-[var(--bh-content-default)] shadow-[var(--elevation-popover)] bh-shadow-behind [--bh-shadow-behind:var(--elevation-popover)] outline-none",
          className
        )}
        {...props}
      />
    </HoverCardPortal>
  )
})

export { HoverCard, HoverCardContent, HoverCardPortal, HoverCardTrigger }
export type { HoverCardContentProps, HoverCardProps, HoverCardTriggerProps }
