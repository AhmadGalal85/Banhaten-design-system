"use client"

import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import {
  KeyboardArrowDown as KeyboardArrowDownIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { cva, type VariantProps } from "class-variance-authority"

import { useSoundChange } from "@/hooks/use-interaction-sound"
import { cn } from "@/lib/utils"

const accordionVariants = cva("w-full", {
  variants: {
    variant: {
      default:
        "[&>[data-slot=accordion-item]]:border-b-[length:var(--bh-space-xxxs-1)] [&>[data-slot=accordion-item]]:border-[color:var(--bh-border-subtle)] [&>[data-slot=accordion-item]:last-child]:border-b-0",
      bordered:
        "rounded-[var(--bh-radius-md-6)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] [&>[data-slot=accordion-item]]:border-b-[length:var(--bh-space-xxxs-1)] [&>[data-slot=accordion-item]]:border-[color:var(--bh-border-subtle)] [&>[data-slot=accordion-item]:last-child]:border-b-0",
      cards:
        "flex flex-col gap-[var(--bh-space-md-8)] [&>[data-slot=accordion-item]]:rounded-[var(--bh-radius-xl-10)] [&>[data-slot=accordion-item]]:bg-[var(--bh-bg-default)] [&>[data-slot=accordion-item]]:outline-solid [&>[data-slot=accordion-item]]:outline-[length:var(--bh-border-width-default)] [&>[data-slot=accordion-item]]:outline-offset-[calc(var(--bh-border-width-default)*-1)] [&>[data-slot=accordion-item]]:outline-[color:var(--bh-border-subtle)] [&>[data-slot=accordion-item]]:shadow-[var(--elevation-accordion-item)]",
      /** Figma style name for `cards`. */
      boxed:
        "flex flex-col gap-[var(--bh-space-md-8)] [&>[data-slot=accordion-item]]:rounded-[var(--bh-radius-xl-10)] [&>[data-slot=accordion-item]]:bg-[var(--bh-bg-default)] [&>[data-slot=accordion-item]]:outline-solid [&>[data-slot=accordion-item]]:outline-[length:var(--bh-border-width-default)] [&>[data-slot=accordion-item]]:outline-offset-[calc(var(--bh-border-width-default)*-1)] [&>[data-slot=accordion-item]]:outline-[color:var(--bh-border-subtle)] [&>[data-slot=accordion-item]]:shadow-[var(--elevation-accordion-item)]",
      soft: "rounded-[var(--bh-radius-md-6)] bg-[var(--bh-bg-neutral-subtle)] p-[var(--bh-space-xs-4)] [&>[data-slot=accordion-item]]:rounded-[var(--bh-radius-xs-2)] [&>[data-slot=accordion-item]]:[--accordion-padding-x:var(--bh-space-xl-12)]",
    },
    size: {
      sm: "[--accordion-gap:var(--bh-space-md-8)] [--accordion-icon-size:var(--bh-space-4xl-20)] [--accordion-padding-x:var(--bh-space-xl-12)] [--accordion-padding-y:var(--bh-space-xl-12)] [--accordion-title-gap:var(--bh-space-xs-4)] [&_[data-slot=accordion-content]]:text-[length:var(--bh-text-body-sm-regular-font-size)] [&_[data-slot=accordion-content]]:leading-[var(--bh-text-body-sm-regular-line-height)] [&_[data-slot=accordion-trigger]]:text-[length:var(--bh-text-body-md-semibold-font-size)] [&_[data-slot=accordion-trigger]]:leading-[var(--bh-text-body-md-semibold-line-height)]",
      default: "",
      lg: "[--accordion-padding-x:var(--bh-space-5xl-24)] [--accordion-padding-y:var(--bh-space-5xl-24)] [--accordion-title-gap:var(--bh-space-md-8)] [&_[data-slot=accordion-content]]:text-[length:var(--bh-text-body-lg-regular-font-size)] [&_[data-slot=accordion-content]]:leading-[var(--bh-text-body-lg-regular-line-height)]",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
})

function Accordion({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root> &
  VariantProps<typeof accordionVariants>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      data-size={size ?? "default"}
      data-variant={variant ?? "default"}
      className={cn(accordionVariants({ variant, size }), className)}
      {...props}
    />
  )
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        // Keep the answer anchored. The closed trigger extends into this inset for a full-row hit area.
        "[--accordion-inset:calc(var(--accordion-padding-y,var(--bh-space-4xl-20))-var(--accordion-title-gap,var(--bh-space-sm-6)))] pb-[var(--accordion-inset)]",
        // With a leading icon the panel lines up under the title, as in Figma.
        "overflow-hidden transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-[var(--bh-opacity-50)] [&:has([data-slot=accordion-trigger-icon])>[data-slot=accordion-content]>div]:ps-[calc(var(--accordion-padding-x,var(--bh-space-4xl-20))+var(--accordion-icon-size,var(--bh-space-5xl-24))+var(--accordion-gap,var(--bh-space-xl-12)))]",
        className
      )}
      {...props}
    />
  )
}

