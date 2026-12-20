"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { cva, type VariantProps } from "class-variance-authority"
import { Close as CloseIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"
import { useOpenSound } from "@/hooks/use-interaction-sound"
import { cn } from "@/lib/utils"

type SlideoutSide = "start" | "end" | "top" | "bottom"
type SlideoutSize = "sm" | "md" | "lg"
type SlideoutVariant = "floating" | "full"

/*
 * Floating panels sit 8px inside every edge they touch, with a 12px radius and a
 * border/subtle stroke (the Figma Slideout). Full panels sit flush against their
 * edge, full height or full width. Below 640 a start or end panel of either kind
 * fills the screen, as the Figma mobile Slideout does.
 *
 * Widths cap at the containing block, not 100vw, so a panel portalled into a
 * smaller `contain: layout` frame still fits it.
 */
const slideoutContentVariants = cva(
  [
    "fixed z-[var(--bh-z-overlay)] flex flex-col overflow-hidden bh-fill-children bg-[var(--bh-bg-raised)] text-[var(--bh-content-default)]",
    "outline-none",
    "data-[state=open]:animate-in data-[state=closed]:animate-out",
  ],
  {
    variants: {
      side: {
        bottom:
          "data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom",
        end: "data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right rtl:data-[state=open]:slide-in-from-left rtl:data-[state=closed]:slide-out-to-left",
        start:
          "data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left rtl:data-[state=open]:slide-in-from-right rtl:data-[state=closed]:slide-out-to-right",
        top: "data-[state=open]:slide-in-from-top data-[state=closed]:slide-out-to-top",
      },
      size: {
        sm: "",
        md: "",
        lg: "",
      },
      variant: {
        floating: "",
        full: "",
      },
    },
    compoundVariants: [
      // Floating: 8px from the edges it touches, rounded, outlined, no shadow.
      {
        side: ["start", "end"],
        variant: "floating",
        className:
          "inset-y-[var(--bh-space-md-8)] max-w-[calc(100%-var(--bh-space-3xl-16))] rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)]",
      },
      { side: "end", variant: "floating", className: "end-[var(--bh-space-md-8)]" },
      { side: "start", variant: "floating", className: "start-[var(--bh-space-md-8)]" },
      {
        side: ["top", "bottom"],
        variant: "floating",
        className:
          "inset-x-[var(--bh-space-md-8)] max-h-[calc(100%-var(--bh-space-8xl-48))] rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)]",
      },
      { side: "top", variant: "floating", className: "top-[var(--bh-space-md-8)]" },
      { side: "bottom", variant: "floating", className: "bottom-[var(--bh-space-md-8)]" },
      // Full: flush against the edge, one border on the inner side.
      {
        side: ["start", "end"],
        variant: "full",
        className: "inset-y-0 max-w-full border-[var(--bh-border-subtle)]",
      },
      { side: "end", variant: "full", className: "end-0 border-s" },
      { side: "start", variant: "full", className: "start-0 border-e" },
      {
        side: ["top", "bottom"],
        variant: "full",
        className: "inset-x-0 max-h-[calc(100%-var(--bh-space-8xl-48))] border-[var(--bh-border-subtle)]",
      },
      { side: "top", variant: "full", className: "top-0 border-b" },
      { side: "bottom", variant: "full", className: "bottom-0 border-t" },
      // Below 640 a side panel fills the screen.
      {
        side: ["start", "end"],
        className:
          "max-sm:inset-0 max-sm:w-full max-sm:max-w-full max-sm:rounded-none max-sm:border-0",
      },
      { side: ["start", "end"], size: "sm", className: "w-[var(--bh-width-xs-320)]" },
      { side: ["start", "end"], size: "md", className: "w-[var(--bh-width-sm-384)]" },
      { side: ["start", "end"], size: "lg", className: "w-[var(--bh-width-lg-512)]" },
      { side: ["top", "bottom"], size: "sm", className: "min-h-[var(--bh-space-12xl-128)]" },
      { side: ["top", "bottom"], size: "md", className: "min-h-[var(--bh-space-16xl-256)]" },
      { side: ["top", "bottom"], size: "lg", className: "min-h-[var(--bh-space-17xl-288)]" },
    ],
    defaultVariants: {
      side: "end",
      size: "md",
      variant: "floating",
    },
  }
)

type SlideoutProps = React.ComponentProps<typeof DialogPrimitive.Root>
type SlideoutTriggerProps = React.ComponentProps<typeof DialogPrimitive.Trigger>
type SlideoutCloseProps = React.ComponentProps<typeof DialogPrimitive.Close>
type SlideoutPortalProps = React.ComponentProps<typeof DialogPrimitive.Portal>
type SlideoutOverlayProps = React.ComponentPropsWithoutRef<
  typeof DialogPrimitive.Overlay
>
type SlideoutContentProps = React.ComponentPropsWithoutRef<
  typeof DialogPrimitive.Content
> &
  VariantProps<typeof slideoutContentVariants> & {
    /** Accessible name of the header's close button. */
    closeLabel?: string
    /** Portal target. Defaults to document.body. */
    container?: SlideoutPortalProps["container"]
    overlayClassName?: string
    /** Shows the close button at the end of SlideoutHeader. */
    showCloseButton?: boolean
  }
type SlideoutHeaderProps = React.ComponentProps<"header"> & {
  /** A text action beside the title, usually an inline link Button such as "Clear all". */
  action?: React.ReactNode
}
type SlideoutBodyProps = React.ComponentProps<"div">
type SlideoutFooterProps = React.ComponentProps<"footer">
type SlideoutTitleProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
type SlideoutDescriptionProps = React.ComponentPropsWithoutRef<
  typeof DialogPrimitive.Description
>
type SlideoutCloseButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  "size" | "variant"
> & {
  label?: string
}

type SlideoutContextValue = {
  closeLabel: string
  showCloseButton: boolean
}

const SlideoutContext = React.createContext<SlideoutContextValue>({
  closeLabel: "Close",
  showCloseButton: true,
})

function Slideout(props: SlideoutProps) {
  const change = useOpenSound(props.onOpenChange)
  return <DialogPrimitive.Root {...props} onOpenChange={change} />
}
const SlideoutTrigger = DialogPrimitive.Trigger
const SlideoutClose = DialogPrimitive.Close
const SlideoutPortal = DialogPrimitive.Portal

const SlideoutOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  SlideoutOverlayProps
>(function SlideoutOverlay({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Overlay
      data-slot="slideout-overlay"
      ref={ref}
      className={cn(
        "fixed inset-0 z-[var(--bh-z-overlay)] bg-[var(--bh-bg-backdrop)]",
        className
      )}
      {...props}
    />
  )
})

const SlideoutContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  SlideoutContentProps
>(function SlideoutContent(
  {
    children,
    className,
    closeLabel = "Close",
    container,
    overlayClassName,
    showCloseButton = true,
    side = "end",
    size = "md",
    variant = "floating",
    ...props
  },
  ref
) {
  const context = React.useMemo(
    () => ({ closeLabel, showCloseButton }),
    [closeLabel, showCloseButton]
  )

  return (
    <SlideoutPortal container={container}>
      <SlideoutOverlay className={overlayClassName} />
      <DialogPrimitive.Content
        data-side={side}
        data-size={size}
        data-slot="slideout-content"
        data-variant={variant}
        ref={ref}
        className={cn(slideoutContentVariants({ side, size, variant, className }))}
        {...props}
      >
        <SlideoutContext.Provider value={context}>{children}</SlideoutContext.Provider>
      </DialogPrimitive.Content>
    </SlideoutPortal>
  )
})

/** 64px header: title (and optional description), an optional text action, then the close button. */
const SlideoutHeader = React.forwardRef<HTMLElement, SlideoutHeaderProps>(
  function SlideoutHeader({ action, children, className, ...props }, ref) {
    const { closeLabel, showCloseButton } = React.useContext(SlideoutContext)

    return (
      <header
        data-slot="slideout-header"
        ref={ref}
        className={cn(
          "flex shrink-0 items-center gap-[var(--bh-space-3xl-16)] min-h-[var(--bh-space-9xl-64)] border-b border-[var(--bh-border-subtle)] py-[var(--bh-space-3xl-16)] ps-[var(--bh-space-4xl-20)] pe-[var(--bh-space-3xl-16)] text-start max-sm:gap-[var(--bh-space-lg-10)]",
          className
        )}
        {...props}
      >
        <div className="flex min-w-0 flex-1 items-center gap-[var(--bh-space-3xl-16)]">
          <div className="grid min-w-0 flex-1 gap-[var(--bh-space-xxs-2)]">{children}</div>
          {action ? (
            <div data-slot="slideout-header-action" className="flex shrink-0 items-center">
              {action}
            </div>
          ) : null}
        </div>
        {showCloseButton ? <SlideoutCloseButton label={closeLabel} /> : null}
      </header>
    )
  }
)

/** Scrolls on its own; header and footer stay put. */
const SlideoutBody = React.forwardRef<HTMLDivElement, SlideoutBodyProps>(
  function SlideoutBody({ className, ...props }, ref) {
    return (
      <div
        data-slot="slideout-body"
        ref={ref}
        className={cn(
          "bh-fill-children flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto p-[var(--bh-space-4xl-20)] text-start [scrollbar-color:var(--bh-bg-neutral-medium)_transparent] [scrollbar-width:thin]",
          className
        )}
        {...props}
      />
    )
  }
)

/** Figma footer: buttons side by side in equal columns, secondary first and primary last. */
const SlideoutFooter = React.forwardRef<HTMLElement, SlideoutFooterProps>(
  function SlideoutFooter({ className, ...props }, ref) {
    return (
      <footer
        data-slot="slideout-footer"
        ref={ref}
        className={cn(
          "flex shrink-0 flex-row gap-[var(--bh-space-md-8)] border-t border-[var(--bh-border-subtle)] p-[var(--bh-space-4xl-20)] [&>*]:min-w-0 [&>*]:flex-1",
          className
        )}
        {...props}
      />
    )
  }
)

const SlideoutTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  SlideoutTitleProps
>(function SlideoutTitle({ className, dir = "auto", ...props }, ref) {
  return (
    <DialogPrimitive.Title
      data-slot="slideout-title"
      dir={dir}
      ref={ref}
      className={cn(
        "m-0 min-w-0 [overflow-wrap:anywhere] text-[length:var(--bh-text-heading-sm-medium-font-size)] font-[var(--bh-text-heading-sm-medium-font-weight)] leading-[var(--bh-text-heading-sm-medium-line-height)] tracking-[var(--bh-text-heading-sm-medium-letter-spacing)] text-[var(--bh-content-default)] max-sm:text-[length:var(--bh-text-heading-xs-medium-font-size)] max-sm:leading-[var(--bh-text-heading-xs-medium-line-height)]",
        className
      )}
      {...props}
    />
  )
})

const SlideoutDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  SlideoutDescriptionProps
>(function SlideoutDescription({ className, dir = "auto", ...props }, ref) {
  return (
    <DialogPrimitive.Description
      data-slot="slideout-description"
      dir={dir}
      ref={ref}
      className={cn(
        "m-0 text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-subtle)]",
        className
      )}
      {...props}
    />
  )
})

const SlideoutCloseButton = React.forwardRef<
  HTMLButtonElement,
  SlideoutCloseButtonProps
>(function SlideoutCloseButton(
  { children, className, label = "Close", type = "button", ...props },
  ref
) {
  return (
    <SlideoutClose asChild>
      <Button
        aria-label={label}
        data-close="slideout"
        ref={ref}
        size="icon-sm"
        type={type}
        variant="ghost"
        className={cn(
          "shrink-0 rounded-[var(--bh-radius-full)] text-[var(--bh-content-subtle)] max-sm:size-[var(--bh-space-5xl-24)]",
          className
        )}
        {...props}
      >
        {children ?? (
          <CloseIcon
            aria-hidden="true"
            className="size-[var(--bh-space-4xl-20)]"
          />
        )}
      </Button>
    </SlideoutClose>
  )
})

export {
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
}
export type {
  SlideoutBodyProps,
  SlideoutCloseButtonProps,
  SlideoutCloseProps,
  SlideoutContentProps,
  SlideoutDescriptionProps,
  SlideoutFooterProps,
  SlideoutHeaderProps,
  SlideoutOverlayProps,
  SlideoutPortalProps,
  SlideoutProps,
  SlideoutSide,
  SlideoutSize,
  SlideoutTitleProps,
  SlideoutTriggerProps,
  SlideoutVariant,
}
