import * as React from "react"
import {
  CompareArrows as CompareArrowsIcon,
  EventAvailable as EventAvailableIcon,
  Send as SendIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import {
  ApprovalCommand,
  ApprovalFrame,
  ApprovalPlan,
  type ApprovalPlanStep,
  type ApprovalQuestion,
  ApprovalQuestions,
} from "@/components/ui/approval-card"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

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
    options: ["Yes, one team first", "No, every team"],
    prompt: "Try it with one team first?",
  },
]

const arabicQuestions: ApprovalQuestion[] = [
  {
    id: "auth",
    options: ["قائد فريق الموظف", "ليلى فقط", "كلاهما معاً"],
    prompt: "من يوافق على طلبات الإجازة؟",
  },
  {
    id: "flag",
    options: ["نعم، فريق واحد أولاً", "لا، كل الفرق"],
    prompt: "هل نجربها مع فريق أولاً؟",
  },
]

const plan: ApprovalPlanStep[] = [
  { id: "p1", title: "Add migration for leave requests" },
  { id: "p2", title: "Wire approval emails" },
  { id: "p3", title: "Update leave form and tests" },
  { id: "p4", title: "Sync leave days to payroll" },
  { id: "p5", title: "Polish the leave calendar" },
  { id: "p6", title: "Write release notes" },
]

const planSource = `const plan: ApprovalPlanStep[] = [
  { id: "p1", title: "Add migration for leave requests" },
  { id: "p2", title: "Wire approval emails" },
  { id: "p3", title: "Update leave form and tests" },
  { id: "p4", title: "Sync leave days to payroll" },
  { id: "p5", title: "Polish the leave calendar" },
  { id: "p6", title: "Write release notes" },
]`

const baseCode = `import { ApprovalQuestions } from "@/components/ui/approval-card"

export function ApprovalCardBase() {
  return (
    <ApprovalQuestions
      onApprove={({ answers }) => submit(answers)}
      onReject={skip}
      questions={questions}
    />
  )
}`

/**
 * Renders a card with a status line under it. Each example's code spells the
 * same markup out with its own `useState`.
 */
function Reporting({
  children,
}: {
  children: (report: (message: string) => void) => React.ReactNode
}) {
  const [status, setStatus] = React.useState<string | null>(null)

  return (
    <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-3">
      {children(setStatus)}
      {status ? (
        <p className="text-sm text-[var(--bh-content-subtle)]" role="status">
          {status}
        </p>
      ) : null}
    </div>
  )
}

/** Wraps a card's JSX in the same state and status line `Reporting` renders. */
function withStatus(card: string) {
  return `const [status, setStatus] = React.useState<string | null>(null)

return (
  <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-3">
${card
  .split("\n")
  .map((line) => `    ${line}`)
  .join("\n")}
    {status ? (
      <p className="text-sm text-[var(--bh-content-subtle)]" role="status">
        {status}
      </p>
    ) : null}
  </div>
)`
}

