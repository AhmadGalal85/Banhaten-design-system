"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { cva, type VariantProps } from "class-variance-authority"
import {
  CheckCircle as CheckCircleIcon,
  Close as CloseIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogBody,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  type AlertDialogContentProps,
  type AlertDialogFooterAppearance,
} from "@/components/ui/alert-dialog"
import { Button, type ButtonProps } from "@/components/ui/button"
import { Checkbox, type CheckboxProps } from "@/components/ui/checkbox"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import { useResolvedDirection } from "@/hooks/use-direction"

/** sm 448 (the default), md 576, lg 672. `default` is a deprecated alias for `md`. */
type ModalSize = "sm" | "md" | "lg" | "default"
type ModalIntent = "default" | "warning" | "danger"
/** Figma _Modal Header Type: Simple (inline), With icon (stacked), Icon Center (centered). */
type ModalHeaderLayout = "inline" | "stacked" | "centered"
/** Figma Featured Icon Color. */
type ModalFeaturedIconTone =
  | "default"
  | "brand"
  | "success"
  | "info"
  | "warning"
  | "danger"
/** Figma _Modal Footer Type: Basic, Strech, Buttons Full Vertical, Button (Center). */
type ModalFooterLayout = "basic" | "stretch" | "vertical" | "center"

type ModalMessages = {
  checkboxLabel: React.ReactNode
  closeLabel: string
  primaryActionLabel: React.ReactNode
  secondaryActionLabel: React.ReactNode
}

type ConfirmModalMessages = {
  cancelLabel: React.ReactNode
  closeLabel: string
  confirmLabel: React.ReactNode
  confirmLoadingLabel: React.ReactNode
}

const modalSurfaceBaseClassName = [
  "flex max-h-[calc(100vh-(var(--bh-space-8xl-48)*2))] w-[var(--bh-modal-width)] max-w-[var(--bh-layout-floating-max)] flex-col overflow-hidden bh-fill-children rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-raised)] text-[var(--bh-content-default)] shadow-[var(--elevation-modal-shadow)] bh-surface-ring [--bh-surface-ring:var(--elevation-modal-ring)]",
  // The 1px outer ring is an outline (snapped to whole device pixels), not the ring inside --elevation-06.
  "[--bh-modal-border:var(--bh-border-subtle)] [--elevation-modal:var(--elevation-06)] [--elevation-modal-shadow:var(--elevation-06-shadow)] [--elevation-modal-ring:var(--elevation-06-ring)]",
]

const modalSizeVariants = {
  sm: "[--bh-modal-width:var(--bh-width-md-448)]",
  md: "[--bh-modal-width:var(--bh-width-xl-576)]",
  lg: "[--bh-modal-width:var(--bh-width-2xl-672)]",
  /** @deprecated Use `md`. */
  default: "[--bh-modal-width:var(--bh-width-xl-576)]",
} as const

/** The size a modal renders at, with the `default` alias read as `md`. */
function resolveModalSize(size: ModalSize | null | undefined) {
  return size === "default" ? "md" : size ?? "sm"
}

const modalSurfaceVariants = cva(modalSurfaceBaseClassName, {
  variants: {
    size: modalSizeVariants,
  },
  defaultVariants: {
    size: "sm",
  },
})

const modalContentVariants = cva(
  [
    "fixed left-1/2 top-1/2 z-[var(--bh-z-overlay)] -translate-x-1/2 -translate-y-1/2",
    ...modalSurfaceBaseClassName,
  ],
  {
    variants: {
      size: modalSizeVariants,
    },
    defaultVariants: {
      size: "sm",
    },
  }
)

// Figma _Modal Header "Simple": a plain 24px icon beside the title, no circle.
// The tinted circle belongs to the 48px ModalFeaturedIcon.
const modalHeaderIconIntentClassNames: Record<ModalIntent, string> = {
  default: "text-[var(--bh-content-subtle)]",
  danger: "text-[var(--bh-content-danger-default)]",
  warning: "text-[var(--bh-content-warning-default)]",
}

const modalHeaderLayoutClassNames: Record<ModalHeaderLayout, string> = {
  inline:
    "items-center gap-[var(--bh-space-sm-6)] pb-[var(--bh-space-md-8)] pe-[calc(var(--bh-space-8xl-48)+var(--bh-space-xl-12))] pt-[var(--bh-space-4xl-20)]",
  // Featured icon above a full-width title; the close button pins to the top corner.
  stacked:
    "flex-col items-start gap-[var(--bh-space-xl-12)] pb-[var(--bh-space-none)] pt-[var(--bh-space-5xl-24)] [&>[data-slot=modal-close]]:top-[var(--bh-space-2xl-14)] [&>[data-slot=modal-close]]:translate-y-0 [&>[data-slot=modal-title]]:w-full [&>[data-slot=modal-title]]:flex-none",
  centered:
    "flex-col items-center gap-[var(--bh-space-xl-12)] pb-[var(--bh-space-none)] pt-[var(--bh-space-5xl-24)] [&>[data-slot=modal-close]]:top-[var(--bh-space-2xl-14)] [&>[data-slot=modal-close]]:translate-y-0 [&>[data-slot=modal-title]]:w-full [&>[data-slot=modal-title]]:flex-none [&>[data-slot=modal-title]]:text-center",
}

