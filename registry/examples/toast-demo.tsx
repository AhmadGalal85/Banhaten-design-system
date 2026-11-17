import { Button } from "@/components/ui/button"
import { Toaster, toast } from "@/components/ui/toast"

export function ToastDemo() {
  return (
    <div className="grid gap-[var(--bh-space-3xl-16)]">
      <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
        <Button size="md" onClick={() => toast.success("Payroll saved")}>
          Success
        </Button>
        <Button size="md" variant="secondary" onClick={() => toast.warning("Timesheets due Thursday")}>
          Warning
        </Button>
        <Button size="md" variant="danger" onClick={() => toast.danger("Payment failed")}>
          Danger
        </Button>
        <Button
          size="md"
          variant="outline"
          onClick={() =>
            toast.info("Invite sent to Malek", {
              action: {
                label: "Undo",
                onClick: () => toast("Invite cancelled"),
              },
            })
          }
        >
          Action
        </Button>
      </div>
      <Toaster />
    </div>
  )
}
