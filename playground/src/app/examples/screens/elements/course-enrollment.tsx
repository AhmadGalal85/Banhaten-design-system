import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckboxField } from "@/components/ui/checkbox"
import { Divider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "Enrolling in a course: the course and seats left, the fee breakdown with an early-bird discount, a promo code, the total and pay.",
  components: ["Badge", "Divider", "Input", "Button", "Checkbox"],
}

const cover = new URL("../../../../assets/images/art-27.jpg", import.meta.url).href

const fees = [
  { label: "Course fee", value: "EGP 2,400" },
  { label: "Workbook (printed)", value: "EGP 180" },
  { label: "Early-bird discount", value: "-EGP 300", discount: true },
]

export function Screen() {
  return (
    <section
      aria-label="Course enrollment"
      className={`${blockClass} flex w-full max-w-[448px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-02)]`}
    >
      <div className="flex items-center gap-[var(--bh-space-3xl-16)]">
        <img alt="" className="size-[72px] shrink-0 rounded-[var(--bh-radius-2xl-12)] object-cover" src={cover} />
        <div className="flex min-w-0 flex-1 flex-col items-start gap-[var(--bh-space-xs-4)]">
          <h2 className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]">UX writing basics</h2>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
            6 live sessions · starts Sat 6 Mar
          </p>
          <Badge badgeStyle="light" color="amber" size="sm">
            12 seats left
          </Badge>
        </div>
      </div>

      <Divider className="w-full" />

      <dl className="m-0 flex flex-col gap-[var(--bh-space-md-8)]">
        {fees.map((fee) => (
          <div key={fee.label} className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
            <dt className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{fee.label}</dt>
            <dd
              className={`m-0 bh-text-body-sm-medium ${
                fee.discount ? "text-[var(--bh-content-success-default)]" : "text-[var(--bh-content-default)]"
              }`}
            >
              {fee.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex items-end gap-[var(--bh-space-md-8)]">
        <div className="min-w-0 flex-1">
          <Input className="w-full" defaultValue="BANHA10" label="Promo code" size="md" />
        </div>
        <Button size="md" variant="secondary">
          Apply
        </Button>
      </div>

      <Divider className="w-full" />

      <div className="flex items-center justify-between">
        <p className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]">Total</p>
        <p className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]">EGP 2,280</p>
      </div>

      <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
        <Button className="w-full" size="xl">
          Enroll and pay
        </Button>
        <CheckboxField defaultChecked label="Send me a reminder the day before" />
      </div>

      <div className="flex items-center justify-center gap-[var(--bh-space-xs-4)]">
        <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Need an invoice?</span>
        <Button inline size="default" variant="link">
          Request one
        </Button>
      </div>
    </section>
  )
}
