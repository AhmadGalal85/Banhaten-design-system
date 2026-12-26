"use client"

import * as React from "react"
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog"
import { cva, type VariantProps } from "class-variance-authority"
import { WarningIcon } from "@/components/ui/icons"

import { Button, type ButtonProps } from "@/components/ui/button"
import { useOpenSound } from "@/hooks/use-interaction-sound"
import { WindowPortalProvider } from "@/hooks/use-window-portal"
import { cn } from "@/lib/utils"

type AlertDialogIntent = "default" | "warning" | "danger"
/** sm 448 (the default), md 576, lg 672. `default` is a deprecated alias for `md`. */
type AlertDialogSize = "sm" | "md" | "lg" | "default"

/**
 * The intent set on `AlertDialogContent`. The icon and the action read it, so
 * one prop gives a matching icon color and confirm button.
 */
const AlertDialogIntentContext = React.createContext<AlertDialogIntent>("danger")

/**
 * A danger action uses the Soft Danger button, red text on a light red fill.
 * Warning and default actions use the primary button; the warning icon carries
 * the tone. Pass `variant="danger"` to the action for the solid red button.
 * ConfirmModal follows the same rule.
 */
function getAlertDialogActionVariant(
  intent: AlertDialogIntent
): ButtonProps["variant"] {
  return intent === "danger" ? "soft-danger" : "default"
}

/**
 * Cancel matches the weight of the action. Next to the flat Soft Danger action
 * it is a flat Outline button; next to a solid primary action it is Secondary
 * on the tinted band and Soft on a white footer. A dialog that sets its action
 * to the solid `danger` button should pass `variant="secondary"` to Cancel.
 */
function getAlertDialogCancelVariant(
  intent: AlertDialogIntent,
  footerAppearance: AlertDialogFooterAppearance | undefined
): ButtonProps["variant"] {
  if (intent === "danger") return "outline"
  return footerAppearance === "tinted" ? "secondary" : "soft"
}

type AlertDialogAlign = "start" | "center"
type AlertDialogFooterAppearance = "tinted" | "plain"

/**
 * The footer look, read by `AlertDialogCancel` so its default button suits the
 * background: Secondary on the tinted band, Soft on white. Undefined outside a
 * footer (ConfirmModal), where Cancel keeps the Soft default.
 */
const AlertDialogFooterContext = React.createContext<
  AlertDialogFooterAppearance | undefined
>(undefined)

const alertDialogContentVariants = cva(
  [
    "group/alert-dialog @container/alert-dialog bh-dialog-motion fixed left-1/2 top-1/2 z-[var(--bh-z-overlay)] flex max-h-[calc(100vh-(var(--bh-space-8xl-48)*2))] w-[var(--bh-alert-dialog-width)]",
    "max-w-[var(--bh-layout-floating-max)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden bh-fill-children",
    "rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-raised)] text-[var(--bh-content-default)] shadow-[var(--elevation-modal-shadow)] bh-surface-ring [--bh-surface-ring:var(--elevation-modal-ring)]",
    // The 1px outer ring is an outline (snapped to whole device pixels), not the ring inside --elevation-06.
    "[--bh-alert-dialog-border:var(--bh-border-subtle)] [--elevation-modal:var(--elevation-06)] [--elevation-modal-shadow:var(--elevation-06-shadow)] [--elevation-modal-ring:var(--elevation-06-ring)]",
  ],
  {
    variants: {
      size: {
        sm: "[--bh-alert-dialog-width:var(--bh-width-md-448)]",
        md: "[--bh-alert-dialog-width:var(--bh-width-xl-576)]",
        lg: "[--bh-alert-dialog-width:var(--bh-width-2xl-672)]",
        /** @deprecated Use `md`. */
        default: "[--bh-alert-dialog-width:var(--bh-width-xl-576)]",
      },
    },
    defaultVariants: {
      size: "sm",
    },
  }
)

// The Featured Icon "Circle light" colors, as in Figma and ModalFeaturedIcon.
const intentClassNames: Record<AlertDialogIntent, string> = {
  danger:
    "bg-[var(--bh-bg-danger-subtle)] text-[var(--bh-content-danger-default)]",
  default:
    "bg-[var(--bh-bg-neutral-soft)] text-[var(--bh-content-subtle)]",
  warning:
    "bg-[var(--bh-bg-warning-subtle)] text-[var(--bh-content-warning-default)]",
}

type AlertDialogProps = React.ComponentProps<typeof AlertDialogPrimitive.Root>
type AlertDialogTriggerProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Trigger
>
type AlertDialogPortalProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Portal
>
type AlertDialogOverlayProps = React.ComponentPropsWithoutRef<
  typeof AlertDialogPrimitive.Overlay
>
type AlertDialogContentProps = React.ComponentPropsWithoutRef<
  typeof AlertDialogPrimitive.Content
