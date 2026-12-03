import * as React from "react"
import {
  Check as CheckIcon,
  Mobile as MobileIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { InputOTP } from "@/components/ui/input-otp"

import type { DemoDirection } from "../types"

const copy = {
  ltr: {
    codeLabel: "Verification code",
    codeHelp: "The code expires in 10 minutes.",
    explanation: "We sent a 6 digit code by SMS to",
    phone: "+20 10 1234 5678",
    resend: "Resend code",
    resendIn: "You can request a new code in 00:42",
    title: "Verify your phone",
    verified: "Phone verified",
    verify: "Verify",
  },
  rtl: {
    codeLabel: "رمز التحقق",
    codeHelp: "تنتهي صلاحية الرمز خلال 10 دقائق.",
    explanation: "أرسلنا رمزاً من 6 أرقام عبر رسالة نصية إلى",
    phone: "+20 10 1234 5678",
    resend: "إعادة إرسال الرمز",
    resendIn: "يمكنك طلب رمز جديد خلال 00:42",
    title: "تحقق من هاتفك",
    verified: "تم التحقق من الهاتف",
    verify: "تحقق",
  },
} as const

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [code, setCode] = React.useState("")
  const [verified, setVerified] = React.useState(false)

  return (
    <CardSurface
      className="w-full max-w-md flex-col gap-[var(--bh-space-5xl-24)] p-[var(--bh-space-5xl-24)]"
      dir={direction}
    >
      <div className="flex flex-col items-start gap-[var(--bh-space-md-8)]">
        <MobileIcon aria-hidden="true" className="size-6 text-muted-foreground" />
        <h2 className="m-0 text-lg font-semibold text-foreground">{text.title}</h2>
        <p className="m-0 text-muted-foreground">
          {text.explanation}{" "}
          <bdi className="text-foreground" dir="ltr">
            {text.phone}
          </bdi>
        </p>
      </div>

      <InputOTP
        dir={direction}
        label={text.codeLabel}
        message={text.codeHelp}
        onValueChange={(next) => {
          setCode(next)
          setVerified(false)
        }}
        value={code}
      />

      <div className="flex flex-col gap-[var(--bh-space-md-8)]">
        <Button
          disabled={code.length < 6}
          onClick={() => setVerified(true)}
          size="xl"
        >
          {verified ? <CheckIcon data-icon="inline-start" /> : null}
          {verified ? text.verified : text.verify}
        </Button>
        <div className="flex flex-wrap items-center justify-center gap-x-[var(--bh-space-md-8)] text-muted-foreground">
          <span>{text.resendIn}</span>
          <Button disabled size="md" variant="link">
            {text.resend}
          </Button>
        </div>
      </div>
    </CardSurface>
  )
}
