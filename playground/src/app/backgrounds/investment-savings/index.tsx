import {
  Badge,
  React,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type InvestmentSavingsCopy = {
  amount: string
  apy: string
  caption: string
  label: string
  rangeLabel: string
  value: string
}

const ltrCopy: InvestmentSavingsCopy = {
  amount: "$10,000",
  apy: "22.5% APY",
  caption: "Your would saved using our strategy",
  label: "Select investment amount",
  rangeLabel: "Investment amount",
  value: "$1,350",
}

const rtlCopy: InvestmentSavingsCopy = {
  amount: "$10,000",
  apy: "22.5% عائد سنوي",
  caption: "ما ستوفره باستخدام استراتيجيتنا",
  label: "حدد مبلغ الاستثمار",
  rangeLabel: "مبلغ الاستثمار",
  value: "$1,350",
}

export function InvestmentSavingsBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const copy = rtl ? rtlCopy : ltrCopy

  return (
    <div
      aria-label={
        rtl
          ? "خلفية حاسبة توفير الاستثمار"
          : "Investment Savings Background"
      }
      className="investment-canvas"
      data-rtl={rtl ? "true" : "false"}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <article
        className="investment-card investment-gap"
        data-gap="layout/composition pattern"
        data-gap-id="investment-calculator-card"
      >
        <section className="investment-summary">
          <Badge
            badgeStyle="solid"
            className="investment-apy-badge"
            color="green"
            size="lg"
          >
            {copy.apy}
          </Badge>
          <strong className="investment-savings-value" dir="ltr">
            {copy.value}
          </strong>
          <p>{copy.caption}</p>
        </section>

        <span className="investment-card__separator" aria-hidden="true" />

        <section className="investment-control">
          <div className="investment-control__header">
            <h3>{copy.label}</h3>
            <Badge
              badgeStyle="light"
              className="investment-amount-pill"
              color="green"
              size="lg"
            >
              <span dir="ltr">{copy.amount}</span>
            </Badge>
          </div>

          <InvestmentRange
            label={copy.rangeLabel}
            rtl={rtl}
            valueText={copy.amount}
          />
        </section>
      </article>
    </div>
  )
}

function InvestmentRange({
  label,
  rtl,
  valueText,
}: {
  label: string
  rtl: boolean
  valueText: string
}) {
  return (
    <div
      aria-label={label}
      aria-valuemax={25000}
      aria-valuemin={1000}
      aria-valuenow={10000}
      aria-valuetext={valueText}
      className={cn(
        "investment-range investment-gap",
        rtl && "investment-range--rtl"
      )}
      data-gap="component"
      data-gap-id="investment-amount-range"
      role="slider"
      tabIndex={0}
    >
      <span className="investment-range__handle" aria-hidden="true">
        <span />
      </span>
      <span className="investment-range__dots" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, index) => (
          <i key={index} />
        ))}
      </span>
    </div>
  )
}
