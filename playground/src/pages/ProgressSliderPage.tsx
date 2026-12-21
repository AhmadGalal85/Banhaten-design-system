import * as React from "react"

import {
  ProgressSlider,
  type ProgressSliderSize,
  type ProgressSliderTone,
} from "@/components/ui/progress-slider"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { type Direction } from "./shared/inspector"
import {
  progressSliderSizes,
  progressSliderTones,
} from "./shared/specs"

const baseCode = `import { ProgressSlider } from "@/components/ui/progress-slider"

export function ProgressSliderBase() {
  return <ProgressSlider aria-label="Progress" defaultValue={48} />
}`

export function ProgressSliderPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="progress-slider"
      title="Progress Slider"
      description="Deprecated: use Scrubber from Slider instead. Progress Slider remains available in 0.15.0."
      tokens={tokens}
      base={{
        children: <ProgressSlider aria-label="Progress" defaultValue={48} />,
        code: baseCode,
        description:
          "A brand-toned slider at the default size with no ticks. Every alternative below adds one axis of variation to this component.",
      }}
      anatomy={{
        description:
          "Measured from the live control. Rows are the two sizes; the tone and ticks toggles re-measure the same pill so the track, grip handle, and radius stay verifiable.",
        measureSelector: '[data-slot="progress-slider"]',
        options: [
          {
            id: "size",
            label: "Size",
            values: progressSliderSizes.map((size) => ({
              id: size.id,
              label: size.id,
            })),
          },
          {
            id: "tone",
            label: "Tone",
            values: progressSliderTones.map((tone) => ({
              id: tone.id,
              label: tone.id,
            })),
          },
          {
            id: "ticks",
            label: "Ticks",
            values: [
              { id: "on", label: "on" },
              { id: "off", label: "off" },
            ],
          },
        ],
        render: (selection) => (
          <div className="w-[var(--bh-progress-slider-width-lg)]">
            <ProgressSlider
              aria-label="Progress"
              defaultValue={48}
              showTicks={selection.ticks === "on"}
              size={selection.size as ProgressSliderSize}
              tone={selection.tone as ProgressSliderTone}
            />
          </div>
        ),
      }}
      alternatives={progressSliderAlternatives}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

const tones = [
  { tone: "brand", label: "Brand" },
  { tone: "neutral", label: "Neutral" },
  { tone: "success", label: "Success" },
  { tone: "warning", label: "Warning" },
  { tone: "danger", label: "Danger" },
] as const

