import * as React from "react"
import {
  ComponentInspector,
  ComponentPageHeader,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  SummaryChip,
  ZoomControl,
  ZoomStage,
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
  action: "Button",
  description:
    "Journey through time as we explore the mysteries of the Great Pyramids and the Sphinx.",
  subtitle: "Card Subtitle",
  title: "Card Title",
}

const cardDocNavItems = [
  { label: "Preview", href: "#card-preview" },
  { label: "Installation", href: "#card-installation" },
  { label: "Usage", href: "#card-usage" },
  { label: "Examples", href: "#card-examples" },
  { label: "Composition", href: "#card-composition" },
  { label: "API Reference", href: "#card-api" },
  { label: "Inspector", href: "#card-inspector" },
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
  <Card imageSrc="/assets/images/art-01.jpg" />
  <Card orientation="horizontal" imageSrc="/assets/images/art-01.jpg" />
</div>`

const cardVariantCode = `<div className="flex flex-wrap items-start gap-4">
  <Card imageSrc="/assets/images/art-01.jpg" />
  <Card type="full-image" imageSrc="/assets/images/art-01.jpg" />
  <Card breakpoint="mobile" imageSrc="/assets/images/art-01.jpg" />
</div>`

const cardHorizontalCode = `<div className="grid gap-4">
  <Card orientation="horizontal" imageSrc="/assets/images/art-01.jpg" />
  <Card orientation="horizontal" type="trailing-image" imageSrc="/assets/images/art-01.jpg" />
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
    description: "Renders a cover image. Without one, Card uses a tokenized placeholder surface.",
  },
  {
    name: "title, subtitle, description",
    type: "ReactNode",
    defaultValue: "Card copy",
    description: "Content slots for the title section and body copy. Text uses dir auto.",
  },
  {
    name: "showFooter",
    type: "boolean",
    defaultValue: "true",
    description: "Shows the footer action area for non full-image cards.",
  },
  {
    name: "footer, actions",
    type: "ReactNode",
    defaultValue: "CardActions",
    description: "Overrides the default two-button footer while keeping the Card layout.",
  },
  {
    name: "showMoreButton",
    type: "boolean",
    defaultValue: "true",
    description: "Shows the 32px menu affordance in the title section.",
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
        <SummaryChip label="Tokens" value="Only" tone="neutral" />
      </div>

      <DocsAnchorNav items={cardDocNavItems} />

      <CardDocsPreview />
      <CardInstallationDocs />
      <CardUsageDocs />
      <CardExamplesDocs />
      <CardCompositionDocs />
      <CardApiReference />
      <CardZoomInspector direction={direction} tokens={tokens} />
      <CardVisualMatrix />
      <CardTokenReference tokens={tokens} />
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
      description="Install Card from the registry. The Button registry item is pulled in because the default footer composes Button actions."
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

function CardZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [orientation, setOrientation] =
    React.useState<CardOrientation>("vertical")
  const [type, setType] = React.useState<CardType>("leading-image")
  const [breakpoint, setBreakpoint] = React.useState<CardBreakpoint>("desktop")
  const [previewDirection, setPreviewDirection] =
    React.useState<Direction>(direction)
  const [showFooter, setShowFooter] = React.useState(true)
  const [showMoreButton, setShowMoreButton] = React.useState(true)
  const [zoom, setZoom] = React.useState(1)
  const availableTypes = cardTypes.filter((item) =>
    item.orientations.includes(orientation)
  )
  const selectedOrientation =
    cardOrientations.find((item) => item.id === orientation) ||
    cardOrientations[0]
  const selectedBreakpoint =
    cardBreakpoints.find((item) => item.id === breakpoint) ||
    cardBreakpoints[0]

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  React.useEffect(() => {
    if (!availableTypes.some((item) => item.id === type)) {
      setType("leading-image")
    }
  }, [availableTypes, type])

  return (
    <ComponentInspector
      id="card-inspector"
      description="Inspect one Card at a larger scale, including orientation, image type, breakpoint, direction, footer, surface tokens, and typography."
      canvasTitle="Card Canvas"
      canvasSummary={`${orientation} / ${type} / ${breakpoint} / ${previewDirection.toUpperCase()}`}
      selectedNode="Card"
      controls={
        <>
          <ControlGroup label="Orientation">
            {cardOrientations.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={orientation === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setOrientation(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Type">
            {availableTypes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={type === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setType(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Breakpoint">
            {cardBreakpoints.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={breakpoint === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setBreakpoint(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Direction">
            {(["ltr", "rtl"] as Direction[]).map((item) => (
              <Button
                key={item}
                type="button"
                variant={previewDirection === item ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDirection(item)}
              >
                {item.toUpperCase()}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Content">
            <Button
              type="button"
              variant={showFooter ? "default" : "outline"}
              size="sm"
              onClick={() => setShowFooter((value) => !value)}
            >
              Footer
            </Button>
            <Button
              type="button"
              variant={showMoreButton ? "default" : "outline"}
              size="sm"
              onClick={() => setShowMoreButton((value) => !value)}
            >
              Menu
            </Button>
          </ControlGroup>

          <ZoomControl value={zoom} onChange={setZoom} min={0.5} max={2} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Figma node", selectedOrientation.figmaNode],
                ["Orientation", orientation],
                ["Type", type],
                ["Breakpoint", breakpoint],
                ["Direction", previewDirection.toUpperCase()],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                [
                  "Width",
                  orientation === "horizontal"
                    ? selectedBreakpoint.horizontalWidth
                    : selectedBreakpoint.verticalWidth,
                ],
                ["Radius", tokens["--bh-radius-3xl-16"] || "-"],
                [
                  "Padding",
                  orientation === "horizontal" && breakpoint === "desktop"
                    ? tokens["--bh-space-6xl-32"] || "-"
                    : breakpoint === "mobile"
                      ? tokens["--bh-space-4xl-20"] || "-"
                      : tokens["--bh-space-5xl-24"] || "-",
                ],
                [
                  "Media",
                  orientation === "horizontal" && breakpoint === "desktop"
                    ? "480px wide"
                    : breakpoint === "mobile"
                      ? "240px high"
                      : "280px high",
                ],
              ]}
            />
          </PropertySection>

          <PropertySection title="Typography">
            <InspectorPropertyRows
              rows={[
                ["Title", "Heading/heading-sm/semibold"],
                [
                  "Subtitle",
                  breakpoint === "mobile"
                    ? "Body/body-md/regular"
                    : "Body/body-lg/regular",
                ],
                [
                  "Description",
                  orientation === "horizontal" && breakpoint === "desktop"
                    ? "Body/body-lg/regular"
                    : "Body/body-md/regular",
                ],
              ]}
            />
          </PropertySection>

          <PropertySection title="Tokens">
            <InspectorPropertyRows
              rows={[
                ["Surface", tokens["--bh-bg-raised"] || "-"],
                ["Border", tokens["--bh-border-subtle"] || "-"],
                ["Text", tokens["--bh-content-default"] || "-"],
                ["Subtle text", tokens["--bh-content-subtle"] || "-"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        direction={previewDirection}
        baseWidth={orientation === "horizontal" && breakpoint === "desktop" ? 1080 : 500}
        baseHeight={orientation === "horizontal" ? 380 : type === "full-image" ? 380 : 560}
      >
        <CardPreview
          breakpoint={breakpoint}
          dataAudit
          direction={previewDirection}
          orientation={orientation}
          showFooter={showFooter}
          showMoreButton={showMoreButton}
          type={type}
        />
      </ZoomStage>
    </ComponentInspector>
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

function CardTokenReference({ tokens }: { tokens: Record<string, string> }) {
  const rows = cardTokenNames.map((token) => ({
    token,
    value: tokens[token] || "-",
  }))

  return (
    <section id="card-tokens" className="pt-8">
      <SectionHeader
        title="Token Reference"
        description="Card is built from existing Banhaten surface, border, radius, spacing, typography, content, and Button tokens."
      />
      <DocsDataTable
        columns={[
          {
            id: "token",
            header: "Token",
            render: (row) => <InlineCode>{row.token}</InlineCode>,
          },
          {
            id: "value",
            header: "Current value",
            cellClassName: "text-muted-foreground",
            render: (row) => row.value,
          },
        ]}
        getRowKey={(row) => row.token}
        minWidth="680px"
        rows={rows}
      />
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