> &
  VariantProps<typeof alertDialogContentVariants> & {
    /**
     * `start` (default) lines the icon, title and text up on the start edge.
     * `center` centers them and gives the footer buttons equal widths; use it
     * for short confirmations.
     */
    align?: AlertDialogAlign
    /**
     * Sets the icon color and the action button together: `danger` gives a
     * Soft Danger button, `default` and `warning` the primary button. An `intent`
     * on `AlertDialogIcon` or a `variant` on `AlertDialogAction` still wins.
     * Defaults to `danger`.
     */
    intent?: AlertDialogIntent
    overlayClassName?: string
  }
type AlertDialogHeaderProps = React.ComponentProps<"header">
type AlertDialogBodyProps = React.ComponentProps<"div">
type AlertDialogFooterProps = React.ComponentProps<"footer"> & {
  /**
   * `tinted` (default) is a light gray band with a line above it and an
   * Secondary Cancel. `plain` is white with the line and a Soft Cancel. With
   * the danger intent, Cancel is Outline on either footer.
   */
  appearance?: AlertDialogFooterAppearance
}
type AlertDialogTitleProps = React.ComponentPropsWithoutRef<
  typeof AlertDialogPrimitive.Title
>
type AlertDialogDescriptionProps = React.ComponentPropsWithoutRef<
  typeof AlertDialogPrimitive.Description
>
type AlertDialogIconProps = React.ComponentProps<"span"> & {
  intent?: AlertDialogIntent
}
type AlertDialogActionProps = Omit<ButtonProps, "children"> & {
  /**
   * The button label. Name the action ("Delete project"), not "OK" or
   * "Confirm", so people know what happens without rereading the title.
   */
  children: React.ReactNode
}
type AlertDialogCancelProps = ButtonProps

function AlertDialog(props: AlertDialogProps) {
  const change = useOpenSound(props.onOpenChange)
  return <AlertDialogPrimitive.Root {...props} onOpenChange={change} />
}
const AlertDialogTrigger = AlertDialogPrimitive.Trigger
const AlertDialogPortal = AlertDialogPrimitive.Portal

const AlertDialogOverlay = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Overlay>,
  AlertDialogOverlayProps
>(function AlertDialogOverlay({ className, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Overlay
      data-slot="alert-dialog-overlay"
      ref={ref}
      className={cn(
        "bh-backdrop-motion fixed inset-0 z-[var(--bh-z-overlay)] bg-[var(--bh-bg-backdrop)]",
        className
      )}
      {...props}
    />
  )
})

const AlertDialogContent = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Content>,
  AlertDialogContentProps
>(function AlertDialogContent(
  { align = "start", children, className, intent = "danger", overlayClassName, size, ...props },
  ref
) {
  const resolvedSize = size === "default" ? "md" : size ?? "sm"

  return (
    <AlertDialogPortal>
      <AlertDialogOverlay className={overlayClassName} />
      <AlertDialogPrimitive.Content
        data-align={align}
        data-intent={intent}
        data-size={resolvedSize}
        data-slot="alert-dialog-content"
        ref={ref}
        className={cn(alertDialogContentVariants({ size: resolvedSize, className }))}
        {...props}
      >
        <AlertDialogIntentContext.Provider value={intent}>
          <WindowPortalProvider>{children}</WindowPortalProvider>
        </AlertDialogIntentContext.Provider>
      </AlertDialogPrimitive.Content>
    </AlertDialogPortal>
  )
})

const AlertDialogHeader = React.forwardRef<HTMLElement, AlertDialogHeaderProps>(
  function AlertDialogHeader({ className, ...props }, ref) {
    return (
      <header
        data-slot="alert-dialog-header"
        ref={ref}
        className={cn(
          // An optional icon sits above the title, 16px from it.
          "flex w-full shrink-0 flex-col items-start gap-[var(--bh-space-3xl-16)] px-[var(--bh-space-5xl-24)] pb-[var(--bh-space-none)] pt-[var(--bh-space-5xl-24)] text-start group-data-[align=center]/alert-dialog:items-center group-data-[align=center]/alert-dialog:text-center",
          className
        )}
        {...props}
      />
    )
  }
)

const AlertDialogBody = React.forwardRef<HTMLDivElement, AlertDialogBodyProps>(
  function AlertDialogBody({ className, ...props }, ref) {
    return (
      <div
        data-slot="alert-dialog-body"
        ref={ref}
        className={cn(
          // 8px under the title, 24px to the edges.
          "flex w-full shrink-0 flex-col items-start px-[var(--bh-space-5xl-24)] pb-[var(--bh-space-5xl-24)] pt-[var(--bh-space-md-8)] group-data-[align=center]/alert-dialog:items-center group-data-[align=center]/alert-dialog:text-center",
          className
        )}
        {...props}
      />
    )
  }
)

const AlertDialogFooter = React.forwardRef<
  HTMLElement,
  AlertDialogFooterProps
