import { InfoIcon, SettingsIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  type TooltipPointerPosition,
} from "@/components/ui/tooltip"
import { tooltipPointerPositions } from "./shared/specs"
import {
  ComponentPageHeader,
  SectionHeader,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

const supportText =
  "You may notice that we've made some updates to our look and feel."
const rtlLabel = "\u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0627\u0643\u062b\u0631"
const rtlSupportText =
  "\u0642\u062f \u062a\u0644\u0627\u062d\u0638 \u0623\u0646\u0646\u0627 \u0623\u062c\u0631\u064a\u0646\u0627 \u0628\u0639\u0636 \u0627\u0644\u062a\u062d\u062f\u064a\u062b\u0627\u062a \u0639\u0644\u0649 \u0634\u0643\u0644\u0646\u0627 \u0648\u0645\u0638\u0647\u0631\u0646\u0627."

export function TooltipPage({
  direction,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="tooltip" data-direction={direction} className="pb-8">
      <ComponentPageHeader
        title="Tooltip"
        description="Radix-backed tooltip primitive matched to the Figma Tooltip matrix: dark/default surfaces, small and large sizes, pointer positions, shortcut, close affordance, and RTL."
      />

      <RegistryComponentDocs componentId="tooltip" omitSections={["preview", "visualReference"]} />

      <section id="tooltip-preview" className="border-b border-border py-8">
        <SectionHeader
          title="Preview"
          description="Open examples using Banhaten Button triggers and tokenized tooltip surfaces."
        />
        <div className="mt-5 rounded-md border border-border bg-card p-6">
          <TooltipProvider delayDuration={0}>
            <div className="grid gap-y-16">
              <div className="grid min-h-[170px] grid-cols-3 place-items-center gap-x-8 gap-y-16 pt-12">
                <TooltipPreview
                  label="More information"
                  pointerPosition="top-left"
                  triggerLabel="Dark small"
                />
                <TooltipPreview
                  label="More information"
                  pointerPosition="bottom-center"
                  triggerLabel="Default small"
                  variant="default"
                />
                <TooltipPreview
                  label="More information"
                  pointerPosition="none"
                  showPointer={false}
                  triggerLabel="No pointer"
                />
              </div>

              <div className="grid min-h-[220px] gap-x-20 gap-y-20 py-12 sm:grid-cols-2 sm:place-items-center">
                <TooltipPreview
                  label="More information"
                  pointerPosition="top-center"
                  size="lg"
                  supportText={supportText}
                  triggerLabel="Dark large"
                />
                <TooltipPreview
                  label="More information"
                  pointerPosition="top-center"
                  size="lg"
                  supportText={supportText}
                  triggerLabel="Default large"
                  variant="default"
                />
              </div>

              <div
                dir="rtl"
                className="grid min-h-[190px] grid-cols-2 place-items-center gap-x-10 gap-y-16 pt-12 xl:max-w-[620px]"
              >
                <TooltipPreview
                  direction="rtl"
                  label={rtlLabel}
                  pointerPosition="top-left"
                  triggerLabel={rtlLabel}
                  variant="dark"
                />
                <TooltipPreview
                  direction="rtl"
                  label={rtlLabel}
                  pointerPosition="top-left"
                  size="lg"
                  supportText={rtlSupportText}
                  triggerLabel={rtlLabel}
                  variant="default"
                />
              </div>
            </div>
          </TooltipProvider>
        </div>
      </section>

      <section id="tooltip-matrix" className="pt-8">
        <SectionHeader
          title="Pointer Matrix"
          description="Every Figma pointer position is available. Top and bottom left/right use logical start/end so the current document direction is respected."
        />
        <TooltipProvider delayDuration={0}>
          <div className="mt-5 grid gap-5">
            <TooltipMatrixCard direction="ltr" />
            <TooltipMatrixCard direction="rtl" />
          </div>
        </TooltipProvider>
      </section>
    </section>
  )
}

function TooltipMatrixCard({ direction }: { direction: Direction }) {
  return (
    <div
      dir={direction}
      className="min-w-0 rounded-md border border-border bg-card p-4"
    >
      <h3 className="text-sm font-semibold">
        {direction === "rtl" ? "RTL" : "LTR"}
      </h3>
      <div className="mt-6 grid min-h-[560px] grid-cols-1 gap-x-16 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
        {tooltipPointerPositions.map((pointerPosition) => (
          <TooltipPreview
            key={`${direction}-${pointerPosition}`}
            direction={direction}
            label={direction === "rtl" ? rtlLabel : "More information"}
            pointerPosition={pointerPosition}
            showPointer={pointerPosition !== "none"}
            triggerLabel={pointerPosition}
            variant={pointerPosition.includes("bottom") ? "default" : "dark"}
          />
        ))}
      </div>
    </div>
  )
}

function TooltipPreview({
  direction,
  label,
  pointerPosition,
  showPointer,
  size = "sm",
  supportText,
  triggerLabel,
  variant = "dark",
}: {
  direction?: Direction
  label: string
  pointerPosition: TooltipPointerPosition
  showPointer?: boolean
  size?: "sm" | "lg"
  supportText?: string
  triggerLabel: string
  variant?: "dark" | "default"
}) {
  return (
    <Tooltip open>
      <TooltipTrigger asChild>
        <Button
          aria-label={triggerLabel}
          size={size === "lg" ? "sm" : "icon-sm"}
          variant={variant === "default" ? "outline" : "secondary"}
        >
          {size === "lg" ? (
            triggerLabel
          ) : pointerPosition === "none" ? (
            <SettingsIcon aria-hidden="true" />
          ) : (
            <InfoIcon aria-hidden="true" />
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent
        dir={direction}
        forceMount
        pointerPosition={pointerPosition}
        showPointer={showPointer}
        size={size}
        supportText={supportText}
        variant={variant}
      >
        {label}
      </TooltipContent>
    </Tooltip>
  )
}
