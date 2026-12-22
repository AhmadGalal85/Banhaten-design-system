import { Info as InfoIcon, ProgressActivity as ProgressActivityIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"
import { CheckCircle as CheckCircleFilledIcon } from "@nine-thirty-five/material-symbols-react/sharp/500/filled"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "An HR payroll setup checklist in three groups, one task done and the payday step open, with an upgrade card for HR reports.",
  components: ["Accordion", "Badge", "Button"],
}

type Task = { id: string; label: string; done?: boolean; description?: string }

const groups: { title: string; tasks: Task[] }[] = [
  {
    title: "Set up payroll",
    tasks: [
      { id: "employees", label: "Add your employees", done: true },
      { id: "bank", label: "Connect your bank account" },
      { id: "bands", label: "Salary bands and allowances" },
    ],
  },
  {
    title: "Company policies",
    tasks: [{ id: "leave", label: "Upload your leave policy" }],
  },
  {
    title: "Payments",
    tasks: [
      {
        id: "payday",
        label: "Choose a payday",
        description:
          "Pick the day salaries go out each month. Most teams pay on the 25th, and you can split pay across two dates if you like.",
      },
      { id: "tax", label: "Set up tax and insurance" },
    ],
  },
]

const cardClass =
  "overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]"

export function Screen() {
  return (
    <main className={`${blockClass} flex min-h-full flex-1 flex-col items-center justify-center bg-[var(--bh-bg-subtle)] px-4 py-8`}>
      <div className="flex w-[752px] flex-col gap-[var(--bh-space-5xl-24)] max-w-full">
        {groups.map((group) => (
          <section key={group.title} aria-label={group.title} className="flex flex-col gap-[var(--bh-space-3xl-16)]">
            <div className="flex items-center gap-[var(--bh-space-xs-4)] flex-wrap">
              <h2 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">{group.title}</h2>
              <InfoIcon aria-hidden="true" className="size-[18px] text-[var(--bh-content-subtle)]" />
            </div>
            <div className={cardClass}>
              <Accordion collapsible defaultValue="payday" type="single">
                {group.tasks.map((task) => (
                  <AccordionItem key={task.id} value={task.id}>
                    <AccordionTrigger
                      className="items-center [&_[data-slot=accordion-chevron]]:mt-0"
                      icon={
                        task.done ? (
                          <CheckCircleFilledIcon className="text-[var(--bh-content-success-default)]" />
                        ) : (
                          <ProgressActivityIcon />
                        )
                      }
                      badge={
                        task.done ? (
                          <Badge badgeStyle="light" color="green" size="lg">
                            Done
                          </Badge>
                        ) : undefined
                      }
                    >
                      {task.label}
                    </AccordionTrigger>
                    {task.description && <AccordionContent>{task.description}</AccordionContent>}
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>
        ))}

        <section
          aria-labelledby="hr-reports-title"
          className={`${cardClass} flex flex-col items-start gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-4xl-20)]`}
        >
          <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
            <div className="flex items-center gap-[var(--bh-space-md-8)]">
              <h2 className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]" id="hr-reports-title">
                Add HR reports
              </h2>
              <Badge badgeStyle="light" color="purple" size="lg">
                Pro
              </Badge>
            </div>
            <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
              Get monthly headcount, turnover and salary cost reports for your managers, ready on the first of each
              month.
            </p>
          </div>
          <Button size="md">Upgrade</Button>
        </section>
      </div>
    </main>
  )
}
