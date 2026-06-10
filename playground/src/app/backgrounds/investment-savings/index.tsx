import { Slider } from "@/components/ui/slider"
import {
  Badge,
  React,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type InvestmentSavingsCopy = {
  apy: string
  caption: string
  label: string
  rangeLabel: string
}

const ltrCopy: InvestmentSavingsCopy = {
  apy: "22.5% APY",
  caption: "Your would saved using our strategy",
  label: "Select investment amount",
  rangeLabel: "Investment amount",
}

const rtlCopy: InvestmentSavingsCopy = {
  apy: "22.5% عائد سنوي",
  caption: "ما ستوفره باستخدام استراتيجيتنا",
  label: "حدد مبلغ الاستثمار",
  rangeLabel: "مبلغ الاستثمار",
}

export function InvestmentSavingsBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const copy = rtl ? rtlCopy : ltrCopy
  const [investmentAmount, setInvestmentAmount] = React.useState(10000)
  const amountText = formatInvestmentCurrency(investmentAmount)
  const savingsText = formatInvestmentCurrency(
    Math.round(investmentAmount * 0.135)
  )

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
            color="neutral"
            size="lg"
          >
            {copy.apy}
          </Badge>
          <strong className="investment-savings-value" dir="ltr">
            {savingsText}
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
              color="neutral"
              size="lg"
            >
              <span dir="ltr">{amountText}</span>
            </Badge>
          </div>

          <InvestmentRange
            label={copy.rangeLabel}
            onValueChange={(nextValue) => {
              setInvestmentAmount(nextValue[0] ?? 10000)
            }}
            value={investmentAmount}
            valueText={amountText}
          />
        </section>
      </article>
    </div>
  )
}

function InvestmentRange({
  label,
  onValueChange,
  value,
  valueText,
}: {
  label: string
  onValueChange: (value: number[]) => void
  value: number
  valueText: string
}) {
  return (
    <Slider
      aria-label={label}
      ariaValueText={valueText}
      className="investment-range investment-gap"
      data-gap="component"
      data-gap-id="investment-amount-range"
      max={35000}
      min={1000}
      showTicks
      step={500}
      tickCount={8}
      tone="brand"
      value={[value]}
      onValueChange={onValueChange}
      variant="pill"
    />
  )
}

function formatInvestmentCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    currency: "USD",
    maximumFractionDigits: 0,
    style: "currency",
  }).format(value)
}
