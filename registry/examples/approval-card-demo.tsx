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
    options: ["Their team lead", "Laila only", "Both of them"],
    prompt: "Who should approve leave requests?",
  },
  {
    id: "secrets",
    options: ["Right after approval", "Every Thursday at 5 PM", "At month end"],
    prompt: "When should payroll get the days?",
  },
  {
    id: "flag",
    options: ["Yes, Atrib Labs first", "No, every team"],
    prompt: "Try it with one team first?",
  },
]

const plan: ApprovalPlanStep[] = [
  { id: "p1", title: "Add migration for leave requests" },
  { id: "p2", title: "Wire approval emails" },
  { id: "p3", title: "Update leave form and tests" },
  { id: "p4", title: "Sync leave days to payroll" },
  { id: "p5", title: "Polish the leave calendar" },
  { id: "p6", title: "Write notes for Laila" },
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
        cwd="~/atrib-labs"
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
          "Let the Atrib Labs team request Eid leave in Banhaten.\nIncludes a manager approval step before payroll."
        }
        planTitle="Eid leave requests"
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
