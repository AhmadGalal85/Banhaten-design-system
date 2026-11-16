import { ShimmerText } from "@/components/ui/shimmer-text"

export function ShimmerTextDemo() {
  return (
    <div className="grid gap-[var(--bh-space-3xl-16)] text-[length:var(--bh-text-body-sm-regular-font-size)] leading-[var(--bh-text-body-sm-regular-line-height)] text-[var(--bh-content-default)]">
      <p className="m-0">
        Searching the workspace for{" "}
        <ShimmerText tone="default">nile-shipping-oct.pdf</ShimmerText>
      </p>

      <p className="m-0">
        <ShimmerText>Reading 12 invoices</ShimmerText>
      </p>

      <p className="m-0" dir="rtl">
        جارٍ البحث في <ShimmerText tone="default">nile-shipping-oct.pdf</ShimmerText>
      </p>
    </div>
  )
}
