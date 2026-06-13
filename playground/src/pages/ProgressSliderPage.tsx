import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  ProgressSlider,
  type ProgressSliderSize,
  type ProgressSliderTone,
} from "@/components/ui/progress-slider"
import {
  ComponentInspector,
  ComponentPageHeader,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  ZoomControl,
  ZoomStage,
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

      <ProgressSliderZoomInspector direction={direction} tokens={tokens} />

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

      <section id="progress-slider-tokens" className="pt-8">
        <SectionHeader
          title="Progress Slider Tokens"
          description="Component aliases and resolved design-system tokens used by Progress Slider."
        />
        <div className="mt-5 rounded-md border border-border bg-card p-4">
          <div className="grid gap-2 text-xs md:grid-cols-2">
            {progressSliderTokenNames.map((token) => (
              <div
                key={token}
                className="grid grid-cols-[15rem_minmax(0,1fr)] gap-3"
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
    </section>
  )
}

function ProgressSliderZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [tone, setTone] = React.useState<ProgressSliderTone>("brand")
  const [size, setSize] = React.useState<ProgressSliderSize>("default")
  const [state, setState] = React.useState<ProgressSliderState>("default")
  const [showTicks, setShowTicks] = React.useState(true)
  const [previewDirection, setPreviewDirection] =
    React.useState<Direction>(direction)
  const [zoom, setZoom] = React.useState(1.8)
  const [value, setValue] = React.useState(45)

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  const disabled = state === "disabled"
  const focused = state === "focused"

  return (
    <ComponentInspector
      id="progress-slider-inspector"
      description="Inspect one progress slider at a larger scale, including tone, size, direction, ticks, disabled state, and focus shadow."
      canvasTitle="Progress Slider Canvas"
      canvasSummary={`${tone} / ${size} / ${previewDirection.toUpperCase()}`}
      selectedNode="ProgressSlider"
      controls={
        <>
          <ControlGroup label="Tone">
            {progressSliderTones.map((item) => (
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
            {progressSliderSizes.map((item) => (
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

          <ControlGroup label="State">
            {progressSliderStates.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={state === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setState(item.id)}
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

          <ControlGroup label="Options">
            <Button
              type="button"
              variant={showTicks ? "default" : "outline"}
              size="sm"
              onClick={() => setShowTicks((current) => !current)}
            >
              Ticks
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
                ["Value", String(value)],
                ["Tone", tone],
                ["Size", size],
                ["State", state],
                ["Direction", previewDirection.toUpperCase()],
                ["Ticks", showTicks ? "True" : "False"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Width md", tokens["--bh-progress-slider-width-md"] || "-"],
                ["Width lg", tokens["--bh-progress-slider-width-lg"] || "-"],
                ["Height md", tokens["--bh-progress-slider-height-md"] || "-"],
                ["Height lg", tokens["--bh-progress-slider-height-lg"] || "-"],
                ["Radius", tokens["--bh-progress-slider-radius"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Effects">
            <InspectorPropertyRows
              rows={[
                ["Focus shadow", tokens["--shadow-progress-slider-thumb-focus"] || "-"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        direction={previewDirection}
        baseWidth={560}
        baseHeight={130}
      >
        <div className="flex min-h-full items-center justify-center" dir={previewDirection}>
          <ProgressSlider
            aria-label="Inspect progress slider"
            className={
              focused
                ? "[&_[data-slot=progress-slider-thumb]]:shadow-[var(--shadow-progress-slider-thumb-focus)]"
                : undefined
            }
            disabled={disabled}
            onValueChange={setValue}
            showTicks={showTicks}
            size={size}
            tone={tone}
            value={value}
          />
        </div>
      </ZoomStage>
    </ComponentInspector>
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
