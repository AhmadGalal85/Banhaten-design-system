"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu"
import { KeyboardArrowDownIcon } from "@/components/ui/icons"

import { cn } from "@/lib/utils"

type NavigationMenuProps = React.ComponentProps<
  typeof NavigationMenuPrimitive.Root
>
type NavigationMenuListProps = React.ComponentPropsWithoutRef<
  typeof NavigationMenuPrimitive.List
>
type NavigationMenuTriggerProps = React.ComponentPropsWithoutRef<
  typeof NavigationMenuPrimitive.Trigger
>
type NavigationMenuContentProps = React.ComponentPropsWithoutRef<
  typeof NavigationMenuPrimitive.Content
>
type NavigationMenuLinkProps = React.ComponentPropsWithoutRef<
  typeof NavigationMenuPrimitive.Link
>
type NavigationMenuViewportProps = React.ComponentPropsWithoutRef<
  typeof NavigationMenuPrimitive.Viewport
>
type NavigationMenuIndicatorProps = React.ComponentPropsWithoutRef<
  typeof NavigationMenuPrimitive.Indicator
>

/*
 * The viewport is portaled to <body>, like every other Banhaten overlay, so a
 * header, card or scroll area with overflow clipping cannot hide the dropdown.
 * The root shares its element and open state so the viewport can sit under it.
 */
type NavigationMenuRootContextValue = {
  /** True when the open menu was opened (or kept open) by a click. */
  clickOpenedRef: React.MutableRefObject<boolean>
  /** Set by a trigger click just before Radix changes the value. */
  clickPendingRef: React.MutableRefObject<boolean>
  open: boolean
  rootRef: React.RefObject<HTMLElement | null>
}

const NavigationMenuRootContext =
  React.createContext<NavigationMenuRootContextValue | null>(null)

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? React.useEffect : React.useLayoutEffect

function setRef<T>(ref: React.Ref<T> | undefined, value: T) {
  if (typeof ref === "function") ref(value)
  else if (ref) (ref as React.MutableRefObject<T>).current = value
}

const NavigationMenu = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Root>,
  NavigationMenuProps
>(function NavigationMenu(
  { className, defaultValue, onValueChange, value, ...props },
  ref
) {
  const rootRef = React.useRef<HTMLElement | null>(null)
  const clickOpenedRef = React.useRef(false)
  const clickPendingRef = React.useRef(false)
  const [uncontrolledValue, setUncontrolledValue] = React.useState(
    defaultValue ?? ""
  )
  const isControlled = value !== undefined
  const openValue = isControlled ? value : uncontrolledValue

  const handleValueChange = React.useCallback(
    (next: string) => {
      clickOpenedRef.current = clickPendingRef.current && next !== ""
      clickPendingRef.current = false
      if (!isControlled) setUncontrolledValue(next)
      onValueChange?.(next)
    },
    [isControlled, onValueChange]
  )

  const composedRef = React.useCallback(
    (node: HTMLElement | null) => {
      rootRef.current = node
      setRef(ref, node as React.ElementRef<typeof NavigationMenuPrimitive.Root>)
    },
    [ref]
  )

  const contextValue = React.useMemo(
    () => ({ clickOpenedRef, clickPendingRef, open: Boolean(openValue), rootRef }),
    [openValue]
  )

  return (
    <NavigationMenuRootContext.Provider value={contextValue}>
      <NavigationMenuPrimitive.Root
        data-slot="navigation-menu"
        ref={composedRef}
        value={openValue}
        onValueChange={handleValueChange}
        className={cn("relative flex max-w-max flex-1 items-center justify-center", className)}
        {...props}
      />
    </NavigationMenuRootContext.Provider>
  )
})

const triggerStyle =
  "inline-flex h-[var(--bh-space-7xl-40)] items-center justify-center gap-[var(--bh-space-xs-4)] rounded-[var(--bh-radius-lg-8)] border-[length:var(--bh-border-width-default)] border-transparent bg-transparent px-[var(--bh-space-xl-12)] text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)] text-[var(--bh-content-default)] outline-none transition-[background-color] hover:bg-[var(--bh-interactive-ghost-hover)] focus-visible:border-[var(--bh-border-brand-strong)] focus-visible:shadow-[var(--elevation-button-focus)]"

const NavigationMenuList = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.List>,
  NavigationMenuListProps
>(function NavigationMenuList({ className, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      ref={ref}
      className={cn(
        // A link placed straight in the list is a top-level item, so it takes
        // the trigger's shape instead of the dropdown row's.
        "flex flex-1 list-none items-center justify-center gap-[var(--bh-space-xs-4)] [&>li>[data-slot=navigation-menu-link]]:inline-flex [&>li>[data-slot=navigation-menu-link]]:h-[var(--bh-space-7xl-40)] [&>li>[data-slot=navigation-menu-link]]:items-center [&>li>[data-slot=navigation-menu-link]]:rounded-[var(--bh-radius-lg-8)] [&>li>[data-slot=navigation-menu-link]]:px-[var(--bh-space-xl-12)] [&>li>[data-slot=navigation-menu-link]]:py-0 [&>li>[data-slot=navigation-menu-link]]:font-[var(--bh-text-body-sm-medium-font-weight)]",
        className
      )}
      {...props}
    />
  )
})

