import { ComponentPageHeader } from "../../playground/shared"
import { AgentInputCases } from "./agent-input-cases"
import { ApprovalCases } from "./approval-cases"
import { CitationCases } from "./citation-cases"
import { Section } from "./lab-kit"
import { ReasoningCases } from "./reasoning-cases"
import { StreamingCases } from "./streaming-cases"
import { TaskListCases } from "./task-list-cases"
import { ThinkingCases } from "./thinking-cases"

/**
 * Bench for judging the AI conversation components by eye: motion, layout,
 * and RTL. Their behavior is covered by src/test/ai and e2e/ai-lab.spec.ts,
 * so each case notes only what to look at. Add a component as its own cases
 * file next to this one.
 */
export function AiLabPage() {
  return (
    <div className="grid gap-16">
      <ComponentPageHeader
        description="A bench for judging motion, layout, and RTL in the AI conversation components. Their behavior is covered by automated tests; each case says what to look at."
        title="AI Lab"
      />
      <Section description="Shimmer primitive and the minimal status label." id="lab-thinking" title="Thinking State">
        <ThinkingCases />
      </Section>
      <Section description="Typewriter reveal, appended text, caller-owned streaming." id="lab-streaming" title="Streaming Text">
        <StreamingCases />
      </Section>
      <Section description="Marks, missing sources, explicit numbering, RTL." id="lab-citations" title="Inline Citations">
        <CitationCases />
      </Section>
      <Section description="Manual stream, controlled open, reserve space, RTL." id="lab-reasoning" title="Thinking Reasoning">
        <ReasoningCases />
      </Section>
      <Section description="Manual progress, rolling counters, preview fold, RTL." id="lab-tasklist" title="Task List">
        <TaskListCases />
      </Section>
      <Section description="Palette, chips, enhance and revert, controlled props, RTL." id="lab-agent" title="Agent Input">
        <AgentInputCases />
      </Section>
      <Section description="Questions, commands, plans with countdown, RTL." id="lab-approval" title="Approval Card">
        <ApprovalCases />
      </Section>
    </div>
  )
}
