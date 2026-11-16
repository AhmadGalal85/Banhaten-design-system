import * as React from "react"

import {
  Scrubber,
  Slider,
  SteppedSlider,
  type SliderIndicator,
  type SliderSize,
  type SliderVariant,
} from "@/components/ui/slider"
import {
  ComponentDocPage,
  type DocAlternative,
} from "./shared/component-doc-page"
import { type Direction } from "./shared/inspector"
import {
  sliderIndicators,
  sliderSizes,
  sliderTones,
  sliderVariants,
} from "./shared/specs"

const baseCode = `import { Slider } from "@/components/ui/slider"

export function SliderBase() {
  return <Slider aria-label="Budget amount" defaultValue={[40]} />
}`

const defaultSetCode = `<div className="grid gap-10">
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
</div>`

const indicatorsCode = `<div className="grid gap-10">
  <Slider aria-label="Only Line slider" defaultValue={[40]} indicator="none" />
  <Slider aria-label="Lower Text slider" defaultValue={[40]} indicator="lower-text" />
  <Slider aria-label="Upper Text slider" defaultValue={[40]} indicator="upper-text" />
  <Slider aria-label="Lower Tooltip slider" defaultValue={[40]} indicator="lower-tooltip" />
  <Slider aria-label="Upper Tooltip slider" defaultValue={[40]} indicator="upper-tooltip" />
</div>`

const rangeCode = `<Slider
  aria-label="Savings range"
  ariaLabels={["Minimum savings", "Maximum savings"]}
  defaultValue={[25, 75]}
  indicator="lower-text"
  minStepsBetweenThumbs={4}
/>`

const multiThumbCode = `<Slider
  aria-label="Allocation bands"
  ariaLabels={["First band", "Second band", "Third band"]}
  defaultValue={[18, 48, 82]}
  indicator="upper-text"
  minStepsBetweenThumbs={4}
/>`

const tonesCode = `<div className="grid gap-10">
  <Slider aria-label="Brand slider" defaultValue={[38]} indicator="upper-text" tone="brand" />
  <Slider aria-label="Neutral slider" defaultValue={[45]} indicator="upper-text" tone="neutral" />
  <Slider aria-label="Success slider" defaultValue={[52]} indicator="upper-text" tone="success" />
  <Slider aria-label="Warning slider" defaultValue={[58]} indicator="upper-text" tone="warning" />
  <Slider aria-label="Danger slider" defaultValue={[64]} indicator="upper-text" tone="danger" />
</div>`

const sizesCode = `<div className="grid gap-10">
  <Slider aria-label="Small slider" defaultValue={[40]} indicator="upper-text" size="sm" />
  <Slider aria-label="Default slider" defaultValue={[40]} indicator="upper-text" size="default" />
  <Slider aria-label="Large slider" defaultValue={[40]} indicator="upper-text" size="lg" />
</div>`

const variantsCode = `<div className="grid gap-10">
  <Slider aria-label="Default variant" defaultValue={[40]} indicator="upper-text" />
  <Slider
    aria-label="Pill variant"
    defaultValue={[28]}
    thumbLabel={(value) => value + "%"}
    variant="pill"
  />
</div>`

const ticksCode = `<div className="grid gap-10">
  <Slider aria-label="Ticked slider" defaultValue={[40]} indicator="upper-text" showTicks />
  <Slider
    aria-label="Ticked range"
    ariaLabels={["Minimum", "Maximum"]}
    defaultValue={[20, 80]}
    indicator="lower-text"
    showTicks
    tickCount={12}
  />
</div>`

const orientationCode = `<div className="flex h-44 items-center">
  <Slider
    aria-label="Risk tolerance"
    className="h-40"
    defaultValue={[60]}
    orientation="vertical"
    tone="warning"
  />
</div>`

const statesCode = `<div className="grid gap-10">
  <Slider aria-label="Disabled slider" defaultValue={[35]} disabled indicator="lower-text" />
  <Slider
    aria-label="Disabled range"
    ariaLabels={["Minimum", "Maximum"]}
    defaultValue={[25, 70]}
    disabled
    indicator="upper-tooltip"
  />
  <Slider
    aria-label="Disabled pill"
    defaultValue={[28]}
    disabled
    thumbLabel={(value) => value + "%"}
    variant="pill"
  />
</div>`

