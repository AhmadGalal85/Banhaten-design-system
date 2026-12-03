import { ArrowForward as ArrowForwardIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { UsageCard, type UsageCardItem } from "@/components/ui/usage-card"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const items: UsageCardItem[] = [
  {
    hint: "Resets Monday at 9:00",
    id: "messages",
    label: "Messages this week",
    value: 62,
    valueLabel: "62% used",
  },
  {
    hint: "Resets on 1 December",
    id: "research",
    label: "Deep research",
    max: 5,
    value: 2,
    valueLabel: "2 of 5 used",
  },
  {
    hint: "Resets on 1 December",
    id: "images",
    label: "Images",
    max: 50,
    value: 18,
    valueLabel: "18 of 50 used",
  },
]

const arabicItems: UsageCardItem[] = [
  {
    hint: "يتجدد الاثنين 9:00",
    id: "messages",
    label: "رسائل هذا الأسبوع",
    value: 62,
    valueLabel: "استُخدم 62%",
  },
  {
    hint: "يتجدد في 1 ديسمبر",
    id: "research",
    label: "بحث معمّق",
    max: 5,
    value: 2,
    valueLabel: "استُخدم 2 من 5",
  },
]

const itemsSource = `const items: UsageCardItem[] = [
  {
    hint: "Resets Monday at 9:00",
    id: "messages",
    label: "Messages this week",
    value: 62,
    valueLabel: "62% used",
  },
  {
    hint: "Resets on 1 December",
    id: "research",
    label: "Deep research",
    max: 5,
    value: 2,
    valueLabel: "2 of 5 used",
  },
  {
    hint: "Resets on 1 December",
    id: "images",
    label: "Images",
    max: 50,
    value: 18,
    valueLabel: "18 of 50 used",
  },
]`

const baseCode = `${itemsSource}

<UsageCard
  badge={
    <Badge badgeStyle="light" color="blue" size="sm">
      Pro plan
    </Badge>
  }
  footer={
    <Button size="sm" variant="ghost-primary">
      See plans
      <ArrowForwardIcon data-icon="inline-end" data-rtl-flip="true" />
    </Button>
  }
  items={items}
/>`

export function UsageCardPage() {
  return (
    <ComponentDocPage
      componentId="usage-card"
      title="Usage Card"
      description="Plan limits that reset on a date, one row per limit."
      base={{
        children: (
          <UsageCard
            badge={
              <Badge badgeStyle="light" color="blue" size="sm">
                Pro plan
              </Badge>
            }
            footer={
              <Button size="sm" variant="ghost-primary">
                See plans
                <ArrowForwardIcon data-icon="inline-end" data-rtl-flip="true" />
              </Button>
            }
            items={items}
          />
        ),
        code: baseCode,
      }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "plain",
    title: "Rows only",
    code: `${itemsSource}

<UsageCard items={items.slice(0, 2)} />`,
    children: <UsageCard items={items.slice(0, 2)} />,
  },
  {
    id: "tones",
    title: "Near a limit",
    code: `<UsageCard
  items={[
    {
      hint: "Resets Monday at 9:00",
      id: "messages",
      label: "Messages this week",
      tone: "amber",
      value: 90,
      valueLabel: "90% used",
    },
    {
      hint: "Resets on 1 December",
      id: "research",
      label: "Deep research",
      max: 5,
      tone: "red",
      value: 5,
      valueLabel: "5 of 5 used",
    },
  ]}
  title="Usage"
/>`,
    children: (
      <UsageCard
        items={[
          {
            hint: "Resets Monday at 9:00",
            id: "messages",
            label: "Messages this week",
            tone: "amber",
            value: 90,
            valueLabel: "90% used",
          },
          {
            hint: "Resets on 1 December",
            id: "research",
            label: "Deep research",
            max: 5,
            tone: "red",
            value: 5,
            valueLabel: "5 of 5 used",
          },
        ]}
        title="Usage"
      />
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl">
  <UsageCard
    badge={
      <Badge badgeStyle="light" color="blue" size="sm">
        خطة برو
      </Badge>
    }
    footer={
      <Button size="sm" variant="ghost-primary">
        عرض الخطط
        <ArrowForwardIcon data-icon="inline-end" data-rtl-flip="true" />
      </Button>
    }
    items={[
      {
        hint: "يتجدد الاثنين 9:00",
        id: "messages",
        label: "رسائل هذا الأسبوع",
        value: 62,
        valueLabel: "استُخدم 62%",
      },
      {
        hint: "يتجدد في 1 ديسمبر",
        id: "research",
        label: "بحث معمّق",
        max: 5,
        value: 2,
        valueLabel: "استُخدم 2 من 5",
      },
    ]}
    title="الاستخدام"
  />
</div>`,
    children: (
      <div dir="rtl">
        <UsageCard
          badge={
            <Badge badgeStyle="light" color="blue" size="sm">
              خطة برو
            </Badge>
          }
          footer={
            <Button size="sm" variant="ghost-primary">
              عرض الخطط
              <ArrowForwardIcon data-icon="inline-end" data-rtl-flip="true" />
            </Button>
          }
          items={arabicItems}
          title="الاستخدام"
        />
      </div>
    ),
  },
]
