import * as React from "react"
import {
  ArrowOutward as ArrowOutwardIcon,
  Check as CheckIcon,
  Cloud as CloudIcon,
  Help as HelpIcon,
  Terminal as TerminalIcon,
  UnfoldMore as UnfoldMoreIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { EmptyState } from "@/components/ui/expanded/EmptyState"
import { VerticalStepItem } from "@/components/ui/expanded/Steps"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A new API workspace: three getting-started steps, two ways to try the API, an empty week of stats and an empty request log.",
  components: ["Button", "Avatar", "Featured Icon", "Steps", "Badge", "Divider", "Empty State"],
}

const steps = [
  {
    number: 2,
    title: "Generate an API key",
    body: "Create your first API key so you can start making requests.",
    action: "Create key",
    primary: true,
  },
  {
    number: 3,
    title: "Make your first request",
    body: "Use the quickstart to send your first API request.",
    action: "Quickstart",
  },
]

const paths = [
  {
    badge: "Personal",
    color: "purple" as const,
    title: "Try Data API with your own data",
    body: "Connect your personal bank account to instantly access live data and explore the full product experience before completing your organization setup.",
    action: "Personal workspace",
  },
  {
    badge: "Documents",
    color: "neutral" as const,
    title: "Your goal: first successful request",
    body: "Once you make your first request, you can transition the app into the production environment.",
    action: "View docs",
  },
]

const weekStats = ["API requests", "Recent errors"]

