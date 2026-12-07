import { Sparkline } from "@/components/ui/sparkline"

export function SparklineDemo() {
  return (
    <div className="flex items-center gap-[var(--bh-space-md-8)] text-sm text-[var(--bh-content-default)]">
      <span className="font-medium tabular-nums">1,284</span>
      <Sparkline color="success" data={[12, 18, 15, 22, 19, 27, 31, 29, 36]} label="Mentions this week, rising" />
    </div>
  )
}
