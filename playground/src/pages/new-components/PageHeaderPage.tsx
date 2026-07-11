import * as React from "react"

import { Button } from "@/components/ui/button"
import { PageHeader } from "@/banban-components/PageHeader"
import {
  PropertySection,
  SectionHeader,
} from "../../playground/shared"
import { DemoCard } from "./shared"

function getPageHeaderDemoProps(dir: "ltr" | "rtl"): React.ComponentProps<typeof PageHeader> {
  const rtl = dir === "rtl"

  return {
    actions: rtl
      ? [
          { label: "\u062a\u0635\u062f\u064a\u0631" },
          { label: "\u0645\u0634\u0627\u0631\u0643\u0629" },
        ]
      : [{ label: "Export" }, { label: "Share" }],
    breadcrumbLabel: rtl ? "\u0645\u0633\u0627\u0631 \u0627\u0644\u062a\u0646\u0642\u0644" : "Breadcrumb",
    breadcrumbs: rtl
      ? [
          { label: "\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629" },
          { label: "\u0627\u0644\u0646\u0638\u0627\u0645" },
          { label: "\u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062a", current: true },
        ]
      : [
          { label: "Home" },
          { label: "Design system" },
          { label: "Components", current: true },
        ],
    description: rtl ? "\u0648\u0635\u0641 \u0627\u0644\u0642\u0633\u0645" : "Section description",
    dir,
    metaInfo: rtl ? "\u0645\u0639\u0644\u0648\u0645\u0627\u062a" : "Meta info",
    tabs: {
      ariaLabel: rtl ? "\u0623\u0642\u0633\u0627\u0645 \u0627\u0644\u0635\u0641\u062d\u0629" : "Page sections",
      items: rtl
        ? ["\u0646\u0638\u0631\u0629", "\u062a\u0641\u0627\u0635\u064a\u0644", "\u0625\u0639\u062f\u0627\u062f\u0627\u062a"]
        : ["Overview", "Details", "Settings"],
    },
    title: rtl ? "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0642\u0633\u0645" : "Section Title",
  }
}

export default function PageHeaderPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      
      <section>
        <SectionHeader
          title="Page Header Examples"
          description="Page hierarchy, title metadata, description copy, actions, breadcrumbs, local tabs, and RTL direction."
        />
        <div className="mt-5 grid gap-5">
          <DemoCard title="Default page header">
            <PageHeader {...getPageHeaderDemoProps("ltr")} />
          </DemoCard>
          <DemoCard title="Compact without tabs">
            <PageHeader
              {...getPageHeaderDemoProps("ltr")}
              tabs={false}
              actions={[{ label: "Export" }, { label: "Share" }]}
              title="Workspace"
              metaInfo="12 members"
            />
          </DemoCard>
          <DemoCard title="RTL page header">
            <PageHeader {...getPageHeaderDemoProps("rtl")} />
          </DemoCard>
        </div>
      </section>
    </div>
  )
}
