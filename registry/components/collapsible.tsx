"use client"

import * as React from "react"
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible"
import {
  KeyboardArrowDown as KeyboardArrowDownIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { cn } from "@/lib/utils"

type CollapsibleProps = React.ComponentProps<typeof CollapsiblePrimitive.Root>
type CollapsibleTriggerProps = React.ComponentPropsWithoutRef<
  typeof CollapsiblePrimitive.Trigger
>
type CollapsibleContentProps = React.ComponentPropsWithoutRef<
  typeof CollapsiblePrimitive.Content
>
type CollapsiblePanelProps = CollapsibleContentProps

const Collapsible = CollapsiblePrimitive.Root

const collapsibleMotion =
  "overflow-hidden data-[state=closed]:animate-[collapsible-up_var(--collapsible-panel-duration,var(--bh-duration-default))_var(--collapsible-panel-easing,var(--bh-easing-out))] data-[state=open]:animate-[collapsible-down_var(--collapsible-panel-duration,var(--bh-duration-default))_var(--collapsible-panel-easing,var(--bh-easing-out))]"

const CollapsibleTrigger = React.forwardRef<
  React.ElementRef<typeof CollapsiblePrimitive.Trigger>,
  CollapsibleTriggerProps
>(function CollapsibleTrigger({ asChild, children, className, ...props }, ref) {
  // With asChild the consumer supplies and styles the trigger element.
  if (asChild) {
    return (
      <CollapsiblePrimitive.Trigger
        asChild
        data-slot="collapsible-trigger"
        ref={ref}
        className={className}
        {...props}
      >
        {children}
      </CollapsiblePrimitive.Trigger>
    )
  }

  return (
    <CollapsiblePrimitive.Trigger
      data-slot="collapsible-trigger"
      ref={ref}
      className={cn(
        "group/collapsible-trigger flex w-full items-center justify-between gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-lg-8)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-lg-10)] text-start",
        "text-[length:var(--bh-text-body-md-medium-font-size)] font-[var(--bh-text-body-md-medium-font-weight)] leading-[var(--bh-text-body-md-medium-line-height)] tracking-[var(--bh-text-body-md-medium-letter-spacing)] text-[var(--bh-content-default)]",
        "outline-none transition-[background-color,box-shadow,color] hover:bg-[var(--bh-interactive-ghost-hover)] focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-[calc(var(--bh-border-width-default)*-1)] focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring)]",
        className
      )}
      {...props}
    >
      <span className="min-w-0 flex-1" dir="auto">
        {children}
      </span>
      <KeyboardArrowDownIcon
        aria-hidden="true"
        className="size-[var(--bh-space-3xl-16)] shrink-0 text-[var(--bh-content-subtle)] transition-transform duration-[var(--collapsible-panel-duration,var(--bh-duration-default))] ease-[var(--collapsible-panel-easing,var(--bh-easing-out))] group-data-[state=open]/collapsible-trigger:rotate-180"
      />
    </CollapsiblePrimitive.Trigger>
  )
})

const CollapsibleContent = React.forwardRef<
  React.ElementRef<typeof CollapsiblePrimitive.Content>,
  CollapsibleContentProps
>(function CollapsibleContent({ className, ...props }, ref) {
  return (
    <CollapsiblePrimitive.Content
      data-slot="collapsible-content"
      ref={ref}
      className={cn(
        collapsibleMotion,
        "px-[var(--bh-space-xl-12)] pb-[var(--bh-space-xl-12)] text-start text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-subtle)]",
        className
      )}
      {...props}
    />
  )
})

/**
 * Unstyled content that animates its height open and closed. Closed content
 * unmounts once the animation ends, so nothing in it can be focused or read.
 * Tune the motion with `--collapsible-panel-duration` and
 * `--collapsible-panel-easing`.
 */
const CollapsiblePanel = React.forwardRef<
  React.ElementRef<typeof CollapsiblePrimitive.Content>,
  CollapsiblePanelProps
>(function CollapsiblePanel({ className, ...props }, ref) {
  return (
    <CollapsiblePrimitive.Content
      data-slot="collapsible-panel"
      ref={ref}
      className={cn(collapsibleMotion, className)}
      {...props}
    />
  )
})

export { Collapsible, CollapsibleContent, CollapsiblePanel, CollapsibleTrigger }
export type {
  CollapsibleContentProps,
  CollapsiblePanelProps,
  CollapsibleProps,
  CollapsibleTriggerProps,
}
