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

// One Banha event sign-up: the work email is the shared field, and each
// kind swaps in the field it suits (website, interests, phone, guests, promo code).
type InputDemoCopy = {
  buttonLabel?: string
  label?: string
  message?: string
  placeholder?: string
  valueText?: string
}

const inputDemoTags = [{ label: "Design" }, { label: "Code" }, { label: "Data" }]
const inputDemoRtlTags = [
  { label: "تصميم" },
  { label: "برمجة" },
  { label: "بيانات" },
]

const inputKindCopy: Record<InputKind, InputDemoCopy> = {
  default: {},
  shortcut: { label: "Sessions", message: "Talks, workshops and tours.", placeholder: "Search sessions" },
  "add-on": { label: "Website", message: "Printed on your badge.", placeholder: "banhaten" },
  "inline-add-on": { label: "Website", message: "Printed on your badge.", placeholder: "banhaten" },
  tags: { label: "Interests", message: "Pick up to five.", placeholder: "Add interest" },
  "inline-tags": { label: "Interests", message: "Pick up to five.", placeholder: "Add interest" },
  "trailing-dropdown": { buttonLabel: "EGP", label: "Donation", message: "Goes to the Banha youth center.", placeholder: "250" },
  "leading-dropdown": { buttonLabel: "EG", label: "Phone", message: "We'll text your ticket.", placeholder: "10 1234 5678" },
  quantity: { label: "Guests", message: "Up to 3 guests each.", valueText: "2" },
  "quantity-2": { label: "Guests", message: "Up to 3 guests each.", valueText: "2" },
  "trailing-button": { buttonLabel: "Apply", label: "Promo code", message: "Students get 50% off.", placeholder: "BANHA26" },
  "leading-button": { buttonLabel: "Paste", label: "Promo code", message: "Students get 50% off.", placeholder: "BANHA26" },
}

const inputKindRtlCopy: Record<InputKind, InputDemoCopy> = {
  default: {},
  shortcut: { label: "الجلسات", message: "محاضرات وورش وجولات.", placeholder: "ابحث في الجلسات" },
  "add-on": { label: "الموقع الإلكتروني", message: "يُطبع على بطاقتك.", placeholder: "banhaten" },
  "inline-add-on": { label: "الموقع الإلكتروني", message: "يُطبع على بطاقتك.", placeholder: "banhaten" },
  tags: { label: "الاهتمامات", message: "اختر حتى خمسة.", placeholder: "أضف اهتماماً" },
  "inline-tags": { label: "الاهتمامات", message: "اختر حتى خمسة.", placeholder: "أضف اهتماماً" },
  "trailing-dropdown": { buttonLabel: "ج.م", label: "التبرع", message: "يذهب إلى مركز شباب بنها.", placeholder: "250" },
  "leading-dropdown": { buttonLabel: "مصر", label: "الهاتف", message: "سنرسل تذكرتك برسالة نصية.", placeholder: "10 1234 5678" },
  quantity: { label: "الضيوف", message: "حتى 3 ضيوف لكل شخص.", valueText: "2" },
  "quantity-2": { label: "الضيوف", message: "حتى 3 ضيوف لكل شخص.", valueText: "2" },
  "trailing-button": { buttonLabel: "تطبيق", label: "رمز الخصم", message: "خصم 50% للطلاب.", placeholder: "BANHA26" },
  "leading-button": { buttonLabel: "لصق", label: "رمز الخصم", message: "خصم 50% للطلاب.", placeholder: "BANHA26" },
}

function getInputDemoProps(
  direction: InputDirection,
  kind: InputKind
): React.ComponentProps<typeof Input> {
  const isRtl = direction === "rtl"
  const isTagKind = kind === "tags" || kind === "inline-tags"

  return {
    errorMessage: isRtl ? "أدخل بريداً إلكترونياً صالحاً." : "Enter a valid email address.",
    inlineLeadingAddon: "https://",
    inlineTrailingAddon: ".com",
    label: isRtl ? "البريد الإلكتروني للعمل" : "Work email",
    leadingAddon: "https://",
    message: isRtl ? "سنرسل رابط تأكيد." : "We'll send a confirmation link.",
    optionalText: isRtl ? "(اختياري)" : "(Optional)",
    placeholder: "name@banhaten.com",
    quantityLabel: isRtl ? "الضيوف" : "Guests",
    tags: isTagKind ? (isRtl ? inputDemoRtlTags : inputDemoTags) : undefined,
    trailingAddon: ".com",
    valueText: "menna@banhaten.com",
    ...(isRtl ? inputKindRtlCopy : inputKindCopy)[kind],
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
      label="Work email"
      message="We'll send a confirmation link."
      placeholder="name@banhaten.com"
    />
  )
}`

const demoPropsCode = `const demoProps = {
  errorMessage: "Enter a valid email address.",
  inlineLeadingAddon: "https://",
  inlineTrailingAddon: ".com",
  label: "Work email",
  leadingAddon: "https://",
  message: "We'll send a confirmation link.",
  optionalText: "(Optional)",
  placeholder: "name@banhaten.com",
  quantityLabel: "Guests",
  trailingAddon: ".com",
  valueText: "menna@banhaten.com",
}
const demoTags = [{ label: "Design" }, { label: "Code" }, { label: "Data" }]`

const kindsCode = `${demoPropsCode}

