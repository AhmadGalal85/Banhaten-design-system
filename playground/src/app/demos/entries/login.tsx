import * as React from "react"

import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Divider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  arabicSocialButtonMessages,
  SocialButton,
} from "@/components/ui/social-button"

import type { DemoDirection } from "../types"

const copy = {
  ltr: {
    emailLabel: "Work email",
    forgot: "Forgot password?",
    hide: "Hide",
    or: "or",
    passwordLabel: "Password",
    remember: "Remember me for 30 days",
    show: "Show",
    signIn: "Sign in",
    subtitle: "Welcome back. Enter your details to open your workspace.",
    title: "Sign in to Banhaten",
  },
  rtl: {
    emailLabel: "البريد الإلكتروني للعمل",
    forgot: "نسيت كلمة المرور؟",
    hide: "إخفاء",
    or: "أو",
    passwordLabel: "كلمة المرور",
    remember: "تذكرني لمدة 30 يوماً",
    show: "إظهار",
    signIn: "تسجيل الدخول",
    subtitle: "مرحباً بعودتك. أدخل بياناتك لفتح مساحة العمل.",
    title: "تسجيل الدخول إلى بنهاتن",
  },
} as const

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const rememberId = React.useId()
  const [showPassword, setShowPassword] = React.useState(false)
  const socialMessages =
    direction === "rtl" ? arabicSocialButtonMessages : undefined

  return (
    <CardSurface
      className="w-full max-w-sm p-[var(--bh-space-5xl-24)]"
      dir={direction}
    >
      <form
        className="grid gap-[var(--bh-space-3xl-16)]"
        onSubmit={(event) => event.preventDefault()}
      >
        <header className="grid gap-[var(--bh-space-xs-4)]">
          <h3 className="m-0 text-lg font-semibold text-foreground">
            {text.title}
          </h3>
          <p className="m-0 text-sm text-muted-foreground">{text.subtitle}</p>
        </header>

        <Input
          autoComplete="email"
          className="w-full"
          defaultValue="sara.whitfield@banhaten.com"
          dir="ltr"
          isRequired
          label={text.emailLabel}
          type="email"
        />

        <Input
          autoComplete="current-password"
          buttonLabel={showPassword ? text.hide : text.show}
          buttonProps={{ onClick: () => setShowPassword((current) => !current) }}
          className="w-full"
          defaultValue="correct-horse-battery"
          dir="ltr"
          isRequired
          kind="trailing-button"
          label={text.passwordLabel}
          type={showPassword ? "text" : "password"}
        />

        <div className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
          <div className="flex items-center gap-[var(--bh-space-md-8)]">
            <Checkbox defaultChecked id={rememberId} />
            <Label htmlFor={rememberId}>{text.remember}</Label>
          </div>
          <Button size="xs" type="button" variant="link">
            {text.forgot}
          </Button>
        </div>

        <Button className="w-full" type="submit">
          {text.signIn}
        </Button>

        <div className="flex items-center gap-[var(--bh-space-xl-12)] text-sm text-muted-foreground">
          <Divider className="w-auto flex-1" decorative />
          <span>{text.or}</span>
          <Divider className="w-auto flex-1" decorative />
        </div>

        <div className="grid gap-[var(--bh-space-md-8)]">
          <SocialButton
            className="w-full"
            messages={socialMessages}
            platform="google"
            variant="outline"
          />
          <SocialButton
            className="w-full"
            messages={socialMessages}
            platform="apple"
            variant="outline"
          />
        </div>
      </form>
    </CardSurface>
  )
}
