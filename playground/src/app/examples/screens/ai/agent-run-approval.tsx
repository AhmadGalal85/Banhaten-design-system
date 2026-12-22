import * as React from "react"
import {
  Check as CheckIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
  Pending as PendingIcon,
  Send as SendIcon,
  SubdirectoryArrowRight as SubdirectoryArrowRightIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import { Tag } from "@/components/ui/tag"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "An autonomous agent run: six steps with their tools and timings, the approval step unfolded with the brief to share and its two actions, and a field to steer the agent.",
  components: ["Divider", "Kbd", "Input", "Button", "Tag"],
}

type StepKind = "done" | "wait" | "todo"

type Step = {
  id: string
  kind: StepKind
  label: string
  tool?: string
  time?: string
}

const steps: Step[] = [
  { id: "plan", kind: "done", label: "Broke the goal into a 5-step plan", time: "2.1s" },
  { id: "search", kind: "done", label: "Searched the web for Q3 competitor pricing", tool: "web.search", time: "8.4s" },
  { id: "read", kind: "done", label: "Read “Atlas positioning v2” from the workspace", tool: "docs.read", time: "3.7s" },
  { id: "table", kind: "done", label: "Building the pricing comparison table", tool: "reasoning", time: "6.9s" },
  { id: "query", kind: "done", label: "Query conversion rates by segment", tool: "analytics.query", time: "2.2s" },
  { id: "approval", kind: "wait", label: "Approval needed before sharing the brief" },
  { id: "post", kind: "todo", label: "Post the brief to #product-launch and notify owners", tool: "slack.post" },
]

const plan = [
  "Gather competitor pricing and packaging changes from Q3",
  "Pull Atlas positioning claims from the workspace",
  "Build a side by side pricing comparison",
  "Check trial → paid conversion by segment",
  "Draft the brief and share with the launch channel",
]

/** Status mark on the rail. Figma draws these as loose 20px circles. */
function StepMark({ kind, open }: { kind: StepKind; open: boolean }) {
  if (kind === "todo") {
    return (
      <span
        aria-hidden="true"
        className="size-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-full)] border border-[var(--bh-border-default)]"
      />
    )
  }
  const done = kind === "done"
  const tone = done
    ? open
      ? "bg-[var(--bh-bg-success-default)] text-[var(--bh-content-on-color)]"
      : "bg-[var(--bh-bg-success-subtle)] text-[var(--bh-content-success-default)]"
    : open
      ? "bg-[var(--bh-bg-warning-default)] text-[var(--bh-content-on-color)]"
      : "bg-[var(--bh-bg-warning-subtle)] text-[var(--bh-content-warning-default)]"
  return (
    <span
      aria-hidden="true"
      className={`flex size-[var(--bh-space-4xl-20)] items-center justify-center rounded-[var(--bh-radius-full)] [&_svg]:size-[var(--bh-space-xl-12)] ${tone}`}
    >
      {done ? <CheckIcon /> : <PendingIcon />}
    </span>
  )
}

function PlanDetail() {
  return (
    <ol className="m-0 flex list-none flex-col gap-[var(--bh-space-md-8)] p-0 pb-[var(--bh-space-md-8)]">
      {plan.map((line, index) => (
        <li key={line} className="flex items-center gap-[var(--bh-space-xl-12)] @max-lg/block:items-start">
          <span className="w-[var(--bh-space-xl-12)] bh-text-body-2xs-regular text-[var(--bh-content-muted)] shrink-0">
            {index + 1}
          </span>
          <span className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{line}</span>
        </li>
      ))}
    </ol>
  )
}

const hits = [
  { name: "Northwind", note: "raised Team tier to $24/seat, dropped the free plan", source: "techcrunch.com" },
  { name: "Meridian", note: "added usage-based add-on, kept $19 base", source: "meridian.io/pricing" },
  { name: "Cobalt", note: "bundled analytics into Pro, now $32/seat", source: "cobalt.app/blog" },
]

