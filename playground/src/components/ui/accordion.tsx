"use client"

import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { ChevronDownIcon } from "lucide-react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const accordionVariants = cva("w-full", {
  variants: {
    variant: {
      default:
        "[&>[data-slot=accordion-item]]:border-b [&>[data-slot=accordion-item]]:border-border [&>[data-slot=accordion-item]:last-child]:border-b-0",
      bordered:
        "rounded-md border border-border bg-card [&>[data-slot=accordion-item]]:border-b [&>[data-slot=accordion-item]]:border-border [&>[data-slot=accordion-item]:last-child]:border-b-0 [&_[data-slot=accordion-content]>div]:px-4 [&_[data-slot=accordion-trigger]]:px-4",
      cards:
        "flex flex-col gap-2 [&>[data-slot=accordion-item]]:rounded-md [&>[data-slot=accordion-item]]:border [&>[data-slot=accordion-item]]:border-border [&>[data-slot=accordion-item]]:bg-card [&>[data-slot=accordion-item]]:shadow-[var(--shadow-accordion-item)] [&_[data-slot=accordion-content]>div]:px-4 [&_[data-slot=accordion-trigger]]:px-4",
      soft: "rounded-md bg-[var(--bh-bg-neutral-subtle)] p-1 [&>[data-slot=accordion-item]]:rounded-sm [&_[data-slot=accordion-content]>div]:px-3 [&_[data-slot=accordion-trigger]]:px-3",
    },
    size: {
      sm: "[&_[data-slot=accordion-content]>div]:pb-3 [&_[data-slot=accordion-content]]:text-xs [&_[data-slot=accordion-trigger]]:py-3 [&_[data-slot=accordion-trigger]]:text-xs",
      default: "",
      lg: "[&_[data-slot=accordion-content]>div]:pb-5 [&_[data-slot=accordion-content]]:text-base [&_[data-slot=accordion-trigger]]:py-5 [&_[data-slot=accordion-trigger]]:text-base",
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
        "overflow-hidden transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-start text-sm font-medium outline-none transition-[background-color,color,box-shadow] hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&[data-state=open]>svg]:rotate-180 [&_svg]:size-4",
          className
        )}
        {...props}
      >
        <span dir="auto" className="min-w-0">
          {children}
        </span>
        <ChevronDownIcon
          aria-hidden="true"
          data-slot="accordion-chevron"
          className="pointer-events-none mt-0.5 shrink-0 text-muted-foreground transition-transform duration-200"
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
      className="overflow-hidden text-sm text-muted-foreground data-[state=closed]:animate-[accordion-up_180ms_ease-out] data-[state=open]:animate-[accordion-down_180ms_ease-out]"
      {...props}
    >
      <div dir="auto" className={cn("pt-0 pb-4 leading-6", className)}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  accordionVariants,
}
