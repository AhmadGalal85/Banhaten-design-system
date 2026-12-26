"use client"

import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"
import { SearchIcon } from "@/components/ui/icons"
import { ShortcutKeys } from "@/components/ui/kbd"

import { useSoundChange, useTypingSound } from "@/hooks/use-interaction-sound"
import { cn } from "@/lib/utils"

type CommandProps = React.ComponentProps<typeof CommandPrimitive>
type CommandInputProps = React.ComponentProps<typeof CommandPrimitive.Input> & {
  /** Optional shortcut hint (for example "⌘K") shown as a key chip at the end of the search row. */
  shortcut?: React.ReactNode
}
type CommandListProps = React.ComponentProps<typeof CommandPrimitive.List>
type CommandEmptyProps = Omit<
  React.ComponentProps<typeof CommandPrimitive.Empty>,
  "title"
> & {
  /** Leading glyph shown in a 40px round tile above the title. Pass `true` for the default search glyph. */
  icon?: React.ReactNode
  /** Headline of the empty state (body-lg medium). */
  title?: React.ReactNode
  /** Supporting line under the title (body-sm, subtle). */
  description?: React.ReactNode
}
type CommandGroupProps = React.ComponentProps<typeof CommandPrimitive.Group>
type CommandItemProps = React.ComponentProps<typeof CommandPrimitive.Item> & {
  /** Leading icon, shown inside a 32px soft tile. */
  icon?: React.ReactNode
  /** Secondary line under the item title. When set, `children` is the title. */
  description?: React.ReactNode
  /** Trailing shortcut hint, rendered as a CommandShortcut key chip. */
  shortcut?: React.ReactNode
}
type CommandSeparatorProps = React.ComponentProps<
  typeof CommandPrimitive.Separator
>
type CommandShortcutProps = React.ComponentProps<"span">
type CommandFooterProps = React.ComponentProps<"div">
type CommandFooterHintProps = React.ComponentProps<"span"> & {
  /** Leading 16px glyph, for example an arrow or return icon. */
  icon?: React.ReactNode
}

const commandShortcutChipClassName =
  "inline-flex h-[calc(var(--bh-space-5xl-24)+var(--bh-space-xs-4))] shrink-0 gap-[var(--bh-space-xxs-2)] [font-family:var(--bh-font-family)] items-center justify-center whitespace-nowrap rounded-[var(--bh-radius-md-6)] bg-[var(--bh-interactive-soft-default)] px-[var(--bh-space-sm-6)] py-[var(--bh-space-xxs-2)] text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-subtle)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-border-default)]"

/**
 * cmdk keeps the selected row visible with `scrollIntoView({ block: "nearest" })`,
 * also once on mount. The native call scrolls every scrollable ancestor, so an
 * inline Command below the fold pulled the whole page to itself on load. Rows
 * and group headings get this instead: scroll the list only, and let the page
 * follow only while focus is inside the Command (keyboard navigation).
 */
function keepScrollInsideList(node: HTMLElement | null) {
  if (!node) return

  node.scrollIntoView = function scrollIntoListView(
    arg?: boolean | ScrollIntoViewOptions
  ) {
    const list = this.closest<HTMLElement>("[cmdk-list]")
    if (!list) {
      HTMLElement.prototype.scrollIntoView.call(this, arg)
      return
    }

    const listRect = list.getBoundingClientRect()
    const rect = this.getBoundingClientRect()
    if (rect.top < listRect.top) list.scrollTop -= listRect.top - rect.top
    else if (rect.bottom > listRect.bottom)
      list.scrollTop += rect.bottom - listRect.bottom

    const root = this.closest("[cmdk-root]")
    if (root?.contains(document.activeElement)) {
      HTMLElement.prototype.scrollIntoView.call(this, arg)
    }
  }
}

function assignRef<T>(ref: React.ForwardedRef<T>, node: T | null) {
  if (typeof ref === "function") ref(node)
  else if (ref) ref.current = node
}

