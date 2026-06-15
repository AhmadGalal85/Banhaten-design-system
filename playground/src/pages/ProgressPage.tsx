import * as React from "react"
import { UploadCloudIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Progress,
  type ProgressLabelPosition,
  type ProgressSize,
} from "@/components/ui/progress"
import {
  ComponentInspector,
  ComponentPageHeader,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  SummaryChip,
  TokenReadout,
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
import {
  progressLabelPositions,
  progressSizes,
  progressTokenNames,
  progressValues,
} from "./shared/specs"

const progressDocNavItems = [
  { label: "Preview", href: "#progress-preview" },
  { label: "Installation", href: "#progress-installation" },
  { label: "Usage", href: "#progress-usage" },
  { label: "Examples", href: "#progress-examples" },
  { label: "Composition", href: "#progress-composition" },
  { label: "API Reference", href: "#progress-api" },
  { label: "Inspector", href: "#progress-inspector" },
  { label: "Visual Reference", href: "#progress-matrix" },
] satisfies DocsAnchorNavItem[]

const progressInstallCode = `npx banhaten add progress`

const progressUsageCode = `import { Progress } from "@/components/ui/progress"

export function Example() {
  return (
    <Progress
      aria-label="Upload progress"
      label="Upload"
      value={40}
    />
  )
}`

const progressImportCode = `import { Progress } from "@/components/ui/progress"`

const progressPreviewCode = `import { Progress } from "@/components/ui/progress"

export function ProgressPreview() {
  return (
    <div className="grid w-full max-w-md gap-6">
      <Progress
        aria-label="Upload progress"
        helperText="Preparing the final file"
        label="Upload"
        optional="(Optional)"
        showInfo
        showSpinner
        value={40}
      />
      <Progress
        aria-label="Storage usage"
        label="Storage"
        labelPosition="inline"
        value={62}
      />
    </div>
  )
}`

const progressValuesExampleCode = `<div className="grid w-full max-w-md gap-4">
  <Progress aria-label="Ten percent" value={10} />
  <Progress aria-label="Forty percent" value={40} />
  <Progress aria-label="Complete" value={100} />
</div>`

const progressLabelExampleCode = `<div className="grid w-full max-w-md gap-6">
  <Progress
    aria-label="Top label progress"
    helperText="Helper text"
    label="Label"
    optional="(Optional)"
    showInfo
    showSpinner
    value={40}
  />
  <Progress
    aria-label="Bottom label progress"
    label="Label"
    labelPosition="bottom"
    value={40}
  />
</div>`

const progressSizeExampleCode = `<div className="grid w-full max-w-md gap-5">
  <Progress aria-label="Large progress" size="lg" value={50} />
  <Progress aria-label="Small progress" size="sm" value={50} />
</div>`

const progressRtlExampleCode = `<div dir="rtl" className="grid w-full max-w-md gap-5">
  <Progress
    aria-label="Arabic progress"
    label="\\u0639\\u0646\\u0648\\u0627\\u0646"
    optional="\\u0028\\u0627\\u062e\\u062a\\u064a\\u0627\\u0631\\u064a\\u0029"
    showInfo
    showSpinner
    value={40}
  />
</div>`

const progressCompositionCode = `function UploadProgress({
  fileName,
  value,
}: {
  fileName: string
  value: number
}) {
  return (
    <Progress
      aria-label={\`\${fileName} upload progress\`}
      getValueLabel={(current) => \`\${current}% uploaded\`}
      helperText={fileName}
      label="Upload"
      showSpinner={value < 100}
      value={value}
    />
  )
}`

const progressPropRows = [
  {
    name: "value",
    type: "number",
    defaultValue: "0",
    description: "Current value. The component clamps it between min and max.",
  },
  {
    name: "min",
    type: "number",
    defaultValue: "0",
    description: "Minimum value used for progressbar semantics and percentage math.",
  },
  {
    name: "max",
    type: "number",
    defaultValue: "100",
    description: "Maximum value used for progressbar semantics and percentage math.",
  },
  {
    name: "size",
    type: '"sm" | "lg"',
    defaultValue: "lg",
    description: "Controls the tokenized track height: 4px or 8px.",
  },
  {
    name: "labelPosition",
    type: '"top" | "bottom" | "none" | "inline"',
    defaultValue: "top",
    description: "Matches the Figma compositions for top label, bottom label, helper-only, and inline indicator.",
  },
  {
    name: "label",
    type: "ReactNode",
    defaultValue: "-",
    description: "Visible label. When present, it labels the progressbar unless aria-label or aria-labelledby is supplied.",
  },
  {
    name: "optional",
    type: "ReactNode",
    defaultValue: "-",
    description: "Secondary label text such as (Optional).",
  },
  {
    name: "helperText",
    type: "ReactNode",
    defaultValue: "-",
    description: "Helper copy rendered below the track and connected through aria-describedby.",
  },
  {
    name: "showIndicator",
    type: "boolean",
    defaultValue: "auto",
    description: "Shows the percentage indicator for labeled and inline compositions.",
  },
  {
    name: "showInfo",
    type: "boolean",
    defaultValue: "false",
    description: "Adds the token-sized information icon beside label copy.",
  },
  {
    name: "showSpinner",
    type: "boolean",
    defaultValue: "false",
    description: "Adds the token-sized loading icon beside the indicator.",
  },
  {
    name: "getValueLabel",
    type: "(value, percent) => string",
    defaultValue: "-",
    description: "Provides aria-valuetext when the numeric value needs a clearer spoken label.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "-",
    description: "Appends layout classes while preserving the component anatomy.",
  },
]

const progressSlotRows = [
  {
    slot: "progress",
    element: "div",
    description: "Root wrapper. Layout changes through labelPosition and inherits dir from the page.",
  },
  {
    slot: "progress-header",
    element: "div",
    description: "Label, optional text, info icon, and indicator row.",
  },
  {
    slot: "progress-track",
    element: "div",
    description: "Accessible progressbar with tokenized neutral soft track.",
  },
  {
    slot: "progress-fill",
    element: "span",
    description: "Start-anchored indicator fill using --bh-interactive-indicator-default.",
  },
  {
    slot: "progress-helper-text",
    element: "p",
    description: "Body-2xs helper text connected to the progressbar when rendered.",
  },
]

const progressRtlRows = [
  {
    name: 'dir="rtl"',
    type: "HTML attribute",
    defaultValue: "inherited",
    description: "Mirrors label flow and anchors the fill to the logical right/start edge.",
  },
  {
    name: 'aria-label',
    type: "string",
    defaultValue: "-",
    description: "Labels the progressbar track when a visible label is not enough or should be overridden.",
  },
  {
    name: 'aria-labelledby',
    type: "string",
    defaultValue: "auto",
    description: "Uses the visible label id automatically unless aria-label or aria-labelledby is supplied.",
  },
  {
    name: 'aria-describedby',
    type: "string",
    defaultValue: "auto",
    description: "Combines the caller-provided description id with helperText when helper text is rendered.",
  },
]

export function ProgressPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="progress" className="pb-8">
      <ComponentPageHeader
        title="Progress"
        description="Read-only progress meter from the Figma progress nodes, with tokenized track, fill, labels, helper text, indicator, spinner, and RTL inheritance."
      />

      <div className="-mt-4 mb-8 flex flex-wrap gap-2">
        <SummaryChip label="Values" value="0-100" />
        <SummaryChip label="Sizes" value={String(progressSizes.length)} />
        <SummaryChip label="Labels" value={String(progressLabelPositions.length)} />
        <SummaryChip label="RTL" value="Ready" tone="success" />
      </div>

      <DocsAnchorNav items={progressDocNavItems} />

      <ProgressDocsPreview />
      <ProgressInstallationDocs />
      <ProgressUsageDocs />
      <ProgressExamplesDocs />
      <ProgressCompositionDocs />
      <ProgressApiReference />
      <ProgressZoomInspector direction={direction} tokens={tokens} />
      <ProgressVisualReference tokens={tokens} />
    </section>
  )
}

