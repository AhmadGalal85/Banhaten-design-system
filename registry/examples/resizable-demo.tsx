import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

export function ResizableDemo() {
  return (
    <ResizablePanelGroup
      direction="horizontal"
      className="h-[var(--bh-space-14xl-192)] rounded-xl border border-[var(--bh-border-subtle)]"
    >
      <ResizablePanel defaultSize={35}>
        <div className="flex size-full items-center justify-center text-sm">Projects</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={65}>
        <div className="flex size-full items-center justify-center text-sm">Clinic booking app</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
