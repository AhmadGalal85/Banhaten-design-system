import { InfoIcon, TriangleAlertIcon } from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

const baseCode = `import { Label } from "@/components/ui/label"

export function LabelBase() {
  return <Label>Email address</Label>
}`

const tonesCode = `<div className="grid gap-3">
  <Label>Default tone</Label>
  <Label tone="subtle">Subtle tone</Label>
  <Label tone="danger">Danger tone</Label>
</div>`

const markersCode = `<div className="grid gap-3">
  <Label required>Full name</Label>
  <Label optionalText="(Optional)">Company</Label>
  <Label required optionalText="(Recommended)">
    Workspace URL
  </Label>
</div>`

const controlCode = `<div className="grid gap-4">
  <div className="flex items-center gap-[var(--bh-space-md-8)]">
    <Checkbox id="label-terms" />
    <Label htmlFor="label-terms">Accept terms and conditions</Label>
  </div>
  <div className="flex items-center gap-[var(--bh-space-md-8)]">
    <Checkbox id="label-updates" defaultChecked />
    <Label htmlFor="label-updates" optionalText="(Optional)">
      Email me product updates
    </Label>
  </div>
</div>`

const disabledCode = `<div className="grid gap-4">
  <div className="flex items-center gap-[var(--bh-space-md-8)]">
    <Checkbox id="label-disabled" disabled />
    <Label htmlFor="label-disabled">Disabled by its peer control</Label>
  </div>
  <Label>
    <span aria-disabled="true">Disabled by an aria-disabled descendant</span>
  </Label>
</div>`

const iconsCode = `<div className="grid gap-3">
  <Label>
    <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
      <InfoIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)]" />
      Billing email
    </span>
  </Label>
  <Label required tone="danger">
    <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
      <TriangleAlertIcon
        aria-hidden="true"
        className="size-[var(--bh-space-3xl-16)]"
      />
      Card number
    </span>
  </Label>
</div>`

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
      description="Radix-backed accessible label primitive: tone variants, required markers, optional text, peer and aria disabled styling, icon composition, and bilingual RTL copy."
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
    description:
      "Default, subtle, and danger content tones. Only the text color changes; metrics stay identical across tones.",
    code: tonesCode,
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
    title: "Required and optional",
    description:
      "The required asterisk is decorative and hidden from assistive tech; optional text renders in the body-xs scale after the label.",
    code: markersCode,
    children: (
      <div className="grid gap-3">
        <Label required>Full name</Label>
        <Label optionalText="(Optional)">Company</Label>
        <Label required optionalText="(Recommended)">
          Workspace URL
        </Label>
      </div>
    ),
  },
  {
    id: "form-control",
    title: "Paired with a control",
    description:
      "`htmlFor` wires the label to a control so clicking the text toggles it; the gap uses the same spacing token in every pairing.",
    code: controlCode,
    children: (
      <div className="grid gap-4">
        <div className="flex items-center gap-[var(--bh-space-md-8)]">
          <Checkbox id="label-terms" />
          <Label htmlFor="label-terms">Accept terms and conditions</Label>
        </div>
        <div className="flex items-center gap-[var(--bh-space-md-8)]">
          <Checkbox id="label-updates" defaultChecked />
          <Label htmlFor="label-updates" optionalText="(Optional)">
            Email me product updates
          </Label>
        </div>
      </div>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    description:
      "Two disabled paths: a disabled peer control ahead of the label, and an `aria-disabled` descendant inside it.",
    code: disabledCode,
    children: (
      <div className="grid gap-4">
        <div className="flex items-center gap-[var(--bh-space-md-8)]">
          <Checkbox id="label-disabled" disabled />
          <Label htmlFor="label-disabled">Disabled by its peer control</Label>
        </div>
        <Label>
          <span aria-disabled="true">Disabled by an aria-disabled descendant</span>
        </Label>
      </div>
    ),
  },
  {
    id: "icons",
    title: "With icons",
    description:
      "Icons live inside the label text slot, so they inherit the tone color and sit on the same optical baseline as the copy.",
    code: iconsCode,
    children: (
      <div className="grid gap-3">
        <Label>
          <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
            <InfoIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)]" />
            Billing email
          </span>
        </Label>
        <Label required tone="danger">
          <span className="inline-flex items-center gap-[var(--bh-space-xs-4)]">
            <TriangleAlertIcon
              aria-hidden="true"
              className="size-[var(--bh-space-3xl-16)]"
            />
            Card number
          </span>
        </Label>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic copy mirrors the required marker and optional text to the inline end without any per-locale overrides.",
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
