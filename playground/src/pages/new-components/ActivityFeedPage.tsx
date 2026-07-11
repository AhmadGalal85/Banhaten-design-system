import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  ActivityFeed,
  ActivityFeedItem,
  type ActivityFeedItemProps,
  type ActivityFeedItemType,
} from "@/banban-components/ActivityFeed"
import {
  PropertySection,
  SectionHeader,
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

export default function ActivityFeedPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      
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
