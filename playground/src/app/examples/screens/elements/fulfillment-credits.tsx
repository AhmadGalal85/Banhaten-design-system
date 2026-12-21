import { Button } from "@/components/ui/button"
import { Tag } from "@/components/ui/tag"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "The original fulfillment credits card: unclaimed credits for a client, a claim button and three dates underneath.",
  components: ["Tag", "Button"],
}

const dates = [
  { label: "START DATE", value: "12 Jan 2050" },
  { label: "Zone Restocking", value: "12 Jan 2050" },
  { label: "Order Dispatch", value: "12 Jan 2050" },
]

export function Screen() {
  return (
    <section
      aria-label="Unclaimed fulfillment credits"
      className={`${blockClass} flex w-full max-w-[623px] flex-col overflow-hidden rounded-[var(--bh-radius-3xl-16)] shadow-[var(--elevation-02)]`}
    >
      <div className="flex items-center bg-[var(--bh-bg-default)] @max-xl/block:flex-col @max-xl/block:items-stretch">
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-[var(--bh-space-xl-12)] self-stretch border-e border-[var(--bh-border-subtle)] p-[var(--bh-space-5xl-24)] @max-xl/block:border-e-0 @max-xl/block:p-4">
          <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">Unclaimed Fulfillment Credits</p>
          <div className="flex items-end gap-[var(--bh-space-3xl-16)] flex-wrap">
            <p className="m-0 bh-text-heading-2xl-medium [--bh-font-family:var(--bh-font-family-mono)] text-[var(--bh-content-default)]">
              2032.91
            </p>
            <Tag
              avatar={<img alt="" className="size-full object-cover" src={castPortrait("Ahmed Galal")} />}
              size="lg"
              type="avatar"
            >
              ACME
            </Tag>
          </div>
        </div>
        <div className="flex w-[248px] flex-col px-[var(--bh-space-5xl-24)] py-[var(--bh-space-4xl-20)] @max-xl/block:w-full @max-xl/block:px-4 @max-xl/block:pt-0">
          <Button className="w-full" size="lg">
            Claim Productivity Bonus
          </Button>
        </div>
      </div>
      <div className="flex items-center border-t border-[var(--bh-border-subtle)] bg-[var(--bh-bg-subtle)] px-[var(--bh-space-5xl-24)] py-[var(--bh-space-4xl-20)] gap-3 @max-sm/block:flex-col @max-sm/block:items-stretch @max-sm/block:p-4">
        {dates.map((date) => (
          <div key={date.label} className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xs-4)]">
            <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{date.label}</p>
            <p className="m-0 bh-text-body-md-semibold text-[var(--bh-content-subtle)]">{date.value}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