const modalFeaturedIconToneClassNames: Record<ModalFeaturedIconTone, string> = {
  default: "bg-[var(--bh-bg-neutral-soft)] text-[var(--bh-content-subtle)]",
  brand: "bg-[var(--bh-bg-brand-subtle)] text-[var(--bh-content-brand-default)]",
  success: "bg-[var(--bh-bg-success-subtle)] text-[var(--bh-content-success-default)]",
  info: "bg-[var(--bh-bg-info-subtle)] text-[var(--bh-content-information-default)]",
  warning: "bg-[var(--bh-bg-warning-subtle)] text-[var(--bh-content-warning-default)]",
  danger: "bg-[var(--bh-bg-danger-subtle)] text-[var(--bh-content-danger-default)]",
}

const modalFooterLayoutClassNames: Record<ModalFooterLayout, string> = {
  basic: "justify-end gap-[var(--bh-space-lg-10)]",
  stretch:
    // Equal columns whatever each button's border, so a soft and a filled action split the row evenly.
    "gap-[var(--bh-space-xl-12)] [&>[data-slot=modal-actions]]:grid [&>[data-slot=modal-actions]]:flex-1 [&>[data-slot=modal-actions]]:auto-cols-fr [&>[data-slot=modal-actions]]:grid-flow-col [&>[data-slot=modal-actions]]:gap-[var(--bh-space-xl-12)] [&_[data-slot=modal-action]]:min-w-0",
  vertical:
    "flex-col items-stretch gap-[var(--bh-space-xl-12)] [&>[data-slot=modal-actions]]:flex-col [&>[data-slot=modal-actions]]:items-stretch [&>[data-slot=modal-actions]]:gap-[var(--bh-space-xl-12)]",
  center:
    "justify-center gap-[var(--bh-space-xl-12)] [&>[data-slot=modal-actions]]:justify-center [&>[data-slot=modal-actions]]:gap-[var(--bh-space-xl-12)] [&_[data-slot=modal-action]]:min-w-[calc(var(--bh-space-14xl-192)+var(--bh-space-md-8))]",
}

const modalTitleClassName =
  "min-w-0 flex-1 text-start text-[length:var(--bh-text-heading-sm-semibold-font-size)] font-[var(--bh-text-heading-sm-semibold-font-weight)] leading-[var(--bh-text-heading-sm-semibold-line-height)] tracking-[var(--bh-text-heading-sm-semibold-letter-spacing)] text-[var(--bh-content-default)]"

const modalDescriptionClassName =
  "min-w-0 flex-1 text-start text-[length:var(--bh-text-body-md-regular-font-size)] font-[var(--bh-text-body-md-regular-font-weight)] leading-[var(--bh-text-body-md-regular-line-height)] tracking-[var(--bh-text-body-md-regular-letter-spacing)] text-[var(--bh-content-subtle)]"

type ModalRootProps = React.ComponentProps<typeof DialogPrimitive.Root>
type ModalContentProps = React.ComponentPropsWithoutRef<
  typeof DialogPrimitive.Content
> &
  VariantProps<typeof modalContentVariants> & {
    overlayClassName?: string
  }
type ModalOverlayProps = React.ComponentPropsWithoutRef<
  typeof DialogPrimitive.Overlay
>
type ModalSurfaceProps = React.ComponentProps<"section"> &
  VariantProps<typeof modalSurfaceVariants>
type ModalHeaderProps = React.ComponentProps<"header"> & {
  /** `inline` (default) is the title row with no icon; `stacked` and `centered` put a ModalFeaturedIcon above the title. */
  layout?: ModalHeaderLayout
}
type ModalBodyProps = React.ComponentProps<"div">
type ModalFooterProps = React.ComponentProps<"footer"> & {
  /** `basic` (default) end-aligns the actions; `stretch`, `vertical` and `center` follow the other Figma footer types. */
  layout?: ModalFooterLayout
}
type ModalActionsProps = React.ComponentProps<"div">
type ModalHeaderIconProps = React.ComponentProps<"span"> & {
  intent?: ModalIntent
}
type ModalFeaturedIconProps = React.ComponentProps<"span"> & {
  tone?: ModalFeaturedIconTone
}
type ModalCloseButtonProps = React.ComponentProps<"button"> & {
  label?: string
}
type ConfirmModalContentProps = AlertDialogContentProps
type ModalFooterCheckboxProps = Omit<React.ComponentProps<"div">, "children"> & {
  checked?: CheckboxProps["checked"]
  defaultChecked?: CheckboxProps["defaultChecked"]
  disabled?: CheckboxProps["disabled"]
  label?: React.ReactNode
  onCheckedChange?: CheckboxProps["onCheckedChange"]
}
type ModalActionButtonProps = ButtonProps

