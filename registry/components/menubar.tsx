"use client"

import * as React from "react"
import * as MenubarPrimitive from "@radix-ui/react-menubar"
import {
  Check as CheckIcon,
  ChevronRight as ChevronRightIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Circle as CircleFilledIcon } from "@nine-thirty-five/material-symbols-react/rounded/500/filled"

import { useSoundChange } from "@/hooks/use-interaction-sound"
import { cn } from "@/lib/utils"

type MenubarProps = React.ComponentProps<typeof MenubarPrimitive.Root>
type MenubarTriggerProps = React.ComponentPropsWithoutRef<
  typeof MenubarPrimitive.Trigger
>
type MenubarContentProps = React.ComponentPropsWithoutRef<
  typeof MenubarPrimitive.Content
>
type MenubarItemProps = React.ComponentPropsWithoutRef<
  typeof MenubarPrimitive.Item
> & {
  inset?: boolean
}
type MenubarCheckboxItemProps = React.ComponentPropsWithoutRef<
  typeof MenubarPrimitive.CheckboxItem
>
type MenubarRadioItemProps = React.ComponentPropsWithoutRef<
  typeof MenubarPrimitive.RadioItem
>
type MenubarLabelProps = React.ComponentPropsWithoutRef<
  typeof MenubarPrimitive.Label
> & {
  inset?: boolean
}
type MenubarSeparatorProps = React.ComponentPropsWithoutRef<
  typeof MenubarPrimitive.Separator
>
type MenubarSubTriggerProps = React.ComponentPropsWithoutRef<
  typeof MenubarPrimitive.SubTrigger
> & {
  inset?: boolean
}
type MenubarSubContentProps = React.ComponentPropsWithoutRef<
  typeof MenubarPrimitive.SubContent
>
type MenubarShortcutProps = React.ComponentProps<"span">

const MenubarMenu = MenubarPrimitive.Menu
const MenubarGroup = MenubarPrimitive.Group
const MenubarPortal = MenubarPrimitive.Portal
const MenubarSub = MenubarPrimitive.Sub
const MenubarRadioGroup = MenubarPrimitive.RadioGroup

// Radix offsets are numeric. A trigger sits --bh-space-xs-4 inside the bar, so
// 8 clears the bar's edge and leaves a --bh-space-xs-4 gap under it.
const MENUBAR_CONTENT_SIDE_OFFSET_PX = 8
// Pulls the menu back by the bar's --bh-space-xs-4 padding: the first menu lines
// up with the bar's edge, and item text starts where the trigger label starts.
const MENUBAR_CONTENT_ALIGN_OFFSET_PX = -4
// Mirrors --bh-space-md-8, like Menu.
const MENUBAR_COLLISION_PADDING_PX = 8
// A submenu trigger sits --bh-menu-item-padding-x (6) inside its menu, so 10
// clears the menu's edge and leaves a --bh-space-xs-4 gap beside it.
const MENUBAR_SUB_CONTENT_SIDE_OFFSET_PX = 10
// Lifts the submenu by its own --bh-menu-padding-y (6), so its first row lines
// up with the row that opened it.
const MENUBAR_SUB_CONTENT_ALIGN_OFFSET_PX = -6

const Menubar = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Root>,
  MenubarProps
>(function Menubar({ className, style, ...props }, ref) {
  const change = useSoundChange(props.onValueChange, (value) => value ? "open" : "close")
  return (
    <MenubarPrimitive.Root
      data-slot="menubar"
      ref={ref}
      className={cn(
        // The edge is an inset outline, as on Input and Select (snapped to whole device pixels), so it shares
        // one line with the control shadow's bottom edge instead of stacking on it.
        "flex h-[var(--bh-space-7xl-40)] items-center gap-[var(--bh-space-xs-4)] rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-xs-4)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-border-subtle)] shadow-[var(--elevation-component-default)]",
        className
      )}
      // Radix's roving focus group writes an inline outline: none, which would hide the edge; an undefined
      // outline here replaces it, so the classes above apply. A caller's own style still wins.
      style={{ outline: undefined, ...style }}
      {...props}
      onValueChange={change}
    />
  )
})

const MenubarTrigger = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Trigger>,
  MenubarTriggerProps
