import {
  Select,
  SelectItemCompanyLogo,
  SelectItemPaymentIcon,
  SelectMenuItem,
} from "@/components/ui/select"

export function SelectDemo() {
  return (
    <div className="grid gap-[var(--bh-space-6xl-32)]">
      <Select
        helperText="This is a hint text"
        label="Label"
        placeholder="Select User"
        state="filled"
        value="Username"
      >
        <SelectMenuItem itemType="default" label="Text option" addonText="Meta" />
        <SelectMenuItem itemType="icon" label="Add item" addonText="Action" />
        <SelectMenuItem itemType="avatar" label="User" addonText="Active" />
        <SelectMenuItem itemType="company" label="Company" addonText="Workspace" />
        <SelectMenuItem itemType="payment" label="Visa ending 2048" addonText="Default" />
        <SelectMenuItem itemType="dot" label="Active status" addonText="Online" selected />
      </Select>

      <Select label="Payment method" value="Mastercard" variant="soft">
        <SelectMenuItem
          label="Custom payment"
          addonText="Primary"
          media={<SelectItemPaymentIcon />}
        />
        <SelectMenuItem
          label="Custom company"
          addonText="Team"
          media={<SelectItemCompanyLogo />}
        />
      </Select>

      <Select
        dir="rtl"
        helperText="نص توضيحي"
        label="ملصق"
        placeholder="اختر مستخدمًا"
        state="filled"
        value="اسم المستخدم"
      >
        <SelectMenuItem
          dir="rtl"
          itemType="default"
          label="خيار نصي"
          addonText="بيانات"
        />
        <SelectMenuItem
          dir="rtl"
          itemType="icon"
          label="إضافة"
          addonText="إجراء"
        />
        <SelectMenuItem
          dir="rtl"
          itemType="avatar"
          label="مستخدم"
          addonText="نشط"
        />
        <SelectMenuItem
          dir="rtl"
          itemType="company"
          label="شركة"
          addonText="مساحة عمل"
        />
        <SelectMenuItem
          dir="rtl"
          itemType="payment"
          label="بطاقة تنتهي بـ 2048"
          addonText="افتراضي"
        />
        <SelectMenuItem
          dir="rtl"
          itemType="dot"
          label="حالة نشطة"
          addonText="متصل"
          selected
        />
      </Select>
    </div>
  )
}