>(function AlertDialogFooter({ appearance = "tinted", className, ...props }, ref) {
  return (
    <AlertDialogFooterContext.Provider value={appearance}>
      <footer
        data-appearance={appearance}
        data-slot="alert-dialog-footer"
        ref={ref}
        className={cn(
          // 16px on every side, 8px between buttons. Below 384px of dialog
          // width the actions stack full width, with the action on top and
          // Cancel under it; wider dialogs keep one row. Centered dialogs give
          // the buttons equal widths.
          "flex w-full shrink-0 flex-col-reverse items-stretch justify-end gap-[var(--bh-space-md-8)] border-t border-[var(--bh-border-subtle)] p-[var(--bh-space-3xl-16)] @sm/alert-dialog:flex-row @sm/alert-dialog:items-center @sm/alert-dialog:group-data-[align=center]/alert-dialog:[&>*]:flex-1",
          // The band uses raised-subtle so it shows in dark mode too (subtle
          // equals the raised surface there). Secondary's own fill is the same
          // gray as the band, so on the band it takes the surface color instead.
          appearance === "tinted" &&
            "bg-[var(--bh-bg-raised-subtle)] [--bh-interactive-secondary-default:var(--bh-bg-raised)]",
          className
        )}
        {...props}
      />
    </AlertDialogFooterContext.Provider>
  )
})

const AlertDialogTitle = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Title>,
  AlertDialogTitleProps
>(function AlertDialogTitle({ className, dir = "auto", ...props }, ref) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      dir={dir}
      ref={ref}
      className={cn(
        "w-full min-w-0 text-start group-data-[align=center]/alert-dialog:text-center text-[length:var(--bh-text-heading-sm-semibold-font-size)] font-[var(--bh-text-heading-sm-semibold-font-weight)] leading-[var(--bh-text-heading-sm-semibold-line-height)] tracking-[var(--bh-text-heading-sm-semibold-letter-spacing)] text-[var(--bh-content-default)]",
        className
      )}
      {...props}
    />
  )
})

const AlertDialogDescription = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Description>,
  AlertDialogDescriptionProps
>(function AlertDialogDescription({ className, dir = "auto", ...props }, ref) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      dir={dir}
      ref={ref}
      className={cn(
        "w-full min-w-0 text-start group-data-[align=center]/alert-dialog:text-center text-[length:var(--bh-text-body-md-regular-font-size)] font-[var(--bh-text-body-md-regular-font-weight)] leading-[var(--bh-text-body-md-regular-line-height)] tracking-[var(--bh-text-body-md-regular-letter-spacing)] text-[var(--bh-content-subtle)]",
        className
      )}
      {...props}
    />
  )
})

function AlertDialogIcon({
  children,
  className,
  intent: intentProp,
  ...props
}: AlertDialogIconProps) {
  const contentIntent = React.useContext(AlertDialogIntentContext)
  const intent = intentProp ?? contentIntent

  return (
    <span
      aria-hidden="true"
      data-intent={intent}
      data-slot="alert-dialog-icon"
      className={cn(
        // Featured Icon, Circle light, 48px with a 24px glyph.
        "bh-smooth-icon inline-flex size-[var(--bh-space-8xl-48)] shrink-0 items-center justify-center rounded-[var(--bh-radius-full)] [&>svg]:size-[var(--bh-space-5xl-24)]",
        intentClassNames[intent],
        className
      )}
      {...props}
    >
      {children ?? <WarningIcon />}
    </span>
  )
}

const AlertDialogAction = React.forwardRef<
  HTMLButtonElement,
  AlertDialogActionProps
>(function AlertDialogAction(
  { asChild = false, children, size = "md", variant, ...props },
  ref
) {
  const intent = React.useContext(AlertDialogIntentContext)
  const resolvedVariant = variant ?? getAlertDialogActionVariant(intent)

  return (
    <AlertDialogPrimitive.Action asChild>
      <Button asChild={asChild} ref={ref} size={size} variant={resolvedVariant} {...props}>
        {children}
      </Button>
    </AlertDialogPrimitive.Action>
  )
})

const AlertDialogCancel = React.forwardRef<
  HTMLButtonElement,
  AlertDialogCancelProps
>(function AlertDialogCancel(
  { asChild = false, children = "Cancel", size = "md", variant, ...props },
  ref
) {
  const footerAppearance = React.useContext(AlertDialogFooterContext)
  const intent = React.useContext(AlertDialogIntentContext)
  const resolvedVariant = variant ?? getAlertDialogCancelVariant(intent, footerAppearance)

  return (
    <AlertDialogPrimitive.Cancel asChild>
      <Button asChild={asChild} ref={ref} size={size} variant={resolvedVariant} {...props}>
        {children}
      </Button>
    </AlertDialogPrimitive.Cancel>
  )
})

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogBody,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
  alertDialogContentVariants,
}
export type {
  AlertDialogActionProps,
  AlertDialogAlign,
  AlertDialogBodyProps,
  AlertDialogCancelProps,
  AlertDialogContentProps,
  AlertDialogDescriptionProps,
  AlertDialogFooterAppearance,
  AlertDialogFooterProps,
  AlertDialogHeaderProps,
  AlertDialogIconProps,
  AlertDialogIntent,
  AlertDialogOverlayProps,
  AlertDialogPortalProps,
  AlertDialogProps,
  AlertDialogSize,
  AlertDialogTitleProps,
  AlertDialogTriggerProps,
}
