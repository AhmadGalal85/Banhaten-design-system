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
  type AgentInputAttachment,
  type AgentInputModel,
  type AgentInputPayload,
  type AgentInputSkill,
} from "@/components/ui/agent-input"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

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

const arabicSkills: AgentInputSkill[] = [
  { icon: <FileSearchIcon />, id: "deep-research", name: "بحث معمّق" },
  { icon: <ListCollapseIcon />, id: "code-review", name: "مراجعة الكود" },
  { icon: <GlobeIcon />, id: "web-search", name: "بحث في الويب" },
]

const enhanced =
  "Write a short notice for riders at Banha station: the 8:10 express to Ramses is running 25 minutes late and now arrives at 9:20. Keep it friendly, add an Arabic version, and say where riders can follow live updates."

async function mockEnhance(_prompt: string, signal: AbortSignal) {
  await new Promise((resolve) => setTimeout(resolve, 2500))
  if (signal.aborted) throw new DOMException("Aborted", "AbortError")
  return enhanced
}

const baseCode = `import { AgentInput } from "@/components/ui/agent-input"

export function AgentInputBase() {
  return (
    <AgentInput
      models={models}
      onEnhance={enhancePrompt}
      onSend={({ text, attachments, skills, model }) =>
        submit({ files: attachments.map((attachment) => attachment.file), model, skills, text })
      }
      skills={skills}
    />
  )
}`

const minimalCode = `<AgentInput onSend={({ text }) => submit(text)} placeholder="Message" />`

const controlledCode = `const [attachments, setAttachments] = useState<AgentInputAttachment[]>([
  { id: "brief", kind: "file", name: "winter-timetable.pdf" },
  { id: "hero", kind: "image", name: "platform-2.png" },
])

<AgentInput
  attachments={attachments}
  defaultSelectedSkills={["deep-research"]}
  onAttachmentsChange={setAttachments}
  skills={skills}
/>`

const disabledCode = `<AgentInput defaultValue="Waiting for the previous run to finish…" disabled skills={skills} />`

const rtlCode = `<div dir="rtl">
  <AgentInput
    labels={{
      addFiles: "إرفاق ملفات",
      addMenu: "إضافة مرفق أو تغيير النموذج",
      addPhotos: "إضافة صور",
      enhance: "تحسين الطلب",
      enhancing: "جارٍ تحسين الطلب",
      model: "النموذج",
      noSkills: "لا توجد مهارات مطابقة",
      placeholder: "اسأل الوكيل الذكي",
      removeAttachment: (name) => \`إزالة \${name}\`,
      removeSkill: (name) => \`إزالة \${name}\`,
      revert: "تراجع",
      send: "إرسال",
      skills: "المهارات",
    }}
    models={models}
    onEnhance={enhancePrompt}
    skills={arabicSkills}
  />
</div>`

const noticesCode = `<AgentInput
  notices={
    <>
      {askToNotify && (
        <AgentInputNotice
          action={<Button onClick={requestNotifications} size="xs">Notify</Button>}
          onDismiss={() => setAskToNotify(false)}
        >
          Get notified when the delay notice is ready.
        </AgentInputNotice>
      )}
      {modelNotice && (
        <AgentInputNotice
          action={<AgentInputNoticeLink href="/models">Learn more</AgentInputNoticeLink>}
          onDismiss={() => setModelNotice(false)}
          tone="subtle"
        >
          Reasoning XL is currently unavailable.
        </AgentInputNotice>
      )}
    </>
  }
  models={models}
/>`

function WithNotices({ rtl = false }: { rtl?: boolean }) {
  const [askToNotify, setAskToNotify] = React.useState(true)
  const [modelNotice, setModelNotice] = React.useState(true)

  return (
    <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-[var(--bh-space-xl-12)]">
      <AgentInput
        labels={rtl ? { placeholder: "اسأل الوكيل الذكي" } : undefined}
        models={models}
        notices={
          <>
            {askToNotify ? (
              <AgentInputNotice
                action={
                  <Button onClick={() => setAskToNotify(false)} size="xs">
                    {rtl ? "إشعاري" : "Notify"}
                  </Button>
                }
                dismissLabel={rtl ? "إغلاق" : undefined}
                onDismiss={() => setAskToNotify(false)}
              >
                {rtl ? "نبّهني عندما يجهز إشعار التأخير." : "Get notified when the delay notice is ready."}
              </AgentInputNotice>
            ) : null}
            {modelNotice ? (
              <AgentInputNotice
                action={
                  <AgentInputNoticeLink href="#agent-input">
                    {rtl ? "اعرف المزيد" : "Learn more"}
                  </AgentInputNoticeLink>
                }
                dismissLabel={rtl ? "إغلاق" : undefined}
                onDismiss={() => setModelNotice(false)}
                tone="subtle"
              >
                {rtl ? "النموذج Reasoning XL غير متاح حاليًا." : "Reasoning XL is currently unavailable."}
              </AgentInputNotice>
            ) : null}
          </>
        }
      />
      {!askToNotify && !modelNotice ? (
        <Button
          className="justify-self-start"
          onClick={() => {
            setAskToNotify(true)
            setModelNotice(true)
          }}
          size="xs"
          variant="soft"
        >
          {rtl ? "إظهار الإشعارات" : "Show notices again"}
        </Button>
      ) : null}
    </div>
  )
}

