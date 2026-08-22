import { Kbd, Shortcut } from "@/components/ui/kbd"

export function KbdDemo() {
  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
      <Kbd size="md">Shift</Kbd>
      <Shortcut keys={["Mod", "K"]} />
    </div>
  )
}
