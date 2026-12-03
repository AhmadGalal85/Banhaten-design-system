import * as React from "react"
import {
  FindInPage as FindInPageIcon,
  Language as LanguageIcon,
  Neurology as NeurologyIcon,
  Segment as SegmentIcon,
  SmartToy as SmartToyIcon,
  StarsTwo as StarsTwoIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"
import { ContextMeter } from "@/components/ui/context-meter"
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
    hint: "Smartest",
    icon: <StarsTwoIcon />,
    id: "reasoning-xl",
    meta: "200k context",
    name: "Reasoning XL",
  },
  {
    description: "Fast all-rounder with strong tool use.",
    hint: "Everyday",
    icon: <SmartToyIcon />,
    id: "general-pro",
    meta: "400k context",
    name: "General Pro",
  },
  {
    description: "Long-context model for large documents and codebases.",
    hint: "Long files",
    icon: <NeurologyIcon />,
    id: "long-context",
    meta: "1M context",
    name: "Long Context",
  },
]

const skills: AgentInputSkill[] = [
  { icon: <FindInPageIcon />, id: "deep-research", name: "Deep research" },
  { icon: <SegmentIcon />, id: "code-review", name: "Code review" },
  { icon: <LanguageIcon />, id: "web-search", name: "Search", pinned: true },
  { icon: <StarsTwoIcon />, id: "summarize", name: "Summarize" },
]

const arabicSkills: AgentInputSkill[] = [
  { icon: <FindInPageIcon />, id: "deep-research", name: "بحث معمّق" },
  { icon: <SegmentIcon />, id: "code-review", name: "مراجعة الكود" },
  { icon: <LanguageIcon />, id: "web-search", name: "بحث", pinned: true },
]

async function mockEnhance(_prompt: string, signal: AbortSignal) {
  await new Promise((resolve) => setTimeout(resolve, 2500))
  if (signal.aborted) throw new DOMException("Aborted", "AbortError")
  return "Write a friendly note for customers: the shop opens at 11 AM on Monday. Add an Arabic version too."
}

/* Source snippets shared by the example code strings. */

const modelsSource = `import {
  Neurology as NeurologyIcon,
  SmartToy as SmartToyIcon,
  StarsTwo as StarsTwoIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { AgentInput, type AgentInputModel } from "@/components/ui/agent-input"

const models: AgentInputModel[] = [
  {
    description: "Most capable for complex, multi-step reasoning.",
    hint: "Smartest",
    icon: <StarsTwoIcon />,
    id: "reasoning-xl",
    meta: "200k context",
    name: "Reasoning XL",
  },
  {
    description: "Fast all-rounder with strong tool use.",
    hint: "Everyday",
    icon: <SmartToyIcon />,
    id: "general-pro",
    meta: "400k context",
    name: "General Pro",
  },
  {
    description: "Long-context model for large documents and codebases.",
    hint: "Long files",
    icon: <NeurologyIcon />,
    id: "long-context",
    meta: "1M context",
    name: "Long Context",
  },
]`

const skillsSource = `import {
  FindInPage as FindInPageIcon,
  Language as LanguageIcon,
  Segment as SegmentIcon,
  StarsTwo as StarsTwoIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { AgentInput, type AgentInputSkill } from "@/components/ui/agent-input"

const skills: AgentInputSkill[] = [
  { icon: <FindInPageIcon />, id: "deep-research", name: "Deep research" },
  { icon: <SegmentIcon />, id: "code-review", name: "Code review" },
  { icon: <LanguageIcon />, id: "web-search", name: "Search", pinned: true },
  { icon: <StarsTwoIcon />, id: "summarize", name: "Summarize" },
]`

