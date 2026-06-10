import * as React from "react"

import { Button } from "@/components/ui/button"
import { PageHeader } from "@/banban-components/PageHeader"
import {
  ComponentInspector,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  ZoomControl,
  ZoomStage,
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

export function PageHeaderPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      <PageHeaderInspector />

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

function PageHeaderInspector() {
  const [dir, setDir] = React.useState<"ltr" | "rtl">("ltr")
  const [showBreadcrumbs, setShowBreadcrumbs] = React.useState(true)
  const [showActions, setShowActions] = React.useState(true)
  const [showTabs, setShowTabs] = React.useState(true)
  const [showIcon, setShowIcon] = React.useState(true)
  const [zoom, setZoom] = React.useState(0.85)
  const demoProps = getPageHeaderDemoProps(dir)

  return (
    <ComponentInspector
      id="page-header-inspector"
      description="Inspect one Page Header with breadcrumbs, icon, actions, tabs, metadata, and direction controls."
      canvasTitle="Page Header Canvas"
      canvasSummary={`${dir.toUpperCase()} / ${showBreadcrumbs ? "breadcrumbs" : "no breadcrumbs"} / ${showActions ? "actions" : "no actions"} / ${showTabs ? "tabs" : "no tabs"}`}
      selectedNode="Page Header"
      controls={
        <>
          <ControlGroup label="Direction">
            {(["ltr", "rtl"] as const).map((item) => (
              <Button
                key={item}
                type="button"
                variant={dir === item ? "default" : "outline"}
                size="sm"
                onClick={() => setDir(item)}
              >
                {item.toUpperCase()}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Composition">
            <Button
              type="button"
              variant={showBreadcrumbs ? "default" : "outline"}
              size="sm"
              onClick={() => setShowBreadcrumbs((value) => !value)}
            >
              Breadcrumbs
            </Button>
            <Button
              type="button"
              variant={showActions ? "default" : "outline"}
              size="sm"
              onClick={() => setShowActions((value) => !value)}
            >
              Actions
            </Button>
            <Button
              type="button"
              variant={showTabs ? "default" : "outline"}
              size="sm"
              onClick={() => setShowTabs((value) => !value)}
            >
              Tabs
            </Button>
            <Button
              type="button"
              variant={showIcon ? "default" : "outline"}
              size="sm"
              onClick={() => setShowIcon((value) => !value)}
            >
              Icon
            </Button>
          </ControlGroup>
          <ZoomControl value={zoom} onChange={setZoom} min={0.5} max={1.5} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Direction", dir.toUpperCase()],
                ["Title", demoProps.title ?? ""],
                ["Meta", demoProps.metaInfo ?? ""],
              ]}
            />
          </PropertySection>
          <PropertySection title="Composition">
            <InspectorPropertyRows
              rows={[
                ["Breadcrumbs", showBreadcrumbs ? "Shown" : "Hidden"],
                ["Actions", showActions ? "Shown" : "Hidden"],
                ["Tabs", showTabs ? "Shown" : "Hidden"],
                ["Icon", showIcon ? "Shown" : "Hidden"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage zoom={zoom} baseWidth={1040} baseHeight={260} direction={dir}>
        <div className="w-[980px] rounded-md bg-background p-4">
          <PageHeader
            actions={showActions ? demoProps.actions : false}
            breadcrumbLabel={demoProps.breadcrumbLabel}
            breadcrumbs={showBreadcrumbs ? demoProps.breadcrumbs : false}
            description={demoProps.description}
            dir={dir}
            icon={showIcon ? undefined : false}
            metaInfo={demoProps.metaInfo}
            tabs={showTabs ? demoProps.tabs : false}
            title={demoProps.title}
          />
        </div>
      </ZoomStage>
    </ComponentInspector>
  )
}