const stepCode = `<Slider
  aria-label="Room temperature"
  ariaValueText={(value) => value + " degrees"}
  defaultValue={[22]}
  indicator="upper-tooltip"
  max={30}
  min={16}
  step={0.5}
  thumbLabel={(value) => value + "°"}
/>`

const controlledCode = `function BudgetRangeControl() {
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

const singleMatrixCode = `{[0, 20, 40, 60, 80, 100].map((progress) =>
  ["none", "lower-text", "upper-text", "lower-tooltip", "upper-tooltip"].map(
    (indicator) => (
      <Slider
        key={progress + "-" + indicator}
        aria-label={indicator + " " + progress + "% slider"}
        defaultValue={[progress]}
        indicator={indicator}
      />
    )
  )
)}`

const doubleMatrixCode = `{[[0, 25], [0, 50], [0, 75], [0, 100], [25, 50], [25, 75], [25, 100], [50, 75], [50, 100], [75, 100]].map(
  ([start, end]) =>
    ["none", "lower-text", "upper-text", "lower-tooltip", "upper-tooltip"].map(
      (indicator) => (
        <Slider
          key={start + "-" + end + "-" + indicator}
          aria-label={indicator + " " + start + "% to " + end + "% range"}
          ariaLabels={["Start node", "End node"]}
          defaultValue={[start, end]}
          indicator={indicator}
          minStepsBetweenThumbs={4}
        />
      )
    )
)}`

const rtlCode = `<div className="grid gap-4 md:grid-cols-2">
  <Slider aria-label="LTR slider" defaultValue={[40]} indicator="upper-tooltip" />
  <div dir="rtl">
    <Slider
      aria-label="نطاق الادخار"
      ariaLabels={["الحد الأدنى للادخار", "الحد الأقصى للادخار"]}
      defaultValue={[25, 75]}
      indicator="upper-tooltip"
      thumbLabel={(value) => value + "٪"}
    />
  </div>
</div>

<div dir="rtl" className="grid gap-10">
  <Slider
    aria-label="المبلغ المتاح"
    defaultValue={[40]}
    indicator="upper-tooltip"
    thumbLabel={(value) => value + "٪"}
  />
  <Slider
    aria-label="نطاق الميزانية"
    ariaLabels={["الحد الأدنى", "الحد الأقصى"]}
    defaultValue={[20, 68]}
    indicator="lower-text"
    minStepsBetweenThumbs={4}
  />
  <Slider
    aria-label="نسبة المخاطرة"
    defaultValue={[64]}
    indicator="upper-text"
    tone="danger"
  />
</div>`

const steppedCode = `const sugarLabels = ["No sugar", "A little sugar", "Medium sugar", "Sweet", "Extra sweet"]

<div className="grid gap-10">
  <SteppedSlider
    aria-label="Sugar level"
    ariaValueText={(step) => sugarLabels[step - 1]}
    defaultValue={3}
    endLabel="Sweet"
    markerStep={2}
    startLabel="Plain"
    steps={5}
  />
  <SteppedSlider aria-label="Cup size" defaultValue={2} showGrip steps={3} />
  <SteppedSlider aria-label="Disabled sugar level" defaultValue={4} disabled steps={6} />
  <div dir="rtl">
    <SteppedSlider
      aria-label="مستوى السكر"
      defaultValue={3}
      endLabel="زيادة"
      markerStep={2}
      startLabel="سادة"
      steps={5}
    />
  </div>
</div>`

const scrubberCode = `<div className="grid gap-6">
  <Scrubber defaultValue={50} label="Brightness" />
  <Scrubber defaultValue={65} label="Volume" tone="brand" />
  <Scrubber defaultValue={30} label="Contrast" size="sm" />
  <Scrubber
    defaultValue={4}
    formatValue={(value) => value + "s"}
    label="Delay"
    max={10}
  />
  <Scrubber defaultValue={40} disabled label="Saturation" />
  <div dir="rtl">
    <Scrubber defaultValue={25} label="السطوع" formatValue={(value) => value + "٪"} />
  </div>
