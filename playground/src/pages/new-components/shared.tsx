import * as React from "react"

export function MatrixFrame({
  children,
  label,
}: {
  children: React.ReactNode
  label: string
}) {
  return (
    <section
      aria-label={label}
      className="bh-expanded-matrix rounded-md border border-border bg-card"
    >
      {children}
    </section>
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
