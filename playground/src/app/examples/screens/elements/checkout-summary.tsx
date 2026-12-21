import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { blockClass } from "../../shared/block"

// Exported from the Figma frame ("Airpods pro" image fill).
const earbudsImage = new URL("../../assets/earbuds.png", import.meta.url).href

export const meta = {
  summary:
    "The original checkout summary: one product with shipping and protection, subtotal and fees, the total and the purchase button.",
  components: ["Divider", "Button", "Link button"],
}

const product = [
  { label: "Shipping", value: "Free" },
  { label: "Theft and Damage Protection", value: "$29.99" },
]

const summary = [
  { label: "Subtotal", value: "$279.98" },
  { label: "Service Fees", value: "$5.00" },
]

export function Screen() {
  return (
    <section
      aria-label="Checkout summary"
      className={`${blockClass} flex w-full max-w-[489px] flex-col gap-[var(--bh-space-4xl-20)] overflow-hidden rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-default)] p-[clamp(16px,6%,32px)] shadow-[var(--elevation-05)]`}
    >
      <div className="flex gap-[var(--bh-space-3xl-16)] @max-sm/block:flex-col">
        <img
          alt=""
          className="size-[91px] shrink-0 overflow-hidden rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-subtle)] object-cover @max-sm/block:size-16"
          src={earbudsImage}
        />
        <dl className="m-0 flex min-w-0 flex-1 flex-col gap-[var(--bh-space-md-8)]">
          <div className="flex items-center justify-between gap-[var(--bh-space-lg-10)]">
            <dt className="bh-text-body-md-medium text-[var(--bh-content-default)]">AirPods Pro (2021) - Silver</dt>
            <dd className="m-0 bh-text-body-md-medium text-[var(--bh-content-default)]">$249.99</dd>
          </div>
          {product.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-[var(--bh-space-lg-10)]">
              <dt className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">{row.label}</dt>
              <dd className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Divider className="w-full" />

      <dl className="m-0 flex flex-col gap-[var(--bh-space-lg-10)]">
        {summary.map((row) => (
          <div key={row.label} className="flex items-center justify-between">
            <dt className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">{row.label}</dt>
            <dd className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">{row.value}</dd>
          </div>
        ))}
      </dl>

      <Divider className="w-full" />

      <div className="flex items-center justify-between">
        <p className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]">Total</p>
        <p className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]">$284.98</p>
      </div>

      <Button className="w-full" size="xl">
        Complete Purchase
      </Button>

      <p className="m-0 text-center bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">
        By placing an order, you accept our{" "}
        <Button asChild inline size="xs" underline variant="link">
          <a href="#terms" onClick={(event) => event.preventDefault()}>Terms and Conditions</a>
        </Button>
      </p>
    </section>
  )
}
