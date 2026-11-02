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
        title: "Plan changes on November 1",
        description:
          "Your Team plan moves to the new pricing. The monthly total goes from $48.00 to $54.00.",
        actions: ["See what changes", "Keep current plan"],
      },
      success: {
        title: "Payment received",
        description:
          "We charged $48.00 to the Visa ending in 4242 on October 12. A receipt was emailed to billing@banhaten.com.",
        actions: ["Download receipt"],
      },
      warning: {
        title: "Your card expires next month",
        description:
          "The Visa ending in 4242 expires on 11/26. Update it to avoid a failed renewal on November 12.",
        actions: ["Update card", "Remind me later"],
      },
      error: {
        title: "Invoice INV-2048 failed",
        description:
          "The payment of $48.00 was declined by your bank. Retry now or switch to another payment method.",
        actions: ["Retry payment", "Change method"],
      },
    },
  },
  rtl: {
    heading: "الفوترة",
    reset: "إظهار التنبيهات المغلقة",
    alerts: {
      info: {
        title: "تتغير خطتك في 1 نوفمبر",
        description:
          "تنتقل خطة الفريق إلى الأسعار الجديدة. يرتفع الإجمالي الشهري من 48.00 إلى 54.00 دولاراً.",
        actions: ["اعرف ما سيتغير", "الإبقاء على الخطة الحالية"],
      },
      success: {
        title: "تم استلام الدفعة",
        description:
          "تم خصم 48.00 دولاراً من بطاقة فيزا المنتهية بـ 4242 في 12 أكتوبر. أُرسل الإيصال إلى بريدك الإلكتروني.",
        actions: ["تنزيل الإيصال"],
      },
      warning: {
        title: "تنتهي صلاحية بطاقتك الشهر القادم",
        description:
          "تنتهي صلاحية بطاقة فيزا المنتهية بـ 4242 في 11/26. حدّثها لتجنب فشل التجديد في 12 نوفمبر.",
        actions: ["تحديث البطاقة", "ذكّرني لاحقاً"],
      },
      error: {
        title: "فشلت الفاتورة INV-2048",
        description:
          "رفض البنك دفعة بقيمة 48.00 دولاراً. أعد المحاولة الآن أو اختر وسيلة دفع أخرى.",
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
          <Button size="xs" variant="ghost-primary" onClick={() => setDismissed([])}>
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
