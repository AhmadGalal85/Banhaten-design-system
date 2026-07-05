import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

export function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger className="underline underline-offset-4">
        Workspace profile
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="grid gap-1">
          <strong>Design System</strong>
          <span className="text-sm text-[var(--bh-content-subtle)]">
            Tokens, components, and RTL-ready examples.
          </span>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
