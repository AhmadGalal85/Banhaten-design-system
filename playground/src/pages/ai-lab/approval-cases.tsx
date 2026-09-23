import * as React from "react"

import {
  ApprovalCommand,
  ApprovalPlan,
  ApprovalQuestions,
} from "@/components/ui/approval-card"
import { Button } from "@/components/ui/button"

import { Case, Log, useLog } from "./lab-kit"

const questions = [
  { id: "auth", options: ["Session cookies", "JWT bearer", "OAuth only"], prompt: "Which auth approach should we use?" },
  { id: "secrets", options: [".env.local", "Vault / secrets manager", "CI only"], prompt: "Where should secrets live?" },
  { id: "flag", options: ["Yes, gradual rollout", "No, full release"], prompt: "Ship behind a feature flag?" },
]

const plan = Array.from({ length: 6 }, (_, index) => ({
  id: `p${index + 1}`,
  title: `Plan step ${index + 1}`,
}))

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
        <div className="max-w-[420px]">
          <ApprovalQuestions
            key={run}
            onApprove={({ answers }) => log(`onApprove ${JSON.stringify(answers)}`)}
            onReject={() => log("onReject")}
            questions={questions}
          />
        </div>
        <div className="mt-4">
          <Button onClick={() => setRun((value) => value + 1)} size="sm" variant="soft">
            Reset
          </Button>
        </div>
        <Log entries={entries} />
      </Case>

      <Case id="approval-single" title="Single question">
        <div className="max-w-[420px]">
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
        <div className="max-w-[420px]">
          <ApprovalCommand
            command="pnpm db:migrate && pnpm build && pnpm test --filter=@acme/auth --reporter=verbose --coverage --maxWorkers=4"
            cwd="~/acme/apps/web"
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
        <div className="max-w-[420px]">
          <ApprovalPlan
            autoApproveSeconds={seconds}
            key={`${run}-${seconds}`}
            onApprove={({ source }) => log(`plan onApprove source=${source}`)}
            onDownload={() => log("onDownload")}
            onExpand={() => log("onExpand")}
            onViewPlan={() => log("plan onViewPlan")}
            plan={plan}
            planSummary={"Ship cookie-based sessions with middleware and tests.\nIncludes a safe rollout path."}
            planTitle="Session auth migration"
          />
        </div>
        <div className="mt-4 flex gap-2">
          <Button onClick={() => setSeconds(8)} size="sm" variant="soft">
            8s
          </Button>
          <Button onClick={() => setSeconds(3)} size="sm" variant="soft">
            3s
          </Button>
          <Button onClick={() => setSeconds(0)} size="sm" variant="soft">
            No countdown
          </Button>
        </div>
      </Case>

      <Case dir="rtl" id="approval-rtl" title="RTL questions">
        <div className="max-w-[420px]">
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
              { id: "auth", options: ["ملفات تعريف الارتباط", "رمز JWT"], prompt: "أي أسلوب مصادقة نستخدم؟" },
              { id: "flag", options: ["نعم", "لا"], prompt: "هل نطلق خلف علم ميزة؟" },
            ]}
            rejectLabel="تخطي"
            title="أسئلة"
          />
        </div>
      </Case>

      <Case dir="rtl" id="approval-plan-rtl" title="RTL plan">
        <div className="max-w-[420px]">
          <ApprovalPlan
            labels={{ less: "عرض أقل", more: (count) => `${count} أخرى`, todos: "المهام" }}
            plan={plan}
            planTitle="ترحيل مصادقة الجلسات"
          />
        </div>
      </Case>
    </>
  )
}
