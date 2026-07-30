import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

export function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger className="underline underline-offset-[var(--bh-space-xs-4)]">
        Workspace profile
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="grid gap-[var(--bh-space-xs-4)]">
          <strong>Design System</strong>
          <span className="text-sm text-[var(--bh-content-subtle)]">
            Tokens, components, and RTL-ready examples.
          </span>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
