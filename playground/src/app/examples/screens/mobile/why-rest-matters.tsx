import {
  Favorite as FavoriteFilledIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500/filled"
import { Snooze as SnoozeIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button } from "@/components/ui/button"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "The older rest explainer: a card over a workout screen on why resting between sets matters, with three recovery signs.",
  components: ["Featured icon", "Button"],
}

const reasons = [
  {
    title: "Heart rate recovery",
    description: "Make sure you've caught your breath, Rest longer for compound exercises.",
    color: "danger" as const,
  },
  {
    // Figma: a detached purple tile (bg/accent/purple/subtle); FeaturedIcon has no purple color.
    title: "Chest recovery",
    description: "If you can do at least 5 reps using the target muscle, you have recovered.",
    color: "info" as const,
  },
  {
    title: " Mental recovery",
    description: "You should mentally feel up for another before starting a new set.",
    color: "warning" as const,
  },
]

export function Screen() {
  return (
    <div className={`${blockClass} relative flex mx-auto min-h-[867px] w-full max-w-[416px] p-[clamp(12px,4%,19px)] flex-1 flex-col overflow-hidden rounded-[40px] border border-[var(--bh-border-default)] bg-[var(--bh-bg-muted)]`}>
      <section
        aria-label="Why is resting important?"
        className="mt-auto flex w-full flex-col items-center gap-[var(--bh-space-5xl-24)] overflow-hidden rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-3xl-16)] shadow-[var(--elevation-03)]"
      >
        <div className="flex w-full flex-col gap-[var(--bh-space-3xl-16)] pt-[var(--bh-space-md-8)]">
          <div className="flex flex-col items-center gap-[var(--bh-space-xl-12)]">
            <FeaturedIcon color="success" size="xl" variant="circle-light">
              <SnoozeIcon aria-hidden="true" />
            </FeaturedIcon>
            <h1 className="m-0 w-full text-center bh-text-heading-sm-medium text-[var(--bh-content-default)]">
              Why is resting important?
            </h1>
          </div>
          <ul className="m-0 flex list-none flex-col gap-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-subtle-alpha)] p-[var(--bh-space-xl-12)]">
            {reasons.map((reason) => (
              <li key={reason.title} className="flex gap-[var(--bh-space-md-8)]">
                <FeaturedIcon color={reason.color} size="lg" variant="circle-light">
                  <FavoriteFilledIcon aria-hidden="true" />
                </FeaturedIcon>
                <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
                  <p className="m-0 whitespace-normal bh-text-body-md-medium text-[var(--bh-content-default)]">{reason.title}</p>
                  <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{reason.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <Button className="w-full max-w-[315px]" size="lg">
          Close
        </Button>
      </section>
    </div>
  )
}
