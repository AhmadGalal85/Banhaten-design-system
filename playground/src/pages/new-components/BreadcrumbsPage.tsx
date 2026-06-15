import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  BreadcrumbFolderIcon,
  BreadcrumbHomeIcon,
  Breadcrumbs,
  type BreadcrumbItem,
  type BreadcrumbSeparator,
  type BreadcrumbStyle,
} from "@/banban-components/Breadcrumbs"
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

const breadcrumbItems: BreadcrumbItem[] = [
  { label: "Home", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "Design system", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "Components", href: "#" },
  { label: "Playground", current: true },
]

const longBreadcrumbItems: BreadcrumbItem[] = [
  { label: "Home", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "Workspace", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "Design System", href: "#" },
  { label: "Components", href: "#" },
  { label: "Navigation", href: "#" },
  { label: "Breadcrumbs", current: true },
]

const rtlBreadcrumbItems: BreadcrumbItem[] = [
  { label: "الرئيسية", href: "#", icon: <BreadcrumbHomeIcon /> },
  { label: "النظام", href: "#", icon: <BreadcrumbFolderIcon /> },
  { label: "المكونات", current: true },
]

const separators: BreadcrumbSeparator[] = ["slash", "chevron"]
const styles: BreadcrumbStyle[] = ["default", "raised"]

export function BreadcrumbsPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      <BreadcrumbsInspector />

      <section>
        <SectionHeader
          title="Breadcrumbs Matrix"
          description="Default, raised, overflow, icon-only, separator, and RTL breadcrumb variants."
        />
        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          <DemoCard title="Default">
            <div className="grid gap-4">
              <Breadcrumbs aria-label="Breadcrumb" items={breadcrumbItems} overflowLabel="More" />
              <Breadcrumbs aria-label="Breadcrumb" items={breadcrumbItems} overflowLabel="More" separator="chevron" />
            </div>
          </DemoCard>
          <DemoCard title="Raised">
            <div className="grid gap-4">
              <Breadcrumbs aria-label="Breadcrumb" items={breadcrumbItems} overflowLabel="More" separator="chevron" style="raised" />
              <Breadcrumbs aria-label="Breadcrumb" iconOnly items={breadcrumbItems} overflowLabel="More" separator="chevron" style="raised" />
            </div>
          </DemoCard>
          <DemoCard title="Overflow">
            <Breadcrumbs aria-label="Breadcrumb" maxItems={4} items={longBreadcrumbItems} overflowLabel="More" separator="chevron" style="raised" />
          </DemoCard>
          <DemoCard title="RTL">
            <Breadcrumbs aria-label={"\u0627\u0644\u0645\u0633\u0627\u0631"} dir="rtl" items={rtlBreadcrumbItems} overflowLabel={"\u0627\u0644\u0645\u0632\u064a\u062f"} separator="chevron" style="raised" />
          </DemoCard>
        </div>
      </section>
    </div>
  )
}

function BreadcrumbsInspector() {
  const [separator, setSeparator] = React.useState<BreadcrumbSeparator>("slash")
  const [surfaceStyle, setSurfaceStyle] = React.useState<BreadcrumbStyle>("default")
  const [iconOnly, setIconOnly] = React.useState(false)
  const [rtl, setRtl] = React.useState(false)
  const [collapsed, setCollapsed] = React.useState(false)
  const [zoom, setZoom] = React.useState(1.6)

  return (
    <ComponentInspector
      id="breadcrumbs-inspector"
      description="Inspect one Breadcrumbs instance with separator, surface, icon-only, overflow, and direction controls."
      canvasTitle="Breadcrumbs Canvas"
      canvasSummary={`${surfaceStyle} / ${separator} / ${rtl ? "RTL" : "LTR"} / ${iconOnly ? "icon only" : "text"}`}
      selectedNode="Breadcrumbs"
      controls={
        <>
          <ControlGroup label="Separator">
            {separators.map((item) => (
              <Button
                key={item}
                type="button"
                variant={separator === item ? "default" : "outline"}
                size="sm"
                onClick={() => setSeparator(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Style">
            {styles.map((item) => (
              <Button
                key={item}
                type="button"
                variant={surfaceStyle === item ? "default" : "outline"}
                size="sm"
                onClick={() => setSurfaceStyle(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Options">
            <Button
              type="button"
              variant={iconOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setIconOnly((value) => !value)}
            >
              Icons
            </Button>
            <Button
              type="button"
              variant={collapsed ? "default" : "outline"}
              size="sm"
              onClick={() => setCollapsed((value) => !value)}
            >
              Overflow
            </Button>
            <Button
              type="button"
              variant={rtl ? "default" : "outline"}
              size="sm"
              onClick={() => setRtl((value) => !value)}
            >
              RTL
            </Button>
          </ControlGroup>
          <ZoomControl value={zoom} onChange={setZoom} min={1} max={3} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Separator", separator],
                ["Style", surfaceStyle],
                ["Direction", rtl ? "RTL" : "LTR"],
                ["Icon-only", iconOnly ? "Shown" : "Off"],
                ["Max items", collapsed ? "4" : "All"],
              ]}
            />
          </PropertySection>
          <PropertySection title="Structure">
            <InspectorPropertyRows
              rows={[
                ["Role", "navigation"],
                ["List", "Ordered"],
                ["Current page", "aria-current"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage zoom={zoom} baseWidth={680} baseHeight={96} direction={rtl ? "rtl" : "ltr"}>
        <div className="w-[620px]">
          <Breadcrumbs
            aria-label={rtl ? "\u0627\u0644\u0645\u0633\u0627\u0631" : "Breadcrumb"}
            dir={rtl ? "rtl" : "ltr"}
            iconOnly={iconOnly}
            items={rtl ? rtlBreadcrumbItems : collapsed ? longBreadcrumbItems : breadcrumbItems}
            maxItems={collapsed ? 4 : undefined}
            overflowLabel={rtl ? "\u0627\u0644\u0645\u0632\u064a\u062f" : "More"}
            separator={separator}
            style={surfaceStyle}
          />
        </div>
      </ZoomStage>
    </ComponentInspector>
  )
}
