import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

type ItemSize = "sm" | "md" | "lg"

// Each size sets the "-current" properties its parts read, so a part always
// follows the nearest Item (or ItemGroup) around it.
const itemSizeVars: Record<ItemSize, string> = {
  sm: [
    "[--bh-item-padding-x-current:var(--bh-item-sm-padding-x)] [--bh-item-padding-y-current:var(--bh-item-sm-padding-y)] [--bh-item-radius-current:var(--bh-item-sm-radius)]",
    "[--bh-item-media-gap-current:var(--bh-item-sm-media-gap)] [--bh-item-content-gap-current:var(--bh-item-sm-content-gap)] [--bh-item-footer-gap-current:var(--bh-item-sm-footer-gap)]",
    "[--bh-item-icon-size-current:var(--bh-item-sm-icon-size)] [--bh-item-media-size-current:var(--bh-item-sm-media-size)] [--bh-item-media-radius-current:var(--bh-item-sm-media-radius)]",
    "[--bh-item-title-font-size-current:var(--bh-text-body-2xs-medium-font-size)] [--bh-item-title-font-weight-current:var(--bh-text-body-2xs-medium-font-weight)] [--bh-item-title-line-height-current:var(--bh-text-body-2xs-medium-line-height)] [--bh-item-title-letter-spacing-current:var(--bh-text-body-2xs-medium-letter-spacing)]",
    "[--bh-item-text-font-size-current:var(--bh-text-body-2xs-regular-font-size)] [--bh-item-text-font-weight-current:var(--bh-text-body-2xs-regular-font-weight)] [--bh-item-text-line-height-current:var(--bh-text-body-2xs-regular-line-height)] [--bh-item-text-letter-spacing-current:var(--bh-text-body-2xs-regular-letter-spacing)]",
  ].join(" "),
  md: [
    "[--bh-item-padding-x-current:var(--bh-item-md-padding-x)] [--bh-item-padding-y-current:var(--bh-item-md-padding-y)] [--bh-item-radius-current:var(--bh-item-md-radius)]",
    "[--bh-item-media-gap-current:var(--bh-item-md-media-gap)] [--bh-item-content-gap-current:var(--bh-item-md-content-gap)] [--bh-item-footer-gap-current:var(--bh-item-md-footer-gap)]",
    "[--bh-item-icon-size-current:var(--bh-item-md-icon-size)] [--bh-item-media-size-current:var(--bh-item-md-media-size)] [--bh-item-media-radius-current:var(--bh-item-md-media-radius)]",
    "[--bh-item-title-font-size-current:var(--bh-text-body-sm-medium-font-size)] [--bh-item-title-font-weight-current:var(--bh-text-body-sm-medium-font-weight)] [--bh-item-title-line-height-current:var(--bh-text-body-sm-medium-line-height)] [--bh-item-title-letter-spacing-current:var(--bh-text-body-sm-medium-letter-spacing)]",
    "[--bh-item-text-font-size-current:var(--bh-text-body-sm-regular-font-size)] [--bh-item-text-font-weight-current:var(--bh-text-body-sm-regular-font-weight)] [--bh-item-text-line-height-current:var(--bh-text-body-sm-regular-line-height)] [--bh-item-text-letter-spacing-current:var(--bh-text-body-sm-regular-letter-spacing)]",
  ].join(" "),
  lg: [
    "[--bh-item-padding-x-current:var(--bh-item-lg-padding-x)] [--bh-item-padding-y-current:var(--bh-item-lg-padding-y)] [--bh-item-radius-current:var(--bh-item-lg-radius)]",
    "[--bh-item-media-gap-current:var(--bh-item-lg-media-gap)] [--bh-item-content-gap-current:var(--bh-item-lg-content-gap)] [--bh-item-footer-gap-current:var(--bh-item-lg-footer-gap)]",
    "[--bh-item-icon-size-current:var(--bh-item-lg-icon-size)] [--bh-item-media-size-current:var(--bh-item-lg-media-size)] [--bh-item-media-radius-current:var(--bh-item-lg-media-radius)]",
    "[--bh-item-title-font-size-current:var(--bh-text-body-md-medium-font-size)] [--bh-item-title-font-weight-current:var(--bh-text-body-md-medium-font-weight)] [--bh-item-title-line-height-current:var(--bh-text-body-md-medium-line-height)] [--bh-item-title-letter-spacing-current:var(--bh-text-body-md-medium-letter-spacing)]",
    "[--bh-item-text-font-size-current:var(--bh-text-body-md-regular-font-size)] [--bh-item-text-font-weight-current:var(--bh-text-body-md-regular-font-weight)] [--bh-item-text-line-height-current:var(--bh-text-body-md-regular-line-height)] [--bh-item-text-letter-spacing-current:var(--bh-text-body-md-regular-letter-spacing)]",
  ].join(" "),
}

