import * as React from "react"
import { MoreHoriz as MoreHorizIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Button, type ButtonProps } from "./button"

type CardOrientation = "vertical" | "horizontal"
type CardType = "leading-image" | "trailing-image" | "full-image"
type CardBreakpoint = "desktop" | "mobile"
type CardSize = "default" | "comfortable"

const cardVariants = cva(
  [
    "group/card relative flex min-w-0 max-w-full overflow-hidden",
    "rounded-[var(--bh-card-radius)] bg-[var(--bh-card-bg)] text-start",
    // The 1px line is an inset outline, not an inset box-shadow: browsers snap outlines to whole device pixels,
    // so the line is one even pixel all round at 125–175% screen scaling.
    "text-[var(--bh-content-default)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-card-border)]",
    "[--bh-card-bg:var(--bh-bg-raised)]",
    "[--bh-card-border:var(--bh-border-subtle)]",
  ],
  {
    variants: {
      // comfortable is the app-shell panel: a smaller radius than the library cards.
      size: {
        default: "[--bh-card-radius:var(--bh-radius-3xl-16)]",
        comfortable: "[--bh-card-radius:var(--bh-card-comfortable-radius)]",
      },
      orientation: {
        vertical: "flex-col",
        horizontal: "items-stretch",
      },
      type: {
        "leading-image": "",
        "trailing-image": "",
        "full-image": "",
      },
      breakpoint: {
        desktop: [
          "[--bh-card-content-padding:var(--bh-card-desktop-content-padding)]",
          "[--bh-card-horizontal-padding:var(--bh-card-desktop-horizontal-padding)]",
          "[--bh-card-media-height:var(--bh-card-desktop-media-height)]",
          "[--bh-card-full-height:var(--bh-card-desktop-full-height)]",
        ],
        mobile: [
          "[--bh-card-content-padding:var(--bh-card-mobile-content-padding)]",
          "[--bh-card-horizontal-padding:var(--bh-card-mobile-horizontal-padding)]",
          "[--bh-card-media-height:var(--bh-card-mobile-media-height)]",
          "[--bh-card-full-height:var(--bh-card-mobile-full-height)]",
        ],
      },
    },
    compoundVariants: [
      {
        orientation: "vertical",
        class: "w-[min(100%,var(--bh-card-vertical-width))]",
      },
      {
        orientation: "vertical",
        type: "full-image",
        class: "h-[var(--bh-card-full-height)]",
      },
      {
        orientation: "horizontal",
        breakpoint: "desktop",
        class:
          "min-h-[var(--bh-card-horizontal-min-height)] w-[min(100%,var(--bh-card-horizontal-width))] flex-wrap",
      },
      {
        orientation: "horizontal",
        breakpoint: "mobile",
        class: "w-[min(100%,var(--bh-card-vertical-width))] flex-col",
      },
    ],
    defaultVariants: {
      size: "default",
      orientation: "vertical",
      type: "leading-image",
      breakpoint: "desktop",
    },
  }
)

type CardProps = Omit<React.ComponentProps<"article">, "title"> &
  VariantProps<typeof cardVariants> & {
    actions?: React.ReactNode
    description?: React.ReactNode
    footer?: React.ReactNode
    imageAlt?: string
    imageSrc?: string
    moreButtonLabel?: string
    onMoreClick?: React.MouseEventHandler<HTMLButtonElement>
    primaryActionLabel?: React.ReactNode
    primaryActionProps?: ButtonProps
    secondaryActionLabel?: React.ReactNode
    secondaryActionProps?: ButtonProps
    showDescription?: boolean
    showFooter?: boolean
    showImage?: boolean
    showMoreButton?: boolean
    showSubtitle?: boolean
    subtitle?: React.ReactNode
    title?: React.ReactNode
  }

type CardMediaProps = React.ComponentProps<"div"> & {
  imageAlt?: string
  imageSrc?: string
}

