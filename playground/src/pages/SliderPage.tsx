import * as React from "react"

import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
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
import {
  sliderSizes,
  sliderTokenNames,
  sliderTones,
  sliderValueModes,
  sliderVariants,
  type SliderValueMode,
} from "./shared/specs"
import type { SliderSize, SliderTone, SliderVariant } from "@/components/ui/slider"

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
        description="Accessible Banhaten slider primitive for single values, ranges, multiple thumbs, vertical controls, tick marks, disabled states, RTL, and the pill range treatment used in the investment savings background."
      />

      <SliderZoomInspector direction={direction} tokens={tokens} />

      <section id="slider-value-modes" className="border-b border-border py-8">
        <SectionHeader
          title="Value Modes"
          description="Single, range, and multi-thumb values share the same tokenized track, range, and thumb anatomy."
        />
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {sliderValueModes.map((mode) => (
            <PreviewCard key={mode.id} label={mode.label} meta={mode.values.join(", ")}>
              <Slider
                aria-label={`${mode.label} slider`}
                ariaLabels={mode.values.map((_, index) => `${mode.label} thumb ${index + 1}`)}
                defaultValue={mode.values}
                minStepsBetweenThumbs={mode.id === "range" ? 4 : 0}
              />
            </PreviewCard>
          ))}
        </div>
      </section>

      <section id="slider-tones" className="border-b border-border py-8">
        <SectionHeader
          title="Tones"
          description="Tones resolve through semantic brand, status, neutral, and accent tokens so theme changes propagate automatically."
        />
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {sliderTones.map((tone) => (
            <PreviewCard key={tone.id} label={tone.label} meta={tone.id}>
              <Slider
                aria-label={`${tone.label} slider`}
                defaultValue={[38]}
                tone={tone.id}
              />
            </PreviewCard>
          ))}
        </div>
      </section>

      <section id="slider-sizes" className="border-b border-border py-8">
        <SectionHeader
          title="Sizes And Variants"
          description="The default track supports small, default, and large sizes. The pill variant supports the investment-control shape with tick dots and an optional grip."
        />
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {sliderSizes.map((size) => (
            <PreviewCard key={size.id} label={size.label} meta={size.id}>
              <Slider
                aria-label={`${size.label} slider`}
                defaultValue={[52]}
                size={size.id}
              />
            </PreviewCard>
          ))}
          <PreviewCard label="Pill With Ticks" meta="brand / pill">
            <Slider
              aria-label="Investment amount"
              defaultValue={[28]}
              showTicks
              tone="brand"
              variant="pill"
            />
          </PreviewCard>
        </div>
      </section>

      <section id="slider-layouts" className="border-b border-border py-8">
        <SectionHeader
          title="Layouts"
          description="Vertical orientation, disabled state, and RTL direction are covered by the same primitive and token set."
        />
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <PreviewCard label="Vertical" meta="orientation">
            <div className="flex h-44 items-center justify-center">
              <Slider
                aria-label="Vertical slider"
                defaultValue={[60]}
                orientation="vertical"
                tone="warning"
              />
            </div>
          </PreviewCard>
          <PreviewCard label="Disabled" meta="state">
            <Slider
              aria-label="Disabled slider"
              defaultValue={[35]}
              disabled
              tone="neutral"
            />
          </PreviewCard>
          <PreviewCard label="RTL" meta="dir">
            <div dir="rtl">
              <Slider
                aria-label="RTL range slider"
                ariaLabels={["RTL minimum", "RTL maximum"]}
                defaultValue={[20, 68]}
                tone="brand"
              />
            </div>
          </PreviewCard>
        </div>
      </section>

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
                className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3"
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

type SliderInspectorMode = SliderValueMode | "pill" | "vertical"

function SliderZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [mode, setMode] = React.useState<SliderInspectorMode>("pill")
  const [tone, setTone] = React.useState<SliderTone>("brand")
  const [size, setSize] = React.useState<SliderSize>("default")
  const [variant, setVariant] = React.useState<SliderVariant>("pill")
  const [disabled, setDisabled] = React.useState(false)
  const [showTicks, setShowTicks] = React.useState(true)
  const [previewDirection, setPreviewDirection] =
    React.useState<Direction>(direction)
  const [zoom, setZoom] = React.useState(1.7)
  const [value, setValue] = React.useState(() => getModeValues(mode))

  React.useEffect(() => {
    setValue(getModeValues(mode))
    setVariant(mode === "pill" ? "pill" : "default")
    setShowTicks(mode === "pill")
    setTone("brand")
  }, [mode])

  const orientation = mode === "vertical" ? "vertical" : "horizontal"
  const selectedModeLabel = getModeLabel(mode)

  return (
    <ComponentInspector
      id="slider-inspector"
      description="Inspect one slider at a larger scale, including value mode, tone, size, variant, direction, disabled state, ticks, geometry, and focus tokens."
      canvasTitle="Slider Canvas"
      canvasSummary={`${selectedModeLabel} / ${tone} / ${previewDirection.toUpperCase()}`}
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
                variant={variant === item.id ? "default" : "outline"}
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
                ["Tone", tone],
                ["Variant", variant],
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
                ["Pill height", tokens["--bh-slider-pill-height"] || "-"],
                ["Pill thumb", tokens["--bh-slider-pill-thumb-width"] || "-"],
                ["Radius", tokens["--bh-slider-track-radius"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Effects">
            <InspectorPropertyRows
              rows={[
                ["Thumb shadow", tokens["--shadow-slider-thumb"] || "-"],
                ["Focus shadow", tokens["--shadow-slider-thumb-focus"] || "-"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        direction={previewDirection}
        baseWidth={orientation === "vertical" ? 120 : 520}
        baseHeight={orientation === "vertical" ? 220 : 130}
      >
        <div
          className="flex min-h-full items-center justify-center"
          dir={previewDirection}
        >
          <Slider
            aria-label="Inspect slider"
            ariaLabels={value.map((_, index) => `Inspect slider thumb ${index + 1}`)}
            disabled={disabled}
            max={100}
            min={0}
            onValueChange={setValue}
            orientation={orientation}
            showTicks={showTicks && orientation === "horizontal"}
            size={size}
            tone={tone}
            value={value}
            variant={orientation === "vertical" ? "default" : variant}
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

function getModeValues(mode: SliderInspectorMode) {
  if (mode === "range") return [25, 72]
  if (mode === "multi") return [18, 48, 82]
  if (mode === "vertical") return [60]
  if (mode === "pill") return [28]
  return [45]
}

function getModeLabel(mode: SliderInspectorMode) {
  if (mode === "multi") return "Multi"
  return mode.charAt(0).toUpperCase() + mode.slice(1)
}
