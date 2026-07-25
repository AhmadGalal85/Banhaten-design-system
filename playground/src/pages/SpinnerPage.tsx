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

const motionCode = `<div className="flex flex-wrap items-center gap-6">
  <Spinner style={{ "--bh-spinner-size": "24px" } as React.CSSProperties} />
  <DynamicSpinner style={{ "--bh-spinner-size": "24px" } as React.CSSProperties} />
</div>`

const sizesCode = `<div className="grid gap-6">
  <div className="flex flex-wrap items-center gap-6">
    <Spinner
      className="text-primary"
      style={{ "--bh-spinner-size": "16px" } as React.CSSProperties}
    />
    <Spinner
      className="text-success"
      style={{ "--bh-spinner-size": "20px" } as React.CSSProperties}
    />
    <Spinner
      className="text-danger"
      style={{ "--bh-spinner-size": "24px" } as React.CSSProperties}
    />
  </div>
  <div className="flex flex-wrap items-center gap-6">
    <DynamicSpinner
      className="text-primary"
      style={{ "--bh-spinner-size": "16px" } as React.CSSProperties}
    />
    <DynamicSpinner
      className="text-success"
      style={{ "--bh-spinner-size": "20px" } as React.CSSProperties}
    />
    <DynamicSpinner
      className="text-danger"
      style={{ "--bh-spinner-size": "24px" } as React.CSSProperties}
    />
  </div>
</div>`

const statusCode = `<div className="flex flex-wrap items-center gap-3">
  <div className="inline-flex items-center gap-2 text-sm text-muted-foreground" role="status">
    <Spinner
      className="text-current"
      style={{ "--bh-spinner-size": "18px" } as React.CSSProperties}
    />
    Loading
  </div>
  <div className="inline-flex items-center gap-2 text-sm text-muted-foreground" role="status">
    <DynamicSpinner
      className="text-current"
      style={{ "--bh-spinner-size": "18px" } as React.CSSProperties}
    />
    Syncing
  </div>
</div>`

const buttonsCode = `<div className="flex flex-wrap items-center gap-3">
  <Button disabled>
    <Spinner data-icon="inline-start" />
    Saving
  </Button>
  <Button disabled variant="secondary">
    <DynamicSpinner data-icon="inline-start" />
    Syncing
  </Button>
  <Button aria-label="Loading" disabled size="icon" variant="ghost">
    <Spinner />
  </Button>
</div>`

const rtlCode = `<div dir="rtl" className="flex flex-wrap items-center gap-3">
  <div className="inline-flex items-center gap-2 text-sm text-muted-foreground" dir="rtl" role="status">
    <Spinner
      className="text-current"
      style={{ "--bh-spinner-size": "18px" } as React.CSSProperties}
    />
    جارٍ التحميل
  </div>
  <Button disabled dir="rtl">
    <DynamicSpinner data-icon="inline-start" />
    جارٍ الحفظ
  </Button>
</div>`

export function SpinnerPage() {
  return (
    <ComponentDocPage
      componentId="spinner"
      title="Spinner"
      description="Composable loading indicator: steady and dynamic arc motion, CSS variable sizing, inherited text color, inline status regions, pending buttons, and RTL copy."
      base={{
        children: <Spinner />,
        code: baseCode,
        description:
          "The steady spinner at its token default size, inheriting the surrounding text color. Everything below varies one axis of this component.",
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
    title: "Motion",
    description:
      "`Spinner` rotates a fixed arc at a steady rate; `DynamicSpinner` also varies the arc length over a slower cycle.",
    code: motionCode,
    children: (
      <div className="flex flex-wrap items-center gap-6">
        <Spinner
          style={{ "--bh-spinner-size": "24px" } as React.CSSProperties}
        />
        <DynamicSpinner
          style={{ "--bh-spinner-size": "24px" } as React.CSSProperties}
        />
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes and color",
    description:
      "Size comes from `--bh-spinner-size` and color from the inherited text color, so both spinners take the same two levers.",
    code: sizesCode,
    children: (
      <div className="grid gap-6">
        <div className="flex flex-wrap items-center gap-6">
          <Spinner
            className="text-primary"
            style={{ "--bh-spinner-size": "16px" } as React.CSSProperties}
          />
          <Spinner
            className="text-success"
            style={{ "--bh-spinner-size": "20px" } as React.CSSProperties}
          />
          <Spinner
            className="text-danger"
            style={{ "--bh-spinner-size": "24px" } as React.CSSProperties}
          />
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <DynamicSpinner
            className="text-primary"
            style={{ "--bh-spinner-size": "16px" } as React.CSSProperties}
          />
          <DynamicSpinner
            className="text-success"
            style={{ "--bh-spinner-size": "20px" } as React.CSSProperties}
          />
          <DynamicSpinner
            className="text-danger"
            style={{ "--bh-spinner-size": "24px" } as React.CSSProperties}
          />
        </div>
      </div>
    ),
  },
  {
    id: "inline-status",
    title: "Inline status",
    description:
      "Paired with a label inside `role=\"status\"`, the spinner reports pending work to assistive technology.",
    code: statusCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        <div
          className="inline-flex items-center gap-2 text-sm text-muted-foreground"
          role="status"
        >
          <Spinner
            className="text-current"
            style={{ "--bh-spinner-size": "18px" } as React.CSSProperties}
          />
          Loading
        </div>
        <div
          className="inline-flex items-center gap-2 text-sm text-muted-foreground"
          role="status"
        >
          <DynamicSpinner
            className="text-current"
            style={{ "--bh-spinner-size": "18px" } as React.CSSProperties}
          />
          Syncing
        </div>
      </div>
    ),
  },
  {
    id: "in-buttons",
    title: "Pending buttons",
    description:
      "Inside a disabled button the spinner takes the button icon slot and inherits the disabled content color.",
    code: buttonsCode,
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
        <Button aria-label="Loading" disabled size="icon" variant="ghost">
          <Spinner />
        </Button>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic labels mirror the row and the button icon slot; the arc itself keeps its clockwise rotation in both directions.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="flex flex-wrap items-center gap-3">
        <div
          className="inline-flex items-center gap-2 text-sm text-muted-foreground"
          dir="rtl"
          role="status"
        >
          <Spinner
            className="text-current"
            style={{ "--bh-spinner-size": "18px" } as React.CSSProperties}
          />
          جارٍ التحميل
        </div>
        <Button disabled dir="rtl">
          <DynamicSpinner data-icon="inline-start" />
          جارٍ الحفظ
        </Button>
      </div>
    ),
  },
]
