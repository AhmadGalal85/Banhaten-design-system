import { Button } from "@/components/ui/button"
import { Steps, type StepItem } from "@/components/ui/expanded/Steps"

const stepItems: StepItem[] = Array.from({ length: 6 }, (_, index) => ({
  actions: (
    <>
      <Button size="sm" type="button" variant="default">
        Button
      </Button>
      <Button size="sm" type="button" variant="secondary">
        Button
      </Button>
    </>
  ),
  caption: "Caption",
  label: "Label",
  number: index + 1,
  slotContent: <div className="ds-step-slot">Slot content</div>,
  supportText: "Support",
}))

export function StepsDemo() {
  return (
    <div className="grid gap-[var(--bh-space-6xl-32)]">
      <Steps items={stepItems} />
      <Steps direction="vertical" items={stepItems} />
    </div>
  )
}
