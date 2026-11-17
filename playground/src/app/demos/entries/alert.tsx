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
        title: "Plan changes on December 1",
        description:
          "The Atrib Labs Team plan moves to new pricing. The monthly total goes from EGP 2,400 to EGP 2,700.",
        actions: ["See what changes", "Keep current plan"],
      },
      success: {
        title: "Payment received",
        description:
          "We charged EGP 2,400 to the Visa ending in 4242 on November 1. A receipt was emailed to ahmed@ahmedgalal.com.",
        actions: ["Download receipt"],
      },
      warning: {
        title: "Your card expires next month",
        description:
          "The Visa ending in 4242 expires on 12/26. Update it to avoid a failed renewal on January 1.",
        actions: ["Update card", "Remind me later"],
      },
      error: {
        title: "Invoice INV-2048 failed",
        description:
          "The payment of EGP 600 was declined by your bank. Retry now or switch to another payment method.",
        actions: ["Retry payment", "Change method"],
      },
    },
  },
  rtl: {
    heading: "الفوترة",
    reset: "إظهار التنبيهات المغلقة",
    alerts: {
      info: {
        title: "تتغير خطتك في 1 ديسمبر",
        description:
          "تنتقل خطة الفريق في أتريب لابز إلى الأسعار الجديدة. يرتفع الإجمالي الشهري من 2,400 إلى 2,700 ج.م.",
        actions: ["اعرف ما سيتغير", "الإبقاء على الخطة الحالية"],
      },
      success: {
        title: "تم استلام الدفعة",
        description:
          "تم خصم 2,400 ج.م من بطاقة فيزا المنتهية بـ 4242 في 1 نوفمبر. أُرسل الإيصال إلى بريدك الإلكتروني.",
        actions: ["تنزيل الإيصال"],
      },
      warning: {
        title: "تنتهي صلاحية بطاقتك الشهر القادم",
        description:
          "تنتهي صلاحية بطاقة فيزا المنتهية بـ 4242 في 12/26. حدّثها لتجنب فشل التجديد في 1 يناير.",
        actions: ["تحديث البطاقة", "ذكّرني لاحقاً"],
      },
      error: {
        title: "فشلت الفاتورة INV-2048",
        description:
          "رفض البنك دفعة بقيمة 600 ج.م. أعد المحاولة الآن أو اختر وسيلة دفع أخرى.",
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