const enhanceSource = `async function mockEnhance(_prompt: string, signal: AbortSignal) {
  await new Promise((resolve) => setTimeout(resolve, 2500))
  if (signal.aborted) throw new DOMException("Aborted", "AbortError")
  return "Write a friendly note for customers: the shop opens at 11 AM on Monday. Add an Arabic version too."
}`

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
      toolbarEnd={<ContextMeter value={42} />}
    />
  )
}`

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function Sendable(props: React.ComponentProps<typeof AgentInput>) {
  const [sent, setSent] = React.useState<AgentInputPayload | null>(null)

  return (
    <div className="grid w-full max-w-[var(--bh-width-lg-512)] gap-[var(--bh-space-xl-12)]">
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

function ControlledValueExample() {
  const [draft, setDraft] = React.useState("Summarize this week's orders")

  return (
    <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-3">
      <AgentInput onValueChange={setDraft} value={draft} />
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => setDraft("")} size="sm" variant="soft">
          Clear
        </Button>
        <p className="text-sm text-[var(--bh-content-subtle)]">
          {draft.length} characters
        </p>
      </div>
    </div>
  )
}

function ControlledAttachmentsExample() {
  const [attachments, setAttachments] = React.useState<AgentInputAttachment[]>([
    { id: "brief", kind: "file", name: "opening-hours.pdf" },
    { id: "hero", kind: "image", name: "shop-front.png" },
  ])

  return (
    <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-3">
      <AgentInput
        attachments={attachments}
        onAttachmentsChange={setAttachments}
      />
      <p className="text-sm text-[var(--bh-content-subtle)]">
        {attachments.length} attached
      </p>
    </div>
  )
}

function UploadsExample() {
  const [attachments, setAttachments] = React.useState<AgentInputAttachment[]>([
    { id: "hero", kind: "image", name: "hero.png" },
    { id: "team", kind: "image", name: "team-photo.jpg", status: "uploading" },
    { id: "scan", kind: "file", name: "contract-scan.pdf", status: "failed" },
  ])

  return (
    <div className="w-full max-w-[var(--bh-width-lg-512)]">
      <AgentInput
        attachments={attachments}
        defaultValue="Here are the photos from Saturday and the signed contract."
        onAttachmentsChange={setAttachments}
      />
    </div>
  )
}

function StreamingExample() {
  const [streaming, setStreaming] = React.useState(true)

  return (
    <div className="grid w-full max-w-[var(--bh-width-lg-512)] gap-3">
      <AgentInput
        labels={{ placeholder: "Ask a follow-up while the agent replies" }}
        onStop={() => setStreaming(false)}
        streaming={streaming}
      />
      {streaming ? null : (
        <Button
          className="justify-self-start"
          onClick={() => setStreaming(true)}
          size="sm"
          variant="soft"
        >
          Stream again
        </Button>
      )}
    </div>
  )
}

function VoiceExample() {
  const [recording, setRecording] = React.useState(false)

  return (
    <div className="w-full max-w-[var(--bh-width-lg-512)]">
      <AgentInput
        voice={{
          elapsed: "0:12",
          onCancel: () => setRecording(false),
          onConfirm: () => setRecording(false),
          onStart: () => setRecording(true),
          recording,
          transcript: "Remind me to call Nour about the Friday booking and…",
        }}
      />
    </div>
  )
}

function NoticesExample() {
  const [askToNotify, setAskToNotify] = React.useState(true)
  const [modelNotice, setModelNotice] = React.useState(true)

  return (
    <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-3">
      <AgentInput
        notices={
          <>
            {askToNotify ? (
              <AgentInputNotice
                action={
                  <Button onClick={() => setAskToNotify(false)} size="sm">
                    Notify
                  </Button>
                }
                onDismiss={() => setAskToNotify(false)}
              >
                Get notified when your draft is ready.
              </AgentInputNotice>
            ) : null}
            {modelNotice ? (
              <AgentInputNotice
                action={
                  <AgentInputNoticeLink href="#agent-input">
                    Learn more
                  </AgentInputNoticeLink>
                }
                onDismiss={() => setModelNotice(false)}
                tone="subtle"
              >
                Reasoning XL is currently unavailable.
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
          size="sm"
          variant="soft"
        >
          Show notices again
        </Button>
      ) : null}
    </div>
  )
}

function NoticesRtlExample() {
  const [askToNotify, setAskToNotify] = React.useState(true)
  const [modelNotice, setModelNotice] = React.useState(true)

  return (
    <div dir="rtl" className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-3">
      <AgentInput
        labels={{ placeholder: "اسأل الوكيل الذكي" }}
        notices={
          <>
            {askToNotify ? (
              <AgentInputNotice
                action={
                  <Button onClick={() => setAskToNotify(false)} size="sm">
                    إشعاري
                  </Button>
                }
                dismissLabel="إغلاق"
                onDismiss={() => setAskToNotify(false)}
              >
                نبّهني عندما تجهز المسودة.
              </AgentInputNotice>
            ) : null}
            {modelNotice ? (
              <AgentInputNotice
                action={
                  <AgentInputNoticeLink href="#agent-input">
                    اعرف المزيد
                  </AgentInputNoticeLink>
                }
                dismissLabel="إغلاق"
                onDismiss={() => setModelNotice(false)}
                tone="subtle"
              >
                النموذج Reasoning XL غير متاح حاليًا.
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
          size="sm"
          variant="soft"
        >
          إظهار الإشعارات
        </Button>
      ) : null}
    </div>
  )
}

export function AgentInputPage() {
  return (
    <ComponentDocPage
      componentId="agent-input"
      title="Agent Input"
      description="The prompt field for talking to an AI agent, with skills, attachments and a send button."
      base={{
        children: (
          <Sendable
            models={models}
            onEnhance={mockEnhance}
            skills={skills}
            toolbarEnd={<ContextMeter value={42} />}
          />
        ),
        code: baseCode,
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
                selection.content === "empty" ? "" : "Draft a note for customers"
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

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const alternatives: DocAlternative[] = [
  {
    id: "minimal",
    title: "Minimal",
    code: `<div className="w-full max-w-[var(--bh-space-19xl-384)]">
  <AgentInput labels={{ placeholder: "Message" }} />
