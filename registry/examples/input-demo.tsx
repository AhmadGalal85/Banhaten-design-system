import { Input } from "@/components/ui/input"

// One event sign-up: the work email is the shared field, and each kind
// swaps in the field it suits.
const demoTags = [{ label: "Design" }, { label: "Code" }, { label: "Data" }]
const demoRtlTags = [
  { label: "تصميم" },
  { label: "برمجة" },
  { label: "بيانات" },
]

const demoInputProps = {
  errorMessage: "Enter a valid email address.",
  inlineLeadingAddon: "https://",
  inlineTrailingAddon: ".com",
  label: "Work email",
  leadingAddon: "https://",
  message: "We'll send a confirmation link.",
  optionalText: "(Optional)",
  placeholder: "name@banhaten.com",
  quantityLabel: "Guests",
  trailingAddon: ".com",
  valueText: "menna@banhaten.com",
}

const kindCopy = {
  donation: { buttonLabel: "EGP", label: "Donation", message: "Goes to the local youth center.", placeholder: "250" },
  guests: { label: "Guests", message: "Up to 3 guests each.", valueText: "2" },
  interests: { label: "Interests", message: "Pick up to five.", placeholder: "Add interest" },
  phone: { buttonLabel: "EG", label: "Phone", message: "We'll text your ticket.", placeholder: "10 1234 5678" },
  promo: { buttonLabel: "Apply", label: "Promo code", message: "Students get 50% off.", placeholder: "BANHA26" },
  sessions: { label: "Sessions", message: "Talks, workshops and tours.", placeholder: "Search sessions" },
  website: { label: "Website", message: "Printed on your badge.", placeholder: "banhaten" },
}

const demoRtlInputProps = {
  ...demoInputProps,
  errorMessage: "أدخل بريداً إلكترونياً صالحاً.",
  label: "البريد الإلكتروني للعمل",
  message: "سنرسل رابط تأكيد.",
  optionalText: "(اختياري)",
  quantityLabel: "الضيوف",
}

export function InputDemo() {
  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <div className="flex flex-wrap items-start gap-[var(--bh-space-5xl-24)]">
        <Input {...demoInputProps} />
        <Input {...demoInputProps} state="filled" />
        <Input {...demoInputProps} state="error" />
        <Input {...demoInputProps} state="disabled" />
      </div>

      <div className="flex flex-wrap items-start gap-[var(--bh-space-5xl-24)]">
        <Input {...demoInputProps} {...kindCopy.sessions} kind="shortcut" />
        <Input {...demoInputProps} {...kindCopy.website} kind="add-on" />
        <Input {...demoInputProps} {...kindCopy.website} kind="inline-add-on" />
        <Input
          {...demoInputProps}
          {...kindCopy.interests}
          kind="tags"
          state="filled"
          tags={demoTags}
        />
        <Input
          {...demoInputProps}
          {...kindCopy.interests}
          kind="inline-tags"
          state="filled"
          tags={demoTags}
        />
      </div>

      <div className="flex flex-wrap items-start gap-[var(--bh-space-5xl-24)]">
        <Input {...demoInputProps} {...kindCopy.phone} kind="leading-dropdown" />
        <Input {...demoInputProps} {...kindCopy.donation} kind="trailing-dropdown" />
        <Input
          {...demoInputProps}
          {...kindCopy.promo}
          buttonLabel="Paste"
          kind="leading-button"
        />
        <Input {...demoInputProps} {...kindCopy.promo} kind="trailing-button" />
        <Input {...demoInputProps} {...kindCopy.guests} kind="quantity" state="filled" />
        <Input {...demoInputProps} {...kindCopy.guests} kind="quantity-2" state="filled" />
        <Input {...demoInputProps} {...kindCopy.guests} kind="quantity-compact" state="filled" />
      </div>

      <div className="flex flex-wrap items-start gap-[var(--bh-space-5xl-24)]">
        <Input {...demoInputProps} size="sm" />
        <Input {...demoInputProps} size="sm" variant="soft" />
        <Input {...demoInputProps} size="sm" variant="soft" state="error" />
      </div>

      <div dir="rtl" className="flex flex-wrap items-start gap-[var(--bh-space-5xl-24)]">
        <Input {...demoRtlInputProps} dir="rtl" />
        <Input {...demoRtlInputProps} dir="rtl" state="filled" />
        <Input {...demoRtlInputProps} dir="rtl" state="error" />
        <Input
          {...demoRtlInputProps}
          dir="rtl"
          kind="inline-tags"
          label="الاهتمامات"
          message="اختر حتى خمسة."
          placeholder="أضف اهتماماً"
          state="filled"
          tags={demoRtlTags}
        />
      </div>
    </div>
  )
}