function ControlledExample() {
  const [volume, setVolume] = React.useState(40)

  return (
    <div className="grid w-full max-w-md gap-3">
      <ProgressSlider aria-label="Volume" value={volume} onValueChange={setVolume} />
      <p className="text-sm text-[var(--bh-content-subtle)]">Volume: {volume}%</p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const progressSliderAlternatives: DocAlternative[] = [
  {
    id: "tones",
    title: "Tones",
    code: `const tones = [
  { tone: "brand", label: "Brand" },
  { tone: "neutral", label: "Neutral" },
  { tone: "success", label: "Success" },
  { tone: "warning", label: "Warning" },
  { tone: "danger", label: "Danger" },
] as const

return (
  <div className="grid w-full max-w-md gap-6">
    {tones.map(({ tone, label }) => (
      <div className="grid gap-2" key={tone}>
        <p className="text-sm text-[var(--bh-content-subtle)]">{label}</p>
        <ProgressSlider aria-label={\`\${label} progress\`} defaultValue={48} tone={tone} />
      </div>
    ))}
  </div>
)`,
    children: (
      <div className="grid w-full max-w-md gap-6">
        {tones.map(({ tone, label }) => (
          <div className="grid gap-2" key={tone}>
            <p className="text-sm text-[var(--bh-content-subtle)]">{label}</p>
            <ProgressSlider aria-label={`${label} progress`} defaultValue={48} tone={tone} />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: `<div className="grid w-full max-w-md gap-6">
  <div className="grid gap-2">
    <p className="text-sm text-[var(--bh-content-subtle)]">Default</p>
    <ProgressSlider aria-label="Default progress slider" defaultValue={62} size="default" />
  </div>
  <div className="grid gap-2">
    <p className="text-sm text-[var(--bh-content-subtle)]">Large</p>
    <ProgressSlider aria-label="Large progress slider" defaultValue={62} size="lg" />
  </div>
</div>`,
    children: (
      <div className="grid w-full max-w-md gap-6">
        <div className="grid gap-2">
          <p className="text-sm text-[var(--bh-content-subtle)]">Default</p>
          <ProgressSlider aria-label="Default progress slider" defaultValue={62} size="default" />
        </div>
        <div className="grid gap-2">
          <p className="text-sm text-[var(--bh-content-subtle)]">Large</p>
          <ProgressSlider aria-label="Large progress slider" defaultValue={62} size="lg" />
        </div>
      </div>
    ),
  },
  {
    id: "states",
    title: "Disabled",
    code: `<div className="w-full max-w-md">
  <ProgressSlider aria-label="Disabled progress slider" defaultValue={72} disabled />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <ProgressSlider aria-label="Disabled progress slider" defaultValue={72} disabled />
      </div>
    ),
  },
  {
    id: "ticks",
    title: "With ticks",
    code: `<div className="w-full max-w-md">
  <ProgressSlider aria-label="Progress with ticks" defaultValue={54} showTicks />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <ProgressSlider aria-label="Progress with ticks" defaultValue={54} showTicks />
      </div>
    ),
  },
  {
    id: "tick-count",
    title: "Tick count",
    code: `<div className="grid w-full max-w-md gap-6">
  {[4, 8, 12].map((count) => (
    <div className="grid gap-2" key={count}>
      <p className="text-sm text-[var(--bh-content-subtle)]">{count} ticks</p>
      <ProgressSlider
        aria-label={\`Progress with \${count} ticks\`}
        defaultValue={54}
        showTicks
        tickCount={count}
      />
    </div>
  ))}
</div>`,
    children: (
      <div className="grid w-full max-w-md gap-6">
        {[4, 8, 12].map((count) => (
          <div className="grid gap-2" key={count}>
            <p className="text-sm text-[var(--bh-content-subtle)]">{count} ticks</p>
            <ProgressSlider
              aria-label={`Progress with ${count} ticks`}
              defaultValue={54}
              showTicks
              tickCount={count}
            />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "range",
    title: "Custom range",
    code: `<div className="w-full max-w-md">
  <ProgressSlider
    aria-label="Eid savings"
    defaultValue={4}
    max={10}
    min={0}
    showTicks
    step={1}
    tickCount={10}
  />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <ProgressSlider
          aria-label="Eid savings"
          defaultValue={4}
          max={10}
          min={0}
          showTicks
          step={1}
          tickCount={10}
        />
      </div>
    ),
  },
  {
    id: "value-text",
    title: "Value text",
    code: `<div className="w-full max-w-md">
  <ProgressSlider
    aria-label="Eid savings"
    ariaValueText={(value) => \`\${value} thousand pounds\`}
    defaultValue={4}
    max={10}
    step={1}
  />
</div>`,
    children: (
      <div className="w-full max-w-md">
        <ProgressSlider
          aria-label="Eid savings"
          ariaValueText={(value) => `${value} thousand pounds`}
          defaultValue={4}
          max={10}
          step={1}
        />
      </div>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: `const [volume, setVolume] = React.useState(40)

return (
  <div className="grid w-full max-w-md gap-3">
    <ProgressSlider aria-label="Volume" value={volume} onValueChange={setVolume} />
    <p className="text-sm text-[var(--bh-content-subtle)]">Volume: {volume}%</p>
  </div>
)`,
    children: <ControlledExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="grid w-full max-w-md gap-6">
  <ProgressSlider aria-label="ادخار العيد" defaultValue={68} showTicks tone="success" />
  <ProgressSlider aria-label="مستوى الصوت" defaultValue={24} size="lg" />
</div>`,
    children: (
      <div dir="rtl" className="grid w-full max-w-md gap-6">
        <ProgressSlider aria-label="ادخار العيد" defaultValue={68} showTicks tone="success" />
        <ProgressSlider aria-label="مستوى الصوت" defaultValue={24} size="lg" />
      </div>
    ),
  },
]
