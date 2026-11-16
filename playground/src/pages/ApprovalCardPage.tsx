import * as React from "react"
import { GitCompareIcon } from "lucide-react"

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
    options: ["Yes, Atrib Labs first", "No, every team"],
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
    options: ["نعم، أتريب لابز", "لا، كل الفرق"],
    prompt: "هل نجربها مع فريق أولاً؟",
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

const planSummary =
  "Let the Atrib Labs team request Eid leave in Banhaten.\nIncludes a manager approval step before payroll."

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

const commandCode = `<ApprovalCommand
  command="pnpm db:migrate && pnpm build"
  cwd="~/atrib-labs"
  onApprove={run}
  onReject={skip}
/>`

const planCode = `<ApprovalPlan
  autoApproveSeconds={30}
  onApprove={({ source }) => approve(source)}
  onDownload={download}
  onExpand={expand}
  onViewPlan={viewPlan}
  plan={plan}
  planSummary="Let the Atrib Labs team request Eid leave in Banhaten."
  planTitle="Eid leave requests"
/>`

const planStaticCode = `<ApprovalPlan plan={plan} planTitle="Eid leave requests" />`

const customCode = `import { ApprovalFrame } from "@/components/ui/approval-card"

<ApprovalFrame
  approveLabel="Apply"
  icon={<GitCompareIcon />}
  onApprove={apply}
  onSecondary={review}
  secondaryLabel="Review"
  title="Apply this change?"
  tone="warning"
>
  <p>3 files changed: 12 additions, 4 deletions.</p>
</ApprovalFrame>`

const rtlCode = `<div dir="rtl">
  <ApprovalQuestions
    approveLabel="متابعة"
    labels={{
      customAnswer: "شيء آخر…",
      customAnswerFor: (prompt) => \`إجابة مخصصة عن: \${prompt}\`,
      nextQuestion: "السؤال التالي",
      previousQuestion: "السؤال السابق",
      questionOf: (current, total) => \`السؤال \${current} من \${total}\`,
    }}
    questions={arabicQuestions}
    rejectLabel="تخطٍ"
    title="أسئلة"
  />
</div>`

function Reporting({
  children,
}: {
  children: (report: (message: string) => void) => React.ReactNode
}) {
  const [status, setStatus] = React.useState<string | null>(null)

  return (
    <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-[var(--bh-space-xl-12)]">
      {children(setStatus)}
      {status ? (
        <p
          aria-live="polite"
          className="m-0 text-[length:var(--bh-text-body-xs-regular-font-size)] leading-[var(--bh-text-body-xs-regular-line-height)] text-[var(--bh-content-subtle)]"
        >
          {status}
        </p>
      ) : null}
    </div>
  )
}

export function ApprovalCardPage() {
  return (
    <ComponentDocPage
      componentId="approval-card"
      title="Approval Card"
      description="Human-in-the-loop decision cards: ApprovalQuestions answers up to a few questions, ApprovalCommand approves a shell command, and ApprovalPlan green-lights a short plan with an optional auto-approve countdown."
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
        description:
          "Questions slide one at a time; picking an option advances after a short beat, the letter Kbd fills when selected, and Continue enables once every question has an answer.",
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

const alternatives: DocAlternative[] = [
  {
    id: "command",
    title: "Run a command",
    description:
      "ApprovalCommand shows the working directory and the command in the mono family on the subtle surface, with Run and Skip actions.",
    code: commandCode,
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
    id: "plan",
    title: "Approve a plan with countdown",
    description:
      "ApprovalPlan composes Task List parts into a well with a static header and a preview fold, and adds header actions when handlers are provided. autoApproveSeconds opts into a countdown that approves with a timeout source unless someone cancels it or picks an action first.",
    code: planCode,
    children: (
      <Reporting>
        {(report) => (
          <ApprovalPlan
            autoApproveSeconds={30}
            onApprove={({ source }) =>
              report(source === "timeout" ? "Plan auto-approved" : "Plan approved")
            }
            onDownload={() => report("Plan downloaded")}
            onExpand={() => report("Plan expanded")}
            onViewPlan={() => report("Plan opened")}
            plan={plan}
            planSummary={planSummary}
            planTitle="Eid leave requests"
          />
        )}
      </Reporting>
    ),
  },
  {
    id: "plan-static",
    title: "Plan without countdown",
    description:
      "Plans wait for an explicit decision by default; the actions row keeps its layout without the countdown.",
    code: planStaticCode,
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
    id: "custom",
    title: "A custom decision on ApprovalFrame",
    description:
      "The three cards compose ApprovalFrame. Compose it yourself for another kind of decision: pass an icon, a tone for its tile, the body, and the two actions.",
    code: customCode,
    children: (
      <Reporting>
        {(report) => (
          <ApprovalFrame
            approveLabel="Apply"
            icon={<GitCompareIcon />}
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
    id: "rtl",
    title: "RTL questions",
    description:
      "Arabic questions inherit direction; options, the step badge, and actions use logical alignment and every label is supplied through props.",
    code: rtlCode,
    children: (
      <div className="w-full" dir="rtl">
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
