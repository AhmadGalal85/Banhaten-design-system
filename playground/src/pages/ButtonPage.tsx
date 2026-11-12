import * as React from "react"
import {
  ArrowRightIcon,
  ExternalLinkIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { type Direction } from "./shared/inspector"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import {
  buttonSizes,
  buttonStates,
  buttonVariants,
  type ButtonSize,
  type ButtonState,
  type ButtonVariant,
} from "./shared/specs"

const textSizes = buttonSizes.filter((size) => !size.id.startsWith("icon"))
const iconSizes = buttonSizes.filter((size) => size.id.startsWith("icon"))

const baseCode = `import { Button } from "@/components/ui/button"

export function ButtonBase() {
  return <Button>Save changes</Button>
}`

const defaultSetCode = `<div className="flex flex-wrap items-center gap-3">
  <Button>
    <PlusIcon data-icon="inline-start" />
    New item
  </Button>
  <Button variant="outline">
    Continue
    <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
  </Button>
  <Button variant="danger">
    <Trash2Icon data-icon="inline-start" />
    Delete
  </Button>
  <Button disabled aria-busy="true">
    <Spinner data-icon="inline-start" />
    Loading
  </Button>
</div>`

const variantsCode = `<div className="flex flex-wrap items-center gap-3">
  <Button>Primary</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="soft">Soft</Button>
  <Button variant="outline">Outline</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="ghost-primary">Ghost Primary</Button>
  <Button variant="danger">Danger</Button>
  <Button variant="soft-danger">Soft Danger</Button>
  <Button variant="white">White</Button>
  <Button variant="success">Success</Button>
  <Button variant="warning">Warning</Button>
  <Button variant="link">Link</Button>
</div>`

const sizesCode = `<div className="flex flex-wrap items-center gap-3">
  <Button size="xs">XS</Button>
  <Button size="sm">Small</Button>
  <Button>Medium</Button>
  <Button size="lg">Large</Button>
  <Button size="xl">XL</Button>
</div>`

const iconSizesCode = `<div className="flex flex-wrap items-center gap-3">
  <Button size="icon-xs" aria-label="Icon XS">
    <PlusIcon />
  </Button>
  <Button size="icon-sm" aria-label="Icon SM">
    <PlusIcon />
  </Button>
  <Button size="icon" aria-label="Icon MD">
    <PlusIcon />
  </Button>
  <Button size="icon-lg" aria-label="Icon LG">
    <PlusIcon />
  </Button>
  <Button size="icon-xl" aria-label="Icon XL">
    <PlusIcon />
  </Button>
</div>`

const iconsCode = `<div className="flex flex-wrap items-center gap-3">
  <Button>
    <PlusIcon data-icon="inline-start" />
    Create
  </Button>
  <Button variant="outline">
    Next
    <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
  </Button>
  <Button size="icon" aria-label="Add item">
    <PlusIcon />
  </Button>
</div>`

const loadingCode = `<div className="flex flex-wrap items-center gap-3">
  <Button disabled aria-busy="true">
    <Spinner data-icon="inline-start" />
    Saving
  </Button>
  <Button disabled>Disabled</Button>
  <Button aria-invalid variant="outline">
    Invalid
  </Button>
</div>`

const statesCode = `// Hover and pressed are rendered through data-state for documentation only.
// In product code they come from real pointer interaction.
<div className="flex flex-wrap items-center gap-3">
  <Button variant="secondary">Default</Button>
  <Button data-state="hover" variant="secondary">Hover</Button>
  <Button data-state="pressed" variant="secondary">Pressed</Button>
  <Button data-state="focused" variant="secondary">Focused</Button>
  <Button disabled variant="secondary">Disabled</Button>
</div>`

const asChildCode = `<Button asChild>
  <a href="#button-api">
    Open API
    <ExternalLinkIcon data-icon="inline-end" />
  </a>
</Button>`

const variantMatrixCode = `<div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
  {buttonVariants.map((variant) => (
    <div key={variant.id} className="rounded-lg border border-border bg-background p-4">
      <Button data-size="default" data-variant={variant.id} variant={variant.id}>
        {variant.label}
      </Button>
      <div dir="rtl" className="mt-4">
        <Button variant={variant.id}>{variant.arabic}</Button>
      </div>
    </div>
  ))}
</div>`

const rtlCode = `<div dir="rtl" className="flex flex-wrap items-center gap-3">
  <Button>إرسال</Button>
  <Button variant="secondary">حفظ</Button>
  <Button variant="outline">
    متابعة
    <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
  </Button>
  <Button variant="ghost-primary">رابط</Button>
  <Button variant="danger">
    <Trash2Icon data-icon="inline-start" />
    حذف
  </Button>
  <Button variant="soft-danger">حذف هادئ</Button>
  <Button disabled aria-busy="true">
    <Spinner data-icon="inline-start" />
    جار التحميل
  </Button>
</div>`

export function ButtonPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="button"
      title="Button"
      description="The action primitive: twelve canonical semantic variants, a five-step size scale plus icon-only sizes, icon composition, loading and disabled states, link rendering through asChild, and bilingual RTL layout."
      tokens={tokens}
      base={{
        children: (
          <Button data-audit-button data-variant="default" data-size="default">
            Save changes
          </Button>
        ),
        code: baseCode,
        description:
          "The primary button in the default size with no options applied. Everything below adds one axis of variation to this component.",
      }}
      anatomy={{
        options: [
          {
            id: "size",
            label: "Size",
            values: textSizes.map((size) => ({
              id: size.id,
              label: size.id,
            })),
          },
          {
            id: "variant",
            label: "Variant",
            values: buttonVariants.map((variant) => ({
              id: variant.id,
              label: variant.id,
            })),
          },
          {
            id: "icon",
            label: "Icon",
            values: [
              { id: "none", label: "none" },
              { id: "leading", label: "leading" },
              { id: "trailing", label: "trailing" },
            ],
          },
        ],
        render: (selection) => (
          <Button
            size={selection.size as ButtonSize["id"]}
            variant={selection.variant as ButtonVariant["id"]}
          >
            {selection.icon === "leading" ? (
              <PlusIcon data-anatomy-label="icon" data-icon="inline-start" />
            ) : null}
            Button
            {selection.icon === "trailing" ? (
              <ArrowRightIcon
                data-anatomy-label="icon"
                data-icon="inline-end"
                data-rtl-flip="true"
              />
            ) : null}
          </Button>
        ),
      }}
      alternatives={buttonAlternatives}
    />
  )
}