>(function MenubarTrigger({ className, ...props }, ref) {
  return (
    <MenubarPrimitive.Trigger
      data-slot="menubar-trigger"
      ref={ref}
      className={cn(
        // Keyboard focus: a 1px brand line just inside the edge plus the button
        // halo. The line is an inset shadow, so it takes no room in the layout.
        "flex h-[var(--bh-space-6xl-32)] items-center rounded-[var(--bh-radius-md-6)] px-[var(--bh-space-md-8)] text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)] text-[var(--bh-content-default)] outline-none transition-[background-color,box-shadow] focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-[calc(var(--bh-border-width-default)*-1)] focus-visible:outline-[color:var(--bh-border-brand-strong)] focus-visible:shadow-[var(--elevation-button-focus)] data-[disabled]:pointer-events-none data-[disabled]:text-[var(--bh-content-disabled)] data-[highlighted]:bg-[var(--bh-interactive-ghost-hover)] data-[state=open]:bg-[var(--bh-interactive-soft-default)]",
        className
      )}
      {...props}
    />
  )
})

// Spaced like Menu and Context Menu: a 6px inset, rows 4px apart, text 12px
// from the edge. Groups repeat the row gap, because their rows aren't direct
// children of the surface.
const menuContentClassName =
  "bh-popup-motion z-[var(--bh-z-popover)] flex min-w-[var(--bh-menu-width)] flex-col gap-[var(--bh-menu-gap)] overflow-hidden rounded-[var(--bh-menu-radius)] bg-[var(--bh-menu-bg)] px-[var(--bh-menu-item-padding-x)] py-[var(--bh-menu-padding-y)] text-[var(--bh-content-default)] shadow-[var(--elevation-menu-shadow)] bh-shadow-behind [--bh-shadow-behind:var(--elevation-menu-shadow)] bh-surface-ring [--bh-surface-ring:var(--elevation-menu-ring)] [&_[role=group]]:flex [&_[role=group]]:flex-col [&_[role=group]]:gap-[var(--bh-menu-gap)]"

const menuItemClassName =
  "relative flex min-h-[var(--bh-menu-item-default-height)] shrink-0 cursor-default select-none items-center gap-[var(--bh-space-md-8)] rounded-[var(--bh-menu-item-radius)] px-[var(--bh-menu-item-content-padding)] py-[var(--bh-space-sm-6)] text-start text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-default)] outline-none data-[disabled]:pointer-events-none data-[disabled]:text-[var(--bh-content-disabled)] data-[highlighted]:bg-[var(--bh-menu-item-hover-bg)]"

const MenubarContent = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Content>,
  MenubarContentProps
>(function MenubarContent({
  align = "start",
  alignOffset = MENUBAR_CONTENT_ALIGN_OFFSET_PX,
  className,
  collisionPadding = MENUBAR_COLLISION_PADDING_PX,
  sideOffset = MENUBAR_CONTENT_SIDE_OFFSET_PX,
  ...props
}, ref) {
  return (
    <MenubarPortal>
      <MenubarPrimitive.Content
        align={align}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        sideOffset={sideOffset}
        data-slot="menubar-content"
        ref={ref}
        className={cn(menuContentClassName, className)}
        {...props}
      />
    </MenubarPortal>
  )
})

const MenubarItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Item>,
  MenubarItemProps
>(function MenubarItem({ className, inset, ...props }, ref) {
  const select = useSoundChange(props.onSelect, "select")
  return (
    <MenubarPrimitive.Item
      data-inset={inset ? "true" : undefined}
      data-slot="menubar-item"
      ref={ref}
      className={cn(menuItemClassName, inset && "ps-[var(--bh-space-8xl-48)]", className)}
      {...props}
      onSelect={select}
    />
  )
})

const MenubarCheckboxItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.CheckboxItem>,
  MenubarCheckboxItemProps
>(function MenubarCheckboxItem({ children, className, checked, ...props }, ref) {
  const select = useSoundChange(props.onSelect, "select")
  return (
    <MenubarPrimitive.CheckboxItem
      checked={checked}
      data-slot="menubar-checkbox-item"
      ref={ref}
      className={cn(menuItemClassName, "ps-[var(--bh-space-8xl-48)]", className)}
      {...props}
      onSelect={select}
    >
      <span className="absolute start-[var(--bh-menu-item-content-padding)] inline-flex size-[var(--bh-space-5xl-24)] items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <CheckIcon className="size-[var(--bh-space-3xl-16)]" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.CheckboxItem>
  )
})

const MenubarRadioItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.RadioItem>,
  MenubarRadioItemProps
