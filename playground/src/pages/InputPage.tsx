import * as React from "react"
import { CreditCardIcon, SearchIcon } from "lucide-react"

import { InputActionsDemo } from "../../../registry/examples/input-actions-demo"
import inputActionsSource from "../../../registry/examples/input-actions-demo.tsx?raw"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import { Input } from "@/components/ui/input"
import {
  inputKinds,
  inputSizes,
  inputStates,
  inputVariants,
  type InputDirection,
  type InputKind,
  type InputState,
} from "./shared/specs"

// Rendered through the shared shell, which appends RegistryComponentDocs
// (installation, usage, composition, API reference, RTL, live variants).

const inputDemoTags = [{ label: "Label" }, { label: "Label" }, { label: "Label" }]
const inputDemoRtlTags = [
  { label: "ملصق" },
  { label: "ملصق" },
  { label: "ملصق" },
]

function getInputDemoProps(
  direction: InputDirection,
  kind: InputKind
): React.ComponentProps<typeof Input> {
  const isTagKind = kind === "tags" || kind === "inline-tags"

  return {
    buttonLabel: "Button",
    errorMessage: direction === "rtl" ? "رسالة خطأ" : "Error message",
    inlineLeadingAddon: "https://",
    inlineTrailingAddon: ".com",
    label: direction === "rtl" ? "ملصق" : "Label",
    leadingAddon: "https://",
    message: direction === "rtl" ? "نص توضيحي" : "This is a hint text",
    optionalText: direction === "rtl" ? "(خياري)" : "(Optional)",
    placeholder:
      direction === "rtl"
        ? isTagKind
          ? "أضف وسم"
          : "النص"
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
          ? "نص هنا"
          : "Text here",
  }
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

const baseCode = `import { Input } from "@/components/ui/input"

export function InputBase() {
  return (
    <Input
      label="Label"
      message="This is a hint text"
      placeholder="Placeholder"
    />
  )
}`

const demoPropsCode = `const demoProps = {
  buttonLabel: "Button",
  errorMessage: "Error message",
  inlineLeadingAddon: "https://",
  inlineTrailingAddon: ".com",
  label: "Label",
  leadingAddon: "https://",
  message: "This is a hint text",
  optionalText: "(Optional)",
  placeholder: "Placeholder",
  quantityLabel: "Quantity",
  trailingAddon: ".com",
  valueText: "Text here",
}
const demoTags = [{ label: "Label" }, { label: "Label" }, { label: "Label" }]`

const kindsCode = `${demoPropsCode}

<div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--bh-input-width)),1fr))]">
  {inputKinds.map(({ id, label }) => {
    const isTagKind = id === "tags" || id === "inline-tags"
    const isQuantity = id === "quantity" || id === "quantity-2"

    return (
      <div key={id} className="grid min-w-0 gap-2">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <Input
          {...demoProps}
          kind={id}
          placeholder={isTagKind ? "Add tag" : "Placeholder"}
          state={isTagKind || isQuantity ? "filled" : "default"}
          tags={isTagKind ? demoTags : undefined}
          valueText={isQuantity ? "1" : "Text here"}
        />
      </div>
    )
  })}
</div>`

const statesCode = `<div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--bh-input-width)),1fr))]">
  <Input {...demoProps} state="default" />
  <Input {...demoProps} state="filled" />
  <Input {...demoProps} state="error" />
  <Input {...demoProps} state="disabled" />
</div>`

const sizesCode = `<div className="grid gap-5 sm:grid-cols-2">
  <Input {...demoProps} size="lg" state="filled" />
  <Input {...demoProps} size="md" state="filled" />
</div>`

const stylesCode = `<div className="grid gap-5 xl:grid-cols-2">
  {inputVariants.map((variant) => (
    <div key={variant.id} className="grid gap-4">
      {inputSizes.map((size) => (
        <div key={size.id} className="grid gap-4 sm:grid-cols-2">
          {inputStates.map((state) => (
            <Input
              key={state.id}
              {...demoProps}
              size={size.id}
              state={state.id}
              variant={variant.id}
            />
          ))}
        </div>
      ))}
    </div>
  ))}
</div>`

const iconsCode = `import { CreditCardIcon, SearchIcon } from "lucide-react"

<div className="grid gap-5 sm:grid-cols-2">
  <Input {...demoProps} leadingIcon={<SearchIcon aria-hidden="true" />} />
  <Input
    {...demoProps}
    state="filled"
    trailingIcon={<CreditCardIcon aria-hidden="true" />}
  />
  <Input {...demoProps} showAtSign showInfo state="filled" />
  <Input {...demoProps} kind="shortcut" shortcutKeys={["Mod", "K"]} />
</div>`

const labelCode = `<div className="grid gap-5 sm:grid-cols-2">
  <Input {...demoProps} isRequired />
  <Input {...demoProps} isOptional />
  <Input {...demoProps} hasLabel={false} hasHelperText={false} />
  <Input {...demoProps} hasHelperText={false} />
</div>`

const rtlCode = `const rtlProps = {
  ...demoProps,
  errorMessage: "رسالة خطأ",
  label: "ملصق",
  message: "نص توضيحي",
  optionalText: "(خياري)",
  placeholder: "النص",
  valueText: "نص هنا",
}
const rtlTags = [{ label: "ملصق" }, { label: "ملصق" }, { label: "ملصق" }]

<div dir="rtl" className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--bh-input-width)),1fr))]">
  {inputKinds.map(({ id, label }) => {
    const isTagKind = id === "tags" || id === "inline-tags"
    const isQuantity = id === "quantity" || id === "quantity-2"

    return (
      <div key={id} className="grid min-w-0 gap-2">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <Input
          {...rtlProps}
          dir="rtl"
          kind={id}
          placeholder={isTagKind ? "أضف وسم" : "النص"}
          state={isTagKind || isQuantity ? "filled" : "default"}
          tags={isTagKind ? rtlTags : undefined}
          valueText={isQuantity ? "1" : "نص هنا"}
        />
      </div>
    )
  })}
</div>`

export function InputPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="input"
      title="Input"
      description="Single-line text control from Figma node 465:7062: twelve composition kinds, default and soft surfaces, lg and md sizes, default/filled/error/disabled states, and bilingual RTL layout."
      tokens={tokens}
      base={{
        children: (
          <Input
            label="Label"
            message="This is a hint text"
            placeholder="Placeholder"
          />
        ),
        code: baseCode,
        description:
          "A default input with a label, hint text, and placeholder. Every alternative below changes one axis of this component.",
      }}
      anatomy={{
        measureSelector: "[data-slot=input-content]",
        options: [
          {
            id: "size",
            label: "Size",
            values: inputSizes.map((size) => ({
              id: size.id,
              label: size.id,
            })),
          },
          {
            id: "variant",
            label: "Variant",
            values: inputVariants.map((variant) => ({
              id: variant.id,
              label: variant.label,
            })),
          },
          {
            id: "state",
            label: "State",
            values: inputStates.map((state) => ({
              id: state.id,
              label: state.label,
            })),
          },
        ],
        render: (selection) => (
          <Input
            placeholder="Placeholder"
            size={selection.size as "lg" | "md" | "comfortable"}
            state={
              selection.state as "default" | "filled" | "error" | "disabled"
            }
            valueText="Text here"
            variant={selection.variant as "default" | "soft"}
          />
        ),
      }}
      alternatives={inputAlternatives}
    />
  )
}

