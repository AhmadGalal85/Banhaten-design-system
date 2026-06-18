import * as React from "react"

import { DynamicSpinner, Spinner } from "@/components/ui/spinner"
import { ComponentPageHeader, SectionHeader } from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function SpinnerPage() {
  return (
    <section id="spinner" className="pb-8">
      <ComponentPageHeader
        title="Spinner"
        description="Composable loading indicator for buttons, inline feedback, pending states, and status regions."
      />

      <RegistryComponentDocs componentId="spinner" />

      <section className="border-b border-border py-8">
        <SectionHeader
          title="Live Examples"
          description="Spinner and DynamicSpinner inherit text color and read size from the same component CSS variable."
        />
        <div className="mt-5 grid gap-6 rounded-md border border-border bg-card p-5">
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
          </div>
          <div className="flex flex-wrap items-center gap-6">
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
            <div className="inline-flex items-center gap-2 text-sm text-muted-foreground" role="status">
              <Spinner
                className="text-current"
                style={{ "--bh-spinner-size": "18px" } as React.CSSProperties}
              />
              Loading
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-muted-foreground" role="status">
              <DynamicSpinner
                className="text-current"
                style={{ "--bh-spinner-size": "18px" } as React.CSSProperties}
              />
              Syncing
            </div>
          </div>
        </div>
      </section>
    </section>
  )
}
