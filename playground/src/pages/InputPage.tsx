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
import { Input } from "@/components/ui/input"
import {
  inputDirections,
  inputKinds,
  inputShadowSpecs,
  inputSizes,
  inputStates,
  inputTokenNames,
  inputVariants,
  type InputDirection,
  type InputKind,
  type InputSize,
  type InputState,
  type InputVariant,
} from "./shared/specs"

const inputDemoTags = [
  { label: "Label" },
  { label: "Label" },
  { label: "Label" },
]
const inputDemoRtlTags = [
  { label: "\u0645\u0644\u0635\u0642" },
  { label: "\u0645\u0644\u0635\u0642" },
  { label: "\u0645\u0644\u0635\u0642" },
]

function getInputDemoProps(
  direction: InputDirection,
  kind: InputKind
): React.ComponentProps<typeof Input> {
  const isTagKind = kind === "tags" || kind === "inline-tags"

  return {
    buttonLabel: "Button",
    errorMessage:
      direction === "rtl" ? "\u0631\u0633\u0627\u0644\u0629 \u062e\u0637\u0623" : "Error message",
    inlineLeadingAddon: "https://",
    inlineTrailingAddon: ".com",
    label: direction === "rtl" ? "\u0645\u0644\u0635\u0642" : "Label",
    leadingAddon: "https://",
    message:
      direction === "rtl"
        ? "\u0647\u0630\u0627 \u0646\u0635 \u062a\u0644\u0645\u064a\u062d."
        : "This is a hint text",
    optionalText: direction === "rtl" ? "(\u062e\u064a\u0627\u0631\u064a)" : "(Optional)",
    placeholder:
      direction === "rtl"
        ? isTagKind
          ? "\u0623\u0636\u0641 \u0648\u0633\u0645"
          : "\u0627\u0644\u0646\u0635"
        : isTagKind
          ? "Add tag"
          : "Placeholder",
    quantityLabel: "Quantity",
    tags: isTagKind
      ? direction === "rtl"
        ? inputDemoRtlTags
        : inputDemoTags
      : undefined,
    trailingAddon: ".com",
    valueText:
      kind === "quantity" || kind === "quantity-2"
        ? "1"
        : direction === "rtl"
          ? "\u0646\u0635 \u0647\u0646\u0627"
          : "Text here",
  }
}

