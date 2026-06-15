import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  ActivityFeed,
  ActivityFeedItem,
  type ActivityFeedItemProps,
  type ActivityFeedItemType,
} from "@/banban-components/ActivityFeed"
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

const activityFeedTypes: ActivityFeedItemType[] = ["caption", "slot"]

function getActivityFeedDemoItem(
  rtl: boolean,
  type: ActivityFeedItemType = "caption"
): ActivityFeedItemProps {
  return {
    actions: [
      { label: rtl ? "\u062a\u0637\u0628\u064a\u0642" : "Button", variant: "primary" },
      { label: rtl ? "\u0625\u0644\u063a\u0627\u0621" : "Button", variant: "secondary" },
    ],
    caption: rtl ? "\u062a\u0633\u0645\u064a\u0629" : "Caption text",
    dir: rtl ? "rtl" : "ltr",
    label: rtl ? "\u0645\u0644\u0635\u0642" : "Label",
    link: rtl ? "\u0631\u0627\u0628\u0637" : "#Link",
    slotContent: rtl ? "\u0645\u062d\u062a\u0648\u0649" : "Slot content",
    supportText: rtl ? "\u0646\u0635 \u0627\u0644\u062f\u0639\u0645" : "Support Text",
    timestamp: "Mar 15. 2050",
    type,
  }
}

function getActivityFeedDemoItems(rtl: boolean): ActivityFeedItemProps[] {
  return Array.from({ length: 10 }, (_, index) => ({
    ...getActivityFeedDemoItem(rtl, index % 3 === 2 ? "slot" : "caption"),
    hasTwoActionButtons: index % 2 === 0,
  }))
}

export function ActivityFeedPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      <ActivityFeedInspector />

      <section>
        <SectionHeader
          title="Activity Feed Examples"
          description="Activity timeline rows with avatars, status dots, captions, actions, slot content, and RTL support."
        />
        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          <DemoCard title="LTR feed">
            <div className="max-h-[720px] overflow-auto">
              <ActivityFeed
                ariaLabel="Activity feed"
                items={getActivityFeedDemoItems(false)}
              />
            </div>
          </DemoCard>
          <DemoCard title="RTL feed">
            <div className="max-h-[720px] overflow-auto" dir="rtl">
              <ActivityFeed
                ariaLabel={"\u0646\u0634\u0627\u0637"}
                dir="rtl"
                items={getActivityFeedDemoItems(true)}
              />
            </div>
          </DemoCard>
        </div>
      </section>
    </div>
  )
}

function ActivityFeedInspector() {
  const [type, setType] = React.useState<ActivityFeedItemType>("caption")
  const [rtl, setRtl] = React.useState(false)
  const [hasActions, setHasActions] = React.useState(true)
  const [hasStatus, setHasStatus] = React.useState(true)
  const [hasTimestamp, setHasTimestamp] = React.useState(true)
  const [zoom, setZoom] = React.useState(1.3)

  return (
    <ComponentInspector
      id="activity-feed-inspector"
      description="Inspect one Activity Feed item with row type, actions, timestamp, status, and direction controls."
      canvasTitle="Activity Feed Canvas"
      canvasSummary={`${type} / ${rtl ? "RTL" : "LTR"} / ${hasActions ? "actions" : "no actions"} / ${hasTimestamp ? "timestamp" : "no timestamp"}`}
      selectedNode="Activity Feed Item"
      controls={
        <>
          <ControlGroup label="Type">
            {activityFeedTypes.map((item) => (
              <Button
                key={item}
                type="button"
                variant={type === item ? "default" : "outline"}
                size="sm"
                onClick={() => setType(item)}
              >
                {item}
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
          <ControlGroup label="Composition">
            <Button
              type="button"
              variant={hasActions ? "default" : "outline"}
              size="sm"
              onClick={() => setHasActions((value) => !value)}
            >
              Actions
            </Button>
            <Button
              type="button"
              variant={hasStatus ? "default" : "outline"}
              size="sm"
              onClick={() => setHasStatus((value) => !value)}
            >
              Status
            </Button>
            <Button
              type="button"
              variant={hasTimestamp ? "default" : "outline"}
              size="sm"
              onClick={() => setHasTimestamp((value) => !value)}
            >
              Timestamp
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
                ["Type", type],
                ["Direction", rtl ? "RTL" : "LTR"],
                ["Actions", hasActions ? "Shown" : "Hidden"],
                ["Status", hasStatus ? "Shown" : "Hidden"],
                ["Timestamp", hasTimestamp ? "Shown" : "Hidden"],
              ]}
            />
          </PropertySection>
          <PropertySection title="Structure">
            <InspectorPropertyRows
              rows={[
                ["Avatar", "Shown"],
                ["Line", "Shown"],
                ["Content", type === "slot" ? "Slot content" : "Caption"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage zoom={zoom} baseWidth={680} baseHeight={250} direction={rtl ? "rtl" : "ltr"}>
        <div className="w-[620px]">
          <ActivityFeedItem
            {...getActivityFeedDemoItem(rtl, type)}
            hasActionButtons={hasActions}
            hasStatus={hasStatus}
            hasTimestamp={hasTimestamp}
            type={type}
          />
        </div>
      </ZoomStage>
    </ComponentInspector>
  )
}
