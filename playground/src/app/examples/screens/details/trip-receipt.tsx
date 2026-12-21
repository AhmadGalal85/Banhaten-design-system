import { Badge } from "@/components/ui/badge"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "An onboarding slide that shows a stacked trip receipt (train, taxi and points) with a short pitch and slide dots.",
  components: ["Badge"],
}

type BadgeColor = "sky" | "purple" | "amber" | "green"

const lines: { title: string; tags: [string, BadgeColor][]; amount: string; credit?: boolean }[] = [
  { title: "Train ticket", tags: [["Cairo → Banha", "sky"], ["First class", "purple"]], amount: "EGP 120" },
  { title: "Taxi to the station", tags: [["Cairo → Banha", "sky"], ["18 min", "amber"]], amount: "EGP 95" },
  { title: "Points used", tags: [["Cairo → Banha", "sky"], ["250 points", "green"]], amount: "-EGP 25", credit: true },
]

const sheet = "rounded-[var(--bh-radius-4xl-20)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]"

export function Screen() {
  return (
    <div className={`${blockClass} flex min-h-full flex-1 items-center justify-center bg-[var(--bh-bg-subtle)] px-4 py-8`}>
      <div className="flex w-[540px] flex-col items-center gap-[var(--bh-space-9xl-64)] max-w-full @max-xl/block:gap-8">
        <div className="relative pt-[45px] w-full">
          <div aria-hidden="true" className={`${sheet} absolute left-1/2 top-0 h-[120px] w-[78%] -translate-x-1/2`} />
          <div aria-hidden="true" className={`${sheet} absolute left-1/2 top-[22px] h-[120px] w-[91%] -translate-x-1/2`} />
          <article
            aria-label="Trip receipt"
            className={`${sheet} relative @max-lg/block:p-4 flex flex-col p-[var(--bh-space-6xl-32)] shadow-[var(--elevation-03)]`}
          >
            <header className="flex flex-col gap-[var(--bh-space-xs-4)] pb-[var(--bh-space-4xl-20)]">
              <h1 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Trip receipt</h1>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="bh-text-body-md-medium text-[var(--bh-content-link)]">TRP-2027-0306-BNH</span>
                <span className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">March 6, 2027</span>
              </div>
            </header>

            <ul className="m-0 flex list-none flex-col p-0 pb-[var(--bh-space-6xl-32)]">
              {lines.map((line) => (
                <li
                  key={line.title}
                  className="flex items-center justify-between border-b border-[var(--bh-border-default)] pb-[var(--bh-space-4xl-20)] pt-[var(--bh-space-3xl-16)] last:border-b-0 gap-3"
                >
                  <div className="flex flex-col gap-[var(--bh-space-md-8)]">
                    <span className="bh-text-body-md-regular text-[var(--bh-content-default)]">{line.title}</span>
                    <span className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
                      {line.tags.map(([label, color]) => (
                        <Badge key={label} badgeStyle="light" color={color} size="lg">
                          {label}
                        </Badge>
                      ))}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 bh-text-body-md-medium ${
                      line.credit ? "text-[var(--bh-content-success-default)]" : "text-[var(--bh-content-default)]"
                    }`}
                  >
                    {line.amount}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between">
              <span className="bh-text-body-lg-regular text-[var(--bh-content-default)]">Total</span>
              <span className="bh-text-body-xl-semibold text-[var(--bh-content-default)]">EGP 190</span>
            </div>
          </article>
        </div>

        <div className="flex w-[501px] flex-col items-center gap-[var(--bh-space-8xl-48)] max-w-full">
          <div className="flex flex-col gap-[var(--bh-space-3xl-16)] text-center">
            <h2 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Every trip on one receipt</h2>
            <p className="m-0 bh-text-body-lg-regular text-[var(--bh-content-subtle)]">
              Train, taxi and snacks on one page, ready for your expense report. Download it as a PDF or forward it to
              your manager in one tap.
            </p>
          </div>
          {/* Figma draws the slide dots as plain frames; there is no library page-indicator part. */}
          <div aria-label="Slide 1 of 3" className="flex items-center gap-[var(--bh-space-md-8)]" role="img">
            <span className="h-[6px] w-[var(--bh-space-6xl-32)] rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-brand-default)]" />
            <span className="h-[6px] w-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-neutral-soft)]" />
            <span className="h-[6px] w-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-neutral-soft)]" />
          </div>
        </div>
      </div>
    </div>
  )
}
