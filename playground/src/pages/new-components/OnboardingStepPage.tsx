import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  OnboardingStepListItem,
  type OnboardingStepState,
} from "@/banban-components/OnboardingStepListItem"
import {
  PropertySection,
  SectionHeader,
} from "../../playground/shared"
import { DemoCard } from "./shared"

const onboardingStates: OnboardingStepState[] = ["finished", "active", "inactive"]

export default function OnboardingStepPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      
      <section>
        <SectionHeader
          title="Onboarding Step Matrix"
          description="Finished, active, and inactive onboarding rows in LTR and RTL direction modes."
        />
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {[false, true].map((rtl) => (
            <DemoCard key={String(rtl)} title={rtl ? "RTL" : "LTR"}>
              <div className="grid max-w-sm gap-4">
                {onboardingStates.map((state) => (
                  <OnboardingStepListItem
                    key={state}
                    dir={rtl ? "rtl" : "ltr"}
                    label={rtl ? "\u062e\u0637\u0648\u0629" : state}
                    state={state}
                  />
                ))}
              </div>
            </DemoCard>
          ))}
        </div>
      </section>
    </div>
  )
}
