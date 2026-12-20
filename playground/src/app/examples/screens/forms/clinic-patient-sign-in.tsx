import * as React from "react"
import { Lock as LockIcon, Mobile as MobileIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckboxField } from "@/components/ui/checkbox"
import { ContentDivider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"

import { GoogleMark } from "../../shared/google-mark"

export const meta = {
  summary: "Keep one primary action, align all controls at 40 px and preserve entries when sign-in fails. The photo gives way to the fields on a phone.",
  components: ["Badge", "Input", "Checkbox", "Button", "Content divider"],
}

const photo = new URL("../../../../assets/images/nature-15.jpg", import.meta.url).href

// This local demo never sends or stores credentials. Replace the demo check with your own sign-in flow.
export function Screen({ language = "en" }: { language?: "en" | "ar" }) {
  const ar = language === "ar"
  const [remember, setRemember] = React.useState<boolean | "indeterminate">(false)
  const [phone, setPhone] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [attempted, setAttempted] = React.useState(false)
  const [phase, setPhase] = React.useState<"idle" | "pending" | "failed" | "success">("idle")
  const phoneRef = React.useRef<HTMLInputElement>(null)
  const passwordRef = React.useRef<HTMLInputElement>(null)
  const successRef = React.useRef<HTMLHeadingElement>(null)
  const pending = phase === "pending"
  const digits = phone.replace(/[\s()-]/g, "")
  const phoneInvalid = !/^\+?[0-9٠-٩۰-۹]{7,15}$/.test(digits)
  const passwordInvalid = !password.trim()

  React.useEffect(() => {
    if (phase === "success") successRef.current?.focus()
    if (phase === "failed") passwordRef.current?.focus()
  }, [phase])

  async function signIn(google = false) {
    if (pending) return
    if (!google) {
      setAttempted(true)
      if (phoneInvalid || passwordInvalid) {
        const firstInvalid = phoneInvalid ? phoneRef : passwordRef
        firstInvalid.current?.focus()
        return
      }
    }
    setPhase("pending")
    await new Promise((resolve) => setTimeout(resolve, 650))
    const accepted = google || password === "123456" || password === "١٢٣٤٥٦"
    setPhase(accepted ? "success" : "failed")
    if (accepted) setPassword("")
  }

  function reset() {
    if (!remember) setPhone("")
    setPhase("idle")
    setAttempted(false)
    requestAnimationFrame(() => phoneRef.current?.focus())
  }

  return (
    <div lang={language} className="@container flex min-h-full flex-1 bg-[var(--bh-bg-default)] text-[var(--bh-content-default)]">
      <main className="flex min-w-0 flex-1 flex-col items-center justify-center px-[var(--bh-space-3xl-16)] py-8">
        <div className="grid w-full max-w-[var(--bh-width-sm-384)] gap-[var(--bh-space-5xl-24)]">
          <header className="flex flex-col items-center gap-[var(--bh-space-md-8)] text-center">
            <Badge badgeStyle="light" color="green" size="sm">{ar ? "بوابة المرضى" : "Patient portal"}</Badge>
            {phase === "success" ? (
              <h1 className="bh-text-heading-xl-bold" tabIndex={-1} ref={successRef}>{ar ? "تم تسجيل الدخول التجريبي" : "Demo sign-in complete"}</h1>
            ) : (
              <h1 className="bh-text-heading-xl-bold">{ar ? "مرحبًا بعودتك" : "Welcome back"}</h1>
            )}
            <p className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
              {ar ? "تجربة محلية فقط. استخدم بيانات تجريبية." : "Local demo only. Use sample details."}
            </p>
          </header>
          {phase === "success" ? (
            <Button size="lg" variant="secondary" onClick={reset}>{ar ? "العودة إلى تسجيل الدخول" : "Back to sign-in"}</Button>
          ) : (
            <form noValidate aria-label={ar ? "تسجيل الدخول" : "Sign in"} aria-busy={pending}
              className="grid min-w-0 gap-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] p-4 shadow-[var(--elevation-01)] @lg:p-6"
              onSubmit={(event) => { event.preventDefault(); void signIn() }}>
              <Input ref={phoneRef} size="lg" type="tel" autoComplete="off" required
                className="w-full" controlClassName="[direction:ltr]" label={ar ? "رقم الهاتف" : "Phone number"}
                leadingIcon={<MobileIcon aria-hidden="true" />} placeholder="+20 100 123 4567"
                value={phone} disabled={pending} onChange={(e) => { setPhone(e.target.value); setPhase("idle") }}
                state={attempted && phoneInvalid ? "error" : undefined}
                errorMessage={ar ? "أدخل رقمًا من ٧ إلى ١٥ خانة." : "Enter a number with 7 to 15 digits."} />
              <Input ref={passwordRef} size="lg" type="password" autoComplete="off" required
                className="w-full" label={ar ? "كلمة المرور التجريبية" : "Demo password"}
                leadingIcon={<LockIcon aria-hidden="true" />} placeholder="••••••"
                value={password} disabled={pending} onChange={(e) => { setPassword(e.target.value); setPhase("idle") }}
                state={attempted && (passwordInvalid || phase === "failed") ? "error" : undefined}
                message={ar ? "استخدم ١٢٣٤٥٦ لتسجيل الدخول." : "Use 123456 to sign in."}
                errorMessage={<span role="alert">{phase === "failed"
                  ? (ar ? "كلمة المرور غير صحيحة. حاول مجددًا باستخدام ١٢٣٤٥٦." : "Incorrect password. Try again with 123456.")
                  : (ar ? "أدخل كلمة المرور التجريبية." : "Enter the demo password.")}</span>} />
              <CheckboxField checked={remember} disabled={pending}
                label={ar ? "تذكّر الرقم في هذه التجربة" : "Remember number in this demo"} onCheckedChange={setRemember} />
              <Button className="w-full" size="lg" type="submit" disabled={pending}>
                {pending ? (ar ? "جارٍ تسجيل الدخول…" : "Signing in…") : (ar ? "تسجيل الدخول" : "Sign in")}
              </Button>
              <ContentDivider>{ar ? "أو" : "or"}</ContentDivider>
              <Button className="w-full" size="lg" type="button" variant="secondary" disabled={pending} onClick={() => void signIn(true)}>
                <span aria-hidden="true"><GoogleMark /></span>
                {ar ? "تجربة الدخول عبر Google" : "Try Google sign-in"}
              </Button>
            </form>
          )}
          <span className="sr-only" role="status">{pending && (ar ? "جارٍ تسجيل الدخول" : "Signing in")}</span>
        </div>
      </main>
      <div className="hidden w-2/5 shrink-0 p-[var(--bh-space-5xl-24)] @3xl:flex">
        <img alt="" className="min-h-0 w-full flex-1 rounded-[var(--bh-radius-5xl-24)] object-cover" src={photo} />
      </div>
    </div>
  )
}
