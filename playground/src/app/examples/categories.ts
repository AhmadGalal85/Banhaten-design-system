import type { ExampleCategory, ExampleCategoryId, ExampleMeta } from "./types"

export const exampleCategories: ExampleCategory[] = [
  {
    id: "dashboards",
    label: "Dashboards",
    description:
      "Home screens, reports and the tables and lists people work through every day.",
    sections: ["Dashboards & reports", "Tables & lists"],
  },
  {
    id: "details",
    label: "Details",
    description: "One record at a time: orders, invoices, people, receipts and listings.",
    sections: ["Details & records"],
  },
  {
    id: "settings",
    label: "Settings",
    description: "Account, organization, billing and notification settings.",
    sections: ["Settings"],
  },
  {
    id: "forms",
    label: "Forms",
    description: "Sign-in, sign-up, creation forms, bookings and first-run onboarding.",
    sections: ["Sign-in & forms", "Onboarding"],
  },
  {
    id: "ai",
    label: "AI agents",
    description: "Copilots, agent runs, approvals and team briefs.",
    sections: ["AI & agents"],
  },
  {
    id: "mobile",
    label: "Mobile",
    description: "Phone screens and bottom sheets at 402 px.",
    sections: ["Mobile"],
  },
  {
    id: "elements",
    label: "Cards & widgets",
    description: "Single cards, widgets, menus and panels you drop into any screen.",
    sections: ["Cards & widgets", "Menus & panels"],
  },
]

export function getExampleCategory(id: ExampleCategoryId) {
  return exampleCategories.find((category) => category.id === id)!
}

type Seed = [
  id: string,
  title: string,
  node: string,
  width: number,
  height: number,
  section: string,
  kind?: "original",
]

function seeds(
  category: ExampleCategoryId,
  frame: ExampleMeta["frame"],
  rows: Seed[]
): ExampleMeta[] {
  return rows.map(([id, title, node, width, height, section, kind]) => ({
    category,
    components: [],
    figma: { height, node, width },
    frame,
    id,
    kind,
    section,
    summary: "",
    title,
  }))
}

/**
 * The Figma frames each example rebuilds. Screen files may refine the
 * summary and component list through their own `meta` export.
 */
