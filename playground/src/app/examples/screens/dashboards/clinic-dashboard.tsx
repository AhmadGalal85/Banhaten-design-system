import { ClinicDashboard } from "../../shared/clinic-dashboard"

export const meta = {
  summary:
    "A clinic's morning view: four KPI cards, weekly appointments by visit type, who is in today and the next appointments.",
  components: ["Sidebar", "Button", "Badge", "Tabs", "Data chart", "Item", "Avatar", "Table"],
}

export function Screen() {
  return (
    <div className="flex min-h-[988px] flex-1 flex-col overflow-hidden rounded-[var(--bh-radius-4xl-20)] border border-[var(--bh-border-default)]">
      <ClinicDashboard />
    </div>
  )
}
