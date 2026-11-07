import * as React from "react"
import {
  BotIcon,
  BrainIcon,
  FileSearchIcon,
  GlobeIcon,
  ListCollapseIcon,
  SparklesIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  AgentInput,
  AgentInputNotice,
  AgentInputNoticeLink,
  type AgentInputModel,
  type AgentInputPayload,
  type AgentInputSkill,
} from "@/components/ui/agent-input"

const models: AgentInputModel[] = [
  {
    description: "Most capable for complex, multi-step reasoning.",
    icon: <SparklesIcon />,
    id: "reasoning-xl",
    meta: "200k context",
    name: "Reasoning XL",
  },
  {
    description: "Fast all-rounder with strong tool use.",
    icon: <BotIcon />,
    id: "general-pro",
    meta: "400k context",
    name: "General Pro",
  },
  {
    description: "Long-context model for large documents and codebases.",
    icon: <BrainIcon />,
    id: "long-context",
    meta: "1M context",
    name: "Long Context",
  },
]

const skills: AgentInputSkill[] = [
  { icon: <FileSearchIcon />, id: "deep-research", name: "Deep research" },
  { icon: <ListCollapseIcon />, id: "code-review", name: "Code review" },
  { icon: <GlobeIcon />, id: "web-search", name: "Web search" },
  { icon: <SparklesIcon />, id: "summarize", name: "Summarize" },
]

const enhanced =
  "Rewrite this prompt to be clear and specific: state the goal, add the relevant context and constraints, define the expected output format and tone, and note any assumptions. Ask a clarifying question first if key details are missing."

/**
 * Integration seam: replace the timeout with a request to your model API and
 * honour the abort signal so an in-flight enhance can be cancelled.
 */
async function mockEnhance(_prompt: string, signal: AbortSignal) {
  await new Promise((resolve) => setTimeout(resolve, 2500))
  if (signal.aborted) throw new DOMException("Aborted", "AbortError")
  return enhanced
}

export function AgentInputDemo() {
  const [sent, setSent] = React.useState<AgentInputPayload | null>(null)
  const [showNotify, setShowNotify] = React.useState(true)
  const [showModelNotice, setShowModelNotice] = React.useState(true)
  // Integration seam: picked attachments carry their File. Upload them here,
  // or as soon as they arrive through onAttachmentsChange.
  const files = sent?.attachments.flatMap((attachment) => attachment.file ?? []) ?? []

  return (
    <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-[var(--bh-space-xl-12)]">
      <AgentInput
        models={models}
        notices={
          <>
            {showNotify ? (
              <AgentInputNotice
                // Integration seam: ask for notification permission here.
                action={
                  <Button onClick={() => setShowNotify(false)} size="xs">
                    Notify
                  </Button>
                }
                onDismiss={() => setShowNotify(false)}
              >
                Get notified when the agent replies.
              </AgentInputNotice>
            ) : null}
            {showModelNotice ? (
              <AgentInputNotice
                action={<AgentInputNoticeLink href="#models">Learn more</AgentInputNoticeLink>}
                onDismiss={() => setShowModelNotice(false)}
                tone="subtle"
              >
                Long Context is currently unavailable.
              </AgentInputNotice>
            ) : null}
          </>
        }
        onEnhance={mockEnhance}
        onSend={setSent}
        skills={skills}
      />

      {sent ? (
        <p
          aria-live="polite"
          className="text-[length:var(--bh-text-body-xs-regular-font-size)] leading-[var(--bh-text-body-xs-regular-line-height)] text-[var(--bh-content-subtle)]"
        >
          Sent to {sent.model}: {sent.text}
          {files.length > 0
            ? ` (${files.length} ${files.length === 1 ? "file" : "files"} ready to upload)`
            : null}
        </p>
      ) : null}
    </div>
  )
}
