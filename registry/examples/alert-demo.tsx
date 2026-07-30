import { Alert } from "@/components/ui/alert"

export function AlertDemo() {
  return (
    <div className="grid gap-[var(--bh-space-3xl-16)]">
      <Alert status="danger" title="Payment failed" />
      <Alert status="success" title="Changes saved" />
      <Alert
        actions={[
          { label: "Review details", onClick: noop },
          { label: "Dismiss", onClick: noop },
        ]}
        description="Update the payment method before the next billing attempt."
        isExpandable
        status="warning"
        title="Payment method expires soon"
      />
      <div dir="rtl">
        <Alert
          actions={[
            { label: "عرض التفاصيل", onClick: noop },
            { label: "متابعة", onClick: noop },
          ]}
          description="يمكنك مراجعة التفاصيل أو المتابعة من لوحة التحكم."
          isExpandable
          status="info"
          title="تم تحديث حسابك"
        />
      </div>
    </div>
  )
}

function noop() {}
