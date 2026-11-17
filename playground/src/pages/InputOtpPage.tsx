import * as React from "react"

import { InputOTP } from "@/components/ui/input-otp"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import {
  inputOtpSizes,
  inputOtpStates,
  inputOtpVariants,
  type InputOtpDirection,
  type InputOtpState,
} from "./shared/specs"

// Rendered through the shared shell, which appends RegistryComponentDocs
// (installation, usage, composition, API reference, RTL, live variants).

function getInputOtpDemoProps(
  direction: InputOtpDirection,
  state: InputOtpState
): React.ComponentProps<typeof InputOTP> {
  const isRtl = direction === "rtl"
  const isFilled = state === "filled" || state === "disabled"

  return {
    defaultValue: isFilled ? "482159" : state === "error" ? "482" : undefined,
    dir: direction,
    errorMessage: isRtl ? "الرمز غير مكتمل." : "The code is incomplete.",
    label: isRtl ? "رمز التحقق" : "Verification code",
    message: isRtl
      ? "أدخل الرمز المرسل إلى هاتفك."
      : "Enter the code we texted to your phone.",
    state,
  }
}

const baseCode = `import { InputOTP } from "@/components/ui/input-otp"

export function InputOTPBase() {
  return (
    <InputOTP
      label="Verification code"
      message="Enter the code we texted to your phone."
      name="verification-code"
    />
  )
}`

const statesCode = `<div className="grid gap-5 sm:grid-cols-2">
  <InputOTP
    label="Verification code"
    message="Enter the code we texted to your phone."
    state="default"
  />
  <InputOTP
    defaultValue="482159"
    label="Verification code"
    message="Enter the code we texted to your phone."
    state="filled"
  />
  <InputOTP
    defaultValue="482"
    errorMessage="The code is incomplete."
    label="Verification code"
    state="error"
  />
  <InputOTP
    defaultValue="482159"
    label="Verification code"
    message="Enter the code we texted to your phone."
    state="disabled"
  />
</div>`

const stylesCode = `<div className="grid gap-5 xl:grid-cols-2">
  {inputOtpVariants.map((variant) => (
    <div key={variant.id} className="grid gap-4">
      {inputOtpSizes.map((size) => (
        <div key={size.id} className="grid gap-4 md:grid-cols-2">
          {inputOtpStates.map((state) => (
            <InputOTP
              key={state.id}
              defaultValue={
                state.id === "filled" || state.id === "disabled"
                  ? "482159"
                  : state.id === "error"
                    ? "482"
                    : undefined
              }
              errorMessage="The code is incomplete."
              label="Verification code"
              message="Enter the code we texted to your phone."
              size={size.id}
              state={state.id}
              variant={variant.id}
            />
          ))}
        </div>
      ))}
    </div>
  ))}
</div>`

const groupingCode = `<div className="grid gap-5">
  <InputOTP
    defaultValue="482159"
    groupSize={3}
    label="Verification code"
    length={6}
    message="Enter the code we texted to your phone."
    state="filled"
    variant="default"
  />
  <InputOTP
    defaultValue="4821"
    groupSize={2}
    label="Verification code"
    length={4}
    message="Enter the code we texted to your phone."
    size="sm"
    state="filled"
    variant="soft"
  />
  <InputOTP
    defaultValue="48215983"
    groupSize={4}
    label="Verification code"
    length={8}
    mask
    message="Enter the code we texted to your phone."
    state="filled"
  />
</div>`

const labelCode = `<div className="grid gap-5 sm:grid-cols-2">
  <InputOTP defaultValue="482159" isRequired label="Verification code" state="filled" />
  <InputOTP
    defaultValue="482159"
    isOptional
    label="Verification code"
    optionalText="(Optional)"
    state="filled"
  />
  <InputOTP
    aria-label="Verification code"
    defaultValue="482159"
    hasHelperText={false}
    hasLabel={false}
    state="filled"
  />
  <InputOTP
    label="Verification code"
    message="Enter the code we texted to your phone."
    placeholder="0"
  />
</div>`

const rtlCode = `<div dir="rtl" className="grid gap-5">
  <InputOTP
    defaultValue="482159"
    dir="rtl"
    groupSize={3}
    label="رمز التحقق"
    length={6}
    message="أدخل الرمز المرسل إلى هاتفك."
    state="filled"
    variant="default"
  />
  <InputOTP
    defaultValue="4821"
    dir="rtl"
    groupSize={2}
    label="رمز التحقق"
    length={4}
    message="أدخل الرمز المرسل إلى هاتفك."
    size="sm"
    state="filled"
    variant="soft"
  />
  <InputOTP
    defaultValue="48215983"
    dir="rtl"
    groupSize={4}
    label="رمز التحقق"
    length={8}
    mask
    message="أدخل الرمز المرسل إلى هاتفك."
    state="filled"
  />
  <InputOTP
    defaultValue="482"
    dir="rtl"
    errorMessage="الرمز غير مكتمل."
    label="رمز التحقق"
    state="error"
  />
</div>`

