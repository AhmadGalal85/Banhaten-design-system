import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Slider,
  type SliderIndicator,
  type SliderSize,
  type SliderTone,
  type SliderVariant,
} from "@/components/ui/slider"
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
import {
  sliderIndicators,
  sliderSizes,
  sliderTokenNames,
  sliderTones,
  sliderValueModes,
  sliderVariants,
  type SliderValueMode,
} from "./shared/specs"

const sliderDocNavItems = [
  { label: "Preview", href: "#slider-preview" },
  { label: "Installation", href: "#slider-installation" },
  { label: "Usage", href: "#slider-usage" },
  { label: "Examples", href: "#slider-examples" },
  { label: "Composition", href: "#slider-composition" },
  { label: "API Reference", href: "#slider-api" },
  { label: "Inspector", href: "#slider-inspector" },
  { label: "Visual Reference", href: "#slider-matrix" },
] satisfies DocsAnchorNavItem[]

const sliderInstallCode = `npx banhaten add slider`

const sliderImportCode = `import { Slider } from "@/components/ui/slider"`

const sliderUsageCode = `import { Slider } from "@/components/ui/slider"

export function Example() {
  return (
    <Slider
      aria-label="Budget amount"
      defaultValue={[40]}
      indicator="upper-tooltip"
    />
  )
}`

const sliderPreviewCode = `import { Slider } from "@/components/ui/slider"

export function SliderPreview() {
  return (
    <div className="grid gap-8">
      <Slider
        aria-label="Budget amount"
        defaultValue={[40]}
        indicator="upper-tooltip"
      />
      <Slider
        aria-label="Savings range"
        ariaLabels={["Minimum savings", "Maximum savings"]}
        defaultValue={[25, 75]}
        indicator="lower-text"
        minStepsBetweenThumbs={4}
      />
    </div>
  )
}`

const sliderIndicatorExampleCode = `<div className="grid gap-8">
  <Slider aria-label="Only line" defaultValue={[40]} />
  <Slider aria-label="Lower text" defaultValue={[40]} indicator="lower-text" />
  <Slider aria-label="Upper text" defaultValue={[40]} indicator="upper-text" />
  <Slider aria-label="Lower tooltip" defaultValue={[40]} indicator="lower-tooltip" />
  <Slider aria-label="Upper tooltip" defaultValue={[40]} indicator="upper-tooltip" />
</div>`

const sliderRangeExampleCode = `<Slider
  aria-label="Savings range"
  ariaLabels={["Minimum savings", "Maximum savings"]}
  defaultValue={[25, 75]}
  indicator="lower-text"
  minStepsBetweenThumbs={4}
/>`

const sliderToneExampleCode = `<div className="grid gap-8">
  <Slider aria-label="Brand slider" defaultValue={[38]} indicator="upper-text" />
  <Slider aria-label="Success slider" defaultValue={[52]} indicator="upper-text" tone="success" />
  <Slider aria-label="Danger slider" defaultValue={[64]} indicator="upper-text" tone="danger" />
</div>`

const sliderLayoutExampleCode = `<div className="grid gap-8">
  <div dir="rtl">
    <Slider
      aria-label="RTL range slider"
      ariaLabels={["RTL minimum", "RTL maximum"]}
      defaultValue={[20, 68]}
      indicator="upper-tooltip"
    />
  </div>
  <Slider aria-label="Disabled slider" defaultValue={[35]} disabled indicator="lower-text" />
</div>`

const sliderCompositionCode = `function BudgetRangeControl() {
  const [value, setValue] = React.useState([25, 75])

  return (
    <Slider
      aria-label="Budget range"
      ariaLabels={["Minimum budget", "Maximum budget"]}
      ariaValueText={(value) => value + " percent"}
      indicator="upper-tooltip"
      minStepsBetweenThumbs={4}
      onValueChange={setValue}
      thumbLabel={(value) => value + "%"}
      value={value}
    />
  )
}`

