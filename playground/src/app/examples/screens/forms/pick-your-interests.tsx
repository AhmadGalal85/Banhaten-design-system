import * as React from "react"
import {
  BarChart as BarChartIcon,
  Campaign as CampaignIcon,
  Code as CodeIcon,
  Palette as PaletteIcon,
  PhotoCamera as PhotoCameraIcon,
  Translate as TranslateIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button } from "@/components/ui/button"
import { CheckboxCard } from "@/components/ui/checkbox"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A first-run step on a learning app: six topic cards to pick from, two already chosen, and a button to build the study plan.",
  components: ["Checkbox card", "Button"],
}

const topics = [
  { id: "design", label: "Design", icon: <PaletteIcon aria-hidden="true" /> },
  { id: "coding", label: "Coding", icon: <CodeIcon aria-hidden="true" /> },
  { id: "data", label: "Data", icon: <BarChartIcon aria-hidden="true" /> },
  { id: "languages", label: "Languages", icon: <TranslateIcon aria-hidden="true" /> },
  { id: "marketing", label: "Marketing", icon: <CampaignIcon aria-hidden="true" /> },
  { id: "photography", label: "Photography", icon: <PhotoCameraIcon aria-hidden="true" /> },
]

export function Screen() {
  const [picked, setPicked] = React.useState<string[]>(["data", "marketing"])

  return (
    <main className={`${blockClass} flex min-h-full flex-1 flex-col items-center justify-center bg-[var(--bh-bg-default)] px-3 py-6`}>
      <section
        aria-labelledby="interests-title"
        className="flex w-[600px] flex-col gap-[var(--bh-space-6xl-32)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-6xl-32)] shadow-[var(--elevation-02)] max-w-full @max-[40rem]/block:p-4"
      >
        <header className="flex flex-col gap-[var(--bh-space-md-8)]">
          <h1 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]" id="interests-title">
            What do you want to learn?
          </h1>
          <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">
            Pick a few topics and we’ll build your first study plan
          </p>
        </header>

        <div className="grid grid-cols-3 gap-[var(--bh-space-4xl-20)] @max-xl/block:grid-cols-2 @max-xl/block:gap-3 @max-xs/block:grid-cols-1">
          {topics.map((topic) => (
            <CheckboxCard
              key={topic.id}
              checked={picked.includes(topic.id)}
              className="min-h-[106px] w-full rounded-[var(--bh-radius-xl-10)] px-[var(--bh-space-4xl-20)] shadow-none [&_[data-slot=checkbox-card-indicator]]:hidden"
              label={
                <span className="flex flex-col items-start gap-[var(--bh-space-5xl-24)] bh-text-body-md-medium [&_svg]:size-[var(--bh-space-4xl-20)] [&_svg]:text-[var(--bh-content-default)]">
                  {topic.icon}
                  {topic.label}
                </span>
              }
              onCheckedChange={(checked) =>
                setPicked((current) =>
                  checked ? [...current, topic.id] : current.filter((id) => id !== topic.id)
                )
              }
            />
          ))}
        </div>

        <footer className="flex items-center justify-end">
          <Button size="lg">Build my plan</Button>
        </footer>
      </section>
    </main>
  )
}
