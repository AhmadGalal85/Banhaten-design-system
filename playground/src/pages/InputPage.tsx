import * as React from "react"
import {
  ComponentPageHeader,
  PropertySection,
  SectionHeader,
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

          </section>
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
function getInputPreviewState(kind: InputKind, state: InputState) {
  if (
    state === "default" &&
    ["tags", "inline-tags", "quantity", "quantity-2"].includes(kind)
  ) {
    return "filled"
  }

  return state
}
