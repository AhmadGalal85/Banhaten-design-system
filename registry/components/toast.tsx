"use client"

import * as React from "react"
import {
  CheckCircleIcon,
  ErrorIcon,
  InfoIcon,
  WarningIcon,
} from "@/components/ui/icons"
import {
  Toaster as SonnerToaster,
  toast as sonnerToast,
  type ExternalToast,
  type ToasterProps as SonnerToasterProps,
} from "sonner"

import { useInteractionSound } from "@/hooks/use-interaction-sound"
import { cn } from "@/lib/utils"
import { useResolvedDirection } from "@/hooks/use-direction"
import { Button, CloseButton } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

type ToastIntent = "default" | "success" | "danger" | "warning" | "info" | "loading"
type ToastSide = "start" | "end"

type ToastAction = {
  label: React.ReactNode
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void
}

type ToastOptions = Omit<
  ExternalToast,
  "action" | "cancel" | "closeButton" | "description" | "icon"
> & {
  /** Primary link action. Clicking it closes the toast unless the handler calls `event.preventDefault()`. */
  action?: ToastAction
  /** Secondary link action, shown after `action`. Clicking it closes the toast. */
  cancel?: ToastAction
  /** Shows the close button. Defaults to the Toaster's `closeButton`. */
  closeButton?: boolean
  description?: React.ReactNode | (() => React.ReactNode)
  /** Replaces the intent icon. Pass `null` for no icon. */
  icon?: React.ReactNode
  intent?: ToastIntent
}

type ToastPromiseMessages<Data> = Omit<ToastOptions, "intent"> & {
  error?: React.ReactNode | ((error: unknown) => React.ReactNode)
  loading?: React.ReactNode
  success?: React.ReactNode | ((data: Data) => React.ReactNode)
}

type ToastMessages = {
  close: string
  notifications: string
}

const arabicToastMessages: ToastMessages = {
  close: "إغلاق",
  notifications: "الإشعارات",
}

type ToasterProps = Omit<SonnerToasterProps, "position"> & {
  dir?: "ltr" | "rtl"
  messages?: Partial<ToastMessages>
  position?: SonnerToasterProps["position"]
  side?: ToastSide
}

type ToastConfig = {
  closeButton: boolean
  closeLabel: string
}

const ToastConfigContext = React.createContext<ToastConfig>({
  closeButton: true,
  closeLabel: "Close",
})

// Figma Toast: the intent sets the icon and its color; the surface is the same for every intent.
const intentIconColor: Record<ToastIntent, string> = {
  danger: "text-[var(--bh-content-danger-default)]",
  default: "text-[var(--bh-content-default)]",
  info: "text-[var(--bh-content-information-default)]",
  loading: "text-[var(--bh-content-subtle)]",
  success: "text-[var(--bh-content-success-default)]",
  warning: "text-[var(--bh-content-warning-default)]",
}

// sonner's own type, so data-type and its loading behaviour (no timer, no swipe) still apply.
const sonnerType: Record<ToastIntent, string> = {
  danger: "error",
  default: "default",
  info: "info",
  loading: "loading",
  success: "success",
  warning: "warning",
}

function ToastIntentIcon({ intent }: { intent: ToastIntent }) {
  const iconClassName = "size-[var(--bh-icon-size-default)]"

  if (intent === "success") {
    return <CheckCircleIcon aria-hidden="true" className={iconClassName} />
  }

  if (intent === "warning") {
    return <WarningIcon aria-hidden="true" className={iconClassName} />
  }

  if (intent === "danger") {
    return <ErrorIcon aria-hidden="true" className={iconClassName} />
  }

  if (intent === "info") {
    return <InfoIcon aria-hidden="true" className={iconClassName} />
  }

  if (intent === "loading") {
    return <Spinner className="size-[var(--bh-icon-size-default)]" />
  }

  return null
}

type ToastCardProps = {
  action?: ToastAction
  cancel?: ToastAction
  className?: string
  closeButton?: boolean
  description?: React.ReactNode
  icon?: React.ReactNode
  id: string | number
  intent: ToastIntent
  title: React.ReactNode
}

