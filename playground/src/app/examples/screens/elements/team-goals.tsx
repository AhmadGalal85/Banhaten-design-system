import { Add as AddIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Progress } from "@/components/ui/progress"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary: "A team's quarterly goals card: average progress, four goals with owners and progress bars, and an add-goal action.",
  components: ["Badge", "Avatar", "Progress", "Divider", "Button"],
}

const goals = [
  { title: "Launch the mobile app", owner: "Ahmed Galal", value: 70, label: "70%" },
  { title: "Answer tickets within 2 hours", owner: "Menna Hassan", value: 40, label: "40%" },
  { title: "Hire two engineers", owner: "Naguib Fawzy", value: 50, label: "1 of 2" },
  { title: "Move billing to the new API", owner: "Wesam Tarek", value: 20, label: "20%" },
]

export function Screen() {
  return (
    <section
      aria-label="Q4 team goals"
      className={`${blockClass} flex w-full max-w-[420px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-02)]`}
    >
      <header className="flex items-start gap-[var(--bh-space-xl-12)]">
        <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
          <h2 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Q4 team goals</h2>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Product team · 23 days left</p>
        </div>
        <Badge badgeStyle="light" color="amber" size="sm">
          At risk
        </Badge>
      </header>

      <p className="m-0 flex items-end gap-[var(--bh-space-sm-6)]">
        <span className="bh-text-heading-xl-medium text-[var(--bh-content-default)]">45%</span>
        <span className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">average across four goals</span>
      </p>

      <ul className="m-0 flex list-none flex-col gap-[var(--bh-space-3xl-16)] p-0">
        {goals.map((goal) => (
          <li key={goal.title} className="flex flex-col gap-[var(--bh-space-sm-6)]">
            <div className="flex items-center gap-[var(--bh-space-md-8)]">
              <Avatar size="sm">
                <AvatarImage alt={goal.owner} src={castPortrait(goal.owner)} />
              </Avatar>
              <span className="min-w-0 flex-1 bh-text-body-sm-medium text-[var(--bh-content-default)]">{goal.title}</span>
              <span className="bh-text-body-sm-semibold text-[var(--bh-content-default)]">{goal.label}</span>
            </div>
            <Progress aria-label={goal.title} labelPosition="none" size="sm" value={goal.value} />
          </li>
        ))}
      </ul>

      <Divider className="w-full" />

      <div className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
        <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Updated by Laila · 1 hour ago</span>
        <Button size="sm" variant="secondary">
          <AddIcon aria-hidden="true" data-icon="inline-start" />
          Add goal
        </Button>
      </div>
    </section>
  )
}
