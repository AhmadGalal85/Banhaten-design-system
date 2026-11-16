import * as React from "react"

import { Button } from "@/components/ui/button"
import { Toaster, toast } from "@/components/ui/toast"

import type { DemoDirection } from "../types"

const copy = {
  ltr: {
    error: "Couldn't save changes",
    errorDescription: "The connection dropped while saving the clinic brief.",
    errorTrigger: "Simulate a failed save",
    info: "Draft saved automatically",
    infoDescription: "Last edit at 9:42 AM",
    infoTrigger: "Autosave",
    reverted: "Changes restored",
    retry: "Retry",
    retried: "Saved the clinic brief",
    success: "Changes saved",
    successDescription: "The clinic brief was updated.",
    successTrigger: "Save changes",
    undo: "Undo",
  },
  rtl: {
    error: "تعذر حفظ التغييرات",
    errorDescription: "انقطع الاتصال أثناء حفظ موجز العيادة.",
    errorTrigger: "محاكاة فشل الحفظ",
    info: "تم حفظ المسودة تلقائياً",
    infoDescription: "آخر تعديل الساعة 9:42 صباحاً",
    infoTrigger: "الحفظ التلقائي",
    reverted: "تمت استعادة التغييرات",
    retry: "إعادة المحاولة",
    retried: "تم حفظ موجز العيادة",
    success: "تم حفظ التغييرات",
    successDescription: "تم تحديث موجز العيادة.",
    successTrigger: "حفظ التغييرات",
    undo: "تراجع",
  },
} as const

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const toasterId = React.useId()

  return (
    <div className="flex w-full max-w-md flex-wrap justify-center gap-[var(--bh-space-md-8)]">
      <Button
        onClick={() =>
          toast.success(text.success, {
            action: {
              label: text.undo,
              onClick: () => toast(text.reverted, { toasterId }),
            },
            description: text.successDescription,
            toasterId,
          })
        }
      >
        {text.successTrigger}
      </Button>
      <Button
        variant="danger"
        onClick={() =>
          toast.error(text.error, {
            action: {
              label: text.retry,
              onClick: () => toast.success(text.retried, { toasterId }),
            },
            description: text.errorDescription,
            toasterId,
          })
        }
      >
        {text.errorTrigger}
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.info(text.info, {
            description: text.infoDescription,
            toasterId,
          })
        }
      >
        {text.infoTrigger}
      </Button>
      <Toaster dir={direction} id={toasterId} />
    </div>
  )
}
