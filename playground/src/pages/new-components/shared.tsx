import * as React from "react"

import { CardSurface } from "@/components/ui/card"

export function MatrixFrame({
  children,
  label,
}: {
  children: React.ReactNode
  label: string
}) {
  return (
    <CardSurface
      aria-label={label}
      className="bh-expanded-matrix block w-full overflow-x-auto"
      size="comfortable"
    >
      {children}
    </CardSurface>
  )
}

export function DemoCard({
  children,
  title,
}: {
  children: React.ReactNode
  title: string
}) {
  return (
    <article className="min-w-0 rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <div className="mt-4 min-w-0">{children}</div>
    </article>
  )
}
