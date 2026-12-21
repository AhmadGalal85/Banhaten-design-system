import * as React from "react"
import {
  ContentCopy as ContentCopyIcon,
  Delete as DeleteIcon,
  Info as InfoIcon,
  Search as SearchIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button, CloseButton } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"
import {
  TooltipContent,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A dialog to add people to the #launch channel: search, suggested teammates as cards, the people already added and a copy-link footer.",
  components: ["Close Button", "Input", "Avatar", "Button", "Tooltip", "Divider"],
}

const suggested = [
  { name: "Malek Adel", role: "Frontend engineer" },
  { name: "Laila Mansour", role: "People & HR lead" },
  { name: "Zeina Farouk", role: "Marketing lead" },
  { name: "Seif Mahmoud", role: "Backend engineer" },
]

const added = [
  { name: "Ahmed Galal", role: "Product designer" },
  { name: "Menna Hassan", role: "Content writer" },
  { name: "Wesam Tarek", role: "Mobile engineer" },
  { name: "Salma Nabil", role: "Customer support" },
]

function PersonAvatar({ name }: { name: string }) {
  return (
    <Avatar size="2xl">
      <AvatarImage alt="" src={castPortrait(name)} />
      <AvatarFallback>
        {name
          .split(" ")
          .map((part) => part[0])
          .join("")}
      </AvatarFallback>
    </Avatar>
  )
}

export function Screen() {
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null)
  const [people, setPeople] = React.useState(added)

  return (
    <div
      ref={setStage}
      className={`${blockClass} relative flex min-h-full flex-1 items-center justify-center bg-[var(--bh-bg-default)] px-3 py-6`}
    >
      <section
        aria-labelledby="add-people-title"
        className="flex w-[560px] flex-col gap-[var(--bh-space-4xl-20)] overflow-hidden rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-5xl-24)] shadow-[var(--elevation-02)] max-w-full @max-[40rem]/block:p-4"
        role="dialog"
      >
        <header className="flex items-center justify-between border-b border-[var(--bh-border-subtle)] pb-[var(--bh-space-md-8)]">
          <h1 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]" id="add-people-title">
            Add people to #launch
          </h1>
          <CloseButton size="lg" />
        </header>

        <div className="flex flex-col gap-[var(--bh-space-4xl-20)]">
          <Input
            aria-label="Search people"
            className="w-full"
            leadingIcon={<SearchIcon aria-hidden="true" />}
            placeholder="Search people..."
            type="search"
            variant="soft"
          />

          <div className="flex flex-col gap-[var(--bh-space-6xl-32)]">
            <div className="flex flex-col gap-[var(--bh-space-3xl-16)]">
              <h2 className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">People you work with</h2>
              <div className="flex gap-[var(--bh-space-md-8)] snap-x overflow-x-auto pb-2">
                {suggested.map((person) => (
                  <div
                    key={person.name}
                    className="flex w-[160px] shrink-0 flex-col items-center gap-[var(--bh-space-lg-10)] rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] p-[var(--bh-space-4xl-20)] text-center snap-start @max-sm/block:w-36"
                  >
                    <PersonAvatar name={person.name} />
                    <div className="flex w-full min-w-0 flex-col">
                      <p className="m-0 truncate bh-text-body-md-medium text-[var(--bh-content-default)]">
                        {person.name}
                      </p>
                      <p className="m-0 truncate bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
                        {person.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
              <h2 className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Added to #launch</h2>
              <ul className="m-0 flex list-none flex-col p-0">
                {people.map((person) => (
                  <li key={person.name} className="flex items-center gap-[var(--bh-space-xl-12)] py-[var(--bh-space-lg-10)]">
                    <PersonAvatar name={person.name} />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="m-0 bh-text-body-md-medium text-[var(--bh-content-default)]">{person.name}</p>
                      <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{person.role}</p>
                    </div>
                    {person.name === "Wesam Tarek" && (
                      <TooltipProvider>
                        <TooltipRoot>
                          <TooltipTrigger asChild>
                            <span className="relative inline-flex">
                              <Button
                                aria-label={`Remove ${person.name}`}
                                onClick={() => setPeople((list) => list.filter((p) => p.name !== person.name))}
                                size="icon-md"
                                variant="ghost"
                              >
                                <DeleteIcon aria-hidden="true" />
                              </Button>
                            </span>
                          </TooltipTrigger>
                          {stage && (
                            <TooltipContent
                              avoidCollisions={false}
                              container={stage}
                              pointerPosition="bottom-center"
                              showShortcut={false}
                            >
                              Remove
                            </TooltipContent>
                          )}
                        </TooltipRoot>
                      </TooltipProvider>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Divider className="w-full" decorative />

        <footer className="flex items-center justify-between flex-wrap gap-2">
          <span className="flex items-center gap-[var(--bh-space-xs-4)] bh-text-body-md-regular text-[var(--bh-content-subtle)]">
            <InfoIcon aria-hidden="true" className="size-[18px] text-[var(--bh-content-muted)]" />
            More about channels
          </span>
          <Button size="md" variant="secondary">
            <ContentCopyIcon aria-hidden="true" />
            Copy link
          </Button>
        </footer>
      </section>
    </div>
  )
}
