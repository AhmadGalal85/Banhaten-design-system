import { useEffect, useState } from "react"
import {
  ArrowBackIcon,
  DarkModeIcon,
  DownloadIcon,
  LightModeIcon,
  PauseIcon,
  PlayArrowIcon,
} from "@/components/ui/icons"

import { useDocumentMode } from "@/app/app-mode"
import { useAppearanceSettings } from "@/app/appearance"
import { EmptyState } from "@/banban-components/EmptyState"
import { Button } from "@/components/ui/button"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Diagram, type DiagramKind } from "@/illustrations/Diagram"
import { StateIllustration, type IllustrationKind } from "@/illustrations/StateIllustration"
import { FileExamples } from "./FileExamples"
import "./illustrations.css"

const examples = {
  empty: {
    en: ["Empty", "This folder is empty", "Files you add will appear here."],
    ar: ["فارغ", "هذا المجلد فارغ", "ستظهر هنا الملفات التي تضيفها."],
  },
  error: {
    en: ["Error", "Couldn’t load files", "Check your connection and try again."],
    ar: ["خطأ", "تعذّر تحميل الملفات", "تحقّق من اتصالك وحاول مرة أخرى."],
  },
  upload: {
    en: ["Upload", "Upload files", "Drop files here or choose from your device."],
    ar: ["رفع", "رفع الملفات", "أفلت الملفات هنا أو اخترها من جهازك."],
  },
}

const diagrams = [
  ["scan", "Scanning files", "فحص الملفات"],
  ["acceleration", "Processing", "جارٍ المعالجة"],
  ["field", "Locating a match", "البحث عن تطابق"],
  ["mismatch", "Format mismatch", "تنسيق غير متوافق"],
  ["growth", "Usage report", "تقرير الاستخدام"],
  ["convergence", "Compressing files", "ضغط الملفات"],
  ["waves", "Activity", "النشاط"],
  ["contours", "Tracking progress", "تتبّع التقدّم"],
  ["sorting", "Organizing uploads", "ترتيب الملفات المرفوعة"],
  ["lenses", "Syncing folders", "مزامنة المجلدات"],
  ["network", "Routing requests", "توجيه الطلبات"],
  ["layers", "Storage forecast", "توقّعات التخزين"],
] as const satisfies ReadonlyArray<readonly [DiagramKind, string, string]>

