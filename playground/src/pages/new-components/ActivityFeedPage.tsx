import {
  ActivityFeed,
  type ActivityFeedItemProps,
  type ActivityFeedItemType,
} from "@/banban-components/ActivityFeed"
import { castPortrait } from "../../lib/portraits"
import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"

const activityFeedTypes: ActivityFeedItemType[] = ["caption", "slot"]

// Ahmed Galal's row, used by every single-row example. The feed's default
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
    link: rtl ? "#عيادات_أتريب" : "#atrib-clinics",
    slotContent: rtl ? "معاينة التصميم" : "Design preview",
    supportText: rtl ? "شارك تصميمات" : "shared designs",
    timestamp: rtl ? "5 أكتوبر 2026" : "Oct 5, 2026",
    type,
  }
}

type FeedRow = {
  actions: readonly [string, string]
  caption?: string
  label: string
  link: string
  slotContent?: string
  supportText: string
  timestamp: string
}

// October at Atrib Labs, newest first, one teammate per row. Every third row is
// a slot row, so it carries slotContent instead of a caption.
const feedRows: Record<"en" | "ar", FeedRow[]> = {
  en: [
    { actions: ["View", "Dismiss"], caption: "Engineering", label: "Menna Hassan", link: "#eid-al-fitr", supportText: "approved your leave", timestamp: "Oct 30, 2026" },
    { actions: ["View ticket", "Dismiss"], caption: "Support", label: "Farida Mostafa", link: "#SUP-2186", supportText: "resolved ticket", timestamp: "Oct 27, 2026" },
    { actions: ["Share", "Dismiss"], label: "Salma Nabil", link: "#friday-market", slotContent: "Sales chart", supportText: "shared a report", timestamp: "Oct 25, 2026" },
    { actions: ["View", "Dismiss"], caption: "Travel", label: "Malek Adel", link: "#ramses", supportText: "booked a train to", timestamp: "Oct 22, 2026" },
    { actions: ["Comment", "Dismiss"], caption: "Sales", label: "Wesam Tarek", link: "#moshtohor-farms", supportText: "won a deal", timestamp: "Oct 21, 2026" },
    { actions: ["Join", "Decline"], label: "Naguib Fawzy", link: "#qanater-outing", slotContent: "Route map", supportText: "booked a bus", timestamp: "Oct 19, 2026" },
    { actions: ["Say hello", "Dismiss"], caption: "Marketing", label: "Zeina Farouk", link: "#atrib-labs", supportText: "joined", timestamp: "Oct 18, 2026" },
    { actions: ["Add dates", "Dismiss"], caption: "People & HR", label: "Laila Mansour", link: "#holidays-2027", supportText: "posted", timestamp: "Oct 14, 2026" },
    { actions: ["Comment", "Dismiss"], label: "Seif Mahmoud", link: "#nile-shipping", slotContent: "Release notes", supportText: "deployed", timestamp: "Oct 8, 2026" },
    { actions: ["Comment", "Dismiss"], caption: "Product design", label: "Ahmed Galal", link: "#atrib-clinics", supportText: "shared designs", timestamp: "Oct 5, 2026" },
  ],
  ar: [
    { actions: ["عرض", "إخفاء"], caption: "الهندسة", label: "منة حسن", link: "#عيد_الفطر", supportText: "وافقت على إجازتك", timestamp: "30 أكتوبر 2026" },
    { actions: ["عرض التذكرة", "إخفاء"], caption: "الدعم", label: "فريدة مصطفى", link: "#SUP-2186", supportText: "أغلقت التذكرة", timestamp: "27 أكتوبر 2026" },
    { actions: ["مشاركة", "إخفاء"], label: "سلمى نبيل", link: "#سوق_الجمعة", slotContent: "مخطط المبيعات", supportText: "شاركت تقريرًا", timestamp: "25 أكتوبر 2026" },
    { actions: ["عرض", "إخفاء"], caption: "السفر", label: "مالك عادل", link: "#رمسيس", supportText: "حجز قطارًا إلى", timestamp: "22 أكتوبر 2026" },
    { actions: ["تعليق", "إخفاء"], caption: "المبيعات", label: "وسام طارق", link: "#مزارع_مشتهر", supportText: "أتم صفقة", timestamp: "21 أكتوبر 2026" },
    { actions: ["انضمام", "اعتذار"], label: "نجيب فوزي", link: "#رحلة_القناطر", slotContent: "خريطة الطريق", supportText: "حجز أتوبيس", timestamp: "19 أكتوبر 2026" },
    { actions: ["رحّب بها", "إخفاء"], caption: "التسويق", label: "زينة فاروق", link: "#أتريب_لابز", supportText: "انضمت إلى", timestamp: "18 أكتوبر 2026" },
    { actions: ["أضف للتقويم", "إخفاء"], caption: "الموارد البشرية", label: "ليلى منصور", link: "#إجازات_2027", supportText: "نشرت", timestamp: "14 أكتوبر 2026" },
    { actions: ["تعليق", "إخفاء"], label: "سيف محمود", link: "#النيل_للشحن", slotContent: "ملاحظات الإصدار", supportText: "أطلق تحديثًا", timestamp: "8 أكتوبر 2026" },
    { actions: ["تعليق", "إخفاء"], caption: "تصميم المنتج", label: "أحمد جلال", link: "#عيادات_أتريب", supportText: "شارك تصميمات", timestamp: "5 أكتوبر 2026" },
  ],
}

