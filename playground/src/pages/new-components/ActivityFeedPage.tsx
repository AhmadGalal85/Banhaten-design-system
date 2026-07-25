import {
  ActivityFeed,
  type ActivityFeedItemProps,
  type ActivityFeedItemType,
} from "@/banban-components/ActivityFeed"
import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"

const activityFeedTypes: ActivityFeedItemType[] = ["caption", "slot"]

function getActivityFeedDemoItem(
  rtl: boolean,
  type: ActivityFeedItemType = "caption"
): ActivityFeedItemProps {
  return {
    actions: [
      { label: rtl ? "تطبيق" : "Button", variant: "primary" },
      { label: rtl ? "إلغاء" : "Button", variant: "secondary" },
    ],
    caption: rtl ? "تسمية" : "Caption text",
    dir: rtl ? "rtl" : "ltr",
    label: rtl ? "ملصق" : "Label",
    link: rtl ? "رابط" : "#Link",
    slotContent: rtl ? "محتوى" : "Slot content",
    supportText: rtl ? "نص الدعم" : "Support Text",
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

const baseCode = `import { ActivityFeed } from "@/components/ui/expanded/ActivityFeed"

export function ActivityFeedBase() {
  return (
    <ActivityFeed
      ariaLabel="Activity feed"
      items={[
        {
          actions: [
            { label: "Button", variant: "primary" },
            { label: "Button", variant: "secondary" },
          ],
          caption: "Caption text",
          label: "Label",
          link: "#Link",
          supportText: "Support Text",
          timestamp: "Mar 15. 2050",
          type: "caption",
        },
      ]}
    />
  )
}`

const feedCode = `<div className="max-h-[720px] overflow-auto">
  <ActivityFeed
    ariaLabel="Activity feed"
    items={Array.from({ length: 10 }, (_, index) => ({
      actions: [
        { label: "Button", variant: "primary" },
        { label: "Button", variant: "secondary" },
      ],
      caption: "Caption text",
      hasTwoActionButtons: index % 2 === 0,
      label: "Label",
      link: "#Link",
      slotContent: "Slot content",
      supportText: "Support Text",
      timestamp: "Mar 15. 2050",
      type: index % 3 === 2 ? "slot" : "caption",
    }))}
  />
</div>`

const typesCode = `<ActivityFeed
  ariaLabel="Row types"
  items={[
    { type: "caption", caption: "Caption text", label: "Label", link: "#Link", supportText: "Support Text", timestamp: "Mar 15. 2050" },
    { type: "slot", slotContent: "Slot content", label: "Label", link: "#Link", supportText: "Support Text", timestamp: "Mar 15. 2050" },
  ]}
/>`

const actionsCode = `<ActivityFeed
  ariaLabel="Action counts"
  items={[
    { /* two buttons */ hasTwoActionButtons: true, actions: [{ label: "Button", variant: "primary" }, { label: "Button", variant: "secondary" }] },
    { /* one button  */ hasTwoActionButtons: false, actions: [{ label: "Button", variant: "primary" }] },
    { /* none        */ hasActionButtons: false },
  ]}
/>`

const statesCode = `<ActivityFeed
  ariaLabel="Row states"
  items={[
    { /* no status dot */ hasStatus: false },
    { /* no timestamp  */ hasTimestamp: false },
    { /* no link or support text */ hasLink: false, hasSupportText: false },
    { /* last row: no connector line */ showLine: false, showPaddingBottom: false },
  ]}
/>`

const linkActionCode = `<ActivityFeed
  ariaLabel="Link and disabled actions"
  items={[
    {
      actions: [
        { href: "#activity-feed", label: "Open record", variant: "primary" },
        { disabled: true, label: "Archive", variant: "secondary" },
      ],
      caption: "Caption text",
      label: "Label",
      link: "#Link",
      supportText: "Support Text",
      timestamp: "Mar 15. 2050",
    },
  ]}
/>`

const rtlCode = `<div className="max-h-[720px] overflow-auto" dir="rtl">
  <ActivityFeed
    ariaLabel="نشاط"
    dir="rtl"
    items={Array.from({ length: 10 }, (_, index) => ({
      actions: [
        { label: "تطبيق", variant: "primary" },
        { label: "إلغاء", variant: "secondary" },
      ],
      caption: "تسمية",
      dir: "rtl",
      hasTwoActionButtons: index % 2 === 0,
      label: "ملصق",
      link: "رابط",
      slotContent: "محتوى",
      supportText: "نص الدعم",
      timestamp: "Mar 15. 2050",
      type: index % 3 === 2 ? "slot" : "caption",
    }))}
  />
</div>`

export default function ActivityFeedPage() {
  return (
    <ComponentDocPage
      componentId="activity-feed"
      title="Activity Feed"
      description="Activity timeline rows with avatar indicators, connector lines, status dots, captions and slot content, timestamps, links, one or two action buttons, and RTL copy."
      base={{
        children: (
          <ActivityFeed
            ariaLabel="Activity feed"
            items={[getActivityFeedDemoItem(false)]}
          />
        ),
        code: baseCode,
        description:
          "A single caption row with the default indicator, status dot, timestamp, and two actions. Everything below adds one axis of variation to this component.",
      }}
      anatomy={{
        measureSelector: ".ds-activity-feed-item",
        options: [
          {
            id: "type",
            label: "Type",
            values: activityFeedTypes.map((type) => ({
              id: type,
              label: type,
            })),
          },
          {
            id: "actions",
            label: "Actions",
            values: [
              { id: "two", label: "two" },
              { id: "one", label: "one" },
              { id: "none", label: "none" },
            ],
          },
          {
            id: "line",
            label: "Line",
            values: [
              { id: "with", label: "with" },
              { id: "without", label: "without" },
            ],
          },
        ],
        render: (selection) => (
          <ActivityFeed
            ariaLabel="Activity feed anatomy"
            items={[
              {
                ...getActivityFeedDemoItem(
                  false,
                  selection.type as ActivityFeedItemType
                ),
                hasActionButtons: selection.actions !== "none",
                hasTwoActionButtons: selection.actions === "two",
                showLine: selection.line === "with",
              },
            ]}
          />
        ),
      }}
      alternatives={activityFeedAlternatives}
    />
  )
}

const activityFeedAlternatives: DocAlternative[] = [
  {
    id: "feed",
    title: "LTR feed",
    description:
      "Ten rows alternating caption and slot content with one and two action buttons, scrolled inside a fixed-height container.",
    code: feedCode,
    children: (
      <div className="max-h-[720px] min-w-0 overflow-auto">
        <ActivityFeed
          ariaLabel="Activity feed"
          items={getActivityFeedDemoItems(false)}
        />
      </div>
    ),
  },
  {
    id: "types",
    title: "Row types",
    description:
      "`caption` renders a bordered caption block on the raised surface; `slot` renders a dashed accent placeholder for embedded content.",
    code: typesCode,
    children: (
      <div className="min-w-0 overflow-auto">
        <ActivityFeed
          ariaLabel="Row types"
          items={activityFeedTypes.map((type) => ({
            ...getActivityFeedDemoItem(false, type),
            showLine: type !== activityFeedTypes[activityFeedTypes.length - 1],
          }))}
        />
      </div>
    ),
  },
  {
    id: "actions",
    title: "Action counts",
    description:
      "Two buttons, a single primary button, or no action row at all. Buttons render through the Banhaten Button primitive at size `sm`.",
    code: actionsCode,
    children: (
      <div className="min-w-0 overflow-auto">
        <ActivityFeed
          ariaLabel="Action counts"
          items={[
            { ...getActivityFeedDemoItem(false), hasTwoActionButtons: true },
            { ...getActivityFeedDemoItem(false), hasTwoActionButtons: false },
            {
              ...getActivityFeedDemoItem(false),
              hasActionButtons: false,
              showLine: false,
              showPaddingBottom: false,
            },
          ]}
        />
      </div>
    ),
  },
  {
    id: "states",
    title: "Row composition",
    description:
      "Status dot, timestamp, link, support text, and the connector line are each independently removable; the last row drops the line and trailing space.",
    code: statesCode,
    children: (
      <div className="min-w-0 overflow-auto">
        <ActivityFeed
          ariaLabel="Row states"
          items={[
            { ...getActivityFeedDemoItem(false), hasStatus: false },
            { ...getActivityFeedDemoItem(false), hasTimestamp: false },
            {
              ...getActivityFeedDemoItem(false),
              hasLink: false,
              hasSupportText: false,
            },
            {
              ...getActivityFeedDemoItem(false),
              showLine: false,
              showPaddingBottom: false,
            },
          ]}
        />
      </div>
    ),
  },
  {
    id: "link-actions",
    title: "Link and disabled actions",
    description:
      "An action can navigate through `href` or be disabled; the disabled action keeps its slot so the row rhythm does not shift.",
    code: linkActionCode,
    children: (
      <div className="min-w-0 overflow-auto">
        <ActivityFeed
          ariaLabel="Link and disabled actions"
          items={[
            {
              ...getActivityFeedDemoItem(false),
              actions: [
                {
                  href: "#activity-feed",
                  label: "Open record",
                  variant: "primary",
                },
                { disabled: true, label: "Archive", variant: "secondary" },
              ],
              showLine: false,
              showPaddingBottom: false,
            },
          ]}
        />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL feed",
    description:
      "Arabic copy mirrors the indicator column, caption alignment, timestamp, and action order without any per-locale overrides.",
    code: rtlCode,
    children: (
      <div className="max-h-[720px] min-w-0 overflow-auto" dir="rtl">
        <ActivityFeed
          ariaLabel="نشاط"
          dir="rtl"
          items={getActivityFeedDemoItems(true)}
        />
      </div>
    ),
  },
]
