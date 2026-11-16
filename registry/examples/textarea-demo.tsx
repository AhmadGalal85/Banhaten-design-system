import { Textarea } from "@/components/ui/textarea"

const avatarUrl = new URL("../assets/avatars/avatar-04.jpg", import.meta.url).href

const demoTags = [{ avatarSrc: avatarUrl, label: "Laila", removeLabel: "Remove Laila" }]
const demoRtlTags = [
  {
    avatarSrc: avatarUrl,
    label: "ليلى",
    removeLabel: "إزالة ليلى",
  },
]

const demoTextareaProps = {
  bodyText: "I’m off on 24 and 25 November for my exams at Banha University.",
  errorMessage: "Max 60 characters.",
  label: "Reason for leave",
  message: "Shared with Laila Mansour.",
  optionalText: "(Optional)",
  placeholder: "Write a short note",
  tagInputText: "Menna Ha...",
}

// Tags mode tells its own story: the people the note is shared with.
const demoTagTextareaProps = {
  ...demoTextareaProps,
  errorMessage: "Pick someone from the list.",
  label: "Share with",
  message: "Add up to five people.",
  placeholder: "Add a person",
}

const demoRtlTextareaProps = {
  ...demoTextareaProps,
  bodyText:
    "سأكون في إجازة يومي 24 و25 نوفمبر لامتحاناتي في جامعة بنها.",
  errorMessage: "الحد الأقصى 60 حرفًا.",
  label: "سبب الإجازة",
  message: "تراها ليلى منصور.",
  optionalText: "(اختياري)",
  placeholder: "اكتب ملاحظة قصيرة",
  tagInputText: "منة حس...",
}

const demoRtlTagTextareaProps = {
  ...demoRtlTextareaProps,
  errorMessage: "اختر شخصًا من القائمة.",
  label: "مشاركة مع",
  message: "أضف حتى خمسة أشخاص.",
  placeholder: "أضف شخصًا",
}

export function TextareaDemo() {
  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <div className="flex flex-wrap items-start gap-[var(--bh-space-5xl-24)]">
        <Textarea {...demoTextareaProps} />
        <Textarea {...demoTextareaProps} state="filled" />
        <Textarea {...demoTextareaProps} hasError state="placeholder" />
        <Textarea {...demoTextareaProps} state="disabled" />
      </div>

      <div className="flex flex-wrap items-start gap-[var(--bh-space-5xl-24)]">
        <Textarea {...demoTagTextareaProps} type="tags" state="placeholder" />
        <Textarea
          {...demoTagTextareaProps}
          type="tags"
          state="filled"
          tags={demoTags}
        />
        <Textarea
          {...demoTagTextareaProps}
          type="tags"
          hasError
          state="filled"
          tags={demoTags}
        />
        <Textarea
          {...demoTagTextareaProps}
          type="tags"
          state="disabled"
          tags={demoTags}
        />
      </div>

      <div dir="rtl" className="flex flex-wrap items-start gap-[var(--bh-space-5xl-24)]">
        <Textarea {...demoRtlTextareaProps} dir="rtl" />
        <Textarea {...demoRtlTextareaProps} dir="rtl" state="filled" />
        <Textarea {...demoRtlTextareaProps} dir="rtl" hasError state="placeholder" />
        <Textarea
          {...demoRtlTagTextareaProps}
          dir="rtl"
          type="tags"
          state="filled"
          tags={demoRtlTags}
        />
      </div>
    </div>
  )
}