const itemOutline =
  "outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)]"

const itemVariants = cva(
  [
    "group/item relative flex min-w-0 items-center gap-[var(--bh-item-gap)] rounded-[var(--bh-item-radius-current)]",
    "px-[var(--bh-item-padding-x-current)] py-[var(--bh-item-padding-y-current)] text-start text-[var(--bh-content-default)]",
    "outline-none transition-[background-color,box-shadow] focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-[calc(var(--bh-border-width-default)*-1)] focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring)]",
    "data-[selected=true]:bg-[var(--bh-bg-brand-subtle)] data-[selected=true]:hover:bg-[var(--bh-bg-brand-subtle)] data-[selected=true]:outline-solid data-[selected=true]:outline-[length:var(--bh-border-width-default)] data-[selected=true]:outline-offset-[calc(var(--bh-border-width-default)*-1)] data-[selected=true]:outline-[color:var(--bh-border-brand-strong)]",
    "aria-disabled:pointer-events-none aria-disabled:text-[var(--bh-content-disabled)]",
  ],
  {
    variants: {
      /** sm 52 / md 70 / lg 80 with a title and description: padding 10/12, 14/16, 14/16; 12/16, 14/20, 15/24 text. */
      size: {
        sm: itemSizeVars.sm,
        md: itemSizeVars.md,
        lg: itemSizeVars.lg,
      },
      variant: {
        default:
          "bg-transparent data-[interactive=true]:hover:bg-[var(--bh-bg-raised-hover)]",
        muted:
          "bg-[var(--bh-bg-muted)] data-[interactive=true]:hover:bg-[var(--bh-bg-muted-hover)]",
        outline: `bg-[var(--bh-bg-raised)] ${itemOutline} outline-[color:var(--bh-border-subtle)] data-[interactive=true]:hover:bg-[var(--bh-bg-raised-hover)]`,
      },
    },
    defaultVariants: {
      size: "md",
      variant: "default",
    },
  }
)

const ItemGroupContext = React.createContext<{ size: ItemSize } | null>(null)

const interactiveRoles = new Set(["button", "link", "option", "menuitem", "menuitemcheckbox", "menuitemradio", "radio", "checkbox", "switch", "tab"])

type ItemProps = React.ComponentProps<"div"> &
  VariantProps<typeof itemVariants> & {
    asChild?: boolean
    disabled?: boolean
    /** Brand fill and line for the chosen row, e.g. a picked plan. Pair it with aria-selected, aria-checked or aria-current. */
    selected?: boolean
  }