export function InputPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="input" className="pb-8">
      <ComponentPageHeader
        title="Input"
        description="Focused inspection page for Figma node 465:7062: 480 variants across type, default/soft style, lg/md size, default/focus/filled/error/disabled state, and LTR/RTL direction."
      />

      <RegistryComponentDocs componentId="input" omitSections={["visualReference"]} />

      <InputZoomInspector direction={direction} tokens={tokens} />

      <section id="input-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Figma Matrix"
          description="The 12 Figma input types rendered in LTR and RTL, using filled examples where the slot needs visible content."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {inputDirections.map((item) => (
            <InputMatrixCard key={item.id} direction={item.id} />
          ))}
        </div>
      </section>

      <section id="input-states" className="border-b border-border py-8">
        <SectionHeader
          title="States And Styles"
          description="Default input type across all Figma states, both surface styles, and both sizes."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {inputVariants.map((variant) => (
            <div key={variant.id} className="rounded-md border border-border bg-card p-4">
              <h3 className="text-sm font-semibold">{variant.label}</h3>
              <div className="mt-4 grid gap-4">
                {inputSizes.map((size) => (
                  <div key={`${variant.id}-${size.id}`} className="grid gap-3">
                    <p className="text-xs font-medium text-muted-foreground">
                      {size.label}
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {inputStates.map((state) => (
                        <Input
                          {...getInputDemoProps("ltr", "default")}
                          key={`${variant.id}-${size.id}-${state.id}`}
                          size={size.id}
                          state={state.id}
                          variant={variant.id}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="input-tokens" className="pt-8">
        <SectionHeader
          title="Tokens And Shadows"
          description="Input dimensions, typography, colors, borders, add-on geometry, tag chips, focus ring, and component shadow resolve through existing Banhaten tokens."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
          <InputShadowTable tokens={tokens} />
          <InputTokenTable tokens={tokens} />
        </div>
      </section>
    </section>
  )
}

function InputZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [size, setSize] = React.useState<InputSize>("lg")
  const [kind, setKind] = React.useState<InputKind>("default")
  const [variant, setVariant] = React.useState<InputVariant>("default")
  const [state, setState] = React.useState<InputState>("default")
  const [previewDirection, setPreviewDirection] =
    React.useState<InputDirection>(direction)
  const [zoom, setZoom] = React.useState(1.7)
  const selectedSize =
    inputSizes.find((item) => item.id === size) || inputSizes[0]
  const previewState = getInputPreviewState(kind, state)
  const baseHeight =
    kind === "inline-tags" && previewState !== "default"
      ? selectedSize.rootHeight + 34
      : selectedSize.rootHeight + 4

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <ComponentInspector
      id="input-inspector"
      description="Inspect one Input variant at a larger scale, including the Figma type, state, size, style, direction, and exact token values."
      canvasTitle="Input Canvas"
      canvasSummary={`${kind} / ${previewState} / ${variant} / ${size} / ${previewDirection.toUpperCase()}`}
      selectedNode="Input"
      controls={
        <>
          <ControlGroup label="Type">
            {inputKinds.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={kind === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setKind(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Style">
            {inputVariants.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={variant === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setVariant(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Size">
            {inputSizes.map((item) => (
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
            {inputStates.map((item) => (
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
            {inputDirections.map((item) => (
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

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={2.5} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Figma node", "465:7062"],
                ["Type", kind],
                ["State", previewState],
                ["Style", variant],
                ["Size", size],
                ["Direction", previewDirection.toUpperCase()],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Width", tokens["--bh-input-width"] || "-"],
                [
                  "Field height",
                  size === "lg"
                    ? tokens["--bh-input-lg-height"] || "-"
                    : tokens["--bh-input-md-height"] || "-",
                ],
                ["Root height", `${selectedSize.rootHeight}px`],
                ["Radius", tokens["--bh-input-radius"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Typography">
            <InspectorPropertyRows
              rows={[["Text style", "Body/body-md (base)/regular"]]}
            />
          </PropertySection>

          <PropertySection title="Stroke And Effects">
            <InspectorPropertyRows
              rows={[
                ["Border", tokens["--bh-border-input"] || "-"],
                ["Focus", tokens["--bh-border-focus"] || "-"],
                ["Shadow", tokens["--shadow-input"] || "-"],
                ["Focus shadow", tokens["--shadow-input-focus-ring"] || "-"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        direction={previewDirection}
        baseWidth={380}
        baseHeight={baseHeight + 36}
      >
        <Input
          {...getInputDemoProps(previewDirection, kind)}
          dir={previewDirection}
          kind={kind}
          size={size}
          state={previewState}
          variant={variant}
        />
      </ZoomStage>
    </ComponentInspector>
  )
}

function InputMatrixCard({ direction }: { direction: InputDirection }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">{direction.toUpperCase()}</h3>
          <p className="text-xs text-muted-foreground">
            All Figma input types in default style and lg size.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4">
        {inputKinds.map((kind) => (
          <div key={`${direction}-${kind.id}`} className="grid gap-2">
            <p className="text-xs font-medium text-muted-foreground">
              {kind.label}
            </p>
            <Input
              {...getInputDemoProps(direction, kind.id)}
              dir={direction}
              kind={kind.id}
              state={getInputPreviewState(kind.id, "default")}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function InputShadowTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Token</th>
              <th>Layers</th>
              <th>Usage</th>
              <th>Computed Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {inputShadowSpecs.map((shadow) => (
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

function InputTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Input Tokens</h3>
      <div className="mt-4 grid gap-2">
        {inputTokenNames.map((token) => (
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

function getInputPreviewState(kind: InputKind, state: InputState) {
  if (
    state === "default" &&
    ["tags", "inline-tags", "quantity", "quantity-2"].includes(kind)
  ) {
    return "filled"
  }

  return state
}
