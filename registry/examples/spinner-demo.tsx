import type * as React from "react"

import { DynamicSpinner, Spinner } from "@/components/ui/spinner"

export function SpinnerDemo() {
  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <div className="flex flex-wrap items-center gap-[var(--bh-space-5xl-24)]">
        <Spinner
          className="text-primary"
          style={{ "--bh-spinner-size": "var(--bh-space-3xl-16)" } as React.CSSProperties}
        />
        <Spinner
          className="text-success"
          style={{ "--bh-spinner-size": "var(--bh-space-4xl-20)" } as React.CSSProperties}
        />
        <Spinner
          className="text-danger"
          style={{ "--bh-spinner-size": "var(--bh-space-5xl-24)" } as React.CSSProperties}
        />
        <DynamicSpinner
          className="text-primary"
          style={{ "--bh-spinner-size": "var(--bh-space-3xl-16)" } as React.CSSProperties}
        />
        <DynamicSpinner
          className="text-success"
          style={{ "--bh-spinner-size": "var(--bh-space-4xl-20)" } as React.CSSProperties}
        />
        <DynamicSpinner
          className="text-danger"
          style={{ "--bh-spinner-size": "var(--bh-space-5xl-24)" } as React.CSSProperties}
        />
      </div>

      <div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        <div
          className="inline-flex items-center gap-[var(--bh-space-md-8)] text-sm text-muted-foreground"
          role="status"
        >
          <Spinner
            className="text-current"
            style={{ "--bh-spinner-size": "calc(var(--bh-space-2xl-14) + var(--bh-space-xs-4))" } as React.CSSProperties}
          />
          Loading
        </div>
        <div
          className="inline-flex items-center gap-[var(--bh-space-md-8)] text-sm text-muted-foreground"
          role="status"
        >
          <DynamicSpinner
            className="text-current"
            style={{ "--bh-spinner-size": "calc(var(--bh-space-2xl-14) + var(--bh-space-xs-4))" } as React.CSSProperties}
          />
          Syncing
        </div>
      </div>
    </div>
  )
}
