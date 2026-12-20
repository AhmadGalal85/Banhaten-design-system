import * as React from "react"

import {
  Scrubber,
  Slider,
  SteppedSlider,
  type SliderIndicator,
  type SliderSize,
} from "@/components/ui/slider"
import {
  ComponentDocPage,
  type DocAlternative,
} from "./shared/component-doc-page"
import { type Direction } from "./shared/inspector"
import {
  sliderIndicators,
  sliderSizes,
} from "./shared/specs"

const baseCode = `import { Slider } from "@/components/ui/slider"

export function SliderBase() {
  return (
    <div className="w-full max-w-md">
      <Slider aria-label="Budget amount" defaultValue={[40]} />
    </div>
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
  void direction

  return (
    <ComponentDocPage
      componentId="slider"
      title="Slider"
      description="Lets people pick a value or a range by dragging a handle."
      tokens={tokens}
      base={{
        children: (
          <div className="w-full max-w-md">
            <Slider aria-label="Budget amount" defaultValue={[40]} />
          </div>
        ),
        code: baseCode,
      }}
      anatomy={{
        description:
          "The rail is measured from the live slider. Sizes swap the track size, thumb size, and thumb ring aliases.",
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
          />
        ),
      }}
      alternatives={sliderAlternatives}
    />
  )
}

function ControlledExample() {
  const [value, setValue] = React.useState([25, 75])

  return (
    <div className="grid w-full max-w-md gap-4">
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
      <p className="text-sm text-[var(--bh-content-subtle)]">
        Budget: {value[0]}% to {value[1]}%
      </p>
    </div>
  )
}

type SliderIndicatorOption = (typeof sliderIndicators)[number]

/**
 * Every value row for every indicator type, grouped by type: one column per
 * type, two side by side from md up. No fixed width, so it never scrolls.
 */
function IndicatorMatrix({
  rows,
}: {
  rows: {
    key: string
    label: string
    render: (indicator: SliderIndicatorOption) => React.ReactNode
  }[]
}) {
  return (
    <div className="grid w-full min-w-0 gap-x-12 gap-y-10 md:grid-cols-2">
      {sliderIndicators.map((indicator) => (
        <section className="grid min-w-0 content-start gap-2" key={indicator.id}>
          <h4 className="text-sm font-semibold text-[var(--bh-content-default)]">
            {indicator.label}
          </h4>
          {rows.map((row) => (
            <div
              className="grid min-h-16 grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4"
              key={`${row.key}-${indicator.id}`}
            >
              <span className="text-sm text-[var(--bh-content-subtle)]">{row.label}</span>
              <div className="min-w-0 py-3">{row.render(indicator)}</div>
            </div>
          ))}
        </section>
      ))}
    </div>
  )
}

const sliderAlternatives: DocAlternative[] = [
  {
    id: "indicators",
    title: "Indicators",
    code: `<div className="grid w-full max-w-md gap-10">
  <Slider aria-label="No indicator" defaultValue={[40]} indicator="none" />
  <Slider aria-label="Lower text" defaultValue={[40]} indicator="lower-text" />
  <Slider aria-label="Upper text" defaultValue={[40]} indicator="upper-text" />
  <Slider aria-label="Lower tooltip" defaultValue={[40]} indicator="lower-tooltip" />
  <Slider aria-label="Upper tooltip" defaultValue={[40]} indicator="upper-tooltip" />
