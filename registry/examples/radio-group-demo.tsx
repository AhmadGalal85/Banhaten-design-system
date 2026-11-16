import {
  RadioField,
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group"

export function RadioGroupDemo() {
  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <RadioGroup
        defaultValue="monthly"
        description="How often you pay for the youth center pitch."
        label="Football membership"
        name="billing-cadence"
      >
        <RadioGroupItem
          value="monthly"
          label="Monthly"
          description="Pay EGP 150 at the start of each month."
        />
        <RadioGroupItem
          value="quarterly"
          label="Quarterly"
          description="Pay EGP 400 for three months at once."
        />
        <RadioGroupItem
          disabled
          value="annual"
          label="Annual"
          description="Opens for sign-up again in January."
        />
      </RadioGroup>

      <RadioGroup
        defaultValue="card"
        label="Payment method"
        name="payment-method"
        orientation="horizontal"
      >
        <RadioGroupItem value="card" label="Card" />
        <RadioGroupItem value="bank" label="Bank transfer" />
        <RadioGroupItem value="wallet" label="Mobile wallet" />
      </RadioGroup>

      <div className="grid gap-[var(--bh-space-xl-12)]">
        <RadioField
          defaultChecked
          label="Use as default"
          name="default-method"
          value="default"
        />
        <RadioField
          controlPosition="end"
          description="Use the same account for refunds and future charges."
          label="Keep account on file"
          name="account-storage"
          value="stored"
        />
      </div>
    </div>
  )
}
