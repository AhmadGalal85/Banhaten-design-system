import * as React from "react"

import { Alert, type AlertStatus } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

import type { DemoDirection } from "../types"

type AlertKey = "info" | "success" | "warning" | "error"

const copy = {
  ltr: {
    heading: "Billing",
    reset: "Show dismissed alerts",
    alerts: {
      info: {
        title: "Your plan changes soon",
        description:
          "From 1 December, the Team plan goes from EGP 2,400 to EGP 2,700 a month.",
        actions: ["See changes", "Keep current plan"],
      },
      success: {
        title: "Payment received",
        description:
          "We charged EGP 2,400 to your Visa ending in 4242. Your receipt is in your inbox.",
        actions: ["Download receipt"],
      },
      warning: {
        title: "Card expires soon",
        description:
          "Your Visa ending in 4242 expires on 12/26. Update it before your plan renews.",
        actions: ["Update card", "Remind me later"],
      },
      error: {
        title: "Payment declined",
        description:
          "Your bank declined a payment of EGP 600. Try again or use another card.",
        actions: ["Retry payment", "Change method"],
      },
    },
  },
  rtl: {
    heading: "الفوترة",
    reset: "إظهار التنبيهات المغلقة",
    alerts: {
      info: {
        title: "تتغير خطتك قريباً",
        description:
          "ابتداءً من 1 ديسمبر، ترتفع خطة الفريق من 2,400 إلى 2,700 ج.م شهرياً.",
        actions: ["عرض التغييرات", "إبقاء خطتي"],
      },
      success: {
        title: "تم استلام الدفعة",
        description:
          "خصمنا 2,400 ج.م من بطاقة فيزا المنتهية بـ 4242. الإيصال في بريدك الوارد.",
        actions: ["تنزيل الإيصال"],
      },
      warning: {
        title: "بطاقتك تنتهي قريباً",
        description:
          "تنتهي بطاقة فيزا المنتهية بـ 4242 في 12/26. حدّثها قبل تجديد خطتك.",
        actions: ["تحديث البطاقة", "ذكّرني لاحقاً"],
      },
      error: {
        title: "تم رفض الدفعة",
        description:
          "رفض البنك دفعة بقيمة 600 ج.م. أعد المحاولة أو استخدم بطاقة أخرى.",
        actions: ["إعادة المحاولة", "تغيير وسيلة الدفع"],
      },
    },
  },
} as const

const order: { key: AlertKey; status: AlertStatus }[] = [
  { key: "error", status: "danger" },
  { key: "warning", status: "warning" },
  { key: "info", status: "info" },
  { key: "success", status: "success" },
]

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [dismissed, setDismissed] = React.useState<AlertKey[]>([])
  const visible = order.filter((item) => !dismissed.includes(item.key))

  return (
    <div className="flex w-full max-w-xl flex-col gap-[var(--bh-space-3xl-16)]">
      <div className="flex items-center justify-between gap-[var(--bh-space-3xl-16)]">
        <h3 className="m-0 text-lg font-semibold text-foreground">
          {text.heading}
        </h3>
        {dismissed.length > 0 ? (
          <Button size="sm" variant="ghost-primary" onClick={() => setDismissed([])}>
            {text.reset}
          </Button>
        ) : null}
      </div>
      {visible.map(({ key, status }) => {
        const alert = text.alerts[key]

        return (
          <Alert
            actions={alert.actions.map((label) => ({ label, onClick: () => {} }))}
            className="w-full"
            description={alert.description}
            dir={direction}
            isExpandable
            key={key}
            onClose={() => setDismissed((current) => [...current, key])}
            status={status}
            title={alert.title}
          />
        )
      })}
    </div>
  )
}