type CardActionsProps = React.ComponentProps<"div"> & {
  primaryLabel?: React.ReactNode
  primaryProps?: ButtonProps
  secondaryLabel?: React.ReactNode
  secondaryProps?: ButtonProps
}

type CardFooterProps = React.ComponentProps<"div">
type CardSurfaceProps = React.ComponentPropsWithoutRef<"article"> & {
  size?: CardSize
}

const CardSurface = React.forwardRef<HTMLElement, CardSurfaceProps>(
  function CardSurface({ className, size = "default", ...props }, ref) {
    return (
      <article
        data-slot="card-surface"
        data-size={size}
        ref={ref}
        className={cn(cardVariants({ size }), className)}
        {...props}
      />
    )
  }
)

const Card = React.forwardRef<HTMLElement, CardProps>(function Card({
  actions,
  breakpoint = "desktop",
  className,
  description,
  footer,
  imageAlt = "",
  imageSrc,
  moreButtonLabel = "Open card menu",
  onMoreClick,
  orientation = "vertical",
  primaryActionLabel,
  primaryActionProps,
  secondaryActionLabel,
  secondaryActionProps,
  showDescription,
  showFooter,
  showImage,
  showMoreButton,
  showSubtitle,
  size = "default",
  subtitle,
  title,
  type = "leading-image",
  ...props
}, ref) {
  const cardOrientation = orientation ?? "vertical"
  const cardBreakpoint = breakpoint ?? "desktop"
  const cardType =
    cardOrientation === "horizontal" && type === "full-image"
      ? "leading-image"
      : type ?? "leading-image"
  const fullImage = cardOrientation === "vertical" && cardType === "full-image"
  const shouldShowDescription = showDescription ?? description !== undefined
  const shouldShowFooter =
    showFooter ??
    Boolean(footer || actions || primaryActionLabel || secondaryActionLabel)
  const shouldShowImage = showImage ?? Boolean(imageSrc)
  const shouldShowMoreButton = showMoreButton ?? Boolean(onMoreClick)
  const shouldShowSubtitle = showSubtitle ?? subtitle !== undefined

  const media = shouldShowImage ? (
    <CardMedia
      imageAlt={imageAlt}
      imageSrc={imageSrc}
      className={getCardMediaClassName(cardOrientation, cardBreakpoint)}
    />
  ) : null

  const body = (
    <CardBody
      actions={actions}
      breakpoint={cardBreakpoint}
      description={description}
      footer={footer}
      moreButtonLabel={moreButtonLabel}
      onMoreClick={onMoreClick}
      orientation={cardOrientation}
      primaryActionLabel={primaryActionLabel}
      primaryActionProps={primaryActionProps}
      secondaryActionLabel={secondaryActionLabel}
      secondaryActionProps={secondaryActionProps}
      showDescription={shouldShowDescription}
      showFooter={shouldShowFooter && !fullImage}
      showMoreButton={shouldShowMoreButton}
      showSubtitle={shouldShowSubtitle}
      subtitle={subtitle}
      title={title}
    />
  )

  return (
    <article
      data-slot="card"
      data-breakpoint={cardBreakpoint}
      data-orientation={cardOrientation}
      data-size={size ?? "default"}
      data-type={cardType}
      ref={ref}
      className={cn(
        cardVariants({
          size,
          orientation: cardOrientation,
          type: cardType,
          breakpoint: cardBreakpoint,
        }),
        className
      )}
      {...props}
    >
      {fullImage ? (
        <>
          <CardMedia
            imageAlt={imageAlt}
            imageSrc={imageSrc}
            className="absolute inset-0 size-full"
          />
          <CardFullImageContent
            breakpoint={cardBreakpoint}
            moreButtonLabel={moreButtonLabel}
            onMoreClick={onMoreClick}
            showMoreButton={shouldShowMoreButton}
            showSubtitle={shouldShowSubtitle}
            subtitle={subtitle}
            title={title}
          />
        </>
      ) : cardOrientation === "horizontal" &&
        cardBreakpoint === "desktop" &&
        cardType === "trailing-image" ? (
        <>
          {body}
          {media}
        </>
      ) : (
        <>
          {media}
          {body}
        </>
      )}
    </article>
  )
})

