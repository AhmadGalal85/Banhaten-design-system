import { Button } from "@/components/ui/button"
import { Steps, type StepItem } from "@/components/ui/expanded/Steps"

// Enrolling at Banha University, one step at a time.
const enrollment = [
  { actions: ["Confirm", "Change"], caption: "Based on your score", label: "Choose faculty", slot: "Faculty of Arts", support: "1 min" },
  { actions: ["Upload", "Later"], caption: "ID and photos", label: "Upload documents", slot: "4 of 5 uploaded", support: "5 min" },
  { actions: ["Pay now", "Later"], caption: "Online or at your faculty", label: "Pay fees", slot: "EGP 1,450 due", support: "2 min" },
  { actions: ["Book time", "Directions"], caption: "At the university clinic", label: "Medical check", slot: "22 Nov at 10:00", support: "30 min" },
  { actions: ["Track card", "Get help"], caption: "From student affairs", label: "Student ID", slot: "Ready on 25 Nov", support: "3 days" },
  { actions: ["Add to calendar", "Skip"], caption: "Meet your tutors", label: "Orientation day", slot: "29 Nov at 09:00", support: "2 hours" },
]

const stepItems: StepItem[] = enrollment.map((step, index) => ({
  actions: (
    <>
      <Button size="sm" type="button" variant="default">
        {step.actions[0]}
      </Button>
      <Button size="sm" type="button" variant="secondary">
        {step.actions[1]}
      </Button>
    </>
  ),
  caption: step.caption,
  label: step.label,
  number: index + 1,
  slotContent: <div className="ds-step-slot">{step.slot}</div>,
  supportText: step.support,
}))

export function StepsDemo() {
  return (
    <div className="grid gap-[var(--bh-space-6xl-32)]">
      <Steps items={stepItems} />
      <Steps direction="vertical" items={stepItems} />
    </div>
  )
}
