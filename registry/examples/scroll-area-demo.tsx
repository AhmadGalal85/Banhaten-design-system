import { ScrollArea } from "@/components/ui/scroll-area"

// A month of team updates, newest first.
const activityItems = [
  "Menna approved your leave",
  "Your train ticket is booked",
  "A new teammate joined",
  "October payroll processed",
  "Support ticket closed",
  "Monthly report shared",
  "New client signed",
  "Invoice paid",
  "2027 holidays posted",
  "App update released",
  "Malek shared new designs",
  "Room 4 booked for Sunday",
]

export function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-[var(--bh-space-14xl-192)] w-[var(--bh-space-17xl-288)] rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
      <div className="grid gap-[var(--bh-space-md-8)] p-[var(--bh-space-3xl-16)]">
        {activityItems.map((item) => (
          <div key={item} className="rounded-lg bg-[var(--bh-bg-neutral-subtle)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-md-8)] text-sm">
            {item}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
