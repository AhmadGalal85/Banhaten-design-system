"use client"

import * as React from "react"
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu"
import {
  Check as CheckIcon,
  ChevronRight as ChevronRightIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Circle as CircleFilledIcon } from "@nine-thirty-five/material-symbols-react/rounded/500/filled"

import { useOpenSound, useSoundChange } from "@/hooks/use-interaction-sound"
import { cn } from "@/lib/utils"

type ContextMenuProps = React.ComponentProps<typeof ContextMenuPrimitive.Root>
type ContextMenuTriggerProps = React.ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.Trigger
>
type ContextMenuContentProps = React.ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.Content
>
type ContextMenuItemProps = React.ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.Item
> & {
  inset?: boolean
}
type ContextMenuCheckboxItemProps = React.ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.CheckboxItem
>
type ContextMenuRadioItemProps = React.ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.RadioItem
>
type ContextMenuLabelProps = React.ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.Label
> & {
  inset?: boolean
}
type ContextMenuSeparatorProps = React.ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.Separator
>
type ContextMenuSubTriggerProps = React.ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.SubTrigger
> & {
  inset?: boolean
}
type ContextMenuSubContentProps = React.ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.SubContent
>
type ContextMenuShortcutProps = React.ComponentProps<"span">

function ContextMenu(props: ContextMenuProps) {
  const change = useOpenSound(props.onOpenChange)
  return <ContextMenuPrimitive.Root {...props} onOpenChange={change} />
}
const ContextMenuTrigger = ContextMenuPrimitive.Trigger
const ContextMenuGroup = ContextMenuPrimitive.Group
const ContextMenuPortal = ContextMenuPrimitive.Portal
const ContextMenuSub = ContextMenuPrimitive.Sub
const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup

const menuContentClassName =
  "bh-popup-motion z-[var(--bh-z-popover)] min-w-[var(--bh-menu-width)] overflow-hidden flex flex-col gap-[var(--bh-menu-gap)] rounded-[var(--bh-radius-xl-10)] bg-[var(--bh-bg-raised)] px-[var(--bh-menu-item-padding-x)] py-[var(--bh-menu-padding-y)] text-[var(--bh-content-default)] shadow-[var(--elevation-menu-shadow)] bh-shadow-behind [--bh-shadow-behind:var(--elevation-menu-shadow)] bh-surface-ring [--bh-surface-ring:var(--elevation-menu-ring)]"

const menuItemClassName =
  "relative flex min-h-[var(--bh-menu-item-default-height)] cursor-default select-none items-center gap-[var(--bh-space-md-8)] rounded-[var(--bh-menu-item-radius)] px-[var(--bh-menu-item-content-padding)] py-[var(--bh-space-sm-6)] text-start text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-default)] outline-none data-[disabled]:pointer-events-none data-[disabled]:text-[var(--bh-content-disabled)] data-[highlighted]:bg-[var(--bh-menu-item-hover-bg)]"

const ContextMenuContent = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Content>,
  ContextMenuContentProps
>(function ContextMenuContent({ className, ...props }, ref) {
  return (
    <ContextMenuPortal>
      <ContextMenuPrimitive.Content
        data-slot="context-menu-content"
        ref={ref}
        className={cn(menuContentClassName, className)}
        {...props}
      />
    </ContextMenuPortal>
  )
})

const ContextMenuItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Item>,
  ContextMenuItemProps
>(function ContextMenuItem({ className, inset, ...props }, ref) {
  const select = useSoundChange(props.onSelect, "select")
  return (
    <ContextMenuPrimitive.Item
      data-inset={inset ? "true" : undefined}
      data-slot="context-menu-item"
      ref={ref}
      className={cn(menuItemClassName, inset && "ps-[var(--bh-space-8xl-48)]", className)}
      {...props}
      onSelect={select}
    />
  )
})

const ContextMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.CheckboxItem>,
  ContextMenuCheckboxItemProps
