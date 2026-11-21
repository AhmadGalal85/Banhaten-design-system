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
    "حصة رسم هادئة للمبتدئين. كل الأدوات متوفرة.",
  secondaryAction: "مشاركة",
  subtitle:
    "السبت · ساعتان",
  title:
    "ورشة رسم في العطلة",
}

const ltrCardCopy = {
  action: "Sign up",
  description:
    "A relaxed painting class for beginners. All materials are included.",
  secondaryAction: "Share",
  subtitle: "Saturday · 2 hours",
  title: "Weekend art class",
}

/** Width overrides so wide horizontal cards stay readable inside a docs card. */
const horizontalScale =
  "[--bh-card-horizontal-width:var(--bh-width-3xl-768)] [--bh-card-horizontal-media-width:var(--bh-width-xs-320)]"

const sharedPropsSnippet = `const cardProps = {
  description:
    "A relaxed painting class for beginners. All materials are included.",
  imageSrc: "/assets/images/art-01.jpg",
  primaryActionLabel: "Sign up",
  secondaryActionLabel: "Share",
  showMoreButton: true,
  subtitle: "Saturday · 2 hours",
  title: "Weekend art class",
}`

const baseCode = `import { Card } from "@/components/ui/card"

export function CardBase() {
  return (
    <Card
      description="A relaxed painting class for beginners. All materials are included."
      imageAlt=""
      imageSrc="/assets/images/art-01.jpg"
      primaryActionLabel="Sign up"
      secondaryActionLabel="Share"
      showMoreButton
      subtitle="Saturday · 2 hours"
      title="Weekend art class"
    />
  )
}`

const fullImageCode = `<Card
  imageAlt=""
  imageSrc="/assets/images/art-01.jpg"
  showMoreButton
  subtitle="Saturday · 2 hours"
  title="Weekend art class"
  type="full-image"
/>`

const horizontalCode = `<Card
  className="[--bh-card-horizontal-width:var(--bh-width-3xl-768)] [--bh-card-horizontal-media-width:var(--bh-width-xs-320)]"
  description="A relaxed painting class for beginners. All materials are included."
  imageAlt=""
  imageSrc="/assets/images/art-01.jpg"
  orientation="horizontal"
  primaryActionLabel="Sign up"
  secondaryActionLabel="Share"
  showMoreButton
  subtitle="Saturday · 2 hours"
  title="Weekend art class"
/>`

const trailingImageCode = `<Card
  className="[--bh-card-horizontal-width:var(--bh-width-3xl-768)] [--bh-card-horizontal-media-width:var(--bh-width-xs-320)]"
  description="A relaxed painting class for beginners. All materials are included."
  imageAlt=""
  imageSrc="/assets/images/art-01.jpg"
  orientation="horizontal"
  primaryActionLabel="Sign up"
  secondaryActionLabel="Share"
  showMoreButton
  subtitle="Saturday · 2 hours"
  title="Weekend art class"
  type="trailing-image"
/>`

const mobileCode = `<Card
  breakpoint="mobile"
  description="A relaxed painting class for beginners. All materials are included."
  imageAlt=""
  imageSrc="/assets/images/art-01.jpg"
  primaryActionLabel="Sign up"
  secondaryActionLabel="Share"
  showMoreButton
  subtitle="Saturday · 2 hours"
  title="Weekend art class"
/>`

const comfortableCode = `<div className="flex flex-wrap items-start justify-center gap-4">
  <CardSurface className="w-[min(100%,var(--bh-space-18xl-320))] flex-col gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-5xl-24)]">
    <h2 className="bh-text-heading-xs-semibold">Position details</h2>
    <p className="text-[var(--bh-content-subtle)]">Default size</p>
  </CardSurface>
  <CardSurface
    className="w-[min(100%,var(--bh-space-18xl-320))] flex-col gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-5xl-24)]"
    size="comfortable"
  >
    <h2 className="bh-text-heading-xs-semibold">Position details</h2>
    <p className="text-[var(--bh-content-subtle)]">Comfortable size</p>
  </CardSurface>
</div>`

const textOnlyCode = `<Card
  description="A relaxed painting class for beginners. All materials are included."
  subtitle="Saturday · 2 hours"
  title="Weekend art class"
/>`

