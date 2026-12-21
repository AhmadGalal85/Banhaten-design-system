import * as React from "react"
import {
  Check as CheckIcon,
  Close as CloseIcon,
  Help as HelpIcon,
  Home as HomeIcon,
  Logout as LogoutIcon,
  Notifications as NotificationsIcon,
  Search as SearchIcon,
  Settings as SettingsIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Radio } from "@/components/ui/radio-group"
import { Skeleton } from "@/components/ui/skeleton"
import { StatusDot } from "@/components/ui/status-dot"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "Pick how a new project starts, blank or from a template, with a skeleton preview of the project window beside it.",
  components: ["Button", "Radio", "Divider", "Skeleton", "Dot"],
}

type Option = {
  value: string
  title: string
  description: string
  points: { text: string; good: boolean }[]
}

const options: Option[] = [
  {
    value: "blank",
    title: "Blank project",
    description: "Start fresh and build it your way.",
    points: [
      { text: "Add your own task lists.", good: true },
      { text: "Invite only the people you need.", good: true },
      { text: "Pick a colour and an icon.", good: true },
    ],
  },
  {
    value: "template",
    title: "From a template",
    description: "Start from a ready-made project with sample tasks.",
    points: [
      { text: "Lists and due dates are set up for you.", good: true },
      { text: "Sample tasks show how things work.", good: true },
      { text: "Sample tasks need cleaning up later.", good: false },
    ],
  },
]

function skeletonSize(width: number, height = 12): React.CSSProperties {
  return { "--bh-skeleton-height": `${height}px`, "--bh-skeleton-width": `${width}px` } as React.CSSProperties
}

const panelSkeleton = {
  "--bh-skeleton-height": "212px",
  "--bh-skeleton-radius": "var(--bh-radius-2xl-12)",
} as React.CSSProperties

const navIcons = [HomeIcon, SearchIcon, NotificationsIcon, SettingsIcon]

export function Screen() {
  const [choice, setChoice] = React.useState("blank")

  return (
    <div className={`${blockClass} flex min-h-full flex-1 flex-col bg-[var(--bh-bg-default)]`}>
      <header className="flex items-center justify-between border-b border-[var(--bh-border-default)] px-[var(--bh-space-5xl-24)] py-[var(--bh-space-lg-10)] flex-wrap gap-2 @max-md/block:px-4">
        <p className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Banha Labs</p>
        <div className="flex items-center gap-[var(--bh-space-5xl-24)] flex-wrap @max-xl/block:gap-1">
          <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)] @max-xl/block:hidden">
            Signed in as ahmed@banhalabs.com
          </p>
          <div className="flex items-center gap-[var(--bh-space-md-8)]">
            <Button size="md" variant="ghost">
              <HelpIcon aria-hidden="true" />
              Get help
            </Button>
            <Button size="md" variant="ghost">
              <LogoutIcon aria-hidden="true" />
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        <main className="flex w-[720px] shrink-0 flex-col items-center justify-center p-[var(--bh-space-6xl-32)] max-w-full @max-5xl/block:w-full @max-[40rem]/block:p-4">
          <div className="flex w-[500px] flex-col gap-[var(--bh-space-5xl-24)] max-w-full">
            <div className="flex flex-col gap-[var(--bh-space-md-8)]">
              <h1 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Create a project</h1>
              <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">
                Projects keep the tasks, files and people for one piece of work together. You can invite teammates
                and change the setup later.
              </p>
            </div>

            <fieldset className="m-0 flex flex-col rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-0 min-w-0">
              <legend className="sr-only">How to start</legend>
              {options.map((option, index) => (
                <React.Fragment key={option.value}>
                  {index > 0 && <Divider className="w-full" decorative />}
                  <label className="flex cursor-pointer gap-[var(--bh-space-xl-12)] p-[var(--bh-space-4xl-20)] @max-md/block:p-3">
                    <span className="flex pt-[var(--bh-space-xxs-2)]">
                      <Radio
                        checked={choice === option.value}
                        name="project-start"
                        onChange={() => setChoice(option.value)}
                        value={option.value}
                      />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-md-8)]">
                      <span className="flex flex-col gap-[var(--bh-space-xxs-2)]">
                        <span className="bh-text-body-md-medium text-[var(--bh-content-default)]">{option.title}</span>
                        <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                          {option.description}
                        </span>
                      </span>
                      <span className="flex flex-col gap-[var(--bh-space-md-8)]">
                        {option.points.map((point) => (
                          <span
                            key={point.text}
                            className="flex items-center gap-[var(--bh-space-md-8)] bh-text-body-xs-regular text-[var(--bh-content-default)] [&_svg]:shrink-0"
                          >
                            {point.good ? (
                              <CheckIcon
                                aria-label="Pro"
                                className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-success-default)]"
                              />
                            ) : (
                              <CloseIcon
                                aria-label="Con"
                                className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-danger-default)]"
                              />
                            )}
                            {point.text}
                          </span>
                        ))}
                      </span>
                    </span>
                  </label>
                </React.Fragment>
              ))}
            </fieldset>

            <div>
              <Button size="lg">Create project</Button>
            </div>
          </div>
        </main>

        <aside
          aria-label="Project preview"
          className="relative flex-1 overflow-hidden bg-[var(--bh-bg-subtle)] @max-5xl/block:hidden"
        >
          <div className="absolute left-[114px] top-[111px] flex h-[800px] w-[760px] flex-col overflow-hidden rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]">
            <div className="flex items-center gap-[var(--bh-space-xs-4)] bg-[var(--bh-bg-muted)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-xl-12)]">
              <StatusDot color="gray" size="sm" />
              <StatusDot color="gray" size="sm" />
              <StatusDot color="gray" size="sm" />
            </div>
            <div className="flex flex-1">
              <div className="flex w-[236px] shrink-0 flex-col gap-[var(--bh-space-3xl-16)] border-e border-[var(--bh-border-default)] p-[var(--bh-space-4xl-20)]">
                <p className="m-0 bh-text-body-md-medium text-[var(--bh-content-default)]">Website refresh</p>
                {navIcons.map((Icon, index) => (
                  <div key={index} className="flex items-center gap-[var(--bh-space-md-8)]">
                    <Icon aria-hidden="true" className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-subtle)]" />
                    <Skeleton animated={false} shape="text" style={skeletonSize(56)} />
                  </div>
                ))}
                <Skeleton animated={false} shape="text" style={skeletonSize(64)} />
                <Skeleton animated={false} shape="text" style={skeletonSize(110)} />
                <Skeleton animated={false} shape="text" style={skeletonSize(110)} />
                <Skeleton animated={false} shape="text" style={skeletonSize(96)} />
              </div>
              <div className="flex flex-1 flex-col gap-[var(--bh-space-5xl-24)] p-[var(--bh-space-6xl-32)]">
                <Skeleton animated={false} shape="text" style={skeletonSize(192, 24)} />
                <Skeleton
                  animated={false}
                  className="w-full"
                  style={panelSkeleton}
                />
                <Skeleton
                  animated={false}
                  className="w-full"
                  style={panelSkeleton}
                />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
