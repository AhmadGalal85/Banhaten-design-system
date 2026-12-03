import * as React from "react"
import { DoneAll as DoneAllIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import {
  ActivityFeed,
  type ActivityFeedItemProps,
} from "@/components/ui/expanded/ActivityFeed"

import { castPortrait } from "../../../lib/portraits"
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
        actor: "Salma Nabil",
        action: "commented on",
        caption: "Count me in. Can we leave by 1:30?",
        target: "Team lunch poll",
        time: "12 minutes ago",
      },
      invite: {
        actor: "Naguib Fawzy",
        action: "invited you to",
        target: "Friday team outing",
        time: "2 hours ago",
      },
      merge: {
        actor: "Zeina Farouk",
        action: "published",
        target: "Spring sale post",
        time: "5 hours ago",
      },
      upload: {
        actor: "Malek Adel",
        action: "uploaded 3 files to",
        target: "Clinic booking app",
        time: "Yesterday, 6:40 PM",
      },
      assign: {
        actor: "Laila Mansour",
        action: "assigned you to",
        target: "Holiday rota",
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
        actor: "سلمى نبيل",
        action: "علقت على",
        caption: "أنا معكم. هل نخرج في 1:30؟",
        target: "تصويت غداء الفريق",
        time: "قبل 12 دقيقة",
      },
      invite: {
        actor: "نجيب فوزي",
        action: "دعاك إلى",
        target: "رحلة الفريق يوم الجمعة",
        time: "قبل ساعتين",
      },
      merge: {
        actor: "زينة فاروق",
        action: "نشرت",
        target: "منشور تخفيضات الربيع",
        time: "قبل 5 ساعات",
      },
      upload: {
        actor: "مالك عادل",
        action: "رفع 3 ملفات إلى",
        target: "تطبيق حجز العيادة",
        time: "أمس، 6:40 م",
      },
      assign: {
        actor: "ليلى منصور",
        action: "أضافتك إلى",
        target: "جدول مناوبة العيد",
        time: "أمس، 11:15 ص",
      },
    },
  },
} as const

type EventKey = keyof (typeof copy)["ltr"]["events"]

// Each actor keeps one portrait that matches them in both directions.
const actorPortraits: Record<EventKey, string> = {
  comment: castPortrait("Salma Nabil"),
  invite: castPortrait("Naguib Fawzy"),
  merge: castPortrait("Zeina Farouk"),
  upload: castPortrait("Malek Adel"),
  assign: castPortrait("Laila Mansour"),
}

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
        avatarSrc: actorPortraits[key],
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
          size="md"
          variant="ghost"
        >
          <DoneAllIcon aria-hidden="true" data-icon="inline-start" />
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