function ProgressDocsPreview() {
  return (
    <DocsSection
      id="progress-preview"
      title="Preview"
      description="The common Progress compositions are shown first, with the production snippet beside the rendered component."
    >
      <DocsExampleCard
        id="progress-main-example"
        title="Default Progress Set"
        description="Top-label progress with helper text and an inline progress indicator."
        code={progressPreviewCode}
        defaultView="preview"
      >
        <div className="grid w-full max-w-md gap-6">
          <Progress
            aria-label="Upload progress"
            helperText="Preparing the final file"
            label="Upload"
            optional="(Optional)"
            showInfo
            showSpinner
            value={40}
          />
          <Progress
            aria-label="Storage usage"
            label="Storage"
            labelPosition="inline"
            value={62}
          />
        </div>
      </DocsExampleCard>
    </DocsSection>
  )
}

function ProgressInstallationDocs() {
  return (
    <DocsSection
      id="progress-installation"
      title="Installation"
      description="Install the registry item and import the component from your UI folder."
    >
      <div className="grid gap-4">
        <DocsCodePanel title="CLI" code={progressInstallCode} language="bash" />
        <DocsCodePanel title="Imports" code={progressImportCode} />
      </div>
    </DocsSection>
  )
}

function ProgressUsageDocs() {
  return (
    <DocsSection
      id="progress-usage"
      title="Usage"
      description="Import Progress and render it with an accessible label plus a numeric value."
    >
      <DocsCodePanel title="Basic Usage" code={progressUsageCode} />
    </DocsSection>
  )
}

