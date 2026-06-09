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
            <PageHeader />
          </DemoCard>
          <DemoCard title="Compact without tabs">
            <PageHeader
              tabs={false}
              actions={[{ label: "Export" }, { label: "Share" }]}
              title="Workspace"
              metaInfo="12 members"
            />
          </DemoCard>
          <DemoCard title="RTL page header">
            <PageHeader
              dir="rtl"
              title="عنوان القسم"
              description="وصف القسم"
              metaInfo="معلومات"
            />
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
                ["Title", dir === "rtl" ? "عنوان القسم" : "Section Title"],
                ["Meta", dir === "rtl" ? "معلومات" : "Meta info"],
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
            actions={showActions ? undefined : false}
            breadcrumbs={showBreadcrumbs ? undefined : false}
            description={dir === "rtl" ? "وصف القسم" : "Section description"}
            dir={dir}
            icon={showIcon ? undefined : false}
            metaInfo={dir === "rtl" ? "معلومات" : "Meta info"}
            tabs={showTabs ? undefined : false}
            title={dir === "rtl" ? "عنوان القسم" : "Section Title"}
          />
        </div>
      </ZoomStage>
    </ComponentInspector>
  )
}
