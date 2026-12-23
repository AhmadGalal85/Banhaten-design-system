import { useState } from "react"
import { Download, Replay } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { EmptyState } from "@/banban-components/EmptyState"
import { FileUpload } from "@/banban-components/FileUpload"
import { Button } from "@/components/ui/button"
import { FileIllustration, type FileArt } from "@/illustrations/FileIllustration"

const states = {
  empty: {
    en: ["This folder is empty", "Add a file to get started.", "Add a file"],
    ar: ["هذا المجلد فارغ", "أضف ملفًا للبدء.", "إضافة ملف"],
    next: "upload",
  },
  upload: {
    en: ["Drop a file here", "Or choose one from your device.", "Choose a file"],
    ar: ["أفلت ملفًا هنا", "أو اختر ملفًا من جهازك.", "اختيار ملف"],
    next: "success",
  },
  error: {
    en: ["Upload failed", "The connection was interrupted.", "Try again"],
    ar: ["تعذّر رفع الملف", "انقطع الاتصال أثناء الرفع.", "المحاولة مجددًا"],
    next: "success",
  },
  search: {
    en: ["No results for “Invoice”", "Try another name or clear your search.", "Clear search"],
    ar: ["لا نتائج للبحث عن «فاتورة»", "جرّب اسمًا آخر أو امسح البحث.", "مسح البحث"],
    next: "empty",
  },
  offline: {
    en: ["You’re offline", "Reconnect to see your files.", "Reconnect"],
    ar: ["أنت غير متصل بالإنترنت", "أعِد الاتصال لعرض ملفاتك.", "إعادة الاتصال"],
    next: "empty",
  },
  success: {
    en: ["Upload complete", "Brief.pdf is ready to share.", "Upload another"],
    ar: ["اكتمل الرفع", "ملف Brief.pdf جاهز للمشاركة.", "رفع ملف آخر"],
    next: "upload",
  },
} as const

type Props = {
  lang: "ar" | "en"
  green: boolean
  dark: boolean
  saveSvg: (container: HTMLElement, filename: string) => void
}

function FileExample({ initial, lang, green, dark, saveSvg }: Props & { initial: FileArt }) {
  const [kind, setKind] = useState<FileArt>(initial)
  const [name, setName] = useState("")
  const [heading, description, action] = states[kind][lang]
  const ar = lang === "ar"
  const art = <FileIllustration kind={kind} green={green} dark={dark} motion />
  const filename = `file-${kind}${green ? "-green" : ""}${dark ? "-dark" : ""}`
  const reset = ar ? "إعادة المثال" : "Reset example"
  const download = ar ? `تنزيل الرسم بصيغة SVG – ${heading}` : `Download SVG – ${heading}`

  return (
    <article className={`file-example ${kind === "upload" ? "file-example-drop" : ""}`}>
      <div className="file-tools">
        {kind !== initial && (
          <Button variant="ghost" size="icon-sm" title={reset} aria-label={reset}
            onClick={() => { setName(""); setKind(initial) }}>
            <Replay aria-hidden />
          </Button>
        )}
        <Button variant="ghost" size="sm" title={download} aria-label={download}
          onClick={e => saveSvg(e.currentTarget.closest("article")!, filename)}>
          <Download aria-hidden data-icon="inline-start" /> SVG
        </Button>
      </div>
      <div aria-live="polite" className="w-full min-w-0">
        {kind === "upload" ? (
          <FileUpload
            variant="button"
            title={heading}
            helperText={description}
            browseLabel={action}
            illustration={art}
            onDrop={files => {
              setName(files[0].name)
              setKind("success")
            }}
          />
        ) : (
          <EmptyState
            title={heading}
            description={kind === "success" && name ? <bdi>{name}</bdi> : description}
            illustration={art}
            actions={[{
              label: action,
              variant: kind === "empty" ? "default" : "secondary",
              onAction: () => setKind(states[kind].next),
            }]}
          />
        )}
      </div>
    </article>
  )
}

export function FileExamples(props: Props) {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {(Object.keys(states) as FileArt[]).map(kind => <FileExample initial={kind} key={kind} {...props} />)}
      </div>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        {props.lang === "ar"
          ? "هذه محاكاة. تبقى الملفات على جهازك."
          : "This demo simulates uploads. Files stay on your device."}
      </p>
    </>
  )
}