export function ApprovalCardPage() {
  return (
    <ComponentDocPage
      componentId="approval-card"
      title="Approval Card"
      description="A card that asks people to answer, approve a command or accept a plan before an agent continues."
      base={{
        children: (
          <Reporting>
            {(report) => (
              <ApprovalQuestions
                onApprove={({ answers }) =>
                  report(`Answers: ${JSON.stringify(answers)}`)
                }
                onReject={() => report("Skipped")}
                questions={questions}
              />
            )}
          </Reporting>
        ),
        code: baseCode,
      }}
      anatomy={{
        description:
          "Each card is measured at its root; padding, gap, radius, and the icon tile stay identical across the three cards while only the body changes.",
        measureSelector: '[data-slot="approval-card"]',
        options: [
          {
            id: "card",
            label: "Card",
            values: [
              { id: "questions", label: "ApprovalQuestions" },
              { id: "command", label: "ApprovalCommand" },
              { id: "plan", label: "ApprovalPlan" },
            ],
          },
        ],
        render: (selection) => (
          <div className="w-full max-w-[var(--bh-space-18xl-320)]">
            {selection.card === "command" ? (
              <ApprovalCommand command="pnpm build" cwd="~/atrib-labs" />
            ) : selection.card === "plan" ? (
              <ApprovalPlan
                plan={plan.slice(0, 2)}
                planTitle="Eid leave requests"
              />
            ) : (
              <ApprovalQuestions questions={questions.slice(0, 1)} />
            )}
          </div>
        ),
      }}
      alternatives={alternatives}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const tones = [
  { tone: "info", icon: <SendIcon />, title: "Send the weekly report?", body: "It goes to the whole team at 9:00 AM." },
  { tone: "warning", icon: <CompareArrowsIcon />, title: "Apply this change?", body: "3 files changed: 12 additions, 4 deletions." },
  { tone: "success", icon: <EventAvailableIcon />, title: "Book the meeting room?", body: "Room 2 is free on Mon 8 Mar at 10:00 AM." },
] as const

const alternatives: DocAlternative[] = [
  {
    id: "command",
    title: "Command",
    code: withStatus(`<ApprovalCommand
  command="pnpm db:migrate && pnpm build"
  cwd="~/atrib-labs"
  onApprove={() => setStatus("Command approved")}
  onReject={() => setStatus("Command skipped")}
/>`),
    children: (
      <Reporting>
        {(report) => (
          <ApprovalCommand
            command="pnpm db:migrate && pnpm build"
            cwd="~/atrib-labs"
            onApprove={() => report("Command approved")}
            onReject={() => report("Command skipped")}
          />
        )}
      </Reporting>
    ),
  },
  {
    id: "plan-static",
    title: "Plan",
    code: `${planSource}

${withStatus(`<ApprovalPlan
  onApprove={() => setStatus("Plan approved")}
  onViewPlan={() => setStatus("Plan opened")}
  plan={plan}
  planTitle="Eid leave requests"
/>`)}`,
    children: (
      <Reporting>
        {(report) => (
          <ApprovalPlan
            onApprove={() => report("Plan approved")}
            onViewPlan={() => report("Plan opened")}
            plan={plan}
            planTitle="Eid leave requests"
          />
        )}
      </Reporting>
    ),
  },
  {
    id: "plan-summary",
    title: "Plan with summary",
    code: `${planSource}

${withStatus(`<ApprovalPlan
  onApprove={() => setStatus("Plan approved")}
  onViewPlan={() => setStatus("Plan opened")}
  plan={plan}
  planSummary="Let staff request Eid leave online. A manager approves each request first."
  planTitle="Eid leave requests"
/>`)}`,
    children: (
      <Reporting>
        {(report) => (
          <ApprovalPlan
            onApprove={() => report("Plan approved")}
            onViewPlan={() => report("Plan opened")}
            plan={plan}
            planSummary="Let staff request Eid leave online. A manager approves each request first."
            planTitle="Eid leave requests"
          />
        )}
      </Reporting>
    ),
  },
  {
    id: "plan-header-actions",
    title: "Plan header actions",
    code: `${planSource}

${withStatus(`<ApprovalPlan
  onApprove={() => setStatus("Plan approved")}
  onDownload={() => setStatus("Plan downloaded")}
  onExpand={() => setStatus("Plan expanded")}
  onViewPlan={() => setStatus("Plan opened")}
  plan={plan}
  planTitle="Eid leave requests"
/>`)}`,
    children: (
      <Reporting>
        {(report) => (
          <ApprovalPlan
            onApprove={() => report("Plan approved")}
            onDownload={() => report("Plan downloaded")}
            onExpand={() => report("Plan expanded")}
            onViewPlan={() => report("Plan opened")}
            plan={plan}
            planTitle="Eid leave requests"
          />
        )}
      </Reporting>
    ),
  },
  {
    id: "plan",
    title: "Auto approve",
    code: `${planSource}

${withStatus(`<ApprovalPlan
  autoApproveSeconds={30}
  onApprove={({ source }) =>
    setStatus(source === "timeout" ? "Plan auto-approved" : "Plan approved")
  }
  onViewPlan={() => setStatus("Plan opened")}
  plan={plan}
  planTitle="Eid leave requests"
/>`)}`,
    children: (
      <Reporting>
        {(report) => (
          <ApprovalPlan
            autoApproveSeconds={30}
            onApprove={({ source }) =>
              report(source === "timeout" ? "Plan auto-approved" : "Plan approved")
            }
            onViewPlan={() => report("Plan opened")}
            plan={plan}
            planTitle="Eid leave requests"
          />
        )}
      </Reporting>
    ),
  },
  {
    id: "labels",
    title: "Custom labels",
    code: withStatus(`<ApprovalCommand
  approveLabel="Run now"
  command="pnpm test"
  cwd="~/atrib-labs"
  onApprove={() => setStatus("Tests started")}
  onReject={() => setStatus("Not now")}
  rejectLabel="Not now"
  title="Run the tests?"
/>`),
    children: (
      <Reporting>
        {(report) => (
          <ApprovalCommand
            approveLabel="Run now"
            command="pnpm test"
            cwd="~/atrib-labs"
            onApprove={() => report("Tests started")}
            onReject={() => report("Not now")}
            rejectLabel="Not now"
            title="Run the tests?"
          />
        )}
      </Reporting>
    ),
  },
  {
    id: "custom",
    title: "Custom card",
    code: `import {
  CompareArrows as CompareArrowsIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { ApprovalFrame } from "@/components/ui/approval-card"

${withStatus(`<ApprovalFrame
  approveLabel="Apply"
  icon={<CompareArrowsIcon />}
  onApprove={() => setStatus("Change applied")}
  onSecondary={() => setStatus("Opened for review")}
  secondaryLabel="Review"
  title="Apply this change?"
  tone="warning"
>
  <p className="m-0 text-[var(--bh-content-subtle)]">
    3 files changed: 12 additions, 4 deletions.
  </p>
</ApprovalFrame>`)}`,
    children: (
      <Reporting>
        {(report) => (
          <ApprovalFrame
            approveLabel="Apply"
            icon={<CompareArrowsIcon />}
            onApprove={() => report("Change applied")}
            onSecondary={() => report("Opened for review")}
            secondaryLabel="Review"
            title="Apply this change?"
            tone="warning"
          >
            <p className="m-0 text-[var(--bh-content-subtle)]">
              3 files changed: 12 additions, 4 deletions.
            </p>
          </ApprovalFrame>
        )}
      </Reporting>
    ),
  },
  {
    id: "tones",
    title: "Tones",
    code: `import {
  CompareArrows as CompareArrowsIcon,
  EventAvailable as EventAvailableIcon,
  Send as SendIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

const tones = [
  { tone: "info", icon: <SendIcon />, title: "Send the weekly report?", body: "It goes to the whole team at 9:00 AM." },
  { tone: "warning", icon: <CompareArrowsIcon />, title: "Apply this change?", body: "3 files changed: 12 additions, 4 deletions." },
  { tone: "success", icon: <EventAvailableIcon />, title: "Book the meeting room?", body: "Room 2 is free on Mon 8 Mar at 10:00 AM." },
] as const

return (
  <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-3">
    {tones.map(({ tone, icon, title, body }) => (
      <ApprovalFrame
        key={tone}
        approveLabel="Yes"
        icon={icon}
        onApprove={() => {}}
        onSecondary={() => {}}
        secondaryLabel="Not now"
        title={title}
        tone={tone}
      >
        <p className="m-0 text-[var(--bh-content-subtle)]">{body}</p>
      </ApprovalFrame>
    ))}
  </div>
)`,
    children: (
      <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-3">
        {tones.map(({ tone, icon, title, body }) => (
          <ApprovalFrame
            key={tone}
            approveLabel="Yes"
            icon={icon}
            onApprove={() => {}}
            onSecondary={() => {}}
            secondaryLabel="Not now"
            title={title}
            tone={tone}
          >
            <p className="m-0 text-[var(--bh-content-subtle)]">{body}</p>
          </ApprovalFrame>
        ))}
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `const arabicQuestions: ApprovalQuestion[] = [
  {
    id: "auth",
    options: ["قائد فريق الموظف", "ليلى فقط", "كلاهما معاً"],
    prompt: "من يوافق على طلبات الإجازة؟",
  },
  {
    id: "flag",
    options: ["نعم، فريق واحد أولاً", "لا، كل الفرق"],
    prompt: "هل نجربها مع فريق أولاً؟",
  },
]
const [status, setStatus] = React.useState<string | null>(null)

return (
  <div dir="rtl" className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-3">
    <ApprovalQuestions
      approveLabel="متابعة"
      labels={{
        customAnswer: "شيء آخر…",
        customAnswerFor: (prompt) => \`إجابة مخصصة عن: \${prompt}\`,
        nextQuestion: "السؤال التالي",
        previousQuestion: "السؤال السابق",
        questionOf: (current, total) => \`السؤال \${current} من \${total}\`,
      }}
      onApprove={({ answers }) => setStatus(\`الإجابات: \${JSON.stringify(answers)}\`)}
      onReject={() => setStatus("تم التخطي")}
      questions={arabicQuestions}
      rejectLabel="تخطٍ"
      title="أسئلة"
    />
    {status ? (
      <p className="text-sm text-[var(--bh-content-subtle)]" role="status">
        {status}
      </p>
    ) : null}
  </div>
)`,
    children: (
      <div dir="rtl" className="w-full max-w-[var(--bh-space-19xl-384)]">
        <Reporting>
          {(report) => (
            <ApprovalQuestions
              approveLabel="متابعة"
              labels={{
                customAnswer: "شيء آخر…",
                customAnswerFor: (prompt) => `إجابة مخصصة عن: ${prompt}`,
                nextQuestion: "السؤال التالي",
                previousQuestion: "السؤال السابق",
                questionOf: (current, total) => `السؤال ${current} من ${total}`,
              }}
              onApprove={({ answers }) =>
                report(`الإجابات: ${JSON.stringify(answers)}`)
              }
              onReject={() => report("تم التخطي")}
              questions={arabicQuestions}
              rejectLabel="تخطٍ"
              title="أسئلة"
            />
          )}
        </Reporting>
      </div>
    ),
  },
]