const NavigationMenuItem = NavigationMenuPrimitive.Item

const NavigationMenuTrigger = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Trigger>,
  NavigationMenuTriggerProps
>(function NavigationMenuTrigger({ children, className, onClick, ...props }, ref) {
  const menu = React.useContext(NavigationMenuRootContext)

  // Radix opens a menu on hover and toggles it on click, so a click that
  // follows a hover closed the menu the pointer had just opened. A click on a
  // hover-opened menu now keeps it open; the next click closes it.
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || !menu) return
    const isOpen = event.currentTarget.getAttribute("data-state") === "open"
    if (isOpen && !menu.clickOpenedRef.current) {
      event.preventDefault()
      menu.clickOpenedRef.current = true
      return
    }
    menu.clickPendingRef.current = true
  }

  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      ref={ref}
      onClick={handleClick}
      className={cn(
        "group/navigation-menu-trigger",
        triggerStyle,
        "disabled:pointer-events-none disabled:text-[var(--bh-content-disabled)] data-[state=open]:bg-[var(--bh-interactive-soft-default)]",
        className
      )}
      {...props}
    >
      {children}
      <KeyboardArrowDownIcon
        aria-hidden="true"
        className="size-[var(--bh-space-3xl-16)] transition-transform duration-[var(--bh-duration-moderate)] ease-[var(--bh-easing-emphasized)] group-data-[state=open]/navigation-menu-trigger:rotate-180 motion-reduce:transition-none"
      />
    </NavigationMenuPrimitive.Trigger>
  )
})

const NavigationMenuContent = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Content>,
  NavigationMenuContentProps
>(function NavigationMenuContent({ className, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      ref={ref}
      className={cn(
        // Spaced like Menu: 6px around the rows, rows 4px apart. The viewport
        // draws the surface; the content repeats its background so text sits
        // on an opaque fill inside the clipped viewport. It sizes to its rows,
        // from Menu's 224px up to 384px, where longer text wraps.
        "bh-page-motion start-0 top-0 flex w-full flex-col gap-[var(--bh-menu-gap)] bg-[var(--bh-menu-bg)] p-[var(--bh-menu-padding-y)] text-start text-[var(--bh-content-default)] md:absolute md:w-max md:min-w-[var(--bh-menu-width)] md:max-w-[var(--bh-menu-item-multiline-width)]",
        className
      )}
      {...props}
    />
  )
})

const NavigationMenuLink = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Link>,
  NavigationMenuLinkProps
>(function NavigationMenuLink({ className, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      ref={ref}
      className={cn(
        // A dropdown row matches a Menu item: 36px tall, 6px radius, text 12px
        // from the panel edge. A row with a title and a description takes
        // Menu's multiline shape: at least 48px with 4px top and bottom.
        "flex min-h-[var(--bh-menu-item-default-height)] flex-col justify-center rounded-[var(--bh-menu-item-radius)] px-[var(--bh-menu-item-content-padding)] py-[var(--bh-space-md-8)] text-start text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-default)] no-underline outline-none has-[>*+*]:min-h-[var(--bh-menu-item-multiline-height)] has-[>*+*]:py-[var(--bh-menu-item-content-compact-padding-y)] hover:bg-[var(--bh-menu-item-hover-bg)] focus-visible:bg-[var(--bh-menu-item-hover-bg)] focus-visible:shadow-[inset_0_0_0_var(--bh-border-width-default)_var(--bh-border-brand-strong),var(--elevation-button-focus)] data-[active]:bg-[var(--bh-interactive-soft-default)] data-[active]:text-[var(--bh-content-brand-default)]",
        className
      )}
      {...props}
    />
  )
})

type ViewportPlacement = {
  dir: "ltr" | "rtl"
  left?: number
  maxWidth: number
  right?: number
  top: number
}

const VIEWPORT_GUTTER = 8
const VIEWPORT_SIDE_BY_SIDE_MIN = 768

function measureViewportPlacement(root: HTMLElement): ViewportPlacement {
  const rect = root.getBoundingClientRect()
  const dir = getComputedStyle(root).direction === "rtl" ? "rtl" : "ltr"
  const pageWidth = document.documentElement.clientWidth

  if (pageWidth < VIEWPORT_SIDE_BY_SIDE_MIN) {
    // Small screens: the dropdown spans the page between gutters.
    return {
      dir,
      left: VIEWPORT_GUTTER,
      maxWidth: pageWidth - VIEWPORT_GUTTER * 2,
      right: VIEWPORT_GUTTER,
      top: rect.bottom,
    }
  }

  if (dir === "rtl") {
    const right = Math.max(VIEWPORT_GUTTER, pageWidth - rect.right)
    return { dir, maxWidth: pageWidth - right - VIEWPORT_GUTTER, right, top: rect.bottom }
  }

  const left = Math.max(VIEWPORT_GUTTER, rect.left)
  return { dir, left, maxWidth: pageWidth - left - VIEWPORT_GUTTER, top: rect.bottom }
}

