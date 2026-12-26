import * as React from "react"
import { CreditCardIcon, SearchIcon } from "@/components/ui/icons"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import { Input } from "@/components/ui/input"
import { inputSizes, inputStates, inputVariants } from "./shared/specs"

// Rendered through the shared shell, which appends RegistryComponentDocs
// (installation, usage, composition, API reference, RTL, live variants).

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
      description="A single-line field for typing text, numbers or other short values."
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
            size={selection.size as "sm" | "md" | "lg"}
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

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ControlledExample() {
  const [name, setName] = React.useState("Menna")

  return (
    <div className="grid gap-3">
      <Input
        label="Name on the badge"
        onChange={(event) => setName(event.currentTarget.value)}
        value={name}
      />
      <p className="text-sm text-[var(--bh-content-subtle)]">
        Your badge reads: {name || "nothing yet"}
      </p>
    </div>
  )
}

function ButtonActionExample() {
  const [code, setCode] = React.useState("")
  const [applied, setApplied] = React.useState<string | null>(null)

  return (
    <div className="grid gap-3">
      <Input
        buttonLabel="Apply"
        buttonProps={{ onClick: () => setApplied(code.trim()) }}
        kind="trailing-button"
        label="Promo code"
        onChange={(event) => setCode(event.currentTarget.value)}
        placeholder="BANHA26"
        value={code}
      />
      {applied !== null && (
        <p className="text-sm text-[var(--bh-content-subtle)]" role="status">
          {applied ? `${applied} applied. Students get 50% off.` : "Enter a code first."}
        </p>
      )}
    </div>
  )
}

function QuantityExample() {
  const [guests, setGuests] = React.useState("2")

  return (
    <div className="grid gap-3">
      <Input
        kind="quantity"
        label="Guests"
        max={3}
        message="Up to 3 guests each."
        min={0}
        onChange={(event) => setGuests(event.currentTarget.value)}
        quantityLabel="guests"
        step={1}
        value={guests}
      />
      <p className="text-sm text-[var(--bh-content-subtle)]">
        Tickets: {Number(guests || 0) + 1} × EGP 150
      </p>
    </div>
  )
}

