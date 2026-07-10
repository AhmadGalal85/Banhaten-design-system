import { Alert } from "@/components/ui/alert"

export function AlertDemo() {
  return (
    <div className="grid gap-4">
      <Alert status="danger" title="Payment failed" />
      <Alert status="success" title="Changes saved" />
      <Alert
        description="Update the payment method before the next billing attempt."
        isExpandable
        status="warning"
        title="Payment method expires soon"
      />
      <div dir="rtl">
        <Alert
          description="\u064a\u0645\u0643\u0646\u0643 \u0645\u0631\u0627\u062c\u0639\u0629 \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644 \u0645\u0646 \u0644\u0648\u062d\u0629 \u0627\u0644\u062a\u062d\u0643\u0645."
          isExpandable
          status="info"
          title="\u062a\u0645 \u062a\u062d\u062f\u064a\u062b \u062d\u0633\u0627\u0628\u0643"
        />
      </div>
    </div>
  )
}
