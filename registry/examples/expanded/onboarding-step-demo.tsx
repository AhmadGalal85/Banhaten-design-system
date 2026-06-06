import { OnboardingStepListItem } from "@/components/ui/expanded/OnboardingStepListItem"

export function OnboardingStepDemo() {
  return (
    <div className="flex gap-2">
      <OnboardingStepListItem state="finished" />
      <OnboardingStepListItem state="active" />
      <OnboardingStepListItem state="inactive" />
    </div>
  )
}
