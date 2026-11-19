import {
  ActivityFeed,
  type ActivityFeedItemProps,
  type ActivityFeedItemType,
} from "@/banban-components/ActivityFeed"
import { castPortrait, castPortraitPath } from "../../lib/portraits"
import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"

const activityFeedTypes: ActivityFeedItemType[] = ["caption", "slot"]

// Ahmed Galal's row, used by the base and the anatomy. The feed's default
// avatar is his portrait, so these rows need no avatarSrc.
function getActivityFeedDemoItem(
  rtl: boolean,
  type: ActivityFeedItemType = "caption"
): ActivityFeedItemProps {
  return {
    actions: [
      { label: rtl ? "تعليق" : "Comment", variant: "primary" },
      { label: rtl ? "إخفاء" : "Dismiss", variant: "secondary" },
    ],
    caption: rtl ? "تصميم المنتج" : "Product design",
    dir: rtl ? "rtl" : "ltr",
    label: rtl ? "أحمد جلال" : "Ahmed Galal",
    link: rtl ? "#تطبيق_العيادة" : "#clinic-app",
    slotContent: rtl ? "معاينة التصميم" : "Design preview",
    supportText: rtl ? "شارك تصميمات" : "shared designs",
    timestamp: rtl ? "5 أكتوبر 2026" : "Oct 5, 2026",
    type,
  }
}

const baseCode = `import { ActivityFeed } from "@/components/ui/expanded/ActivityFeed"

export function ActivityFeedBase() {
  return (
    <ActivityFeed
      ariaLabel="Activity feed"
      items={[
        {
          actions: [
            { label: "Comment", variant: "primary" },
            { label: "Dismiss", variant: "secondary" },
          ],
          caption: "Product design",
          label: "Ahmed Galal",
          link: "#clinic-app",
          supportText: "shared designs",
          timestamp: "Oct 5, 2026",
          type: "caption",
        },
      ]}
    />
  )
}`