function ToastCard({
  action,
  cancel,
  className,
  closeButton,
  description,
  icon,
  id,
  intent,
  title,
}: ToastCardProps) {
  const config = React.useContext(ToastConfigContext)
  const play = useInteractionSound()
  const previous = React.useRef<Pick<ToastCardProps, "id" | "intent"> | null>(null)
  React.useEffect(() => {
    // An update from loading to success/error announces the result once.
    // Re-renders, Strict Mode and enabling sound with a toast open stay quiet.
    if (previous.current?.id === id && previous.current.intent === intent) return
    previous.current = { id, intent }
    if (intent !== "loading") {
      play?.(intent === "danger" ? "error" : intent === "default" ? "info" : intent)
    }
  }, [id, intent, play])
  const showClose = (closeButton ?? config.closeButton) && intent !== "loading"
  // Default has no intent icon, so it gets no icon slot either: the text starts at the padding.
  const iconNode =
    icon === undefined
      ? intent === "default"
        ? null
        : <ToastIntentIcon intent={intent} />
      : icon
  const actions = [
    action ? { ...action, linkStyle: "primary" as const, slot: "toast-action" } : null,
    cancel ? { ...cancel, linkStyle: "neutral" as const, slot: "toast-cancel" } : null,
  ].filter((item) => item !== null)

  return (
    <div
      data-intent={intent}
      data-slot="toast"
      className={cn(
        "flex w-full min-w-0 items-start gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-3xl-16)] text-start text-[var(--bh-content-default)] shadow-[var(--elevation-05-shadow)] bh-surface-ring [--bh-surface-ring:var(--elevation-05-ring)] [font-family:var(--bh-font-family)]",
        // The 1px outer ring is an outline (snapped to whole device pixels), not the ring inside --elevation-05.
        // Sharp text: a toast sits on its own GPU layer, and Chrome keeps ClearType there only when
        // the text is on an opaque background that covers it, so the children repeat the surface.
        "bh-fill-children",
        className
      )}
    >
      {iconNode ? (
        <span
          data-slot="toast-icon"
          className={cn(
            "bh-smooth-icon inline-flex size-[var(--bh-icon-slot-size-default)] shrink-0 items-center justify-center",
            intentIconColor[intent]
          )}
        >
          {iconNode}
        </span>
      ) : null}
      <div
        data-slot="toast-content"
        className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xl-12)] self-stretch"
      >
        <div className="flex min-w-0 flex-col gap-[var(--bh-space-xs-4)]">
          <p
            data-slot="toast-title"
            dir="auto"
            className="m-0 min-w-0 break-words text-start text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)] text-[var(--bh-content-default)]"
          >
            {title}
          </p>
          {description ? (
            <p
              data-slot="toast-description"
              dir="auto"
              className="m-0 min-w-0 break-words text-start text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
            >
              {description}
            </p>
          ) : null}
        </div>
        {actions.length > 0 ? (
          <div
            data-slot="toast-actions"
            className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]"
          >
            {actions.map((item) => (
              <Button
                data-slot={item.slot}
                inline
                key={item.slot}
                linkStyle={item.linkStyle}
                size="lg"
                type="button"
                variant="link"
                onClick={(event) => {
                  item.onClick(event)
                  if (!event.defaultPrevented) {
                    sonnerToast.dismiss(id)
                  }
                }}
              >
                {item.label}
              </Button>
            ))}
          </div>
        ) : null}
      </div>
      {showClose ? (
        <CloseButton
          data-slot="toast-close"
          label={config.closeLabel}
          size="sm"
          onClick={() => sonnerToast.dismiss(id)}
        />
      ) : null}
    </div>
  )
}

function showToast(message: React.ReactNode, options: ToastOptions = {}) {
  const {
    action,
    cancel,
    className,
    closeButton,
    description,
    icon,
    intent = "default",
    ...rest
  } = options
  const resolvedDescription =
    typeof description === "function" ? description() : description
  const data = {
    ...rest,
    // A loading toast waits for its update. Every other toast sets duration explicitly, even to
    // undefined: sonner merges an update into the old toast, so a loading toast updated by id
    // would otherwise keep its infinite duration and never close.
    duration:
      intent === "loading"
        ? rest.duration ?? Number.POSITIVE_INFINITY
        : rest.duration,
    // sonner still draws its own typed icon beside a custom toast unless icon is null; the card
    // draws the icon.
    icon: null,
    type: sonnerType[intent],
  } as ExternalToast

  return sonnerToast.custom(
    (id) => (
      <ToastCard
        action={action}
        cancel={cancel}
        className={className}
        closeButton={closeButton}
        description={resolvedDescription}
        icon={icon}
        id={id}
        intent={intent}
        title={message}
      />
    ),
    data
  )
}

