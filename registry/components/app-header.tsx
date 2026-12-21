"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { Menu as MenuIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type AppHeaderProps = React.ComponentProps<"header">
type AppHeaderSectionProps = React.ComponentProps<"div">
type AppHeaderBrandProps = React.ComponentProps<"div"> & {
  asChild?: boolean
}
type AppHeaderNavProps = React.ComponentProps<"nav">
type AppHeaderNavItemProps = React.ComponentProps<"a"> & {
  asChild?: boolean
  /** Hides the item on a narrow header when the nav has an `AppHeaderNavMore`. */
  collapse?: boolean
  count?: React.ReactNode
  /** Marks the section the reader is in. Sets `aria-current="page"`. */
  current?: boolean
  icon?: React.ReactNode
}
type AppHeaderSearchProps = React.ComponentProps<"form">
type AppHeaderActionSize = "sm" | "md"
type AppHeaderActionProps = React.ComponentProps<"button"> & {
  asChild?: boolean
  /** Count shown on the icon's top corner. Say it in `aria-label` too. */
  count?: React.ReactNode
  icon?: React.ReactNode
  size?: AppHeaderActionSize
}
type AppHeaderMenuButtonProps = Omit<AppHeaderActionProps, "count" | "size">

const textClassName =
  "text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]"

/** The bar across the top of an app: the brand and sections at the start, tools and the account at the end. */
function AppHeader({ className, ...props }: AppHeaderProps) {
  return (
    <header
      data-slot="app-header"
      className={cn(
        // The rule is an inset shadow, like a Figma inside stroke, so content centers on the full height.
        // The header is a named container: its parts respond to the header's own width, not the window's.
        "group/app-header @container/app-header flex min-h-[var(--bh-app-header-height)] w-full min-w-0 shrink-0 items-center gap-[var(--bh-app-header-gap)] bg-[var(--bh-app-header-bg)] px-[var(--bh-app-header-padding-x)] text-[var(--bh-content-default)] shadow-[inset_0_calc(var(--bh-border-width-default)*-1)_0_0_var(--bh-app-header-border)]",
        "[--bh-breadcrumbs-current-content:var(--bh-app-header-location-content)] [--bh-breadcrumbs-current-icon:var(--bh-content-muted)]",
        className
      )}
      {...props}
    />
  )
}

/** Flexible leading region for the brand and sections, or Breadcrumbs. It keeps a minimum width so search shrinks first. */
function AppHeaderStart({ className, ...props }: AppHeaderSectionProps) {
  return (
    <div
      data-slot="app-header-start"
      className={cn(
        "flex min-w-[min(var(--bh-app-header-start-min-width),100%)] flex-1 items-center gap-[var(--bh-app-header-start-gap)]",
        textClassName,
        "text-[var(--bh-app-header-location-content)]",
        className
      )}
      {...props}
    />
  )
}

/** Trailing group of search, actions and the account. */
function AppHeaderEnd({ className, ...props }: AppHeaderSectionProps) {
  return (
    <div
      data-slot="app-header-end"
      className={cn(
        "flex min-w-0 items-center gap-[var(--bh-app-header-end-gap)]",
        className
      )}
      {...props}
    />
  )
}

/** The logo, with or without the product name. Use `asChild` to make it the home link. */
function AppHeaderBrand({
  asChild = false,
  className,
  ...props
}: AppHeaderBrandProps) {
  const Comp = asChild ? Slot : "div"

  return (
    <Comp
      data-slot="app-header-brand"
      className={cn(
        "inline-flex shrink-0 items-center gap-[var(--bh-app-header-brand-gap)] rounded-[var(--bh-app-header-action-radius)] no-underline outline-none focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-[calc(var(--bh-border-width-default)*-1)] focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring)]",
        "text-[length:var(--bh-text-body-md-semibold-font-size)] font-[var(--bh-text-body-md-semibold-font-weight)] leading-[var(--bh-text-body-md-semibold-line-height)] tracking-[var(--bh-text-body-md-semibold-letter-spacing)] text-[var(--bh-content-default)]",
        className
      )}
      {...props}
    />
  )
}

/**
 * The app's sections. On a narrow header it gives way to `AppHeaderMenuButton`
 * when the header has one; without a menu button it stays.
 *
 * Sections that do not fit never slide under the tools: they wrap onto a
 * second row that is clipped, and are made inert so focus cannot land on a
 * section nobody can see. Mark sections `collapse` and add `AppHeaderNavMore`
 * to list them in a menu instead.
 */
const AppHeaderNav = React.forwardRef<
  HTMLElement,
  AppHeaderNavProps
