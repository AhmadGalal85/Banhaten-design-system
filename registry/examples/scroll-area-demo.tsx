import { ScrollArea } from "@/components/ui/scroll-area"

// A month at Atrib Labs, newest first.
const activityItems = [
  "Menna approved your leave",
  "Malek booked the 8:10 train",
  "Zeina joined Atrib Labs",
  "October payroll processed",
  "Farida closed SUP-2186",
  "Salma shared a report",
  "Wesam won Moshtohor Farms",
  "Naguib booked the bus",
  "Laila posted 2027 holidays",
  "Seif deployed Nile Shipping",
  "Ahmed shared new designs",
  "Hall 4 booked for Sunday",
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
