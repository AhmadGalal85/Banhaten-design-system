import * as React from "react"

import { SectionHeader } from "../../playground/shared"

/** One component's cases, anchored for the Lab navigation. */
export function Section({
  children,
  description,
  id,
  title,
}: {
  children: React.ReactNode
  description: string
  id: string
  title: string
}) {
  return (
    <section className="grid gap-6" data-lab-section={id} id={id}>
      <SectionHeader description={description} id={`${id}-title`} title={title} />
      <div className="grid gap-8">{children}</div>
    </section>
  )
}

/** A scenario with a note on what to judge by eye. */
export function Case({
  children,
  dir,
  id,
  note,
  title,
}: {
  children: React.ReactNode
  dir?: "rtl" | "ltr"
  id: string
  note?: string
  title: string
}) {
  return (
    <div className="grid gap-3" data-lab-case={id}>
      <div className="grid gap-0.5">
        <h3 className="text-sm font-medium">{title}</h3>
        {note ? <p className="text-xs text-muted-foreground">{note}</p> : null}
      </div>
      <div className="rounded-xl border border-border bg-background p-5" dir={dir}>
        {children}
      </div>
    </div>
  )
}

/** Callback log, so a case shows what its component reported. */
export function Log({ entries }: { entries: string[] }) {
  return (
    <pre
      className="m-0 mt-3 max-h-40 overflow-auto rounded-md bg-muted p-3 font-mono text-xs"
      data-lab-log=""
      dir="ltr"
    >
      {entries.length ? entries.join("\n") : "(no events yet)"}
    </pre>
  )
}

export function useLog() {
  const [entries, setEntries] = React.useState<string[]>([])
  const log = React.useCallback((entry: string) => {
    setEntries((current) => [...current, `${new Date().toISOString().slice(11, 19)} ${entry}`])
  }, [])
  return { entries, log }
}