>(function MenubarRadioItem({ children, className, ...props }, ref) {
  const select = useSoundChange(props.onSelect, "select")
  return (
    <MenubarPrimitive.RadioItem
      data-slot="menubar-radio-item"
      ref={ref}
      className={cn(menuItemClassName, "ps-[var(--bh-space-8xl-48)]", className)}
      {...props}
      onSelect={select}
    >
      <span className="absolute start-[var(--bh-menu-item-content-padding)] inline-flex size-[var(--bh-space-5xl-24)] items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <CircleFilledIcon className="size-[var(--bh-space-md-8)]" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.RadioItem>
  )
})

const MenubarLabel = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Label>,
  MenubarLabelProps
>(function MenubarLabel({ className, inset, ...props }, ref) {
  return (
    <MenubarPrimitive.Label
      data-slot="menubar-label"
      ref={ref}
      className={cn(
        "shrink-0 px-[var(--bh-menu-item-content-padding)] py-[var(--bh-space-sm-6)] text-[length:var(--bh-text-body-xs-medium-font-size)] font-[var(--bh-text-body-xs-medium-font-weight)] leading-[var(--bh-text-body-xs-medium-line-height)] tracking-[var(--bh-text-body-xs-medium-letter-spacing)] text-[var(--bh-content-muted)]",
        inset && "ps-[var(--bh-space-8xl-48)]",
        className
      )}
      {...props}
    />
  )
})

const MenubarSeparator = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Separator>,
  MenubarSeparatorProps
>(function MenubarSeparator({ className, ...props }, ref) {
  return (
    <MenubarPrimitive.Separator
      data-slot="menubar-separator"
      ref={ref}
      className={cn("my-[var(--bh-menu-divider-padding-y)] h-[var(--bh-border-width-default)] shrink-0 bg-[var(--bh-border-subtle)]", className)}
      {...props}
    />
  )
})

const MenubarSubTrigger = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.SubTrigger>,
  MenubarSubTriggerProps
>(function MenubarSubTrigger({ children, className, inset, ...props }, ref) {
  return (
    <MenubarPrimitive.SubTrigger
      data-inset={inset ? "true" : undefined}
      data-slot="menubar-sub-trigger"
      ref={ref}
      className={cn(
        menuItemClassName,
        // The row stays filled while its submenu is open.
        "data-[state=open]:bg-[var(--bh-menu-item-hover-bg)]",
        inset && "ps-[var(--bh-space-8xl-48)]",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon
        aria-hidden="true"
        className="ms-auto size-[var(--bh-space-3xl-16)] shrink-0 text-[var(--bh-content-subtle)] rtl:-scale-x-100"
      />
    </MenubarPrimitive.SubTrigger>
  )
})

const MenubarSubContent = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.SubContent>,
  MenubarSubContentProps
>(function MenubarSubContent({
  alignOffset = MENUBAR_SUB_CONTENT_ALIGN_OFFSET_PX,
  className,
  collisionPadding = MENUBAR_COLLISION_PADDING_PX,
  sideOffset = MENUBAR_SUB_CONTENT_SIDE_OFFSET_PX,
  ...props
}, ref) {
  return (
    // Portalled like the menu itself, so the parent menu's clip can't cut it.
    <MenubarPortal>
      <MenubarPrimitive.SubContent
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        sideOffset={sideOffset}
        data-slot="menubar-sub-content"
        ref={ref}
        className={cn(menuContentClassName, className)}
        {...props}
      />
    </MenubarPortal>
  )
})

function MenubarShortcut({ className, ...props }: MenubarShortcutProps) {
  return (
    <span
      data-slot="menubar-shortcut"
      className={cn("ms-auto shrink-0 whitespace-nowrap text-[length:var(--bh-text-body-2xs-regular-font-size)] font-[var(--bh-text-body-2xs-regular-font-weight)] leading-[var(--bh-text-body-2xs-regular-line-height)] tracking-[var(--bh-text-body-2xs-regular-letter-spacing)] text-[var(--bh-content-subtle)]", className)}
      {...props}
    />
  )
}

export {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarPortal,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
}
export type {
  MenubarCheckboxItemProps,
  MenubarContentProps,
  MenubarItemProps,
  MenubarLabelProps,
  MenubarProps,
  MenubarRadioItemProps,
  MenubarSeparatorProps,
  MenubarShortcutProps,
  MenubarSubContentProps,
  MenubarSubTriggerProps,
  MenubarTriggerProps,
}