>(function ContextMenuCheckboxItem({ children, className, checked, ...props }, ref) {
  const select = useSoundChange(props.onSelect, "select")
  return (
    <ContextMenuPrimitive.CheckboxItem
      checked={checked}
      data-slot="context-menu-checkbox-item"
      ref={ref}
      className={cn(menuItemClassName, "ps-[var(--bh-space-8xl-48)]", className)}
      {...props}
      onSelect={select}
    >
      <span className="absolute start-[var(--bh-menu-item-content-padding)] inline-flex size-[var(--bh-space-5xl-24)] items-center justify-center">
        <ContextMenuPrimitive.ItemIndicator>
          <CheckIcon className="size-[var(--bh-space-3xl-16)]" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  )
})

const ContextMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.RadioItem>,
  ContextMenuRadioItemProps
>(function ContextMenuRadioItem({ children, className, ...props }, ref) {
  const select = useSoundChange(props.onSelect, "select")
  return (
    <ContextMenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
      ref={ref}
      className={cn(menuItemClassName, "ps-[var(--bh-space-8xl-48)]", className)}
      {...props}
      onSelect={select}
    >
      <span className="absolute start-[var(--bh-menu-item-content-padding)] inline-flex size-[var(--bh-space-5xl-24)] items-center justify-center">
        <ContextMenuPrimitive.ItemIndicator>
          <CircleFilledIcon className="size-[var(--bh-space-md-8)]" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  )
})

const ContextMenuLabel = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Label>,
  ContextMenuLabelProps
>(function ContextMenuLabel({ className, inset, ...props }, ref) {
  return (
    <ContextMenuPrimitive.Label
      data-inset={inset ? "true" : undefined}
      data-slot="context-menu-label"
      ref={ref}
      className={cn(
        "px-[var(--bh-menu-item-content-padding)] py-[var(--bh-space-sm-6)] text-[length:var(--bh-text-body-xs-medium-font-size)] font-[var(--bh-text-body-xs-medium-font-weight)] leading-[var(--bh-text-body-xs-medium-line-height)] tracking-[var(--bh-text-body-xs-medium-letter-spacing)] text-[var(--bh-content-muted)]",
        inset && "ps-[var(--bh-space-8xl-48)]",
        className
      )}
      {...props}
    />
  )
})

const ContextMenuSeparator = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Separator>,
  ContextMenuSeparatorProps
>(function ContextMenuSeparator({ className, ...props }, ref) {
  return (
    <ContextMenuPrimitive.Separator
      data-slot="context-menu-separator"
      ref={ref}
      className={cn("my-[var(--bh-menu-divider-padding-y)] h-[var(--bh-border-width-default)] shrink-0 bg-[var(--bh-border-subtle)]", className)}
      {...props}
    />
  )
})

const ContextMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.SubTrigger>,
  ContextMenuSubTriggerProps
>(function ContextMenuSubTrigger({ children, className, inset, ...props }, ref) {
  return (
    <ContextMenuPrimitive.SubTrigger
      data-inset={inset ? "true" : undefined}
      data-slot="context-menu-sub-trigger"
      ref={ref}
      className={cn(menuItemClassName, inset && "ps-[var(--bh-space-8xl-48)]", className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ms-auto size-[var(--bh-space-3xl-16)] rtl:-scale-x-100" />
    </ContextMenuPrimitive.SubTrigger>
  )
})

const ContextMenuSubContent = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.SubContent>,
  ContextMenuSubContentProps
>(function ContextMenuSubContent({ className, ...props }, ref) {
  return (
    <ContextMenuPrimitive.SubContent
      data-slot="context-menu-sub-content"
      ref={ref}
      className={cn(menuContentClassName, className)}
      {...props}
    />
  )
})

function ContextMenuShortcut({ className, ...props }: ContextMenuShortcutProps) {
  return (
    <span
      data-slot="context-menu-shortcut"
      className={cn("ms-auto text-[length:var(--bh-text-body-xs-medium-font-size)] font-[var(--bh-text-body-xs-medium-font-weight)] text-[var(--bh-content-muted)]", className)}
      {...props}
    />
  )
}

export {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuPortal,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
}
export type {
  ContextMenuCheckboxItemProps,
  ContextMenuContentProps,
  ContextMenuItemProps,
  ContextMenuLabelProps,
  ContextMenuProps,
  ContextMenuRadioItemProps,
  ContextMenuSeparatorProps,
  ContextMenuShortcutProps,
  ContextMenuSubContentProps,
  ContextMenuSubTriggerProps,
  ContextMenuTriggerProps,
}
