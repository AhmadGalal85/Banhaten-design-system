import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

type AttributeLayout = "inline" | "end" | "stacked" | "two-column"
type AttributeDensity = "compact" | "default" | "comfortable"
type AttributeAlign = "start" | "end" | "stretch"
type AttributeValueDir = "auto" | "ltr" | "rtl"

type AttributeContextValue = {
  density: AttributeDensity
  dividers: boolean
  labelWidth: string
  layout: AttributeLayout
}

type AttributeStyle = React.CSSProperties & {
  "--bh-attribute-label-width"?: string
}

const defaultAttributeContext: AttributeContextValue = {
  density: "default",
  dividers: false,
  labelWidth: "var(--bh-attribute-label-width)",
  layout: "inline",
}

const AttributeContext = React.createContext<AttributeContextValue>(
  defaultAttributeContext
)

const attributeCardVariants = cva(
  [
    "min-w-0 overflow-hidden rounded-[var(--bh-radius-2xl-12)]",
    "border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)]",
    "text-[var(--bh-content-default)]",
  ],
  {
    variants: {
      padding: {
        compact:
          "px-[var(--bh-space-4xl-20)] pb-[var(--bh-space-xl-12)] pt-[var(--bh-space-4xl-20)]",
        // Option A (Attributes Test, 2026-11-27): 20 inline, 12 block. With the row's own 8px that puts
        // every label 20px inside the border.
        default: "px-[var(--bh-space-4xl-20)] py-[var(--bh-space-xl-12)]",
      },
    },
    defaultVariants: {
      padding: "default",
    },
  }
)

