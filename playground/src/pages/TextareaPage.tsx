import * as React from "react"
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

      <TextareaZoomInspector direction={direction} tokens={tokens} />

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

      <section id="textarea-tokens" className="pt-8">
        <SectionHeader
          title="Tokens And Shadows"
          description="Textarea dimensions, typography, borders, colors, icons, tags, and the Figma Shadow/component/default effect."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
          <TextareaShadowTable tokens={tokens} />
          <TextareaTokenTable tokens={tokens} />
        </div>
      </section>
    </section>
  )
}

function TextareaZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [mode, setMode] = React.useState<TextareaMode>("default")
  const [state, setState] = React.useState<TextareaState>("placeholder")
  const [previewDirection, setPreviewDirection] =
    React.useState<TextareaDirection>(direction)
  const [hasError, setHasError] = React.useState(false)
  const [zoom, setZoom] = React.useState(1.75)
  const effectiveError = hasError && supportsTextareaError(state)
  const shadowToken = state === "disabled" ? "none" : "--shadow-textarea"

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <ComponentInspector
      id="textarea-inspector"
      description="Inspect one Textarea variant at a larger scale, including mode, state, direction, error styling, typography, and surface shadow."
      canvasTitle="Textarea Canvas"
      canvasSummary={`${mode} / ${state} / ${previewDirection.toUpperCase()}${effectiveError ? " / error" : ""}`}
      selectedNode="Textarea"
      controls={
        <>
          <ControlGroup label="Mode">
            {textareaModes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={mode === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setMode(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="State">
            {textareaStates.map((item) => (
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
            {textareaDirections.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={previewDirection === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDirection(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Error">
            <Button
              type="button"
              variant={!hasError ? "default" : "outline"}
              size="sm"
              onClick={() => setHasError(false)}
            >
              Off
            </Button>
            <Button
              type="button"
              variant={hasError ? "default" : "outline"}
              size="sm"
              disabled={!supportsTextareaError(state)}
              onClick={() => setHasError(true)}
            >
              On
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
                ["Figma node", "204:38558"],
                ["Mode", mode],
                ["State", state],
                ["Direction", previewDirection.toUpperCase()],
                ["Error", effectiveError ? "On" : "Off"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Width", tokens["--bh-textarea-width"] || "-"],
                ["Surface min height", tokens["--bh-textarea-min-height"] || "-"],
                ["Padding", tokens["--bh-textarea-padding"] || "-"],
                ["Gap", tokens["--bh-textarea-gap"] || "-"],
                ["Radius", tokens["--bh-textarea-radius"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Typography">
            <InspectorPropertyRows
              rows={[
                ["Body text", "Body/body-md (base)/regular"],
                ["Helper text", "Body/body-xs/regular"],
                ["Label text", "Body/body-sm/medium"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Effects">
            <InspectorPropertyRows
              rows={[
                ["Shadow token", shadowToken],
                [
                  "Shadow value",
                  shadowToken === "none" ? "none" : tokens[shadowToken] || "-",
                ],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        direction={previewDirection}
        baseWidth={440}
        baseHeight={230}
      >
        <Textarea
          {...getTextareaDemoProps(previewDirection, mode)}
          dir={previewDirection}
          hasError={effectiveError}
          state={state}
          type={mode}
        />
      </ZoomStage>
    </ComponentInspector>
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

function TextareaTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Textarea Tokens</h3>
      <div className="mt-4 grid gap-2">
        {textareaTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function TextareaShadowTable({
  tokens,
}: {
  tokens: Record<string, string>
}) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Token</th>
              <th>Layers</th>
              <th>Usage</th>
              <th>Current value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {textareaShadowSpecs.map((shadow) => (
              <tr key={shadow.token} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{shadow.token}</td>
                <td>{shadow.layers}</td>
                <td>{shadow.usage}</td>
                <td className="max-w-[24rem] truncate text-muted-foreground">
                  {tokens[shadow.token] || "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function supportsTextareaError(state: TextareaState) {
  return state === "placeholder" || state === "filled"
}
