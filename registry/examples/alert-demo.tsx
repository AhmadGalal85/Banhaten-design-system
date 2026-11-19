import { Alert } from "@/components/ui/alert"

export function AlertDemo() {
  return (
    <div className="grid gap-[var(--bh-space-3xl-16)]">
      <Alert status="danger" title="Payment failed" />
      <Alert status="success" title="Changes saved" />
      <Alert
        actions={[
          { label: "Track order", onClick: noop },
          { label: "Dismiss", onClick: noop },
        ]}
        description="Your order now arrives tomorrow, not today."
        isExpandable
        status="warning"
        title="Delivery delayed"
      />
      <div dir="rtl">
        <Alert
          actions={[
            { label: "مواعيد العمل", onClick: noop },
            { label: "إغلاق", onClick: noop },
          ]}
          description="المكتب مغلق يوم الاثنين، ويعود الدعم يوم الثلاثاء."
          isExpandable
          status="info"
          title="شم النسيم"
        />
      </div>
    </div>
  )
}

function noop() {}