const withoutFooterCode = `<Card
  description="A relaxed painting class for beginners. All materials are included."
  imageAlt=""
  imageSrc="/assets/images/art-01.jpg"
  showMoreButton
  subtitle="Saturday · 2 hours"
  title="Weekend art class"
/>`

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
  title="Class plan"
/>`

const rtlPropsSnippet = `const rtlCardProps = {
  description: "حصة رسم هادئة للمبتدئين. كل الأدوات متوفرة.",
  dir: "rtl",
  imageAlt: "",
  imageSrc: "/assets/images/art-01.jpg",
  primaryActionLabel: "سجّل الآن",
  secondaryActionLabel: "مشاركة",
  showMoreButton: true,
  subtitle: "السبت · ساعتان",
  title: "ورشة رسم في العطلة",
}`

const matrixCode = `${sharedPropsSnippet}

${rtlPropsSnippet}

const horizontalScale =
  "[--bh-card-horizontal-width:var(--bh-width-3xl-768)] [--bh-card-horizontal-media-width:var(--bh-width-xs-320)]"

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
      description="A container that groups an image, text and actions about one subject."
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

const panelClassName =
  "w-[min(100%,var(--bh-space-18xl-320))] flex-col gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-5xl-24)]"

const cardAlternatives: DocAlternative[] = [
  {
    id: "full-image",
    title: "Full image",
    code: fullImageCode,
    children: (
      <Card
        imageAlt=""
        imageSrc={cardImage}
        showMoreButton
        subtitle="Saturday · 2 hours"
        title="Weekend art class"
        type="full-image"
      />
    ),
  },
  {
    id: "horizontal-variants",
    title: "Horizontal",
    code: horizontalCode,
    children: (
      <Card
        className={horizontalScale}
        description="A relaxed painting class for beginners. All materials are included."
        imageAlt=""
        imageSrc={cardImage}
        orientation="horizontal"
        primaryActionLabel="Sign up"
        secondaryActionLabel="Share"
        showMoreButton
        subtitle="Saturday · 2 hours"
        title="Weekend art class"
      />
    ),
  },
  {
    id: "trailing-image",
    title: "Trailing image",
    code: trailingImageCode,
    children: (
      <Card
        className={horizontalScale}
        description="A relaxed painting class for beginners. All materials are included."
        imageAlt=""
        imageSrc={cardImage}
        orientation="horizontal"
        primaryActionLabel="Sign up"
        secondaryActionLabel="Share"
        showMoreButton
        subtitle="Saturday · 2 hours"
        title="Weekend art class"
        type="trailing-image"
      />
    ),
  },
  {
    id: "breakpoints",
    title: "Mobile",
    code: mobileCode,
    children: (
      <Card
        breakpoint="mobile"
        description="A relaxed painting class for beginners. All materials are included."
        imageAlt=""
        imageSrc={cardImage}
        primaryActionLabel="Sign up"
        secondaryActionLabel="Share"
        showMoreButton
        subtitle="Saturday · 2 hours"
        title="Weekend art class"
      />
    ),
  },
  {
    id: "comfortable",
    title: "Comfortable size",
    code: comfortableCode,
    children: (
      <div className="flex flex-wrap items-start justify-center gap-4">
        <CardSurface className={panelClassName}>
          <h2 className="bh-text-heading-xs-semibold">Position details</h2>
          <p className="text-[var(--bh-content-subtle)]">Default size</p>
        </CardSurface>
        <CardSurface className={panelClassName} size="comfortable">
          <h2 className="bh-text-heading-xs-semibold">Position details</h2>
          <p className="text-[var(--bh-content-subtle)]">Comfortable size</p>
        </CardSurface>
      </div>
    ),
  },
  {
    id: "content-slots",
    title: "Text only",
    code: textOnlyCode,
    children: (
      <Card
        description="A relaxed painting class for beginners. All materials are included."
        subtitle="Saturday · 2 hours"
        title="Weekend art class"
      />
    ),
  },
  {
    id: "without-footer",
    title: "Without footer",
    code: withoutFooterCode,
    children: (
      <Card
        description="A relaxed painting class for beginners. All materials are included."
        imageAlt=""
        imageSrc={cardImage}
        showMoreButton
        subtitle="Saturday · 2 hours"
        title="Weekend art class"
      />
    ),
  },
  {
    id: "composition",
    title: "Custom footer",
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
        title="Class plan"
      />
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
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
]