type ModalProps = Omit<ModalRootProps, "children"> &
  VariantProps<typeof modalContentVariants> & {
    checkboxLabel?: React.ReactNode
    children?: React.ReactNode
    className?: string
    closeLabel?: string
    description?: React.ReactNode
    dir?: "ltr" | "rtl"
    footer?: React.ReactNode
    /** Footer arrangement for the built-in footer. Defaults to `basic`. */
    footerLayout?: ModalFooterLayout
    /**
     * Header arrangement. `inline` (default) is the title row; with `showIcon`
     * it becomes `stacked`, because the icon always sits above the title.
     * `centered` centers the icon and title.
     */
    headerLayout?: ModalHeaderLayout
    /** Custom glyph for the featured icon. Shown with `showIcon`. */
    icon?: React.ReactNode
    /** Featured icon color for the stacked and centered headers. Defaults to `default` (ConfirmModal: its intent). */
    iconTone?: ModalFeaturedIconTone
    messages?: Partial<ModalMessages>
    /**
     * Runs when the built-in primary button is pressed. The modal then closes
     * unless `closeOnPrimaryAction` is false or the handler calls
     * `event.preventDefault()`.
     */
    onPrimaryAction?: React.MouseEventHandler<HTMLButtonElement>
    /** Runs when the built-in secondary button is pressed, then closes the modal the same way. */
    onSecondaryAction?: React.MouseEventHandler<HTMLButtonElement>
    /** Close the modal after the primary action. Defaults to `true`. */
    closeOnPrimaryAction?: boolean
    /** Close the modal after the secondary action. Defaults to `true`. */
    closeOnSecondaryAction?: boolean
    overlayClassName?: string
    primaryActionLabel?: React.ReactNode
    /** Extra props for the built-in primary button, such as `disabled` or `type="submit"`. */
    primaryActionProps?: ModalActionButtonProps
    secondaryActionLabel?: React.ReactNode
    /** Extra props for the built-in secondary button. */
    secondaryActionProps?: ModalActionButtonProps
    showCheckbox?: boolean
    showCloseButton?: boolean
    showDivider?: boolean
    showFooter?: boolean
    /** Show the 48px featured icon above the title. Defaults to `false`. */
    showIcon?: boolean
    title: React.ReactNode
  }

type ConfirmModalProps = Omit<
  ModalProps,
  | "checkboxLabel"
  | "footer"
  | "messages"
  | "primaryActionLabel"
  | "secondaryActionLabel"
  | "showCheckbox"
> & {
  cancelButtonProps?: ModalActionButtonProps
  cancelLabel?: React.ReactNode
  closeOnCancel?: boolean
  closeOnConfirm?: boolean
  confirmButtonProps?: ModalActionButtonProps
  confirmDisabled?: boolean
  confirmLabel?: React.ReactNode
  confirmLoading?: boolean
  confirmLoadingLabel?: React.ReactNode
  confirmVariant?: ModalActionButtonProps["variant"]
  /**
   * The Alert Dialog footer look: `tinted` (default) is a light gray band with
   * a Secondary Cancel, `plain` is white with a Soft Cancel.
   */
  footerAppearance?: AlertDialogFooterAppearance
  intent?: ModalIntent
  messages?: Partial<ConfirmModalMessages>
  onCancel?: React.MouseEventHandler<HTMLButtonElement>
  onConfirm?: React.MouseEventHandler<HTMLButtonElement>
  onEscapeKeyDown?: ModalContentProps["onEscapeKeyDown"]
  onOpenAutoFocus?: ModalContentProps["onOpenAutoFocus"]
  preventEscapeDismiss?: boolean
  showCancelButton?: boolean
}

const defaultModalMessages: ModalMessages = {
  checkboxLabel: "Don't show me again",
  closeLabel: "Close modal",
  primaryActionLabel: "Action",
  secondaryActionLabel: "Action",
}

const arabicModalMessages: ModalMessages = {
  checkboxLabel: "\u0627\u0644\u062a\u0633\u0645\u064a\u0629",
  closeLabel: "\u0625\u063a\u0644\u0627\u0642 \u0627\u0644\u0646\u0645\u0648\u0630\u062c",
  primaryActionLabel: "\u0627\u0646\u0642\u0631 \u0647\u0646\u0627",
  secondaryActionLabel: "\u0627\u0646\u0642\u0631 \u0647\u0646\u0627",
}