function Sendable(props: React.ComponentProps<typeof AgentInput>) {
  const [sent, setSent] = React.useState<AgentInputPayload | null>(null)

  return (
    <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-[var(--bh-space-xl-12)]">
      <AgentInput onSend={setSent} {...props} />
      {sent ? (
        <p
          aria-live="polite"
          className="m-0 text-[length:var(--bh-text-body-xs-regular-font-size)] leading-[var(--bh-text-body-xs-regular-line-height)] text-[var(--bh-content-subtle)]"
        >
          {sent.model ? `Sent to ${sent.model}: ` : "Sent: "}
          {sent.text}
        </p>
      ) : null}
    </div>
  )
}

function ControlledAttachments() {
  const [attachments, setAttachments] = React.useState<AgentInputAttachment[]>([
    { id: "brief", kind: "file", name: "winter-timetable.pdf" },
    { id: "hero", kind: "image", name: "platform-2.png" },
  ])

  return (
    <Sendable
      attachments={attachments}
      defaultSelectedSkills={["deep-research"]}
      onAttachmentsChange={setAttachments}
      skills={skills}
    />
  )
}

export function AgentInputPage() {
  return (
    <ComponentDocPage
      componentId="agent-input"
      title="Agent Input"
      description="A composable AI prompt field: auto-growing editor, slash-command skill palette, skill and attachment chips, an add menu for files, skills, and models, prompt enhancement with an opt-in sweeping accent ring, and a send action."
      base={{
        children: (
          <Sendable models={models} onEnhance={mockEnhance} skills={skills} />
        ),
        code: baseCode,
        description:
          "Type to enable Enhance prompt and Send, press / to open the skill palette, and use the add button for photos, files, skills, and the model list. The frame, editor, chips, and menu all resolve through Banhaten primitives and tokens.",
      }}
      anatomy={{
        description:
          "The frame is measured with and without content so its padding, gap, and radius read directly against the space and radius scales.",
        measureSelector: '[data-slot="agent-input-frame"]',
        options: [
          {
            id: "content",
            label: "Content",
            values: [
              { id: "empty", label: "empty" },
              { id: "text", label: "text" },
              { id: "chips", label: "chips" },
            ],
          },
        ],
        render: (selection) => (
          <div className="w-full max-w-[var(--bh-space-18xl-320)]">
            <AgentInput
              defaultSelectedSkills={
                selection.content === "chips" ? ["code-review"] : []
              }
              defaultValue={
                selection.content === "empty" ? "" : "Draft the train delay notice"
              }
              skills={skills}
            />
          </div>
        ),
      }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "minimal",
    title: "Minimal composer",
    description:
      "Without models, skills, or an enhance handler the field reduces to the editor, the add button for attachments, and send.",
    code: minimalCode,
    children: <Sendable labels={{ placeholder: "Message" }} />,
  },
  {
    id: "controlled",
    title: "Controlled attachments and preselected skills",
    description:
      "Attachments can be owned by the caller, for example when uploads are already in flight, and skills can be preselected from a saved prompt.",
    code: controlledCode,
    children: <ControlledAttachments />,
  },
  {
    id: "notices",
    title: "Notices",
    description:
      "AgentInputNotice strips tuck under the frame's top edge: a muted prompt with a Notify button and a subtle status notice with a Learn more link. Each dismisses on its own; the frame overlaps the last one.",
    code: noticesCode,
    children: <WithNotices />,
  },
  {
    id: "notices-rtl",
    title: "Notices in RTL",
    description:
      "Notices mirror with the field: the message starts at the logical start and the action and dismiss button sit at the logical end.",
    code: `<div dir="rtl">
  <AgentInput notices={…} />
</div>`,
    children: (
      <div className="w-full max-w-[var(--bh-space-19xl-384)]" dir="rtl">
        <WithNotices rtl />
      </div>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    description:
      "While a run is in progress the editor and every action disable together; the text stays readable in the disabled content color.",
    code: disabledCode,
    children: (
      <div className="w-full max-w-[var(--bh-space-19xl-384)]">
        <AgentInput
          defaultValue="Waiting for the previous run to finish…"
          disabled
          skills={skills}
        />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL composer",
    description:
      "Arabic labels flow through the labels prop; the editor, chips, palette, and action row use logical spacing and the menu opens toward the logical start.",
    code: rtlCode,
    children: (
      <div className="w-full max-w-[var(--bh-space-19xl-384)]" dir="rtl">
        <Sendable
          labels={{
            addFiles: "إرفاق ملفات",
            addMenu: "إضافة مرفق أو تغيير النموذج",
            addPhotos: "إضافة صور",
            enhance: "تحسين الطلب",
            enhancing: "جارٍ تحسين الطلب",
            model: "النموذج",
            noSkills: "لا توجد مهارات مطابقة",
            placeholder: "اسأل الوكيل الذكي",
            removeAttachment: (name) => `إزالة ${name}`,
            removeSkill: (name) => `إزالة ${name}`,
            revert: "تراجع",
            send: "إرسال",
            skills: "المهارات",
          }}
          models={models}
          onEnhance={mockEnhance}
          skills={arabicSkills}
        />
      </div>
    ),
  },
]
