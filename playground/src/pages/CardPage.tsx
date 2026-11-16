import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Card, CardActions, CardSurface } from "@/components/ui/card"
import { type Direction } from "./shared/inspector"
import {
  cardBreakpoints,
  cardOrientations,
  type CardBreakpoint,
  type CardOrientation,
  type CardType,
} from "./shared/specs"

// Installation, usage, composition, API reference, RTL, and live variants come
// from the shared RegistryComponentDocs sections that ComponentDocPage renders.

const cardImage = new URL("../assets/images/art-01.jpg", import.meta.url).href

const rtlCardCopy = {
  action: "سجّل الآن",
  description:
    "انطلق في رحلة عبر الزمن لاستكشاف تل أتريب في بنها، بقايا مدينة أتريب القديمة.",
  secondaryAction: "مشاركة",
  subtitle:
    "السبت · ساعتان",
  title:
    "جولة مشي في تل أتريب",
}

const ltrCardCopy = {
  action: "Sign up",
  description:
    "Journey through time as we explore Tell Atrib in Banha, the ruins of ancient Athribis.",
  secondaryAction: "Share",
  subtitle: "Saturday · 2 hours",
  title: "Tell Atrib walking tour",
}

/** Width overrides so wide horizontal cards stay readable inside a docs card. */
const horizontalScale =
  "[--bh-card-horizontal-width:760px] [--bh-card-horizontal-media-width:320px]"

const sharedPropsSnippet = `const cardProps = {
  description:
    "Journey through time as we explore Tell Atrib in Banha, the ruins of ancient Athribis.",
  imageSrc: "/assets/images/art-01.jpg",
  primaryActionLabel: "Sign up",
  secondaryActionLabel: "Share",
  showMoreButton: true,
  subtitle: "Saturday · 2 hours",
  title: "Tell Atrib walking tour",
}`

const baseCode = `import { Card } from "@/components/ui/card"

export function CardBase() {
  return (
    <Card
      description="Journey through time as we explore Tell Atrib in Banha, the ruins of ancient Athribis."
      imageAlt=""
      imageSrc="/assets/images/art-01.jpg"
      primaryActionLabel="Sign up"
      secondaryActionLabel="Share"
      showMoreButton
      subtitle="Saturday · 2 hours"
      title="Tell Atrib walking tour"
    />
  )
}`

const verticalCode = `${sharedPropsSnippet}

<div className="flex flex-wrap items-start justify-center gap-4">
  <Card {...cardProps} />
  <Card {...cardProps} type="full-image" />
  <Card {...cardProps} breakpoint="mobile" />
</div>`

const horizontalCode = `${sharedPropsSnippet}

<div className="grid min-w-0 gap-4">
  <Card
    {...cardProps}
    className="[--bh-card-horizontal-width:760px] [--bh-card-horizontal-media-width:320px]"
    orientation="horizontal"
  />
  <Card
    {...cardProps}
    className="[--bh-card-horizontal-width:760px] [--bh-card-horizontal-media-width:320px]"
    orientation="horizontal"
    type="trailing-image"
  />
</div>`

const breakpointsCode = `${sharedPropsSnippet}

<div className="flex flex-wrap items-start justify-center gap-4">
  <Card {...cardProps} breakpoint="desktop" />
  <Card {...cardProps} breakpoint="mobile" />
</div>`

const contentSlotsCode = `<div className="flex flex-wrap items-start justify-center gap-4">
  {/* Copy only: no media, no footer. */}
  <Card
    description="Journey through time as we explore Tell Atrib in Banha, the ruins of ancient Athribis."
    subtitle="Saturday · 2 hours"
    title="Tell Atrib walking tour"
  />
  {/* Media with no image source falls back to the tokenized placeholder. */}
  <Card
    showImage
    subtitle="Saturday · 2 hours"
    title="Tell Atrib walking tour"
  />
  {/* Header affordance without a footer. */}
  <Card
    imageAlt=""
    imageSrc="/assets/images/art-01.jpg"
    onMoreClick={() => {}}
    showFooter={false}
    title="Tell Atrib walking tour"
  />
</div>`

const compositionCode = `<Card
  footer={
    <CardActions
      primaryLabel="Review"
      primaryProps={{ type: "button" }}
      secondaryLabel="Dismiss"
      secondaryProps={{ type: "button" }}
    />
  }
  imageAlt=""
  imageSrc="/assets/images/art-01.jpg"
  subtitle="Saturday · 2 hours"
  title="Tour route plan"
/>`

const rtlPropsSnippet = `const rtlCardProps = {
  description: "انطلق في رحلة عبر الزمن لاستكشاف تل أتريب في بنها، بقايا مدينة أتريب القديمة.",
  dir: "rtl",
  imageAlt: "",
  imageSrc: "/assets/images/art-01.jpg",
  primaryActionLabel: "سجّل الآن",
  secondaryActionLabel: "مشاركة",
  showMoreButton: true,
  subtitle: "السبت · ساعتان",
  title: "جولة مشي في تل أتريب",
}`