</div>`,
    children: (
      <div className="w-full max-w-[var(--bh-space-19xl-384)]">
        <AgentInput labels={{ placeholder: "Message" }} />
      </div>
    ),
  },
  {
    id: "toolbar",
    title: "Toolbar",
    code: `${modelsSource}

${skillsSource}

<div className="w-full max-w-[var(--bh-width-lg-512)]">
  <AgentInput
    defaultModel="general-pro"
    defaultSelectedSkills={["web-search"]}
    models={models}
    skills={skills}
    toolbarEnd={<ContextMeter showValue value={72} />}
  />
</div>`,
    children: (
      <div className="w-full max-w-[var(--bh-width-lg-512)]">
        <AgentInput
          defaultModel="general-pro"
          defaultSelectedSkills={["web-search"]}
          models={models}
          skills={skills}
          toolbarEnd={<ContextMeter showValue value={72} />}
        />
      </div>
    ),
  },
  {
    id: "uploads",
    title: "Uploading and failed",
    code: `const [attachments, setAttachments] = React.useState<AgentInputAttachment[]>([
  { id: "hero", kind: "image", name: "hero.png" },
  { id: "team", kind: "image", name: "team-photo.jpg", status: "uploading" },
  { id: "scan", kind: "file", name: "contract-scan.pdf", status: "failed" },
])

return (
  <div className="w-full max-w-[var(--bh-width-lg-512)]">
    <AgentInput
      attachments={attachments}
      defaultValue="Here are the photos from Saturday and the signed contract."
      onAttachmentsChange={setAttachments}
    />
  </div>
)`,
    children: <UploadsExample />,
  },
  {
    id: "streaming",
    title: "Streaming",
    code: `const [streaming, setStreaming] = React.useState(true)

return (
  <div className="grid w-full max-w-[var(--bh-width-lg-512)] gap-3">
    <AgentInput
      labels={{ placeholder: "Ask a follow-up while the agent replies" }}
      onStop={() => setStreaming(false)}
      streaming={streaming}
    />
    {streaming ? null : (
      <Button
        className="justify-self-start"
        onClick={() => setStreaming(true)}
        size="sm"
        variant="soft"
      >
        Stream again
      </Button>
    )}
  </div>
)`,
    children: <StreamingExample />,
  },
  {
    id: "voice",
    title: "Dictation",
    code: `const [recording, setRecording] = React.useState(false)

return (
  <div className="w-full max-w-[var(--bh-width-lg-512)]">
    <AgentInput
      voice={{
        elapsed: "0:12",
        onCancel: () => setRecording(false),
        onConfirm: () => setRecording(false),
        onStart: () => setRecording(true),
        recording,
        transcript: "Remind me to call Nour about the Friday booking and…",
      }}
    />
  </div>
)`,
    children: <VoiceExample />,
  },
  {
    id: "context-full",
    title: "Context full",
    code: `<div className="w-full max-w-[var(--bh-width-lg-512)]">
  <AgentInput
    defaultValue="And add the March numbers too."
    notices={
      <AgentInputNotice action={<Button size="sm">Compact now</Button>}>
        This chat is 96% full. Older messages will be summarised soon.
      </AgentInputNotice>
    }
    toolbarEnd={<ContextMeter value={96} />}
  />