const Command = React.forwardRef<HTMLDivElement, CommandProps>(function Command(
  { className, ...props },
  ref
) {
  return (
    <CommandPrimitive
      data-slot="command"
      ref={ref}
      className={cn(
        "flex w-full max-w-[var(--bh-width-2xl-672)] flex-col overflow-hidden rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-raised)] text-[var(--bh-content-default)] shadow-[var(--elevation-menu-shadow)] bh-surface-ring [--bh-surface-ring:var(--elevation-menu-ring)]",
        className
      )}
      {...props}
    />
  )
})

const CommandInput = React.forwardRef<HTMLInputElement, CommandInputProps>(
  function CommandInput(
    { className, placeholder = "Search or type a command", shortcut, ...props },
    ref
  ) {
    const edit = useTypingSound(props.onInput)
    return (
      <div
        data-slot="command-input-wrapper"
        className="flex h-[var(--bh-space-8xl-48)] shrink-0 items-center gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-3xl-16)]"
      >
        <SearchIcon
          aria-hidden="true"
          className="size-[calc(var(--bh-space-3xl-16)+var(--bh-space-xxs-2))] shrink-0 text-[var(--bh-content-muted)]"
        />
        <CommandPrimitive.Input
          data-slot="command-input"
          ref={ref}
          placeholder={placeholder}
          // relative z-raised paints the input after the shortcut and the list. A
          // focused input's blinking caret is its own GPU layer, and Chrome
          // promotes content painted after it, which drops ClearType there.
          className={cn(
            "relative z-[var(--bh-z-raised)] h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-start text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-default)] outline-none placeholder:text-[var(--bh-content-muted)] disabled:cursor-not-allowed disabled:text-[var(--bh-content-disabled)]",
            className
          )}
          {...props}
          onInput={edit}
        />
        {shortcut != null ? (
          <kbd
            data-slot="command-input-shortcut"
            className={commandShortcutChipClassName}
          >
            <ShortcutKeys>{shortcut}</ShortcutKeys>
          </kbd>
        ) : null}
      </div>
    )
  }
)

const CommandList = React.forwardRef<HTMLDivElement, CommandListProps>(
  function CommandList({ className, ...props }, ref) {
    const listRef = React.useRef<HTMLDivElement | null>(null)
    React.useLayoutEffect(() => {
      listRef.current
        ?.querySelector<HTMLElement>("[cmdk-list-sizer]")
        ?.setAttribute("role", "presentation")
    })

    const setListRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        listRef.current = node

        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      },
      [ref]
    )

    return (
      <CommandPrimitive.List
        data-slot="command-list"
        ref={setListRef}
        className={cn(
          "bh-fill-children max-h-[calc(var(--bh-space-19xl-384)+var(--bh-space-8xl-48))] overflow-y-auto overflow-x-hidden bg-inherit p-[var(--bh-space-md-8)]",
          className
        )}
        {...props}
      />
    )
  }
)