const defaultConfirmModalMessages: ConfirmModalMessages = {
  cancelLabel: "Cancel",
  closeLabel: "Close modal",
  confirmLabel: "Confirm",
  confirmLoadingLabel: "Confirming",
}

const arabicConfirmModalMessages: ConfirmModalMessages = {
  cancelLabel: "\u0625\u0644\u063a\u0627\u0621",
  closeLabel: "\u0625\u063a\u0644\u0627\u0642 \u0627\u0644\u0646\u0645\u0648\u0630\u062c",
  confirmLabel: "\u062a\u0623\u0643\u064a\u062f",
  confirmLoadingLabel: "\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u0623\u0643\u064a\u062f",
}

const ModalRoot = DialogPrimitive.Root
const ModalTrigger = DialogPrimitive.Trigger
const ModalPortal = DialogPrimitive.Portal
const ModalClose = DialogPrimitive.Close

const ModalOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  ModalOverlayProps
>(function ModalOverlay({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Overlay
      data-slot="modal-overlay"
      ref={ref}
      className={cn("fixed inset-0 z-[var(--bh-z-overlay)] bg-[var(--bh-bg-backdrop)]", className)}
      {...props}
    />
  )
})

const ModalContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  ModalContentProps
>(function ModalContent(
  { children, className, dir, overlayClassName, size, ...props },
  ref
) {
  const contentRef = React.useRef<
    React.ElementRef<typeof DialogPrimitive.Content> | null
  >(null)
  const resolvedDirection = useResolvedDirection(
    dir === "ltr" || dir === "rtl" ? dir : undefined,
    contentRef
  )
  const setContentRef = React.useCallback(
    (node: React.ElementRef<typeof DialogPrimitive.Content> | null) => {
      contentRef.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node
    },
    [ref]
  )

  return (
    <ModalPortal>
      <ModalOverlay className={overlayClassName} />
      <DialogPrimitive.Content
        data-size={resolveModalSize(size)}
        data-slot="modal-content"
        dir={resolvedDirection}
        ref={setContentRef}
        className={cn(modalContentVariants({ size, className }))}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </ModalPortal>
  )
})

const ModalSurface = React.forwardRef<HTMLElement, ModalSurfaceProps>(
  function ModalSurface({ className, size, ...props }, ref) {
    return (
      <section
        data-size={resolveModalSize(size)}
        data-slot="modal-surface"
        ref={ref}
        className={cn(modalSurfaceVariants({ size, className }))}
        {...props}
      />
    )
  }
)

const ModalHeader = React.forwardRef<HTMLElement, ModalHeaderProps>(function ModalHeader({
  className,
  layout = "inline",
  ...props
}, ref) {
  return (
    <header
      data-layout={layout}
      data-slot="modal-header"
      ref={ref}
      className={cn(
        "relative flex w-full shrink-0 px-[var(--bh-space-4xl-20)] text-start",
        modalHeaderLayoutClassNames[layout],
        className
      )}
      {...props}
    />
  )
})

const ModalTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(function ModalTitle({ className, dir = "auto", ...props }, ref) {
  return (
    <DialogPrimitive.Title
        data-slot="modal-title"
        dir={dir}
        ref={ref}
        className={cn(modalTitleClassName, className)}
      {...props}
    />
  )
})

const ModalDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(function ModalDescription({ className, dir = "auto", ...props }, ref) {
  return (
    <DialogPrimitive.Description
        data-slot="modal-description"
        dir={dir}
        ref={ref}
        className={cn(modalDescriptionClassName, className)}
      {...props}
    />
  )
})

// One close affordance, two dismissal wrappers. Dialog uses ModalClose and
// AlertDialog uses AlertDialogCancel, but the button itself is identical — so
// an a11y or focus-ring fix here reaches both instead of one.
const ModalCloseButtonSurface = React.forwardRef<
  HTMLButtonElement,
  ModalCloseButtonProps
>(function ModalCloseButtonSurface(
  { children, className, label = "Close modal", type = "button", ...props },
  ref
) {
  return (
    <button
      aria-label={label}
      data-slot="modal-close"
      ref={ref}
      type={type}
      className={cn(
        "absolute end-[var(--bh-space-3xl-16)] top-1/2 inline-flex size-[var(--bh-space-6xl-32)] -translate-y-1/2 items-center justify-center rounded-[var(--bh-radius-full)] border-0 bg-transparent p-0 text-[var(--bh-content-subtle)] outline-none transition-[background-color,box-shadow,color] hover:bg-[var(--bh-interactive-ghost-hover)] hover:text-[var(--bh-content-default)] focus-visible:shadow-[var(--elevation-component-focus-ring-sm)]",
        className
      )}
      {...props}
    >
      {children ?? (
        <CloseIcon
          aria-hidden="true"
          className="size-[var(--bh-space-5xl-24)]"
        />
      )}
    </button>
  )
})