const sliderPropRows = [
  {
    name: "variant",
    type: "SliderVariant",
    defaultValue: "default",
    description: "Switches between the Figma default rail and the larger pill treatment.",
  },
  {
    name: "size",
    type: "SliderSize",
    defaultValue: "default",
    description: "Controls track, thumb, and ring geometry through slider aliases.",
  },
  {
    name: "tone",
    type: "SliderTone",
    defaultValue: "brand",
    description: "Maps the active range and thumb center to semantic brand or status colors.",
  },
  {
    name: "indicator",
    type: "SliderIndicator",
    defaultValue: "none",
    description: "Shows Figma text or tooltip indicators above or below each thumb.",
  },
  {
    name: "defaultValue",
    type: "number[]",
    defaultValue: "[min]",
    description: "Initial uncontrolled value. Pass one value for single-node and two values for range.",
  },
  {
    name: "value",
    type: "number[]",
    defaultValue: "-",
    description: "Controlled value array for one or more thumbs.",
  },
  {
    name: "ariaLabels",
    type: "string[]",
    defaultValue: "-",
    description: "Per-thumb accessible labels. Use this for range sliders.",
  },
  {
    name: "ariaValueText",
    type: "string | string[] | function",
    defaultValue: "-",
    description: "Formats the value announced by assistive technology.",
  },
  {
    name: "thumbLabel",
    type: "ReactNode | function",
    defaultValue: "-",
    description: "Custom label content for indicators or the pill thumb.",
  },
  {
    name: "thumbLabels",
    type: "ReactNode[]",
    defaultValue: "-",
    description: "Per-thumb custom indicator or pill label content.",
  },
  {
    name: "showTicks",
    type: "boolean",
    defaultValue: "false",
    description: "Adds decorative tick dots inside the track.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Uses Radix disabled behavior and tokenized disabled styling.",
  },
]

const sliderRtlRows = [
  {
    name: 'dir="rtl"',
    type: "HTML attribute",
    defaultValue: "inherited",
    description: "Radix Slider mirrors value direction and keyboard behavior from the inherited direction.",
  },
  {
    name: "ariaLabels",
    type: "string[]",
    defaultValue: "-",
    description: "Keep thumb labels explicit because visual order changes in range sliders.",
  },
  {
    name: "indicator",
    type: "SliderIndicator",
    defaultValue: "none",
    description: "Text and tooltip indicators stay centered on their thumb in both LTR and RTL.",
  },
]

const singleProgressValues = [0, 20, 40, 60, 80, 100]

const rangeProgressValues = [
  [0, 25],
  [0, 50],
  [0, 75],
  [0, 100],
  [25, 50],
  [25, 75],
  [25, 100],
  [50, 75],
  [50, 100],
  [75, 100],
]

export function SliderPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="slider" className="pb-8">
      <ComponentPageHeader
        title="Slider"
        description="Figma-matched Radix Slider primitive for single and double-node values, upper and lower text indicators, tooltip indicators, RTL, disabled states, tone variants, and the larger pill control."
      />

      <div className="-mt-4 mb-8 flex flex-wrap gap-2">
        <SummaryChip label="Value Modes" value={String(sliderValueModes.length)} />
        <SummaryChip label="Indicators" value={String(sliderIndicators.length)} />
        <SummaryChip label="Sizes" value={String(sliderSizes.length)} />
        <SummaryChip label="RTL" value="Ready" tone="success" />
        <SummaryChip label="Figma" value="Matched" tone="neutral" />
      </div>

      <DocsAnchorNav items={sliderDocNavItems} />

      <SliderDocsPreview />
      <SliderInstallationDocs />
      <SliderUsageDocs />
      <SliderExamplesDocs />
      <SliderCompositionDocs />
      <SliderApiReference />
      <SliderZoomInspector direction={direction} tokens={tokens} />
      <SliderVisualReference />
      <SliderRtlExamples />
      <SliderTokenReference tokens={tokens} />
    </section>
  )
}

function SliderDocsPreview() {
  return (
    <DocsSection
      id="slider-preview"
      title="Preview"
      description="Single-node and double-node slider compositions are shown first with the production snippet beside the rendered component."
    >
      <DocsExampleCard
        id="slider-main-example"
        title="Default Slider Set"
        description="Upper tooltip for a single value and lower text indicators for a range."
        code={sliderPreviewCode}
        defaultView="preview"
      >
        <div className="grid w-full max-w-md gap-10">
          <Slider
            aria-label="Budget amount"
            defaultValue={[40]}
            indicator="upper-tooltip"
          />
          <Slider
            aria-label="Savings range"
            ariaLabels={["Minimum savings", "Maximum savings"]}
            defaultValue={[25, 75]}
            indicator="lower-text"
            minStepsBetweenThumbs={4}
          />
        </div>
      </DocsExampleCard>
    </DocsSection>
  )
}

