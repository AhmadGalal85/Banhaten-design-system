import * as React from "react"
import {
  ArrowRightIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { type Direction } from "./shared/inspector"
import { Button, CloseButton } from "@/components/ui/button"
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

const linkStyles = ["primary", "neutral", "danger", "white"] as const

const linkStyleLabels: Record<(typeof linkStyles)[number], string> = {
  primary: "Primary",
  neutral: "Neutral",
  danger: "Danger",
  white: "White",
}

const linkButtonCode = `<div className="flex flex-wrap items-center gap-4">
  <Button inline variant="link">
    View all
    <ChevronRightIcon data-icon="inline-end" data-rtl-flip="true" />
  </Button>
  <Button inline linkStyle="neutral" variant="link">Neutral</Button>
  <Button inline linkStyle="danger" variant="link">Danger</Button>
  <Button inline linkStyle="white" variant="link">White</Button>
  <Button inline size="sm" variant="link">Small</Button>
  <Button inline size="lg" variant="link">Large</Button>
  <Button inline underline variant="link">Underlined</Button>
</div>`

const closeButtonVariantsList = ["ghost", "white", "outlined"] as const
const closeButtonSizesList = ["xs", "sm", "md", "lg"] as const

const closeButtonCode = `<div className="flex flex-wrap items-center gap-4">
  <CloseButton size="xs" />
  <CloseButton size="sm" />
  <CloseButton />
  <CloseButton size="lg" />
  <CloseButton variant="outlined" />
  <CloseButton disabled />
  <span className="rounded-lg bg-[var(--bh-bg-inverse)] p-2">
    <CloseButton label="Dismiss banner" variant="white" />
  </span>
</div>`

const sizesCode = `<div className="flex flex-wrap items-center gap-3">
  <Button size="xs">XS</Button>
  <Button size="sm">Small</Button>
  <Button>Medium</Button>
  <Button size="lg">Large</Button>
  <Button size="xl">XL</Button>
</div>`

const iconSizesCode = `<div className="flex flex-wrap items-center gap-3">
  <Button size="icon-2xs" aria-label="Icon 2XS">
    <PlusIcon />
  </Button>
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
  <Button shape="pill" size="icon" aria-label="Pill">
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
    id: "link-button",
    title: "Link button",
    description:
      "The Figma Link Button: add inline to the link variant for a box-less link that is 20, 24, or 28 pixels tall (sm, default, lg), has no padding, a 2px gap before an optional chevron, and underlines on hover. linkStyle picks Primary, Neutral, Danger, or White; underline keeps the line at rest.",
    code: linkButtonCode,
    children: (
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-4">
          {linkStyles.map((linkStyle) => (
            <span
              key={linkStyle}
              className={
                linkStyle === "white"
                  ? "rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-inverse)] px-[var(--bh-space-md-8)] py-[var(--bh-space-xs-4)]"
                  : undefined
              }
            >
              <Button data-audit-link-button inline linkStyle={linkStyle} variant="link">
                {linkStyleLabels[linkStyle]}
                <ChevronRightIcon data-icon="inline-end" data-rtl-flip="true" />
              </Button>
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {(["sm", "default", "lg"] as const).map((size) => (
            <Button data-audit-link-button inline key={size} size={size} variant="link">
              {`Link ${size}`}
              <ChevronRightIcon data-icon="inline-end" data-rtl-flip="true" />
            </Button>
          ))}
          <Button data-audit-link-button inline underline variant="link">
            Underlined
          </Button>
          <Button data-audit-link-button disabled inline variant="link">
            Disabled
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-4" dir="rtl">
          <Button inline variant="link">
            عرض الكل
            <ChevronRightIcon data-icon="inline-end" data-rtl-flip="true" />
          </Button>
          <Button inline linkStyle="danger" variant="link">
            حذف
          </Button>
        </div>
      </div>
    ),
  },
  {
    id: "close-button",
    title: "Close button",
    description:
      "The Figma Close Button: a round, icon-only dismiss control. `size` xs, sm, md (default) and lg are 16, 20, 24 and 32 pixels with 12, 16, 20 and 24 pixel icons. `variant` ghost (default) sits on neutral surfaces, white on colored or dark ones, and outlined adds a secondary fill and a subtle edge. `label` sets the accessible name, which defaults to Close.",
    code: closeButtonCode,
    children: (
      <div className="grid gap-4">
        {closeButtonVariantsList.map((variant) => (
          <div
            key={variant}
            className={
              variant === "white"
                ? "flex flex-wrap items-center gap-4 rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-inverse)] px-[var(--bh-space-md-8)] py-[var(--bh-space-xs-4)]"
                : "flex flex-wrap items-center gap-4"
            }
          >
            {closeButtonSizesList.map((size) => (
              <CloseButton
                data-audit-close-button
                key={size}
                label={`Close ${variant} ${size}`}
                size={size}
                variant={variant}
              />
            ))}
            <CloseButton
              data-audit-close-button
              disabled
              label={`Close ${variant} disabled`}
              variant={variant}
            />
          </div>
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
      "Icon-only buttons are square and share the text button heights, so the two scales line up on the same row. `icon-2xs` (28px) is for dense rows, and `shape=\"pill\"` rounds any button fully.",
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
        <Button
          aria-label="Pill"
          data-audit-button
          data-variant="default"
          data-size="icon"
          shape="pill"
          size="icon"
        >
          <PlusIcon />
        </Button>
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