function SearchDetail() {
  return (
    <div className="flex flex-col gap-[var(--bh-space-xl-12)] pb-[var(--bh-space-md-8)]">
      <dl className="m-0 flex flex-col gap-[var(--bh-space-sm-6)] rounded-[var(--bh-radius-xl-10)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-xl-12)]">
        {[
          ["query", "“SaaS competitor pricing changes Q3 2026”"],
          ["hits", "18 results · kept 3"],
        ].map(([term, value]) => (
          <div key={term} className="flex items-center gap-[var(--bh-space-3xl-16)] @max-md/block:items-start @max-md/block:gap-2">
            <dt className="w-[var(--bh-space-7xl-40)] bh-text-body-xs-regular text-[var(--bh-content-subtle)] shrink-0">{term}</dt>
            <dd className="m-0 bh-text-body-xs-medium text-[var(--bh-content-default)]">{value}</dd>
          </div>
        ))}
      </dl>
      <ul className="m-0 flex list-none flex-col gap-[var(--bh-space-md-8)] p-0">
        {hits.map((hit) => (
          <li key={hit.name} className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap gap-y-1">
            <SubdirectoryArrowRightIcon
              aria-hidden="true"
              className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-muted)]"
            />
            <span className="bh-text-body-xs-medium text-[var(--bh-content-default)]">{hit.name}</span>
            <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)] @max-2xl/block:basis-full @max-2xl/block:ps-6">{hit.note}</span>
            <Button className="@max-2xl/block:ms-6" inline size="sm" variant="link">
              {hit.source}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ApprovalDetail() {
  return (
    <div className="flex flex-col items-start gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-3xl-16)]">
      <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-default)]">
        The brief is ready. The agent wants to post it to #product-launch and notify 2 owners.
      </p>
      <Tag
        className="h-auto max-w-full py-[calc(var(--bh-space-xs-4)-var(--bh-border-width-default))] [&_[data-slot=tag-label]]:whitespace-normal"
        size="md"
      >
        Q3 Competitive Brief · Atlas · 4 competitors · 1 pricing table
      </Tag>
      <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
        <Button size="sm" variant="secondary">
          Adjust first
        </Button>
        <Button size="sm">Approve &amp; continue</Button>
      </div>
    </div>
  )
}

const details: Record<string, () => React.ReactElement> = {
  approval: ApprovalDetail,
  plan: PlanDetail,
  search: SearchDetail,
}

export function Screen() {
  const runId = React.useId()
  const [openId, setOpenId] = React.useState<string | null>("approval")

  return (
    <div className={`${blockClass} flex flex-1 flex-col items-center justify-center bg-[var(--bh-bg-subtle)] px-4 py-10`}>
      <main className="flex w-[680px] flex-col gap-[var(--bh-space-5xl-24)] max-w-full">
        <header className="flex flex-col gap-[var(--bh-space-xs-4)]">
          <h1 className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-default)]">
            Prepare the Q3 competitive brief for the Atlas launch
          </h1>
          <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
            Autonomous · Model Claude Opus 4.8 · 4 tools connected
          </p>
        </header>

        <Divider className="w-full" />

        <ol aria-label="Run steps" className="m-0 flex list-none flex-col p-0">
          {steps.map((step, index) => {
            const open = openId === step.id
            const last = index === steps.length - 1
            const canOpen = step.kind !== "todo"
            const detailId = `${runId}-step-${step.id}`
            return (
              <li key={step.id} className="flex items-start gap-[var(--bh-space-xl-12)]">
                <div className="flex w-[var(--bh-space-4xl-20)] flex-col items-center gap-[var(--bh-space-xxs-2)] self-stretch">
                  <div className="flex h-[var(--bh-space-6xl-32)] items-center">
                    <StepMark kind={step.kind} open={open} />
                  </div>
                  {!last && <span aria-hidden="true" className="w-px flex-1 bg-[var(--bh-border-default)]" />}
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-md-8)] pb-[var(--bh-space-xs-4)]">
                  <div className="flex min-h-[var(--bh-space-6xl-32)] items-center gap-[var(--bh-space-xl-12)]">
                    {canOpen ? (
                      <button
                        aria-controls={open ? detailId : undefined}
                        aria-expanded={open}
                        className={`m-0 min-w-0 flex-1 cursor-pointer @min-2xl/block:truncate @max-2xl/block:py-1 border-0 bg-transparent p-0 text-start text-[var(--bh-content-default)] ${open ? "bh-text-body-sm-medium" : "bh-text-body-sm-regular"}`}
                        onClick={() => setOpenId(open ? null : step.id)}
                        type="button"
                      >
                        {step.label}
                      </button>
                    ) : (
                      <span className="min-w-0 flex-1 @min-2xl/block:truncate @max-2xl/block:py-1 bh-text-body-sm-regular text-[var(--bh-content-muted)]">
                        {step.label}
                      </span>
                    )}
                    {step.tool && <Kbd>{step.tool}</Kbd>}
                    {step.time && (
                      <span className="bh-text-body-2xs-regular text-[var(--bh-content-muted)]">{step.time}</span>
                    )}
                    {canOpen && (
                      <span aria-hidden="true" className="flex text-[var(--bh-content-muted)] [&_svg]:size-[var(--bh-space-3xl-16)]">
                        {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                      </span>
                    )}
                  </div>
                  {open && details[step.id] && (
                    <div id={detailId}>{React.createElement(details[step.id])}</div>
                  )}
                </div>
              </li>
            )
          })}
        </ol>

        <Divider className="w-full" />

        <div className="flex flex-col gap-[var(--bh-space-md-8)]">
          <Input
            aria-label="Message the agent"
            className="w-full"
            placeholder="Steer the agent, add context, redirect or ask a question"
            size="md"
            trailingIcon={<SendIcon aria-hidden="true" />}
          />
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">
              The agent reads your message on its next step.
            </span>
            <span className="flex items-center gap-[var(--bh-space-xs-4)] bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">
              <Kbd>Enter</Kbd>
              to send
            </span>
          </div>
        </div>
      </main>
    </div>
  )
}
