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
        default:
          "px-[var(--bh-space-5xl-24)] pb-[var(--bh-space-3xl-16)] pt-[var(--bh-space-5xl-24)]",
      },
    },
    defaultVariants: {
      padding: "default",
    },
  }
)

const attributeHeaderVariants = cva(
  "flex min-w-0 flex-col items-start gap-[var(--bh-space-md-8)] pb-[var(--bh-space-4xl-20)]",
  {
    variants: {
      size: {
        default: "",
        compact: "gap-[var(--bh-space-sm-6)] pb-[var(--bh-space-3xl-16)]",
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
    // comfortable spaces the rows with a gap instead of row padding, as in the app-shell detail cards.
    density: {
      compact: "",
      default: "",
      comfortable: "gap-y-[var(--bh-space-3xl-16)]",
    },
  },
  defaultVariants: {
    layout: "inline",
    bordered: false,
    density: "default",
  },
})

const attributeItemVariants = cva("min-w-0", {
  variants: {
    layout: {
      inline:
        "grid grid-cols-1 items-center gap-x-[var(--bh-space-xs-4)] gap-y-[var(--bh-space-xs-4)] sm:grid-cols-[var(--bh-attribute-label-width)_minmax(0,1fr)]",
      end:
        "grid grid-cols-1 items-center gap-x-[var(--bh-space-xs-4)] gap-y-[var(--bh-space-xs-4)] sm:grid-cols-[var(--bh-attribute-label-width)_minmax(0,1fr)]",
      stacked:
        "flex flex-col items-start justify-center gap-[var(--bh-space-xs-4)]",
      "two-column":
        "flex flex-col items-start justify-center gap-[var(--bh-space-xs-4)]",
    },
    density: {
      compact: "py-[var(--bh-space-md-8)]",
      // Figma Attributes Item base 1.2: 12px rows on mobile, 16px from sm up. Below sm inline rows stack with
      // the 4px label-to-value gap of the Vertical item, so a mobile row is 68px like Figma.
      default: "py-[var(--bh-space-xl-12)] sm:py-[var(--bh-space-3xl-16)]",
      comfortable: "py-[var(--bh-space-none)]",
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

const attributeLabelVariants = cva(
  ["min-w-0 break-words text-[var(--bh-content-subtle)]"],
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
        true: "truncate",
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
      align: {
        start: "justify-self-start text-start",
        stretch: "w-full justify-self-stretch text-start",
        // Figma Attributes Item base 1.2 Content Align: Right (inline rows): the value hugs the inline end.
        end: "justify-end justify-self-end text-end",
      },
      truncate: {
        true: "[&_[data-slot='attribute-value-text']]:truncate",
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
    description?: React.ReactNode
    icon?: React.ReactNode
    title: React.ReactNode
  }

const AttributeHeader = React.forwardRef<HTMLElement, AttributeHeaderProps>(
  function AttributeHeader({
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
            className="grid size-[var(--bh-attribute-header-icon-size)] place-items-center rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-neutral-soft)] text-[var(--bh-content-subtle)] sm:size-[var(--bh-attribute-header-icon-size-lg)]"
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
          className="flex min-w-0 flex-col gap-[var(--bh-space-xs-4)]"
        >
          <span
            data-slot="attribute-header-title"
            dir="auto"
            className="break-words text-[length:var(--bh-text-heading-sm-medium-font-size)] font-[var(--bh-text-heading-sm-medium-font-weight)] leading-[var(--bh-text-heading-sm-medium-line-height)] tracking-[var(--bh-text-heading-sm-medium-letter-spacing)] text-[var(--bh-content-default)]"
          >
            {title}
          </span>
          {description ? (
            <span
              data-slot="attribute-header-description"
              dir="auto"
              className="break-words text-[length:var(--bh-text-body-md-regular-font-size)] font-[var(--bh-text-body-md-regular-font-weight)] leading-[var(--bh-text-body-md-regular-line-height)] tracking-[var(--bh-text-body-md-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
            >
              {description}
            </span>
          ) : null}
        </span>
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
    label: React.ReactNode
    labelClassName?: string
    truncate?: boolean
    value?: React.ReactNode
    valueAlign?: AttributeAlign
    valueClassName?: string
    valueDir?: AttributeValueDir
  }

const AttributeItem = React.forwardRef<HTMLDivElement, AttributeItemProps>(
  function AttributeItem({
    children,
    className,
    density,
    divided,
    fullSpan = false,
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
          size={selectedDensity === "comfortable" ? "sm" : undefined}
          truncate={truncate}
        >
          {label}
        </AttributeLabel>
        <AttributeValue
          align={selectedAlign}
          className={valueClassName}
          dir={valueDir}
          truncate={truncate}
        >
          {children ?? value}
        </AttributeValue>
      </div>
    )
  }
)

type AttributeLabelProps = React.ComponentProps<"dt"> &
  VariantProps<typeof attributeLabelVariants>

const AttributeLabel = React.forwardRef<HTMLElement, AttributeLabelProps>(
  function AttributeLabel({ children, className, size, truncate, ...props }, ref) {
    const context = React.useContext(AttributeContext)
    const selectedSize = size ?? (context.density === "comfortable" ? "sm" : "default")
    return (
      <dt
        data-slot="attribute-label"
        ref={ref}
        className={cn(attributeLabelVariants({ size: selectedSize, truncate, className }))}
        {...props}
      >
        {renderAttributeText(children, "attribute-label-text")}
      </dt>
    )
  }
)

type AttributeValueProps = React.ComponentProps<"dd"> &
  VariantProps<typeof attributeValueVariants> & {
    dir?: AttributeValueDir
  }

const AttributeValue = React.forwardRef<HTMLElement, AttributeValueProps>(
  function AttributeValue({
    align,
    children,
    className,
    dir = "auto",
    truncate,
    ...props
  }, ref) {
    const context = React.useContext(AttributeContext)
    return (
      <dd
        data-slot="attribute-value"
        ref={ref}
        className={cn(
          attributeValueVariants({ align, truncate }),
          // The app-shell comfortable density keeps its medium value.
          context.density === "comfortable" &&
            "font-[var(--bh-text-body-sm-medium-font-weight)]",
          className
        )}
        {...props}
      >
        {renderAttributeText(children, "attribute-value-text", dir)}
      </dd>
    )
  }
)

function renderAttributeText(
  children: React.ReactNode,
  slot: string,
  dir: AttributeValueDir = "auto"
): React.ReactNode {
  return React.Children.map(children, (child) => {
    if (
      typeof child === "string" ||
      typeof child === "number" ||
      typeof child === "bigint"
    ) {
      return (
        <span data-slot={slot} dir={dir} className="min-w-0">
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