const CommandEmpty = React.forwardRef<HTMLDivElement, CommandEmptyProps>(
  function CommandEmpty(
    { children, className, description, icon, title, ...props },
    ref
  ) {
    const emptyRef = React.useRef<HTMLDivElement | null>(null)
    React.useLayoutEffect(() => {
      emptyRef.current?.setAttribute("role", "option")
      emptyRef.current?.setAttribute("aria-disabled", "true")
      emptyRef.current?.setAttribute("aria-selected", "false")
    })
    const setEmptyRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        emptyRef.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      },
      [ref]
    )

    return (
      <CommandPrimitive.Empty
        data-slot="command-empty"
        ref={setEmptyRef}
        className={cn(
          // Figma "Empty section": 80/20 padding around a centered column with a
          // 4px gap, at least 260 tall. CommandList already pads 8, so subtract it here.
          "flex min-h-[calc(var(--bh-space-16xl-256)+var(--bh-space-xs-4)-var(--bh-space-3xl-16))] flex-col items-center justify-center gap-[var(--bh-space-xs-4)] px-[calc(var(--bh-space-4xl-20)-var(--bh-space-md-8))] py-[calc(var(--bh-space-10xl-80)-var(--bh-space-md-8))] text-center text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-subtle)]",
          className
        )}
        {...props}
      >
        {icon != null && icon !== false ? (
          <span
            aria-hidden="true"
            data-slot="command-empty-icon"
            className="inline-flex size-[var(--bh-space-7xl-40)] shrink-0 items-center justify-center rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-neutral-subtle)] text-[var(--bh-content-subtle)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-border-subtle)] [&>svg]:size-[var(--bh-space-5xl-24)]"
          >
            {icon === true ? (
              <SearchIcon />
            ) : (
              icon
            )}
          </span>
        ) : null}
        {title != null && title !== false ? (
          <span
            data-slot="command-empty-title"
            className="text-[length:var(--bh-text-body-lg-medium-font-size)] font-[var(--bh-text-body-lg-medium-font-weight)] leading-[var(--bh-text-body-lg-medium-line-height)] tracking-[var(--bh-text-body-lg-medium-letter-spacing)] text-[var(--bh-content-default)]"
          >
            {title}
          </span>
        ) : null}
        {description != null && description !== false ? (
          <span data-slot="command-empty-description">{description}</span>
        ) : null}
        {children}
      </CommandPrimitive.Empty>
    )
  }
)

const CommandGroup = React.forwardRef<HTMLDivElement, CommandGroupProps>(
  function CommandGroup({ className, ...props }, ref) {
    const groupRef = React.useRef<HTMLDivElement | null>(null)
    React.useLayoutEffect(() => {
      keepScrollInsideList(
        groupRef.current?.querySelector<HTMLElement>("[cmdk-group-heading]") ??
          null
      )
    })
    const setGroupRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        groupRef.current = node
        assignRef(ref, node)
      },
      [ref]
    )

    return (
      <CommandPrimitive.Group
        data-slot="command-group"
        ref={setGroupRef}
        className={cn(
          // No side or bottom padding: CommandList's 8px is the whole gap, so rows
          // sit 8px from the panel sides and the last row 8px from the bottom
          // (Figma Group). The heading's 12px keeps its text 20px in, like Figma.
          "overflow-hidden px-0 pt-[var(--bh-space-xs-4)] pb-0 text-[var(--bh-content-default)] [&_[cmdk-group-heading]]:px-[var(--bh-space-xl-12)] [&_[cmdk-group-heading]]:py-[var(--bh-space-sm-6)] [&_[cmdk-group-heading]]:text-[length:var(--bh-text-body-xs-medium-font-size)] [&_[cmdk-group-heading]]:font-[var(--bh-text-body-xs-medium-font-weight)] [&_[cmdk-group-heading]]:leading-[var(--bh-text-body-xs-medium-line-height)] [&_[cmdk-group-heading]]:tracking-[var(--bh-text-body-xs-medium-letter-spacing)] [&_[cmdk-group-heading]]:text-[var(--bh-content-muted)]",
          className
        )}
        {...props}
      />
    )
  }
)