function SliderInstallationDocs() {
  return (
    <DocsSection
      id="slider-installation"
      title="Installation"
      description="Install the registry item and import Slider from your UI folder."
    >
      <div className="grid gap-4">
        <DocsCodePanel title="CLI" code={sliderInstallCode} language="bash" />
        <DocsCodePanel title="Imports" code={sliderImportCode} />
      </div>
    </DocsSection>
  )
}

function SliderUsageDocs() {
  return (
    <DocsSection
      id="slider-usage"
      title="Usage"
      description="Render Slider with Radix value props plus Banhaten size, tone, variant, and indicator props."
    >
      <DocsCodePanel title="Basic Usage" code={sliderUsageCode} />
    </DocsSection>
  )
}

function SliderExamplesDocs() {
  return (
    <DocsSection
      id="slider-examples"
      title="Examples"
      description="Use the same primitive for only-line, text indicator, tooltip indicator, range, status tone, disabled, and RTL compositions."
    >
      <div className="grid gap-5">
        <DocsExampleCard
          id="slider-example-indicators"
          title="Single Node Indicators"
          description="The five Figma single-node types map to the indicator prop."
          code={sliderIndicatorExampleCode}
        >
          <div className="grid w-full max-w-md gap-10">
            {sliderIndicators.map((indicator) => (
              <Slider
                aria-label={`${indicator.label} slider`}
                defaultValue={[40]}
                indicator={indicator.id}
                key={indicator.id}
              />
            ))}
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="slider-example-range"
          title="Double Node Range"
          description="Two values render a range segment and one indicator per thumb."
          code={sliderRangeExampleCode}
        >
          <div className="w-full max-w-md">
            <Slider
              aria-label="Savings range"
              ariaLabels={["Minimum savings", "Maximum savings"]}
              defaultValue={[25, 75]}
              indicator="lower-text"
              minStepsBetweenThumbs={4}
            />
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="slider-example-tones"
          title="Tones"
          description="The active segment and thumb center resolve through semantic color aliases."
          code={sliderToneExampleCode}
        >
          <div className="grid w-full max-w-md gap-10">
            <Slider aria-label="Brand slider" defaultValue={[38]} indicator="upper-text" />
            <Slider
              aria-label="Success slider"
              defaultValue={[52]}
              indicator="upper-text"
              tone="success"
            />
            <Slider
              aria-label="Danger slider"
              defaultValue={[64]}
              indicator="upper-text"
              tone="danger"
            />
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="slider-example-layouts"
          title="RTL And Disabled"
          description="Direction is inherited, while disabled state uses Radix behavior and tokenized opacity."
          code={sliderLayoutExampleCode}
        >
          <div className="grid w-full max-w-md gap-10">
            <div dir="rtl">
              <Slider
                aria-label="RTL range slider"
                ariaLabels={["RTL minimum", "RTL maximum"]}
                defaultValue={[20, 68]}
                indicator="upper-tooltip"
              />
            </div>
            <Slider
              aria-label="Disabled slider"
              defaultValue={[35]}
              disabled
              indicator="lower-text"
            />
          </div>
        </DocsExampleCard>
      </div>
    </DocsSection>
  )
}

function SliderCompositionDocs() {
  return (
    <DocsSection
      id="slider-composition"
      title="Composition"
      description="Slider keeps value state in application code, while labels and accessible value text can be formatted separately."
    >
      <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="min-w-0 rounded-lg border border-border bg-background p-4">
          <h3 className="text-sm font-semibold">Pattern Notes</h3>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted-foreground">
            <li>Use one value for a single-node slider and two values for a range slider.</li>
            <li>Use ariaLabels for range thumbs so each handle has a stable accessible name.</li>
            <li>Use thumbLabel or thumbLabels when visible indicator text needs product formatting.</li>
          </ul>
        </div>

        <DocsExampleCard
          id="slider-composition-example"
          title="Controlled Range"
          description="A controlled range with tooltip indicators and formatted value text."
          code={sliderCompositionCode}
        >
          <BudgetRangeComposition />
        </DocsExampleCard>
      </div>
    </DocsSection>
  )
}

