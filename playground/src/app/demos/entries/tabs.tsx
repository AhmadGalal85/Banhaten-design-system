import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import {
  Field,
  FieldControl,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Tabs } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { ToggleField } from "@/components/ui/toggle"

import type { DemoDirection } from "../types"

const copy = {
  ltr: {
    bioLabel: "Bio",
    bioValue: "Product designer working on the Banhaten console and design system.",
    comments: "Comments and mentions",
    commentsHelp: "Get an email when someone replies to you or mentions you.",
    confirmPassword: "Confirm new password",
    currentPassword: "Current password",
    digest: "Weekly digest",
    digestHelp: "A summary of activity in your projects every Monday.",
    emailLabel: "Email address",
    emailValue: "sara.whitfield@banhaten.com",
    nameLabel: "Full name",
    nameValue: "Sara Whitfield",
    newPassword: "New password",
    newPasswordHelp: "Use at least 12 characters.",
    products: "Product updates",
    productsHelp: "News about new features and improvements.",
    save: "Save changes",
    tabsLabel: "Account settings",
    tabs: { notifications: "Notifications", profile: "Profile", security: "Security" },
    twoFactor: "Two-factor authentication",
    twoFactorHelp: "Ask for a code from your authenticator app when you sign in.",
  },
  rtl: {
    bioLabel: "نبذة تعريفية",
    bioValue: "مصممة منتجات تعمل على لوحة بنهاتن ونظام التصميم.",
    comments: "التعليقات والإشارات",
    commentsHelp: "استلم بريداً إلكترونياً عندما يرد أحد عليك أو يشير إليك.",
    confirmPassword: "تأكيد كلمة المرور الجديدة",
    currentPassword: "كلمة المرور الحالية",
    digest: "الملخص الأسبوعي",
    digestHelp: "ملخص لنشاط مشاريعك كل يوم اثنين.",
    emailLabel: "البريد الإلكتروني",
    emailValue: "sara.whitfield@banhaten.com",
    nameLabel: "الاسم الكامل",
    nameValue: "سارة الشمري",
    newPassword: "كلمة المرور الجديدة",
    newPasswordHelp: "استخدم 12 حرفاً على الأقل.",
    products: "تحديثات المنتج",
    productsHelp: "أخبار عن الميزات والتحسينات الجديدة.",
    save: "حفظ التغييرات",
    tabsLabel: "إعدادات الحساب",
    tabs: { notifications: "الإشعارات", profile: "الملف الشخصي", security: "الأمان" },
    twoFactor: "المصادقة الثنائية",
    twoFactorHelp: "اطلب رمزاً من تطبيق المصادقة عند تسجيل الدخول.",
  },
} as const

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]

  const profile = (
    <FieldGroup>
      <Field>
        <FieldLabel required>{text.nameLabel}</FieldLabel>
        <FieldControl>
          <Input defaultValue={text.nameValue} dir={direction} />
        </FieldControl>
      </Field>
      <Field>
        <FieldLabel required>{text.emailLabel}</FieldLabel>
        <FieldControl>
          <Input defaultValue={text.emailValue} dir="ltr" type="email" />
        </FieldControl>
      </Field>
      <Field>
        <FieldLabel>{text.bioLabel}</FieldLabel>
        <FieldControl>
          <Textarea defaultValue={text.bioValue} dir={direction} />
        </FieldControl>
      </Field>
    </FieldGroup>
  )

  const security = (
    <FieldGroup>
      <Field>
        <FieldLabel>{text.currentPassword}</FieldLabel>
        <FieldControl>
          <Input dir="ltr" type="password" />
        </FieldControl>
      </Field>
      <Field>
        <FieldLabel>{text.newPassword}</FieldLabel>
        <FieldControl>
          <Input dir="ltr" type="password" />
        </FieldControl>
        <FieldDescription>{text.newPasswordHelp}</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>{text.confirmPassword}</FieldLabel>
        <FieldControl>
          <Input dir="ltr" type="password" />
        </FieldControl>
      </Field>
      <ToggleField defaultChecked description={text.twoFactorHelp} label={text.twoFactor} />
    </FieldGroup>
  )

  const notifications = (
    <FieldGroup>
      <ToggleField defaultChecked description={text.commentsHelp} label={text.comments} />
      <ToggleField description={text.digestHelp} label={text.digest} />
      <ToggleField defaultChecked description={text.productsHelp} label={text.products} />
    </FieldGroup>
  )

  return (
    <CardSurface className="w-full max-w-md p-[var(--bh-space-5xl-24)]" dir={direction}>
      <Tabs
        ariaLabel={text.tabsLabel}
        dir={direction}
        fullWidth
        items={[
          { content: profile, label: text.tabs.profile, value: "profile" },
          { content: security, label: text.tabs.security, value: "security" },
          { content: notifications, label: text.tabs.notifications, value: "notifications" },
        ]}
      />
      <div className="mt-[var(--bh-space-5xl-24)] flex justify-end">
        <Button size="sm">{text.save}</Button>
      </div>
    </CardSurface>
  )
}
