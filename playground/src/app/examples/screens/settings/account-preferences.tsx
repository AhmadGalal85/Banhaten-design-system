import * as React from "react"

import {
  AlertDialog, AlertDialogAction, AlertDialogBody, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { CheckboxField } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"

export const meta = {
  summary: "Keep edits separate until Save. Place removal in its own section and give Cancel focus first in the confirmation.",
  components: ["Input", "Checkbox", "Button", "Alert dialog"],
}

const original = { name: "Nour", updates: true }

export function Screen({ language = "en" }: { language?: "en" | "ar" }) {
  const ar = language === "ar"
  const [saved, setSaved] = React.useState(original)
  const [draft, setDraft] = React.useState(original)
  const [status, setStatus] = React.useState<"saved" | "discarded" | "removed" | "invalid" | "idle">("idle")
  const field = React.useRef<HTMLInputElement>(null)
  const restore = React.useRef<HTMLButtonElement>(null)
  const dirty = saved.name !== draft.name || saved.updates !== draft.updates
  const removed = status === "removed"

  function edit(change: Partial<typeof draft>) {
    setDraft({ ...draft, ...change })
    setStatus("idle")
  }

  function save(event: React.FormEvent) {
    event.preventDefault()
    if (!draft.name.trim()) {
      setStatus("invalid")
      field.current?.focus()
      return
    }
    const next = { ...draft, name: draft.name.trim() }
    setDraft(next)
    setSaved(next)
    setStatus("saved")
    field.current?.focus()
  }

  return (
    <main lang={language} className="mx-auto grid w-full max-w-[var(--bh-width-2xl-672)] content-start gap-6 px-4 py-10">
      <header className="grid gap-2">
        <h1 className="bh-text-heading-xl-bold">{ar ? "إعدادات الحساب" : "Account settings"}</h1>
        <p className="bh-text-body-sm-regular text-muted-foreground">
          {ar ? "تُحفظ التغييرات في هذه التجربة فقط." : "Changes stay in this demo until you reload."}
        </p>
      </header>
      {removed ? (
        <div className="grid justify-items-start gap-4 rounded-xl border border-border p-5">
          <p role="status">{ar ? "تم حذف الحساب التجريبي." : "Demo account deleted."}</p>
          <Button ref={restore} onClick={() => {
            setSaved(original)
            setDraft(original)
            setStatus("idle")
            requestAnimationFrame(() => field.current?.focus())
          }}>{ar ? "استعادة التجربة" : "Restart demo"}</Button>
        </div>
      ) : (
        <form className="grid min-w-0 gap-4 rounded-xl border border-border p-5" onSubmit={save} noValidate>
          <h2 className="bh-text-body-md-medium">{ar ? "الملف الشخصي" : "Profile"}</h2>
          <Input ref={field} value={draft.name} required maxLength={60} size="lg"
            label={ar ? "الاسم المعروض" : "Display name"} onChange={(e) => edit({ name: e.target.value })}
            state={status === "invalid" ? "error" : undefined}
            errorMessage={ar ? "أدخل اسمًا." : "Enter a name."} />
          <CheckboxField label={ar ? "إرسال ملخص أسبوعي" : "Send weekly updates"}
            checked={draft.updates} onCheckedChange={(value) => edit({ updates: value === true })} />
          <div className="flex flex-wrap justify-end gap-2">
            <Button size="lg" variant="secondary" type="button" disabled={!dirty}
              onClick={() => { setDraft(saved); setStatus("discarded"); field.current?.focus() }}>
              {ar ? "إلغاء" : "Cancel"}
            </Button>
            <Button size="lg" type="submit" disabled={!dirty}>{ar ? "حفظ التغييرات" : "Save changes"}</Button>
          </div>
          <p role="status" className="text-sm text-muted-foreground empty:hidden">{status === "saved"
            ? (ar ? "تم حفظ التغييرات." : "Changes saved.")
            : status === "discarded" ? (ar ? "تم إلغاء التغييرات." : "Changes discarded.") : null}</p>
        </form>
      )}
      <section className="grid justify-items-start gap-3 border-t border-border pt-6" hidden={removed}>
        <h2 className="bh-text-body-md-medium">{ar ? "حذف الحساب" : "Delete account"}</h2>
        <p className="text-sm text-muted-foreground">{ar ? "ستفقد البيانات التجريبية المحفوظة." : "This removes the saved profile from this demo."}</p>
        <AlertDialog onOpenChange={(open) => {
          // Dismiss the old form message so it is not read again when the page becomes active.
          if (open && (status === "saved" || status === "discarded")) setStatus("idle")
        }}>
          <AlertDialogTrigger asChild>
            <Button variant="soft-danger">{ar ? "حذف الحساب التجريبي" : "Delete demo account"}</Button>
          </AlertDialogTrigger>
          <AlertDialogContent lang={language} intent="danger" onCloseAutoFocus={(event) => {
            if (restore.current) {
              event.preventDefault()
              restore.current.focus()
            }
          }}>
            <AlertDialogHeader>
              <AlertDialogTitle>{ar ? "حذف الحساب التجريبي؟" : "Delete demo account?"}</AlertDialogTitle>
            </AlertDialogHeader>
            <AlertDialogBody>
              <AlertDialogDescription>
                {ar ? "سيُحذف الملف الشخصي وتفضيلاتك في التجربة." : "This clears the profile and preferences in this demo."}
              </AlertDialogDescription>
            </AlertDialogBody>
            <AlertDialogFooter>
              <AlertDialogCancel>{ar ? "إلغاء" : "Cancel"}</AlertDialogCancel>
              <AlertDialogAction onClick={() => setStatus("removed")}>{ar ? "حذف الحساب" : "Delete account"}</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>
    </main>
  )
}
