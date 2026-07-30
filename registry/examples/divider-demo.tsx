import { Divider } from "@/components/ui/divider"

export function DividerDemo() {
  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <div className="grid gap-[var(--bh-space-3xl-16)]">
        <Divider />
        <Divider type="dotted" />
      </div>

      <div className="flex h-[var(--bh-space-15xl-224)] items-start gap-[var(--bh-space-5xl-24)]">
        <Divider direction="vertical" type="dotted" />
        <Divider direction="vertical" />
      </div>
    </div>
  )
}
