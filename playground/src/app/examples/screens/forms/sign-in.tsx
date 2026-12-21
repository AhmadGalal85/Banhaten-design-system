import * as React from "react"
import { Chat as ChatIcon, Lock as LockIcon, Mobile as MobileIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckboxField } from "@/components/ui/checkbox"
import { ContentDivider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"

import { blockClass } from "../../shared/block"

export const meta = {
  summary: "A patient portal with password, one-time code and Google sign-in options.",
  components: ["Badge", "Input", "Checkbox", "Button", "Content divider"],
}

const photo = new URL("../../../../assets/images/nature-15.jpg", import.meta.url).href
const googleLine = new URL("../../assets/google-line.svg", import.meta.url).href

type FormMode = "sign-in" | "sign-up" | "sms"

// This local demo never sends or stores credentials. Replace the demo check with your own sign-in flow.
export function Screen({ language = "en" }: { language?: "en" | "ar" }) {
  const ar = language === "ar"
  const [mode, setMode] = React.useState<FormMode>("sign-in")
  const signingUp = mode === "sign-up"
  const sms = mode === "sms"
  const [remember, setRemember] = React.useState<boolean | "indeterminate">(true)
  const [phone, setPhone] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [attempted, setAttempted] = React.useState(false)
  const [phase, setPhase] = React.useState<"idle" | "pending" | "success">("idle")
  const phoneRef = React.useRef<HTMLInputElement>(null)
  const passwordRef = React.useRef<HTMLInputElement>(null)
  const successRef = React.useRef<HTMLHeadingElement>(null)
  const pending = phase === "pending"
  const digits = phone.replace(/[\s()-]/g, "")
  const phoneInvalid = !/^\+?[0-9٠-٩۰-۹]{7,15}$/.test(digits)
  const passwordInvalid = sms ? !["123456", "١٢٣٤٥٦"].includes(password.trim()) : !password.trim()

  const signInLabel = ar ? "تسجيل الدخول" : "Sign in"
  const signUpLabel = ar ? "إنشاء حساب" : "Sign up"
  const copy = signingUp ? {
    title: ar ? "إنشاء حساب" : "Create an account",
    action: signUpLabel,
    pending: ar ? "جارٍ إنشاء الحساب…" : "Creating account…",
    success: ar ? "اكتمل التسجيل التجريبي" : "Demo sign-up complete",
    prompt: ar ? "لديك حساب بالفعل؟" : "Already have an account?",
    link: signInLabel,
  } : {
    title: sms ? (ar ? "رمز الدخول" : "One-time code") : (ar ? "مرحبًا بعودتك" : "Welcome back"),
    action: signInLabel,
    pending: ar ? "جارٍ تسجيل الدخول…" : "Signing in…",
    success: ar ? "تم تسجيل الدخول التجريبي" : "Demo sign-in complete",
    prompt: ar ? "مريض جديد؟" : "New patient?",
    link: ar ? "إنشاء حساب" : "Create an account",
  }

  React.useEffect(() => {
    if (phase === "success") successRef.current?.focus()
  }, [phase])

  async function submitDemo(google = false) {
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
    setPassword("")
    setPhase("success")
  }

  function showForm(next: FormMode) {
    if (phase === "success" && !remember) setPhone("")
    setMode(next)
    setPassword("")
    setPhase("idle")
    setAttempted(false)
    requestAnimationFrame(() => {
      const field = next === "sms" && !phoneInvalid ? passwordRef : phoneRef
      field.current?.focus()
    })
  }

  return (
    <div lang={language} className={`${blockClass} flex min-h-full flex-1 bg-[var(--bh-bg-default)] text-[var(--bh-content-default)]`}>
      <main className="flex min-w-0 flex-1 flex-col items-center justify-center px-[var(--bh-space-3xl-16)] py-8">
        <div className="grid w-full max-w-[var(--bh-width-sm-384)] gap-[var(--bh-space-5xl-24)]">
          <header className="flex flex-col items-center gap-[var(--bh-space-md-8)] text-center">
            <Badge badgeStyle="light" color="green" size="sm">{ar ? "بوابة المرضى" : "Patient portal"}</Badge>
            {phase === "success" ? (
              <h1 className="bh-text-heading-xl-bold" tabIndex={-1} ref={successRef}>{copy.success}</h1>
            ) : (
              <h1 className="bh-text-heading-xl-bold">{copy.title}</h1>
            )}
            <p className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
              {phase === "success" || signingUp || (phone && !sms)
                ? (ar ? "استخدم بيانات تجريبية فقط." : "Use sample details for this demo.")
                : sms
                  ? (ar ? "استخدم ١٢٣٤٥٦ للتجربة. لن تُرسل رسالة." : "Use 123456 for this demo. No SMS is sent.")
                  : (ar ? "سجّل الدخول للاطّلاع على زياراتك ونتائجك." : "Sign in to see your visits and results.")}
            </p>
          </header>
          {phase === "success" ? (
            <Button size="lg" variant="secondary" onClick={() => showForm("sign-in")}>{ar ? "العودة إلى تسجيل الدخول" : "Back to sign-in"}</Button>
          ) : (
            <>
              <form noValidate aria-label={copy.action} aria-busy={pending}
                className="grid min-w-0 gap-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] px-4 pt-4 pb-[var(--bh-space-xl-12)] @lg/block:px-6 @lg/block:pt-6"
                onSubmit={(event) => { event.preventDefault(); void submitDemo() }}>
                <Input ref={phoneRef} size="md" type="tel" autoComplete="off" required
                  className="w-full" controlClassName="[direction:ltr]" label={ar ? "رقم الهاتف" : "Phone number"}
                  leadingIcon={<MobileIcon aria-hidden="true" />} placeholder="+20 100 123 4567"
                  value={phone} disabled={pending} onChange={(e) => setPhone(e.target.value)}
                  state={attempted && phoneInvalid ? "error" : undefined}
                  errorMessage={ar ? "أدخل رقمًا من ٧ إلى ١٥ خانة." : "Enter a number with 7 to 15 digits."} />
                <Input ref={passwordRef} size="md" type={sms ? "text" : "password"} autoComplete="off" required
                  inputMode={sms ? "numeric" : undefined}
                  className="w-full" label={sms ? (ar ? "رمز الدخول" : "One-time code") : (ar ? "كلمة المرور" : "Password")}
                  leadingIcon={<LockIcon aria-hidden="true" />} placeholder={sms ? "123456" : "••••••••••"}
                  value={password} disabled={pending} onChange={(e) => setPassword(e.target.value)}
                  state={attempted && passwordInvalid ? "error" : undefined}
                  errorMessage={<span role="alert">{sms
                    ? (ar ? "أدخل الرمز التجريبي ١٢٣٤٥٦." : "Enter the demo code 123456.")
                    : (ar ? "أدخل كلمة المرور." : "Enter your password.")}</span>} />
                {mode === "sign-in" && (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CheckboxField className="w-auto" checked={remember} disabled={pending}
                      label={ar ? "إبقائي مسجّلًا" : "Keep me signed in"} onCheckedChange={setRemember} />
                    <Button type="button" inline variant="link" disabled={pending} onClick={() => showForm("sms")}>
                      {ar ? "نسيت كلمة المرور؟" : "Forgot password?"}
                    </Button>
                  </div>
                )}
                <Button className="w-full" size="lg" type="submit" disabled={pending}>
                  {pending ? copy.pending : copy.action}
                </Button>
                <ContentDivider>{ar ? "أو" : "or"}</ContentDivider>
                <div className="grid min-w-0 gap-[var(--bh-space-md-8)]">
                  <Button className="w-full" size="lg" type="button" variant="secondary" disabled={pending} onClick={() => void submitDemo(true)}>
                    <img alt="" className="shrink-0 dark:invert" src={googleLine} />
                    {ar ? "المتابعة باستخدام Google" : "Continue with Google"}
                  </Button>
                  {!signingUp && (
                    <Button className="w-full" size="lg" type="button" variant="ghost" disabled={pending}
                      onClick={() => showForm(sms ? "sign-in" : "sms")}>
                      {sms ? <LockIcon aria-hidden="true" /> : <ChatIcon aria-hidden="true" />}
                      {sms ? (ar ? "استخدام كلمة المرور" : "Use password instead")
                        : (ar ? "الحصول على رمز برسالة نصية" : "Get a one-time code by SMS")}
                    </Button>
                  )}
                </div>
              </form>
              <p className="flex flex-wrap items-center justify-center gap-[var(--bh-space-xs-4)] text-center bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
                {copy.prompt}
                <Button type="button" variant="link" inline disabled={pending} onClick={() => showForm(signingUp ? "sign-in" : "sign-up")}>
                  {copy.link}
                </Button>
              </p>
            </>
          )}
          <span className="sr-only" role="status">{pending && copy.pending}</span>
        </div>
      </main>
      <div className="hidden w-2/5 shrink-0 p-[var(--bh-space-5xl-24)] @3xl/block:flex">
        <img alt="" className="min-h-0 w-full flex-1 rounded-[var(--bh-radius-5xl-24)] object-cover" src={photo} />
      </div>
    </div>
  )
}
