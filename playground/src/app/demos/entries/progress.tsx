import * as React from "react"
import {
  Draft as DraftIcon,
  RotateRight as RotateRightIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

import type { DemoDirection } from "../types"

type FileState = "done" | "uploading" | "queued" | "failed"

type UploadFile = {
  id: string
  name: string
  progress: number
  size: string
  state: FileState
}

const initialFiles: UploadFile[] = [
  { id: "spec", name: "clinics-spec-v3.pdf", progress: 100, size: "4.2 MB", state: "done" },
  { id: "video", name: "booking-tour.mp4", progress: 62, size: "48.6 MB", state: "uploading" },
  { id: "assets", name: "clinics-icons.zip", progress: 0, size: "12.1 MB", state: "queued" },
  { id: "export", name: "visits-export.csv", progress: 0, size: "860 KB", state: "failed" },
]

const stateColor = {
  done: "green",
  failed: "danger",
  queued: "neutral",
  uploading: "blue",
} as const

const copy = {
  ltr: {
    failedHint: "Network error. Check your connection and try again.",
    overall: "Overall progress",
    retry: "Retry",
    retryFile: "Retry upload of",
    states: { done: "Uploaded", failed: "Failed", queued: "Queued", uploading: "Uploading" },
    summary: (done: number, total: number, failed: number) =>
      `${done} of ${total} files uploaded · ${failed} failed`,
    title: "Upload queue",
  },
  rtl: {
    failedHint: "خطأ في الشبكة. تحقق من اتصالك وحاول مرة أخرى.",
    overall: "التقدم الإجمالي",
    retry: "إعادة المحاولة",
    retryFile: "إعادة رفع الملف",
    states: { done: "تم الرفع", failed: "فشل", queued: "في الانتظار", uploading: "جارٍ الرفع" },
    summary: (done: number, total: number, failed: number) =>
      `تم رفع ${done} من ${total} ملفات · فشل ${failed}`,
    title: "قائمة الرفع",
  },
} as const

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [files, setFiles] = React.useState(initialFiles)

  const total = files.length
  const done = files.filter((file) => file.state === "done").length
  const failed = files.filter((file) => file.state === "failed").length
  const overall = Math.round(
    files.reduce((sum, file) => sum + file.progress, 0) / total
  )

  function retry(id: string) {
    setFiles((current) =>
      current.map((file) =>
        file.id === id ? { ...file, progress: 0, state: "queued" } : file
      )
    )
  }

  return (
    <CardSurface
      className="flex w-full max-w-md flex-col gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-5xl-24)]"
      dir={direction}
    >
      <h3 className="m-0 text-base font-semibold text-foreground">{text.title}</h3>
      <Progress
        helperText={text.summary(done, total, failed)}
        label={text.overall}
        value={overall}
      />
      <ul className="m-0 flex list-none flex-col gap-[var(--bh-space-3xl-16)] border-t border-border p-0 pt-[var(--bh-space-3xl-16)]">
        {files.map((file) => (
          <li className="flex flex-col gap-[var(--bh-space-md-8)]" key={file.id}>
            <div className="flex items-center gap-[var(--bh-space-xl-12)]">
              <DraftIcon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="m-0 truncate text-sm font-medium text-foreground" dir="ltr">
                  {file.name}
                </p>
                <p className="m-0 text-xs text-muted-foreground" dir="ltr">
                  {file.size}
                </p>
              </div>
              <Badge color={stateColor[file.state]}>{text.states[file.state]}</Badge>
              {file.state === "failed" ? (
                <Button
                  aria-label={`${text.retryFile} ${file.name}`}
                  onClick={() => retry(file.id)}
                  size="sm"
                  variant="outline"
                >
                  <RotateRightIcon aria-hidden="true" data-icon="inline-start" />
                  {text.retry}
                </Button>
              ) : null}
            </div>
            {file.state === "uploading" ? (
              <Progress aria-label={file.name} size="sm" value={file.progress} />
            ) : null}
            {file.state === "failed" ? (
              <p className="m-0 text-xs text-destructive">{text.failedHint}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </CardSurface>
  )
}
