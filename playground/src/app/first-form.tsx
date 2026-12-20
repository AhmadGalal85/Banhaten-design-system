import * as React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AppearanceContext } from "./appearance"

export const signInHref = "#examples-forms-clinic-patient-sign-in"
export const libraryHref = "https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt?node-id=7819-157877"

export function FirstForm() {
  const { language } = React.useContext(AppearanceContext)
  const ar = language === "ar"

  return (
    <div lang={language} className="mx-auto grid w-full min-w-0 max-w-[var(--bh-width-sm-384)] gap-[var(--bh-space-5xl-24)]">
      <div className="grid gap-[var(--bh-space-md-8)]">
        <h3 className="bh-text-heading-xl-bold">{ar ? "مرحبًا بعودتك" : "Welcome back"}</h3>
        <p className="bh-text-body-sm-regular text-muted-foreground">
          {ar ? "استخدم بيانات تجريبية فقط." : "Use sample details for this preview."}
        </p>
      </div>
      <div className="grid gap-[var(--bh-space-3xl-16)]">
        <Input className="w-full" size="lg" label={ar ? "رقم الهاتف" : "Phone number"} type="tel" placeholder="010 1234 5678" autoComplete="off" />
        <Button asChild size="lg" className="w-full">
          <a href={signInHref}>{ar ? "فتح نموذج تسجيل الدخول" : "Open sign-in starter"}</a>
        </Button>
      </div>
    </div>
  )
}
