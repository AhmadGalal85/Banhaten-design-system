import type * as React from "react"

import { DynamicSpinner, Spinner } from "@/components/ui/spinner"

export function SpinnerDemo() {
  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center gap-6">
        <Spinner
          className="text-primary"
          style={{ "--bh-spinner-size": "16px" } as React.CSSProperties}
        />
        <Spinner
          className="text-success"
          style={{ "--bh-spinner-size": "20px" } as React.CSSProperties}
        />
        <Spinner
          className="text-danger"
          style={{ "--bh-spinner-size": "24px" } as React.CSSProperties}
        />
        <DynamicSpinner
          className="text-primary"
          style={{ "--bh-spinner-size": "16px" } as React.CSSProperties}
        />
        <DynamicSpinner
          className="text-success"
          style={{ "--bh-spinner-size": "20px" } as React.CSSProperties}
        />
        <DynamicSpinner
          className="text-danger"
          style={{ "--bh-spinner-size": "24px" } as React.CSSProperties}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div
          className="inline-flex items-center gap-2 text-sm text-muted-foreground"
          role="status"
        >
          <Spinner
            className="text-current"
            style={{ "--bh-spinner-size": "18px" } as React.CSSProperties}
          />
          Loading
        </div>
        <div
          className="inline-flex items-center gap-2 text-sm text-muted-foreground"
          role="status"
        >
          <DynamicSpinner
            className="text-current"
            style={{ "--bh-spinner-size": "18px" } as React.CSSProperties}
          />
          Syncing
        </div>
      </div>
    </div>
  )
}