>(function AppHeaderNav({ className, ...props }, ref) {
  const navRef = React.useRef<HTMLElement | null>(null)

  React.useEffect(() => {
    const nav = navRef.current
    if (!nav || typeof ResizeObserver === "undefined") return

    const sync = () => {
      const children = Array.from(nav.children) as HTMLElement[]
      const firstRow = children.find((child) => child.offsetParent !== null)
      for (const child of children) {
        const clipped =
          firstRow != null &&
          child.offsetParent !== null &&
          child.offsetTop > firstRow.offsetTop
        child.toggleAttribute("inert", clipped)
        if (clipped) child.setAttribute("data-clipped", "true")
        else child.removeAttribute("data-clipped")
      }
    }

    sync()
    const observer = new ResizeObserver(sync)
    observer.observe(nav)
    return () => observer.disconnect()
  }, [props.children])

  return (
    <nav
      data-slot="app-header-nav"
      ref={(node) => {
        navRef.current = node
        if (typeof ref === "function") return ref(node)
        if (ref) ref.current = node
      }}
      className={cn(
        // One row tall. The block padding and matching negative margin leave room for focus rings inside the clip.
        "my-[calc(var(--bh-space-xs-4)*-1)] flex max-h-[calc(var(--bh-text-body-sm-medium-line-height)+var(--bh-app-header-nav-item-padding-y)*2+var(--bh-space-xs-4)*2)] min-w-0 flex-wrap content-start items-center gap-x-[var(--bh-app-header-nav-gap)] gap-y-[var(--bh-space-3xl-16)] overflow-y-clip py-[var(--bh-space-xs-4)]",
        "@max-2xl/app-header:group-has-[[data-slot=app-header-menu-button]]/app-header:hidden",
        className
      )}
      {...props}
    />
  )
})

/** One section link. `current` marks where the reader is. */
const AppHeaderNavItem = React.forwardRef<
  HTMLAnchorElement,
  AppHeaderNavItemProps
>(function AppHeaderNavItem(
  {
    asChild = false,
    children,
    className,
    collapse = false,
    count,
    current = false,
    icon,
    ...props
  },
  ref
) {
  const Comp = asChild ? Slot : "a"

  return (
    <Comp
      aria-current={current ? "page" : undefined}
      data-collapse={collapse ? "true" : undefined}
      data-slot="app-header-nav-item"
      ref={ref}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center gap-[var(--bh-app-header-nav-item-gap)] whitespace-nowrap rounded-[var(--bh-app-header-nav-item-radius)] border-0 bg-transparent px-[var(--bh-app-header-nav-item-padding-x)] py-[var(--bh-app-header-nav-item-padding-y)] text-[var(--bh-app-header-nav-item-content)] no-underline outline-none transition-[background-color,box-shadow,color]",
        textClassName,
        "hover:bg-[var(--bh-app-header-nav-item-bg-hover)] focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-[calc(var(--bh-border-width-default)*-1)] focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring)]",
        "aria-[current=page]:bg-[var(--bh-app-header-nav-item-bg-current)] aria-[current=page]:text-[var(--bh-app-header-nav-item-content-current)]",
        "[&_svg]:size-[var(--bh-app-header-icon-size)] [&_svg]:shrink-0",
        // An icon next to the label sits one content step lighter than it. Nav items always carry a label,
        // so an asChild item (like the More trigger with its chevron) takes the rule too.
        (asChild || (icon != null && children != null)) &&
          "[&>svg]:text-[var(--bh-content-muted)] aria-[current=page]:[&>svg]:text-[var(--bh-content-subtle)]",
        collapse &&
          "@max-5xl/app-header:group-has-[[data-slot=app-header-nav-more]]/app-header:hidden",
        className
      )}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {icon}
          {children}
          {count != null ? (
            // The count is taller than the label; the negative margin keeps the item at the control height.
            <Badge
              badgeStyle="light"
              className="my-[calc(var(--bh-space-xxs-2)*-1)]"
              color="neutral"
              data-slot="app-header-nav-item-count"
              size="sm"
            >
              {count}
            </Badge>
          ) : null}
        </>
      )}
    </Comp>
  )
})

/**
 * Holds the menu that lists the sections marked `collapse`. It shows only
 * while those sections are hidden.
 */
function AppHeaderNavMore({ className, ...props }: AppHeaderSectionProps) {
  return (
    <div
      data-slot="app-header-nav-more"
      className={cn(
        "flex shrink-0 items-center @5xl/app-header:hidden",
        className
      )}
      {...props}
    />
  )
}

/** Search landmark that sizes a nested Input to the header search width. */
function AppHeaderSearch({
  className,
  role = "search",
  ...props
}: AppHeaderSearchProps) {
  return (
    <form
      data-slot="app-header-search"
      role={role}
      className={cn(
        "flex w-[var(--bh-app-header-search-width)] min-w-0 max-w-full shrink items-center [&>[data-slot=input-root]]:flex-1",
        className
      )}
      {...props}
    />
  )
}