function BudgetRangeComposition() {
  const [value, setValue] = React.useState([25, 75])

  return (
    <div className="w-full max-w-md">
      <Slider
        aria-label="Budget range"
        ariaLabels={["Minimum budget", "Maximum budget"]}
        ariaValueText={(currentValue) => `${currentValue} percent`}
        indicator="upper-tooltip"
        minStepsBetweenThumbs={4}
        onValueChange={setValue}
        thumbLabel={(currentValue) => `${currentValue}%`}
        value={value}
      />
    </div>
  )
}

function SliderApiReference() {
  return (
    <DocsSection
      id="slider-api"
      title="API Reference"
      description="Reference for props, variants, indicators, value modes, RTL behavior, and data slots."
    >
      <div className="grid gap-6">
        <ApiTable rows={sliderPropRows} />

        <div>
          <h3 className="text-lg font-semibold tracking-normal">
            Indicator Values
          </h3>
          <DocsDataTable
            columns={[
              {
                id: "id",
                header: "Prop Value",
                render: (row) => <InlineCode>{row.id}</InlineCode>,
              },
              {
                id: "figmaName",
                header: "Figma Name",
                render: (row) => row.figmaName,
              },
              {
                id: "label",
                header: "Label",
                render: (row) => row.label,
              },
            ]}
            getRowKey={(row) => row.id}
            rows={sliderIndicators}
          />
        </div>

        <div>
          <h3 id="slider-rtl-api" className="text-lg font-semibold tracking-normal">
            RTL Behavior
          </h3>
          <DocsDataTable
            columns={[
              {
                id: "name",
                header: "Name",
                render: (row) => <InlineCode>{row.name}</InlineCode>,
              },
              {
                id: "type",
                header: "Type",
                render: (row) => <InlineCode>{row.type}</InlineCode>,
              },
              {
                id: "defaultValue",
                header: "Default",
                render: (row) => row.defaultValue,
              },
              {
                id: "description",
                header: "Description",
                cellClassName: "leading-6 text-muted-foreground",
                render: (row) => row.description,
              },
            ]}
            getRowKey={(row) => row.name}
            rows={sliderRtlRows}
          />
        </div>
      </div>
    </DocsSection>
  )
}

type SliderInspectorMode = SliderValueMode | "pill" | "vertical"

function SliderZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [mode, setMode] = React.useState<SliderInspectorMode>("single")
  const [tone, setTone] = React.useState<SliderTone>("brand")
  const [size, setSize] = React.useState<SliderSize>("default")
  const [variant, setVariant] = React.useState<SliderVariant>("default")
  const [indicator, setIndicator] =
    React.useState<SliderIndicator>("upper-tooltip")
  const [disabled, setDisabled] = React.useState(false)
  const [showTicks, setShowTicks] = React.useState(false)
  const [previewDirection, setPreviewDirection] =
    React.useState<Direction>(direction)
  const [zoom, setZoom] = React.useState(1.7)
  const [value, setValue] = React.useState(() => getModeValues(mode))

  React.useEffect(() => {
    setValue(getModeValues(mode))
    setVariant(mode === "pill" ? "pill" : "default")
    setShowTicks(mode === "pill")
    setIndicator(mode === "range" ? "lower-text" : mode === "pill" ? "none" : "upper-tooltip")
    setTone("brand")
  }, [mode])

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  const orientation = mode === "vertical" ? "vertical" : "horizontal"
  const selectedModeLabel = getModeLabel(mode)
  const renderedVariant = orientation === "vertical" ? "default" : variant

  return (
    <ComponentInspector
      id="slider-inspector"
      description="Inspect one slider at a larger scale, including value mode, indicator, tone, size, variant, direction, disabled state, ticks, geometry, and focus tokens."
      canvasTitle="Slider Canvas"
      canvasSummary={`${selectedModeLabel} / ${indicator} / ${previewDirection.toUpperCase()}`}
      selectedNode="Slider"
      controls={
        <>
          <ControlGroup label="Mode">
            {(["single", "range", "multi", "pill", "vertical"] as SliderInspectorMode[]).map(
              (item) => (
                <Button
                  key={item}
                  type="button"
                  variant={mode === item ? "default" : "outline"}
                  size="sm"
                  onClick={() => setMode(item)}
                >
                  {getModeLabel(item)}
                </Button>
              )
            )}
          </ControlGroup>

          <ControlGroup label="Indicator">
            {sliderIndicators.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={indicator === item.id ? "default" : "outline"}
                size="sm"
                disabled={renderedVariant === "pill"}
                onClick={() => setIndicator(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Tone">
            {sliderTones.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={tone === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setTone(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Size">
            {sliderSizes.map((item) => (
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

          <ControlGroup label="Variant">
            {sliderVariants.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={renderedVariant === item.id ? "default" : "outline"}
                size="sm"
                disabled={mode === "vertical"}
                onClick={() => setVariant(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Options">
            <Button
              type="button"
              variant={showTicks ? "default" : "outline"}
              size="sm"
              disabled={mode === "vertical"}
              onClick={() => setShowTicks((current) => !current)}
            >
              Ticks
            </Button>
            <Button
              type="button"
              variant={disabled ? "default" : "outline"}
              size="sm"
              onClick={() => setDisabled((current) => !current)}
            >
              Disabled
            </Button>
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

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={3} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Mode", selectedModeLabel],
                ["Value", value.join(", ")],
                ["Indicator", indicator],
                ["Tone", tone],
                ["Variant", renderedVariant],
                ["Size", size],
                ["Direction", previewDirection.toUpperCase()],
                ["Disabled", disabled ? "True" : "False"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Width", tokens["--bh-slider-width"] || "-"],
                ["Track", tokens["--bh-slider-track-size-md"] || "-"],
                ["Thumb", tokens["--bh-slider-thumb-size-md"] || "-"],
                ["Thumb ring", tokens["--bh-slider-thumb-ring-width-md"] || "-"],
                ["Indicator gap", tokens["--bh-slider-indicator-gap"] || "-"],
                ["Radius", tokens["--bh-slider-track-radius"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Effects">
            <InspectorPropertyRows
              rows={[
                ["Thumb shadow", tokens["--shadow-slider-thumb"] || "-"],
                ["Focus shadow", tokens["--shadow-slider-thumb-focus"] || "-"],
                ["Tooltip shadow", tokens["--shadow-slider-tooltip"] || "-"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        direction={previewDirection}
        baseWidth={orientation === "vertical" ? 140 : 560}
        baseHeight={orientation === "vertical" ? 240 : 180}
      >
        <div
          className="flex min-h-full items-center justify-center"
          dir={previewDirection}
        >
          <Slider
            aria-label="Inspect slider"
            ariaLabels={value.map((_, index) => `Inspect slider thumb ${index + 1}`)}
            disabled={disabled}
            indicator={indicator}
            max={100}
            min={0}
            onValueChange={setValue}
            orientation={orientation}
            showTicks={showTicks && orientation === "horizontal"}
            size={size}
            tone={tone}
            value={value}
            variant={renderedVariant}
          />
        </div>
      </ZoomStage>
    </ComponentInspector>
  )
}

function SliderVisualReference() {
  return (
    <section id="slider-matrix" className="border-b border-border py-8">
      <SectionHeader
        title="Visual Reference"
        description="Figma single-node and double-node combinations rendered with the installed component as the source of truth."
      />
      <div className="mt-5 grid gap-6">
        <SingleNodeMatrix />
        <DoubleNodeMatrix />
      </div>
    </section>
  )
}

function SingleNodeMatrix() {
  return (
    <MatrixPanel
      title="Single Node Slider"
      description="Progress values from 0% to 100% across the five Figma indicator types."
    >
      <div className="grid min-w-[1840px] grid-cols-[9rem_repeat(5,minmax(20rem,1fr))] gap-px bg-border text-sm">
        <MatrixHeader>Progress</MatrixHeader>
        {sliderIndicators.map((indicator) => (
          <MatrixHeader key={indicator.id}>{indicator.label}</MatrixHeader>
        ))}
        {singleProgressValues.map((progress) => (
          <React.Fragment key={progress}>
            <MatrixLabel>{progress}%</MatrixLabel>
            {sliderIndicators.map((indicator) => (
              <MatrixCell key={`${progress}-${indicator.id}`}>
                <Slider
                  aria-label={`${indicator.label} ${progress}% slider`}
                  defaultValue={[progress]}
                  indicator={indicator.id}
                />
              </MatrixCell>
            ))}
          </React.Fragment>
        ))}
      </div>
    </MatrixPanel>
  )
}

function DoubleNodeMatrix() {
  return (
    <MatrixPanel
      title="Double Node Slider"
      description="Range pairs from the Figma matrix across the same indicator types."
    >
      <div className="grid min-w-[1840px] grid-cols-[9rem_repeat(5,minmax(20rem,1fr))] gap-px bg-border text-sm">
        <MatrixHeader>Range</MatrixHeader>
        {sliderIndicators.map((indicator) => (
          <MatrixHeader key={indicator.id}>{indicator.label}</MatrixHeader>
        ))}
        {rangeProgressValues.map(([start, end]) => (
          <React.Fragment key={`${start}-${end}`}>
            <MatrixLabel>
              {start}% to {end}%
            </MatrixLabel>
            {sliderIndicators.map((indicator) => (
              <MatrixCell key={`${start}-${end}-${indicator.id}`}>
                <Slider
                  aria-label={`${indicator.label} ${start}% to ${end}% range`}
                  ariaLabels={["Start node", "End node"]}
                  defaultValue={[start, end]}
                  indicator={indicator.id}
                  minStepsBetweenThumbs={4}
                />
              </MatrixCell>
            ))}
          </React.Fragment>
        ))}
      </div>
    </MatrixPanel>
  )
}

function MatrixPanel({
  children,
  description,
  title,
}: {
  children: React.ReactNode
  description: string
  title: string
}) {
  return (
    <article className="overflow-hidden rounded-lg border border-border bg-background">
      <div className="border-b border-border px-4 py-3">
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </div>
      <div className="overflow-x-auto">{children}</div>
    </article>
  )
}

function MatrixHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-card px-3 py-2 text-sm font-medium">
      {children}
    </div>
  )
}

function MatrixLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center bg-card px-3 py-5 text-sm font-medium">
      {children}
    </div>
  )
}

function MatrixCell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-28 items-center justify-center bg-background px-4 py-8">
      {children}
    </div>
  )
}

function SliderRtlExamples() {
  return (
    <section id="slider-rtl" className="border-b border-border py-8">
      <SectionHeader
        title="RTL"
        description="The same component inherits document direction and keeps indicators centered on their owning thumb."
      />
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <PreviewCard label="LTR" meta="single / upper tooltip">
          <Slider
            aria-label="LTR slider"
            defaultValue={[40]}
            indicator="upper-tooltip"
          />
        </PreviewCard>
        <PreviewCard label="RTL" meta="range / upper tooltip">
          <div dir="rtl">
            <Slider
              aria-label="RTL slider"
              ariaLabels={["RTL start", "RTL end"]}
              defaultValue={[25, 75]}
              indicator="upper-tooltip"
            />
          </div>
        </PreviewCard>
      </div>
    </section>
  )
}

function SliderTokenReference({ tokens }: { tokens: Record<string, string> }) {
  return (
    <section id="slider-tokens" className="pt-8">
      <SectionHeader
        title="Slider Tokens"
        description="Component aliases and resolved design-system tokens used by Slider."
      />
      <div className="mt-5 rounded-md border border-border bg-card p-4">
        <div className="grid gap-2 text-xs md:grid-cols-2">
          {sliderTokenNames.map((token) => (
            <div
              key={token}
              className="grid grid-cols-[14rem_minmax(0,1fr)] gap-3"
            >
              <span className="font-medium">{token}</span>
              <span
                className="truncate text-muted-foreground"
                title={tokens[token]}
              >
                {tokens[token] || "-"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PreviewCard({
  children,
  label,
  meta,
}: {
  children: React.ReactNode
  label: string
  meta: string
}) {
  return (
    <article className="rounded-md border border-border bg-card p-4">
      <div className="mb-6 flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold">{label}</h3>
        <span className="text-xs text-muted-foreground">{meta}</span>
      </div>
      <div className="flex min-h-28 items-center justify-center">{children}</div>
    </article>
  )
}

function getModeValues(mode: SliderInspectorMode) {
  if (mode === "range") return [25, 75]
  if (mode === "multi") return [18, 48, 82]
  if (mode === "vertical") return [60]
  if (mode === "pill") return [28]
  return [40]
}

function getModeLabel(mode: SliderInspectorMode) {
  if (mode === "multi") return "Multi"
  return mode.charAt(0).toUpperCase() + mode.slice(1)
}
