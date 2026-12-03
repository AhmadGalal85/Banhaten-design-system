import * as React from "react"
import {
  FindInPage as FindInPageIcon,
  Language as LanguageIcon,
  StarsTwo as StarsTwoIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import {
  AgentInput,
  AgentInputNotice,
  AgentInputNoticeLink,
  type AgentInputAttachment,
  type AgentInputPayload,
} from "@/components/ui/agent-input"
import { Button } from "@/components/ui/button"

import { Case, Log, useLog } from "./lab-kit"

const models = [
  { description: "Most capable for complex reasoning.", icon: <StarsTwoIcon />, id: "xl", meta: "200k", name: "Reasoning XL" },
  { description: "Fast all-rounder.", id: "pro", name: "General Pro" },
]

const skills = [
  { icon: <FindInPageIcon />, id: "deep-research", name: "Deep research" },
  { id: "code-review", name: "Code review" },
  { icon: <LanguageIcon />, id: "web-search", name: "Web search" },
]

// Picked attachments carry a File, which JSON.stringify would print as {}.
const stringify = (value: unknown) =>
  JSON.stringify(value, (_key, item: unknown) =>
    item instanceof File ? `File(${item.name}, ${item.size} B)` : item
  )

export function AgentInputCases() {
  const { entries, log } = useLog()
  const [enhanceMode, setEnhanceMode] = React.useState<"ok" | "fail" | "slow">("ok")
  const [controlled, setControlled] = React.useState("Delay notice draft")
  const [attachments, setAttachments] = React.useState<AgentInputAttachment[]>([
    { id: "a1", kind: "image", name: "platform-2.png" },
    { id: "a2", kind: "file", name: "timetable.pdf" },
  ])
  const [disabled, setDisabled] = React.useState(false)
  const [notices, setNotices] = React.useState({ model: true, notify: true })

  const enhance = async (prompt: string, signal: AbortSignal) => {
    log(`onEnhance(${JSON.stringify(prompt)}) mode=${enhanceMode}`)
    await new Promise((resolve) => setTimeout(resolve, enhanceMode === "slow" ? 6000 : 1200))
    if (signal.aborted) {
      log("enhance aborted")
      throw new DOMException("Aborted", "AbortError")
    }
    if (enhanceMode === "fail") {
      log("enhance failed")
      throw new Error("boom")
    }
    return `Enhanced: ${prompt}\n\nGoal, context, constraints, and output format are now explicit.`
  }

  const onSend = (payload: AgentInputPayload) => log(`onSend ${stringify(payload)}`)

  return (
    <>
      <Case
        id="agent-full"
        note="Judge the opt-in enhancing ring (enhanceRing), the frame easing between heights on enhance and revert, chips leaving, and the palette's placement."
        title="Full featured"
      >
        <div className="max-w-[520px]">
          <AgentInput
            disabled={disabled}
            enhanceRing
            models={models}
            onEnhance={enhance}
            onModelChange={(model) => log(`onModelChange ${model}`)}
            onSelectedSkillsChange={(next) => log(`onSelectedSkillsChange ${JSON.stringify(next)}`)}
            onSend={onSend}
            onValueChange={(value) => log(`onValueChange ${JSON.stringify(value)}`)}
            skills={skills}
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={() => setEnhanceMode("ok")} size="md" variant={enhanceMode === "ok" ? "default" : "soft"}>
            Enhance ok
          </Button>
          <Button onClick={() => setEnhanceMode("fail")} size="md" variant={enhanceMode === "fail" ? "default" : "soft"}>
            Enhance fails
          </Button>
          <Button onClick={() => setEnhanceMode("slow")} size="md" variant={enhanceMode === "slow" ? "default" : "soft"}>
            Enhance slow (6s)
          </Button>
          <Button onClick={() => setDisabled((value) => !value)} size="md" variant="soft">
            Disabled: {disabled ? "on" : "off"}
          </Button>
        </div>
        <Log entries={entries} />
      </Case>

      <Case
        id="agent-controlled"
        note="The page owns the value and the attachments; chips the page adds animate in like picked ones."
        title="Controlled value and attachments"
      >
        <div className="max-w-[520px]">
          <AgentInput
            attachments={attachments}
            onAttachmentsChange={(next) => {
              log(`onAttachmentsChange ${stringify(next)}`)
              setAttachments(next)
            }}
            onSend={onSend}
            onValueChange={setControlled}
            value={controlled}
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={() => setControlled("Replaced from outside")} size="md" variant="soft">
            Set value externally
          </Button>
          <Button
            onClick={() =>
              setAttachments((current) => [
                ...current,
                { id: `a${current.length + 1}`, kind: "file", name: `notice-${current.length + 1}.txt` },
              ])
            }
            size="md"
            variant="soft"
          >
            Add attachment externally
          </Button>
        </div>
      </Case>

      <Case
        id="agent-notices"
        note="Judge the tuck: each strip hides 12px under the next layer, the frame sits on top, and a strip slides up from under the frame as it mounts. Dismiss one, then the other; the tray disappears with the last."
        title="Notices"
      >
        <div className="max-w-[520px]">
          <AgentInput
            models={models}
            notices={
              <>
                {notices.notify ? (
                  <AgentInputNotice
                    action={
                      <Button onClick={() => log("notify clicked")} size="sm">
                        Notify
                      </Button>
                    }
                    onDismiss={() => {
                      log("dismiss notify")
                      setNotices((current) => ({ ...current, notify: false }))
                    }}
                  >
                    Get notified when the delay notice is ready.
                  </AgentInputNotice>
                ) : null}
                {notices.model ? (
                  <AgentInputNotice
                    action={<AgentInputNoticeLink href="#agent-notices">Learn more</AgentInputNoticeLink>}
                    onDismiss={() => {
                      log("dismiss model notice")
                      setNotices((current) => ({ ...current, model: false }))
                    }}
                    tone="subtle"
                  >
                    Reasoning XL is currently unavailable. Long messages wrap onto a second line without pushing the link or the dismiss button out.
                  </AgentInputNotice>
                ) : null}
              </>
            }
            onSend={onSend}
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={() => setNotices({ model: true, notify: true })} size="md" variant="soft">
            Reset notices
          </Button>
        </div>
      </Case>

      <Case id="agent-minimal" note="No models, skills, or enhance: just the field and send." title="Minimal">
        <div className="max-w-[520px]">
          <AgentInput onSend={onSend} />
        </div>
      </Case>

      <Case
        dir="rtl"
        id="agent-rtl"
        note="Chips, the add menu, and the palette open from the start edge; the send arrow keeps pointing up."
        title="RTL with Arabic labels"
      >
        <div className="max-w-[520px]">
          <AgentInput
            defaultValue="اكتب إشعار تأخر القطار"
            labels={{
              addFiles: "إرفاق ملفات",
              addMenu: "إضافة مرفق أو تغيير النموذج",
              addPhotos: "إضافة صور",
              enhance: "تحسين الطلب",
              enhancing: "جارٍ تحسين الطلب",
              model: "النموذج",
              noSkills: "لا توجد مهارات مطابقة",
              placeholder: "اسأل الوكيل",
              removeAttachment: (name) => `إزالة ${name}`,
              removeSkill: (name) => `إزالة ${name}`,
              revert: "تراجع",
              send: "إرسال",
              skills: "المهارات",
            }}
            models={models}
            onEnhance={enhance}
            onSend={onSend}
            skills={skills}
          />
        </div>
      </Case>
    </>
  )
}
