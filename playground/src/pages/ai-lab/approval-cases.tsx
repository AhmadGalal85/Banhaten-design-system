import * as React from "react"

import {
  ApprovalCommand,
  ApprovalPlan,
  ApprovalQuestions,
} from "@/components/ui/approval-card"
import { Button } from "@/components/ui/button"

import { Case, Log, useLog } from "./lab-kit"

const questions = [
  { id: "auth", options: ["Their team lead", "Laila only", "Both of them"], prompt: "Who should approve leave requests?" },
  { id: "secrets", options: ["Right after approval", "Every Thursday at 5 PM", "At month end"], prompt: "When should payroll get the days?" },
  { id: "flag", options: ["Yes, start with Sales", "No, every team"], prompt: "Try it with one team first?" },
]

const plan = [
  "Add migration for leave requests",
  "Wire approval emails",
  "Update leave form and tests",
  "Sync leave days to payroll",
  "Polish the leave calendar",
  "Write notes for Laila",
].map((title, index) => ({ id: `p${index + 1}`, title }))

export function ApprovalCases() {
  const { entries, log } = useLog()
  const [run, setRun] = React.useState(0)
  const [seconds, setSeconds] = React.useState(8)

  return (
    <>
      <Case
        id="approval-questions"
        note="Judge the slide between questions, the step badge rolling, and the focus ring following the choice."
        title="Questions"
      >
        <div className="max-w-[var(--bh-width-sm-384)]">
          <ApprovalQuestions
            key={run}
            onApprove={({ answers }) => log(`onApprove ${JSON.stringify(answers)}`)}
            onReject={() => log("onReject")}
            questions={questions}
          />
        </div>
        <div className="mt-4">
          <Button onClick={() => setRun((value) => value + 1)} size="md" variant="soft">
            Reset
          </Button>
        </div>
        <Log entries={entries} />
      </Case>

      <Case id="approval-single" title="Single question">
        <div className="max-w-[var(--bh-width-sm-384)]">
          <ApprovalQuestions
            onApprove={({ answers }) => log(`single onApprove ${JSON.stringify(answers)}`)}
            questions={[questions[0]]}
          />
        </div>
      </Case>

      <Case
        id="approval-command"
        note="A long command scrolls inside its block instead of widening the card."
        title="Command with a long line"
      >
        <div className="max-w-[var(--bh-width-sm-384)]">
          <ApprovalCommand
            command="pnpm db:migrate && pnpm build && pnpm test --filter=@atrib/leave --reporter=verbose --coverage --maxWorkers=4"
            cwd="~/atrib-labs/apps/web"
            onApprove={() => log("command onApprove")}
            onReject={() => log("command onReject")}
          />
        </div>
      </Case>

      <Case
        id="approval-plan"
        note="The ring drains each second, hovering it reveals cancel, and the countdown fades out once it settles."
        title="Plan with countdown"
      >
        <div className="max-w-[var(--bh-width-sm-384)]">
          <ApprovalPlan
            autoApproveSeconds={seconds}
            key={`${run}-${seconds}`}
            onApprove={({ source }) => log(`plan onApprove source=${source}`)}
            onDownload={() => log("onDownload")}
            onExpand={() => log("onExpand")}
            onViewPlan={() => log("plan onViewPlan")}
            plan={plan}
            planSummary={"Let staff request Eid leave online.\nIncludes a manager approval step."}
            planTitle="Eid leave requests"
          />
        </div>
        <div className="mt-4 flex gap-2">
          <Button onClick={() => setSeconds(8)} size="md" variant="soft">
            8s
          </Button>
          <Button onClick={() => setSeconds(3)} size="md" variant="soft">
            3s
          </Button>
          <Button onClick={() => setSeconds(0)} size="md" variant="soft">
            No countdown
          </Button>
        </div>
      </Case>

      <Case dir="rtl" id="approval-rtl" title="RTL questions">
        <div className="max-w-[var(--bh-width-sm-384)]">
          <ApprovalQuestions
            approveLabel="متابعة"
            labels={{
              customAnswer: "شيء آخر…",
              customAnswerFor: (prompt) => `إجابة مخصصة لـ: ${prompt}`,
              nextQuestion: "السؤال التالي",
              previousQuestion: "السؤال السابق",
              questionOf: (current, total) => `السؤال ${current} من ${total}`,
            }}
            onApprove={({ answers }) => log(`rtl onApprove ${JSON.stringify(answers)}`)}
            questions={[
              { id: "auth", options: ["قائد فريق الموظف", "ليلى فقط"], prompt: "من يوافق على طلبات الإجازة؟" },
              { id: "flag", options: ["نعم", "لا"], prompt: "هل نجربها مع فريق أولاً؟" },
            ]}
            rejectLabel="تخطي"
            title="أسئلة"
          />
        </div>
      </Case>

      <Case dir="rtl" id="approval-plan-rtl" title="RTL plan">
        <div className="max-w-[var(--bh-width-sm-384)]">
          <ApprovalPlan
            labels={{ less: "عرض أقل", more: (count) => `${count} أخرى`, todos: "المهام" }}
            plan={plan}
            planTitle="طلبات إجازة العيد"
          />
        </div>
      </Case>
    </>
  )
}
