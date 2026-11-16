import * as React from "react"

import {
  Select,
  SelectItemAvatar,
  SelectItemCompanyLogo,
  SelectItemPaymentIcon,
  SelectMenuItem,
} from "@/components/ui/select"

// Each reviewer shows their own library portrait.
const reviewers = [
  { label: "Ahmed Galal", portrait: new URL("../assets/avatars/avatar-01.jpg", import.meta.url).href, value: "ahmad" },
  { label: "Menna Hassan", portrait: new URL("../assets/avatars/avatar-02.jpg", import.meta.url).href, value: "sara" },
  { label: "Naguib Fawzy", portrait: new URL("../assets/avatars/avatar-07.jpg", import.meta.url).href, value: "omar" },
]

// Ahmed pays personally in the billing menus below.
const ahmedPortrait = new URL("../assets/avatars/avatar-01.jpg", import.meta.url).href

export function SelectDemo() {
  const [assignees, setAssignees] = React.useState(["ahmad", "sara"])

  return (
    <div className="grid gap-[var(--bh-space-6xl-32)]">
      <Select
        helperText="EGP 2,400 due on Nov 30."
        label="Charge to"
        placeholder="Select a payer"
        state="filled"
        value="Petty cash"
      >
        <SelectMenuItem itemType="default" label="Project budget" addonText="EGP 18,000 left" />
        <SelectMenuItem itemType="icon" label="Add a card" addonText="Debit or credit" />
        <SelectMenuItem
          itemType="avatar"
          label="Ahmed Galal"
          addonText="Personal"
          media={<SelectItemAvatar src={ahmedPortrait} />}
        />
        <SelectMenuItem itemType="company" label="Atrib Labs" addonText="Company account" />
        <SelectMenuItem itemType="payment" label="Card •••• 4242" addonText="Exp 03/28" />
        <SelectMenuItem itemType="dot" label="Petty cash" addonText="EGP 1,150 left" selected />
      </Select>

      <Select label="Payment method" value="Mastercard •••• 1881" variant="soft">
        <SelectMenuItem
          label="Mastercard •••• 1881"
          addonText="Primary"
          media={<SelectItemPaymentIcon />}
        />
        <SelectMenuItem
          label="Atrib Labs"
          addonText="Invoice"
          media={<SelectItemCompanyLogo />}
        />
      </Select>

      <Select
        defaultValues={["ahmad", "omar"]}
        label="Reviewers"
        multiple
        placeholder="Select users"
      >
        {reviewers.map((reviewer) => (
          <SelectMenuItem
            key={reviewer.value}
            itemType="avatar"
            label={reviewer.label}
            media={<SelectItemAvatar src={reviewer.portrait} />}
            value={reviewer.value}
          />
        ))}
      </Select>

      <Select
        label="Assignees"
        onValuesChange={setAssignees}
        placeholder="Select users"
        triggerType="tags"
        values={assignees}
      >
        {reviewers.map((reviewer) => (
          <SelectMenuItem
            key={reviewer.value}
            itemType="avatar"
            label={reviewer.label}
            media={<SelectItemAvatar src={reviewer.portrait} />}
            value={reviewer.value}
          />
        ))}
      </Select>

      <Select
        dir="rtl"
        helperText="2,400 ج.م مستحقة في 30 نوفمبر."
        label="الخصم من"
        placeholder="اختر جهة الدفع"
        state="filled"
        value="العهدة النقدية"
      >
        <SelectMenuItem
          dir="rtl"
          itemType="default"
          label="ميزانية المشروع"
          addonText="متبقٍ 18,000 ج.م"
        />
        <SelectMenuItem
          dir="rtl"
          itemType="icon"
          label="إضافة بطاقة"
          addonText="خصم أو ائتمان"
        />
        <SelectMenuItem
          dir="rtl"
          itemType="avatar"
          label="أحمد جلال"
          addonText="شخصي"
          media={<SelectItemAvatar src={ahmedPortrait} />}
        />
        <SelectMenuItem
          dir="rtl"
          itemType="company"
          label="أتريب لابس"
          addonText="حساب الشركة"
        />
        <SelectMenuItem
          dir="rtl"
          itemType="payment"
          label="بطاقة •••• 4242"
          addonText="تنتهي 03/28"
        />
        <SelectMenuItem
          dir="rtl"
          itemType="dot"
          label="العهدة النقدية"
          addonText="متبقٍ 1,150 ج.م"
          selected
        />
      </Select>
    </div>
  )
}