const Item = React.forwardRef<HTMLDivElement, ItemProps>(function Item(
  {
    asChild = false,
    children,
    className,
    disabled = false,
    selected = false,
    size,
    variant,
    ...props
  },
  ref
) {
  const Comp = asChild ? Slot : "div"
  const group = React.useContext(ItemGroupContext)
  const resolvedSize = size ?? group?.size ?? "md"
  // Rows only take a hover fill when they do something.
  const interactive =
    asChild ||
    props.onClick !== undefined ||
    props.tabIndex !== undefined ||
    (props.role !== undefined && interactiveRoles.has(props.role))

  return (
    <Comp
      aria-disabled={disabled || undefined}
      data-interactive={interactive || undefined}
      data-selected={selected || undefined}
      data-size={resolvedSize}
      data-slot="item"
      data-variant={variant ?? "default"}
      ref={ref}
      className={cn(itemVariants({ className, size: resolvedSize, variant }))}
      {...props}
    >
      {children}
    </Comp>
  )
})

const itemGroupVariants = cva("min-w-0", {
  variants: {
    variant: {
      /** The Figma Item Group: one raised surface with a subtle line, rows inside it have no radius. */
      surface: `flex flex-col overflow-hidden rounded-[var(--bh-item-radius-current)] bg-[var(--bh-bg-raised)] ${itemOutline} outline-[color:var(--bh-border-subtle)] [&>[data-slot=item]]:rounded-none`,
      /** A plain list wrapper with a small gap and no surface. */
      plain: "grid gap-[var(--bh-item-group-gap)]",
    },
    dividers: {
      true: "[&>[data-slot=item]+[data-slot=item]]:before:pointer-events-none [&>[data-slot=item]+[data-slot=item]]:before:absolute [&>[data-slot=item]+[data-slot=item]]:before:inset-x-0 [&>[data-slot=item]+[data-slot=item]]:before:top-0 [&>[data-slot=item]+[data-slot=item]]:before:h-[var(--bh-border-width-default)] [&>[data-slot=item]+[data-slot=item]]:before:bg-[var(--bh-border-subtle)]",
      false: "",
    },
  },
  compoundVariants: [{ variant: "plain", dividers: true, className: "[&>[data-slot=item]+[data-slot=item]]:before:hidden" }],
  defaultVariants: {
    variant: "surface",
    dividers: true,
  },
})

type ItemGroupProps = React.ComponentProps<"div"> &
  VariantProps<typeof itemGroupVariants> & {
    /** Size for every Item inside that has no size of its own. Also sets the group radius. */
    size?: ItemSize
  }

const ItemGroup = React.forwardRef<HTMLDivElement, ItemGroupProps>(
  function ItemGroup(
    { className, dividers, role = "list", size = "md", variant, ...props },
    ref
  ) {
    const value = React.useMemo(() => ({ size }), [size])

    return (
      <ItemGroupContext.Provider value={value}>
        <div
          data-dividers={dividers === false ? "false" : "true"}
          data-size={size}
          data-slot="item-group"
          data-variant={variant ?? "surface"}
          ref={ref}
          role={role}
          className={cn(itemSizeVars[size], itemGroupVariants({ dividers, variant }), className)}
          {...props}
        />
      </ItemGroupContext.Provider>
    )
  }
)

type ItemMediaVariant = "icon" | "tile" | "logo" | "avatar" | "image" | "default"

type ItemMediaProps = React.ComponentProps<"div"> & {
  /**
   * icon: a bare 16/20/24 icon on the title line. tile: the icon on a 32/40/48 bg-muted square.
   * logo: a 32/40/48 outlined tile for a brand mark. avatar and image: a 32/40/48 picture.
   * default: no styling, for an Avatar, File Icon, Checkbox or Radio placed inside.
   */
  variant?: ItemMediaVariant
}