export const exampleSeeds: ExampleMeta[] = [
  ...seeds("dashboards", "desktop", [
    ["clinic-dashboard", "Clinic dashboard", "7836:46624", 1440, 988, "Dashboards & reports"],
    ["clinic-dashboard-intake", "Clinic dashboard with intake form", "7836:48354", 1440, 1056, "Dashboards & reports"],
    ["online-store-dashboard", "Online store dashboard", "7836:42371", 1440, 1711, "Dashboards & reports"],
    ["store-overview", "Store overview", "7877:12878", 1440, 1000, "Dashboards & reports"],
    ["status-overview", "Status overview", "7882:15511", 1440, 1000, "Dashboards & reports"],
    ["collections-overview", "Collections overview", "7882:13735", 1440, 1040, "Dashboards & reports"],
    ["credit-usage", "Credit usage", "7877:24459", 1440, 1180, "Dashboards & reports"],
    ["weekly-ai-usage-report", "Weekly AI usage report", "7877:17651", 1440, 1340, "Dashboards & reports"],
    ["api-workspace-home", "API workspace home", "7877:11979", 1440, 1240, "Dashboards & reports"],
    ["pending-actions", "Pending actions", "7877:15015", 1440, 960, "Dashboards & reports"],
    ["ticket-results", "Filter support tickets", "7836:54611", 1440, 900, "Tables & lists"],
    ["support-tickets", "Support tickets", "7836:54611", 1440, 900, "Tables & lists"],
    ["accounts-table", "Accounts table", "7877:8509", 1440, 900, "Tables & lists"],
    ["orders-table", "Orders table", "7877:14393", 1440, 1000, "Tables & lists"],
    ["project-list-task-panel", "Project list with task panel", "7877:10936", 1440, 1100, "Tables & lists"],
    ["settings-audit-log", "Settings audit log", "7877:16228", 1440, 1040, "Tables & lists"],
    ["automations", "Automations", "7882:10219", 1440, 1060, "Tables & lists"],
    ["schedule", "Schedule", "7882:12480", 1440, 1040, "Tables & lists"],
  ]),
  ...seeds("details", "desktop", [
    ["card-details-panel", "Card details panel", "7877:9246", 1440, 960, "Details & records"],
    ["invoice-detail", "Invoice detail", "7877:9403", 1440, 960, "Details & records"],
    ["order-detail", "Order detail", "7882:12094", 1440, 960, "Details & records"],
    ["contact-detail", "Contact detail", "7936:9715", 1440, 1260, "Details & records"],
    ["contractor-profile", "Contractor profile", "7877:22998", 1440, 1280, "Details & records"],
    ["withdrawal-review", "Withdrawal review", "7877:16659", 1440, 1060, "Details & records"],
    ["trip-receipt", "Trip receipt", "7836:44187", 1440, 1024, "Details & records"],
    ["holiday-home", "Holiday home for rent", "7836:57224", 1440, 900, "Details & records"],
  ]),
  ...seeds("settings", "desktop", [
    ["account-preferences", "Edit account settings", "7836:30812", 1440, 900, "Settings"],
    ["profile-settings", "Profile settings", "7836:30812", 1440, 1085, "Settings"],
    ["notification-settings", "Notification settings", "7836:42795", 1440, 1024, "Settings"],
    ["organization-settings", "Organization settings", "7877:8865", 1440, 1060, "Settings"],
    ["plan-and-payment", "Plan and payment", "7819:153696", 1440, 1024, "Settings"],
    ["credits-settings", "Credits settings", "7877:23438", 1440, 1700, "Settings"],
    ["credits-settings-empty", "Credits settings · empty", "7882:14410", 1440, 1368, "Settings"],
  ]),
  ...seeds("forms", "desktop", [
    ["clinic-patient-sign-in", "Clinic patient sign-in", "7819:157877", 1440, 900, "Sign-in & forms"],
    ["create-a-project", "Create a project", "7836:32558", 1440, 1024, "Sign-in & forms"],
    ["create-an-event", "Create an event", "7836:55434", 1449, 1063, "Sign-in & forms"],
    ["clinic-appointment-booking", "Clinic appointment booking", "7940:18216", 1449, 1024, "Sign-in & forms"],
    ["visa-application-submitted", "Visa application submitted", "7836:26414", 1440, 900, "Sign-in & forms"],
    ["add-people-to-a-channel", "Add people to a channel", "7940:18451", 1440, 1024, "Sign-in & forms"],
    ["pick-your-interests", "Pick your interests", "7940:18270", 1440, 1024, "Onboarding"],
    ["onboarding-your-profile", "Onboarding: your profile", "7836:55896", 1440, 900, "Onboarding"],
    ["onboarding-your-team", "Onboarding: your team", "7836:56349", 1440, 900, "Onboarding"],
    ["clinic-setup-panel", "Clinic setup panel", "7836:37790", 1440, 1068, "Onboarding"],
    ["payroll-setup-checklist", "Payroll setup checklist", "7836:44342", 1449, 1024, "Onboarding"],
    ["onboarding-widgets", "Onboarding widgets", "7877:12425", 1440, 1040, "Onboarding"],
    ["onboarding-invoice-sender", "Onboarding · invoice sender", "7877:19597", 1440, 1000, "Onboarding"],
    ["onboarding-cards", "Onboarding cards", "7877:20496", 1440, 1140, "Onboarding"],
  ]),
  ...seeds("ai", "desktop", [
    ["agent-team-brief", "Agent team brief", "7877:9635", 1440, 1320, "AI & agents"],
    ["agent-run-plan-step", "Agent run · plan step open", "7877:15884", 1440, 900, "AI & agents"],
    ["agent-run-search-step", "Agent run · search step open", "7877:15669", 1440, 900, "AI & agents"],
    ["agent-run-approval", "Agent run · approval needed", "7877:15454", 1440, 900, "AI & agents"],
    ["deal-copilot", "Deal copilot", "7882:16735", 1440, 1000, "AI & agents"],
    ["quota-copilot-draft", "Quota copilot · draft message", "7882:15949", 1440, 1000, "AI & agents"],
    ["quota-copilot-monthly", "Quota copilot · monthly quota", "7882:16415", 1440, 1000, "AI & agents"],
  ]),
  ...seeds("mobile", "mobile", [
    ["gym-membership-picker", "Gym membership picker", "7819:139750", 402, 874, "Mobile"],
    ["plan-options", "Plan options", "7819:139751", 402, 874, "Mobile", "original"],
    ["pharmacy-delivery-tracker", "Pharmacy delivery tracker", "7836:57403", 402, 874, "Mobile"],
    ["order-tracking-mobile", "Order tracking", "7836:57408", 402, 874, "Mobile", "original"],
    ["virtual-travel-card", "Virtual travel card", "7836:57595", 402, 874, "Mobile"],
    ["card-wallet", "Card wallet", "7836:57596", 402, 874, "Mobile", "original"],
    ["daily-water-goal", "Daily water goal sheet", "7819:149134", 402, 874, "Mobile"],
    ["why-rest-matters", "Why rest matters", "7819:149135", 416, 867, "Mobile", "original"],
  ]),
  ...seeds("elements", "card", [
    ["upcoming-call-card", "Upcoming call card", "7819:140145", 1000, 900, "Cards & widgets"],
    ["concert-ticket-card", "Concert ticket card", "7819:145018", 1000, 900, "Cards & widgets"],
    ["shipment-summary", "Shipment summary", "7819:145019", 1000, 900, "Cards & widgets", "original"],
    ["course-enrollment", "Course enrollment", "7819:145143", 1000, 900, "Cards & widgets"],
    ["checkout-summary", "Checkout summary", "7819:145144", 1000, 900, "Cards & widgets", "original"],
    ["expense-report", "Expense report", "7819:146518", 1000, 900, "Cards & widgets"],
    ["payment-record", "Payment record", "7819:146519", 1000, 900, "Cards & widgets", "original"],
    ["top-up-wallet", "Top up your wallet", "7819:148136", 1000, 900, "Cards & widgets"],
    ["payout-summary", "Payout summary", "7819:148137", 1000, 900, "Cards & widgets", "original"],
    ["weekly-grocery-budget", "Weekly grocery budget", "7819:147090", 1000, 900, "Cards & widgets"],
    ["allocate-funds", "Allocate funds", "7819:147091", 1000, 900, "Cards & widgets", "original"],
    ["cloud-storage-usage", "Cloud storage usage", "7819:147160", 1000, 900, "Cards & widgets"],
    ["referral-rewards", "Referral rewards", "7820:27620", 1000, 900, "Cards & widgets"],
    ["fulfillment-credits", "Fulfillment credits", "7820:27621", 1000, 900, "Cards & widgets", "original"],
    ["savings-goals-widget", "Savings goals widget", "7820:26552", 1000, 900, "Cards & widgets"],
    ["portfolio-widget", "Portfolio widget", "7820:26553", 1000, 900, "Cards & widgets", "original"],
    ["approve-leave-request", "Approve a leave request", "7819:147445", 1000, 900, "Cards & widgets"],
    ["sign-the-contract", "Sign the contract", "7819:147446", 1000, 900, "Cards & widgets", "original"],
    ["refund-status", "Refund status", "7945:10829", 1000, 900, "Cards & widgets"],
    ["delivery-slot-picker", "Delivery slot picker", "7943:11923", 1000, 900, "Cards & widgets"],
    ["team-invite", "Team invite", "7943:12132", 1000, 900, "Cards & widgets"],
    ["plan-upgrade", "Plan upgrade", "7943:10937", 1000, 900, "Cards & widgets"],
    ["shift-swap-request", "Shift swap request", "7943:12193", 1000, 900, "Cards & widgets"],
    ["order-tracking-card", "Order tracking", "7943:12297", 1000, 900, "Cards & widgets"],
    ["overdue-invoice", "Overdue invoice", "7943:12343", 1000, 900, "Cards & widgets"],
    ["team-goals", "Team goals", "7943:12440", 1000, 900, "Cards & widgets"],
    ["document-upload", "Document upload", "7943:12518", 1000, 900, "Cards & widgets"],
    ["sign-in-security", "Sign-in security", "7943:12690", 1000, 900, "Cards & widgets"],
    ["connect-your-calendar", "Connect your calendar", "7819:146758", 1000, 900, "Cards & widgets"],
    ["notifications-panel", "Notifications", "7943:11246", 1000, 900, "Menus & panels"],
    ["reminder-preferences", "Reminder preferences", "7819:146213", 1000, 900, "Menus & panels"],
    ["profile-menu-status", "Profile menu with status", "7819:145915", 1000, 900, "Menus & panels"],
    ["project-header-filters", "Project header with filters", "7819:145606", 1000, 900, "Menus & panels"],
    ["document-actions-menu", "Document actions menu", "7819:143282", 1000, 900, "Menus & panels"],
    ["board-display-settings", "Board display settings", "7819:145317", 1000, 900, "Menus & panels"],
  ]),
]

