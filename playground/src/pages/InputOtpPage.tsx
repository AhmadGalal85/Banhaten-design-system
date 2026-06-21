import * as React from "react"

import { InputOTP } from "@/components/ui/input-otp"
import {
  ComponentPageHeader,
  SectionHeader,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import {
  inputOtpDirections,
  inputOtpSizes,
  inputOtpStates,
  inputOtpVariants,
  type InputOtpDirection,
  type InputOtpSize,
  type InputOtpState,
  type InputOtpVariant,
} from "./shared/specs"

function getInputOtpDemoProps(
  direction: InputOtpDirection,
  state: InputOtpState
): React.ComponentProps<typeof InputOTP> {
  const isRtl = direction === "rtl"
  const isFilled = state === "filled" || state === "disabled"

  return {
    defaultValue: isFilled ? "482159" : state === "error" ? "482" : undefined,
    dir: direction,
    errorMessage: isRtl
      ? "الرمز غير مكتمل."
      : "The code is incomplete.",
    label: isRtl
      ? "رمز التحقق"
      : "Verification code",
    message: isRtl
      ? "أدخل الرمز المرسل إليك."
      : "Enter the code from your authenticator.",
    state,
  }
}

export function InputOtpPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="input-otp" className="pb-8">
      <ComponentPageHeader
        title="Input OTP"
        description="One-time passcode input composed from the Banhaten Input surface, control typography, labels, helper text, state styling, tokenized gaps, and RTL behavior."
      />

      <RegistryComponentDocs componentId="input-otp" omitSections={["visualReference"]} />

      <section id="input-otp-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="States And Styles"
          description="OTP slots reuse Input default and soft surfaces across size, filled, error, and disabled states."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {inputOtpVariants.map((variant) => (
            <InputOtpVariantCard
              key={variant.id}
              direction={direction}
              variant={variant.id}
            />
          ))}
        </div>
      </section>

      <section id="input-otp-direction" className="border-b border-border py-8">
        <SectionHeader
          title="Direction And Grouping"
          description="LTR and RTL examples with three, two, and four character groupings."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {inputOtpDirections.map((item) => (
            <div key={item.id} className="rounded-md border border-border bg-card p-4">
              <h3 className="text-sm font-semibold">{item.label}</h3>
              <div className="mt-4 grid gap-4">
                <InputOTP
                  {...getInputOtpDemoProps(item.id, "filled")}
                  groupSize={3}
                  length={6}
                  variant="default"
                />
                <InputOTP
                  {...getInputOtpDemoProps(item.id, "filled")}
                  defaultValue="4821"
                  groupSize={2}
                  length={4}
                  size="md"
                  variant="soft"
                />
                <InputOTP
                  {...getInputOtpDemoProps(item.id, "filled")}
                  defaultValue="48215983"
                  groupSize={4}
                  length={8}
                  mask
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="input-otp-tokens" className="py-8">
        <SectionHeader
          title="Token Contract"
          description={`OTP uses ${Object.keys(tokens).filter((token) => token.includes("input-otp")).length} dedicated component aliases layered on the shared Input token set.`}
        />
      </section>
    </section>
  )
}

function InputOtpVariantCard({
  direction,
  variant,
}: {
  direction: Direction
  variant: InputOtpVariant
}) {
  const selectedDirection = direction === "rtl" ? "rtl" : "ltr"

  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">
        {inputOtpVariants.find((item) => item.id === variant)?.label}
      </h3>
      <div className="mt-4 grid gap-4">
        {inputOtpSizes.map((size) => (
          <InputOtpSizeGroup
            key={`${variant}-${size.id}`}
            direction={selectedDirection}
            size={size.id}
            variant={variant}
          />
        ))}
      </div>
    </div>
  )
}

function InputOtpSizeGroup({
  direction,
  size,
  variant,
}: {
  direction: InputOtpDirection
  size: InputOtpSize
  variant: InputOtpVariant
}) {
  return (
    <div className="grid gap-3">
      <p className="text-xs font-medium text-muted-foreground">
        {inputOtpSizes.find((item) => item.id === size)?.label}
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {inputOtpStates.map((state) => (
          <InputOTP
            {...getInputOtpDemoProps(direction, state.id)}
            key={`${variant}-${size}-${state.id}`}
            size={size}
            variant={variant}
          />
        ))}
      </div>
    </div>
  )
}