const ConfirmModalCloseButton = React.forwardRef<
  HTMLButtonElement,
  ModalCloseButtonProps
>(function ConfirmModalCloseButton(props, ref) {
  return (
    <AlertDialogCancel asChild>
      <ModalCloseButtonSurface ref={ref} {...props} />
    </AlertDialogCancel>
  )
})

const ModalBody = React.forwardRef<HTMLDivElement, ModalBodyProps>(function ModalBody({
  className,
  ...props
}, ref) {
  return (
    <div
      data-slot="modal-body"
      ref={ref}
      className={cn(
        "flex w-full shrink-0 items-start px-[var(--bh-space-4xl-20)] pb-[var(--bh-space-4xl-20)] pt-[var(--bh-space-lg-10)]",
        className
      )}
      {...props}
    />
  )
})

const ModalDivider = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(
  function ModalDivider({ className, role = "separator", ...props }, ref) {
    return (
      <div
        data-slot="modal-divider"
        ref={ref}
        role={role}
        className={cn("w-full border-t border-[var(--bh-border-subtle)]", className)}
        {...props}
      />
    )
  }
)

const ModalFooter = React.forwardRef<HTMLElement, ModalFooterProps>(function ModalFooter({
  className,
  layout = "basic",
  ...props
}, ref) {
  return (
    <footer
      data-layout={layout}
      data-slot="modal-footer"
      ref={ref}
      className={cn(
        "flex w-full shrink-0 items-center px-[var(--bh-space-4xl-20)] py-[var(--bh-space-3xl-16)]",
        modalFooterLayoutClassNames[layout],
        className
      )}
      {...props}
    />
  )
})

/**
 * The older 24px icon beside the title. Modal now puts its icon above the
 * title: prefer `ModalFeaturedIcon` in a `stacked` or `centered` header.
 */
function ModalHeaderIcon({
  children,
  className,
  intent = "default",
  ...props
}: ModalHeaderIconProps) {
  return (
    <span
      aria-hidden="true"
      data-intent={intent}
      data-slot="modal-header-icon"
      className={cn(
        "bh-smooth-icon inline-flex size-[var(--bh-space-5xl-24)] shrink-0 items-center justify-center [&>svg]:size-[var(--bh-space-5xl-24)]",
        modalHeaderIconIntentClassNames[intent],
        className
      )}
      {...props}
    >
      {children ?? <InfoIcon />}
    </span>
  )
}

function ModalFeaturedIcon({
  children,
  className,
  tone = "default",
  ...props
}: ModalFeaturedIconProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="modal-featured-icon"
      data-tone={tone}
      className={cn(
        "bh-smooth-icon inline-flex size-[var(--bh-space-8xl-48)] shrink-0 items-center justify-center rounded-[var(--bh-radius-full)] [&>svg]:size-[var(--bh-space-5xl-24)]",
        modalFeaturedIconToneClassNames[tone],
        className
      )}
      {...props}
    >
      {children ?? getFeaturedIconGlyph(tone)}
    </span>
  )
}

function getFeaturedIconGlyph(tone: ModalFeaturedIconTone) {
  if (tone === "success") return <CheckCircleIcon />
  if (tone === "warning" || tone === "danger") {
    return <WarningIcon />
  }
  return <InfoIcon />
}

const ModalCloseButton = React.forwardRef<HTMLButtonElement, ModalCloseButtonProps>(
  function ModalCloseButton(props, ref) {
    return (
      <ModalClose asChild>
        <ModalCloseButtonSurface ref={ref} {...props} />
      </ModalClose>
    )
  }
)

function ModalFooterCheckbox({
  checked,
  className,
  defaultChecked,
  disabled,
  label = defaultModalMessages.checkboxLabel,
  onCheckedChange,
  ...props
}: ModalFooterCheckboxProps) {
  const generatedId = React.useId()
  const labelId = `${generatedId}-label`

  return (
    <div
      data-slot="modal-checkbox"
      className={cn(
        "flex min-w-0 flex-1 items-center gap-[var(--bh-space-md-8)] text-start",
        className
      )}
      {...props}
    >
      <Checkbox
        aria-labelledby={labelId}
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        onCheckedChange={onCheckedChange}
      />
      <span
        data-slot="modal-checkbox-label"
        dir="auto"
        id={labelId}
        className="min-w-0 flex-1 text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-default)]"
      >
        {label}
      </span>
    </div>
  )
}

function ModalActions({ className, ...props }: ModalActionsProps) {
  return (
    <div
      data-slot="modal-actions"
      className={cn(
        "flex shrink-0 items-center justify-end gap-[var(--bh-space-lg-10)]",
        className
      )}
      {...props}
    />
  )
}

