import { Button } from "@/components/ui/button"
import { ContextWindow, type ContextWindowSegment } from "@/components/ui/context-window"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const segments: ContextWindowSegment[] = [
  { id: "system", label: "System and instructions", value: 6000, valueLabel: "6k" },
  { id: "tools", label: "Tools", value: 12000, valueLabel: "12k" },
  { id: "files", label: "Files", value: 18000, valueLabel: "18k" },
  { id: "messages", label: "Messages", value: 48000, valueLabel: "48k" },
]

const arabicSegments: ContextWindowSegment[] = [
  { id: "system", label: "النظام والتعليمات", value: 6000, valueLabel: "6k" },
  { id: "tools", label: "الأدوات", value: 12000, valueLabel: "12k" },
  { id: "files", label: "الملفات", value: 18000, valueLabel: "18k" },
  { id: "messages", label: "الرسائل", value: 48000, valueLabel: "48k" },
]

const segmentsSource = `const segments: ContextWindowSegment[] = [
  { id: "system", label: "System and instructions", value: 6000, valueLabel: "6k" },
  { id: "tools", label: "Tools", value: 12000, valueLabel: "12k" },
  { id: "files", label: "Files", value: 18000, valueLabel: "18k" },
  { id: "messages", label: "Messages", value: 48000, valueLabel: "48k" },
]`

const baseCode = `${segmentsSource}

<ContextWindow
  actions={
    <>
      <Button size="sm" variant="secondary">
        Compact now
      </Button>
      <Button size="sm" variant="ghost">
        New chat
      </Button>
    </>
  }
  note="Compacts on its own at 90%. Older turns become a short summary."
  segments={segments}
  summary="84k of 200k tokens used in this chat"
  total={200000}
  used={84000}
/>`

export function ContextWindowPage() {
  return (
    <ComponentDocPage
      componentId="context-window"
      title="Context Window"
      description="What fills a chat's context, when it compacts, and what to do about it."
      base={{
        children: (
          <ContextWindow
            actions={
              <>
                <Button size="sm" variant="secondary">
                  Compact now
                </Button>
                <Button size="sm" variant="ghost">
                  New chat
                </Button>
              </>
            }
            note="Compacts on its own at 90%. Older turns become a short summary."
            segments={segments}
            summary="84k of 200k tokens used in this chat"
            total={200000}
            used={84000}
          />
        ),
        code: baseCode,
      }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "single",
    title: "One fill",
    code: `<ContextWindow
  summary="84k of 200k tokens used in this chat"
  total={200000}
  used={84000}
/>`,
    children: (
      <ContextWindow
        summary="84k of 200k tokens used in this chat"
        total={200000}
        used={84000}
      />
    ),
  },
  {
    id: "tones",
    title: "Custom tones",
    code: `<ContextWindow
  segments={[
    { id: "cache", label: "Cached", tone: "green", value: 30000, valueLabel: "30k" },
    { id: "new", label: "New this turn", tone: "brand", value: 54000, valueLabel: "54k" },
  ]}
  summary="84k of 200k tokens used in this chat"
  total={200000}
  used={84000}
/>`,
    children: (
      <ContextWindow
        segments={[
          { id: "cache", label: "Cached", tone: "green", value: 30000, valueLabel: "30k" },
          { id: "new", label: "New this turn", tone: "brand", value: 54000, valueLabel: "54k" },
        ]}
        summary="84k of 200k tokens used in this chat"
        total={200000}
        used={84000}
      />
    ),
  },
  {
    id: "full",
    title: "Almost full",
    code: `<ContextWindow
  actions={<Button size="sm">Compact now</Button>}
  note="This chat is almost full. Older messages will be summarised soon."
  summary="192k of 200k tokens used in this chat"
  total={200000}
  used={192000}
/>`,
    children: (
      <ContextWindow
        actions={<Button size="sm">Compact now</Button>}
        note="This chat is almost full. Older messages will be summarised soon."
        summary="192k of 200k tokens used in this chat"
        total={200000}
        used={192000}
      />
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `const segments: ContextWindowSegment[] = [
  { id: "system", label: "النظام والتعليمات", value: 6000, valueLabel: "6k" },
  { id: "tools", label: "الأدوات", value: 12000, valueLabel: "12k" },
  { id: "files", label: "الملفات", value: 18000, valueLabel: "18k" },
  { id: "messages", label: "الرسائل", value: 48000, valueLabel: "48k" },
]

<div dir="rtl">
  <ContextWindow
    actions={
      <>
        <Button size="sm" variant="secondary">
          اضغط الآن
        </Button>
        <Button size="sm" variant="ghost">
          محادثة جديدة
        </Button>
      </>
    }
    labels={{ bar: (percent) => \`استُخدم \${percent}% من السياق\` }}
    note="يُضغط تلقائيًا عند 90%. تتحول الرسائل الأقدم إلى ملخص قصير."
    segments={segments}
    summary="استُخدم 84 ألفًا من 200 ألف رمز في هذه المحادثة"
    title="نافذة السياق"
    total={200000}
    used={84000}
  />
</div>`,
    children: (
      <div dir="rtl">
        <ContextWindow
          actions={
            <>
              <Button size="sm" variant="secondary">
                اضغط الآن
              </Button>
              <Button size="sm" variant="ghost">
                محادثة جديدة
              </Button>
            </>
          }
          labels={{ bar: (percent) => `استُخدم ${percent}% من السياق` }}
          note="يُضغط تلقائيًا عند 90%. تتحول الرسائل الأقدم إلى ملخص قصير."
          segments={arabicSegments}
          summary="استُخدم 84 ألفًا من 200 ألف رمز في هذه المحادثة"
          title="نافذة السياق"
          total={200000}
          used={84000}
        />
      </div>
    ),
  },
]
