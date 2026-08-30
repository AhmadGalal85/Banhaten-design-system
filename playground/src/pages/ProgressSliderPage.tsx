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

const tonesCode = `<div className="grid gap-4 md:grid-cols-2">
  {progressSliderTones.map((tone) => (
    <ProgressSlider
      key={tone.id}
      aria-label={\`\${tone.label} progress\`}
      defaultValue={48}
      showTicks
      tone={tone.id}
    />
  ))}
</div>`

const sizesCode = `<div className="grid gap-4 md:grid-cols-2">
  {progressSliderSizes.map((size) => (
    <ProgressSlider
      key={size.id}
      aria-label={\`\${size.label} progress slider\`}
      defaultValue={62}
      showTicks
      size={size.id}
    />
  ))}
</div>`

const statesCode = `<div className="grid gap-4 md:grid-cols-2">
  <ProgressSlider
    aria-label="Focused progress slider"
    className="[&_[data-slot=progress-slider-thumb]]:shadow-[var(--elevation-progress-slider-thumb-focus)]"
    defaultValue={36}
    tone="success"
  />
  <ProgressSlider
    aria-label="Disabled progress slider"
    defaultValue={72}
    disabled
    showTicks
    tone="neutral"
  />
</div>`

const ticksCode = `<div className="grid gap-4 md:grid-cols-2">
  <ProgressSlider aria-label="Progress without ticks" defaultValue={54} />
  <ProgressSlider aria-label="Progress with default ticks" defaultValue={54} showTicks />
  <ProgressSlider
    aria-label="Progress with four ticks"
    defaultValue={54}
    showTicks
    tickCount={4}
  />
  <ProgressSlider
    aria-label="Progress with twelve ticks"
    defaultValue={54}
    showTicks
    tickCount={12}
  />
</div>`

const rangeCode = `<div className="grid gap-4 md:grid-cols-2">
  <ProgressSlider
    aria-label="Investment amount"
    ariaValueText={(value) => \`\${value} thousand\`}
    defaultValue={4}
    max={10}
    min={0}
    showTicks
    step={1}
    tone="brand"
  />
  <ProgressSlider
    aria-label="Risk appetite"
    ariaValueText="Moderate"
    defaultValue={70}
    showTicks
    size="lg"
    tone="warning"
  />
</div>`

const directionCode = `<div className="grid gap-4 md:grid-cols-2">
  <div dir="ltr">
    <ProgressSlider aria-label="LTR progress slider" defaultValue={42} showTicks />
  </div>
  <div dir="rtl">
    <ProgressSlider aria-label="RTL progress slider" defaultValue={42} showTicks />
  </div>
  <div dir="rtl">
    <ProgressSlider aria-label="نسبة الادخار" defaultValue={68} showTicks tone="success" />
  </div>
  <div dir="rtl">
    <ProgressSlider
      aria-label="نسبة المخاطرة"
      defaultValue={24}
      showTicks
      size="lg"
      tone="danger"
    />
  </div>
</div>`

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
      description="Start-anchored progress control built on Radix Slider: semantic tones, two sizes, tick density, focused and disabled states, custom ranges, and direction-aware value tracking."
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
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold">{label}</h3>
        <span className="text-xs text-muted-foreground">{meta}</span>
      </div>
      <div className="flex min-h-20 items-center justify-center">{children}</div>
    </article>
  )
}

