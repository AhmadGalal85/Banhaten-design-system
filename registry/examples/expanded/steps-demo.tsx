import { Steps } from "@/components/ui/expanded/Steps"

export function StepsDemo() {
  return (
    <div className="grid gap-8">
      <Steps />
      <Steps direction="vertical" />
    </div>
  )
}