const buttonAlternatives: DocAlternative[] = [
  {
    id: "default-set",
    title: "Default action set",
    description:
      "The four actions most screens need: a primary create, a neutral continue, a destructive action, and a pending action.",
    code: defaultSetCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        <Button data-audit-button data-variant="default" data-size="default">
          <PlusIcon data-icon="inline-start" />
          New item
        </Button>
        <Button
          data-audit-button
          data-variant="outline"
          data-size="default"
          variant="outline"
        >
          Continue
          <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
        </Button>
        <Button
          data-audit-button
          data-variant="danger"
          data-size="default"
          variant="danger"
        >
          <Trash2Icon data-icon="inline-start" />
          Delete
        </Button>
        <Button
          data-audit-button
          aria-busy="true"
          data-variant="default"
          data-size="default"
          disabled
        >
          <Spinner data-icon="inline-start" />
          Loading
        </Button>
      </div>
    ),
  },
  {
    id: "variants",
    title: "Variants",
    description:
      "Twelve canonical variants. Success, warning, and link are first-class treatments; the deprecated destructive aliases are accepted for compatibility but are not duplicated here.",
    code: variantsCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        {buttonVariants.map((variant) => (
          <Button
            key={variant.id}
            data-audit-button
            data-variant={variant.id}
            data-size="default"
            variant={variant.id}
          >
            {variant.label}
          </Button>
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Text buttons follow the 32, 36, 40, 48, and 52 pixel vertical rhythm; only height, padding, and icon scale change.",
    code: sizesCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        {textSizes.map((size) => (
          <Button
            key={size.id}
            data-audit-button
            data-variant="default"
            data-size={size.id}
            size={size.id}
          >
            {size.label}
          </Button>
        ))}
      </div>
    ),
  },
  {
    id: "icon-sizes",
    title: "Icon-only sizes",
    description:
      "Icon-only buttons are square and share the text button heights, so the two scales line up on the same row.",
    code: iconSizesCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        {iconSizes.map((size) => (
          <Button
            key={size.id}
            aria-label={size.label}
            data-audit-button
            data-variant="default"
            data-size={size.id}
            size={size.id}
          >
            <PlusIcon />
          </Button>
        ))}
      </div>
    ),
  },
  {
    id: "icons",
    title: "Icons",
    description:
      "`data-icon` marks a leading or trailing icon, which sits at the same edge padding as text. Icon-only buttons carry an `aria-label` instead of visible text.",
    code: iconsCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        <Button data-audit-button data-variant="default" data-size="default">
          <PlusIcon data-icon="inline-start" />
          Create
        </Button>
        <Button
          data-audit-button
          data-variant="outline"
          data-size="default"
          variant="outline"
        >
          Next
          <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
        </Button>
        <Button
          aria-label="Add item"
          data-audit-button
          data-variant="default"
          data-size="icon"
          size="icon"
        >
          <PlusIcon />
        </Button>
      </div>
    ),
  },
  {
    id: "loading",
    title: "Loading, disabled, and invalid",
    description:
      "There is no loading prop: compose Spinner with `disabled` and `aria-busy`, and use `aria-invalid` for a failed action.",
    code: loadingCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        <Button
          data-audit-button
          aria-busy="true"
          data-variant="default"
          data-size="default"
          disabled
        >
          <Spinner data-icon="inline-start" />
          Saving
        </Button>
        <Button data-audit-button data-variant="default" data-size="default" disabled>
          Disabled
        </Button>
        <Button
          data-audit-button
          aria-invalid
          data-variant="outline"
          data-size="default"
          variant="outline"
        >
          Invalid
        </Button>
      </div>
    ),
  },
  {
    id: "states",
    title: "Interaction states",
    description:
      "Default, hover, pressed, focused, and disabled for every variant, reproduced from the Figma button matrix.",
    code: statesCode,
    children: (
      <div className="min-w-0 overflow-x-auto rounded-md border border-border">
        <div className="grid min-w-[760px] grid-cols-[9rem_repeat(5,minmax(7.5rem,1fr))] gap-px bg-border text-sm">
          <div className="bg-card px-3 py-2 font-medium">Style</div>
          {buttonStates.map((state) => (
            <div key={state.id} className="bg-card px-3 py-2 font-medium">
              {state.label}
            </div>
          ))}
          {buttonVariants.map((variant) => (
            <React.Fragment key={variant.id}>
              <div className="bg-card px-3 py-3">
                <p className="font-medium">{variant.label}</p>
                <p className="text-xs text-muted-foreground">{variant.id}</p>
              </div>
              {buttonStates.map((state) => (
                <div
                  key={`${variant.id}-${state.id}`}
                  className="flex items-center bg-background px-3 py-3"
                >
                  <ButtonStatePreview variant={variant} state={state} />
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "as-child",
    title: "As child",
    description:
      "`asChild` renders a Radix Slot so an anchor or router link receives the button styling without nesting interactive elements.",
    code: asChildCode,
    children: (
      <Button asChild>
        <a href="#button-api">
          Open API
          <ExternalLinkIcon data-icon="inline-end" />
        </a>
      </Button>
    ),
  },
  {
    id: "variant-matrix",
    title: "Variant reference",
    description:
      "Every semantic variant paired with its Arabic label, so English and Arabic weight can be compared side by side.",
    code: variantMatrixCode,
    children: (
      <div className="grid w-full gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {buttonVariants.map((variant) => (
          <VariantPreview key={variant.id} variant={variant} />
        ))}
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content inherits direction from any parent. Padding and icon side mirror automatically; only icons marked `data-rtl-flip` are flipped.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="flex flex-wrap items-center gap-3">
        <Button data-audit-button data-variant="default" data-size="default">
          إرسال
        </Button>
        <Button
          data-audit-button
          data-variant="secondary"
          data-size="default"
          variant="secondary"
        >
          حفظ
        </Button>
        <Button
          data-audit-button
          data-variant="outline"
          data-size="default"
          variant="outline"
        >
          متابعة
          <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
        </Button>
        <Button
          data-audit-button
          data-variant="ghost-primary"
          data-size="default"
          variant="ghost-primary"
        >
          رابط
        </Button>
        <Button
          data-audit-button
          data-variant="danger"
          data-size="default"
          variant="danger"
        >
          <Trash2Icon data-icon="inline-start" />
          حذف
        </Button>
        <Button
          data-audit-button
          data-variant="soft-danger"
          data-size="default"
          variant="soft-danger"
        >
          حذف هادئ
        </Button>
        <Button
          data-audit-button
          aria-busy="true"
          data-variant="default"
          data-size="default"
          disabled
        >
          <Spinner data-icon="inline-start" />
          جار التحميل
        </Button>
      </div>
    ),
  },
]

function VariantPreview({ variant }: { variant: ButtonVariant }) {
  return (
    <div className="min-w-0 rounded-lg border border-border bg-background p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium">{variant.label}</p>
          <p dir="auto" className="text-xs text-muted-foreground">
            {variant.id}
          </p>
        </div>
        <Button
          data-audit-button
          data-variant={variant.id}
          data-size="default"
          variant={variant.id}
        >
          {variant.label}
        </Button>
      </div>
      <div dir="rtl" className="mt-4 flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{variant.arabic}</p>
        <Button variant={variant.id}>{variant.arabic}</Button>
      </div>
    </div>
  )
}

function ButtonStatePreview({
  variant,
  state,
}: {
  variant: ButtonVariant
  state: ButtonState
}) {
  const isDisabled = state.id === "disabled"
  const stateAttr = state.id === "default" ? undefined : state.id

  return (
    <Button
      data-state={stateAttr}
      disabled={isDisabled}
      variant={variant.id}
      size="default"
    >
      {variant.label}
    </Button>
  )
}