</div>`,
    children: (
      <div className="w-full max-w-[var(--bh-width-lg-512)]">
        <AgentInput
          defaultValue="And add the March numbers too."
          notices={
            <AgentInputNotice action={<Button size="sm">Compact now</Button>}>
              This chat is 96% full. Older messages will be summarised soon.
            </AgentInputNotice>
          }
          toolbarEnd={<ContextMeter value={96} />}
        />
      </div>
    ),
  },
  {
    id: "models",
    title: "Models",
    code: `${modelsSource}

<div className="w-full max-w-[var(--bh-space-19xl-384)]">
  <AgentInput defaultModel="general-pro" models={models} />
</div>`,
    children: (
      <div className="w-full max-w-[var(--bh-space-19xl-384)]">
        <AgentInput defaultModel="general-pro" models={models} />
      </div>
    ),
  },
  {
    id: "skills",
    title: "Skills",
    code: `${skillsSource}

<div className="w-full max-w-[var(--bh-space-19xl-384)]">
  <AgentInput labels={{ placeholder: "Type / for skills" }} skills={skills} />
</div>`,
    children: (
      <div className="w-full max-w-[var(--bh-space-19xl-384)]">
        <AgentInput labels={{ placeholder: "Type / for skills" }} skills={skills} />
      </div>
    ),
  },
  {
    id: "selected-skills",
    title: "Preselected skills",
    code: `${skillsSource}

<div className="w-full max-w-[var(--bh-space-19xl-384)]">
  <AgentInput
    defaultSelectedSkills={["deep-research", "summarize"]}
    skills={skills}
  />
</div>`,
    children: (
      <div className="w-full max-w-[var(--bh-space-19xl-384)]">
        <AgentInput
          defaultSelectedSkills={["deep-research", "summarize"]}
          skills={skills}
        />
      </div>
    ),
  },
  {
    id: "enhance",
    title: "Enhance prompt",
    code: `${enhanceSource}

<div className="w-full max-w-[var(--bh-space-19xl-384)]">
  <AgentInput defaultValue="note for customers, shop opens late monday" onEnhance={mockEnhance} />
</div>`,
    children: (
      <div className="w-full max-w-[var(--bh-space-19xl-384)]">
        <AgentInput defaultValue="note for customers, shop opens late monday" onEnhance={mockEnhance} />
      </div>
    ),
  },
  {
    id: "enhance-ring",
    title: "Enhance ring",
    code: `${enhanceSource}

<div className="w-full max-w-[var(--bh-space-19xl-384)]">
  <AgentInput
    defaultValue="note for customers, shop opens late monday"
    enhanceRing
    onEnhance={mockEnhance}
  />
</div>`,
    children: (
      <div className="w-full max-w-[var(--bh-space-19xl-384)]">
        <AgentInput
          defaultValue="note for customers, shop opens late monday"
          enhanceRing
          onEnhance={mockEnhance}
        />
      </div>
    ),
  },
  {
    id: "controlled-value",
    title: "Controlled",
    code: `const [draft, setDraft] = React.useState("Summarize this week's orders")

return (
  <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-3">
    <AgentInput onValueChange={setDraft} value={draft} />
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={() => setDraft("")} size="sm" variant="soft">
        Clear
      </Button>
      <p className="text-sm text-[var(--bh-content-subtle)]">
        {draft.length} characters
      </p>
    </div>
  </div>
)`,
    children: <ControlledValueExample />,
  },
  {
    id: "controlled",
    title: "Controlled attachments",
    code: `const [attachments, setAttachments] = React.useState<AgentInputAttachment[]>([
  { id: "brief", kind: "file", name: "opening-hours.pdf" },
  { id: "hero", kind: "image", name: "shop-front.png" },
])