type AccordionTriggerProps = React.ComponentProps<typeof AccordionPrimitive.Trigger> & {
  /** Leading glyph before the title (Figma Icon), sized like the chevron. */
  icon?: React.ReactNode
  /** Badge or count shown right after the title (Figma Badge). */
  badge?: React.ReactNode
}

function AccordionTrigger({
  className,
  children,
  dir,
  icon,
  badge,
  ...props
}: AccordionTriggerProps) {
  const click = useSoundChange(props.onClick, (event) => {
    const trigger = event.currentTarget
    if (event.defaultPrevented || trigger.getAttribute("aria-disabled") === "true") return
    return trigger.getAttribute("aria-expanded") === "true" ? "collapse" : "expand"
  })
  const triggerDirection = dir ?? getTextDirection(children)

  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        dir={triggerDirection}
        data-slot="accordion-trigger"
        className={cn(
          "flex flex-1 items-start justify-between gap-[var(--accordion-gap,var(--bh-space-xl-12))] rounded-[var(--bh-radius-md-6)] px-[var(--accordion-padding-x,var(--bh-space-4xl-20))] py-[var(--accordion-padding-y,var(--bh-space-4xl-20))] text-start text-[length:var(--bh-text-body-lg-semibold-font-size)] font-[var(--bh-text-body-lg-semibold-font-weight)] leading-[var(--bh-text-body-lg-semibold-line-height)] tracking-[var(--bh-text-body-lg-semibold-letter-spacing)] data-[state=closed]:-mb-[var(--accordion-inset)] data-[state=open]:pb-[var(--accordion-title-gap,var(--bh-space-sm-6))] text-[var(--bh-content-default)] outline-none transition-[background-color,color,box-shadow] hover:text-[var(--bh-content-default)] focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-[calc(var(--bh-border-width-default)*-1)] focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--bh-opacity-50)] data-[disabled]:pointer-events-none data-[disabled]:opacity-[var(--bh-opacity-50)] [&[data-state=open]>svg]:rotate-180 [&_svg]:shrink-0 [&_svg]:size-[var(--accordion-icon-size,var(--bh-space-5xl-24))]",
          className
        )}
        {...props}
        onClick={click}
      >
        {icon != null ? (
          <span
            aria-hidden="true"
            data-slot="accordion-trigger-icon"
            className="inline-flex shrink-0 text-[var(--bh-content-subtle)]"
          >
            {icon}
          </span>
        ) : null}
        <span dir="auto" className="min-w-0 flex-1 text-start">
          {badge != null ? (
            <span className="flex flex-wrap items-center gap-[var(--bh-space-sm-6)]">
              <span className="min-w-0">{children}</span>
              <span data-slot="accordion-badge" className="inline-flex shrink-0">
                {badge}
              </span>
            </span>
          ) : (
            children
          )}
        </span>
        <KeyboardArrowDownIcon
          aria-hidden="true"
          data-slot="accordion-chevron"
          className="pointer-events-none mt-[var(--bh-space-xxs-2)] shrink-0 text-[var(--bh-content-muted)] transition-transform duration-[var(--bh-duration-default)] ease-[var(--bh-easing-out)]"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden text-[length:var(--bh-text-body-md-regular-font-size)] font-[var(--bh-text-body-md-regular-font-weight)] leading-[var(--bh-text-body-md-regular-line-height)] tracking-[var(--bh-text-body-md-regular-letter-spacing)] text-[var(--bh-content-subtle)] data-[state=closed]:animate-[accordion-up_var(--bh-duration-accordion)_var(--bh-easing-out)] data-[state=open]:animate-[accordion-down_var(--bh-duration-accordion)_var(--bh-easing-out)]"
      {...props}
    >
      <div dir="auto" className={cn("px-[var(--accordion-padding-x,var(--bh-space-4xl-20))] pt-0 pb-[var(--accordion-title-gap,var(--bh-space-sm-6))]", className)}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

function getTextDirection(children: React.ReactNode) {
  const text = getNodeText(children)

  for (const character of text) {
    if (/[\u0590-\u08ff]/.test(character)) {
      return "rtl"
    }

    if (/[A-Za-z]/.test(character)) {
      return "ltr"
    }
  }

  return undefined
}

function getNodeText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node)
  }

  if (Array.isArray(node)) {
    return node.map(getNodeText).join("")
  }

  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return getNodeText(node.props.children)
  }

  return ""
}

export type { AccordionTriggerProps }
export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  accordionVariants,
}
