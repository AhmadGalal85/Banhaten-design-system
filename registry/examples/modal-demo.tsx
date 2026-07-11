import { arabicModalMessages, Modal } from "@/components/ui/modal"

export function ModalDemo() {
  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-start gap-6">
        <Modal size="sm" />
        <Modal size="default" />
      </div>
      <div className="flex flex-wrap items-start gap-6">
        <Modal dir="rtl" messages={arabicModalMessages} size="sm" />
        <Modal dir="rtl" messages={arabicModalMessages} size="default" />
      </div>
    </div>
  )
}
