import * as React from "react"
import { CheckCheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import {
  ActivityFeed,
  type ActivityFeedItemProps,
} from "@/components/ui/expanded/ActivityFeed"

import type { DemoDirection } from "../types"

const copy = {
  ltr: {
    ariaLabel: "Team activity",
    caughtUp: "You are all caught up",
    groups: {
      today: "Today",
      yesterday: "Yesterday",
    },
    markAll: "Mark all as read",
    title: "Activity",
    events: {
      comment: {
        actor: "Sara Nabil",
        action: "commented on",
        caption: "Can we move the pricing review to Thursday? Finance is out until then.",
        target: "Q4 launch plan",
        time: "12 minutes ago",
      },
      invite: {
        actor: "Omar Hassan",
        action: "invited you to",
        target: "Design System workspace",
        time: "2 hours ago",
      },
      merge: {
        actor: "Lina Farouk",
        action: "merged",
        target: "Fix table header contrast",
        time: "5 hours ago",
      },
      upload: {
        actor: "Karim Adel",
        action: "uploaded 3 files to",
        target: "Brand assets",
        time: "Yesterday, 6:40 PM",
      },
      assign: {
        actor: "Mona Sayed",
        action: "assigned you to",
        target: "Onboarding checklist",
        time: "Yesterday, 11:15 AM",
      },
    },
  },
  rtl: {
    ariaLabel: "نشاط الفريق",
    caughtUp: "لقد اطلعت على كل شيء",
    groups: {
      today: "اليوم",
      yesterday: "أمس",
    },
    markAll: "تحديد الكل كمقروء",
    title: "النشاط",
    events: {
      comment: {
        actor: "سارة نبيل",
        action: "علقت على",
        caption: "هل يمكننا نقل مراجعة الأسعار إلى الخميس؟ الفريق المالي غائب حتى ذلك الحين.",
        target: "خطة إطلاق الربع الرابع",
        time: "قبل 12 دقيقة",
      },
      invite: {
        actor: "عمر حسن",
        action: "دعاك إلى",
        target: "مساحة نظام التصميم",
        time: "قبل ساعتين",
      },
      merge: {
        actor: "لينا فاروق",
        action: "دمجت",
        target: "إصلاح تباين رأس الجدول",
        time: "قبل 5 ساعات",
      },
      upload: {
        actor: "كريم عادل",
        action: "رفع 3 ملفات إلى",
        target: "أصول العلامة التجارية",
        time: "أمس، 6:40 م",
      },
      assign: {
        actor: "منى سيد",
        action: "كلفتك بمهمة",
        target: "قائمة التهيئة",
        time: "أمس، 11:15 ص",
      },
    },
  },
} as const

type EventKey = keyof (typeof copy)["ltr"]["events"]

const groups: { id: "today" | "yesterday"; events: EventKey[] }[] = [
  { id: "today", events: ["comment", "invite", "merge"] },
  { id: "yesterday", events: ["upload", "assign"] },
]

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [unread, setUnread] = React.useState<Set<EventKey>>(
    () => new Set<EventKey>(["comment", "invite", "upload"])
  )

  function toItems(events: EventKey[]): ActivityFeedItemProps[] {
    return events.map((key, index) => {
      const event = text.events[key]
      return {
        caption: "caption" in event ? event.caption : undefined,
        hasCaption: "caption" in event,
        hasStatus: unread.has(key),
        label: event.actor,
        link: event.target,
        showLine: index < events.length - 1,
        supportText: event.action,
        timestamp: event.time,
      }
    })
  }

  return (
    <CardSurface className="w-full max-w-fit p-[var(--bh-space-5xl-24)]">
      <div className="mb-[var(--bh-space-3xl-16)] flex items-center justify-between gap-[var(--bh-space-3xl-16)]">
        <h3 className="m-0 text-base font-semibold text-foreground">
          {text.title}
        </h3>
        <Button
          disabled={unread.size === 0}
          onClick={() => setUnread(new Set())}
          size="sm"
          variant="ghost"
        >
          <CheckCheckIcon aria-hidden="true" data-icon="inline-start" />
          {text.markAll}
        </Button>
      </div>

      {groups.map((group) => (
        <section className="mb-[var(--bh-space-3xl-16)]" key={group.id}>
          <h4 className="mb-[var(--bh-space-xl-12)] mt-0 text-sm font-medium text-muted-foreground">
            {text.groups[group.id]}
          </h4>
          <ActivityFeed
            ariaLabel={`${text.ariaLabel} - ${text.groups[group.id]}`}
            dir={direction}
            items={toItems(group.events)}
          />
        </section>
      ))}

      {unread.size === 0 && (
        <p className="m-0 text-center text-sm text-muted-foreground">
          {text.caughtUp}
        </p>
      )}
    </CardSurface>
  )
}