function saveSvg(container: HTMLElement, filename: string) {
  const svg = container.querySelector(".ds-empty-state__illustration svg, svg[data-diagram], svg[data-file-art]")!
  const blob = new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" })
  const link = document.createElement("a")
  link.href = URL.createObjectURL(blob)
  link.download = `banhaten-${filename}.svg`
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

export default function IllustrationsPage({ hash }: { hash: string }) {
  const studies = hash === "#illustrations/diagrams"
  const files = hash === "#illustrations/files"
  const [green, setGreen] = useState(false)
  const { settings, update } = useAppearanceSettings()
  const { theme, direction, brandTheme, radiusMode, englishFont, arabicFont } = settings
  const ar = direction === "rtl"
  const lang = ar ? "ar" : "en"
  const dark = theme === "dark"
  const [size, setSize] = useState(256)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  const title = ar ? "الرسوم التوضيحية" : "Illustrations"
  const themeLabel = dark ? (ar ? "الوضع الفاتح" : "Light mode") : (ar ? "الوضع الداكن" : "Dark mode")
  const motionLabel = paused ? (ar ? "تشغيل الحركة" : "Play motion") : (ar ? "إيقاف الحركة" : "Pause motion")
  useDocumentMode(theme, direction, brandTheme, radiusMode, englishFont, arabicFont, lang)

  useEffect(() => {
    const previous = document.title
    document.title = title + " · Banhaten"
    window.scrollTo(0, 0)
    return () => { document.title = previous }
  }, [title, studies, files])

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="flex items-center gap-2 border-b border-border px-3 py-3 sm:px-6">
        <Button asChild size="icon-sm" variant="ghost">
          <a href="#explorations" aria-label={ar ? "العودة إلى التجارب" : "Back to explorations"}>
            <ArrowBackIcon aria-hidden data-rtl-flip="true" />
          </a>
        </Button>
        <h1 className="flex-1 text-sm font-semibold">{title}</h1>
        <Button size="sm" variant="ghost" lang={ar ? "en" : "ar"}
          onClick={() => update({ direction: ar ? "ltr" : "rtl" })}>
          {ar ? "English" : "العربية"}
        </Button>
        <Button size="icon-sm" variant="ghost" aria-label={themeLabel} title={themeLabel}
          onClick={() => update({ theme: dark ? "light" : "dark" })}>
          {dark ? <LightModeIcon aria-hidden /> : <DarkModeIcon aria-hidden />}
        </Button>
      </header>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <nav className="me-auto flex flex-wrap gap-5 text-sm font-medium">
            <a href="#illustrations/files" aria-current={files ? "page" : undefined}
              className="text-muted-foreground hover:text-foreground aria-[current]:text-foreground aria-[current]:underline underline-offset-8">
              {ar ? "حالات الملفات" : "File states"}
            </a>
            <a href="#illustrations" aria-current={!studies && !files ? "page" : undefined}
              className="text-muted-foreground hover:text-foreground aria-[current]:text-foreground aria-[current]:underline underline-offset-8">
              {ar ? "زخارف هندسية" : "Geometric patterns"}
            </a>
            <a href="#illustrations/diagrams" aria-current={studies ? "page" : undefined}
              className="text-muted-foreground hover:text-foreground aria-[current]:text-foreground aria-[current]:underline underline-offset-8">
              {ar ? "رسوم خطية" : "Line diagrams"}
            </a>
          </nav>
          {studies || files ? (
            <div className="flex gap-1 rounded-xl bg-muted p-1" role="group" aria-label={ar ? "الألوان" : "Palette"}>
              {[false, true].map(value => (
                <Button key={String(value)} size="sm" variant="ghost" aria-pressed={green === value}
                  className="aria-pressed:bg-background aria-pressed:shadow-sm" onClick={() => setGreen(value)}>
                  {value ? (ar ? "أخضر" : "Green") : (ar ? "أحادي اللون" : "Mono")}
                </Button>
              ))}
            </div>
          ) : (
            <div className="flex gap-1 rounded-xl bg-muted p-1" dir="ltr" role="group" aria-label={ar ? "الحجم" : "Size"}>
              {[256, 128, 90].map(value => (
                <Button key={value} size="sm" variant="ghost" aria-pressed={size === value}
                  className="tabular-nums aria-pressed:bg-background aria-pressed:shadow-sm"
                  onClick={() => setSize(value)}>
                  {value} px
                </Button>
              ))}
            </div>
          )}
          {!reduced && (
            <Button size="icon-sm" variant="ghost" aria-label={motionLabel} title={motionLabel}
              onClick={() => setPaused(!paused)}>
              {paused ? <PlayArrowIcon aria-hidden /> : <PauseIcon aria-hidden />}
            </Button>
          )}
        </div>
        {files ? (
          <div data-art-paused={paused}>
            <FileExamples lang={lang} dark={dark} green={green} saveSvg={saveSvg} />
          </div>
        ) : studies ? (
          <div className="grid gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3" data-art-paused={paused}>
            {diagrams.map(([kind, en, arabic], index) => {
              const label = ar ? arabic : en
              return (
                <article key={kind} className="min-w-0">
                  <Diagram kind={kind} green={green} motion />
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <h2 className="text-sm font-medium">
                      <span className="me-2 font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                      {label}
                    </h2>
                    <Button size="sm" variant="ghost" aria-label={ar ? `تنزيل ${label} SVG` : `Download ${label} SVG`}
                      onClick={event => saveSvg(event.currentTarget.closest("article")!, kind + (green ? "-green" : ""))}>
                      <DownloadIcon aria-hidden data-icon="inline-start" /> SVG
                    </Button>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3" data-art-paused={paused}>
            {(Object.keys(examples) as IllustrationKind[]).map((kind, index) => {
              const [label, heading, description] = examples[kind][lang]
              return (
                <article key={kind} className="min-w-0 rounded-2xl border border-border px-4 pt-3 pb-8">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-medium">
                      <span className="me-2 font-mono text-xs text-muted-foreground">0{index + 1}</span>{label}
                    </h2>
                    <Button size="sm" variant="ghost" aria-label={ar ? `تنزيل ${label} SVG` : `Download ${label} SVG`}
                      onClick={event => saveSvg(event.currentTarget.closest("article")!, kind + (dark ? "-dark" : ""))}>
                      <DownloadIcon aria-hidden data-icon="inline-start" /> SVG
                    </Button>
                  </div>
                  <EmptyState
                    className={size === 256 ? "art-detail" : ""}
                    title={heading}
                    description={description}
                    size={size === 90 ? "compact" : "default"}
                    illustration={<StateIllustration kind={kind} motion dark={dark} />}
                  />
                </article>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}
