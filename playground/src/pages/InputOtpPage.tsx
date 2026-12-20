import * as React from "react"

import { arabicInputOTPMessages, InputOTP } from "@/components/ui/input-otp"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import {
  inputOtpSizes,
  inputOtpStates,
  inputOtpVariants,
} from "./shared/specs"

// Rendered through the shared shell, which appends RegistryComponentDocs
// (installation, usage, composition, API reference, RTL, live variants).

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
      description="A row of boxes for typing a one-time code."
      tokens={tokens}
      base={{
        children: direction === "rtl" ? (
          <InputOTP
            dir="rtl"
            label="رمز التحقق"
            message="أدخل الرمز المرسل إلى هاتفك."
            messages={arabicInputOTPMessages}
            name="verification-code"
          />
        ) : (
          <InputOTP
            label="Verification code"
            message="Enter the code we texted to your phone."
            name="verification-code"
          />
        ),
        code: direction === "rtl"
          ? `import { arabicInputOTPMessages, InputOTP } from "@/components/ui/input-otp"

<InputOTP
  dir="rtl"
  label="رمز التحقق"
  message="أدخل الرمز المرسل إلى هاتفك."
  messages={arabicInputOTPMessages}
  name="verification-code"
/>`
          : baseCode,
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

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ControlledExample() {
  const [code, setCode] = React.useState("")

  return (
    <div className="grid gap-3">
      <InputOTP
        label="Verification code"
        message="Enter the code we texted to your phone."
        onValueChange={setCode}
        value={code}
      />
      <p className="text-sm text-[var(--bh-content-subtle)]">
        {code.length > 0 ? `You typed ${code}` : "Nothing typed yet"}
      </p>
    </div>
  )
}

function CompleteExample() {
  const [verified, setVerified] = React.useState<string | null>(null)

  return (
    <div className="grid gap-3">
      <InputOTP
        label="Verification code"
        message="We check the code as soon as it is complete."
        onComplete={setVerified}
        onValueChange={() => setVerified(null)}
      />
      {verified && (
        <p className="text-sm text-[var(--bh-content-subtle)]" role="status">
          Checking {verified}…
        </p>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const inputOtpAlternatives: DocAlternative[] = [
  {
    id: "sizes",
    title: "Sizes",
    code: `<div className="grid w-full gap-5">
  <InputOTP label="Small" size="sm" />
  <InputOTP label="Medium" size="md" />
  <InputOTP label="Large" size="lg" />
</div>`,
    children: (
      <div className="grid w-full gap-5">
        <InputOTP label="Small" size="sm" />
        <InputOTP label="Medium" size="md" />
        <InputOTP label="Large" size="lg" />
      </div>
    ),
  },
  {
    id: "styles",
    title: "Variants",
    code: `<div className="grid w-full gap-5">
  <InputOTP label="Default" variant="default" />
  <InputOTP label="Soft" variant="soft" />
</div>`,
    children: (
      <div className="grid w-full gap-5">
        <InputOTP label="Default" variant="default" />
        <InputOTP label="Soft" variant="soft" />
      </div>
    ),
  },
  {
    id: "states",
    title: "Filled",
    code: `<InputOTP
  defaultValue="482159"
  label="Verification code"
  message="Enter the code we texted to your phone."
  state="filled"
/>`,
    children: (
      <InputOTP
        defaultValue="482159"
        label="Verification code"
        message="Enter the code we texted to your phone."
        state="filled"
      />
    ),
  },
  {
    id: "invalid",
    title: "Invalid",
    code: `<InputOTP
  defaultValue="482"
  errorMessage="The code is incomplete."
  label="Verification code"
  state="error"
/>`,
    children: (
      <InputOTP
        defaultValue="482"
        errorMessage="The code is incomplete."
        label="Verification code"
        state="error"
      />
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: `<InputOTP
  defaultValue="482159"
  disabled
  label="Verification code"
  message="You can ask for a new code in 30 seconds."
/>`,
    children: (
      <InputOTP
        defaultValue="482159"
        disabled
        label="Verification code"
        message="You can ask for a new code in 30 seconds."
      />
    ),
  },
  {
    id: "read-only",
    title: "Read only",
    code: `<InputOTP
  defaultValue="7310"
  groupSize={4}
  label="Pickup code"
  length={4}
  message="Show this code at the counter."
  readOnly
  state="filled"
/>`,
    children: (
      <InputOTP
        defaultValue="7310"
        groupSize={4}
        label="Pickup code"
        length={4}
        message="Show this code at the counter."
        readOnly
        state="filled"
      />
    ),
  },
  {
    id: "length",
    title: "Length",
    code: `<InputOTP
  groupSize={4}
  label="Card PIN"
  length={4}
  message="The 4 digits on the back of your card."
/>`,
    children: (
      <InputOTP
        groupSize={4}
        label="Card PIN"
        length={4}
        message="The 4 digits on the back of your card."
      />
    ),
  },
  {
    id: "grouping",
    title: "Grouping",
    code: `<InputOTP
  groupSize={2}
  label="Verification code"
  length={6}
  message="Enter the code we texted to your phone."
/>`,
    children: (
      <InputOTP
        groupSize={2}
        label="Verification code"
        length={6}
        message="Enter the code we texted to your phone."
      />
    ),
  },
  {
    id: "masked",
    title: "Masked",
    code: `<InputOTP
  defaultValue="48215983"
  groupSize={4}
  label="Backup code"
  length={8}
  mask
  message="Use one of the codes you saved."
  state="filled"
/>`,
    children: (
      <InputOTP
        defaultValue="48215983"
        groupSize={4}
        label="Backup code"
        length={8}
        mask
        message="Use one of the codes you saved."
        state="filled"
      />
    ),
  },
  {
    id: "placeholder",
    title: "Placeholder",
    code: `<InputOTP
  label="Verification code"
  message="Enter the code we texted to your phone."
  placeholder="0"
/>`,
    children: (
      <InputOTP
        label="Verification code"
        message="Enter the code we texted to your phone."
        placeholder="0"
      />
    ),
  },
  {
    id: "label-and-helper",
    title: "Required",
    code: `<InputOTP
  isRequired
  label="Verification code"
  message="Enter the code we texted to your phone."
/>`,
    children: (
      <InputOTP
        isRequired
        label="Verification code"
        message="Enter the code we texted to your phone."
      />
    ),
  },
  {
    id: "optional",
    title: "Optional",
    code: `<InputOTP
  isOptional
  label="Referral code"
  message="Got one from a friend? Enter it here."
  optionalText="(Optional)"
/>`,
    children: (
      <InputOTP
        isOptional
        label="Referral code"
        message="Got one from a friend? Enter it here."
        optionalText="(Optional)"
      />
    ),
  },
  {
    id: "without-label",
    title: "Without a visible label",
    code: `<InputOTP
  aria-label="Verification code"
  hasHelperText={false}
  hasLabel={false}
/>`,
    children: (
      <InputOTP
        aria-label="Verification code"
        hasHelperText={false}
        hasLabel={false}
      />
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: `const [code, setCode] = React.useState("")

return (
  <div className="grid gap-3">
    <InputOTP
      label="Verification code"
      message="Enter the code we texted to your phone."
      onValueChange={setCode}
      value={code}
    />
    <p className="text-sm text-[var(--bh-content-subtle)]">
      {code.length > 0 ? \`You typed \${code}\` : "Nothing typed yet"}
    </p>
  </div>
)`,
    children: <ControlledExample />,
  },
  {
    id: "on-complete",
    title: "On complete",
    code: `const [verified, setVerified] = React.useState<string | null>(null)

return (
  <div className="grid gap-3">
    <InputOTP
      label="Verification code"
      message="We check the code as soon as it is complete."
      onComplete={setVerified}
      onValueChange={() => setVerified(null)}
    />
    {verified && (
      <p className="text-sm text-[var(--bh-content-subtle)]" role="status">
        Checking {verified}…
      </p>
    )}
  </div>
)`,
    children: <CompleteExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `import { arabicInputOTPMessages, InputOTP } from "@/components/ui/input-otp"

<div dir="rtl" lang="ar" className="grid w-full gap-5">
  <InputOTP
    defaultValue="٤٨٢١٥٩"
    dir="rtl"
    messages={arabicInputOTPMessages}
    label="رمز التحقق"
    message="أدخل الرمز المرسل إلى هاتفك."
    state="filled"
  />
  <InputOTP
    defaultValue="٤٨٢"
    dir="rtl"
    messages={arabicInputOTPMessages}
    errorMessage="الرمز غير مكتمل."
    label="رمز التحقق"
    state="error"
  />
</div>`,
    children: (
      <div dir="rtl" lang="ar" className="grid w-full gap-5">
        <InputOTP
          defaultValue="٤٨٢١٥٩"
          dir="rtl"
          messages={arabicInputOTPMessages}
          label="رمز التحقق"
          message="أدخل الرمز المرسل إلى هاتفك."
          state="filled"
        />
        <InputOTP
          defaultValue="٤٨٢"
          dir="rtl"
          messages={arabicInputOTPMessages}
          errorMessage="الرمز غير مكتمل."
          label="رمز التحقق"
          state="error"
        />
      </div>
    ),
  },
]
