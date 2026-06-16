import * as React from "react"
import {
  ComponentPageHeader,
  PropertySection,
  SectionHeader,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  textareaDirections,
  textareaModes,
  textareaShadowSpecs,
  textareaStates,
  textareaTokenNames,
  type TextareaDirection,
  type TextareaMode,
  type TextareaState,
} from "./shared/specs"

const textareaDemoTags = [{ label: "Label", removeLabel: "Remove tag" }]
const textareaDemoRtlTags = [
  {
    label: "\u0645\u0644\u0635\u0642",
    removeLabel: "\u0625\u0632\u0627\u0644\u0629 \u0648\u0633\u0645",
  },
]

function getTextareaDemoProps(
  direction: TextareaDirection,
  mode: TextareaMode
): React.ComponentProps<typeof Textarea> {
  const isTags = mode === "tags"

  return {
    bodyText:
      direction === "rtl"
        ? "\u062a\u0648\u0641\u0631 \u0628\u0646\u064a\u062a\u0646\u0627 \u0627\u0644\u062a\u062d\u062a\u064a\u0629 \u0627\u0644\u0645\u062a\u0642\u062f\u0645\u0629 \u0644\u0644\u0625\u0633\u062a\u062f\u0644\u0627\u0644 \u0623\u0648\u0642\u0627\u062a \u0627\u0633\u062a\u062c\u0627\u0628\u0629 \u0642\u0635\u064a\u0631\u0629 \u0644\u0644\u063a\u0627\u064a\u0629."
        : "Our advanced inference infrastructure provides extremely short response.",
    errorMessage:
      direction === "rtl" ? "\u0631\u0633\u0627\u0644\u0629 \u062e\u0637\u0623" : "Error message",
    label: direction === "rtl" ? "\u0645\u0644\u0635\u0642" : "Label",
    message:
      direction === "rtl"
        ? "\u0647\u0630\u0647 \u0646\u0635 \u062a\u0644\u0645\u064a\u062d."
        : "This is a hint text",
    optionalText: direction === "rtl" ? "(\u062e\u064a\u0627\u0631\u064a)" : "(Optional)",
    placeholder:
      direction === "rtl"
        ? isTags
          ? "\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062a"
          : "\u0627\u0643\u062a\u0628 \u0627\u0644\u0646\u0635 \u0647\u0646\u0627"
        : isTags
          ? "Add tags"
          : "Type text here",
    tagInputText: direction === "rtl" ? "\u0628\u0631\u0627\u0646\u062f\u0648..." : "Brando...",
    tags: isTags
      ? direction === "rtl"
        ? textareaDemoRtlTags
        : textareaDemoTags
      : undefined,
  }
}

export function TextareaPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="textarea" className="pb-8">
      <ComponentPageHeader
        title="Textarea"
        description="Focused inspection page for Figma node 204:38558: default and tags modes, label and helper text, placeholder, filled, disabled, error, and RTL states."
      />

      <RegistryComponentDocs componentId="textarea" omitSections={["visualReference"]} />

      
      <section id="textarea-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Figma Matrix"
          description="The 24 variants from the component set: default and tags modes across LTR and RTL, including error states where Figma defines them."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {textareaDirections.map((item) => (
            <TextareaMatrixCard key={item.id} direction={item.id} />
          ))}
        </div>
      </section>

          </section>
  )
}
function TextareaMatrixCard({
  direction,
}: {
  direction: TextareaDirection
}) {
  return (
    <div className="min-w-0 rounded-md border border-border bg-card p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">
            {direction === "rtl" ? "RTL" : "LTR"}
          </h3>
          <p className="text-xs text-muted-foreground">
            Placeholder, filled, disabled, and supported error rows
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-5">
        <TextareaMatrixSection direction={direction} hasError={false} />
        <TextareaMatrixSection direction={direction} hasError />
      </div>
    </div>
  )
}

function TextareaMatrixSection({
  direction,
  hasError,
}: {
  direction: TextareaDirection
  hasError: boolean
}) {
  const states = hasError
    ? textareaStates.filter((item) => item.supportsError)
    : textareaStates

  return (
    <div className="grid gap-3">
      <p className="text-xs font-medium text-muted-foreground">
        {hasError ? "Error" : "Base"}
      </p>
      <div className="grid gap-4">
        {textareaModes.map((mode) => (
          <div key={`${direction}-${mode.id}-${hasError}`} className="grid gap-3">
            <p className="text-xs font-medium">{mode.label}</p>
            <div className="grid gap-4">
              {states.map((state) => (
                <TextareaMatrixPreview
                  key={`${direction}-${mode.id}-${state.id}-${hasError}`}
                  direction={direction}
                  hasError={hasError}
                  mode={mode.id}
                  state={state.id}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TextareaMatrixPreview({
  direction,
  hasError,
  mode,
  state,
}: {
  direction: TextareaDirection
  hasError: boolean
  mode: TextareaMode
  state: TextareaState
}) {
  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="font-medium">
          {mode} / {state}
        </p>
        <p className="text-muted-foreground">
          {direction}
          {hasError ? " / error" : ""}
        </p>
      </div>
      <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
        <Textarea
          {...getTextareaDemoProps(direction, mode)}
          dir={direction}
          hasError={hasError}
          state={state}
          type={mode}
        />
      </div>
    </div>
  )
}
function supportsTextareaError(state: TextareaState) {
  return state === "placeholder" || state === "filled"
}
