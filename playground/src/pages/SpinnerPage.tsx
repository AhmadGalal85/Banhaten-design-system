import * as React from "react"

import { Spinner } from "@/components/ui/spinner"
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
          description="Spinner inherits text color and reads its size from the component CSS variable."
        />
        <div className="mt-5 flex flex-wrap items-center gap-6 rounded-md border border-border bg-card p-5">
          <Spinner
            className="text-primary"
            style={{ "--bh-spinner-size": "16px" } as React.CSSProperties}
          />
          <Spinner
            className="text-success"
            style={{ "--bh-spinner-size": "20px" } as React.CSSProperties}
          />
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground" role="status">
            <Spinner
              className="text-current"
              style={{ "--bh-spinner-size": "18px" } as React.CSSProperties}
            />
            Loading
          </div>
        </div>
      </section>
    </section>
  )
}