</div>`,
    children: (
      <div className="grid w-full max-w-md gap-10">
        <Slider aria-label="No indicator" defaultValue={[40]} indicator="none" />
        <Slider aria-label="Lower text" defaultValue={[40]} indicator="lower-text" />
        <Slider aria-label="Upper text" defaultValue={[40]} indicator="upper-text" />
        <Slider aria-label="Lower tooltip" defaultValue={[40]} indicator="lower-tooltip" />
        <Slider aria-label="Upper tooltip" defaultValue={[40]} indicator="upper-tooltip" />
      </div>
    ),
  },
  {
    id: "range",
    title: "Range",
    code: `<div className="w-full max-w-md">
  <Slider
    aria-label="Price range"
    ariaLabels={["Minimum price", "Maximum price"]}
    defaultValue={[25, 75]}
    indicator="lower-text"
    minStepsBetweenThumbs={4}
  />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <Slider
          aria-label="Price range"
          ariaLabels={["Minimum price", "Maximum price"]}
          defaultValue={[25, 75]}
          indicator="lower-text"
          minStepsBetweenThumbs={4}
        />
      </div>
    ),
  },
  {
    id: "multi-thumb",
    title: "Multiple thumbs",
    code: `<div className="w-full max-w-md">
  <Slider
    aria-label="Delivery windows"
    ariaLabels={["Morning ends", "Afternoon ends", "Evening ends"]}
    defaultValue={[18, 48, 82]}
    indicator="upper-text"
    minStepsBetweenThumbs={4}
  />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <Slider
          aria-label="Delivery windows"
          ariaLabels={["Morning ends", "Afternoon ends", "Evening ends"]}
          defaultValue={[18, 48, 82]}
          indicator="upper-text"
          minStepsBetweenThumbs={4}
        />
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: `<div className="grid w-full max-w-md gap-10">
  <Slider aria-label="Small slider" defaultValue={[40]} size="sm" />
  <Slider aria-label="Default slider" defaultValue={[40]} size="default" />
  <Slider aria-label="Large slider" defaultValue={[40]} size="lg" />
</div>`,
    children: (
      <div className="grid w-full max-w-md gap-10">
        <Slider aria-label="Small slider" defaultValue={[40]} size="sm" />
        <Slider aria-label="Default slider" defaultValue={[40]} size="default" />
        <Slider aria-label="Large slider" defaultValue={[40]} size="lg" />
      </div>
    ),
  },
  {
    id: "tones",
    title: "Tones",
    code: `<div className="grid w-full max-w-md gap-10">
  <Slider aria-label="Brand slider" defaultValue={[40]} tone="brand" />
  <Slider aria-label="Neutral slider" defaultValue={[40]} tone="neutral" />
  <Slider aria-label="Success slider" defaultValue={[40]} tone="success" />
  <Slider aria-label="Warning slider" defaultValue={[40]} tone="warning" />
  <Slider aria-label="Danger slider" defaultValue={[40]} tone="danger" />
</div>`,
    children: (
      <div className="grid w-full max-w-md gap-10">
        <Slider aria-label="Brand slider" defaultValue={[40]} tone="brand" />
        <Slider aria-label="Neutral slider" defaultValue={[40]} tone="neutral" />
        <Slider aria-label="Success slider" defaultValue={[40]} tone="success" />
        <Slider aria-label="Warning slider" defaultValue={[40]} tone="warning" />
        <Slider aria-label="Danger slider" defaultValue={[40]} tone="danger" />
      </div>
    ),
  },
  {
    id: "ticks",
    title: "Ticks",
    code: `<div className="w-full max-w-md">
  <Slider aria-label="Volume" defaultValue={[40]} showTicks />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <Slider aria-label="Volume" defaultValue={[40]} showTicks />
      </div>
    ),
  },
  {
    id: "tick-count",
    title: "Tick count",
    code: `<div className="w-full max-w-md">
  <Slider aria-label="Months" defaultValue={[50]} showTicks tickCount={12} />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <Slider aria-label="Months" defaultValue={[50]} showTicks tickCount={12} />
      </div>
    ),
  },
  {
    id: "orientation",
    title: "Vertical",
    code: `<div className="flex h-44 items-center">
  <Slider
    aria-label="Volume"
    className="h-40"
    defaultValue={[60]}
    orientation="vertical"
  />
</div>`,
    children: (
      <div className="flex h-44 items-center">
        <Slider
          aria-label="Volume"
          className="h-40"
          defaultValue={[60]}
          orientation="vertical"
        />
      </div>
    ),
  },
  {
    id: "states",
    title: "Disabled",
    code: `<div className="grid w-full max-w-md gap-10">
  <Slider aria-label="Volume" defaultValue={[35]} disabled />
  <Slider
    aria-label="Price range"
    ariaLabels={["Minimum price", "Maximum price"]}
    defaultValue={[25, 70]}
    disabled
  />
</div>`,
    children: (
      <div className="grid w-full max-w-md gap-10">
        <Slider aria-label="Volume" defaultValue={[35]} disabled />
        <Slider
          aria-label="Price range"
          ariaLabels={["Minimum price", "Maximum price"]}
          defaultValue={[25, 70]}
          disabled
        />
      </div>
    ),
  },
  {
    id: "min-max-step",
    title: "Min, max and step",
    code: `<div className="w-full max-w-md">
  <Slider
    aria-label="Room temperature"
    ariaValueText={(value) => \`\${value} degrees\`}
    defaultValue={[22]}
    indicator="upper-tooltip"
    max={30}
    min={16}
    step={0.5}
    thumbLabel={(value) => \`\${value}°\`}
  />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <Slider
          aria-label="Room temperature"
          ariaValueText={(value) => `${value} degrees`}
          defaultValue={[22]}
          indicator="upper-tooltip"
          max={30}
          min={16}
          step={0.5}
          thumbLabel={(value) => `${value}°`}
        />
      </div>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: `const [value, setValue] = React.useState([25, 75])

return (
  <div className="grid w-full max-w-md gap-4">
    <Slider
      aria-label="Budget range"
      ariaLabels={["Minimum budget", "Maximum budget"]}
      ariaValueText={(currentValue) => \`\${currentValue} percent\`}
      indicator="upper-tooltip"
      minStepsBetweenThumbs={4}
      onValueChange={setValue}
      thumbLabel={(currentValue) => \`\${currentValue}%\`}
      value={value}
    />
    <p className="text-sm text-[var(--bh-content-subtle)]">
      Budget: {value[0]}% to {value[1]}%
    </p>
  </div>
)`,
    children: <ControlledExample />,
  },
  {
    id: "stepped",
    title: "Stepped",
    code: `<SteppedSlider aria-label="Sugar level" defaultValue={3} steps={5} />`,
    children: <SteppedSlider aria-label="Sugar level" defaultValue={3} steps={5} />,
  },
  {
    id: "stepped-labels",
    title: "Stepped with labels",
    code: `const sugarLabels = ["No sugar", "A little sugar", "Medium sugar", "Sweet", "Extra sweet"]

<SteppedSlider
  aria-label="Sugar level"
  ariaValueText={(step) => sugarLabels[step - 1]}
  defaultValue={3}
  endLabel="Sweet"
  startLabel="Plain"
  steps={5}
/>`,
    children: (
      <SteppedSlider
        aria-label="Sugar level"
        ariaValueText={(step) => sugarLabels[step - 1]}
        defaultValue={3}
        endLabel="Sweet"
        startLabel="Plain"
        steps={5}
      />
    ),
  },
  {
    id: "stepped-marker",
    title: "Stepped with a marker",
    code: `<SteppedSlider aria-label="Sugar level" defaultValue={4} markerStep={2} steps={5} />`,
    children: (
      <SteppedSlider aria-label="Sugar level" defaultValue={4} markerStep={2} steps={5} />
    ),
  },
  {
    id: "stepped-grip",
    title: "Stepped with grip",
    code: `<SteppedSlider aria-label="Cup size" defaultValue={2} showGrip steps={3} />`,
    children: <SteppedSlider aria-label="Cup size" defaultValue={2} showGrip steps={3} />,
  },
  {
    id: "stepped-disabled",
    title: "Stepped disabled",
    code: `<SteppedSlider aria-label="Sugar level" defaultValue={4} disabled steps={6} />`,
    children: (
      <SteppedSlider aria-label="Sugar level" defaultValue={4} disabled steps={6} />
    ),
  },
  {
    id: "scrubber",
    title: "Scrubber",
    code: `<Scrubber defaultValue={20} label="Tint amount" showTicks={false} tone="brand" />`,
    children: (
      <Scrubber defaultValue={20} label="Tint amount" showTicks={false} tone="brand" />
    ),
  },
  {
    id: "scrubber-tones",
    title: "Scrubber tones",
    code: `<div className="grid justify-items-start gap-6">
  <Scrubber defaultValue={65} label="Volume" tone="neutral" />
  <Scrubber defaultValue={65} label="Volume" tone="brand" />
</div>`,
    children: (
      <div className="grid justify-items-start gap-6">
        <Scrubber defaultValue={65} label="Volume" tone="neutral" />
        <Scrubber defaultValue={65} label="Volume" tone="brand" />
      </div>
    ),
  },
  {
    id: "scrubber-sizes",
    title: "Scrubber sizes",
    code: `<div className="grid justify-items-start gap-6">
  <Scrubber defaultValue={30} label="Contrast" size="md" />
  <Scrubber defaultValue={30} label="Contrast" size="sm" />
</div>`,
    children: (
      <div className="grid justify-items-start gap-6">
        <Scrubber defaultValue={30} label="Contrast" size="md" />
        <Scrubber defaultValue={30} label="Contrast" size="sm" />
      </div>
    ),
  },
  {
    id: "scrubber-steps",
    title: "Scrubber steps",
    code: `<Scrubber
  defaultValue={3}
  formatValue={(value) => \`\${value} of 5\`}
  label="Rating"
  max={5}
/>`,
    children: (
      <Scrubber
        defaultValue={3}
        formatValue={(value) => `${value} of 5`}
        label="Rating"
        max={5}
      />
    ),
  },
  {
    id: "scrubber-format",
    title: "Scrubber value format",
    code: `<Scrubber
  defaultValue={4}
  formatValue={(value) => \`\${value}s\`}
  label="Delay"
  max={10}
/>`,
    children: (
      <Scrubber
        defaultValue={4}
        formatValue={(value) => `${value}s`}
        label="Delay"
        max={10}
      />
    ),
  },
  {
    id: "scrubber-disabled",
    title: "Scrubber disabled",
    code: `<Scrubber defaultValue={40} disabled label="Saturation" />`,
    children: <Scrubber defaultValue={40} disabled label="Saturation" />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="grid w-full max-w-md gap-10">
  <Slider
    aria-label="مستوى الصوت"
    defaultValue={[40]}
    indicator="upper-tooltip"
    thumbLabel={(value) => \`\${value}٪\`}
  />
  <Slider
    aria-label="نطاق السعر"
    ariaLabels={["أقل سعر", "أعلى سعر"]}
    defaultValue={[20, 68]}
    indicator="lower-text"
    minStepsBetweenThumbs={4}
  />
  <SteppedSlider
    aria-label="مستوى السكر"
    defaultValue={3}
    endLabel="زيادة"
    markerStep={2}
    startLabel="سادة"
    steps={5}
  />
  <Scrubber
    defaultValue={25}
    formatValue={(value) => \`\${value}٪\`}
    label="السطوع"
  />
</div>`,
    children: (
      <div dir="rtl" className="grid w-full max-w-md gap-10">
        <Slider
          aria-label="مستوى الصوت"
                defaultValue={[40]}
          indicator="upper-tooltip"
          thumbLabel={(value) => `${value}٪`}
        />
        <Slider
          aria-label="نطاق السعر"
          ariaLabels={["أقل سعر", "أعلى سعر"]}
                defaultValue={[20, 68]}
          indicator="lower-text"
          minStepsBetweenThumbs={4}
        />
        <SteppedSlider
          aria-label="مستوى السكر"
          defaultValue={3}
          endLabel="زيادة"
          markerStep={2}
          startLabel="سادة"
          steps={5}
        />
        <Scrubber
          defaultValue={25}
          formatValue={(value) => `${value}٪`}
          label="السطوع"
        />
      </div>
    ),
  },
  {
    id: "single-node-matrix",
    title: "Single node matrix",
    description:
      "Progress values from 0% to 100% rendered across all five indicator types from the installed component.",
    code: singleMatrixCode,
    children: (
      <IndicatorMatrix
        rows={singleProgressValues.map((progress) => ({
          key: String(progress),
          label: `${progress}%`,
          render: (indicator) => (
            <Slider
              aria-label={`${indicator.label} ${progress}% slider`}
              defaultValue={[progress]}
              indicator={indicator.id}
            />
          ),
        }))}
      />
    ),
  },
  {
    id: "double-node-matrix",
    title: "Double node matrix",
    description:
      "The Figma range pairs rendered across the same five indicator types, so start and end offsets can be compared at a glance.",
    code: doubleMatrixCode,
    children: (
      <IndicatorMatrix
        rows={rangeProgressValues.map(([start, end]) => ({
          key: `${start}-${end}`,
          label: `${start}–${end}%`,
          render: (indicator) => (
            <Slider
              aria-label={`${indicator.label} ${start}% to ${end}% range`}
              ariaLabels={["Start node", "End node"]}
              defaultValue={[start, end]}
              indicator={indicator.id}
              minStepsBetweenThumbs={4}
            />
          ),
        }))}
      />
    ),
  },
]
