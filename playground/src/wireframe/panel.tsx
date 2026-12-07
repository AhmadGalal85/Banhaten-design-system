import * as React from "react"
import {
  Close as CloseIcon,
  Description as DescriptionIcon,
  Map as MapIcon,
  Mic as MicIcon,
  TableChart as TableChartIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { AgentInput } from "@/components/ui/agent-input"
import { Button } from "@/components/ui/button"
import { ChatBubble } from "@/components/ui/chat-bubble"
import { Tag } from "@/components/ui/tag"
import { TaskListItems, TaskListRoot, type TaskListItem } from "@/components/ui/task-list"
import { ThinkingState } from "@/components/ui/thinking-state"

/** The panel the film draws: an assistant reading four files about Friday's market in Banha. */
export const PANEL_WIDTH = 432

const sources = [
  { icon: <MapIcon aria-hidden="true" />, label: "Stall map" },
  { icon: <TableChartIcon aria-hidden="true" />, label: "Budget sheet" },
  { icon: <DescriptionIcon aria-hidden="true" />, label: "Supplier list" },
  { icon: <MicIcon aria-hidden="true" />, label: "Voice memo" },
]

const steps: TaskListItem[] = [
  { id: "read", label: "Read 4 attachments", meta: "4 s", status: "done" },
  { id: "related", label: "Looked for last Friday’s notes", meta: "6 s", status: "done" },
  { id: "write", label: "Writing the summary", status: "active" },
]

const noop = () => {}

/** Measured callouts: the film labels each of these with its height. */
export const panelLabels = ["Message", "Sources", "Steps", "Note", "Input"] as const

export const AssistantPanel = React.forwardRef<HTMLDivElement>(function AssistantPanel(_, ref) {
  return (
    <div
      aria-label="Assistant panel"
      className="bh-wf__panel flex flex-col gap-[var(--bh-space-4xl-20)] p-[var(--bh-space-4xl-20)] text-[var(--bh-content-default)]"
      data-slot="wireframe-panel"
      ref={ref}
      style={{ width: PANEL_WIDTH }}
    >
      <div className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
        <span className="bh-text-body-sm-medium text-[var(--bh-content-subtle)]">Friday market plan</span>
        <Button aria-label="Close" size="icon-sm" tabIndex={-1} variant="ghost"><CloseIcon aria-hidden="true" /></Button>
      </div>

      <div className="flex justify-end ps-[var(--bh-space-8xl-48)]" data-wf-label="Message">
        <ChatBubble variant="sent">Summarize Friday’s market plan from these four files</ChatBubble>
      </div>

      <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
        <ThinkingState>Thinking</ThinkingState>
        <div className="flex flex-wrap gap-[var(--bh-space-md-8)]" data-wf-label="Sources">
          {sources.map((source) => <Tag key={source.label} icon={source.icon} size="md">{source.label}</Tag>)}
        </div>
      </div>

      <div data-wf-label="Steps">
        <TaskListRoot surface="plain">
          <TaskListItems aria-label="What the assistant is doing" items={steps} />
        </TaskListRoot>
      </div>

      <p className="m-0 bh-text-body-sm-regular text-pretty text-[var(--bh-content-muted)]" data-wf-label="Note">
        Pulling together the stall map and the budget: which sellers confirmed, what is still unpaid and who opens the gate at six.
      </p>

      <div className="pt-[var(--bh-space-3xl-16)]" data-wf-label="Input">
        <AgentInput labels={{ placeholder: "Ask anything" }} onValueChange={noop} toolLabels="hide" value="" />
      </div>
    </div>
  )
})