export function Screen() {
  return (
    <div className={`${blockClass} flex flex-1 flex-col overflow-hidden rounded-[var(--bh-radius-4xl-20)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]`}>
      <header className="flex items-center gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-5xl-24)] py-[var(--bh-space-xl-12)] flex-wrap @max-md/block:gap-1 @max-md/block:px-3">
        <Button size="sm" variant="ghost">
          <CloudIcon aria-hidden="true" />
          Data API
          <UnfoldMoreIcon aria-hidden="true" />
        </Button>
        <span aria-hidden="true" className="bh-text-body-sm-regular text-[var(--bh-content-muted)]">
          /
        </span>
        <Button size="sm" variant="ghost">
          Banha Labs
          <UnfoldMoreIcon aria-hidden="true" />
        </Button>
        <span className="flex-1" />
        <Button aria-label="Help" size="icon-sm" variant="ghost">
          <HelpIcon aria-hidden="true" />
        </Button>
        <Avatar aria-label="Ahmed Galal" size="md">
          <AvatarImage alt="" src={castPortrait("Ahmed Galal")} />
        </Avatar>
      </header>

      <main className="flex flex-1 justify-center py-[var(--bh-space-8xl-48)] min-w-0 @max-[640px]/block:py-5">
        <div className="flex w-[1040px] flex-col gap-[var(--bh-space-6xl-32)] max-w-full @max-6xl/block:px-6 @max-[640px]/block:px-4">
          <h1 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Banha Labs</h1>

          <section aria-labelledby="get-started" className="flex flex-col gap-[var(--bh-space-xl-12)]">
            <h2 className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]" id="get-started">
              Get started
            </h2>
            <div className="overflow-hidden rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]">
              <div className="flex border-b border-[var(--bh-border-subtle)] @max-5xl/block:flex-col">
                <ol className="m-0 flex min-w-0 flex-1 list-none flex-col p-0">
                  <li className="flex items-center gap-[var(--bh-space-3xl-16)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-4xl-20)] py-[var(--bh-space-3xl-16)] @max-md/block:gap-2 @max-[640px]/block:p-4">
                    <FeaturedIcon aria-label="Done" color="success" size="sm" variant="solid-square">
                      <CheckIcon aria-hidden="true" />
                    </FeaturedIcon>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Create your first app</p>
                      <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                        Create the app you want to use for your first Data API use case.
                      </p>
                    </div>
                    <Button disabled size="md" variant="secondary">
                      Create app
                    </Button>
                  </li>
                  {steps.map((step, index) => (
                    <li
                      key={step.title}
                      className={`flex items-center gap-[var(--bh-space-3xl-16)] px-[var(--bh-space-4xl-20)] py-[var(--bh-space-3xl-16)] ${index < steps.length - 1 ? "border-b border-[var(--bh-border-subtle)]" : ""} @max-[640px]/block:flex-wrap @max-md/block:gap-2 @max-[640px]/block:p-4`}
                    >
                      <div className="flex w-[28px] shrink-0 items-center">
                      <VerticalStepItem
                        color="default"
                        hasActionButtons={false}
                        indicator="number"
                        number={step.number}
                        showBottomPadding={false}
                        showLine={false}
                      />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col @max-[640px]/block:basis-[70%]">
                        <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">{step.title}</p>
                        <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{step.body}</p>
                      </div>
                      <Button className="@max-[640px]/block:ms-9" size="md" variant={step.primary ? "default" : "secondary"}>
                        {step.action}
                      </Button>
                    </li>
                  ))}
                </ol>
                <div
                  aria-hidden="true"
                  className="flex w-[360px] shrink-0 items-center justify-center border-s border-[var(--bh-border-subtle)] bg-[var(--bh-bg-subtle)] @max-5xl/block:w-full @max-5xl/block:border-s-0 @max-5xl/block:py-6 @max-[640px]/block:hidden"
                >
                  <div className="flex w-[280px] flex-col gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-3xl-16)] shadow-[var(--elevation-02)]">
                    {[
                      { accent: "bg-[var(--bh-bg-brand-default)]", widths: [200, 140] },
                      { accent: "bg-[var(--bh-bg-danger-default)]", widths: [170, 120] },
                    ].map((line) => (
                      <div key={line.accent} className="flex flex-col gap-[var(--bh-space-sm-6)]">
                        <span className={`h-1 w-10 rounded-[var(--bh-radius-full)] ${line.accent}`} />
                        <span className="h-2 rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-muted)]" style={{ width: line.widths[0] }} />
                        <span className="h-1.5 rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-muted)]" style={{ width: line.widths[1] }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex @max-5xl/block:flex-col @max-5xl/block:divide-y @max-5xl/block:divide-[var(--bh-border-subtle)]">
                {paths.map((path, index) => (
                  <React.Fragment key={path.title}>
                    {index > 0 && <Divider className="h-auto self-stretch @max-5xl/block:hidden" direction="vertical" />}
                    <div className="flex min-w-0 flex-1 flex-col items-start gap-[var(--bh-space-xl-12)] p-[var(--bh-space-4xl-20)] @max-[640px]/block:p-4">
                      <Badge badgeStyle="light" color={path.color} size="sm">
                        {path.badge}
                      </Badge>
                      <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
                        <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">{path.title}</p>
                        <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{path.body}</p>
                      </div>
                      <Button size="sm" variant="secondary">
                        {path.action}
                        <ArrowOutwardIcon aria-hidden="true" />
                      </Button>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>

          <section aria-labelledby="this-week" className="flex flex-col gap-[var(--bh-space-xl-12)]">
            <h2 className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]" id="this-week">
              This week
            </h2>
            <div className="flex rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] @max-5xl/block:flex-col @max-5xl/block:divide-y @max-5xl/block:divide-[var(--bh-border-subtle)]">
              {weekStats.map((label, index) => (
                <React.Fragment key={label}>
                  {index > 0 && <Divider className="h-auto self-stretch @max-5xl/block:hidden" direction="vertical" />}
                  <div className="flex min-w-0 flex-1 items-end gap-[var(--bh-space-xl-12)] p-[var(--bh-space-4xl-20)] @max-[640px]/block:p-4">
                    <div className="flex flex-1 flex-col gap-[var(--bh-space-md-8)]">
                      <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{label}</p>
                      <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
                        <div className="flex items-center gap-[var(--bh-space-md-8)]">
                          <span className="bh-text-heading-md-semibold text-[var(--bh-content-default)]">–</span>
                          <Badge aria-label="No change" badgeStyle="light" color="neutral" size="sm">
                            –
                          </Badge>
                        </div>
                        <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">vs. previous 7 days</span>
                      </div>
                    </div>
                    <div className="flex w-[140px] flex-col gap-[var(--bh-space-xl-12)] @max-lg/block:w-20">
                      <span aria-hidden="true" className="h-0.5 w-full rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-brand-default)]" />
                      <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">7 days</span>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </section>

          <section
            aria-label="Request log"
            className="flex flex-col items-center rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-8xl-48)] @max-[640px]/block:p-4"
          >
            <EmptyState
              className="w-full max-w-[300px]"
              description="Your request log shows up here after the first call."
              icon={<TerminalIcon />}
              title="No requests yet"
            />
          </section>
        </div>
      </main>
    </div>
  )
}
