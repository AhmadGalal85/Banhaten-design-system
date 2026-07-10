import * as React from "react"
import {
  ComponentPageHeader,
  PropertySection,
  SectionHeader,
  SummaryChip,
  type Direction,
} from "./shared/inspector"
import {
  ApiTable,
  DocsAnchorNav,
  DocsCodePanel,
  DocsDataTable,
  DocsExampleCard,
  DocsSection,
  InlineCode,
  type DocsAnchorNavItem,
} from "./shared/docs"
import { RegistryComponentRtlApi } from "./shared/registry-docs"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  cardBreakpoints,
  cardOrientations,
  cardTokenNames,
  cardTypes,
  type CardBreakpoint,
  type CardOrientation,
  type CardType,
} from "./shared/specs"

const cardImage = new URL("../assets/images/art-01.jpg", import.meta.url).href

const rtlCardCopy = {
  action: "\u0627\u0646\u0642\u0631 \u0647\u0646\u0627",
  description:
    "\u0627\u0646\u0637\u0644\u0642 \u0641\u064a \u0631\u062d\u0644\u0629 \u0639\u0628\u0631 \u0627\u0644\u0632\u0645\u0646 \u0644\u0627\u0633\u062a\u0643\u0634\u0627\u0641 \u0623\u0633\u0631\u0627\u0631 \u0627\u0644\u0623\u0647\u0631\u0627\u0645\u0627\u062a \u0627\u0644\u0643\u0628\u0631\u0649.",
  subtitle:
    "\u0639\u0646\u0648\u0627\u0646 \u0641\u0631\u0639\u064a \u0644\u0644\u0628\u0637\u0627\u0642\u0629",
  title:
    "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",
}

const ltrCardCopy = {
  action: "Explore",
  description:
    "Journey through time as we explore the mysteries of the Great Pyramids and the Sphinx.",
  subtitle: "Ancient Egypt",
  title: "The Great Pyramids",
}

const cardDocNavItems = [
  { label: "Preview", href: "#card-preview" },
  { label: "Installation", href: "#card-installation" },
  { label: "Usage", href: "#card-usage" },
  { label: "Examples", href: "#card-examples" },
  { label: "Composition", href: "#card-composition" },
  { label: "API Reference", href: "#card-api" },
  { label: "Visual Reference", href: "#card-matrix" },
] satisfies DocsAnchorNavItem[]

const cardInstallCode = `npx banhaten add card`

const cardImportCode = `import { Card } from "@/components/ui/card"`

const cardUsageCode = `import { Card } from "@/components/ui/card"

export function Example() {
  return (
    <Card
      imageSrc="/assets/images/art-01.jpg"
      title="Card Title"
      subtitle="Card Subtitle"
      description="Journey through time as we explore the mysteries of the Great Pyramids and the Sphinx."
    />
  )
}`

const cardPreviewCode = `<div className="grid gap-4">
  <Card
    title="The Great Pyramids"
    subtitle="Ancient Egypt"
    description="Journey through time..."
    imageSrc="/assets/images/art-01.jpg"
  />
  <Card
    orientation="horizontal"
    title="The Great Pyramids"
    subtitle="Ancient Egypt"
    description="Journey through time..."
    imageSrc="/assets/images/art-01.jpg"
  />
</div>`

const cardVariantCode = `<div className="flex flex-wrap items-start gap-4">
  <Card title="The Great Pyramids" imageSrc="/assets/images/art-01.jpg" />
  <Card title="The Great Pyramids" type="full-image" imageSrc="/assets/images/art-01.jpg" />
  <Card title="The Great Pyramids" breakpoint="mobile" imageSrc="/assets/images/art-01.jpg" />
</div>`

const cardHorizontalCode = `<div className="grid gap-4">
  <Card title="The Great Pyramids" orientation="horizontal" imageSrc="/assets/images/art-01.jpg" />
  <Card title="The Great Pyramids" orientation="horizontal" type="trailing-image" imageSrc="/assets/images/art-01.jpg" />
</div>`

const cardRtlCode = `<div dir="rtl" className="grid gap-4">
  <Card
    dir="rtl"
    title="..."
    subtitle="..."
    primaryActionLabel="..."
    secondaryActionLabel="..."
    imageSrc="/assets/images/art-01.jpg"
  />
</div>`