const ItemMedia = React.forwardRef<HTMLDivElement, ItemMediaProps>(
  function ItemMedia({ className, variant = "icon", ...props }, ref) {
    return (
      <div
        aria-hidden={props["aria-label"] ? undefined : variant === "default" ? undefined : true}
        data-slot="item-media"
        data-variant={variant}
        ref={ref}
        className={cn(
          // Top-aligned with the title; the media-to-text gap is 10/12/12, the rest of the row keeps 12.
          "flex shrink-0 items-center justify-center self-start me-[calc(var(--bh-item-media-gap-current)-var(--bh-item-gap))]",
          "[&_svg]:size-[var(--bh-item-icon-size-current)] [&_svg]:shrink-0",
          variant === "icon" &&
            "size-[var(--bh-item-icon-size-current)] text-[var(--bh-content-default)] group-aria-disabled/item:text-[var(--bh-content-disabled)]",
          (variant === "tile" || variant === "logo" || variant === "image") &&
            "size-[var(--bh-item-media-size-current)] overflow-hidden rounded-[var(--bh-item-media-radius-current)]",
          variant === "tile" &&
            "bh-smooth-icon bg-[var(--bh-bg-muted)] text-[var(--bh-content-default)] group-aria-disabled/item:text-[var(--bh-content-disabled)]",
          variant === "logo" &&
            `bg-[var(--bh-bg-raised)] ${itemOutline} outline-[color:var(--bh-border-subtle)] [&_img]:size-[var(--bh-item-icon-size-current)]`,
          variant === "avatar" &&
            "size-[var(--bh-item-media-size-current)] overflow-hidden rounded-[var(--bh-radius-full)] [&>img]:size-full [&>img]:object-cover",
          variant === "image" && "[&_img]:size-full [&_img]:object-cover",
          className
        )}
        {...props}
      />
    )
  }
)

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-content"
      className={cn("flex min-w-0 flex-1 flex-col gap-[var(--bh-item-content-gap-current)]", className)}
      {...props}
    />
  )
}

const itemTitleText =
  "text-[length:var(--bh-item-title-font-size-current)] font-[var(--bh-item-title-font-weight-current)] leading-[var(--bh-item-title-line-height-current)] tracking-[var(--bh-item-title-letter-spacing-current)]"
const itemBodyText =
  "text-[length:var(--bh-item-text-font-size-current)] font-[var(--bh-item-text-font-weight-current)] leading-[var(--bh-item-text-line-height-current)] tracking-[var(--bh-item-text-letter-spacing-current)]"

function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-title"
      dir="auto"
      className={cn("min-w-0 break-words", itemTitleText, className)}
      {...props}
    />
  )
}

function ItemDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-description"
      dir="auto"
      className={cn(
        "min-w-0 break-words text-[var(--bh-content-subtle)] group-aria-disabled/item:text-[var(--bh-content-disabled)]",
        itemBodyText,
        className
      )}
      {...props}
    />
  )
}

/** A small line above the title, such as a due date or a category. Place it first in ItemContent. */
function ItemHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-header"
      dir="auto"
      className={cn(
        "flex min-w-0 items-center gap-[var(--bh-item-actions-gap)] text-[var(--bh-content-muted)] group-aria-disabled/item:text-[var(--bh-content-disabled)]",
        itemBodyText,
        className
      )}
      {...props}
    />
  )
}

/** Content under the text, such as a Progress bar or Buttons when the row is too narrow for trailing actions. Place it last in ItemContent. */
function ItemFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-footer"
      className={cn(
        "flex min-w-0 items-center gap-[var(--bh-item-actions-gap)] pt-[var(--bh-item-footer-gap-current)] text-[var(--bh-content-muted)]",
        itemBodyText,
        className
      )}
      {...props}
    />
  )
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-actions"
      className={cn(
        "flex shrink-0 items-center gap-[var(--bh-item-actions-gap)] text-[var(--bh-content-subtle)]",
        itemBodyText,
        className
      )}
      {...props}
    />
  )
}

function ItemSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="item-separator"
      className={cn("h-[var(--bh-border-width-default)] shrink-0 bg-[var(--bh-border-subtle)]", className)}
      {...props}
    />
  )
}

export {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
  itemGroupVariants,
  itemVariants,
}
export type { ItemGroupProps, ItemMediaProps, ItemMediaVariant, ItemProps, ItemSize }