const matrixCode = `${sharedPropsSnippet}

${rtlPropsSnippet}

const horizontalScale =
  "[--bh-card-horizontal-width:760px] [--bh-card-horizontal-media-width:320px]"

<div className="grid gap-5">
  <Card {...cardProps} />
  <Card {...cardProps} type="full-image" />
  <Card {...cardProps} breakpoint="mobile" />
  <Card {...cardProps} className={horizontalScale} orientation="horizontal" />
  <Card
    {...cardProps}
    className={horizontalScale}
    orientation="horizontal"
    type="trailing-image"
  />
  <Card
    {...rtlCardProps}
    breakpoint="mobile"
    className={horizontalScale}
    orientation="horizontal"
  />
</div>`

const rtlCode = `${rtlPropsSnippet}

<div dir="rtl" className="flex flex-wrap items-start justify-center gap-4">
  <Card {...rtlCardProps} />
  <Card {...rtlCardProps} breakpoint="mobile" orientation="horizontal" />
</div>`

export function CardPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="card"
      title="Card"
      description="Token-built card primitive matched to the Figma vertical and horizontal card sets, with image placement, full-image treatment, desktop and mobile spacing, footer actions, and RTL behavior."
      tokens={tokens}
      base={{
        children: <CardPreview dataAudit />,
        code: baseCode,
        description:
          "A vertical desktop card with a leading image, title, subtitle, description, and footer actions. Every alternative below varies one axis of this component.",
      }}
      anatomy={{
        description:
          "Measured from the card frame with the media slot hidden, so the radius, frame height, and type scale stay readable. Card width is pinned for the diagram only; every other value is the shipped token.",
        options: [
          {
            id: "breakpoint",
            label: "Breakpoint",
            values: cardBreakpoints.map((breakpoint) => ({
              id: breakpoint.id,
              label: breakpoint.label,
            })),
          },
          {
            id: "orientation",
            label: "Orientation",
            values: cardOrientations.map((orientation) => ({
              id: orientation.id,
              label: orientation.label,
            })),
          },
        ],
        render: (selection) => (
          // A fixed width keeps the measured box independent of the container,
          // so the ruler and the scaled preview always agree.
          <Card
            breakpoint={selection.breakpoint as CardBreakpoint}
            className="w-[320px] min-h-0"
            orientation={selection.orientation as CardOrientation}
            subtitle="Subtitle"
            title="Card"
          />
        ),
      }}
      alternatives={cardAlternatives}
    />
  )
}

function CardPreview({
  breakpoint = "desktop",
  className,
  dataAudit = false,
  direction = "ltr",
  orientation = "vertical",
  showFooter = true,
  showMoreButton = true,
  type = "leading-image",
}: {
  breakpoint?: CardBreakpoint
  className?: string
  dataAudit?: boolean
  direction?: Direction
  orientation?: CardOrientation
  showFooter?: boolean
  showMoreButton?: boolean
  type?: CardType
}) {
  const copy = direction === "rtl" ? rtlCardCopy : ltrCardCopy

  return (
    <Card
      breakpoint={breakpoint}
      className={className}
      data-audit-card={dataAudit ? true : undefined}
      description={copy.description}
      dir={direction}
      imageAlt=""
      imageSrc={cardImage}
      orientation={orientation}
      primaryActionLabel={copy.action}
      secondaryActionLabel={copy.secondaryAction}
      showFooter={showFooter}
      showMoreButton={showMoreButton}
      subtitle={copy.subtitle}
      title={copy.title}
      type={type}
    />
  )
}

const matrixCases: {
  breakpoint?: CardBreakpoint
  direction?: Direction
  label: string
  orientation?: CardOrientation
  type?: CardType
}[] = [
  { label: "Vertical leading" },
  { label: "Vertical full image", type: "full-image" },
  { label: "Vertical mobile", breakpoint: "mobile" },
  { label: "Horizontal leading", orientation: "horizontal" },
  {
    label: "Horizontal trailing",
    orientation: "horizontal",
    type: "trailing-image",
  },
  {
    breakpoint: "mobile",
    direction: "rtl",
    label: "RTL mobile",
    orientation: "horizontal",
  },
]

const comfortableCode = `<CardSurface size="comfortable" className="flex-col gap-4 p-6">
  <h2>Position details</h2>
  <p>Job title, department and requester.</p>
</CardSurface>

<Card size="comfortable" title="Plan review" subtitle="Updated today" />`

const panelClassName =
  "w-[min(100%,var(--bh-space-18xl-320))] flex-col gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-5xl-24)]"

