import * as React from "react"

import { Button } from "@/components/ui/button"
import { Tabs, type TabsSize, type TabsVariant } from "@/banban-components/Tabs"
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

const tabVariants: TabsVariant[] = ["underline", "segment", "rounded"]
const tabSizes: TabsSize[] = ["md", "sm", "xs"]

export function TabsPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      <TabsInspector />

      <section>
        <SectionHeader
          title="Tabs Matrix"
          description="Underline, segmented, and rounded tab treatments across size, width, and direction variants."
        />
        <div className="mt-5 grid gap-5">
          {tabVariants.map((variant) => (
            <DemoCard key={variant} title={`${variant} variants`}>
              <div className="grid gap-4">
                {tabSizes.map((size) => (
                  <div key={`${variant}-${size}`} className="grid gap-3">
                    <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
                      {size}
                    </p>
                    <p className="text-xs font-medium text-muted-foreground">
                      LTR / hug
                    </p>
                    <Tabs
                      ariaLabel={`${variant} ${size} tabs`}
                      items={["Overview", "Orders", "Customers", "Billing", "Settings"]}
                      size={size}
                      variant={variant}
                    />
                    <p className="text-xs font-medium text-muted-foreground">
                      RTL / full width
                    </p>
                    <Tabs
                      ariaLabel={`${variant} ${size} full-width RTL tabs`}
                      dir="rtl"
                      fullWidth
                      items={["Item", "Item", "Item", "Item"]}
                      size={size}
                      variant={variant}
                    />
                  </div>
                ))}
              </div>
            </DemoCard>
          ))}
        </div>
      </section>
    </div>
  )
}

function TabsInspector() {
  const [variant, setVariant] = React.useState<TabsVariant>("underline")
  const [size, setSize] = React.useState<TabsSize>("md")
  const [rtl, setRtl] = React.useState(false)
  const [fullWidth, setFullWidth] = React.useState(false)
  const [activeIndex, setActiveIndex] = React.useState(1)
  const [zoom, setZoom] = React.useState(1.4)
  const items = ["Overview", "Orders", "Customers", "Billing", "Settings"]

  return (
    <ComponentInspector
      id="tabs-inspector"
      description="Inspect one Tabs instance with variant, size, width behavior, active item, and direction controls."
      canvasTitle="Tabs Canvas"
      canvasSummary={`${variant} / ${size} / ${fullWidth ? "full width" : "hug"} / ${rtl ? "RTL" : "LTR"}`}
      selectedNode="Tabs"
      controls={
        <>
          <ControlGroup label="Variant">
            {tabVariants.map((item) => (
              <Button
                key={item}
                type="button"
                variant={variant === item ? "default" : "outline"}
                size="sm"
                onClick={() => setVariant(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Size">
            {tabSizes.map((item) => (
              <Button
                key={item}
                type="button"
                variant={size === item ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Width">
            {[false, true].map((item) => (
              <Button
                key={String(item)}
                type="button"
                variant={fullWidth === item ? "default" : "outline"}
                size="sm"
                onClick={() => setFullWidth(item)}
              >
                {item ? "Full" : "Hug"}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Direction">
            {[false, true].map((item) => (
              <Button
                key={String(item)}
                type="button"
                variant={rtl === item ? "default" : "outline"}
                size="sm"
                onClick={() => setRtl(item)}
              >
                {item ? "RTL" : "LTR"}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Active">
            {items.slice(0, 4).map((item, index) => (
              <Button
                key={item}
                type="button"
                variant={activeIndex === index ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveIndex(index)}
              >
                {index + 1}
              </Button>
            ))}
          </ControlGroup>
          <ZoomControl value={zoom} onChange={setZoom} min={1} max={3} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Variant", variant],
                ["Size", size],
                ["Width", fullWidth ? "Full width" : "Hug content"],
                ["Direction", rtl ? "RTL" : "LTR"],
                ["Active item", items[activeIndex] || "-"],
              ]}
            />
          </PropertySection>
          <PropertySection title="Structure">
            <InspectorPropertyRows
              rows={[
                ["Role", "tablist"],
                ["Items", String(items.length)],
                ["Selected index", String(activeIndex)],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage zoom={zoom} baseWidth={620} baseHeight={96} direction={rtl ? "rtl" : "ltr"}>
        <div className={fullWidth ? "w-[560px]" : "w-max"}>
          <Tabs
            activeIndex={activeIndex}
            ariaLabel="Inspectable tabs"
            fullWidth={fullWidth}
            items={items}
            onActiveIndexChange={setActiveIndex}
            dir={rtl ? "rtl" : "ltr"}
            size={size}
            variant={variant}
          />
        </div>
      </ZoomStage>
    </ComponentInspector>
  )
}