const cardCompositionCode = `<Card
  footer={
    <CardActions
      primaryLabel="Review"
      primaryProps={{ type: "button" }}
      secondaryLabel="Dismiss"
      secondaryProps={{ type: "button" }}
    />
  }
  imageSrc="/assets/images/art-01.jpg"
  title="Plan review"
/>`

const cardPropRows = [
  {
    name: "orientation",
    type: "CardOrientation",
    defaultValue: "vertical",
    description: "Switches between the vertical and horizontal Figma component sets.",
  },
  {
    name: "type",
    type: "CardType",
    defaultValue: "leading-image",
    description: "Chooses leading image, trailing image for horizontal cards, or full image for vertical cards.",
  },
  {
    name: "breakpoint",
    type: "CardBreakpoint",
    defaultValue: "desktop",
    description: "Applies the Figma desktop or mobile spacing, media height, and width contract.",
  },
  {
    name: "imageSrc",
    type: "string",
    defaultValue: "-",
    description: "Renders a cover image. Without one, Card renders no media unless showImage is true.",
  },
  {
    name: "title, subtitle, description",
    type: "ReactNode",
    defaultValue: "-",
    description: "Optional content slots for the title section and body copy. Text uses dir auto.",
  },
  {
    name: "showFooter",
    type: "boolean",
    defaultValue: "auto",
    description: "Shows the footer when footer, actions, or action labels are provided.",
  },
  {
    name: "footer, actions",
    type: "ReactNode",
    defaultValue: "-",
    description: "Provides custom footer content or an action group while keeping the Card layout.",
  },
  {
    name: "showMoreButton",
    type: "boolean",
    defaultValue: "auto",
    description: "Shows the menu affordance when an onMoreClick handler is provided.",
  },
]

export function CardPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="card" className="pb-8">
      <ComponentPageHeader
        title="Card"
        description="Token-built card primitive matched to the Figma vertical and horizontal card sets, with image placement, full-image treatment, desktop and mobile spacing, footer actions, and RTL behavior."
      />

      <div className="-mt-4 mb-8 flex flex-wrap gap-2">
        <SummaryChip label="Orientations" value={String(cardOrientations.length)} />
        <SummaryChip label="Types" value={String(cardTypes.length)} />
        <SummaryChip label="Breakpoints" value={String(cardBreakpoints.length)} />
        <SummaryChip label="RTL" value="Ready" tone="success" />
              </div>

      <DocsAnchorNav items={cardDocNavItems} />

      <CardDocsPreview />
      <CardInstallationDocs />
      <CardUsageDocs />
      <CardExamplesDocs />
      <CardCompositionDocs />
      <CardApiReference />
            <CardVisualMatrix />
          </section>
  )
}

function CardDocsPreview() {
  return (
    <DocsSection
      id="card-preview"
      title="Preview"
      description="The default card compositions are shown first, using the installed Card and token-backed Button footer actions."
    >
      <DocsExampleCard
        id="card-main-example"
        title="Default Card Set"
        description="Vertical leading image and horizontal leading image variants with the same content contract."
        code={cardPreviewCode}
        defaultView="preview"
      >
        <div className="grid min-w-0 gap-5">
          <CardPreview dataAudit />
          <CardPreview
            className="[--bh-card-horizontal-width:760px] [--bh-card-horizontal-media-width:320px]"
            dataAudit
            orientation="horizontal"
          />
        </div>
      </DocsExampleCard>
    </DocsSection>
  )
}

function CardInstallationDocs() {
  return (
    <DocsSection
      id="card-installation"
      title="Installation"
      description="Install Card from the registry. Button is pulled in so action labels can compose token-backed controls."
    >
      <div className="grid gap-4">
        <DocsCodePanel title="CLI" code={cardInstallCode} language="bash" />
        <DocsCodePanel title="Imports" code={cardImportCode} />
      </div>
    </DocsSection>
  )
}

function CardUsageDocs() {
  return (
    <DocsSection
      id="card-usage"
      title="Usage"
      description="Import Card, pass stable content, and provide an image when the card represents media or content with a preview."
    >
      <DocsCodePanel title="Basic Usage" code={cardUsageCode} />
    </DocsSection>
  )
}

