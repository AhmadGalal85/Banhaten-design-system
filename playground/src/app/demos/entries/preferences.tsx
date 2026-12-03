import * as React from "react"
import {
  Mail as MailIcon,
  ModeComment as ModeCommentIcon,
  Notifications as NotificationsIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"
import { Checkbox, CheckboxCard } from "@/components/ui/checkbox"
import { CardSurface } from "@/components/ui/card"
import {
  Field,
  FieldControl,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import { ToggleField } from "@/components/ui/toggle"

import type { DemoDirection } from "../types"

const copy = {
  ltr: {
    channels: "Channels",
    channelItems: {
      email: ["Email", "ahmed@ahmedgalal.com"],
      push: ["Push", "On this device"],
      sms: ["SMS", "+20 100 555 0142"],
    },
    digest: "Digest frequency",
    extras: "Additional options",
    digestItems: { daily: "Daily", monthly: "Monthly", weekly: "Weekly" },
    legend: "Notification preferences",
    quiet: "Quiet hours",
    quietHelp: "Pause push and SMS after 10 PM and on Fridays.",
    save: "Save preferences",
    saved: "Preferences saved",
    scope: "Notify me about",
    scopeItems: {
      all: ["Everything", "Comments, mentions and status changes"],
      mentions: ["Mentions only", "When someone tags you directly"],
      none: ["Nothing", "Mute all project activity"],
    },
    tips: "Send me Banhaten tips and release notes",
    summary: "Weekly summary report",
    summaryHelp: "Every Sunday at 9 AM.",
  },
  rtl: {
    channels: "القنوات",
    channelItems: {
      email: ["البريد الإلكتروني", "ahmed@ahmedgalal.com"],
      push: ["الإشعارات الفورية", "على هذا الجهاز"],
      sms: ["الرسائل النصية", "+20 100 555 0142"],
    },
    digest: "تكرار الملخص",
    extras: "خيارات إضافية",
    digestItems: { daily: "يومي", monthly: "شهري", weekly: "أسبوعي" },
    legend: "تفضيلات الإشعارات",
    quiet: "ساعات الهدوء",
    quietHelp: "إيقاف الإشعارات الفورية والرسائل بعد 10 مساءً وأيام الجمعة.",
    save: "حفظ التفضيلات",
    saved: "تم حفظ التفضيلات",
    scope: "أبلغني عن",
    scopeItems: {
      all: ["كل شيء", "التعليقات والإشارات وتغييرات الحالة"],
      mentions: ["الإشارات فقط", "عندما يذكرك أحد مباشرة"],
      none: ["لا شيء", "كتم كل نشاط المشروع"],
    },
    tips: "أرسل لي نصائح بنهاتن وملاحظات الإصدار",
    summary: "تقرير الملخص الأسبوعي",
    summaryHelp: "كل يوم أحد الساعة 9 صباحاً.",
  },
} as const

const channelIcons = { email: MailIcon, push: NotificationsIcon, sms: ModeCommentIcon }

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [digest, setDigest] = React.useState("weekly")
  const [scope, setScope] = React.useState("mentions")
  const [saved, setSaved] = React.useState(false)

  return (
    <CardSurface
      className="w-full max-w-lg p-[var(--bh-space-5xl-24)]"
      dir={direction}
    >
      <FieldGroup className="w-full gap-[var(--bh-space-5xl-24)]">
        <h2 className="m-0 text-lg font-semibold text-foreground">
          {text.legend}
        </h2>

        <FieldSet>
          <FieldLegend>{text.channels}</FieldLegend>
          <div className="grid gap-[var(--bh-space-xl-12)]">
            {(Object.keys(channelIcons) as Array<keyof typeof channelIcons>).map((key) => {
              const Icon = channelIcons[key]
              return (
                <CheckboxCard
                  controlPosition="end"
                  defaultChecked={key !== "sms"}
                  description={text.channelItems[key][1]}
                  key={key}
                  label={text.channelItems[key][0]}
                  media={<Icon aria-hidden="true" />}
                  onCheckedChange={() => setSaved(false)}
                />
              )
            })}
          </div>
        </FieldSet>

        <RadioGroup
          label={text.scope}
          onValueChange={(value) => {
            setScope(value)
            setSaved(false)
          }}
          value={scope}
        >
          {(Object.keys(text.scopeItems) as Array<keyof typeof text.scopeItems>).map((key) => (
            <RadioGroupItem
              description={text.scopeItems[key][1]}
              key={key}
              label={text.scopeItems[key][0]}
              value={key}
            />
          ))}
        </RadioGroup>

        <FieldSet>
          <FieldLegend>{text.digest}</FieldLegend>
          <SegmentedControl
            aria-label={text.digest}
            dir={direction}
            onValueChange={(value) => {
              if (typeof value !== "string" || !value) return
              setDigest(value)
              setSaved(false)
            }}
            value={digest}
          >
            {Object.entries(text.digestItems).map(([value, label]) => (
              <SegmentedControlItem key={value} value={value}>
                {label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </FieldSet>

        <FieldSet>
          <FieldLegend className="sr-only">{text.extras}</FieldLegend>
          <ToggleField
            defaultChecked
            description={text.summaryHelp}
            label={text.summary}
            onCheckedChange={() => setSaved(false)}
          />
          <ToggleField
            description={text.quietHelp}
            label={text.quiet}
            onCheckedChange={() => setSaved(false)}
          />
          <Field className="flex items-center gap-[var(--bh-space-lg-10)]">
            <FieldControl>
              <Checkbox defaultChecked onCheckedChange={() => setSaved(false)} />
            </FieldControl>
            <FieldLabel>{text.tips}</FieldLabel>
          </Field>
        </FieldSet>

        <div className="flex items-center justify-end gap-[var(--bh-space-xl-12)]">
          {saved ? (
            <span className="text-muted-foreground" role="status">
              {text.saved}
            </span>
          ) : null}
          <Button onClick={() => setSaved(true)}>{text.save}</Button>
        </div>
      </FieldGroup>
    </CardSurface>
  )
}