/** Rendered size of each card (width, height in px), so the gallery can lay
 * tiles out before the cards load. Refresh when a card's size changes. */
const cardSizes: Record<string, [number, number]> = {
  "upcoming-call-card": [320, 387],
  "concert-ticket-card": [448, 588],
  "shipment-summary": [450, 416],
  "course-enrollment": [448, 542],
  "checkout-summary": [490, 427],
  "expense-report": [512, 606],
  "payment-record": [560, 794],
  "top-up-wallet": [448, 556],
  "payout-summary": [550, 422],
  "weekly-grocery-budget": [384, 338],
  "allocate-funds": [500, 300],
  "cloud-storage-usage": [448, 364],
  "referral-rewards": [576, 286],
  "fulfillment-credits": [624, 222],
  "savings-goals-widget": [448, 642],
  "portfolio-widget": [462, 645],
  "approve-leave-request": [512, 582],
  "sign-the-contract": [556, 621],
  "refund-status": [1000, 900],
  "delivery-slot-picker": [420, 493],
  "team-invite": [420, 382],
  "plan-upgrade": [420, 422],
  "shift-swap-request": [420, 448],
  "order-tracking-card": [420, 403],
  "overdue-invoice": [420, 393],
  "team-goals": [420, 429],
  "document-upload": [420, 484],
  "sign-in-security": [420, 429],
  "connect-your-calendar": [448, 520],
  "notifications-panel": [420, 410],
  "reminder-preferences": [512, 569],
  "profile-menu-status": [288, 358],
  "project-header-filters": [768, 190],
  "document-actions-menu": [224, 340],
  "board-display-settings": [320, 503],
}

export function previewSize(meta: ExampleMeta): { width: number; height: number } {
  if (meta.frame === "card") {
    const [width, height] = cardSizes[meta.id] ?? [448, 480]
    return { height, width }
  }
  return { height: meta.figma.height, width: meta.figma.width }
}

export const figmaFileKey = "LVAWtr5A5oEcAvsBmk6vdt"

export function figmaUrl(node: string) {
  return `https://www.figma.com/design/${figmaFileKey}/?node-id=${node.replace(":", "-")}`
}
