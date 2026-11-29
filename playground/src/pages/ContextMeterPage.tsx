import { Button } from "@/components/ui/button"
import { ContextMeter } from "@/components/ui/context-meter"
import { ContextWindow } from "@/components/ui/context-window"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const baseCode = `<div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
  <ContextMeter value={42} />
  <ContextMeter value={72} />
  <ContextMeter value={96} />
</div>`

export function ContextMeterPage() {
  return (
    <ComponentDocPage
      componentId="context-meter"
      title="Context Meter"
      description="A small ring that shows how full the chat context is."
      base={{
        children: (
          <div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
            <ContextMeter value={42} />
            <ContextMeter value={72} />
            <ContextMeter value={96} />
          </div>
        ),
        code: baseCode,
      }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "value",
    title: "With a percentage",
    code: `<div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
  <ContextMeter showValue value={42} />
  <ContextMeter showValue value={72} />
  <ContextMeter showValue value={96} />
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
        <ContextMeter showValue value={42} />
        <ContextMeter showValue value={72} />
        <ContextMeter showValue value={96} />
      </div>
    ),
  },
  {
    id: "tooltip",
    title: "Tooltip",
    code: `<div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
  {/* Hover or focus: "42% of context used" */}
  <ContextMeter value={42} />
  <ContextMeter tooltip="84k of 200k tokens used" value={42} />
  <ContextMeter tooltip={false} value={42} />
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
        <ContextMeter value={42} />
        <ContextMeter tooltip="84k of 200k tokens used" value={42} />
        <ContextMeter tooltip={false} value={42} />
      </div>
    ),
  },
  {
    id: "popover",
    title: "Opening a Context Window",
    code: `<Popover>
  <PopoverTrigger asChild>
    <ContextMeter showValue value={42} />
  </PopoverTrigger>
  <PopoverContent align="start" size="auto">
    <ContextWindow
      actions={
        <Button size="sm" variant="secondary">
          Compact now
        </Button>
      }
      note="Compacts on its own at 90%."
      summary="84k of 200k tokens used in this chat"
      surface="plain"
      total={200000}
      used={84000}
    />
  </PopoverContent>
</Popover>`,
    children: (
      <Popover>
        <PopoverTrigger asChild>
          <ContextMeter showValue value={42} />
        </PopoverTrigger>
        <PopoverContent align="start" size="auto">
          <ContextWindow
            actions={
              <Button size="sm" variant="secondary">
                Compact now
              </Button>
            }
            note="Compacts on its own at 90%."
            summary="84k of 200k tokens used in this chat"
            surface="plain"
            total={200000}
            used={84000}
          />
        </PopoverContent>
      </Popover>
    ),
  },
  {
    id: "thresholds",
    title: "Custom thresholds",
    code: `<div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
  <ContextMeter dangerAt={80} showValue value={55} warningAt={50} />
  <ContextMeter dangerAt={80} showValue value={85} warningAt={50} />
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
        <ContextMeter dangerAt={80} showValue value={55} warningAt={50} />
        <ContextMeter dangerAt={80} showValue value={85} warningAt={50} />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
  <ContextMeter label={(percent) => \`استُخدم \${percent}% من السياق\`} showValue value={42} />
  <ContextMeter label={(percent) => \`استُخدم \${percent}% من السياق\`} showValue value={96} />
</div>`,
    children: (
      <div dir="rtl" className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
        <ContextMeter label={(percent) => `استُخدم ${percent}% من السياق`} showValue value={42} />
        <ContextMeter label={(percent) => `استُخدم ${percent}% من السياق`} showValue value={96} />
      </div>
    ),
  },
]
