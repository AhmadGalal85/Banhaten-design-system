import {
  CalendarMonth as CalendarMonthIcon,
  Check as CheckIcon,
  CheckCircle as CheckCircleIcon,
  Group as GroupIcon,
  Help as HelpIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
  Payments as PaymentsIcon,
  PlayArrow as PlayArrowIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Progress } from "@/components/ui/progress"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A floating setup checklist for a new clinic: progress, an intro video, four steps with one done, and a help card to book a call.",
  components: ["Progress", "Button", "Item", "Badge"],
}

const video = new URL("../../../../assets/images/nature-07.jpg", import.meta.url).href

const steps = [
  {
    title: "Add clinic details",
    description: "Name, address and opening hours",
    icon: <CheckCircleIcon className="text-[var(--bh-content-success-default)]" />,
    state: "done" as const,
  },
  {
    title: "Invite your doctors",
    description: "Up to 5 doctors on the free plan",
    icon: <GroupIcon />,
    state: "next" as const,
  },
  {
    title: "Open your calendar",
    description: "Choose the hours patients can book",
    icon: <CalendarMonthIcon />,
    state: "locked" as const,
  },
  {
    title: "Turn on payments",
    description: "Accept cards and Fawry at the desk",
    icon: <PaymentsIcon />,
    state: "locked" as const,
  },
]

export function Screen() {
  return (
    <div className={`${blockClass} relative flex min-h-full flex-1 flex-col items-end bg-[var(--bh-bg-default)] gap-5 p-[clamp(12px,4%,48px)]`}>
      <aside
        aria-labelledby="clinic-setup-title"
        className="flex w-[440px] flex-col gap-[var(--bh-space-6xl-32)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-4xl-20)] shadow-[var(--elevation-04)] max-w-full"
      >
        <header className="flex items-center justify-between flex-wrap gap-2">
          <h1 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]" id="clinic-setup-title">
            Set up your clinic
          </h1>
          <div className="flex w-[92px] flex-col items-end gap-[var(--bh-space-xs-4)]">
            <span className="bh-text-body-xs-medium text-[var(--bh-content-subtle)]">1/4 completed</span>
            <Progress aria-label="Setup progress" className="w-full" labelPosition="none" size="sm" value={30} />
          </div>
        </header>

        <div
          className="flex h-[180px] items-center justify-center overflow-hidden rounded-[var(--bh-radius-2xl-12)] bg-cover bg-center"
          style={{ backgroundImage: `url(${video})` }}
        >
          <Button aria-label="Play the setup video" size="icon" variant="secondary">
            <PlayArrowIcon aria-hidden="true" />
          </Button>
        </div>

        <ol className="m-0 flex list-none flex-col gap-[var(--bh-space-3xl-16)] p-0">
          {steps.map((step) => (
            <li key={step.title}>
              <Item size="md" variant="outline">
                <ItemMedia variant="icon">{step.icon}</ItemMedia>
                <ItemContent>
                  <ItemTitle>{step.title}</ItemTitle>
                  <ItemDescription>{step.description}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  {step.state === "done" ? (
                    <Badge badgeStyle="light" color="green" size="sm" type="leading-icon">
                      <CheckIcon aria-hidden="true" />
                      Done
                    </Badge>
                  ) : (
                    <Button disabled={step.state === "locked"} size="md">
                      Start
                    </Button>
                  )}
                </ItemActions>
              </Item>
            </li>
          ))}
        </ol>

        <section
          aria-labelledby="clinic-help-title"
          className="flex flex-col items-start gap-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-3xl-16)]"
        >
          <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
            <HelpIcon aria-hidden="true" className="size-[18px] text-[var(--bh-content-subtle)]" />
            <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
              <h2 className="m-0 bh-text-body-md-medium text-[var(--bh-content-default)]" id="clinic-help-title">
                Need a hand?
              </h2>
              <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                Book a free 20-minute call with our team.
              </p>
            </div>
          </div>
          <Button size="sm" variant="secondary">
            Book a call
          </Button>
        </section>
      </aside>

      <Button
        aria-label="Back to top"
        onClick={(event) => event.currentTarget.parentElement?.scrollIntoView({ block: "start" })}
        className="me-2"
        shape="pill"
        size="icon-xl"
      >
        <KeyboardArrowUpIcon aria-hidden="true" />
      </Button>
    </div>
  )
}
