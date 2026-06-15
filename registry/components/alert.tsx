import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  StarIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

const alertVariants = cva(
  [
    "ds-alert relative flex min-w-0 max-w-full overflow-hidden",
    "bg-[var(--alert-bg)] text-[var(--alert-title)] shadow-[inset_0_0_0_var(--bh-border-width-default)_var(--alert-border)]",
    "font-[var(--bh-font-family)] tracking-[var(--bh-text-base-letter-spacing)]",
  ],
  {
    variants: {
      status: {
        danger:
          "[--alert-bg:var(--bh-bg-danger-subtle)] [--alert-border:var(--bh-border-danger-subtle)] [--alert-title:var(--bh-content-danger-strong)] [--alert-description:var(--bh-content-danger-default)] [--alert-icon:var(--bh-content-danger-default)]",
        success:
          "[--alert-bg:var(--bh-bg-success-subtle)] [--alert-border:var(--bh-border-success-subtle)] [--alert-title:var(--bh-content-success-strong)] [--alert-description:var(--bh-content-success-default)] [--alert-icon:var(--bh-content-success-default)]",
        warning:
          "[--alert-bg:var(--bh-bg-warning-subtle)] [--alert-border:var(--bh-border-warning-subtle)] [--alert-title:var(--bh-content-warning-strong)] [--alert-description:var(--bh-content-warning-default)] [--alert-icon:var(--bh-content-warning-default)]",
        info:
          "[--alert-bg:var(--bh-bg-info-subtle)] [--alert-border:var(--bh-border-info-subtle)] [--alert-title:var(--bh-content-brand-strong)] [--alert-description:var(--bh-content-brand-default)] [--alert-icon:var(--bh-content-brand-default)]",
        neutral:
          "[--alert-bg:var(--bh-bg-neutral-subtle)] [--alert-border:var(--bh-border-subtle)] [--alert-title:var(--bh-content-default)] [--alert-description:var(--bh-content-default)] [--alert-icon:var(--bh-content-default)]",
      },
      isExpandable: {
        false:
          "h-[var(--bh-alert-compact-height)] w-[var(--bh-alert-compact-width)] items-center gap-[var(--bh-space-xl-12)] rounded-[var(--bh-alert-compact-radius)] p-[var(--bh-alert-compact-padding)]",
        true:
          "h-[var(--bh-alert-expanded-height)] w-[var(--bh-alert-expanded-width)] items-start gap-[var(--bh-space-xl-12)] rounded-[var(--bh-alert-expanded-radius)] px-[var(--bh-alert-expanded-padding-x)] py-[var(--bh-alert-expanded-padding-y)]",
      },
    },
    defaultVariants: {
      status: "danger",
      isExpandable: false,
    },
  }
)

type AlertStatus = "danger" | "success" | "warning" | "info" | "neutral"
type AlertDirection = "ltr" | "rtl"

type AlertAction = {
  label: React.ReactNode
  onClick?: () => void
}

type AlertProps = Omit<
  React.ComponentPropsWithoutRef<"section">,
  "dir" | "title"
> &
  Omit<VariantProps<typeof alertVariants>, "status"> & {
    actions?: AlertAction[]
    closeLabel?: string
    description?: React.ReactNode
    dir?: AlertDirection
    onClose?: () => void
    showActions?: boolean
    showCloseButton?: boolean
    status?: AlertStatus
    title?: React.ReactNode
  }

const defaultActions: Record<AlertDirection, AlertAction[]> = {
  ltr: [{ label: "Action" }, { label: "Action" }],
  rtl: [
    { label: "\u0632\u0631 \u0627\u0644\u0631\u0627\u0628\u0637" },
    { label: "\u0632\u0631 \u0627\u0644\u0631\u0627\u0628\u0637" },
  ],
}

const defaultCopy = {
  ltr: {
    title: "Alert title",
    description:
      "Lorem ipsum dolor sit amet consectetur. Libero feugiat velit risus egestas blandit eget curabitur.",
  },
  rtl: {
    title:
      "\u0623\u062f\u062e\u0644 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062a\u0646\u0628\u064a\u0647 \u0627\u0644\u062e\u0627\u0635 \u0628\u0643 \u0647\u0646\u0627!",
    description:
      "\u0623\u062f\u062e\u0644 \u0648\u0635\u0641 \u0627\u0644\u062a\u0646\u0628\u064a\u0647 \u0647\u0646\u0627\u060c \u0633\u064a\u0628\u062f\u0648 \u0623\u0641\u0636\u0644 \u0643\u0633\u0637\u0631\u064a\u0646 \u0645\u0646 \u0627\u0644\u0646\u0635.",
  },
}