const ModalActionButton = React.forwardRef<HTMLButtonElement, ModalActionButtonProps>(
  function ModalActionButton(
    { children = "Action", size = "md", type = "button", variant = "default", ...props },
    ref
  ) {
    return (
      <Button
        data-slot="modal-action"
        ref={ref}
        size={size}
        type={type}
        variant={variant}
        {...props}
      >
        {children}
      </Button>
    )
  }
)

function Modal({
  checkboxLabel,
  children,
  className,
  closeLabel,
  closeOnPrimaryAction = true,
  closeOnSecondaryAction = true,
  defaultOpen = false,
  description,
  dir,
  footer,
  footerLayout = "basic",
  headerLayout = "inline",
  icon,
  iconTone = "default",
  messages: messageOverrides,
  modal = true,
  onOpenChange,
  onPrimaryAction,
  onSecondaryAction,
  open,
  overlayClassName,
  primaryActionLabel,
  primaryActionProps,
  secondaryActionLabel,
  secondaryActionProps,
  showCheckbox = true,
  showCloseButton = true,
  showDivider = true,
  showFooter = true,
  showIcon = false,
  size = "sm",
  title,
  ...props
}: ModalProps) {
  const rootProps =
    open === undefined
      ? { defaultOpen, modal, onOpenChange }
      : { modal, onOpenChange, open }
  const messages = { ...defaultModalMessages, ...messageOverrides }
  const resolvedTitle = title
  const resolvedDescription = description
  const resolvedCheckboxLabel =
    checkboxLabel ?? messages.checkboxLabel
  const resolvedPrimaryAction =
    primaryActionLabel ?? messages.primaryActionLabel
  const resolvedSecondaryAction =
    secondaryActionLabel ?? messages.secondaryActionLabel
  const resolvedCloseLabel = closeLabel ?? messages.closeLabel
  // The icon always sits above the title, never beside it, so an icon on the
  // default `inline` header switches it to `stacked`.
  const resolvedHeaderLayout =
    showIcon && headerLayout === "inline" ? "stacked" : headerLayout
  const {
    children: secondaryActionChildren,
    onClick: secondaryActionOnClick,
    variant: secondaryActionVariant = "soft",
    ...secondaryActionRest
  } = secondaryActionProps ?? {}
  const {
    children: primaryActionChildren,
    onClick: primaryActionOnClick,
    ...primaryActionRest
  } = primaryActionProps ?? {}

  // ModalClose closes after the button's own click handler, and skips closing
  // when that handler calls event.preventDefault().
  const secondaryAction = (
    <ModalActionButton
      variant={secondaryActionVariant}
      {...secondaryActionRest}
      onClick={(event) => {
        secondaryActionOnClick?.(event)
        onSecondaryAction?.(event)
      }}
    >
      {secondaryActionChildren ?? resolvedSecondaryAction}
    </ModalActionButton>
  )
  const primaryAction = (
    <ModalActionButton
      {...primaryActionRest}
      onClick={(event) => {
        primaryActionOnClick?.(event)
        onPrimaryAction?.(event)
      }}
    >
      {primaryActionChildren ?? resolvedPrimaryAction}
    </ModalActionButton>
  )

  return (
    <ModalRoot {...rootProps}>
      <ModalContent
        data-slot="modal"
        dir={dir}
        overlayClassName={overlayClassName}
        size={size}
        className={className}
        {...props}
      >
        <ModalHeader layout={resolvedHeaderLayout}>
          {showIcon ? (
            <ModalFeaturedIcon tone={iconTone}>{icon}</ModalFeaturedIcon>
          ) : null}
          <ModalTitle>{resolvedTitle}</ModalTitle>
          {showCloseButton ? <ModalCloseButton label={resolvedCloseLabel} /> : null}
        </ModalHeader>
        <ModalBody>
          {children ?? <ModalDescription>{resolvedDescription}</ModalDescription>}
        </ModalBody>
        {showDivider ? <ModalDivider /> : null}
        {showFooter ? (
          footer ?? (
            <ModalFooter layout={footerLayout}>
              {showCheckbox ? (
                <ModalFooterCheckbox label={resolvedCheckboxLabel} />
              ) : null}
              <ModalActions>
                {closeOnSecondaryAction ? (
                  <ModalClose asChild>{secondaryAction}</ModalClose>
                ) : (
                  secondaryAction
                )}
                {closeOnPrimaryAction ? (
                  <ModalClose asChild>{primaryAction}</ModalClose>
                ) : (
                  primaryAction
                )}
              </ModalActions>
            </ModalFooter>
          )
        ) : null}
      </ModalContent>
    </ModalRoot>
  )
}

