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
    <ScrollArea className="h-[var(--bh-space-14xl-192)] w-[var(--bh-space-17xl-288)] rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]">
      <div className="grid gap-[var(--bh-space-xs-4)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-2xl-14)]">
        {activityItems.map((item) => (
          <div key={item} className="rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-neutral-subtle)] px-[var(--bh-space-md-8)] py-[calc(var(--bh-space-sm-6)_-_var(--bh-space-xxs-2)_/_2)] text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[calc(var(--bh-text-body-sm-medium-line-height)_+_var(--bh-space-xxs-2))]">
            {item}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