const Alert = React.forwardRef<HTMLElement, AlertProps>(function Alert(
  {
    actions,
    children,
    className,
    closeLabel,
    description,
    dir = "ltr",
    isExpandable = false,
    onClose,
    showActions = true,
    showCloseButton = true,
    status = "danger",
    title,
    ...props
  },
  ref
) {
  const expanded = Boolean(isExpandable)
  const resolvedStatus = status ?? "danger"
  const copy = defaultCopy[dir]
  const renderedTitle = title ?? children ?? copy.title
  const renderedDescription = description ?? copy.description
  const actionItems = actions ?? defaultActions[dir]
  const visibleActions = showActions ? actionItems.slice(0, expanded ? 2 : 1) : []

  return (
    <section
      data-slot="alert"
      data-status={resolvedStatus}
      data-expandable={expanded ? "true" : "false"}
      dir={dir}
      ref={ref}
      className={cn(
        alertVariants({ status: resolvedStatus, isExpandable: expanded }),
        expanded && dir === "rtl" && "h-[var(--bh-alert-expanded-rtl-height)]",
        expanded &&
          dir === "ltr" &&
          resolvedStatus === "neutral" &&
          "[--alert-border:var(--bh-border-default)]",
        className
      )}
      {...props}
    >
      <div
        data-slot="alert-main"
        className={cn(
          "flex flex-[1_0_0] min-w-0",
          expanded
            ? "items-start gap-[var(--bh-space-xl-12)]"
            : "items-center gap-[var(--bh-space-md-8)]"
        )}
      >
        <span
          data-slot="alert-icon"
          className="inline-flex size-[var(--bh-alert-icon-size)] shrink-0 items-center justify-center text-[var(--alert-icon)]"
        >
          <AlertStatusIcon status={resolvedStatus} />
        </span>
        <div
          data-slot="alert-copy"
          className={cn(
            "flex flex-[1_0_0] min-w-0 text-start",
            expanded && "flex-col justify-center gap-[var(--bh-space-xl-12)]",
            dir === "rtl" && "text-right"
          )}
        >
          <div
            data-slot="alert-info"
            className={cn(
              "flex w-full min-w-0 flex-[1_0_0] flex-col justify-center gap-[var(--bh-space-xs-4)]",
              dir === "rtl" && "items-end text-right"
            )}
          >
            <p
              data-slot="alert-title"
              dir="auto"
              className={cn(
                "m-0 min-w-0 w-full break-words text-[length:var(--bh-text-body-md-medium-font-size)] font-[var(--bh-font-weight-medium)] leading-[var(--bh-text-body-md-medium-line-height)] tracking-[var(--bh-text-body-md-medium-letter-spacing)] text-[var(--alert-title)]",
                dir === "rtl" && "[direction:rtl] text-right leading-[var(--bh-text-body-sm-regular-line-height)]"
              )}
            >
              {renderedTitle}
            </p>
            {expanded && (
              <p
                data-slot="alert-description"
                dir="auto"
                className="m-0 w-full break-words text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-font-weight-regular)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--alert-description)] opacity-[var(--bh-opacity-80)]"
              >
                {renderedDescription}
              </p>
            )}
          </div>

          {expanded && visibleActions.length > 0 && (
            <AlertActions actions={visibleActions} />
          )}
        </div>
      </div>

      {!expanded && visibleActions.length > 0 && (
        <AlertActions actions={visibleActions} />
      )}

      {showCloseButton && (
        <button
          data-slot="alert-close"
          aria-label={closeLabel}
          className="inline-flex size-[var(--bh-alert-icon-size)] shrink-0 cursor-pointer items-center justify-center rounded-[var(--bh-radius-full)] border-0 bg-transparent p-0 text-[var(--bh-content-subtle)] outline-none focus-visible:shadow-[var(--shadow-button-focus)]"
          onClick={onClose}
          type="button"
        >
          <CloseIcon />
        </button>
      )}
    </section>
  )
})

function AlertActions({ actions }: { actions: AlertAction[] }) {
  return (
    <div
      data-slot="alert-actions"
      className="flex shrink-0 items-center gap-[var(--bh-space-3xl-16)]"
    >
      {actions.map((action, index) => (
        <button
          data-slot="alert-action"
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-[var(--bh-space-xxs-2)] border-0 bg-transparent p-0 text-start text-[length:var(--bh-text-body-md-underline-font-size)] font-[var(--bh-text-body-md-underline-font-weight)] leading-[var(--bh-text-body-md-underline-line-height)] tracking-[var(--bh-text-body-md-underline-letter-spacing)] text-[var(--bh-content-default)] underline outline-none [text-underline-position:from-font] focus-visible:shadow-[var(--shadow-button-focus)]"
          key={index}
          onClick={action.onClick}
          type="button"
        >
          {action.label}
        </button>
      ))}
    </div>
  )
}

function AlertStatusIcon({ status }: { status: AlertStatus }) {
  if (status === "success") {
    return <CircleCheckIcon aria-hidden="true" className="size-[var(--bh-alert-icon-size)]" strokeWidth={2.25} />
  }

  if (status === "warning") {
    return <TriangleAlertIcon aria-hidden="true" className="size-[var(--bh-alert-icon-size)]" strokeWidth={2.25} />
  }

  if (status === "info") {
    return <InfoIcon aria-hidden="true" className="size-[var(--bh-alert-icon-size)]" strokeWidth={2.25} />
  }

  if (status === "neutral") {
    return <StarIcon aria-hidden="true" className="size-[var(--bh-alert-icon-size)]" strokeWidth={2.25} />
  }

  return <CircleAlertIcon aria-hidden="true" className="size-[var(--bh-alert-icon-size)]" strokeWidth={2.25} />
}

function CloseIcon() {
  return (
    <XIcon aria-hidden="true" className="size-[var(--bh-alert-icon-size)]" strokeWidth={2.25} />
  )
}

export {
  Alert,
  alertVariants,
  type AlertAction,
  type AlertDirection,
  type AlertProps,
  type AlertStatus,
}