function ConfirmModal({
  cancelButtonProps,
  cancelLabel,
  children,
  className,
  closeLabel,
  closeOnCancel = true,
  closeOnConfirm = true,
  confirmButtonProps,
  confirmDisabled = false,
  confirmLabel,
  confirmLoading = false,
  confirmLoadingLabel,
  confirmVariant,
  defaultOpen = false,
  description,
  dir,
  footerAppearance = "tinted",
  footerLayout = "basic",
  headerLayout = "stacked",
  icon,
  iconTone,
  intent = "danger",
  messages: messageOverrides,
  modal = true,
  onCancel,
  onConfirm,
  onEscapeKeyDown,
  onOpenAutoFocus,
  onOpenChange,
  open,
  overlayClassName,
  preventEscapeDismiss = false,
  showCancelButton = true,
  showCloseButton = false,
  showDivider = true,
  showFooter = true,
  showIcon = false,
  size = "sm",
  title,
  ...props
}: ConfirmModalProps) {
  const cancelButtonRef = React.useRef<HTMLButtonElement>(null)
  const confirmButtonRef = React.useRef<HTMLButtonElement>(null)
  const directionBoundaryRef = React.useRef<
    React.ElementRef<typeof AlertDialogContent> | null
  >(null)
  const resolvedDirection = useResolvedDirection(dir, directionBoundaryRef)
  const rootProps =
    open === undefined
      ? { defaultOpen, modal, onOpenChange }
      : { modal, onOpenChange, open }
  const messages = { ...defaultConfirmModalMessages, ...messageOverrides }
  const resolvedTitle = title
  const resolvedDescription = description
  const resolvedCancelLabel =
    cancelLabel ?? messages.cancelLabel
  const resolvedConfirmLabel =
    confirmLabel ?? messages.confirmLabel
  const resolvedConfirmLoadingLabel =
    confirmLoadingLabel ?? messages.confirmLoadingLabel
  const resolvedCloseLabel = closeLabel ?? messages.closeLabel
  const {
    children: confirmButtonChildren,
    disabled: confirmButtonDisabled,
    onClick: confirmButtonOnClick,
    variant: confirmButtonVariant = confirmVariant ?? getConfirmActionVariant(intent),
    ...confirmActionProps
  } = confirmButtonProps ?? {}
  const {
    children: cancelButtonChildren,
    onClick: cancelButtonOnClick,
    // Cancel matches the weight of the confirm: Outline next to the flat Soft
    // Danger button; otherwise Secondary on the tinted footer and Soft on the
    // plain one, as in Alert Dialog.
    variant: cancelButtonVariant = confirmButtonVariant === "soft-danger"
      ? "outline"
      : footerAppearance === "tinted"
        ? "secondary"
        : "soft",
    ...cancelActionProps
  } = cancelButtonProps ?? {}
  const isConfirmDisabled = confirmDisabled || confirmLoading || confirmButtonDisabled

  const handleOpenAutoFocus: NonNullable<
    ConfirmModalContentProps["onOpenAutoFocus"]
  > = React.useCallback(
    (event) => {
      onOpenAutoFocus?.(event)
      if (event.defaultPrevented) return

      const focusTarget = showCancelButton
        ? cancelButtonRef.current
        : confirmButtonRef.current
      if (!focusTarget) return

      event.preventDefault()
      focusTarget.focus()
    },
    [onOpenAutoFocus, showCancelButton]
  )

  const handleEscapeKeyDown: NonNullable<
    ConfirmModalContentProps["onEscapeKeyDown"]
  > = React.useCallback(
    (event) => {
      onEscapeKeyDown?.(event)
      if (!event.defaultPrevented && preventEscapeDismiss) {
        event.preventDefault()
      }
    },
    [onEscapeKeyDown, preventEscapeDismiss]
  )
  const handleCancel: React.MouseEventHandler<HTMLButtonElement> = (event) => {
    cancelButtonOnClick?.(event)
    if (!event.defaultPrevented) {
      onCancel?.(event)
    }
  }

  const handleConfirm: React.MouseEventHandler<HTMLButtonElement> = (event) => {
    confirmButtonOnClick?.(event)
    if (!event.defaultPrevented) {
      onConfirm?.(event)
    }
  }

  const cancelAction = showCancelButton ? (
    <ModalActionButton
      ref={cancelButtonRef}
      variant={cancelButtonVariant}
      onClick={handleCancel}
      {...cancelActionProps}
    >
      {cancelButtonChildren ?? resolvedCancelLabel}
    </ModalActionButton>
  ) : null
  const confirmAction = (
    <ModalActionButton
      aria-busy={confirmLoading || undefined}
      disabled={isConfirmDisabled}
      ref={confirmButtonRef}
      variant={confirmButtonVariant}
      onClick={handleConfirm}
      {...confirmActionProps}
    >
      {confirmButtonChildren ??
        (confirmLoading ? (
          <>
            <Spinner className="size-[var(--bh-space-3xl-16)]" />
            <span data-slot="button-label" dir="auto" className="min-w-0 px-[var(--bh-modal-action-label-padding-x)]">
              {resolvedConfirmLoadingLabel}
            </span>
          </>
        ) : (
          resolvedConfirmLabel
        ))}
    </ModalActionButton>
  )

  // ConfirmModal is the Alert Dialog with built-in copy and actions, so it uses
  // the same parts: an optional 48px icon above the title, 24px around the text,
  // and the footer with 16px on every side that stacks on narrow dialogs.
  // `inline` is kept as an alias of `stacked`: the icon no longer sits beside the title.
  const align = headerLayout === "centered" ? "center" : "start"

  return (
    <AlertDialog {...rootProps}>
      <AlertDialogContent
        align={align}
        data-header-layout={headerLayout}
        data-size={resolveModalSize(size)}
        data-slot="confirm-modal"
        intent={intent}
        dir={resolvedDirection}
        ref={directionBoundaryRef}
        size={size}
        className={className}
        overlayClassName={overlayClassName}
        onEscapeKeyDown={handleEscapeKeyDown}
        onOpenAutoFocus={handleOpenAutoFocus}
        {...props}
      >
        <AlertDialogHeader className={cn("relative", showCloseButton && "pe-[var(--bh-space-8xl-48)]")}>
          {showIcon ? (
            <ModalFeaturedIcon tone={iconTone ?? intent}>{icon}</ModalFeaturedIcon>
          ) : null}
          <AlertDialogTitle>{resolvedTitle}</AlertDialogTitle>
          {showCloseButton ? (
            <ConfirmModalCloseButton
              className="top-[var(--bh-space-3xl-16)] translate-y-0"
              label={resolvedCloseLabel}
            />
          ) : null}
        </AlertDialogHeader>
        <AlertDialogBody>
          {children ?? (
            <AlertDialogDescription>{resolvedDescription}</AlertDialogDescription>
          )}
        </AlertDialogBody>
        {showFooter ? (
          <AlertDialogFooter
            appearance={footerAppearance}
            data-layout={footerLayout}
            className={cn(
              !showDivider && "border-t-0",
              confirmFooterLayoutClassNames[footerLayout]
            )}
          >
            {cancelAction && closeOnCancel ? (
              <AlertDialogCancel asChild variant={cancelButtonVariant}>
                {cancelAction}
              </AlertDialogCancel>
            ) : (
              cancelAction
            )}
            {closeOnConfirm ? (
              <AlertDialogAction asChild variant={confirmButtonVariant}>
                {confirmAction}
              </AlertDialogAction>
            ) : (
              confirmAction
            )}
          </AlertDialogFooter>
        ) : null}
      </AlertDialogContent>
    </AlertDialog>
  )
}