const CommandItem = React.forwardRef<HTMLDivElement, CommandItemProps>(
  function CommandItem(
    { className, children, description, icon, shortcut, ...props },
    ref
  ) {
    const hasDescription = description != null && description !== false
    const select = useSoundChange(props.onSelect, "select")
    const setItemRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        keepScrollInsideList(node)
        assignRef(ref, node)
      },
      [ref]
    )

    return (
      <CommandPrimitive.Item
        data-slot="command-item"
        ref={setItemRef}
        className={cn(
          // Figma CommandBar Item: 6px top/bottom, 8px sides, 8px gap, no fixed
          // height, so a two-line row is 48px and a single-line icon row 44px.
          "relative flex cursor-default select-none items-center gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-lg-8)] px-[var(--bh-space-md-8)] py-[var(--bh-space-sm-6)] text-start text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)] text-[var(--bh-content-default)] outline-none data-[disabled=true]:pointer-events-none data-[disabled=true]:text-[var(--bh-content-disabled)] data-[selected=true]:bg-[var(--bh-interactive-ghost-hover)]",
          className
        )}
        {...props}
        onSelect={select}
      >
        {icon != null ? (
          <span
            aria-hidden="true"
            data-slot="command-item-icon"
            className="inline-flex size-[var(--bh-space-6xl-32)] shrink-0 items-center justify-center rounded-[var(--bh-radius-md-6)] bg-[var(--bh-bg-neutral-soft)] text-[var(--bh-content-subtle)] [&>svg]:size-[var(--bh-icon-size-default)]"
          >
            {icon}
          </span>
        ) : null}
        {hasDescription ? (
          <span
            data-slot="command-item-content"
            className="flex min-w-0 flex-1 flex-col"
          >
            <span data-slot="command-item-title" className="min-w-0">
              {children}
            </span>
            <span
              data-slot="command-item-description"
              className="min-w-0 text-[length:var(--bh-text-body-2xs-regular-font-size)] font-[var(--bh-text-body-2xs-regular-font-weight)] leading-[var(--bh-text-body-2xs-regular-line-height)] tracking-[var(--bh-text-body-2xs-regular-letter-spacing)] text-[var(--bh-content-muted)]"
            >
              {description}
            </span>
          </span>
        ) : (
          children
        )}
        {shortcut != null ? <CommandShortcut>{shortcut}</CommandShortcut> : null}
      </CommandPrimitive.Item>
    )
  }
)

const CommandSeparator = React.forwardRef<
  HTMLDivElement,
  CommandSeparatorProps
>(function CommandSeparator({ className, ...props }, ref) {
  return (
    <div
      data-slot="command-separator"
      ref={ref}
      role="presentation"
      aria-hidden="true"
      className={cn("-mx-[var(--bh-space-md-8)] my-[var(--bh-space-md-8)] h-[var(--bh-border-width-default)] bg-[var(--bh-border-subtle)]", className)}
      {...props}
    />
  )
})

function CommandShortcut({ children, className, ...props }: CommandShortcutProps) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn("ms-auto", commandShortcutChipClassName, className)}
      {...props}
    >
      <ShortcutKeys>{children}</ShortcutKeys>
    </span>
  )
}

const CommandFooter = React.forwardRef<HTMLDivElement, CommandFooterProps>(
  function CommandFooter({ className, ...props }, ref) {
    return (
      <div
        data-slot="command-footer"
        ref={ref}
        className={cn(
          // 48 tall: 12 padding around a 24 row. The top rule is an inset shadow,
          // like Figma's INSIDE stroke, so it adds no height.
          "flex shrink-0 flex-wrap items-center gap-x-[var(--bh-space-3xl-16)] gap-y-[var(--bh-space-xs-4)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-xl-12)] text-start shadow-[inset_0_var(--bh-border-width-default)_0_var(--bh-border-subtle)]",
          className
        )}
        {...props}
      />
    )
  }
)

function CommandFooterHint({
  children,
  className,
  icon,
  ...props
}: CommandFooterHintProps) {
  return (
    <span
      data-slot="command-footer-hint"
      className={cn(
        "inline-flex min-h-[var(--bh-space-5xl-24)] items-center gap-[var(--bh-space-xs-4)] text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-subtle)]",
        className
      )}
      {...props}
    >
      {icon != null ? (
        <span
          aria-hidden="true"
          data-slot="command-footer-hint-icon"
          className="inline-flex shrink-0 items-center justify-center text-[var(--bh-content-muted)] [&>svg]:size-[var(--bh-space-3xl-16)]"
        >
          {icon}
        </span>
      ) : null}
      {children}
    </span>
  )
}

export {
  Command,
  CommandEmpty,
  CommandFooter,
  CommandFooterHint,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
}
export type {
  CommandEmptyProps,
  CommandFooterHintProps,
  CommandFooterProps,
  CommandGroupProps,
  CommandInputProps,
  CommandItemProps,
  CommandListProps,
  CommandProps,
  CommandSeparatorProps,
  CommandShortcutProps,
}