function CardExamplesDocs() {
  return (
    <DocsSection
      id="card-examples"
      title="Examples"
      description="Use the same primitive for leading image, full image, horizontal image placement, mobile spacing, and RTL."
    >
      <div className="grid gap-5">
        <DocsExampleCard
          id="card-example-variants"
          title="Vertical Variants"
          description="Leading image, full image, and mobile spacing from the Figma vertical component set."
          code={cardVariantCode}
        >
          <div className="flex flex-wrap items-start justify-center gap-4">
            <CardPreview />
            <CardPreview type="full-image" />
            <CardPreview breakpoint="mobile" />
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="card-example-horizontal"
          title="Horizontal Variants"
          description="Desktop horizontal cards support leading and trailing image placement."
          code={cardHorizontalCode}
        >
          <div className="grid min-w-0 gap-4">
            <CardPreview
              className="[--bh-card-horizontal-width:760px] [--bh-card-horizontal-media-width:320px]"
              orientation="horizontal"
            />
            <CardPreview
              className="[--bh-card-horizontal-width:760px] [--bh-card-horizontal-media-width:320px]"
              orientation="horizontal"
              type="trailing-image"
            />
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="card-example-rtl"
          title="RTL"
          description="Card uses inherited direction, logical spacing, and dir auto copy so Arabic and English content can sit in the same layout system."
          code={cardRtlCode}
        >
          <div className="flex flex-wrap items-start justify-center gap-4">
            <CardPreview direction="rtl" />
            <CardPreview
              breakpoint="mobile"
              direction="rtl"
              orientation="horizontal"
            />
          </div>
        </DocsExampleCard>
      </div>
    </DocsSection>
  )
}

function CardCompositionDocs() {
  return (
    <DocsSection
      id="card-composition"
      title="Composition"
      description="Card keeps behavior in the application layer. Use footer, actions, and Button props to compose real actions without changing the surface contract."
    >
      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="rounded-md border border-border bg-background p-4">
          <h3 className="text-sm font-semibold">Pattern Notes</h3>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted-foreground">
            <li>Use Card for content summaries, previews, and media-backed actions.</li>
            <li>Pass footer for custom controls, or actions for a custom action group.</li>
            <li>Use full-image cards only when the image is the primary content.</li>
          </ul>
        </div>
        <DocsCodePanel title="Custom Footer" code={cardCompositionCode} />
      </div>
    </DocsSection>
  )
}

function CardApiReference() {
  return (
    <DocsSection
      id="card-api"
      title="API Reference"
      description="Card exposes Figma variant props plus composition slots for actions and footer content."
    >
      <div className="grid gap-8">
        <ApiTable rows={cardPropRows} />
        <RegistryComponentRtlApi componentId="card" />
      </div>
    </DocsSection>
  )
}
function CardVisualMatrix() {
  const cases: {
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

  return (
    <section id="card-matrix" className="border-b border-border py-8">
      <SectionHeader
        title="Visual Reference"
        description="Representative Card variants from the Figma vertical and horizontal nodes, rendered from the installed component."
      />
      <div className="mt-5 grid gap-5">
        {cases.map((item) => (
          <div
            key={item.label}
            className="min-w-0 overflow-auto rounded-md border border-border bg-background p-4"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold">{item.label}</h3>
                <p className="text-xs text-muted-foreground">
                  {item.orientation || "vertical"} / {item.type || "leading-image"} /{" "}
                  {item.breakpoint || "desktop"}
                </p>
              </div>
            </div>
            <CardPreview
              breakpoint={item.breakpoint}
              className={
                item.orientation === "horizontal"
                  ? "[--bh-card-horizontal-width:760px] [--bh-card-horizontal-media-width:320px]"
                  : undefined
              }
              dataAudit
              direction={item.direction}
              orientation={item.orientation}
              type={item.type}
            />
          </div>
        ))}
      </div>
    </section>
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
      secondaryActionLabel={copy.action}
      showFooter={showFooter}
      showMoreButton={showMoreButton}
      subtitle={copy.subtitle}
      title={copy.title}
      type={type}
    />
  )
}
