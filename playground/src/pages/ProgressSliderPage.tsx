import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  ProgressSlider,
  type ProgressSliderSize,
  type ProgressSliderTone,
} from "@/components/ui/progress-slider"
import {
  ComponentPageHeader,
  PropertySection,
  SectionHeader,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import {
  progressSliderSizes,
  progressSliderStates,
  progressSliderTokenNames,
  progressSliderTones,
  type ProgressSliderState,
} from "./shared/specs"

export function ProgressSliderPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="progress-slider" className="pb-8">
      <ComponentPageHeader
        title="Progress Slider"
        description="Banhaten progress slider primitive for pill-shaped progress controls, semantic tones, ticks, disabled states, focus treatment, and RTL direction."
      />

      <RegistryComponentDocs componentId="progress-slider" />

      
      <section id="progress-slider-tones" className="border-b border-border py-8">
        <SectionHeader
          title="Tones"
          description="Progress slider color is bound to semantic brand, neutral, success, warning, and danger tokens."
        />
        <div className="mt-5 grid gap-4 md:grid-cols-2">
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
      </section>

      <section id="progress-slider-sizes" className="border-b border-border py-8">
        <SectionHeader
          title="Sizes And States"
          description="Default and large geometry share the same anatomy, with focused and disabled visual states covered in the matrix."
        />
        <div className="mt-5 grid gap-4 md:grid-cols-2">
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
          <PreviewCard label="Focused" meta="focus token">
            <ProgressSlider
              aria-label="Focused progress slider"
              className="[&_[data-slot=progress-slider-thumb]]:shadow-[var(--shadow-progress-slider-thumb-focus)]"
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
      </section>

      <section id="progress-slider-direction" className="border-b border-border py-8">
        <SectionHeader
          title="Direction"
          description="Radix Slider handles keyboard and value direction from the inherited dir attribute."
        />
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <PreviewCard label="LTR" meta="dir=ltr">
            <div dir="ltr">
              <ProgressSlider aria-label="LTR progress slider" defaultValue={42} showTicks />
            </div>
          </PreviewCard>
          <PreviewCard label="RTL" meta="dir=rtl">
            <div dir="rtl">
              <ProgressSlider aria-label="RTL progress slider" defaultValue={42} showTicks />
            </div>
          </PreviewCard>
        </div>
      </section>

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
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold">{label}</h3>
        <span className="text-xs text-muted-foreground">{meta}</span>
      </div>
      <div className="flex min-h-20 items-center justify-center">{children}</div>
    </article>
  )
}
