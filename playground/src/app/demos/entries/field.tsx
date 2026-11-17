import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ToggleField } from "@/components/ui/toggle"

import type { DemoDirection } from "../types"

const copy = {
  ltr: {
    cancel: "Cancel",
    descriptionLabel: "Description",
    descriptionPlaceholder: "What is this project for?",
    legend: "Project settings",
    nameHelp: "Shown in the sidebar and on invoices.",
    nameLabel: "Project name",
    nameValue: "Nile Shipping tracker",
    optional: "(optional)",
    publicHelp: "Anyone with the link can view it.",
    publicLabel: "Make project public",
    save: "Save changes",
    urlError: "This URL is already taken.",
    urlLabel: "Project URL",
  },
  rtl: {
    cancel: "إلغاء",
    descriptionLabel: "الوصف",
    descriptionPlaceholder: "ما الغرض من هذا المشروع؟",
    legend: "إعدادات المشروع",
    nameHelp: "يظهر في الشريط الجانبي وعلى الفواتير.",
    nameLabel: "اسم المشروع",
    nameValue: "متتبع النيل للشحن",
    optional: "(اختياري)",
    publicHelp: "يمكن لأي شخص لديه الرابط عرضه.",
    publicLabel: "اجعل المشروع عاماً",
    save: "حفظ التغييرات",
    urlError: "هذا الرابط مستخدم بالفعل.",
    urlLabel: "رابط المشروع",
  },
} as const

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]

  return (
    <CardSurface className="w-full max-w-md p-[var(--bh-space-5xl-24)]">
      <FieldSet>
        <FieldLegend className="mb-[var(--bh-space-3xl-16)]">
          {text.legend}
        </FieldLegend>
        <FieldGroup>
          <Field>
            <FieldLabel required>{text.nameLabel}</FieldLabel>
            <FieldControl>
              <Input defaultValue={text.nameValue} dir={direction} />
            </FieldControl>
            <FieldDescription>{text.nameHelp}</FieldDescription>
          </Field>

          <Field invalid>
            <FieldLabel required>{text.urlLabel}</FieldLabel>
            <FieldControl>
              <Input defaultValue="nile-shipping" dir="ltr" state="error" />
            </FieldControl>
            <FieldError>{text.urlError}</FieldError>
          </Field>

          <Field>
            <FieldLabel optionalText={text.optional}>
              {text.descriptionLabel}
            </FieldLabel>
            <FieldControl>
              <Textarea
                dir={direction}
                placeholder={text.descriptionPlaceholder}
              />
            </FieldControl>
          </Field>

          <ToggleField label={text.publicLabel} description={text.publicHelp} />

          <div className="flex justify-end gap-2">
            <Button size="md" variant="outline">
              {text.cancel}
            </Button>
            <Button size="md">{text.save}</Button>
          </div>
        </FieldGroup>
      </FieldSet>
    </CardSurface>
  )
}