return (
  <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-3">
    <AgentInput
      attachments={attachments}
      onAttachmentsChange={setAttachments}
    />
    <p className="text-sm text-[var(--bh-content-subtle)]">
      {attachments.length} attached
    </p>
  </div>
)`,
    children: <ControlledAttachmentsExample />,
  },
  {
    id: "notices",
    title: "Notices",
    code: `const [askToNotify, setAskToNotify] = React.useState(true)
const [modelNotice, setModelNotice] = React.useState(true)

return (
  <div className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-3">
    <AgentInput
      notices={
        <>
          {askToNotify ? (
            <AgentInputNotice
              action={
                <Button onClick={() => setAskToNotify(false)} size="sm">
                  Notify
                </Button>
              }
              onDismiss={() => setAskToNotify(false)}
            >
              Get notified when your draft is ready.
            </AgentInputNotice>
          ) : null}
          {modelNotice ? (
            <AgentInputNotice
              action={
                <AgentInputNoticeLink href="#agent-input">
                  Learn more
                </AgentInputNoticeLink>
              }
              onDismiss={() => setModelNotice(false)}
              tone="subtle"
            >
              Reasoning XL is currently unavailable.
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
        size="sm"
        variant="soft"
      >
        Show notices again
      </Button>
    ) : null}
  </div>
)`,
    children: <NoticesExample />,
  },
  {
    id: "disabled",
    title: "Disabled",
    code: `${skillsSource}

<div className="w-full max-w-[var(--bh-space-19xl-384)]">
  <AgentInput
    defaultValue="Waiting for the previous run to finish…"
    disabled
    skills={skills}
  />
</div>`,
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
    title: "Right to left",
    code: `const arabicSkills: AgentInputSkill[] = [
  { icon: <FindInPageIcon />, id: "deep-research", name: "بحث معمّق" },
  { icon: <SegmentIcon />, id: "code-review", name: "مراجعة الكود" },
  { icon: <LanguageIcon />, id: "web-search", name: "بحث", pinned: true },
]

<div dir="rtl" className="w-full max-w-[var(--bh-space-19xl-384)]">
  <AgentInput
    labels={{
      addFiles: "إرفاق ملفات",
      addMenu: "إضافة صور أو ملفات",
      addPhotos: "إضافة صور",
      dropTitle: "أفلِت الملفات لإرفاقها",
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
      tools: "الأدوات",
    }}
    models={models}
    onEnhance={mockEnhance}
    skills={arabicSkills}
  />
</div>`,
    children: (
      <div dir="rtl" className="w-full max-w-[var(--bh-space-19xl-384)]">
        <AgentInput
          labels={{
            addFiles: "إرفاق ملفات",
            addMenu: "إضافة صور أو ملفات",
            addPhotos: "إضافة صور",
            dropTitle: "أفلِت الملفات لإرفاقها",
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
            tools: "الأدوات",
          }}
          models={models}
          onEnhance={mockEnhance}
          skills={arabicSkills}
        />
      </div>
    ),
  },
  {
    id: "notices-rtl",
    title: "Notices, right to left",
    code: `const [askToNotify, setAskToNotify] = React.useState(true)
const [modelNotice, setModelNotice] = React.useState(true)

return (
  <div dir="rtl" className="grid w-full max-w-[var(--bh-space-19xl-384)] gap-3">
    <AgentInput
      labels={{ placeholder: "اسأل الوكيل الذكي" }}
      notices={
        <>
          {askToNotify ? (
            <AgentInputNotice
              action={
                <Button onClick={() => setAskToNotify(false)} size="sm">
                  إشعاري
                </Button>
              }
              dismissLabel="إغلاق"
              onDismiss={() => setAskToNotify(false)}
            >
              نبّهني عندما تجهز المسودة.
            </AgentInputNotice>
          ) : null}
          {modelNotice ? (
            <AgentInputNotice
              action={
                <AgentInputNoticeLink href="#agent-input">
                  اعرف المزيد
                </AgentInputNoticeLink>
              }
              dismissLabel="إغلاق"
              onDismiss={() => setModelNotice(false)}
              tone="subtle"
            >
              النموذج Reasoning XL غير متاح حاليًا.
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
        size="sm"
        variant="soft"
      >
        إظهار الإشعارات
      </Button>
    ) : null}
  </div>
)`,
    children: <NoticesRtlExample />,
  },
]
