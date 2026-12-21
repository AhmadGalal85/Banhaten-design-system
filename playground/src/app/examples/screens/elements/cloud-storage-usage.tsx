import { Add as AddIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Progress } from "@/components/ui/progress"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A team's cloud storage: space used out of the plan, a bar per file type and a button to add more room.",
  components: ["Badge", "Progress", "Divider", "Button"],
}

const usage = [
  { label: "Design files", value: "31.2 GB", percent: 50 },
  { label: "Videos", value: "22.8 GB", percent: 30 },
  { label: "Documents", value: "14.4 GB", percent: 20 },
]

export function Screen() {
  return (
    <section
      aria-label="Team storage"
      className={`${blockClass} flex w-full max-w-[448px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-02)]`}
    >
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
          <h2 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Team storage</h2>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Banha Labs · Business plan</p>
        </div>
        <Badge badgeStyle="light" color="amber" size="sm">
          68% used
        </Badge>
      </div>

      <p className="m-0 flex items-end gap-[var(--bh-space-sm-6)]">
        <span className="bh-text-heading-xl-medium text-[var(--bh-content-default)]">68.4 GB</span>
        <span className="bh-text-body-sm-regular text-[var(--bh-content-muted)]">of 100 GB</span>
      </p>

      <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
        {usage.map((row) => (
          <div key={row.label} className="flex flex-col gap-[var(--bh-space-sm-6)]">
            <div className="flex items-center justify-between">
              <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">{row.label}</p>
              <p className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-default)]">{row.value}</p>
            </div>
            <Progress aria-label={row.label} labelPosition="none" size="sm" value={row.percent} />
          </div>
        ))}
      </div>

      <Divider className="w-full" />

      <div className="flex items-center justify-between">
        <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Need more room?</p>
        <Button size="sm" variant="secondary">
          <AddIcon aria-hidden="true" data-icon="inline-start" />
          Add 100 GB
        </Button>
      </div>
    </section>
  )
}
