import { Button } from "@/components/ui/button"
import { ContextWindow, type ContextWindowSegment } from "@/components/ui/context-window"

const segments: ContextWindowSegment[] = [
  { id: "system", label: "System and instructions", value: 6000, valueLabel: "6k" },
  { id: "tools", label: "Tools", value: 12000, valueLabel: "12k" },
  { id: "files", label: "Files", value: 18000, valueLabel: "18k" },
  { id: "messages", label: "Messages", value: 48000, valueLabel: "48k" },
]

export function ContextWindowDemo() {
  return (
    <ContextWindow
      actions={
        <>
          {/* Integration seam: compact the chat or start a new one here. */}
          <Button size="sm" variant="secondary">
            Compact now
          </Button>
          <Button size="sm" variant="ghost">
            New chat
          </Button>
        </>
      }
      note="Compacts on its own at 90%. Older turns become a short summary."
      segments={segments}
      summary="84k of 200k tokens used in this chat"
      total={200000}
      used={84000}
    />
  )
}
