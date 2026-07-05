import { ScrollArea } from "@/components/ui/scroll-area"

export function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-48 w-72 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
      <div className="grid gap-2 p-4">
        {Array.from({ length: 12 }, (_, index) => (
          <div key={index} className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-3 py-2 text-sm">
            Activity item {index + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
