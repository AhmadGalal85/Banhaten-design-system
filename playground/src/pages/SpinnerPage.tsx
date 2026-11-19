import * as React from "react"

import { Button } from "@/components/ui/button"
import { DynamicSpinner, Spinner } from "@/components/ui/spinner"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

/** Anatomy sizes stay on the space scale so the measured value maps to a token. */
const anatomySizes: Record<string, string> = {
  lg: "var(--bh-space-5xl-24)",
  md: "var(--bh-space-4xl-20)",
  sm: "var(--bh-space-3xl-16)",
}

const baseCode = `import { Spinner } from "@/components/ui/spinner"

export function SpinnerBase() {
  return <Spinner />
}`

export function SpinnerPage() {
  return (
    <ComponentDocPage
      componentId="spinner"
      title="Spinner"
      description="A spinning icon that shows something is loading."
      base={{
        children: <Spinner />,
        code: baseCode,
      }}
      anatomy={{
        description:
          "The spinner is a square SVG whose box comes from `--bh-spinner-size`; the arc and track are drawn inside that box with no padding of their own.",
        options: [
          {
            id: "size",
            label: "Size",
            values: [
              { id: "sm", label: "16" },
              { id: "md", label: "20" },
              { id: "lg", label: "24" },
            ],
          },
          {
            id: "motion",
            label: "Motion",
            values: [
              { id: "steady", label: "steady" },
              { id: "dynamic", label: "dynamic" },
            ],
          },
        ],
        render: (selection) => {
          const style = {
            "--bh-spinner-size": anatomySizes[selection.size],
          } as React.CSSProperties

          return selection.motion === "dynamic" ? (
            <DynamicSpinner className="text-primary" style={style} />
          ) : (
            <Spinner className="text-primary" style={style} />
          )
        },
      }}
      alternatives={spinnerAlternatives}
    />
  )
}

const spinnerAlternatives: DocAlternative[] = [
  {
    id: "motion",
    title: "Dynamic motion",
    code: `<div className="flex flex-wrap items-center gap-6">
  <Spinner style={{ "--bh-spinner-size": "24px" } as React.CSSProperties} />
  <DynamicSpinner style={{ "--bh-spinner-size": "24px" } as React.CSSProperties} />
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-6">
        <Spinner style={{ "--bh-spinner-size": "24px" } as React.CSSProperties} />
        <DynamicSpinner style={{ "--bh-spinner-size": "24px" } as React.CSSProperties} />
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: `<div className="flex flex-wrap items-center gap-6">
  <Spinner style={{ "--bh-spinner-size": "16px" } as React.CSSProperties} />
  <Spinner style={{ "--bh-spinner-size": "20px" } as React.CSSProperties} />
  <Spinner style={{ "--bh-spinner-size": "24px" } as React.CSSProperties} />
  <Spinner style={{ "--bh-spinner-size": "32px" } as React.CSSProperties} />
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-6">
        <Spinner style={{ "--bh-spinner-size": "16px" } as React.CSSProperties} />
        <Spinner style={{ "--bh-spinner-size": "20px" } as React.CSSProperties} />
        <Spinner style={{ "--bh-spinner-size": "24px" } as React.CSSProperties} />
        <Spinner style={{ "--bh-spinner-size": "32px" } as React.CSSProperties} />
      </div>
    ),
  },
  {
    id: "colors",
    title: "Colors",
    code: `<div className="flex flex-wrap items-center gap-6">
  <Spinner className="text-[var(--bh-content-brand-default)]" />
  <Spinner className="text-[var(--bh-content-success-default)]" />
  <Spinner className="text-[var(--bh-content-warning-default)]" />
  <Spinner className="text-[var(--bh-content-danger-default)]" />
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-6">
        <Spinner className="text-[var(--bh-content-brand-default)]" />
        <Spinner className="text-[var(--bh-content-success-default)]" />
        <Spinner className="text-[var(--bh-content-warning-default)]" />
        <Spinner className="text-[var(--bh-content-danger-default)]" />
      </div>
    ),
  },
  {
    id: "inline-status",
    title: "With label",
    code: `<div
  className="inline-flex items-center gap-2 text-sm text-[var(--bh-content-subtle)]"
  role="status"
>
  <Spinner style={{ "--bh-spinner-size": "18px" } as React.CSSProperties} />
  Loading your orders
</div>`,
    children: (
      <div
        className="inline-flex items-center gap-2 text-sm text-[var(--bh-content-subtle)]"
        role="status"
      >
        <Spinner style={{ "--bh-spinner-size": "18px" } as React.CSSProperties} />
        Loading your orders
      </div>
    ),
  },
  {
    id: "in-buttons",
    title: "In a button",
    code: `<div className="flex flex-wrap items-center gap-3">
  <Button disabled>
    <Spinner data-icon="inline-start" />
    Saving
  </Button>
  <Button disabled variant="secondary">
    <DynamicSpinner data-icon="inline-start" />
    Syncing
  </Button>
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        <Button disabled>
          <Spinner data-icon="inline-start" />
          Saving
        </Button>
        <Button disabled variant="secondary">
          <DynamicSpinner data-icon="inline-start" />
          Syncing
        </Button>
      </div>
    ),
  },
  {
    id: "icon-button",
    title: "Icon button",
    code: `<Button aria-label="Loading" disabled size="icon" variant="ghost">
  <Spinner />
</Button>`,
    children: (
      <Button aria-label="Loading" disabled size="icon" variant="ghost">
        <Spinner />
      </Button>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="flex flex-wrap items-center gap-3">
  <div
    className="inline-flex items-center gap-2 text-sm text-[var(--bh-content-subtle)]"
    role="status"
  >
    <Spinner style={{ "--bh-spinner-size": "18px" } as React.CSSProperties} />
    جارٍ تحميل طلباتك
  </div>
  <Button disabled>
    <DynamicSpinner data-icon="inline-start" />
    جارٍ الحفظ
  </Button>
</div>`,
    children: (
      <div dir="rtl" className="flex flex-wrap items-center gap-3">
        <div
          className="inline-flex items-center gap-2 text-sm text-[var(--bh-content-subtle)]"
          role="status"
        >
          <Spinner style={{ "--bh-spinner-size": "18px" } as React.CSSProperties} />
          جارٍ تحميل طلباتك
        </div>
        <Button disabled>
          <DynamicSpinner data-icon="inline-start" />
          جارٍ الحفظ
        </Button>
      </div>
    ),
  },
]