function PanelPreview({ size }: { size: "default" | "comfortable" }) {
  return (
    <CardSurface className={panelClassName} size={size}>
      <h2 className="bh-text-heading-xs-semibold">Position details</h2>
      <p className="text-[var(--bh-content-subtle)]">
        {size === "comfortable" ? "Comfortable · 12px radius" : "Default · 16px radius"}
      </p>
    </CardSurface>
  )
}

const cardAlternatives: DocAlternative[] = [
  {
    id: "vertical-variants",
    title: "Vertical variants",
    description:
      "Leading image, full image, and mobile spacing from the Figma vertical component set.",
    code: verticalCode,
    children: (
      <div className="flex flex-wrap items-start justify-center gap-4">
        <CardPreview />
        <CardPreview type="full-image" />
        <CardPreview breakpoint="mobile" />
      </div>
    ),
  },
  {
    id: "horizontal-variants",
    title: "Horizontal variants",
    description:
      "Desktop horizontal cards support leading and trailing image placement; the media column keeps its own width token.",
    code: horizontalCode,
    children: (
      <div className="grid min-w-0 gap-4">
        <CardPreview className={horizontalScale} orientation="horizontal" />
        <CardPreview
          className={horizontalScale}
          orientation="horizontal"
          type="trailing-image"
        />
      </div>
    ),
  },
  {
    id: "breakpoints",
    title: "Breakpoints",
    description:
      "Desktop and mobile swap content padding and media height through the card breakpoint tokens, with no layout rewrite.",
    code: breakpointsCode,
    children: (
      <div className="flex flex-wrap items-start justify-center gap-4">
        <CardPreview breakpoint="desktop" />
        <CardPreview breakpoint="mobile" />
      </div>
    ),
  },
  {
    id: "comfortable",
    title: "Comfortable size",
    description:
      "`size=\"comfortable\"` is the panel inside an app shell: the same surface, background and 1px inset edge, with a 12px radius where the library cards use 16px. Card and CardSurface both take it.",
    code: comfortableCode,
    children: (
      <div className="flex flex-wrap items-start justify-center gap-4">
        <PanelPreview size="default" />
        <PanelPreview size="comfortable" />
      </div>
    ),
  },
  {
    id: "content-slots",
    title: "Content slots",
    description:
      "Media, footer, and the more affordance are optional. Without an image source the media slot falls back to the tokenized placeholder.",
    code: contentSlotsCode,
    children: (
      <div className="flex flex-wrap items-start justify-center gap-4">
        <Card
          description={ltrCardCopy.description}
          subtitle={ltrCardCopy.subtitle}
          title={ltrCardCopy.title}
        />
        <Card
          showImage
          subtitle={ltrCardCopy.subtitle}
          title={ltrCardCopy.title}
        />
        <Card
          imageAlt=""
          imageSrc={cardImage}
          onMoreClick={() => {}}
          showFooter={false}
          title={ltrCardCopy.title}
        />
      </div>
    ),
  },
  {
    id: "composition",
    title: "Custom footer",
    description:
      "Pass footer or actions to compose real controls while the card surface, spacing, and radius stay on the token contract.",
    code: compositionCode,
    children: (
      <Card
        footer={
          <CardActions
            primaryLabel="Review"
            primaryProps={{ type: "button" }}
            secondaryLabel="Dismiss"
            secondaryProps={{ type: "button" }}
          />
        }
        imageAlt=""
        imageSrc={cardImage}
        subtitle={ltrCardCopy.subtitle}
        title="Tour route plan"
      />
    ),
  },
  {
    id: "variant-matrix",
    title: "Variant matrix",
    description:
      "Representative Card variants from the Figma vertical and horizontal nodes, each labeled with its orientation, type, and breakpoint.",
    code: matrixCode,
    children: (
      <div className="grid gap-5">
        {matrixCases.map((item) => (
          <div
            key={item.label}
            className="min-w-0 overflow-auto rounded-md border border-border bg-background p-4"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-semibold">{item.label}</h4>
                <p className="text-xs text-muted-foreground">
                  {item.orientation || "vertical"} /{" "}
                  {item.type || "leading-image"} /{" "}
                  {item.breakpoint || "desktop"}
                </p>
              </div>
            </div>
            <CardPreview
              breakpoint={item.breakpoint}
              className={
                item.orientation === "horizontal" ? horizontalScale : undefined
              }
              dataAudit
              direction={item.direction}
              orientation={item.orientation}
              type={item.type}
            />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Card uses inherited direction, logical spacing, and dir auto copy, so Arabic and English content sit in the same layout system.",
    code: rtlCode,
    children: (
      <div
        dir="rtl"
        className="flex flex-wrap items-start justify-center gap-4"
      >
        <CardPreview direction="rtl" />
        <CardPreview
          breakpoint="mobile"
          direction="rtl"
          orientation="horizontal"
        />
      </div>
    ),
  },
]