const progressSliderAlternatives: DocAlternative[] = [
  {
    id: "tones",
    title: "Tones",
    description:
      "Progress slider color is bound to semantic brand, neutral, success, warning, and danger tokens. Track, fill, fill border, grip, and tick color all move together.",
    code: tonesCode,
    children: (
      <div className="grid gap-4 md:grid-cols-2">
        {progressSliderTones.map((tone) => (
          <PreviewCard key={tone.id} label={tone.label} meta={tone.id}>
            <ProgressSlider
              aria-label={`${tone.label} progress`}
              defaultValue={48}
              showTicks
              tone={tone.id}
            />
          </PreviewCard>
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Default and large geometry share the same anatomy; only track height, handle width, grip height, and fill border width change.",
    code: sizesCode,
    children: (
      <div className="grid gap-4 md:grid-cols-2">
        {progressSliderSizes.map((size) => (
          <PreviewCard key={size.id} label={size.label} meta={size.id}>
            <ProgressSlider
              aria-label={`${size.label} progress slider`}
              defaultValue={62}
              showTicks
              size={size.id}
            />
          </PreviewCard>
        ))}
      </div>
    ),
  },
  {
    id: "states",
    title: "States",
    description:
      "The focus shadow token is forced on for inspection; disabled dims the whole control and swaps the grip to the disabled content token.",
    code: statesCode,
    children: (
      <div className="grid gap-4 md:grid-cols-2">
        <PreviewCard label="Focused" meta="focus token">
          <ProgressSlider
            aria-label="Focused progress slider"
            className="[&_[data-slot=progress-slider-thumb]]:shadow-[var(--elevation-progress-slider-thumb-focus)]"
            defaultValue={36}
            tone="success"
          />
        </PreviewCard>
        <PreviewCard label="Disabled" meta="state">
          <ProgressSlider
            aria-label="Disabled progress slider"
            defaultValue={72}
            disabled
            showTicks
            tone="neutral"
          />
        </PreviewCard>
      </div>
    ),
  },
  {
    id: "ticks",
    title: "Ticks",
    description:
      "`showTicks` overlays evenly distributed markers on the track; `tickCount` sets how many are drawn without changing the geometry.",
    code: ticksCode,
    children: (
      <div className="grid gap-4 md:grid-cols-2">
        <PreviewCard label="No ticks" meta="showTicks={false}">
          <ProgressSlider aria-label="Progress without ticks" defaultValue={54} />
        </PreviewCard>
        <PreviewCard label="Default ticks" meta="tickCount={8}">
          <ProgressSlider
            aria-label="Progress with default ticks"
            defaultValue={54}
            showTicks
          />
        </PreviewCard>
        <PreviewCard label="Sparse ticks" meta="tickCount={4}">
          <ProgressSlider
            aria-label="Progress with four ticks"
            defaultValue={54}
            showTicks
            tickCount={4}
          />
        </PreviewCard>
        <PreviewCard label="Dense ticks" meta="tickCount={12}">
          <ProgressSlider
            aria-label="Progress with twelve ticks"
            defaultValue={54}
            showTicks
            tickCount={12}
          />
        </PreviewCard>
      </div>
    ),
  },
  {
    id: "range",
    title: "Range and announced value",
    description:
      "`min`, `max`, and `step` drive the underlying Radix range, while `ariaValueText` replaces the raw number screen readers announce.",
    code: rangeCode,
    children: (
      <div className="grid gap-4 md:grid-cols-2">
        <PreviewCard label="Stepped range" meta="min 0 / max 10 / step 1">
          <ProgressSlider
            aria-label="Investment amount"
            ariaValueText={(value) => `${value} thousand`}
            defaultValue={4}
            max={10}
            min={0}
            showTicks
            step={1}
            tone="brand"
          />
        </PreviewCard>
        <PreviewCard label="Static value text" meta="ariaValueText">
          <ProgressSlider
            aria-label="Risk appetite"
            ariaValueText="Moderate"
            defaultValue={70}
            showTicks
            size="lg"
            tone="warning"
          />
        </PreviewCard>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Radix Slider reads direction from the inherited dir attribute, so the fill stays anchored to the logical start edge and arrow keys keep their reading-order meaning with Arabic labels.",
    code: directionCode,
    children: (
      <div className="grid gap-4 md:grid-cols-2">
        <PreviewCard label="LTR" meta="dir=ltr">
          <div dir="ltr">
            <ProgressSlider
              aria-label="LTR progress slider"
              defaultValue={42}
              showTicks
            />
          </div>
        </PreviewCard>
        <PreviewCard label="RTL" meta="dir=rtl">
          <div dir="rtl">
            <ProgressSlider
              aria-label="RTL progress slider"
              defaultValue={42}
              showTicks
            />
          </div>
        </PreviewCard>
        <PreviewCard label="نسبة الادخار" meta="dir=rtl / success">
          <div dir="rtl">
            <ProgressSlider
              aria-label="نسبة الادخار"
              defaultValue={68}
              showTicks
              tone="success"
            />
          </div>
        </PreviewCard>
        <PreviewCard label="نسبة المخاطرة" meta="dir=rtl / lg">
          <div dir="rtl">
            <ProgressSlider
              aria-label="نسبة المخاطرة"
              defaultValue={24}
              showTicks
              size="lg"
              tone="danger"
            />
          </div>
        </PreviewCard>
      </div>
    ),
  },
]