/**
 * Header action: a ghost control at the header's control height. Icon-only
 * actions are square; text actions take their label's width.
 */
const AppHeaderAction = React.forwardRef<
  HTMLButtonElement,
  AppHeaderActionProps
>(function AppHeaderAction(
  {
    asChild = false,
    children,
    className,
    count,
    icon,
    size = "md",
    type = "button",
    ...props
  },
  ref
) {
  const Comp = asChild ? Slot : "button"
  const iconOnly = icon != null && children == null

  return (
    <Comp
      data-icon-only={iconOnly ? "true" : undefined}
      data-size={size}
      data-slot="app-header-action"
      ref={ref}
      type={asChild ? undefined : type}
      className={cn(
        "relative inline-flex shrink-0 cursor-pointer items-center gap-[var(--bh-space-xs-4)] whitespace-nowrap rounded-[var(--bh-app-header-action-radius)] border-0 bg-transparent p-[var(--bh-app-header-action-hit-inset)] no-underline outline-none transition-[background-color,box-shadow]",
        // At the very start or end of the bar the padding hangs outside, so the icon or label lines up with the content edge like the logo and the avatar do.
        "[[data-slot=app-header-start]>&:first-child]:ms-[calc(var(--bh-app-header-action-hit-inset)*-1)] [[data-slot=app-header-end]>&:last-child]:me-[calc(var(--bh-app-header-action-hit-inset)*-1)]",
        "hover:bg-[var(--bh-app-header-action-bg-hover)] focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-[calc(var(--bh-border-width-default)*-1)] focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring)]",
        "disabled:cursor-not-allowed disabled:bg-transparent disabled:text-[var(--bh-content-disabled)]",
        "[&_svg]:size-[var(--bh-app-header-icon-size)] [&_svg]:shrink-0 [&>img]:size-[var(--bh-app-header-icon-size)] [&>img]:shrink-0",
        textClassName,
        iconOnly
          ? "justify-center text-[var(--bh-app-header-action-content)]"
          : size === "sm"
            ? "min-w-[calc(var(--bh-app-header-action-sm-min-width)+var(--bh-app-header-action-hit-inset)*2)] justify-end text-[var(--bh-app-header-action-sm-content)]"
            : "justify-center text-[var(--bh-app-header-action-content)]",
        className
      )}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {icon}
          {children}
          {count != null ? (
            // A compact count on the icon's corner. It stays inside the control so it does not crowd the next item.
            <span
              aria-hidden="true"
              data-slot="app-header-action-count"
              className="pointer-events-none absolute start-[var(--bh-app-header-action-count-offset-x)] top-[var(--bh-app-header-action-count-offset-y)] inline-flex h-[var(--bh-app-header-action-count-size)] min-w-[var(--bh-app-header-action-count-size)] items-center justify-center rounded-[var(--bh-radius-full)] bg-[var(--bh-app-header-action-count-bg)] px-[var(--bh-app-header-action-count-padding-x)] text-[length:var(--bh-text-body-3xs-medium-font-size)] font-[var(--bh-text-body-3xs-medium-font-weight)] leading-[var(--bh-text-body-3xs-medium-line-height)] tracking-[var(--bh-text-body-3xs-medium-letter-spacing)] text-[var(--bh-app-header-action-count-content)]"
            >
              {count}
            </span>
          ) : null}
        </>
      )}
    </Comp>
  )
})

/**
 * Opens the sections as a menu or sheet on a narrow header. It shows only
 * below the width where `AppHeaderNav` hides; wire `onClick` to your menu.
 */
const AppHeaderMenuButton = React.forwardRef<
  HTMLButtonElement,
  AppHeaderMenuButtonProps
>(function AppHeaderMenuButton({ className, icon, ...props }, ref) {
  return (
    <AppHeaderAction
      ref={ref}
      {...props}
      data-slot="app-header-menu-button"
      icon={icon ?? <MenuIcon aria-hidden="true" />}
      className={cn("@2xl/app-header:hidden", className)}
    />
  )
})

export {
  AppHeader,
  AppHeaderAction,
  AppHeaderBrand,
  AppHeaderEnd,
  AppHeaderMenuButton,
  AppHeaderNav,
  AppHeaderNavItem,
  AppHeaderNavMore,
  AppHeaderSearch,
  AppHeaderStart,
}
export type {
  AppHeaderActionProps,
  AppHeaderActionSize,
  AppHeaderBrandProps,
  AppHeaderMenuButtonProps,
  AppHeaderNavItemProps,
  AppHeaderNavProps,
  AppHeaderProps,
  AppHeaderSearchProps,
  AppHeaderSectionProps,
}