const inputAlternatives: DocAlternative[] = [
  {
    id: "actions",
    title: "Quantity and actions",
    description:
      "Quantity buttons and typing share native onChange. The Apply segment uses buttonProps.onClick to submit the current values to this example.",
    code: inputActionsSource,
    children: <InputActionsDemo />,
  },
  {
    id: "kinds",
    title: "Kinds",
    description:
      "All twelve Figma composition kinds: shortcut chip, segmented add-ons, inline add-ons, tag lists, dropdown and button segments, and both quantity steppers.",
    code: kindsCode,
    children: (
      <div className="grid w-full gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--bh-input-width)),1fr))]">
        {inputKinds.map((kind) => (
          <div key={kind.id} className="grid min-w-0 gap-2">
            <p className="text-xs font-medium text-muted-foreground">
              {kind.label}
            </p>
            <Input
              {...getInputDemoProps("ltr", kind.id)}
              kind={kind.id}
              state={getInputPreviewState(kind.id, "default")}
            />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "states",
    title: "States",
    description:
      "Default, filled, error, and disabled. Error swaps the inset ring to the danger alias and sets `aria-invalid` on the control.",
    code: statesCode,
    children: (
      <div className="grid w-full gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--bh-input-width)),1fr))]">
        {inputStates.map((state) => (
          <Input
            {...getInputDemoProps("ltr", "default")}
            key={state.id}
            state={state.id}
          />
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Large and medium. Only the surface height and the inline padding change; type scale and radius stay on the same aliases.",
    code: sizesCode,
    children: (
      <div className="grid w-full gap-5 sm:grid-cols-2">
        {inputSizes.map((size) => (
          <Input
            {...getInputDemoProps("ltr", "default")}
            key={size.id}
            size={size.id}
            state="filled"
          />
        ))}
      </div>
    ),
  },
  {
    id: "styles",
    title: "Styles and sizes",
    description:
      "The default and soft surfaces across both sizes and all four states, the way the Figma component set is organised.",
    code: stylesCode,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-2">
        {inputVariants.map((variant) => (
          <div
            key={variant.id}
            className="grid min-w-0 gap-4 rounded-md border border-border bg-background p-4"
          >
            <p className="text-sm font-medium">{variant.label}</p>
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
        ))}
      </div>
    ),
  },
  {
    id: "icons",
    title: "Optional icons and shortcut",
    description:
      "Custom icon nodes enable their 20px slots, semantic booleans request the at-sign or information affordance explicitly, and shortcutKeys renders one compact platform-aware shortcut chip.",
    code: iconsCode,
    children: (
      <div className="grid w-full gap-5 sm:grid-cols-2">
        <Input
          {...getInputDemoProps("ltr", "default")}
          leadingIcon={<SearchIcon aria-hidden="true" />}
        />
        <Input
          {...getInputDemoProps("ltr", "default")}
          state="filled"
          trailingIcon={<CreditCardIcon aria-hidden="true" />}
        />
        <Input
          {...getInputDemoProps("ltr", "default")}
          showAtSign
          showInfo
          state="filled"
        />
        <Input
          {...getInputDemoProps("ltr", "shortcut")}
          kind="shortcut"
          shortcutKeys={["Mod", "K"]}
        />
      </div>
    ),
  },
  {
    id: "label-and-helper",
    title: "Label and helper",
    description:
      "The required marker also exposes aria-required without enabling native validation. This group also covers the optional suffix, helper-only row, and bare surface.",
    code: labelCode,
    children: (
      <div className="grid w-full gap-5 sm:grid-cols-2">
        <Input {...getInputDemoProps("ltr", "default")} isRequired />
        <Input {...getInputDemoProps("ltr", "default")} isOptional />
        <Input
          {...getInputDemoProps("ltr", "default")}
          hasHelperText={false}
          hasLabel={false}
        />
        <Input {...getInputDemoProps("ltr", "default")} hasHelperText={false} />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "All twelve kinds with Arabic copy. Segments, steppers, tags, and addons swap sides from logical properties with no per-locale override.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--bh-input-width)),1fr))]">
        {inputKinds.map((kind) => (
          <div key={kind.id} className="grid min-w-0 gap-2">
            <p className="text-xs font-medium text-muted-foreground">
              {kind.label}
            </p>
            <Input
              {...getInputDemoProps("rtl", kind.id)}
              dir="rtl"
              kind={kind.id}
              state={getInputPreviewState(kind.id, "default")}
            />
          </div>
        ))}
      </div>
    ),
  },
]