function getActivityFeedDemoItems(rtl: boolean): ActivityFeedItemProps[] {
  return feedRows[rtl ? "ar" : "en"].map((row, index) => ({
    ...getActivityFeedDemoItem(rtl, index % 3 === 2 ? "slot" : "caption"),
    ...row,
    actions: [
      { label: row.actions[0], variant: "primary" },
      { label: row.actions[1], variant: "secondary" },
    ],
    avatarSrc: castPortrait(row.label),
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
            { label: "Comment", variant: "primary" },
            { label: "Dismiss", variant: "secondary" },
          ],
          caption: "Product design",
          label: "Ahmed Galal",
          link: "#atrib-clinics",
          supportText: "shared designs",
          timestamp: "Oct 5, 2026",
          type: "caption",
        },
      ]}
    />
  )
}`

const feedCode = `// October at Atrib Labs, newest first, one teammate per row.
const teamActivity = [
  {
    actions: [
      { label: "View", variant: "primary" },
      { label: "Dismiss", variant: "secondary" },
    ],
    avatarSrc: castPortrait("Menna Hassan"),
    caption: "Engineering",
    label: "Menna Hassan",
    link: "#eid-al-fitr",
    supportText: "approved your leave",
    timestamp: "Oct 30, 2026",
  },
  {
    actions: [
      { label: "View ticket", variant: "primary" },
      { label: "Dismiss", variant: "secondary" },
    ],
    avatarSrc: castPortrait("Farida Mostafa"),
    caption: "Support",
    label: "Farida Mostafa",
    link: "#SUP-2186",
    supportText: "resolved ticket",
    timestamp: "Oct 27, 2026",
  },
  // ...eight more rows, down to Ahmed Galal on Oct 5
]

<div className="max-h-[720px] overflow-auto">
  <ActivityFeed
    ariaLabel="Activity feed"
    items={teamActivity.map((item, index) => ({
      ...item,
      hasTwoActionButtons: index % 2 === 0,
      type: index % 3 === 2 ? "slot" : "caption",
    }))}
  />
</div>`

const typesCode = `<ActivityFeed
  ariaLabel="Row types"
  items={[
    { type: "caption", caption: "Product design", label: "Ahmed Galal", link: "#atrib-clinics", supportText: "shared designs", timestamp: "Oct 5, 2026" },
    { type: "slot", slotContent: "Design preview", label: "Ahmed Galal", link: "#atrib-clinics", supportText: "shared designs", timestamp: "Oct 5, 2026" },
  ]}
/>`

const actionsCode = `<ActivityFeed
  ariaLabel="Action counts"
  items={[
    { /* two buttons */ hasTwoActionButtons: true, actions: [{ label: "Comment", variant: "primary" }, { label: "Dismiss", variant: "secondary" }] },
    { /* one button  */ hasTwoActionButtons: false, actions: [{ label: "Comment", variant: "primary" }] },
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
        { href: "#activity-feed", label: "Open designs", variant: "primary" },
        { disabled: true, label: "Archive", variant: "secondary" },
      ],
      caption: "Product design",
      label: "Ahmed Galal",
      link: "#atrib-clinics",
      supportText: "shared designs",
      timestamp: "Oct 5, 2026",
    },
  ]}
/>`

const rtlCode = `// The same October at Atrib Labs, in Arabic.
const teamActivityAr = [
  {
    actions: [
      { label: "عرض", variant: "primary" },
      { label: "إخفاء", variant: "secondary" },
    ],
    avatarSrc: castPortrait("منة حسن"),
    caption: "الهندسة",
    label: "منة حسن",
    link: "#عيد_الفطر",
    supportText: "وافقت على إجازتك",
    timestamp: "30 أكتوبر 2026",
  },
  // ...nine more rows, down to أحمد جلال on 5 October
]

<div className="max-h-[720px] overflow-auto" dir="rtl">
  <ActivityFeed
    ariaLabel="نشاط"
    dir="rtl"
    items={teamActivityAr.map((item, index) => ({
      ...item,
      dir: "rtl",
      hasTwoActionButtons: index % 2 === 0,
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
                  label: "Open designs",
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
