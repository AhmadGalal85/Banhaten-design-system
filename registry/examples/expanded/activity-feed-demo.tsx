import {
  ActivityFeed,
  type ActivityFeedItemProps,
} from "@/components/ui/expanded/ActivityFeed"

// A different person on every row, alternating women and men:
// Menna Hassan, Malek Adel, Laila Mansour and Ahmed Galal.
const activityPortraits = [
  new URL("../../assets/avatars/avatar-02.jpg", import.meta.url).href,
  new URL("../../assets/avatars/avatar-03.jpg", import.meta.url).href,
  new URL("../../assets/avatars/avatar-04.jpg", import.meta.url).href,
  new URL("../../assets/avatars/avatar-01.jpg", import.meta.url).href,
]

// October at Atrib Labs, newest first, in the same order as the portraits.
const activityRows = [
  { action: "View", caption: "Engineering", label: "Menna Hassan", link: "#eid-al-fitr", supportText: "approved your leave", timestamp: "Oct 30, 2026" },
  { action: "View", caption: "Travel", label: "Malek Adel", link: "#ramses", supportText: "booked a train to", timestamp: "Oct 22, 2026" },
  { action: "Add dates", caption: "People & HR", label: "Laila Mansour", link: "#holidays-2027", supportText: "posted", timestamp: "Oct 14, 2026" },
  { action: "Comment", caption: "Product design", label: "Ahmed Galal", link: "#atrib-clinics", supportText: "shared designs", timestamp: "Oct 5, 2026" },
]

const activityItems: ActivityFeedItemProps[] = activityPortraits.map((avatarSrc, index) => ({
  actions: [
    { label: activityRows[index].action, variant: "primary" },
    { label: "Dismiss", variant: "secondary" },
  ],
  avatarSrc,
  caption: activityRows[index].caption,
  label: activityRows[index].label,
  link: activityRows[index].link,
  slotContent: "Design preview",
  supportText: activityRows[index].supportText,
  timestamp: activityRows[index].timestamp,
  type: "caption",
}))

export function ActivityFeedDemo() {
  return <ActivityFeed ariaLabel="Activity feed" items={activityItems} />
}
