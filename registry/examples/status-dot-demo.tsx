import { StatusDot } from "@/components/ui/status-dot"

const statuses = [
  { color: "success", label: "Online" },
  { color: "warning", label: "Away" },
  { color: "danger", label: "Busy" },
  { color: "gray", label: "Offline" },
] as const

export function StatusDotDemo() {
  return (
    <ul className="flex flex-col gap-[var(--bh-space-md-8)]">
      {statuses.map((status) => (
        <li
          className="flex items-center gap-[var(--bh-space-sm-6)] text-sm text-[var(--bh-content-default)]"
          key={status.label}
        >
          <StatusDot color={status.color} size="md" />
          {status.label}
        </li>
      ))}
    </ul>
  )
}
