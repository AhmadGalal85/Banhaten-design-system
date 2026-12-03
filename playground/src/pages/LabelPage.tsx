import { Info as InfoIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

const baseCode = `import { Label } from "@/components/ui/label"

export function LabelBase() {
  return <Label>Email address</Label>
}`

const rtlCode = `<div dir="rtl" className="grid gap-4">
  <Label dir="rtl" required>
    الاسم الكامل
  </Label>
  <Label dir="rtl" optionalText="(اختياري)">
    اسم الشركة
  </Label>
  <Label dir="rtl" tone="subtle">
    البريد الإلكتروني
  </Label>
  <div className="flex items-center gap-[var(--bh-space-md-8)]">
    <Checkbox id="label-terms-rtl" />
    <Label htmlFor="label-terms-rtl" dir="rtl" required>
      قبول الشروط والأحكام
    </Label>
  </div>
</div>`

export function LabelPage() {
  return (
    <ComponentDocPage
      componentId="label"
      title="Label"
      description="The text that names a form control."
      base={{
        children: <Label>Email address</Label>,
        code: baseCode,
        description:
          "A default-tone label with no markers. Every alternative below adds one axis of variation to this component.",
      }}
      anatomy={{
        options: [
          {
            id: "tone",
            label: "Tone",
            values: [
              { id: "default", label: "default" },
              { id: "subtle", label: "subtle" },
              { id: "danger", label: "danger" },
            ],
          },
          {
            id: "marker",
            label: "Marker",
            values: [
              { id: "none", label: "none" },
              { id: "required", label: "required" },
              { id: "optional", label: "optional" },
            ],
          },
        ],
        render: (selection) => (
          <Label
            optionalText={
              selection.marker === "optional" ? "(Optional)" : undefined
            }
            required={selection.marker === "required"}
            tone={selection.tone as "default" | "subtle" | "danger"}
          >
            Full name
          </Label>
        ),
      }}
      alternatives={labelAlternatives}
    />
  )
}

const labelAlternatives: DocAlternative[] = [
  {
    id: "tones",
    title: "Tones",
    code: `<div className="grid gap-3">
  <Label>Default tone</Label>
  <Label tone="subtle">Subtle tone</Label>
  <Label tone="danger">Danger tone</Label>
</div>`,
    children: (
      <div className="grid gap-3">
        <Label>Default tone</Label>
        <Label tone="subtle">Subtle tone</Label>
        <Label tone="danger">Danger tone</Label>
      </div>
    ),
  },
  {
    id: "markers",
    title: "Required",
    code: `<Label required>Full name</Label>`,
    children: <Label required>Full name</Label>,
  },
  {
    id: "optional",
    title: "Optional",
    code: `<Label optionalText="(Optional)">Company</Label>`,
    children: <Label optionalText="(Optional)">Company</Label>,
  },
  {
    id: "form-control",
    title: "With a control",
    code: `<div className="flex items-center gap-[var(--bh-space-md-8)]">
  <Checkbox id="label-terms" />
  <Label htmlFor="label-terms">Accept terms and conditions</Label>
</div>`,
    children: (
      <div className="flex items-center gap-[var(--bh-space-md-8)]">
        <Checkbox id="label-terms" />
        <Label htmlFor="label-terms">Accept terms and conditions</Label>
      </div>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: `<div className="grid gap-4">
  <div className="flex items-center gap-[var(--bh-space-md-8)]">
    <Checkbox id="label-disabled" disabled />
    <Label htmlFor="label-disabled">Gift wrap</Label>
  </div>
  <Label>
    <span aria-disabled="true">Delivery time</span>
  </Label>
</div>`,
    children: (
      <div className="grid gap-4">
        <div className="flex items-center gap-[var(--bh-space-md-8)]">
          <Checkbox id="label-disabled" disabled />
          <Label htmlFor="label-disabled">Gift wrap</Label>
        </div>
        <Label>
          <span aria-disabled="true">Delivery time</span>
        </Label>
      </div>
    ),
  },
  {
    id: "icons",
    title: "With icon",
    code: `import { Info as InfoIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

<Label>
  <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
    <InfoIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)]" />
    Billing email
  </span>
</Label>`,
    children: (
      <Label>
        <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
          <InfoIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)]" />
          Billing email
        </span>
      </Label>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid gap-4">
        <Label dir="rtl" required>
          الاسم الكامل
        </Label>
        <Label dir="rtl" optionalText="(اختياري)">
          اسم الشركة
        </Label>
        <Label dir="rtl" tone="subtle">
          البريد الإلكتروني
        </Label>
        <div className="flex items-center gap-[var(--bh-space-md-8)]">
          <Checkbox id="label-terms-rtl" />
          <Label htmlFor="label-terms-rtl" dir="rtl" required>
            قبول الشروط والأحكام
          </Label>
        </div>
      </div>
    ),
  },
]
