import * as React from "react"

import {
  ApprovalCommand,
  ApprovalPlan,
  type ApprovalPlanStep,
  type ApprovalQuestion,
  ApprovalQuestions,
} from "@/components/ui/approval-card"

const questions: ApprovalQuestion[] = [
  {
    id: "auth",
    options: ["Session cookies", "JWT bearer", "OAuth only"],
    prompt: "Which auth approach should we use?",
  },
  {
    id: "secrets",
    options: [".env.local", "Vault / secrets manager", "CI only"],
    prompt: "Where should secrets live?",
  },
  {
    id: "flag",
    options: ["Yes, gradual rollout", "No, full release"],
    prompt: "Ship behind a feature flag?",
  },
]

const plan: ApprovalPlanStep[] = [
  { id: "p1", title: "Add migration for sessions table" },
  { id: "p2", title: "Wire auth middleware" },
  { id: "p3", title: "Update login flow and tests" },
  { id: "p4", title: "Add account settings page" },
  { id: "p5", title: "Tighten CSRF and rate limits" },
  { id: "p6", title: "Write rollout notes" },
]

export function ApprovalCardDemo() {
  const [status, setStatus] = React.useState<string | null>(null)

  return (
    <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-[var(--bh-space-3xl-16)]">
      <ApprovalQuestions
        onApprove={({ answers }) =>
          setStatus(`Answers: ${JSON.stringify(answers)}`)
        }
        onReject={() => setStatus("Questions skipped")}
        questions={questions}
      />

      <ApprovalCommand
        command="pnpm db:migrate && pnpm build"
        cwd="~/acme"
        onApprove={() => setStatus("Command approved")}
        onReject={() => setStatus("Command skipped")}
      />

      <ApprovalPlan
        autoApproveSeconds={30}
        onApprove={({ source }) =>
          setStatus(source === "timeout" ? "Plan auto-approved" : "Plan approved")
        }
        onDownload={() => setStatus("Plan downloaded")}
        onExpand={() => setStatus("Plan expanded")}
        onViewPlan={() => setStatus("Plan opened")}
        plan={plan}
        planSummary={
          "Ship cookie-based sessions with middleware and tests.\nIncludes a safe rollout path for production."
        }
        planTitle="Session auth migration"
      />

      {status ? (
        <p
          aria-live="polite"
          className="text-[length:var(--bh-text-body-xs-regular-font-size)] leading-[var(--bh-text-body-xs-regular-line-height)] text-[var(--bh-content-subtle)]"
        >
          {status}
        </p>
      ) : null}
    </div>
  )
}
