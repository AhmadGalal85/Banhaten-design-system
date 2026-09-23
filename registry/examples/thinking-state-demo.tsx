import { ThinkingState } from "@/components/ui/thinking-state"

export function ThinkingStateDemo() {
  return (
    <div className="grid gap-[var(--bh-space-3xl-16)]">
      <ThinkingState />

      <div dir="rtl">
        <ThinkingState>جارٍ التفكير</ThinkingState>
      </div>
    </div>
  )
}