export function InputOtpPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="input-otp"
      title="Input OTP"
      description="One-time passcode input composed from the Banhaten Input surface: default and soft slots, lg and md sizes, filled, error and disabled states, grouping and masking, and bilingual RTL behavior."
      tokens={tokens}
      base={{
        children: (
          <InputOTP
            label="Verification code"
            message="Enter the code we texted to your phone."
            name="verification-code"
          />
        ),
        code: baseCode,
        description:
          "A six character code split into two groups of three, with a label and hint text. Every alternative below changes one axis of this component.",
      }}
      anatomy={{
        description:
          "Measured from one slot group, so the slot width, the slot gap, and the shared Input surface height are all read from the live component.",
        measureSelector: "[data-slot=input-otp-slot-group]",
        options: [
          {
            id: "size",
            label: "Size",
            values: inputOtpSizes.map((size) => ({
              id: size.id,
              label: size.id,
            })),
          },
          {
            id: "variant",
            label: "Variant",
            values: inputOtpVariants.map((variant) => ({
              id: variant.id,
              label: variant.label,
            })),
          },
          {
            id: "state",
            label: "State",
            values: inputOtpStates.map((state) => ({
              id: state.id,
              label: state.label,
            })),
          },
        ],
        render: (selection) => (
          <InputOTP
            defaultValue="482"
            groupSize={3}
            length={3}
            size={selection.size as "lg" | "md"}
            state={
              selection.state as "default" | "filled" | "error" | "disabled"
            }
            variant={selection.variant as "default" | "soft"}
          />
        ),
      }}
      alternatives={inputOtpAlternatives}
    />
  )
}

const inputOtpAlternatives: DocAlternative[] = [
  {
    id: "states",
    title: "States",
    description:
      "Default, filled, error, and disabled. Error swaps every slot ring to the danger alias and sets `aria-invalid` on each control.",
    code: statesCode,
    children: (
      <div className="grid w-full gap-5 sm:grid-cols-2">
        {inputOtpStates.map((state) => (
          <InputOTP
            {...getInputOtpDemoProps("ltr", state.id)}
            key={state.id}
          />
        ))}
      </div>
    ),
  },
  {
    id: "styles",
    title: "Styles and sizes",
    description:
      "Slots reuse the Input default and soft surfaces across both sizes and all four states, so an OTP field always matches the inputs around it.",
    code: stylesCode,
    children: (
      <div className="grid w-full gap-5 xl:grid-cols-2">
        {inputOtpVariants.map((variant) => (
          <div
            key={variant.id}
            className="grid min-w-0 gap-4 rounded-md border border-border bg-background p-4"
          >
            <p className="text-sm font-medium">{variant.label}</p>
            {inputOtpSizes.map((size) => (
              <div key={`${variant.id}-${size.id}`} className="grid gap-3">
                <p className="text-xs font-medium text-muted-foreground">
                  {size.label}
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  {inputOtpStates.map((state) => (
                    <InputOTP
                      {...getInputOtpDemoProps("ltr", state.id)}
                      key={`${variant.id}-${size.id}-${state.id}`}
                      size={size.id}
                      variant={variant.id}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "grouping",
    title: "Grouping and masking",
    description:
      "`length` and `groupSize` drive the separators: six characters in threes, a four character code in pairs, and a masked eight character backup code in fours.",
    code: groupingCode,
    children: (
      <div className="grid w-full gap-5">
        <InputOTP
          {...getInputOtpDemoProps("ltr", "filled")}
          groupSize={3}
          length={6}
          variant="default"
        />
        <InputOTP
          {...getInputOtpDemoProps("ltr", "filled")}
          defaultValue="4821"
          groupSize={2}
          length={4}
          size="sm"
          variant="soft"
        />
        <InputOTP
          {...getInputOtpDemoProps("ltr", "filled")}
          defaultValue="48215983"
          groupSize={4}
          length={8}
          mask
        />
      </div>
    ),
  },
  {
    id: "label-and-helper",
    title: "Label and helper",
    description:
      "Required marker, optional suffix, the group labelled only by `aria-label`, and a per-slot placeholder character.",
    code: labelCode,
    children: (
      <div className="grid w-full gap-5 sm:grid-cols-2">
        <InputOTP
          {...getInputOtpDemoProps("ltr", "filled")}
          isRequired
        />
        <InputOTP
          {...getInputOtpDemoProps("ltr", "filled")}
          isOptional
          optionalText="(Optional)"
        />
        <InputOTP
          {...getInputOtpDemoProps("ltr", "filled")}
          aria-label="Verification code"
          hasHelperText={false}
          hasLabel={false}
        />
        <InputOTP {...getInputOtpDemoProps("ltr", "default")} placeholder="0" />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic labels and helper text with the same groupings. Slot order, arrow-key navigation, and the separator all follow the resolved direction.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-5">
        <InputOTP
          {...getInputOtpDemoProps("rtl", "filled")}
          groupSize={3}
          length={6}
          variant="default"
        />
        <InputOTP
          {...getInputOtpDemoProps("rtl", "filled")}
          defaultValue="4821"
          groupSize={2}
          length={4}
          size="sm"
          variant="soft"
        />
        <InputOTP
          {...getInputOtpDemoProps("rtl", "filled")}
          defaultValue="48215983"
          groupSize={4}
          length={8}
          mask
        />
        <InputOTP {...getInputOtpDemoProps("rtl", "error")} />
      </div>
    ),
  },
]
