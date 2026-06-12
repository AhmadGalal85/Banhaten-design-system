import { Alert } from "@/components/ui/alert"

export function AlertDemo() {
  return (
    <div className="grid gap-4">
      <Alert status="danger" />
      <Alert status="success" />
      <Alert isExpandable status="warning" />
      <div dir="rtl">
        <Alert dir="rtl" isExpandable status="info" />
      </div>
    </div>
  )
}
