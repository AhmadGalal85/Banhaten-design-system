import * as React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AppearanceContext } from "./appearance"

const signUpHref = "#blocks-forms-sign-up"

export function FirstForm() {
  const { language } = React.useContext(AppearanceContext)
  const ar = language === "ar"

  return (
    <div lang={language} className="mx-auto grid w-full min-w-0 max-w-[var(--bh-width-sm-384)] gap-[var(--bh-space-5xl-24)]">
      <div className="grid gap-[var(--bh-space-md-8)]">
        <h3 className="bh-text-heading-xl-bold">{ar ? "إنشاء حساب" : "Create an account"}</h3>
        <p className="bh-text-body-sm-regular text-muted-foreground">
          {ar ? "استخدم بيانات تجريبية فقط." : "Use sample details for this preview."}
        </p>
      </div>
      <div className="grid gap-[var(--bh-space-3xl-16)]">
        <Input className="w-full" size="lg" label={ar ? "رقم الهاتف" : "Phone number"} type="tel" placeholder="010 1234 5678" autoComplete="off" />
        <Button asChild size="lg" className="w-full">
          <a href={signUpHref}>{ar ? "فتح نموذج إنشاء حساب" : "Open sign-up starter"}</a>
        </Button>
      </div>
    </div>
  )
}