function ProgressExamplesDocs() {
  return (
    <DocsSection
      id="progress-examples"
      title="Examples"
      description="Use the same primitive for plain meters, labeled status, compact tracks, and RTL progress."
    >
      <div className="grid gap-5">
        <DocsExampleCard
          id="progress-example-values"
          title="Values"
          description="The fill is clamped between min and max and stays anchored to the logical start edge."
          code={progressValuesExampleCode}
        >
          <div className="grid w-full max-w-md gap-4">
            <Progress aria-label="Ten percent" value={10} />
            <Progress aria-label="Forty percent" value={40} />
            <Progress aria-label="Complete" value={100} />
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="progress-example-labels"
          title="Labels"
          description="Top and bottom label positions match the Figma component compositions."
          code={progressLabelExampleCode}
        >
          <div className="grid w-full max-w-md gap-6">
            <Progress
              aria-label="Top label progress"
              helperText="Helper text"
              label="Label"
              optional="(Optional)"
              showInfo
              showSpinner
              value={40}
            />
            <Progress
              aria-label="Bottom label progress"
              label="Label"
              labelPosition="bottom"
              value={40}
            />
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="progress-example-sizes"
          title="Sizes"
          description="Large uses the 8px spacing token and small uses the 4px spacing token."
          code={progressSizeExampleCode}
        >
          <div className="grid w-full max-w-md gap-5">
            <Progress aria-label="Large progress" size="lg" value={50} />
            <Progress aria-label="Small progress" size="sm" value={50} />
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="progress-example-rtl"
          title="RTL"
          description="Progress inherits direction. The fill grows from the logical start edge."
          code={progressRtlExampleCode}
        >
          <div dir="rtl" className="grid w-full max-w-md gap-5">
            <Progress
              aria-label="Arabic progress"
              label={"\u0639\u0646\u0648\u0627\u0646"}
              optional={"\u0028\u0627\u062e\u062a\u064a\u0627\u0631\u064a\u0029"}
              showInfo
              showSpinner
              value={40}
            />
          </div>
        </DocsExampleCard>
      </div>
    </DocsSection>
  )
}

function ProgressCompositionDocs() {
  return (
    <DocsSection
      id="progress-composition"
      title="Composition"
      description="Progress keeps loading state outside the primitive, so upload, setup, and usage flows can decide their own labels and value text."
    >
      <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="grid gap-4 rounded-lg border border-border bg-background p-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-md border border-border bg-card text-muted-foreground">
              <UploadCloudIcon className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold">Upload Progress</h3>
              <p className="text-xs text-muted-foreground">invoice-export.csv</p>
            </div>
          </div>
          <Progress
            aria-label="invoice-export.csv upload progress"
            getValueLabel={(current) => `${current}% uploaded`}
            helperText="invoice-export.csv"
            label="Upload"
            showSpinner
            value={72}
          />
        </div>
        <DocsCodePanel title="Composition Pattern" code={progressCompositionCode} />
      </div>
    </DocsSection>
  )
}

function ProgressApiReference() {
  return (
    <DocsSection
      id="progress-api"
      title="API Reference"
      description="Progress extends div props, moves progressbar semantics to the track, and exposes data-slot attributes for inspection."
    >
      <div className="grid gap-6">
        <ApiTable rows={progressPropRows} />
        <DocsDataTable
          columns={[
            {
              id: "slot",
              header: "Slot",
              render: (row) => <InlineCode>data-slot="{row.slot}"</InlineCode>,
            },
            {
              id: "element",
              header: "Element",
              render: (row) => <InlineCode>{row.element}</InlineCode>,
            },
            {
              id: "description",
              header: "Description",
              cellClassName: "leading-6 text-muted-foreground",
              render: (row) => row.description,
            },
          ]}
          getRowKey={(row) => row.slot}
          rows={progressSlotRows}
        />
        <div className="min-w-0">
          <h3 id="progress-rtl-api" className="text-lg font-semibold tracking-normal">
            RTL And Accessibility Attributes
          </h3>
          <ApiTable rows={progressRtlRows} />
        </div>
      </div>
    </DocsSection>
  )
}

function ProgressZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [labelPosition, setLabelPosition] =
    React.useState<ProgressLabelPosition>("top")
  const [previewDirection, setPreviewDirection] =
    React.useState<Direction>(direction)
  const [showHelper, setShowHelper] = React.useState(true)
  const [showInfo, setShowInfo] = React.useState(true)
  const [showSpinner, setShowSpinner] = React.useState(true)
  const [size, setSize] = React.useState<ProgressSize>("lg")
  const [value, setValue] = React.useState(40)
  const [zoom, setZoom] = React.useState(1.8)
  const selectedPosition =
    progressLabelPositions.find((item) => item.id === labelPosition) ||
    progressLabelPositions[0]

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <ComponentInspector
      id="progress-inspector"
      description="Inspect one Progress composition at a larger scale, including label position, size, value, options, and direction."
      canvasTitle="Progress Canvas"
      canvasSummary={`${selectedPosition.label} / ${size} / ${value}% / ${previewDirection.toUpperCase()}`}
      selectedNode="Progress"
      controls={
        <>
          <ControlGroup label="Label Position">
            {progressLabelPositions.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={labelPosition === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setLabelPosition(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Size">
            {progressSizes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={size === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Value">
            {[0, 25, 40, 75, 100].map((item) => (
              <Button
                key={item}
                type="button"
                variant={value === item ? "default" : "outline"}
                size="sm"
                onClick={() => setValue(item)}
              >
                {item}%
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

          <ControlGroup label="Options">
            <Button
              type="button"
              variant={showInfo ? "default" : "outline"}
              size="sm"
              onClick={() => setShowInfo((current) => !current)}
            >
              Info
            </Button>
            <Button
              type="button"
              variant={showHelper ? "default" : "outline"}
              size="sm"
              onClick={() => setShowHelper((current) => !current)}
            >
              Helper
            </Button>
            <Button
              type="button"
              variant={showSpinner ? "default" : "outline"}
              size="sm"
              onClick={() => setShowSpinner((current) => !current)}
            >
              Spinner
            </Button>
          </ControlGroup>

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={3} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Figma nodes", "177:7992 / 177:8141"],
                ["Label position", selectedPosition.label],
                ["Size", size],
                ["Value", `${value}%`],
                ["Direction", previewDirection.toUpperCase()],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Track height", size === "sm" ? "4px" : "8px"],
                ["Radius", tokens["--bh-radius-full"] || "-"],
                ["Gap", tokens["--bh-space-sm-6"] || "-"],
                ["Icon", tokens["--bh-space-3xl-16"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Color">
            <InspectorPropertyRows
              rows={[
                ["Fill", tokens["--bh-interactive-indicator-default"] || "-"],
                ["Track", tokens["--bh-bg-neutral-soft"] || "-"],
                ["Text", tokens["--bh-content-subtle"] || "-"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        direction={previewDirection}
        baseWidth={500}
        baseHeight={170}
      >
        <div className="grid min-h-full w-[320px] place-items-center" dir={previewDirection}>
          <Progress
            aria-label="Inspect progress"
            helperText={showHelper ? getHelperText(previewDirection) : undefined}
            indicator={`${value}%`}
            label={getLabelText(previewDirection)}
            labelPosition={labelPosition}
            optional={getOptionalText(previewDirection)}
            showInfo={showInfo}
            showSpinner={showSpinner}
            size={size}
            value={value}
          />
        </div>
      </ZoomStage>
    </ComponentInspector>
  )
}

function ProgressVisualReference({ tokens }: { tokens: Record<string, string> }) {
  return (
    <>
      <section id="progress-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Visual Reference"
          description="The Figma value matrix across 0-100 percent, both sizes, and both directions."
        />
        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {(["ltr", "rtl"] as Direction[]).map((direction) => (
            <div
              key={direction}
              className="rounded-md border border-border bg-card p-4"
              dir={direction}
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold">{direction.toUpperCase()}</h3>
                <span className="text-xs text-muted-foreground">logical start fill</span>
              </div>
              <div className="grid gap-5">
                {progressSizes.map((size) => (
                  <div key={`${direction}-${size.id}`} className="grid gap-2">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="font-medium">{size.label}</span>
                      <span className="text-muted-foreground">
                        {size.expectedHeight}
                      </span>
                    </div>
                    <div className="grid gap-3">
                      {progressValues.map((value) => (
                        <Progress
                          aria-label={`${direction} ${size.label} ${value}% progress`}
                          key={`${direction}-${size.id}-${value}`}
                          labelPosition="none"
                          showIndicator={false}
                          size={size.id}
                          value={value}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="progress-tokens" className="pt-8">
        <SectionHeader
          title="Progress Tokens"
          description="Progress uses existing Banhaten color, radius, spacing, and typography tokens without adding component-only color values."
        />
        <div className="mt-5 rounded-md border border-border bg-card p-4">
          <TokenReadout
            rows={progressTokenNames.map((token) => [token, tokens[token] || "-"])}
          />
        </div>
      </section>
    </>
  )
}

function getLabelText(direction: Direction) {
  return direction === "rtl" ? "\u0639\u0646\u0648\u0627\u0646" : "Label"
}

function getOptionalText(direction: Direction) {
  return direction === "rtl" ? "\u0028\u0627\u062e\u062a\u064a\u0627\u0631\u064a\u0029" : "(Optional)"
}

function getHelperText(direction: Direction) {
  return direction === "rtl"
    ? "\u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0633\u0627\u0639\u062f"
    : "Helper text"
}
