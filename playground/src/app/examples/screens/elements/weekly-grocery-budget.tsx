import * as React from "react"
import {
  Add as AddIcon,
  Remove as RemoveIcon,
  ShoppingBag as ShoppingBagIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button } from "@/components/ui/button"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { SteppedSlider } from "@/components/ui/slider"
import { ToggleField } from "@/components/ui/toggle"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "Setting a weekly grocery budget: step the amount with buttons or a stepped slider, an 80% alert toggle and save.",
  components: ["Featured icon", "Button", "Stepped slider", "Toggle"],
}

const steps = [500, 1000, 1500, 2000, 2500]

function egp(value: number) {
  return `EGP ${value.toLocaleString("en-US")}`
}

export function Screen() {
  const [step, setStep] = React.useState(3)

  return (
    <section
      aria-label="Weekly grocery budget"
      className={`${blockClass} flex w-full max-w-[384px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-02)]`}
    >
      <div className="flex items-center gap-[var(--bh-space-xl-12)]">
        <FeaturedIcon color="success" size="sm" variant="circle-light">
          <ShoppingBagIcon />
        </FeaturedIcon>
        <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
          <h2 className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]">Weekly grocery budget</h2>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">We warn you before you go over.</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <Button
          aria-label="Lower the budget"
          disabled={step === 1}
          onClick={() => setStep((value) => Math.max(1, value - 1))}
          size="icon-lg"
          variant="secondary"
        >
          <RemoveIcon aria-hidden="true" />
        </Button>
        <div aria-live="polite" className="flex flex-col items-center gap-[var(--bh-space-xxs-2)]">
          <p className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">{egp(steps[step - 1])}</p>
          <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-muted)]">per week</p>
        </div>
        <Button
          aria-label="Raise the budget"
          disabled={step === steps.length}
          onClick={() => setStep((value) => Math.min(steps.length, value + 1))}
          size="icon-lg"
          variant="secondary"
        >
          <AddIcon aria-hidden="true" />
        </Button>
      </div>

      <SteppedSlider
        aria-label="Weekly budget"
        ariaValueText={(value) => egp(steps[value - 1])}
        endLabel="EGP 2,500"
        markerStep={2}
        onValueChange={setStep}
        startLabel="EGP 500"
        steps={steps.length}
        value={step}
      />

      <ToggleField controlPosition="end" defaultChecked label="Alert me at 80%" size="sm" />

      <div className="flex items-center gap-[var(--bh-space-md-8)]">
        <Button className="flex-1" size="lg" variant="soft">
          Cancel
        </Button>
        <Button className="flex-1" size="lg">
          Save budget
        </Button>
      </div>
    </section>
  )
}