function promiseToast<Data>(
  promise: Promise<Data> | (() => Promise<Data>),
  { error, loading, success, ...options }: ToastPromiseMessages<Data> = {}
) {
  const id =
    loading !== undefined
      ? showToast(loading, { ...options, intent: "loading" })
      : options.id
  const settled = Promise.resolve(
    typeof promise === "function" ? promise() : promise
  )

  settled.then(
    (data) => {
      if (success === undefined) {
        if (id !== undefined) sonnerToast.dismiss(id)
        return
      }
      const message = typeof success === "function" ? success(data) : success
      showToast(message, { ...options, id, intent: "success" })
    },
    (reason: unknown) => {
      if (error === undefined) {
        if (id !== undefined) sonnerToast.dismiss(id)
        return
      }
      const message = typeof error === "function" ? error(reason) : error
      showToast(message, { ...options, id, intent: "danger" })
    }
  )

  return { id, unwrap: () => settled }
}

type IntentShortcut = (
  message: React.ReactNode,
  options?: Omit<ToastOptions, "intent">
) => string | number

const intentShortcut =
  (intent: ToastIntent): IntentShortcut =>
  (message, options) =>
    showToast(message, { ...options, intent })

const toast = Object.assign(showToast, {
  danger: intentShortcut("danger"),
  dismiss: sonnerToast.dismiss,
  error: intentShortcut("danger"),
  info: intentShortcut("info"),
  loading: intentShortcut("loading"),
  promise: promiseToast,
  success: intentShortcut("success"),
  warning: intentShortcut("warning"),
})

function Toaster({
  className,
  closeButton = true,
  dir,
  messages,
  position,
  side = "end",
  style,
  toastOptions,
  ...props
}: ToasterProps) {
  const directionBoundaryRef = React.useRef<HTMLSpanElement | null>(null)
  const resolvedDirection = useResolvedDirection(dir, directionBoundaryRef)
  const resolvedPosition = position ?? getToastPosition(resolvedDirection, side)
  const closeLabel = toastOptions?.closeButtonAriaLabel ?? messages?.close ?? "Close"
  const config = React.useMemo<ToastConfig>(
    () => ({ closeButton, closeLabel }),
    [closeButton, closeLabel]
  )

  return (
    <span className="contents" data-slot="toaster-direction-boundary" ref={directionBoundaryRef}>
      <ToastConfigContext.Provider value={config}>
        <SonnerToaster
          className={cn("toaster group", className)}
          containerAriaLabel={messages?.notifications}
          dir={resolvedDirection}
          position={resolvedPosition}
          style={
            {
              "--width": "var(--bh-width-sm-384)",
              ...style,
            } as React.CSSProperties
          }
          toastOptions={{
            ...toastOptions,
            classNames: {
              ...toastOptions?.classNames,
              // sonner's list item only positions and animates the toast; the card inside draws it.
              // sonner sizes only its own styled toasts, so the item takes the toaster width here
              // (its mobile rule still makes it full width on small screens).
              toast: cn(
                "w-[var(--width)] rounded-[var(--bh-radius-2xl-12)] outline-none focus-visible:shadow-[var(--elevation-component-focus-ring-md)]",
                // Our timing instead of sonner's 400ms. A toast leaves faster than it arrives, and sonner unmounts it
                // 200ms after dismissal, which used to cut the exit off halfway. A swipe follows the finger.
                "transition-[transform,opacity,height]! duration-[var(--bh-duration-slow)]! ease-[var(--bh-easing-emphasized)]! data-[removed=true]:duration-[var(--bh-duration-fast)]! data-[swiping=true]:transition-none! motion-reduce:transition-none!",
                toastOptions?.classNames?.toast
              ),
            },
          }}
          {...props}
        />
      </ToastConfigContext.Provider>
    </span>
  )
}

function getToastPosition(
  dir: ToasterProps["dir"],
  side: ToastSide
): SonnerToasterProps["position"] {
  if (side === "start") {
    return dir === "rtl" ? "top-right" : "top-left"
  }

  return dir === "rtl" ? "top-left" : "top-right"
}

export { Toaster, arabicToastMessages, toast }
export type { ToastAction, ToastIntent, ToastMessages, ToastOptions, ToasterProps }
