import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Toolbar, ToolbarButton, ToolbarSearch, ToolbarText } from "@/components/ui/toolbar"
import { blockClass } from "../../shared/block"

export const meta = {
  summary: "Keep search and status visible when results disappear. Reset clears both filters. Retry preserves them.",
  components: ["Toolbar", "Segmented control", "Badge", "Button"],
}

const tickets = [
  { id: 4120, open: true, en: "Card charged twice", ar: "خُصم المبلغ مرتين" },
  { id: 4119, open: false, en: "Parcel delayed in Tanta", ar: "تأخر وصول الطرد إلى طنطا" },
  { id: 4118, open: true, en: "Change billing email", ar: "تغيير بريد الفواتير" },
  { id: 4117, open: false, en: "App closes on sign-in", ar: "يُغلق التطبيق عند تسجيل الدخول" },
  { id: 4116, open: true, en: "Add two more seats", ar: "إضافة مقعدين" },
]

export function Screen({ language = "en" }: { language?: "en" | "ar" }) {
  const ar = language === "ar"
  const [query, setQuery] = React.useState("")
  const [filter, setFilter] = React.useState("all")
  const [phase, setPhase] = React.useState<"ready" | "loading" | "error">("ready")
  const [newest, setNewest] = React.useState(true)
  const search = React.useRef<HTMLInputElement>(null)
  const [focusRetry, setFocusRetry] = React.useState(false)
  const feedbackId = React.useId()

  const labels = { all: ar ? "الكل" : "All", open: ar ? "مفتوحة" : "Open", solved: ar ? "محلولة" : "Solved" }
  const term = query.trim().toLowerCase().replace(/[٠-٩]/g, (n) => String(n.charCodeAt(0) - 1632))
  const rows = tickets.filter((row) =>
    (filter === "all" || row.open === (filter === "open")) &&
    [row.en, row.ar, String(row.id)].some((value) => value.toLowerCase().includes(term)))
  if (!newest) rows.reverse()

  function reset() {
    setQuery("")
    setFilter("all")
    setPhase("ready")
    search.current?.focus()
  }

  function reload(fail: boolean) {
    setPhase("loading")
    window.setTimeout(() => {
      // A focused Retry announces its description. Use an alert only if the user moved elsewhere.
      setFocusRetry(fail && document.activeElement === document.body)
      setPhase(fail ? "error" : "ready")
      if (!fail) search.current?.focus()
    }, 650)
  }

  return (
    <main lang={language} className={`${blockClass} mx-auto grid w-full max-w-[var(--bh-width-3xl-768)] content-start gap-6 px-4 py-10`}>
      <header className="grid gap-2">
        <h1 className="bh-text-heading-xl-bold">{ar ? "تذاكر الدعم" : "Support tickets"}</h1>
        <p className="bh-text-body-sm-regular text-muted-foreground">
          {ar ? "ابحث في التذاكر بالموضوع أو الرقم." : "Find a ticket by subject or number."}
        </p>
      </header>
      <div className="grid min-w-0 gap-3">
        <ToolbarSearch ref={search} value={query} width="full" density="default"
          aria-label={ar ? "البحث في التذاكر" : "Search tickets"} placeholder={ar ? "الموضوع أو الرقم" : "Subject or ticket number"}
          onChange={(event) => setQuery(event.target.value)} />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <SegmentedControl tabIndex={-1} aria-label={ar ? "حالة التذكرة" : "Ticket status"} value={filter}
            onValueChange={(value) => { if (typeof value === "string" && value) setFilter(value) }} density="default">
            {Object.entries(labels).map(([key, label]) => (
              // The 0.15.0 arrow-key handler looks for the underlying toggle group item.
              <SegmentedControlItem key={key} data-slot="toggle-group-item" value={key}>{label}</SegmentedControlItem>
            ))}
          </SegmentedControl>
          <Button variant="secondary" disabled={phase === "loading"} onClick={reset}>{ar ? "إعادة ضبط" : "Reset"}</Button>
        </div>
      </div>
      <section className="grid min-w-0 gap-3" aria-busy={phase === "loading"}>
        <Toolbar aria-label={ar ? "النتائج" : "Results"} layout="split" wrap>
          <ToolbarText density="default">
            <span role="status">
              {phase === "loading" ? (ar ? "جارٍ التحميل…" : "Loading tickets…") : phase === "ready" &&
                (ar ? `عدد النتائج ${rows.length.toLocaleString("ar")}` : `${rows.length} ${rows.length === 1 ? "result" : "results"}`)}
            </span>
          </ToolbarText>
          <ToolbarButton density="default" variant="outline" onClick={() => setNewest(!newest)}>
            {newest ? (ar ? "الأحدث أولًا" : "Newest first") : (ar ? "الأقدم أولًا" : "Oldest first")}
          </ToolbarButton>
        </Toolbar>
        {phase === "loading" ? (
          <div className="h-32 animate-pulse rounded-xl bg-muted" />
        ) : phase === "error" || !rows.length ? (
          <div className="grid justify-items-center gap-4 rounded-xl border border-border px-4 py-10 text-center">
            <p id={feedbackId} role={phase !== "error" ? "status" : focusRetry ? undefined : "alert"}>
              {phase === "error" ? (ar ? "تعذّر تحميل التذاكر." : "Couldn’t load tickets.") : (ar ? "لا توجد تذاكر مطابقة." : "No matching tickets.")}
            </p>
            {phase === "error"
              ? <Button autoFocus={focusRetry} aria-describedby={feedbackId} onClick={() => reload(false)}>{ar ? "إعادة المحاولة" : "Retry"}</Button>
              : <Button variant="secondary" onClick={reset}>{ar ? "مسح عوامل التصفية" : "Clear filters"}</Button>}
          </div>
        ) : (
          <ul className="divide-y divide-border rounded-xl border border-border">
            {rows.map((row) => (
              <li key={row.id} className="flex items-center justify-between gap-3 p-4 flex-wrap">
                <div className="grid gap-1">
                  <bdi dir="ltr" className="bh-text-body-xs-regular text-muted-foreground">TCK-{row.id}</bdi>
                  <span className="bh-text-body-sm-medium">{row[language]}</span>
                </div>
                <Badge badgeStyle="light" color={row.open ? "blue" : "green"}>{row.open ? labels.open : labels.solved}</Badge>
              </li>
            ))}
          </ul>
        )}
      </section>
      <Button variant="link" className="justify-self-start" onClick={() => reload(true)} disabled={phase !== "ready"}>
        {ar ? "محاكاة تعذّر التحميل" : "Simulate load error"}
      </Button>
    </main>
  )
}