const CardMedia = React.forwardRef<HTMLDivElement, CardMediaProps>(
  function CardMedia({ children, className, imageAlt = "", imageSrc, ...props }, ref) {
    return (
      <div
        data-slot="card-media"
        ref={ref}
        className={cn(
          "relative min-h-0 shrink-0 overflow-hidden bg-[var(--bh-bg-neutral-subtle)]",
          className
        )}
        {...props}
      >
        {children ??
          (imageSrc ? (
            <img
              alt={imageAlt}
              className="absolute inset-0 size-full object-cover"
              src={imageSrc}
            />
          ) : (
            <CardImagePlaceholder />
          ))}
      </div>
    )
  }
)

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  function CardFooter({ children, className, ...props }, ref) {
    return (
      <div
        data-slot="card-footer"
        ref={ref}
        className={cn("flex min-w-0 shrink-0 flex-col items-stretch", className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

const CardActions = React.forwardRef<HTMLDivElement, CardActionsProps>(
  function CardActions({
    children,
    className,
    primaryLabel,
    primaryProps,
    secondaryLabel,
    secondaryProps,
    ...props
  }, ref) {
    return (
      <div
        data-slot="card-actions"
        ref={ref}
        className={cn(
          // Actions span the content width; only the wide horizontal desktop card keeps a compact row (Figma Card Horizontal footer).
          "grid w-full gap-[var(--bh-space-xl-12)]",
          "[[data-slot=card][data-orientation=horizontal][data-breakpoint=desktop]_&]:max-w-[var(--bh-card-actions-max-width)]",
          primaryLabel && secondaryLabel ? "grid-cols-2" : "grid-cols-1",
          className
        )}
        {...props}
      >
        {children ?? (
          <>
            {primaryLabel ? (
              <Button {...primaryProps} className={cn("min-w-0", primaryProps?.className)}>
                {primaryLabel}
              </Button>
            ) : null}
            {secondaryLabel ? (
              <Button
                variant="soft"
                {...secondaryProps}
                className={cn("min-w-0", secondaryProps?.className)}
              >
                {secondaryLabel}
              </Button>
            ) : null}
          </>
        )}
      </div>
    )
  }
)

function CardBody({
  actions,
  breakpoint,
  description,
  footer,
  moreButtonLabel,
  onMoreClick,
  orientation,
  primaryActionLabel,
  primaryActionProps,
  secondaryActionLabel,
  secondaryActionProps,
  showDescription,
  showFooter,
  showMoreButton,
  showSubtitle,
  subtitle,
  title,
}: {
  actions?: React.ReactNode
  breakpoint: CardBreakpoint
  description?: React.ReactNode
  footer?: React.ReactNode
  moreButtonLabel: string
  onMoreClick?: React.MouseEventHandler<HTMLButtonElement>
  orientation: CardOrientation
  primaryActionLabel?: React.ReactNode
  primaryActionProps?: ButtonProps
  secondaryActionLabel?: React.ReactNode
  secondaryActionProps?: ButtonProps
  showDescription: boolean
  showFooter: boolean
  showMoreButton: boolean
  showSubtitle: boolean
  subtitle?: React.ReactNode
  title?: React.ReactNode
}) {
  const horizontal = orientation === "horizontal"

  return (
    <div
      data-slot="card-content"
      className={cn(
        "flex min-w-0 flex-col",
        horizontal
          ? "min-w-[min(100%,var(--bh-card-vertical-width))] flex-[1_1_var(--bh-card-vertical-width)] gap-[var(--bh-space-5xl-24)] p-[var(--bh-card-horizontal-padding)]"
          : "w-full gap-[var(--bh-space-5xl-24)] p-[var(--bh-card-content-padding)]"
      )}
    >
      <div
        data-slot="card-copy"
        className={cn(
          "flex min-w-0 flex-col",
          horizontal
            ? "gap-[var(--bh-space-xl-12)]"
            : "gap-[var(--bh-space-md-8)]"
        )}
      >
        <CardHeader
          moreButtonLabel={moreButtonLabel}
          onMoreClick={onMoreClick}
          onImage={false}
          showMoreButton={showMoreButton}
          showSubtitle={showSubtitle}
          subtitle={subtitle}
          title={title}
          subtitleClassName={getSubtitleClassName(breakpoint)}
        />
        {showDescription && description !== undefined ? (
          <p
            data-slot="card-description"
            dir="auto"
            className={cn(
              "min-w-0 break-words text-[var(--bh-content-subtle)]",
              getDescriptionClassName(orientation, breakpoint)
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      {showFooter ? (
        <CardFooter className={horizontal ? "mt-auto" : undefined}>
          {footer ??
            actions ?? (
              <CardActions
                primaryLabel={primaryActionLabel}
                primaryProps={primaryActionProps}
                secondaryLabel={secondaryActionLabel}
                secondaryProps={secondaryActionProps}
              />
            )}
        </CardFooter>
      ) : null}
    </div>
  )
}

function CardFullImageContent({
  breakpoint,
  moreButtonLabel,
  onMoreClick,
  showMoreButton,
  showSubtitle,
  subtitle,
  title,
}: {
  breakpoint: CardBreakpoint
  moreButtonLabel: string
  onMoreClick?: React.MouseEventHandler<HTMLButtonElement>
  showMoreButton: boolean
  showSubtitle: boolean
  subtitle?: React.ReactNode
  title?: React.ReactNode
}) {
  return (
    <div
      data-slot="card-overlay"
      className={[
        "absolute inset-x-0 bottom-0 flex min-w-0 flex-col",
        "bg-gradient-to-b from-transparent to-[var(--bh-card-media-overlay)]",
        "px-[var(--bh-card-content-padding)] pb-[var(--bh-card-content-padding)]",
        "pt-[var(--bh-space-6xl-32)] text-[var(--bh-content-on-color)]",
      ].join(" ")}
    >
      <CardHeader
        moreButtonLabel={moreButtonLabel}
        onMoreClick={onMoreClick}
        onImage
        showMoreButton={showMoreButton}
        showSubtitle={showSubtitle}
        subtitle={subtitle}
        subtitleClassName={getSubtitleClassName(breakpoint)}
        title={title}
      />
    </div>
  )
}

function CardHeader({
  moreButtonLabel,
  onImage,
  onMoreClick,
  showMoreButton,
  showSubtitle,
  subtitle,
  subtitleClassName,
  title,
}: {
  moreButtonLabel: string
  onImage: boolean
  onMoreClick?: React.MouseEventHandler<HTMLButtonElement>
  showMoreButton: boolean
  showSubtitle: boolean
  subtitle: React.ReactNode
  subtitleClassName: string
  title: React.ReactNode
}) {
  return (
    <div
      data-slot="card-header"
      className="flex min-w-0 items-start gap-[var(--bh-space-3xl-16)]"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
        {title !== undefined ? (
          <h3
            data-slot="card-title"
            dir="auto"
            className={cn(
              "min-w-0 break-words text-[length:var(--bh-text-heading-sm-semibold-font-size)]",
              "font-[var(--bh-text-heading-sm-semibold-font-weight)]",
              "leading-[var(--bh-text-heading-sm-semibold-line-height)]",
              "tracking-[var(--bh-text-heading-sm-semibold-letter-spacing)]",
              onImage ? "text-[var(--bh-content-on-color)]" : "text-[var(--bh-content-default)]"
            )}
          >
            {title}
          </h3>
        ) : null}
        {showSubtitle && subtitle !== undefined ? (
          <p
            data-slot="card-subtitle"
            dir="auto"
            className={cn(
              "min-w-0 break-words",
              onImage
                ? "text-[var(--bh-content-on-color)]"
                : "text-[var(--bh-content-subtle)]",
              subtitleClassName
            )}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
      {showMoreButton ? (
        <CardMoreButton
          aria-label={moreButtonLabel}
          onClick={onMoreClick}
          onImage={onImage}
        />
      ) : null}
    </div>
  )
}

function CardMoreButton({
  onImage,
  ...props
}: React.ComponentProps<"button"> & { onImage: boolean }) {
  return (
    <button
      data-slot="card-more"
      type="button"
      className={cn(
        "inline-flex size-[var(--bh-card-more-size)] shrink-0 items-center justify-center",
        "rounded-[var(--bh-control-default)] outline-none",
        "transition-[background-color,color,box-shadow]",
        "focus-visible:shadow-[var(--elevation-button-focus)]",
        onImage
          ? "text-[var(--bh-content-on-color)] hover:bg-[var(--bh-interactive-ghost-hover)]"
          : "text-[var(--bh-content-subtle)] hover:bg-[var(--bh-interactive-ghost-hover)] hover:text-[var(--bh-content-default)]"
      )}
      {...props}
    >
      <MoreHorizIcon className="size-[var(--bh-card-more-icon-size)]" aria-hidden="true" />
    </button>
  )
}

function CardImagePlaceholder() {
  return (
    <div
      aria-hidden="true"
      data-slot="card-image-placeholder"
      className={[
        "absolute inset-0",
        "bg-[linear-gradient(135deg,var(--bh-bg-accent-sky-subtle),var(--bh-bg-accent-green-subtle))]",
      ].join(" ")}
    />
  )
}

function getCardMediaClassName(
  orientation: CardOrientation,
  breakpoint: CardBreakpoint
) {
  if (orientation === "horizontal" && breakpoint === "desktop") {
    return "min-h-[var(--bh-card-media-height)] w-[min(100%,var(--bh-card-horizontal-media-width))] shrink flex-[1_1_var(--bh-card-horizontal-media-width)]"
  }

  return "h-[var(--bh-card-media-height)] w-full"
}

function getSubtitleClassName(breakpoint: CardBreakpoint) {
  if (breakpoint === "mobile") {
    return [
      "text-[length:var(--bh-text-body-md-regular-font-size)]",
      "font-[var(--bh-text-body-md-regular-font-weight)]",
      "leading-[var(--bh-text-body-md-regular-line-height)]",
      "tracking-[var(--bh-text-body-md-regular-letter-spacing)]",
    ].join(" ")
  }

  return [
    "text-[length:var(--bh-text-body-lg-regular-font-size)]",
    "font-[var(--bh-text-body-lg-regular-font-weight)]",
    "leading-[var(--bh-text-body-lg-regular-line-height)]",
    "tracking-[var(--bh-text-body-lg-regular-letter-spacing)]",
  ].join(" ")
}

function getDescriptionClassName(
  orientation: CardOrientation,
  breakpoint: CardBreakpoint
) {
  if (orientation === "horizontal" && breakpoint === "desktop") {
    return getSubtitleClassName("desktop")
  }

  return [
    "text-[length:var(--bh-text-body-md-regular-font-size)]",
    "font-[var(--bh-text-body-md-regular-font-weight)]",
    "leading-[var(--bh-text-body-md-regular-line-height)]",
    "tracking-[var(--bh-text-body-md-regular-letter-spacing)]",
  ].join(" ")
}

export {
  Card,
  CardActions,
  CardFooter,
  CardMedia,
  CardSurface,
  cardVariants,
  type CardActionsProps,
  type CardBreakpoint,
  type CardFooterProps,
  type CardMediaProps,
  type CardOrientation,
  type CardProps,
  type CardSize,
  type CardSurfaceProps,
  type CardType,
}
