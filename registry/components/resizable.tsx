"use client"

import * as React from "react"
import {
  DragIndicator as DragIndicatorIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import {
  Group,
  Panel,
  Separator,
  type GroupProps,
  type Orientation,
  type PanelProps,
  type SeparatorProps,
} from "react-resizable-panels"

import { cn } from "@/lib/utils"

type ResizablePanelGroupProps = Omit<GroupProps, "orientation"> & {
  direction?: Orientation
}
type ResizablePanelProps = PanelProps & {
  contentTabIndex?: number
}
type ResizableHandleProps = SeparatorProps & {
  withHandle?: boolean
}

function ResizablePanelGroup({
  className,
  direction = "horizontal",
  style,
  ...props
}: ResizablePanelGroupProps) {
  return (
    <Group
      data-panel-group-direction={direction}
      data-slot="resizable-panel-group"
      className={cn(
        "flex h-full w-full data-[panel-group-direction=vertical]:flex-col",
        className
      )}
      orientation={direction}
      // The library sets an inline height and width of 100%, which beats any
      // size class. Clearing them lets `h-full w-full` (or the caller's own
      // size, such as `h-64`) apply.
      style={{ height: undefined, width: undefined, ...style }}
      {...props}
    />
  )
}

function ResizablePanel({
  className,
  contentTabIndex = 0,
  elementRef,
  ...props
}: ResizablePanelProps) {
  const setElementRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      const content = node?.firstElementChild
      if (content instanceof HTMLElement) {
        content.tabIndex = contentTabIndex
        content.setAttribute("data-slot", "resizable-panel-content")
      }

      if (typeof elementRef === "function") elementRef(node)
      else if (elementRef) {
        ;(elementRef as React.MutableRefObject<HTMLDivElement | null>).current = node
      }
    },
    [contentTabIndex, elementRef]
  )

  return (
    <Panel
      className={cn(
        "outline-none focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-[calc(var(--bh-border-width-default)*-1)] focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring)]",
        className
      )}
      elementRef={setElementRef}
      {...props}
    />
  )
}

function ResizableHandle({
  className,
  withHandle = false,
  ...props
}: ResizableHandleProps) {
  return (
    <Separator
      data-slot="resizable-handle"
      className={cn(
        "relative flex w-[var(--bh-border-width-default)] items-center justify-center bg-[var(--bh-border-subtle)] outline-none transition-[background-color,box-shadow] after:absolute after:inset-y-0 after:start-1/2 after:w-[var(--bh-space-5xl-24)] after:-translate-x-1/2 focus-visible:shadow-[var(--elevation-button-focus)] aria-[orientation=horizontal]:h-[var(--bh-border-width-default)] aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:start-0 aria-[orientation=horizontal]:after:h-[var(--bh-space-5xl-24)] aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:-translate-y-1/2 aria-[orientation=horizontal]:after:translate-x-0",
        className
      )}
      {...props}
    >
      {withHandle ? (
        <div className="z-[var(--bh-z-raised)] flex h-[var(--bh-space-6xl-32)] w-[var(--bh-space-4xl-20)] items-center justify-center rounded-[var(--bh-radius-full)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
          <DragIndicatorIcon className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-muted)]" />
        </div>
      ) : null}
    </Separator>
  )
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup }
export type {
  ResizableHandleProps,
  ResizablePanelGroupProps,
  ResizablePanelProps,
}
