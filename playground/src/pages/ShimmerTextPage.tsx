import { ShimmerText } from "@/components/ui/shimmer-text"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const proseClassName =
  "m-0 text-[length:var(--bh-text-body-sm-regular-font-size)] leading-[var(--bh-text-body-sm-regular-line-height)] text-[var(--bh-content-default)]"

const baseCode = `import { ShimmerText } from "@/components/ui/shimmer-text"

export function ShimmerTextBase() {
  return (
    <p className="m-0 text-[length:var(--bh-text-body-sm-regular-font-size)] leading-[var(--bh-text-body-sm-regular-line-height)] text-[var(--bh-content-default)]">
      Searching the workspace for{" "}
      <ShimmerText tone="default">invoices-oct.pdf</ShimmerText>
    </p>
  )
}`

export function ShimmerTextPage() {
  return (
    <ComponentDocPage
      componentId="shimmer-text"
      description="Text with a soft shimmer that shows work in progress, such as syncing or thinking."
      title="Shimmer Text"
      base={{
        children: (
          <p className={proseClassName}>
            Searching the workspace for{" "}
            <ShimmerText tone="default">invoices-oct.pdf</ShimmerText>
          </p>
        ),
        code: baseCode,
      }}
      anatomy={{
        description:
          "A single inline span; its two color pairs and the sweep are the only styled parts.",
        measureSelector: '[data-slot="shimmer-text"]',
        options: [
          {
            id: "tone",
            label: "Tone",
            values: [
              { id: "subtle", label: "subtle" },
              { id: "default", label: "default" },
            ],
          },
        ],
        render: (selection) => (
          <p className={proseClassName}>
            <ShimmerText tone={selection.tone as "subtle" | "default"}>
              Reading 12 invoices
            </ShimmerText>
          </p>
        ),
      }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "tones",
    title: "Tones",
    code: `<div className="grid gap-[var(--bh-space-3xl-16)] text-sm text-[var(--bh-content-default)]">
  <ShimmerText>Reading 12 invoices</ShimmerText>
  <ShimmerText tone="default">Reading 12 invoices</ShimmerText>
</div>`,
    children: (
      <div className="grid gap-[var(--bh-space-3xl-16)] text-sm text-[var(--bh-content-default)]">
        <ShimmerText>Reading 12 invoices</ShimmerText>
        <ShimmerText tone="default">Reading 12 invoices</ShimmerText>
      </div>
    ),
  },
  {
    id: "static",
    title: "Static",
    code: `<p className="text-sm text-[var(--bh-content-default)]">
  <ShimmerText animated={false}>Read 12 invoices</ShimmerText>
</p>`,
    children: (
      <p className="text-sm text-[var(--bh-content-default)]">
        <ShimmerText animated={false}>Read 12 invoices</ShimmerText>
      </p>
    ),
  },
  {
    id: "inherited-size",
    title: "Inherits text size",
    code: `<p className="m-0 text-[length:var(--bh-text-heading-sm-semibold-font-size)] font-[var(--bh-text-heading-sm-semibold-font-weight)] leading-[var(--bh-text-heading-sm-semibold-line-height)] text-[var(--bh-content-default)]">
  <ShimmerText tone="default">Preparing your report</ShimmerText>
</p>`,
    children: (
      <p className="m-0 text-[length:var(--bh-text-heading-sm-semibold-font-size)] font-[var(--bh-text-heading-sm-semibold-font-weight)] leading-[var(--bh-text-heading-sm-semibold-line-height)] text-[var(--bh-content-default)]">
        <ShimmerText tone="default">Preparing your report</ShimmerText>
      </p>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<p dir="rtl" className="text-sm text-[var(--bh-content-default)]">
  جارٍ البحث في <ShimmerText tone="default">invoices-oct.pdf</ShimmerText>
</p>`,
    children: (
      <p dir="rtl" className="text-sm text-[var(--bh-content-default)]">
        جارٍ البحث في <ShimmerText tone="default">invoices-oct.pdf</ShimmerText>
      </p>
    ),
  },
]
