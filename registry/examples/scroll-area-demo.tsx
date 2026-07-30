import { ScrollArea } from "@/components/ui/scroll-area"

export function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-[var(--bh-space-14xl-192)] w-[var(--bh-space-17xl-288)] rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
      <div className="grid gap-[var(--bh-space-md-8)] p-[var(--bh-space-3xl-16)]">
        {Array.from({ length: 12 }, (_, index) => (
          <div key={index} className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-md-8)] text-sm">
            Activity item {index + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
