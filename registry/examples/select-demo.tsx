import {
  Select,
  SelectItemAvatar,
  SelectItemCompanyLogo,
  SelectItemFlag,
  SelectItemPaymentIcon,
  SelectItemStatusDot,
  SelectMenuItem,
} from "@/components/ui/select"

export function SelectDemo() {
  return (
    <div className="grid gap-8">
      <Select
        helperText="This is a hint text"
        label="Label"
        placeholder="Select User"
        state="filled"
        value="Username"
      >
        <SelectMenuItem itemType="default" label="Text option" addonText="Meta" />
        <SelectMenuItem itemType="avatar" label="User" addonText="Active" />
        <SelectMenuItem itemType="flag" label="Egypt" addonText="+20" />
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
        helperText="هذا نص تلميح."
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
          label="مستخدم"
          addonText="نشط"
          media={<SelectItemAvatar fallback="م" />}
          selectionType="checkbox"
          selected
        />
        <SelectMenuItem
          dir="rtl"
          label="مصر"
          addonText="+20"
          media={<SelectItemFlag />}
        />
        <SelectMenuItem
          dir="rtl"
          label="شركة"
          addonText="مساحة عمل"
          media={<SelectItemCompanyLogo />}
        />
        <SelectMenuItem
          dir="rtl"
          label="بطاقة تنتهي بـ 2048"
          addonText="افتراضي"
          media={<SelectItemPaymentIcon />}
        />
        <SelectMenuItem
          dir="rtl"
          label="حالة نشطة"
          addonText="متصل"
          media={<SelectItemStatusDot />}
          selected
        />
      </Select>
    </div>
  )
}