// One event sign-up: each kind swaps in the field it suits.
const kindCopy = {
  default: {},
  shortcut: { label: "Sessions", message: "Talks, workshops and tours.", placeholder: "Search sessions" },
  "add-on": { label: "Website", message: "Printed on your badge.", placeholder: "banhaten" },
  "inline-add-on": { label: "Website", message: "Printed on your badge.", placeholder: "banhaten" },
  tags: { label: "Interests", message: "Pick up to five.", placeholder: "Add interest" },
  "inline-tags": { label: "Interests", message: "Pick up to five.", placeholder: "Add interest" },
  "trailing-dropdown": { buttonLabel: "EGP", label: "Donation", message: "Goes to the Banha youth center.", placeholder: "250" },
  "leading-dropdown": { buttonLabel: "EG", label: "Phone", message: "We'll text your ticket.", placeholder: "10 1234 5678" },
  quantity: { label: "Guests", message: "Up to 3 guests each.", valueText: "2" },
  "quantity-2": { label: "Guests", message: "Up to 3 guests each.", valueText: "2" },
  "trailing-button": { buttonLabel: "Apply", label: "Promo code", message: "Students get 50% off.", placeholder: "BANHA26" },
  "leading-button": { buttonLabel: "Paste", label: "Promo code", message: "Students get 50% off.", placeholder: "BANHA26" },
}

<div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--bh-input-width)),1fr))]">
  {inputKinds.map(({ id, label }) => {
    const isTagKind = id === "tags" || id === "inline-tags"
    const isQuantity = id === "quantity" || id === "quantity-2"

    return (
      <div key={id} className="grid min-w-0 gap-2">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <Input
          {...demoProps}
          {...kindCopy[id]}
          kind={id}
          state={isTagKind || isQuantity ? "filled" : "default"}
          tags={isTagKind ? demoTags : undefined}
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
  <Input
    {...demoProps}
    label="Search"
    leadingIcon={<SearchIcon aria-hidden="true" />}
    message="Try a station or a time."
    placeholder="Trains to Ramses"
  />
  <Input
    {...demoProps}
    label="Card number"
    message="Tickets are EGP 150 each."
    state="filled"
    trailingIcon={<CreditCardIcon aria-hidden="true" />}
    valueText="4242 4242 4242 4242"
  />
  <Input {...demoProps} showAtSign showInfo state="filled" />
  <Input
    {...demoProps}
    kind="shortcut"
    label="Sessions"
    message="Talks, workshops and tours."
    placeholder="Search sessions"
    shortcutKeys={["Mod", "K"]}
  />
</div>`

const labelCode = `<div className="grid gap-5 sm:grid-cols-2">
  <Input {...demoProps} isRequired />
  <Input {...demoProps} isOptional />
  <Input {...demoProps} hasLabel={false} hasHelperText={false} />
  <Input {...demoProps} hasHelperText={false} />
</div>`

const rtlCode = `const rtlProps = {
  ...demoProps,
  errorMessage: "أدخل بريداً إلكترونياً صالحاً.",
  label: "البريد الإلكتروني للعمل",
  message: "سنرسل رابط تأكيد.",
  optionalText: "(اختياري)",
  quantityLabel: "الضيوف",
}
const rtlTags = [{ label: "تصميم" }, { label: "برمجة" }, { label: "بيانات" }]
const rtlKindCopy = {
  default: {},
  shortcut: { label: "الجلسات", message: "محاضرات وورش وجولات.", placeholder: "ابحث في الجلسات" },
  "add-on": { label: "الموقع الإلكتروني", message: "يُطبع على بطاقتك.", placeholder: "banhaten" },
  "inline-add-on": { label: "الموقع الإلكتروني", message: "يُطبع على بطاقتك.", placeholder: "banhaten" },
  tags: { label: "الاهتمامات", message: "اختر حتى خمسة.", placeholder: "أضف اهتماماً" },
  "inline-tags": { label: "الاهتمامات", message: "اختر حتى خمسة.", placeholder: "أضف اهتماماً" },
  "trailing-dropdown": { buttonLabel: "ج.م", label: "التبرع", message: "يذهب إلى مركز شباب بنها.", placeholder: "250" },
  "leading-dropdown": { buttonLabel: "مصر", label: "الهاتف", message: "سنرسل تذكرتك برسالة نصية.", placeholder: "10 1234 5678" },
  quantity: { label: "الضيوف", message: "حتى 3 ضيوف لكل شخص.", valueText: "2" },
  "quantity-2": { label: "الضيوف", message: "حتى 3 ضيوف لكل شخص.", valueText: "2" },
  "trailing-button": { buttonLabel: "تطبيق", label: "رمز الخصم", message: "خصم 50% للطلاب.", placeholder: "BANHA26" },
  "leading-button": { buttonLabel: "لصق", label: "رمز الخصم", message: "خصم 50% للطلاب.", placeholder: "BANHA26" },
}

<div dir="rtl" className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--bh-input-width)),1fr))]">
  {inputKinds.map(({ id, label }) => {
    const isTagKind = id === "tags" || id === "inline-tags"
    const isQuantity = id === "quantity" || id === "quantity-2"

    return (
      <div key={id} className="grid min-w-0 gap-2">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <Input
          {...rtlProps}
          {...rtlKindCopy[id]}
          dir="rtl"
          kind={id}
          state={isTagKind || isQuantity ? "filled" : "default"}
          tags={isTagKind ? rtlTags : undefined}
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
            label="Work email"
            message="We'll send a confirmation link."
            placeholder="name@banhaten.com"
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
            placeholder="name@banhaten.com"
            size={selection.size as "lg" | "md" | "comfortable"}
            state={
              selection.state as "default" | "filled" | "error" | "disabled"
            }
            valueText="menna@banhaten.com"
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
          label="Search"
          leadingIcon={<SearchIcon aria-hidden="true" />}
          message="Try a station or a time."
          placeholder="Trains to Ramses"
        />
        <Input
          {...getInputDemoProps("ltr", "default")}
          label="Card number"
          message="Tickets are EGP 150 each."
          state="filled"
          trailingIcon={<CreditCardIcon aria-hidden="true" />}
          valueText="4242 4242 4242 4242"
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
