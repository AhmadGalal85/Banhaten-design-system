import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardDescription,
  HoverCardTitle,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

export function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button inline size="lg" underline variant="link">
          Workspace profile
        </Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="grid gap-[var(--bh-space-xxs-2)]">
          <HoverCardTitle>Atrib Labs</HoverCardTitle>
          <HoverCardDescription>A small product studio in Banha.</HoverCardDescription>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