</div>`

const sugarLabels = [
  "No sugar",
  "A little sugar",
  "Medium sugar",
  "Sweet",
  "Extra sweet",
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
    <ComponentDocPage
      componentId="slider"
      title="Slider"
      description="Figma-matched Radix Slider primitive: single, range, and multi-thumb values, five indicator types, three sizes, five tones, the larger pill control, ticks, vertical orientation, disabled state, and RTL."
      tokens={tokens}
      base={{
        children: (
          <div className="w-full max-w-md">
            <Slider aria-label="Budget amount" defaultValue={[40]} />
          </div>
        ),
        code: baseCode,
        description:
          "A single-node horizontal slider with no indicator, tone, size, or variant applied. Every alternative below adds one axis of variation to this component.",
      }}
      anatomy={{
        description:
          "The rail is measured from the live slider. Sizes swap the track size, thumb size, and thumb ring aliases; the pill variant replaces the track height and radius with the pill tokens.",
        measureSelector: "[data-slot=slider-track]",
        options: [
          {
            id: "size",
            label: "Size",
            values: sliderSizes.map((size) => ({
              id: size.id,
              label: size.id,
            })),
          },
          {
            id: "variant",
            label: "Variant",
            values: sliderVariants.map((variant) => ({
              id: variant.id,
              label: variant.label,
            })),
          },
          {
            id: "indicator",
            label: "Indicator",
            values: sliderIndicators.map((indicator) => ({
              id: indicator.id,
              label: indicator.label,
            })),
          },
        ],
        render: (selection) => (
          <Slider
            aria-label="Slider"
            defaultValue={[40]}
            indicator={selection.indicator as SliderIndicator}
            size={selection.size as SliderSize}
            thumbLabel={selection.variant === "pill" ? "40%" : undefined}
            variant={selection.variant as SliderVariant}
          />
        ),
      }}
      alternatives={sliderAlternatives}
    />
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
    <article className="min-w-0 overflow-hidden rounded-lg border border-border bg-background">
      <div className="border-b border-border px-4 py-3">
        <h4 className="text-sm font-semibold">{title}</h4>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </div>
      <div className="overflow-x-auto">{children}</div>
    </article>
  )
}

function MatrixHeader({ children }: { children: React.ReactNode }) {
  return <div className="bg-card px-3 py-2 text-sm font-medium">{children}</div>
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
    <article className="min-w-0 rounded-md border border-border bg-card p-4">
      <div className="mb-6 flex items-center justify-between gap-3">
        <h4 className="text-sm font-semibold">{label}</h4>
        <span className="text-xs text-muted-foreground">{meta}</span>
      </div>
      <div className="flex min-h-28 items-center justify-center">{children}</div>
    </article>
  )
}

const sliderAlternatives: DocAlternative[] = [
  {
    id: "default-set",
    title: "Default slider set",
    description:
      "The canonical pairing: an upper tooltip for a single value and lower text indicators for a range.",
    code: defaultSetCode,
    children: (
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
    ),
  },
  {
    id: "indicators",
    title: "Indicators",
    description:
      "The five Figma single-node types map to the indicator prop: only line, lower and upper text, lower and upper tooltip.",
    code: indicatorsCode,
    children: (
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
    ),
  },
  {
    id: "range",
    title: "Double node range",
    description:
      "Two values render a filled range segment and one indicator per thumb, with a minimum step gap between handles.",
    code: rangeCode,
    children: (
      <div className="w-full max-w-md">
        <Slider
          aria-label="Savings range"
          ariaLabels={["Minimum savings", "Maximum savings"]}
          defaultValue={[25, 75]}
          indicator="lower-text"
          minStepsBetweenThumbs={4}
        />
      </div>
    ),
  },
  {
    id: "multi-thumb",
    title: "Multi-thumb",
    description:
      "More than two values keep working: every thumb gets its own accessible label and its own indicator.",
    code: multiThumbCode,
    children: (
      <div className="w-full max-w-md">
        <Slider
          aria-label="Allocation bands"
          ariaLabels={["First band", "Second band", "Third band"]}
          defaultValue={[18, 48, 82]}
          indicator="upper-text"
          minStepsBetweenThumbs={4}
        />
      </div>
    ),
  },
  {
    id: "stepped",
    title: "Stepped slider",
    description:
      "A fixed set of steps on a 24px track with a notch thumb, a mark for each step, and optional end labels. markerStep draws one mark as a dash for a default or recommended step. Values run from 1 to steps.",
    code: steppedCode,
    children: (
      <div className="grid w-full max-w-md justify-items-start gap-10">
        <SteppedSlider
          aria-label="Sugar level"
          ariaValueText={(step) => sugarLabels[step - 1]}
          defaultValue={3}
          endLabel="Sweet"
          markerStep={2}
          startLabel="Plain"
          steps={5}
        />
        <SteppedSlider aria-label="Cup size" defaultValue={2} showGrip steps={3} />
        <SteppedSlider
          aria-label="Disabled sugar level"
          defaultValue={4}
          disabled
          steps={6}
        />
        <div dir="rtl">
          <SteppedSlider
            aria-label="مستوى السكر"
            defaultValue={3}
            endLabel="زيادة"
            markerStep={2}
            startLabel="سادة"
            steps={5}
          />
        </div>
      </div>
    ),
  },
  {
    id: "scrubber",
    title: "Scrubber",
    description:
      "A compact bar for adjusting one value in place: the label and value sit inside, the fill grows from the start, and a thin handle marks the value. Hover darkens the fill; pressing widens the handle. Neutral and brand tones, md (32px) and sm (28px).",
    code: scrubberCode,
    children: (
      <div className="grid w-full max-w-md justify-items-start gap-6">
        <Scrubber defaultValue={50} label="Brightness" />
        <Scrubber defaultValue={65} label="Volume" tone="brand" />
        <Scrubber defaultValue={30} label="Contrast" size="sm" />
        <Scrubber
          defaultValue={4}
          formatValue={(value) => `${value}s`}
          label="Delay"
          max={10}
        />
        <Scrubber defaultValue={40} disabled label="Saturation" />
        <div dir="rtl">
          <Scrubber
            defaultValue={25}
            formatValue={(value) => `${value}٪`}
            label="السطوع"
          />
        </div>
      </div>
    ),
  },
  {
    id: "tones",
    title: "Tones",
    description:
      "The active segment, thumb center, and pill surface resolve through semantic color aliases for brand, neutral, success, warning, and danger.",
    code: tonesCode,
    children: (
      <div className="grid w-full max-w-md gap-10">
        {sliderTones.map((tone, index) => (
          <Slider
            aria-label={`${tone.label} slider`}
            defaultValue={[38 + index * 6]}
            indicator="upper-text"
            key={tone.id}
            tone={tone.id}
          />
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Small, default, and large swap the track size, thumb size, and thumb ring width aliases; nothing else changes.",
    code: sizesCode,
    children: (
      <div className="grid w-full max-w-md gap-10">
        {sliderSizes.map((size) => (
          <Slider
            aria-label={`${size.label} slider`}
            defaultValue={[40]}
            indicator="upper-text"
            key={size.id}
            size={size.id}
          />
        ))}
      </div>
    ),
  },
  {
    id: "variants",
    title: "Variants",
    description:
      "The pill variant replaces the thin rail with the taller pill control, an inline thumb label, and a grip; the default variant keeps the Figma rail.",
    code: variantsCode,
    children: (
      <div className="grid w-full max-w-md gap-10">
        <Slider
          aria-label="Default variant"
          defaultValue={[40]}
          indicator="upper-text"
        />
        <Slider
          aria-label="Pill variant"
          defaultValue={[28]}
          thumbLabel={(currentValue) => `${currentValue}%`}
          variant="pill"
        />
      </div>
    ),
  },
  {
    id: "ticks",
    title: "Ticks",
    description:
      "Decorative tick dots sit inside the track and are hidden from assistive technology; tickCount controls the density.",
    code: ticksCode,
    children: (
      <div className="grid w-full max-w-md gap-10">
        <Slider
          aria-label="Ticked slider"
          defaultValue={[40]}
          indicator="upper-text"
          showTicks
        />
        <Slider
          aria-label="Ticked range"
          ariaLabels={["Minimum", "Maximum"]}
          defaultValue={[20, 80]}
          indicator="lower-text"
          showTicks
          tickCount={12}
        />
      </div>
    ),
  },
  {
    id: "orientation",
    title: "Vertical orientation",
    description:
      "Setting orientation to vertical flips the track and range to the block axis while keeping the same tokens.",
    code: orientationCode,
    children: (
      <div className="flex h-44 items-center">
        <Slider
          aria-label="Risk tolerance"
          className="h-40"
          defaultValue={[60]}
          orientation="vertical"
          tone="warning"
        />
      </div>
    ),
  },
  {
    id: "states",
    title: "Disabled",
    description:
      "Disabled uses Radix disabled behavior with the tokenized opacity, disabled thumb border, and disabled pill surface.",
    code: statesCode,
    children: (
      <div className="grid w-full max-w-md gap-10">
        <Slider
          aria-label="Disabled slider"
          defaultValue={[35]}
          disabled
          indicator="lower-text"
        />
        <Slider
          aria-label="Disabled range"
          ariaLabels={["Minimum", "Maximum"]}
          defaultValue={[25, 70]}
          disabled
          indicator="upper-tooltip"
        />
        <Slider
          aria-label="Disabled pill"
          defaultValue={[28]}
          disabled
          thumbLabel={(currentValue) => `${currentValue}%`}
          variant="pill"
        />
      </div>
    ),
  },
  {
    id: "min-max-step",
    title: "Custom range and step",
    description:
      "min, max, and step come straight from Radix, while thumbLabel and ariaValueText format the visible and announced values.",
    code: stepCode,
    children: (
      <div className="w-full max-w-md">
        <Slider
          aria-label="Room temperature"
          ariaValueText={(currentValue) => `${currentValue} degrees`}
          defaultValue={[22]}
          indicator="upper-tooltip"
          max={30}
          min={16}
          step={0.5}
          thumbLabel={(currentValue) => `${currentValue}°`}
        />
      </div>
    ),
  },
  {
    id: "controlled",
    title: "Controlled range",
    description:
      "Value state lives in application code; ariaLabels name each handle and ariaValueText formats what assistive technology announces.",
    code: controlledCode,
    children: <BudgetRangeComposition />,
  },
  {
    id: "single-node-matrix",
    title: "Single node matrix",
    description:
      "Progress values from 0% to 100% rendered across all five indicator types from the installed component.",
    code: singleMatrixCode,
    children: (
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
    ),
  },
  {
    id: "double-node-matrix",
    title: "Double node matrix",
    description:
      "The Figma range pairs rendered across the same five indicator types, so start and end offsets can be compared at a glance.",
    code: doubleMatrixCode,
    children: (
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
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Direction is inherited: Radix mirrors value direction and keyboard behavior, and indicators stay centered on their owning thumb with Arabic labels.",
    code: rtlCode,
    children: (
      <div className="grid w-full gap-6">
        <div className="grid gap-4 md:grid-cols-2">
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
                aria-label="نطاق الادخار"
                ariaLabels={["الحد الأدنى للادخار", "الحد الأقصى للادخار"]}
                defaultValue={[25, 75]}
                indicator="upper-tooltip"
                thumbLabel={(currentValue) => `${currentValue}٪`}
              />
            </div>
          </PreviewCard>
        </div>

        <div dir="rtl" className="grid w-full max-w-md gap-10">
          <Slider
            aria-label="المبلغ المتاح"
            defaultValue={[40]}
            indicator="upper-tooltip"
            thumbLabel={(currentValue) => `${currentValue}٪`}
          />
          <Slider
            aria-label="نطاق الميزانية"
            ariaLabels={["الحد الأدنى", "الحد الأقصى"]}
            defaultValue={[20, 68]}
            indicator="lower-text"
            minStepsBetweenThumbs={4}
          />
          <Slider
            aria-label="نسبة المخاطرة"
            defaultValue={[64]}
            indicator="upper-text"
            tone="danger"
          />
        </div>
      </div>
    ),
  },
]
