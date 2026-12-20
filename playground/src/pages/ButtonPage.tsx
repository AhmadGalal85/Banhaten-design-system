import * as React from "react"
import {
  Add as AddIcon,
  ArrowForward as ArrowForwardIcon,
  ChevronRight as ChevronRightIcon,
  Delete as DeleteIcon,
  OpenInNew as OpenInNewIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { type ForcedState, useForcedStates } from "./shared/forced-states"
import { type Direction } from "./shared/inspector"
import { Button, CloseButton } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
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

const baseCode = `import { Button } from "@/components/ui/button"

export function ButtonBase() {
  return <Button>Save changes</Button>
}`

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
  <Button variant="link">Link</Button>
</div>`

const sizesCode = `<div className="flex flex-wrap items-center gap-3">
  <Button size="sm">Small</Button>
  <Button size="md">Medium</Button>
  <Button size="lg">Large</Button>
  <Button size="xl">Extra large</Button>
  <Button size="2xl">2XL</Button>
</div>`

const withIconCode = `<div className="flex flex-wrap items-center gap-3">
  <Button>
    <AddIcon data-icon="inline-start" />
    New request
  </Button>
  <Button variant="outline">
    Continue
    <ArrowForwardIcon data-icon="inline-end" data-rtl-flip="true" />
  </Button>
</div>`

const iconOnlyCode = `<div className="flex flex-wrap items-center gap-3">
  <Button size="icon-xs" aria-label="Add item">
    <AddIcon />
  </Button>
  <Button size="icon-sm" aria-label="Add item">
    <AddIcon />
  </Button>
  <Button size="icon-md" aria-label="Add item">
    <AddIcon />
  </Button>
  <Button size="icon" aria-label="Add item">
    <AddIcon />
  </Button>
  <Button size="icon-xl" aria-label="Add item">
    <AddIcon />
  </Button>
  <Button size="icon-2xl" aria-label="Add item">
    <AddIcon />
  </Button>
</div>`

const pillCode = `<div className="flex flex-wrap items-center gap-3">
  <Button shape="pill">Follow</Button>
  <Button shape="pill" size="icon" aria-label="Add item">
    <AddIcon />
  </Button>
</div>`

const loadingCode = `<Button disabled aria-busy="true">
  <Spinner data-icon="inline-start" />
  Saving
</Button>`

const disabledCode = `<div className="flex flex-wrap items-center gap-4">
  <Button disabled>Pay EGP 250</Button>
  <Button disabled variant="outline">Cancel order</Button>
  <Button disabled inline variant="link">View receipt</Button>
</div>`

const invalidCode = `<Button aria-invalid variant="outline">
  Retry payment
</Button>`

const inlineLinkCode = `<Button inline variant="link">
  View all
  <ChevronRightIcon data-icon="inline-end" data-rtl-flip="true" />
</Button>`

const linkStylesCode = `<div className="flex flex-wrap items-center gap-4">
  <Button inline variant="link">Primary</Button>
  <Button inline linkStyle="neutral" variant="link">Neutral</Button>
  <Button inline linkStyle="danger" variant="link">Danger</Button>
  <span className="rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-inverse)] px-[var(--bh-space-md-8)] py-[var(--bh-space-xs-4)]">
    <Button inline linkStyle="white" variant="link">White</Button>
  </span>
</div>`

const linkSizesCode = `<div className="flex flex-wrap items-center gap-4">
  <Button inline size="xs" variant="link">Extra small</Button>
  <Button inline size="md" variant="link">Small</Button>
  <Button inline variant="link">Medium</Button>
  <Button inline size="xl" variant="link">Large</Button>
</div>`

const underlinedLinkCode = `<Button inline underline variant="link">
  Read the delivery terms
</Button>`

const closeButtonCode = `<CloseButton />`

const closeButtonVariantsCode = `<div className="flex flex-wrap items-center gap-4">
  <CloseButton />
  <span className="inline-flex rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-inverse)] p-[var(--bh-space-md-8)]">
    <CloseButton label="Dismiss banner" variant="white" />
  </span>
  <CloseButton variant="outlined" />
</div>`

const closeButtonSizesCode = `<div className="flex flex-wrap items-center gap-4">
  <CloseButton size="xs" />
  <CloseButton size="sm" />
  <CloseButton size="md" />
  <CloseButton size="lg" />
</div>`

const asChildCode = `<Button asChild>
  <a href="#button-api">
    Open API
    <OpenInNewIcon data-icon="inline-end" />
  </a>
</Button>`

const statesCode = `// Hover, pressed and focused are forced through data-force-state, which only
// this documentation styles. In product code they come from the pointer and keyboard.
<div className="flex flex-wrap items-center gap-3">
  <Button variant="secondary">Default</Button>
  <Button data-force-state="hover" variant="secondary">Hover</Button>
  <Button data-force-state="pressed" variant="secondary">Pressed</Button>
  <Button data-force-state="focused" variant="secondary">Focused</Button>
  <Button disabled variant="secondary">Disabled</Button>
</div>`

const variantMatrixCode = `<div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
  {buttonVariants.map((variant) => (
    <div key={variant.id} className="rounded-lg border border-border bg-background p-4">
      <Button data-size="md" data-variant={variant.id} variant={variant.id}>
        {variant.label}
      </Button>
      <div dir="rtl" lang="ar" className="mt-4">
        <Button variant={variant.id}>{variant.arabic}</Button>
      </div>
    </div>
  ))}
</div>`

const rtlCode = `<div dir="rtl" lang="ar" className="flex flex-wrap items-center gap-3">
  <Button>إرسال</Button>
  <Button variant="secondary">حفظ</Button>
  <Button variant="outline">
    متابعة
    <ArrowForwardIcon data-icon="inline-end" data-rtl-flip="true" />
  </Button>
  <Button variant="ghost-primary">رابط</Button>
  <Button variant="danger">
    <DeleteIcon data-icon="inline-start" />
    حذف
  </Button>
  <Button variant="soft-danger">حذف هادئ</Button>
  <Button disabled aria-busy="true">
    <Spinner data-icon="inline-start" />
    جار التحميل
  </Button>
  <Button inline variant="link">
    عرض الكل
    <ChevronRightIcon data-icon="inline-end" data-rtl-flip="true" />
  </Button>
</div>`

export function ButtonPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  useForcedStates()

  return (
    <ComponentDocPage
      componentId="button"
      title="Button"
      description="Triggers an action, such as saving, sending or opening something."
      tokens={tokens}
      base={{
        children: (
          <Button data-audit-button data-variant="default" data-size="md">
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
              <AddIcon data-anatomy-label="icon" data-icon="inline-start" />
            ) : null}
            Button
            {selection.icon === "trailing" ? (
              <ArrowForwardIcon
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

const iconOnlySizes = [
  "icon-xs",
  "icon-sm",
  "icon-md",
  "icon",
  "icon-xl",
  "icon-2xl",
] as const

const buttonAlternatives: DocAlternative[] = [
  {
    id: "variants",
    title: "Variants",
    code: variantsCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        {buttonVariants.map((variant) => (
          <Button
            key={variant.id}
            data-audit-button
            data-variant={variant.id}
            data-size="md"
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
    code: sizesCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        <Button data-audit-button data-variant="default" data-size="sm" size="sm">
          Small
        </Button>
        <Button data-audit-button data-variant="default" data-size="md" size="md">
          Medium
        </Button>
        <Button data-audit-button data-variant="default" data-size="lg" size="lg">
          Large
        </Button>
        <Button data-audit-button data-variant="default" data-size="xl" size="xl">
          Extra large
        </Button>
        <Button data-audit-button data-variant="default" data-size="2xl" size="2xl">
          2XL
        </Button>
      </div>
    ),
  },
  {
    id: "icons",
    title: "With icon",
    code: withIconCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        <Button data-audit-button data-variant="default" data-size="md">
          <AddIcon data-icon="inline-start" />
          New request
        </Button>
        <Button
          data-audit-button
          data-variant="outline"
          data-size="md"
          variant="outline"
        >
          Continue
          <ArrowForwardIcon data-icon="inline-end" data-rtl-flip="true" />
        </Button>
      </div>
    ),
  },
  {
    id: "icon-sizes",
    title: "Icon only",
    code: iconOnlyCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        {iconOnlySizes.map((size) => (
          <Button
            key={size}
            aria-label="Add item"
            data-audit-button
            data-variant="default"
            data-size={size}
            size={size}
          >
            <AddIcon />
          </Button>
        ))}
      </div>
    ),
  },
  {
    id: "pill",
    title: "Pill",
    code: pillCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        <Button data-audit-button data-variant="default" data-size="md" shape="pill">
          Follow
        </Button>
        <Button
          aria-label="Add item"
          data-audit-button
          data-variant="default"
          data-size="icon"
          shape="pill"
          size="icon"
        >
          <AddIcon />
        </Button>
      </div>
    ),
  },
  {
    id: "loading",
    title: "Loading",
    code: loadingCode,
    children: (
      <Button
        data-audit-button
        aria-busy="true"
        data-variant="default"
        data-size="md"
        disabled
      >
        <Spinner data-icon="inline-start" />
        Saving
      </Button>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: disabledCode,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <Button data-audit-button data-variant="default" data-size="md" disabled>
          Pay EGP 250
        </Button>
        <Button
          data-audit-button
          data-variant="outline"
          data-size="md"
          disabled
          variant="outline"
        >
          Cancel order
        </Button>
        <Button data-audit-link-button disabled inline variant="link">
          View receipt
        </Button>
      </div>
    ),
  },
  {
    id: "invalid",
    title: "Invalid",
    code: invalidCode,
    children: (
      <Button
        data-audit-button
        aria-invalid
        data-variant="outline"
        data-size="md"
        variant="outline"
      >
        Retry payment
      </Button>
    ),
  },
  {
    id: "link-button",
    title: "Inline link",
    code: inlineLinkCode,
    children: (
      <Button data-audit-link-button inline variant="link">
        View all
        <ChevronRightIcon data-icon="inline-end" data-rtl-flip="true" />
      </Button>
    ),
  },
  {
    id: "link-styles",
    title: "Link styles",
    code: linkStylesCode,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <Button data-audit-link-button inline variant="link">
          Primary
        </Button>
        <Button data-audit-link-button inline linkStyle="neutral" variant="link">
          Neutral
        </Button>
        <Button data-audit-link-button inline linkStyle="danger" variant="link">
          Danger
        </Button>
        <span className="rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-inverse)] px-[var(--bh-space-md-8)] py-[var(--bh-space-xs-4)]">
          <Button data-audit-link-button inline linkStyle="white" variant="link">
            White
          </Button>
        </span>
      </div>
    ),
  },
  {
    id: "link-sizes",
    title: "Link sizes",
    code: linkSizesCode,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <Button data-audit-link-button inline size="xs" variant="link">
          Extra small
        </Button>
        <Button data-audit-link-button inline size="md" variant="link">
          Small
        </Button>
        <Button data-audit-link-button inline variant="link">
          Medium
        </Button>
        <Button data-audit-link-button inline size="xl" variant="link">
          Large
        </Button>
      </div>
    ),
  },
  {
    id: "link-underline",
    title: "Underlined link",
    code: underlinedLinkCode,
    children: (
      <Button data-audit-link-button inline underline variant="link">
        Read the delivery terms
      </Button>
    ),
  },
  {
    id: "close-button",
    title: "Close button",
    code: closeButtonCode,
    children: <CloseButton />,
  },
  {
    id: "close-button-variants",
    title: "Close button variants",
    code: closeButtonVariantsCode,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <CloseButton />
        <span className="inline-flex rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-inverse)] p-[var(--bh-space-md-8)]">
          <CloseButton label="Dismiss banner" variant="white" />
        </span>
        <CloseButton variant="outlined" />
      </div>
    ),
  },
  {
    id: "close-button-sizes",
    title: "Close button sizes",
    code: closeButtonSizesCode,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <CloseButton size="xs" />
        <CloseButton size="sm" />
        <CloseButton size="md" />
        <CloseButton size="lg" />
      </div>
    ),
  },
  {
    id: "as-child",
    title: "As child",
    code: asChildCode,
    children: (
      <Button asChild>
        <a href="#button-api">
          Open API
          <OpenInNewIcon data-icon="inline-end" />
        </a>
      </Button>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl" lang="ar" className="flex flex-wrap items-center gap-3">
        <Button data-audit-button data-variant="default" data-size="md">
          إرسال
        </Button>
        <Button
          data-audit-button
          data-variant="secondary"
          data-size="md"
          variant="secondary"
        >
          حفظ
        </Button>
        <Button
          data-audit-button
          data-variant="outline"
          data-size="md"
          variant="outline"
        >
          متابعة
          <ArrowForwardIcon data-icon="inline-end" data-rtl-flip="true" />
        </Button>
        <Button
          data-audit-button
          data-variant="ghost-primary"
          data-size="md"
          variant="ghost-primary"
        >
          رابط
        </Button>
        <Button
          data-audit-button
          data-variant="danger"
          data-size="md"
          variant="danger"
        >
          <DeleteIcon data-icon="inline-start" />
          حذف
        </Button>
        <Button
          data-audit-button
          data-variant="soft-danger"
          data-size="md"
          variant="soft-danger"
        >
          حذف هادئ
        </Button>
        <Button
          data-audit-button
          aria-busy="true"
          data-variant="default"
          data-size="md"
          disabled
        >
          <Spinner data-icon="inline-start" />
          جار التحميل
        </Button>
        <Button data-audit-link-button inline variant="link">
          عرض الكل
          <ChevronRightIcon data-icon="inline-end" data-rtl-flip="true" />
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
      <div role="region" aria-label="Button states" tabIndex={0} className="w-full min-w-0 overflow-x-auto rounded-md border border-border">
        <div className="grid min-w-max grid-cols-[8rem_repeat(5,minmax(7rem,1fr))] gap-px bg-border text-sm">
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
]

function VariantPreview({ variant }: { variant: ButtonVariant }) {
  return (
    <CardSurface className="w-full p-4" size="comfortable">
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
          data-size="md"
          variant={variant.id}
        >
          {variant.label}
        </Button>
      </div>
      <div dir="rtl" lang="ar" className="mt-4 flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{variant.arabic}</p>
        <Button variant={variant.id}>{variant.arabic}</Button>
      </div>
    </CardSurface>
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
  const forcedState: ForcedState | undefined =
    state.id === "hover" || state.id === "pressed" || state.id === "focused" ? state.id : undefined

  return (
    <Button
      data-force-state={forcedState}
      disabled={isDisabled}
      variant={variant.id}
      size="default"
    >
      {variant.label}
    </Button>
  )
}