function CompactQuantityExample() {
  const [tickets, setTickets] = React.useState("2")

  return (
    <div className="flex w-full items-center justify-between gap-4">
      <div className="grid">
        <span className="text-sm font-medium text-[var(--bh-content-default)]">Workshop ticket</span>
        <span className="text-sm text-[var(--bh-content-subtle)]">
          EGP {Number(tickets || 0) * 150}
        </span>
      </div>
      <Input
        aria-label="Workshop tickets"
        kind="quantity-compact"
        max={10}
        min={0}
        onChange={(event) => setTickets(event.currentTarget.value)}
        quantityLabel="workshop tickets"
        value={tickets}
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const inputAlternatives: DocAlternative[] = [
  {
    id: "sizes",
    title: "Sizes",
    code: `<div className="grid w-full gap-5">
  <Input label="Small" placeholder="name@banhaten.com" size="sm" />
  <Input label="Medium" placeholder="name@banhaten.com" size="md" />
  <Input label="Large" placeholder="name@banhaten.com" size="lg" />
</div>`,
    children: (
      <div className="grid w-full gap-5">
        <Input label="Small" placeholder="name@banhaten.com" size="sm" />
        <Input label="Medium" placeholder="name@banhaten.com" size="md" />
        <Input label="Large" placeholder="name@banhaten.com" size="lg" />
      </div>
    ),
  },
  {
    id: "styles",
    title: "Variants",
    code: `<div className="grid w-full gap-5">
  <Input label="Default" placeholder="name@banhaten.com" variant="default" />
  <Input label="Soft" placeholder="name@banhaten.com" variant="soft" />
</div>`,
    children: (
      <div className="grid w-full gap-5">
        <Input label="Default" placeholder="name@banhaten.com" variant="default" />
        <Input label="Soft" placeholder="name@banhaten.com" variant="soft" />
      </div>
    ),
  },
  {
    id: "states",
    title: "Filled",
    code: `<Input
  label="Work email"
  message="We'll send a confirmation link."
  state="filled"
  valueText="menna@banhaten.com"
/>`,
    children: (
      <Input
        label="Work email"
        message="We'll send a confirmation link."
        state="filled"
        valueText="menna@banhaten.com"
      />
    ),
  },
  {
    id: "invalid",
    title: "Invalid",
    code: `<Input
  defaultValue="menna@banhaten"
  errorMessage="Enter a valid email address."
  label="Work email"
  state="error"
/>`,
    children: (
      <Input
        defaultValue="menna@banhaten"
        errorMessage="Enter a valid email address."
        label="Work email"
        state="error"
      />
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: `<Input
  defaultValue="menna@banhaten.com"
  disabled
  label="Work email"
  message="Ask your admin to change it."
/>`,
    children: (
      <Input
        defaultValue="menna@banhaten.com"
        disabled
        label="Work email"
        message="Ask your admin to change it."
      />
    ),
  },
  {
    id: "label-and-helper",
    title: "Required",
    code: `<Input
  isRequired
  label="Work email"
  message="We'll send a confirmation link."
  placeholder="name@banhaten.com"
/>`,
    children: (
      <Input
        isRequired
        label="Work email"
        message="We'll send a confirmation link."
        placeholder="name@banhaten.com"
      />
    ),
  },
  {
    id: "optional",
    title: "Optional",
    code: `<Input
  isOptional
  label="Company"
  optionalText="(Optional)"
  placeholder="Atrib Labs"
/>`,
    children: (
      <Input
        isOptional
        label="Company"
        optionalText="(Optional)"
        placeholder="Atrib Labs"
      />
    ),
  },
  {
    id: "label-info",
    title: "Label with info icon",
    code: `<Input
  hasLabelInformationIcon
  label="Badge name"
  message="Printed on your conference badge."
  placeholder="Menna"
/>`,
    children: (
      <Input
        hasLabelInformationIcon
        label="Badge name"
        message="Printed on your conference badge."
        placeholder="Menna"
      />
    ),
  },
  {
    id: "without-label",
    title: "Without a visible label",
    code: `<Input aria-label="Work email" placeholder="name@banhaten.com" />`,
    children: <Input aria-label="Work email" placeholder="name@banhaten.com" />,
  },
  {
    id: "icons",
    title: "Leading icon",
    code: `import { SearchIcon } from "@/components/ui/icons"

<Input
  label="Search"
  leadingIcon={<SearchIcon aria-hidden="true" />}
  message="Try a station or a time."
  placeholder="Trains to Cairo"
/>`,
    children: (
      <Input
        label="Search"
        leadingIcon={<SearchIcon aria-hidden="true" />}
        message="Try a station or a time."
        placeholder="Trains to Cairo"
      />
    ),
  },
  {
    id: "trailing-icon",
    title: "Trailing icon",
    code: `import { CreditCardIcon } from "@/components/ui/icons"

<Input
  inputMode="numeric"
  label="Card number"
  message="Tickets are EGP 150 each."
  placeholder="1234 5678 9012 3456"
  trailingIcon={<CreditCardIcon aria-hidden="true" />}
/>`,
    children: (
      <Input
        inputMode="numeric"
        label="Card number"
        message="Tickets are EGP 150 each."
        placeholder="1234 5678 9012 3456"
        trailingIcon={<CreditCardIcon aria-hidden="true" />}
      />
    ),
  },
  {
    id: "at-sign",
    title: "At sign",
    code: `<Input label="Username" placeholder="menna" showAtSign />`,
    children: <Input label="Username" placeholder="menna" showAtSign />,
  },
  {
    id: "info",
    title: "Info icon",
    code: `<Input label="Tax ID" placeholder="123-456-789" showInfo />`,
    children: <Input label="Tax ID" placeholder="123-456-789" showInfo />,
  },
  {
    id: "shortcut",
    title: "Shortcut",
    code: `<Input
  kind="shortcut"
  label="Sessions"
  placeholder="Search sessions"
  shortcutKeys={["Mod", "K"]}
/>`,
    children: (
      <Input
        kind="shortcut"
        label="Sessions"
        placeholder="Search sessions"
        shortcutKeys={["Mod", "K"]}
      />
    ),
  },
  {
    id: "add-ons",
    title: "Add-ons",
    code: `<Input
  kind="add-on"
  label="Website"
  leadingAddon="https://"
  placeholder="banhaten"
  trailingAddon=".com"
/>`,
    children: (
      <Input
        kind="add-on"
        label="Website"
        leadingAddon="https://"
        placeholder="banhaten"
        trailingAddon=".com"
      />
    ),
  },
  {
    id: "inline-add-ons",
    title: "Inline add-ons",
    code: `<Input
  inlineLeadingAddon="https://"
  inlineTrailingAddon=".com"
  kind="inline-add-on"
  label="Website"
  placeholder="banhaten"
/>`,
    children: (
      <Input
        inlineLeadingAddon="https://"
        inlineTrailingAddon=".com"
        kind="inline-add-on"
        label="Website"
        placeholder="banhaten"
      />
    ),
  },
  {
    id: "tags",
    title: "Tags",
    code: `<Input
  kind="tags"
  label="Interests"
  message="Pick up to five."
  placeholder="Add interest"
  tags={[{ label: "Design" }, { label: "Code" }, { label: "Data" }]}
/>`,
    children: (
      <Input
        kind="tags"
        label="Interests"
        message="Pick up to five."
        placeholder="Add interest"
        tags={[{ label: "Design" }, { label: "Code" }, { label: "Data" }]}
      />
    ),
  },
  {
    id: "inline-tags",
    title: "Inline tags",
    code: `<Input
  kind="inline-tags"
  label="Interests"
  message="Pick up to five."
  placeholder="Add interest"
  tags={[{ label: "Design" }, { label: "Code" }, { label: "Data" }]}
/>`,
    children: (
      <Input
        kind="inline-tags"
        label="Interests"
        message="Pick up to five."
        placeholder="Add interest"
        tags={[{ label: "Design" }, { label: "Code" }, { label: "Data" }]}
      />
    ),
  },
  {
    id: "leading-dropdown",
    title: "Leading dropdown",
    code: `<Input
  buttonLabel="EG"
  buttonProps={{ "aria-label": "Country code, Egypt" }}
  inputMode="tel"
  kind="leading-dropdown"
  label="Phone"
  message="We'll text your ticket."
  placeholder="10 1234 5678"
/>`,
    children: (
      <Input
        buttonLabel="EG"
        buttonProps={{ "aria-label": "Country code, Egypt" }}
        inputMode="tel"
        kind="leading-dropdown"
        label="Phone"
        message="We'll text your ticket."
        placeholder="10 1234 5678"
      />
    ),
  },
  {
    id: "trailing-dropdown",
    title: "Trailing dropdown",
    code: `<Input
  buttonLabel="EGP"
  buttonProps={{ "aria-label": "Currency, Egyptian pound" }}
  inputMode="decimal"
  kind="trailing-dropdown"
  label="Donation"
  message="Goes to the local youth center."
  placeholder="250"
/>`,
    children: (
      <Input
        buttonLabel="EGP"
        buttonProps={{ "aria-label": "Currency, Egyptian pound" }}
        inputMode="decimal"
        kind="trailing-dropdown"
        label="Donation"
        message="Goes to the local youth center."
        placeholder="250"
      />
    ),
  },
  {
    id: "leading-button",
    title: "Leading button",
    code: `<Input
  buttonLabel="Paste"
  kind="leading-button"
  label="Promo code"
  placeholder="BANHA26"
/>`,
    children: (
      <Input
        buttonLabel="Paste"
        kind="leading-button"
        label="Promo code"
        placeholder="BANHA26"
      />
    ),
  },
  {
    id: "trailing-button",
    title: "Trailing button",
    code: `<Input
  buttonLabel="Apply"
  kind="trailing-button"
  label="Promo code"
  placeholder="BANHA26"
/>`,
    children: (
      <Input
        buttonLabel="Apply"
        kind="trailing-button"
        label="Promo code"
        placeholder="BANHA26"
      />
    ),
  },
  {
    id: "actions",
    title: "Button action",
    code: `const [code, setCode] = React.useState("")
const [applied, setApplied] = React.useState<string | null>(null)

return (
  <div className="grid gap-3">
    <Input
      buttonLabel="Apply"
      buttonProps={{ onClick: () => setApplied(code.trim()) }}
      kind="trailing-button"
      label="Promo code"
      onChange={(event) => setCode(event.currentTarget.value)}
      placeholder="BANHA26"
      value={code}
    />
    {applied !== null && (
      <p className="text-sm text-[var(--bh-content-subtle)]" role="status">
        {applied ? \`\${applied} applied. Students get 50% off.\` : "Enter a code first."}
      </p>
    )}
  </div>
)`,
    children: <ButtonActionExample />,
  },
  {
    id: "quantity",
    title: "Quantity",
    code: `const [guests, setGuests] = React.useState("2")

return (
  <div className="grid gap-3">
    <Input
      kind="quantity"
      label="Guests"
      max={3}
      message="Up to 3 guests each."
      min={0}
      onChange={(event) => setGuests(event.currentTarget.value)}
      quantityLabel="guests"
      step={1}
      value={guests}
    />
    <p className="text-sm text-[var(--bh-content-subtle)]">
      Tickets: {Number(guests || 0) + 1} × EGP 150
    </p>
  </div>
)`,
    children: <QuantityExample />,
  },
  {
    id: "quantity-2",
    title: "Quantity with arrows",
    code: `<Input
  defaultValue="12"
  kind="quantity-2"
  label="Seats per table"
  max={20}
  min={1}
  quantityLabel="seats per table"
/>`,
    children: (
      <Input
        defaultValue="12"
        kind="quantity-2"
        label="Seats per table"
        max={20}
        min={1}
        quantityLabel="seats per table"
      />
    ),
  },
  {
    id: "quantity-compact",
    title: "Compact quantity",
    code: `const [tickets, setTickets] = React.useState("2")

return (
  <div className="flex w-full items-center justify-between gap-4">
    <div className="grid">
      <span className="text-sm font-medium text-[var(--bh-content-default)]">Workshop ticket</span>
      <span className="text-sm text-[var(--bh-content-subtle)]">
        EGP {Number(tickets || 0) * 150}
      </span>
    </div>
    <Input
      aria-label="Workshop tickets"
      kind="quantity-compact"
      max={10}
      min={0}
      onChange={(event) => setTickets(event.currentTarget.value)}
      quantityLabel="workshop tickets"
      value={tickets}
    />
  </div>
)`,
    children: <CompactQuantityExample />,
  },
  {
    id: "controlled",
    title: "Controlled",
    code: `const [name, setName] = React.useState("Menna")

return (
  <div className="grid gap-3">
    <Input
      label="Name on the badge"
      onChange={(event) => setName(event.currentTarget.value)}
      value={name}
    />
    <p className="text-sm text-[var(--bh-content-subtle)]">
      Your badge reads: {name || "nothing yet"}
    </p>
  </div>
)`,
    children: <ControlledExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="grid w-full gap-5">
  <Input
    dir="rtl"
    label="البريد الإلكتروني للعمل"
    message="سنرسل رابط تأكيد."
    placeholder="name@banhaten.com"
  />
  <Input
    buttonLabel="مصر"
    buttonProps={{ "aria-label": "رمز الدولة، مصر" }}
    dir="rtl"
    inputMode="tel"
    kind="leading-dropdown"
    label="الهاتف"
    message="سنرسل تذكرتك برسالة نصية."
    placeholder="10 1234 5678"
  />
  <Input
    defaultValue="2"
    dir="rtl"
    kind="quantity"
    label="الضيوف"
    max={3}
    message="حتى 3 ضيوف لكل شخص."
    min={0}
    quantityLabel="الضيوف"
  />
</div>`,
    children: (
      <div dir="rtl" className="grid w-full gap-5">
        <Input
          dir="rtl"
          label="البريد الإلكتروني للعمل"
          message="سنرسل رابط تأكيد."
          placeholder="name@banhaten.com"
        />
        <Input
          buttonLabel="مصر"
          buttonProps={{ "aria-label": "رمز الدولة، مصر" }}
          dir="rtl"
          inputMode="tel"
          kind="leading-dropdown"
          label="الهاتف"
          message="سنرسل تذكرتك برسالة نصية."
          placeholder="10 1234 5678"
        />
        <Input
          defaultValue="2"
          dir="rtl"
          kind="quantity"
          label="الضيوف"
          max={3}
          message="حتى 3 ضيوف لكل شخص."
          min={0}
          quantityLabel="الضيوف"
        />
      </div>
    ),
  },
]