/**
 * Figma footer types on the Alert Dialog footer. Narrow dialogs always stack;
 * these only change the wide layout.
 */
const confirmFooterLayoutClassNames: Record<ModalFooterLayout, string> = {
  basic: "",
  stretch: "@sm/alert-dialog:[&>*]:flex-1",
  vertical: "@sm/alert-dialog:flex-col-reverse @sm/alert-dialog:items-stretch",
  center: "@sm/alert-dialog:justify-center",
}

/**
 * A danger confirm uses the Soft Danger button, red text on a light red fill,
 * so a delete reads as serious without a solid red block. Warning and default
 * confirms use the primary button; the warning icon carries the tone. Pass
 * `confirmVariant="danger"` for the solid red button.
 */
function getConfirmActionVariant(
  intent: ModalIntent
): ModalActionButtonProps["variant"] {
  return intent === "danger" ? "soft-danger" : "default"
}

export {
  arabicConfirmModalMessages,
  arabicModalMessages,
  ConfirmModal,
  Modal,
  ModalActionButton,
  ModalActions,
  ModalBody,
  ModalClose,
  ModalCloseButton,
  ModalContent,
  ModalDescription,
  ModalDivider,
  ModalFeaturedIcon,
  ModalFooter,
  ModalFooterCheckbox,
  ModalHeader,
  ModalHeaderIcon,
  ModalOverlay,
  ModalPortal,
  ModalRoot,
  ModalSurface,
  ModalTitle,
  ModalTrigger,
  modalContentVariants,
  modalSurfaceVariants,
}
export type {
  ConfirmModalMessages,
  ConfirmModalProps,
  ModalActionButtonProps,
  ModalActionsProps,
  ModalBodyProps,
  ModalCloseButtonProps,
  ModalContentProps,
  ModalFeaturedIconProps,
  ModalFeaturedIconTone,
  ModalFooterCheckboxProps,
  ModalFooterLayout,
  ModalFooterProps,
  ModalHeaderIconProps,
  ModalHeaderLayout,
  ModalHeaderProps,
  ModalIntent,
  ModalMessages,
  ModalOverlayProps,
  ModalProps,
  ModalRootProps,
  ModalSize,
  ModalSurfaceProps,
}