export default function ActivityFeedPage() {
  return (
    <ComponentDocPage
      componentId="activity-feed"
      title="Activity Feed"
      description="A timeline of who did what and when, with optional actions on each entry."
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

/* ------------------------------------------------------------------ */
/* One-row examples                                                    */
/* ------------------------------------------------------------------ */

const designPreview = new URL("../../assets/images/art-04.jpg", import.meta.url)
  .href

// Ahmed's row as plain props, so every one-row example spreads it and adds the
// single prop it shows.
const designRow: ActivityFeedItemProps = {
  actions: [
    { label: "Comment", variant: "primary" },
    { label: "Dismiss", variant: "secondary" },
  ],
  caption: "Product design",
  label: "Ahmed Galal",
  link: "#clinic-app",
  supportText: "shared designs",
  timestamp: "Oct 5, 2026",
}

const designRowActionsCode = `      actions: [
        { label: "Comment", variant: "primary" },
        { label: "Dismiss", variant: "secondary" },
      ],`

const designRowTextCode = `      label: "Ahmed Galal",
      link: "#clinic-app",
      supportText: "shared designs",
      timestamp: "Oct 5, 2026",`

// Writes the code for one of Ahmed's rows plus the lines an example adds.
function designRowCode({
  actions = designRowActionsCode,
  caption = true,
  extra = "",
  prelude = "",
}: {
  actions?: string
  caption?: boolean
  extra?: string
  prelude?: string
}) {
  return `${prelude}<ActivityFeed
  ariaLabel="Activity feed"
  items={[
    {
${actions}${caption ? `\n      caption: "Product design",` : ""}
${designRowTextCode}${extra ? `\n${extra}` : ""}
    },
  ]}
/>`
}

function DesignRowFeed(props: Partial<ActivityFeedItemProps>) {
  return (
    <ActivityFeed
      ariaLabel="Activity feed"
      items={[{ ...designRow, ...props }]}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Multi-row feeds                                                     */
/* ------------------------------------------------------------------ */

type FeedRow = {
  actions: readonly [string, string]
  caption: string
  label: string
  link: string
  supportText: string
  timestamp: string
}

// October at Atrib Labs, newest first, one teammate per row.
const feedRows: Record<"en" | "ar", FeedRow[]> = {
  en: [
    { actions: ["View", "Dismiss"], caption: "Engineering", label: "Menna Hassan", link: "#eid-al-fitr", supportText: "approved your leave", timestamp: "Oct 30, 2026" },
    { actions: ["View ticket", "Dismiss"], caption: "Support", label: "Farida Mostafa", link: "#SUP-2186", supportText: "resolved ticket", timestamp: "Oct 27, 2026" },
    { actions: ["Comment", "Dismiss"], caption: "Sales", label: "Wesam Tarek", link: "#city-bookshop", supportText: "won a deal", timestamp: "Oct 21, 2026" },
    { actions: ["Comment", "Dismiss"], caption: "Product design", label: "Ahmed Galal", link: "#clinic-app", supportText: "shared designs", timestamp: "Oct 5, 2026" },
  ],
  ar: [
    { actions: ["عرض", "إخفاء"], caption: "الهندسة", label: "منة حسن", link: "#عيد_الفطر", supportText: "وافقت على إجازتك", timestamp: "30 أكتوبر 2026" },
    { actions: ["عرض التذكرة", "إخفاء"], caption: "الدعم", label: "فريدة مصطفى", link: "#SUP-2186", supportText: "أغلقت التذكرة", timestamp: "27 أكتوبر 2026" },
    { actions: ["تعليق", "إخفاء"], caption: "المبيعات", label: "وسام طارق", link: "#مكتبة_المدينة", supportText: "أتم صفقة", timestamp: "21 أكتوبر 2026" },
    { actions: ["تعليق", "إخفاء"], caption: "تصميم المنتج", label: "أحمد جلال", link: "#تطبيق_العيادة", supportText: "شارك تصميمات", timestamp: "5 أكتوبر 2026" },
  ],
}

// The last row drops its connector line and trailing space.
function getFeedItems(rtl: boolean): ActivityFeedItemProps[] {
  const rows = feedRows[rtl ? "ar" : "en"]
  return rows.map((row, index) => {
    const last = index === rows.length - 1
    return {
      actions: [
        { label: row.actions[0], variant: "primary" },
        { label: row.actions[1], variant: "secondary" },
      ],
      avatarSrc: castPortrait(row.label),
      caption: row.caption,
      label: row.label,
      link: row.link,
      supportText: row.supportText,
      timestamp: row.timestamp,
      ...(last ? { showLine: false, showPaddingBottom: false } : {}),
    }
  })
}

// Writes the code for a feed, row by row, so it matches the preview.
function feedCode(rtl: boolean) {
  const rows = feedRows[rtl ? "ar" : "en"]
  const items = rows
    .map((row, index) => {
      const last = index === rows.length - 1
      return `    {
      actions: [
        { label: "${row.actions[0]}", variant: "primary" },
        { label: "${row.actions[1]}", variant: "secondary" },
      ],
      avatarSrc: "${castPortraitPath(row.label)}",
      caption: "${row.caption}",
      label: "${row.label}",
      link: "${row.link}",
      supportText: "${row.supportText}",
      timestamp: "${row.timestamp}",${last ? `\n      showLine: false,\n      showPaddingBottom: false,` : ""}
    },`
    })
    .join("\n")

  return `<ActivityFeed
  ariaLabel="${rtl ? "نشاط الفريق" : "Team activity"}"${rtl ? `\n  dir="rtl"` : ""}
  items={[
${items}
  ]}
/>`
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const activityFeedAlternatives: DocAlternative[] = [
  {
    id: "feed",
    title: "Feed",
    code: feedCode(false),
    children: (
      <ActivityFeed ariaLabel="Team activity" items={getFeedItems(false)} />
    ),
  },
  {
    id: "types",
    title: "Slot content",
    code: designRowCode({
      caption: false,
      extra: `      slotContent: (
        <img alt="Clinic app design" className="block h-[calc(var(--bh-space-9xl-64)+var(--bh-space-xl-12))] w-full rounded-[var(--bh-radius-sm-4)] object-cover" src={designPreview} />
      ),
      type: "slot",`,
      prelude: `const designPreview = new URL("./art-04.jpg", import.meta.url).href

`,
    }),
    children: (
      <DesignRowFeed
        caption={undefined}
        slotContent={
          <img
            alt="Clinic app design"
            className="block h-[calc(var(--bh-space-9xl-64)+var(--bh-space-xl-12))] w-full rounded-[var(--bh-radius-sm-4)] object-cover"
            src={designPreview}
          />
        }
        type="slot"
      />
    ),
  },
  {
    id: "actions",
    title: "One action",
    code: designRowCode({ extra: `      hasTwoActionButtons: false,` }),
    children: <DesignRowFeed hasTwoActionButtons={false} />,
  },
  {
    id: "without-actions",
    title: "Without actions",
    code: designRowCode({ extra: `      hasActionButtons: false,` }),
    children: <DesignRowFeed hasActionButtons={false} />,
  },
  {
    id: "link-actions",
    title: "Link action",
    code: designRowCode({
      actions: `      actions: [
        { href: "#clinic-app", label: "Open designs", variant: "primary" },
        { label: "Dismiss", variant: "secondary" },
      ],`,
    }),
    children: (
      <DesignRowFeed
        actions={[
          { href: "#clinic-app", label: "Open designs", variant: "primary" },
          { label: "Dismiss", variant: "secondary" },
        ]}
      />
    ),
  },
  {
    id: "disabled-action",
    title: "Disabled action",
    code: designRowCode({
      actions: `      actions: [
        { label: "Comment", variant: "primary" },
        { disabled: true, label: "Archive", variant: "secondary" },
      ],`,
    }),
    children: (
      <DesignRowFeed
        actions={[
          { label: "Comment", variant: "primary" },
          { disabled: true, label: "Archive", variant: "secondary" },
        ]}
      />
    ),
  },
  {
    id: "states",
    title: "Without status",
    code: designRowCode({ extra: `      hasStatus: false,` }),
    children: <DesignRowFeed hasStatus={false} />,
  },
  {
    id: "without-timestamp",
    title: "Without timestamp",
    code: designRowCode({ extra: `      hasTimestamp: false,` }),
    children: <DesignRowFeed hasTimestamp={false} />,
  },
  {
    id: "without-caption",
    title: "Without caption",
    code: designRowCode({ extra: `      hasCaption: false,` }),
    children: <DesignRowFeed hasCaption={false} />,
  },
  {
    id: "without-link",
    title: "Without link",
    code: designRowCode({ extra: `      hasLink: false,` }),
    children: <DesignRowFeed hasLink={false} />,
  },
  {
    id: "without-line",
    title: "Without connector line",
    code: designRowCode({
      extra: `      showLine: false,
      showPaddingBottom: false,`,
    }),
    children: <DesignRowFeed showLine={false} showPaddingBottom={false} />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: feedCode(true),
    children: (
      <ActivityFeed
        ariaLabel="نشاط الفريق"
        dir="rtl"
        items={getFeedItems(true)}
      />
    ),
  },
]
