import { ContextMeter } from "@/components/ui/context-meter"

export function ContextMeterDemo() {
  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
      <ContextMeter value={42} />
      <ContextMeter value={72} />
      <ContextMeter value={96} />
      <ContextMeter showValue value={72} />
    </div>
  )
}