function useViewportPlacement(
  rootRef: React.RefObject<HTMLElement | null> | undefined,
  open: boolean
) {
  const [placement, setPlacement] = React.useState<ViewportPlacement | null>(null)

  useIsomorphicLayoutEffect(() => {
    const root = rootRef?.current
    if (!open || !root) {
      setPlacement(null)
      return
    }

    const update = () => setPlacement(measureViewportPlacement(root))
    update()

    window.addEventListener("resize", update)
    window.addEventListener("scroll", update, { capture: true, passive: true })
    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update)
    observer?.observe(root)

    return () => {
      window.removeEventListener("resize", update)
      window.removeEventListener("scroll", update, { capture: true })
      observer?.disconnect()
    }
  }, [open, rootRef])

  return placement
}

const viewportClassName =
  "relative h-[var(--radix-navigation-menu-viewport-height)] w-full max-w-full overflow-hidden rounded-[var(--bh-menu-radius)] bg-[var(--bh-menu-bg)] text-[var(--bh-content-default)] transition-[width,height] duration-[var(--bh-duration-moderate)] ease-[var(--bh-easing-emphasized)] motion-reduce:transition-none md:w-[var(--radix-navigation-menu-viewport-width)]"

const NavigationMenuViewport = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Viewport>,
  NavigationMenuViewportProps
>(function NavigationMenuViewport({ className, ...props }, ref) {
  const menu = React.useContext(NavigationMenuRootContext)
  // Keep the portal positioned until Radix unmounts the exiting viewport.
  const [mounted, setMounted] = React.useState(false)
  const viewportRef = React.useCallback((node: HTMLDivElement | null) => {
    setMounted(Boolean(node))
    setRef(ref, node as React.ElementRef<typeof NavigationMenuPrimitive.Viewport>)
  }, [ref])
  const present = Boolean(menu?.open || mounted)
  const placement = useViewportPlacement(menu?.rootRef, present)
  const [portalNode, setPortalNode] = React.useState<HTMLElement | null>(null)

  React.useEffect(() => {
    setPortalNode(document.body)
  }, [])

  // Used outside a Banhaten NavigationMenu, or before hydration: stay inline.
  if (!menu || !portalNode) {
    return (
      <div className="absolute start-0 top-full z-[var(--bh-z-popover)] flex justify-center pt-[var(--bh-space-xs-4)]">
        <NavigationMenuPrimitive.Viewport
          data-slot="navigation-menu-viewport"
          ref={ref}
          className={cn(viewportClassName, "shadow-[var(--elevation-menu-shadow)] bh-surface-ring [--bh-surface-ring:var(--elevation-menu-ring)]", className)}
          {...props}
        />
      </div>
    )
  }

  if (!present) return null

  return createPortal(
    <div
      data-slot="navigation-menu-viewport-position"
      dir={placement?.dir}
      className="fixed z-[var(--bh-z-popover)] flex pt-[var(--bh-space-xs-4)]"
      style={{
        left: placement?.left,
        maxWidth: placement?.maxWidth,
        right: placement?.right,
        top: placement?.top ?? 0,
        visibility: placement ? undefined : "hidden",
      }}
    >
      <NavigationMenuPrimitive.Viewport
        data-slot="navigation-menu-viewport"
        ref={viewportRef}
        className={cn(viewportClassName, "bh-popup-motion origin-top-left rtl:origin-top-right", className)}
        {...props}
      />
      {/* The shadow sits on its own layer above the clipped viewport, so the
          viewport's overflow clip neither cuts it nor softens the text. */}
      <span
        aria-hidden="true"
        data-state={menu.open ? "open" : "closed"}
        className="bh-popup-motion origin-top-left rtl:origin-top-right pointer-events-none absolute inset-x-0 top-[var(--bh-space-xs-4)] bottom-0 rounded-[var(--bh-menu-radius)] shadow-[var(--elevation-menu-shadow)] bh-surface-ring [--bh-surface-ring:var(--elevation-menu-ring)]"
      />
    </div>,
    portalNode
  )
})

const NavigationMenuIndicator = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Indicator>,
  NavigationMenuIndicatorProps
>(function NavigationMenuIndicator({ className, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Indicator
      data-slot="navigation-menu-indicator"
      ref={ref}
      className={cn("top-full z-[var(--bh-z-popover)] flex h-[var(--bh-space-lg-10)] items-end justify-center overflow-hidden", className)}
      {...props}
    >
      <div className="relative top-[var(--bh-space-xs-4)] size-[var(--bh-space-lg-10)] rotate-45 rounded-tl-[var(--bh-radius-sm-4)] bg-[var(--bh-bg-raised)] shadow-[inset_0_0_0_var(--bh-border-width-default)_var(--bh-border-subtle)]" />
    </NavigationMenuPrimitive.Indicator>
  )
})

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
}
export type {
  NavigationMenuContentProps,
  NavigationMenuIndicatorProps,
  NavigationMenuLinkProps,
  NavigationMenuListProps,
  NavigationMenuProps,
  NavigationMenuTriggerProps,
  NavigationMenuViewportProps,
}
