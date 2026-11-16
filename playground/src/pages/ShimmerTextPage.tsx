import { ShimmerText } from "@/components/ui/shimmer-text"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const proseClassName =
  "m-0 text-[length:var(--bh-text-body-sm-regular-font-size)] leading-[var(--bh-text-body-sm-regular-line-height)] text-[var(--bh-content-default)]"

const baseCode = `import { ShimmerText } from "@/components/ui/shimmer-text"

export function ShimmerTextBase() {
  return (
    <p>
      Searching the workspace for{" "}
      <ShimmerText tone="default">nile-shipping-oct.pdf</ShimmerText>
    </p>
  )
}`

const tonesCode = `<div className="grid gap-4">
  <ShimmerText>Reading 12 invoices</ShimmerText>
  <ShimmerText tone="default">Reading 12 invoices</ShimmerText>
</div>`

const staticCode = `<ShimmerText animated={false}>Read 12 invoices</ShimmerText>`

const rtlCode = `<p dir="rtl">
  جارٍ البحث في <ShimmerText tone="default">nile-shipping-oct.pdf</ShimmerText>
</p>`

export function ShimmerTextPage() {
  return (
    <ComponentDocPage
      componentId="shimmer-text"
      title="Shimmer Text"
      description="Text with a soft brightness valley sweeping through it in reading direction, for labels of work in progress such as syncing, reading, or thinking."
      base={{
        children: (
          <p className={proseClassName}>
            Searching the workspace for{" "}
            <ShimmerText tone="default">nile-shipping-oct.pdf</ShimmerText>
          </p>
        ),
        code: baseCode,
        description:
          "Highlights the moving part of ordinary copy, such as the file an agent is reading. Size and weight come from the surrounding text.",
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
    description:
      "Subtle pairs content-subtle with content-disabled for secondary status; default pairs content-default with content-subtle when the shimmering text is the primary line.",
    code: tonesCode,
    children: (
      <div className={`grid gap-[var(--bh-space-3xl-16)] ${proseClassName}`}>
        <ShimmerText>Reading 12 invoices</ShimmerText>
        <ShimmerText tone="default">Reading 12 invoices</ShimmerText>
      </div>
    ),
  },
  {
    id: "static",
    title: "Static text",
    description:
      "Set animated to false once the work is done. The same colors render without the sweep, which is also the reduced-motion rendering.",
    code: staticCode,
    children: (
      <p className={proseClassName}>
        <ShimmerText animated={false}>Read 12 invoices</ShimmerText>
      </p>
    ),
  },
  {
    id: "rtl",
    title: "RTL copy",
    description:
      "Arabic copy inherits direction and the shine sweeps from the reading start through mirrored keyframes.",
    code: rtlCode,
    children: (
      <p className={proseClassName} dir="rtl">
        جارٍ البحث في <ShimmerText tone="default">nile-shipping-oct.pdf</ShimmerText>
      </p>
    ),
  },
]