// Title, description and one action share a row, 8px above and below.
const attributeHeaderVariants = cva(
  "flex min-w-0 items-center gap-[var(--bh-space-xl-12)] py-[var(--bh-space-md-8)]",
  {
    variants: {
      size: {
        default: "",
        // Kept for compatibility; the header is the same at both sizes.
        compact: "",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

const attributeListVariants = cva("grid min-w-0", {
  variants: {
    layout: {
      inline: "grid-cols-1",
      // Figma Attribute Card Right Align: inline rows with values at the inline end.
      end: "grid-cols-1",
      stacked: "grid-cols-1",
      "two-column":
        "grid-cols-1 gap-x-[var(--bh-space-6xl-32)] sm:grid-cols-2",
    },
    bordered: {
      true:
        "overflow-hidden rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-subtle)] [&>[data-slot='attribute-item']]:px-[var(--bh-space-3xl-16)] sm:[&>[data-slot='attribute-item']]:px-[var(--bh-space-4xl-20)]",
      false: "",
    },
    // default rows sit 4px apart; compact rows touch. comfortable spaces the rows with a gap instead of
    // row padding, as in the app-shell detail cards.
    density: {
      compact: "",
      default: "gap-y-[var(--bh-space-xs-4)]",
      comfortable: "gap-y-[var(--bh-space-3xl-16)]",
    },
  },
  defaultVariants: {
    layout: "inline",
    bordered: false,
    density: "default",
  },
})

// Inline rows are 36px from sm up: 2px of row padding around 32px cells. A one-line value centres in its
// cell whatever it is (text, Badge, Link Button, a 32 Button), and string text carries 6px of its own
// padding, so when a value wraps the label stays on its first line. Below sm the row stacks.
const inlineRow = [
  "grid grid-cols-1 items-start gap-y-[var(--bh-space-xs-4)] py-[var(--bh-space-md-8)]",
  "sm:grid-cols-[var(--bh-attribute-label-width)_minmax(0,1fr)] sm:gap-x-[var(--bh-space-3xl-16)] sm:py-[var(--bh-space-xxs-2)]",
]

const attributeItemVariants = cva("min-w-0", {
  variants: {
    layout: {
      inline: inlineRow,
      // Figma Attribute Card Right Align: inline rows with values at the inline end.
      end: inlineRow,
      stacked:
        "flex flex-col items-start justify-center gap-[var(--bh-space-xs-4)] py-[var(--bh-space-md-8)]",
      "two-column":
        "flex flex-col items-start justify-center gap-[var(--bh-space-xs-4)] py-[var(--bh-space-md-8)]",
    },
    density: {
      compact: "",
      default: "",
      comfortable: "py-[var(--bh-space-none)] sm:py-[var(--bh-space-none)]",
    },
    divided: {
      true: "border-b border-[var(--bh-border-subtle)] last:border-b-0",
      false: "",
    },
    fullSpan: {
      true: "sm:col-span-2",
      false: "",
    },
  },
  compoundVariants: [
    {
      layout: ["inline", "end"],
      density: "comfortable",
      class: "items-start gap-x-[var(--bh-space-3xl-16)]",
    },
  ],
  defaultVariants: {
    layout: "inline",
    density: "default",
    divided: false,
    fullSpan: false,
  },
})

// The 32px cell and the 6px around string text, for inline and end rows from sm up.
const inlineCellClassName = "sm:min-h-[var(--bh-space-6xl-32)]"
const inlineTextClassName = "sm:py-[var(--bh-space-sm-6)]"

function usesInlineCells(context: AttributeContextValue, layout?: AttributeLayout | null) {
  const selectedLayout = layout || context.layout
  return (
    (selectedLayout === "inline" || selectedLayout === "end") &&
    context.density !== "comfortable"
  )
}

const attributeLabelVariants = cva(
  ["flex min-w-0 items-center gap-[var(--bh-space-sm-6)] break-words text-[var(--bh-content-subtle)]"],
  {
    variants: {
      // Labels and values are both body-sm regular (Figma _Attributes Content type); the label is content/subtle and the value content/default.
      size: {
        default: [
          "text-[length:var(--bh-text-body-sm-regular-font-size)]",
          "font-[var(--bh-text-body-sm-regular-font-weight)]",
          "leading-[var(--bh-text-body-sm-regular-line-height)]",
          "tracking-[var(--bh-text-body-sm-regular-letter-spacing)]",
        ],
        sm: [
          "text-[length:var(--bh-text-body-sm-regular-font-size)]",
          "font-[var(--bh-text-body-sm-regular-font-weight)]",
          "leading-[var(--bh-text-body-sm-regular-line-height)]",
          "tracking-[var(--bh-text-body-sm-regular-letter-spacing)]",
        ],
      },
      truncate: {
        true: "[&_[data-slot='attribute-label-text']]:truncate",
        false: "",
      },
    },
    defaultVariants: {
      size: "default",
      truncate: false,
    },
  }
)

const attributeValueVariants = cva(
  [
    "flex min-w-0 flex-wrap items-center gap-[var(--bh-space-xs-4)]",
    "break-words text-[length:var(--bh-text-body-sm-regular-font-size)]",
    "font-[var(--bh-text-body-sm-regular-font-weight)]",
    "leading-[var(--bh-text-body-sm-regular-line-height)]",
    "tracking-[var(--bh-text-body-sm-regular-letter-spacing)]",
    "text-[var(--bh-content-default)]",
  ],
  {
    variants: {
      // The value fills its column (so truncate has a width to cut at) and align places its content.
      align: {
        start: "w-full justify-start text-start",
        stretch: "w-full text-start",
        // Figma Attributes Item base 1.2 Content Align: Right (inline rows): the value hugs the inline end.
        end: "w-full justify-end text-end",
      },
      truncate: {
        true: "flex-nowrap [&_[data-slot='attribute-value-text']]:truncate",
        false: "",
      },
    },
    defaultVariants: {
      align: "start",
      truncate: false,
    },
  }
)

type AttributeCardProps = React.ComponentProps<"section"> &
  VariantProps<typeof attributeCardVariants>

const AttributeCard = React.forwardRef<HTMLElement, AttributeCardProps>(
  function AttributeCard({ className, padding, ...props }, ref) {
    return (
      <section
        data-slot="attribute-card"
        ref={ref}
        className={cn(attributeCardVariants({ padding, className }))}
        {...props}
      />
    )
  }
)

type AttributeHeaderProps = Omit<React.ComponentProps<"header">, "title"> &
  VariantProps<typeof attributeHeaderVariants> & {
    /** One action at the end of the header row, such as an outline Button size="sm". */
    action?: React.ReactNode
    description?: React.ReactNode
    icon?: React.ReactNode
    title: React.ReactNode
  }

const AttributeHeader = React.forwardRef<HTMLElement, AttributeHeaderProps>(
  function AttributeHeader({
    action,
    className,
    description,
    icon,
    size,
    title,
    ...props
  }, ref) {
    return (
      <header
        data-slot="attribute-header"
        ref={ref}
        className={cn(attributeHeaderVariants({ size, className }))}
        {...props}
      >
        {icon ? (
          <span
            data-slot="attribute-header-icon"
            className="grid size-[var(--bh-attribute-header-icon-size)] shrink-0 place-items-center rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-neutral-soft)] text-[var(--bh-content-subtle)] sm:size-[var(--bh-attribute-header-icon-size-lg)]"
          >
            <span
              aria-hidden="true"
              data-slot="attribute-header-icon-slot"
              className="grid size-[var(--bh-icon-slot-size-default)] place-items-center [&_svg]:size-[var(--bh-icon-size-default)] sm:size-[var(--bh-space-5xl-24)] sm:[&_svg]:size-[var(--bh-space-5xl-24)]"
            >
              {icon}
            </span>
          </span>
        ) : null}
        <span
          data-slot="attribute-header-content"
          className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]"
        >
          <span
            data-slot="attribute-header-title"
            dir="auto"
            className="break-words text-[length:var(--bh-text-heading-xs-semibold-font-size)] font-[var(--bh-text-heading-xs-semibold-font-weight)] leading-[var(--bh-text-heading-xs-semibold-line-height)] tracking-[var(--bh-text-heading-xs-semibold-letter-spacing)] text-[var(--bh-content-default)]"
          >
            {title}
          </span>
          {description ? (
            <span
              data-slot="attribute-header-description"
              dir="auto"
              className="break-words text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
            >
              {description}
            </span>
          ) : null}
        </span>
        {action ? (
          <span
            data-slot="attribute-header-action"
            className="flex shrink-0 items-center gap-[var(--bh-space-md-8)]"
          >
            {action}
          </span>
        ) : null}
      </header>
    )
  }
)

type AttributeListProps = React.ComponentProps<"dl"> &
  VariantProps<typeof attributeListVariants> & {
    density?: AttributeDensity
    dividers?: boolean
    labelWidth?: string
  }

const AttributeList = React.forwardRef<HTMLDListElement, AttributeListProps>(
  function AttributeList({
    bordered = false,
    className,
    density = "default",
    dividers = false,
    labelWidth: labelWidthProp,
    layout = "inline",
    style,
    ...props
  }, ref) {
    const labelWidth =
      labelWidthProp ??
      (density === "comfortable"
        ? "var(--bh-attribute-comfortable-label-width)"
        : defaultAttributeContext.labelWidth)
    const value = React.useMemo(
      () => ({
        density,
        dividers,
        labelWidth,
        layout: (layout || "inline") as AttributeLayout,
      }),
      [density, dividers, labelWidth, layout]
    )
    // Only override the label column when it differs from the token. Setting
    // --bh-attribute-label-width to var(--bh-attribute-label-width) on the same
    // element is a cycle, which empties the variable and collapses inline rows
    // to one column at every width.
    const overridesLabelWidth = labelWidth !== defaultAttributeContext.labelWidth
    const attributeStyle = (
      overridesLabelWidth
        ? { "--bh-attribute-label-width": labelWidth, ...style }
        : style
    ) as AttributeStyle

    return (
      <AttributeContext.Provider value={value}>
        <dl
          data-density={density}
          data-layout={layout}
          data-slot="attribute-list"
          ref={ref}
          style={attributeStyle}
          className={cn(attributeListVariants({ layout, bordered, density, className }))}
          {...props}
        />
      </AttributeContext.Provider>
    )
  }
)

type AttributeItemProps = Omit<React.ComponentProps<"div">, "children"> &
  VariantProps<typeof attributeItemVariants> & {
    children?: React.ReactNode
    /** Read out in place of the em dash when the value is empty. */
    emptyLabel?: string
    /** A 16px icon before the label, one step lighter than the label text. Decorative. */
    icon?: React.ReactNode
    label: React.ReactNode
    labelClassName?: string
    truncate?: boolean
    value?: React.ReactNode
    valueAlign?: AttributeAlign
    valueClassName?: string
    valueDir?: AttributeValueDir
  }

function isEmptyAttributeValue(content: React.ReactNode) {
  return (
    content === null ||
    content === undefined ||
    content === false ||
    (typeof content === "string" && content.trim() === "")
  )
}

const AttributeItem = React.forwardRef<HTMLDivElement, AttributeItemProps>(
  function AttributeItem({
    children,
    className,
    density,
    divided,
    emptyLabel = "Not set",
    fullSpan = false,
    icon,
    label,
    labelClassName,
    layout,
    truncate = false,
    value,
    valueAlign,
    valueClassName,
    valueDir = "auto",
    ...props
  }, ref) {
    const context = React.useContext(AttributeContext)
    const selectedLayout = layout || context.layout
    const selectedDensity = density || context.density
    const selectedDivided = divided ?? context.dividers
    const selectedAlign =
      valueAlign || (selectedLayout === "end" ? "end" : "start")
    const content = children ?? value

    return (
      <div
        data-slot="attribute-item"
        ref={ref}
        className={cn(
          attributeItemVariants({
            layout: selectedLayout,
            density: selectedDensity,
            divided: selectedDivided,
            fullSpan,
            className,
          })
        )}
        {...props}
      >
        <AttributeLabel
          className={labelClassName}
          icon={icon}
          layout={selectedLayout}
          size={selectedDensity === "comfortable" ? "sm" : undefined}
          truncate={truncate}
        >
          {label}
        </AttributeLabel>
        <AttributeValue
          align={selectedAlign}
          className={valueClassName}
          dir={valueDir}
          layout={selectedLayout}
          truncate={truncate}
        >
          {isEmptyAttributeValue(content) ? (
            // An empty value is an em dash in content/muted, read out as emptyLabel.
            <span
              data-slot="attribute-value-empty"
              className={cn(
                "min-w-0 text-[var(--bh-content-muted)]",
                usesInlineCells(context, selectedLayout) && inlineTextClassName
              )}
            >
              <span aria-hidden="true">—</span>
              <span className="sr-only">{emptyLabel}</span>
            </span>
          ) : (
            content
          )}
        </AttributeValue>
      </div>
    )
  }
)

type AttributeLabelProps = React.ComponentProps<"dt"> &
  VariantProps<typeof attributeLabelVariants> & {
    /** A 16px icon before the label, one step lighter than the label text. Decorative. */
    icon?: React.ReactNode
    /** The row's layout. AttributeItem passes it; it defaults to the list's. */
    layout?: AttributeLayout
  }

const AttributeLabel = React.forwardRef<HTMLElement, AttributeLabelProps>(
  function AttributeLabel({ children, className, icon, layout, size, truncate, ...props }, ref) {
    const context = React.useContext(AttributeContext)
    const selectedSize = size ?? (context.density === "comfortable" ? "sm" : "default")
    const inlineCells = usesInlineCells(context, layout)
    return (
      <dt
        data-slot="attribute-label"
        ref={ref}
        className={cn(
          attributeLabelVariants({ size: selectedSize, truncate }),
          inlineCells && inlineCellClassName,
          className
        )}
        {...props}
      >
        {icon ? (
          <span
            aria-hidden="true"
            data-slot="attribute-label-icon"
            className="flex shrink-0 text-[var(--bh-content-muted)] [&_svg]:size-[var(--bh-space-3xl-16)] [&_svg]:shrink-0"
          >
            {icon}
          </span>
        ) : null}
        {renderAttributeText(
          children,
          "attribute-label-text",
          "auto",
          inlineCells ? inlineTextClassName : undefined
        )}
      </dt>
    )
  }
)

type AttributeValueProps = React.ComponentProps<"dd"> &
  VariantProps<typeof attributeValueVariants> & {
    dir?: AttributeValueDir
    /** The row's layout. AttributeItem passes it; it defaults to the list's. */
    layout?: AttributeLayout
  }

const AttributeValue = React.forwardRef<HTMLElement, AttributeValueProps>(
  function AttributeValue({
    align,
    children,
    className,
    dir = "auto",
    layout,
    truncate,
    ...props
  }, ref) {
    const context = React.useContext(AttributeContext)
    const inlineCells = usesInlineCells(context, layout)
    return (
      <dd
        data-slot="attribute-value"
        ref={ref}
        className={cn(
          attributeValueVariants({ align, truncate }),
          inlineCells && inlineCellClassName,
          // The app-shell comfortable density keeps its medium value.
          context.density === "comfortable" &&
            "font-[var(--bh-text-body-sm-medium-font-weight)]",
          className
        )}
        {...props}
      >
        {renderAttributeText(
          children,
          "attribute-value-text",
          dir,
          inlineCells ? inlineTextClassName : undefined
        )}
      </dd>
    )
  }
)

function renderAttributeText(
  children: React.ReactNode,
  slot: string,
  dir: AttributeValueDir = "auto",
  className?: string
): React.ReactNode {
  return React.Children.map(children, (child) => {
    if (
      typeof child === "string" ||
      typeof child === "number" ||
      typeof child === "bigint"
    ) {
      return (
        <span data-slot={slot} dir={dir} className={cn("min-w-0", className)}>
          {child}
        </span>
      )
    }

    return child
  })
}

export {
  AttributeCard,
  AttributeHeader,
  AttributeItem,
  AttributeLabel,
  AttributeList,
  AttributeValue,
  attributeCardVariants,
  attributeHeaderVariants,
  attributeItemVariants,
  attributeLabelVariants,
  attributeListVariants,
  attributeValueVariants,
}
export type {
  AttributeAlign,
  AttributeCardProps,
  AttributeDensity,
  AttributeHeaderProps,
  AttributeItemProps,
  AttributeLabelProps,
  AttributeLayout,
  AttributeListProps,
  AttributeValueDir,
  AttributeValueProps,
}
