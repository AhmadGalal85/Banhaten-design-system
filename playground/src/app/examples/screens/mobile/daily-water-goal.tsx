import * as React from "react"
import {
  Add as AddIcon,
  Alarm as AlarmIcon,
  Restaurant as RestaurantIcon,
  WaterDrop as WaterDropIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"
import { WaterDrop as WaterDropFilledIcon } from "@nine-thirty-five/material-symbols-react/sharp/500/filled"

import { Button } from "@/components/ui/button"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Progress } from "@/components/ui/progress"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A bottom sheet nudging the user to drink more water: glasses so far, three tips and buttons to set a reminder or log a glass.",
  components: ["Featured icon", "Progress", "Item", "Button"],
}

const tips = [
  { title: "Keep a bottle nearby", description: "People drink more when water is in sight", icon: <WaterDropIcon /> },
  { title: "Pair it with meals", description: "One glass before breakfast, lunch and dinner", icon: <RestaurantIcon /> },
  { title: "Set gentle reminders", description: "Every two hours between 9\u00a0AM and 9\u00a0PM", icon: <AlarmIcon /> },
]

const goal = 8
const glassLitres = 0.25

export function Screen() {
  const [glasses, setGlasses] = React.useState(5)

  return (
    <div className={`${blockClass} flex mx-auto min-h-[874px] w-full max-w-[402px] flex-1 flex-col justify-end overflow-hidden rounded-[var(--bh-radius-6xl-28)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-subtle)]`}>
      <section
        aria-label="Daily water goal"
        className="flex flex-col items-center gap-[var(--bh-space-4xl-20)] rounded-t-[var(--bh-radius-5xl-24)] bg-[var(--bh-bg-default)] px-[var(--bh-space-5xl-24)] pb-[var(--bh-space-6xl-32)] pt-[var(--bh-space-5xl-24)] shadow-[var(--elevation-05)]"
      >
        <FeaturedIcon color="info" size="xl" variant="circle-light">
          <WaterDropFilledIcon aria-hidden="true" />
        </FeaturedIcon>

        <div className="flex flex-col items-center gap-[var(--bh-space-sm-6)] text-center">
          <h1 className="m-0 bh-text-heading-sm-medium text-[var(--bh-content-default)]">Drink a bit more today</h1>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
            You are {goal - glasses > 0 ? `${goal - glasses} glasses away from` : "at"} your daily goal.
          </p>
        </div>

        <div className="flex w-full flex-col gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-3xl-16)]">
          <div className="flex items-center justify-between">
            <span className="bh-text-body-sm-semibold text-[var(--bh-content-default)]">
              {glasses} of {goal} glasses
            </span>
            <span className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
              {(glasses * glassLitres).toFixed(2)} L
            </span>
          </div>
          <Progress aria-label="Glasses today" labelPosition="none" max={goal} size="lg" value={glasses} />
        </div>

        <ItemGroup className="w-full" dividers={false} size="md">
          {tips.map((tip) => (
            <Item role="listitem" key={tip.title}>
              <ItemMedia variant="tile">{tip.icon}</ItemMedia>
              <ItemContent>
                <ItemTitle>{tip.title}</ItemTitle>
                <ItemDescription className="text-balance">{tip.description}</ItemDescription>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>

        <div className="flex w-full items-center gap-[var(--bh-space-md-8)]">
          <Button className="flex-1" size="lg" variant="secondary">
            Remind me
          </Button>
          <Button className="flex-1" onClick={() => setGlasses((count) => Math.min(goal, count + 1))} size="lg">
            <AddIcon aria-hidden="true" data-icon="inline-start" />
            Log a glass
          </Button>
        </div>
      </section>
    </div>
  )
}
