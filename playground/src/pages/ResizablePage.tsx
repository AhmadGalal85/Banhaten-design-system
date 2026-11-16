import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

const panelClassName =
  "flex size-full items-center justify-center text-sm text-[var(--bh-content-subtle)]"

const groupClassName =
  "h-48 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"

const baseCode = `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

export function ResizableBase() {
  return (
    <ResizablePanelGroup
      className="h-48 rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
      direction="horizontal"
    >
      <ResizablePanel defaultSize={35}>
        <div className="flex size-full items-center justify-center text-sm">Projects</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={65}>
        <div className="flex size-full items-center justify-center text-sm">Atrib Clinics app</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}`

const verticalCode = `<ResizablePanelGroup className="h-64 rounded-xl border ..." direction="vertical">
  <ResizablePanel defaultSize={60}>
    <div className="flex size-full items-center justify-center text-sm">Editor</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={40}>
    <div className="flex size-full items-center justify-center text-sm">Console</div>
  </ResizablePanel>
</ResizablePanelGroup>`

const handleCode = `<div className="grid gap-4">
  <ResizablePanelGroup className="h-32 rounded-xl border ..." direction="horizontal">
    <ResizablePanel defaultSize={50}>
      <div className="flex size-full items-center justify-center text-sm">Hairline handle</div>
    </ResizablePanel>
    <ResizableHandle />
    <ResizablePanel defaultSize={50}>
      <div className="flex size-full items-center justify-center text-sm">Content</div>
    </ResizablePanel>
  </ResizablePanelGroup>

  <ResizablePanelGroup className="h-32 rounded-xl border ..." direction="horizontal">
    <ResizablePanel defaultSize={50}>
      <div className="flex size-full items-center justify-center text-sm">Grip handle</div>
    </ResizablePanel>
    <ResizableHandle withHandle />
    <ResizablePanel defaultSize={50}>
      <div className="flex size-full items-center justify-center text-sm">Content</div>
    </ResizablePanel>
  </ResizablePanelGroup>
</div>`

const constraintsCode = `<ResizablePanelGroup className="h-48 rounded-xl border ..." direction="horizontal">
  <ResizablePanel defaultSize={30} maxSize={45} minSize={20}>
    <div className="flex size-full items-center justify-center text-sm">
      Navigation · min 20% / max 45%
    </div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={70} minSize={40}>
    <div className="flex size-full items-center justify-center text-sm">
      Content · min 40%
    </div>
  </ResizablePanel>
</ResizablePanelGroup>`

const collapsibleCode = `<ResizablePanelGroup className="h-48 rounded-xl border ..." direction="horizontal">
  <ResizablePanel collapsedSize={6} collapsible defaultSize={28} minSize={18}>
    <div className="flex size-full items-center justify-center text-sm">
      Drag past 18% to collapse
    </div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={72}>
    <div className="flex size-full items-center justify-center text-sm">Content</div>
  </ResizablePanel>
</ResizablePanelGroup>`

const threePanelCode = `<ResizablePanelGroup className="h-48 rounded-xl border ..." direction="horizontal">
  <ResizablePanel defaultSize={25} minSize={15}>
    <div className="flex size-full items-center justify-center text-sm">Files</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={50} minSize={25}>
    <div className="flex size-full items-center justify-center text-sm">Editor</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={25} minSize={15}>
    <div className="flex size-full items-center justify-center text-sm">Inspector</div>
  </ResizablePanel>
</ResizablePanelGroup>`

const nestedCode = `<ResizablePanelGroup className="h-64 rounded-xl border ..." direction="horizontal">
  <ResizablePanel defaultSize={30} minSize={18}>
    <div className="flex size-full items-center justify-center text-sm">Explorer</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={70}>
    <ResizablePanelGroup direction="vertical">
      <ResizablePanel defaultSize={65}>
        <div className="flex size-full items-center justify-center text-sm">Editor</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={35}>
        <div className="flex size-full items-center justify-center text-sm">Terminal</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  </ResizablePanel>
</ResizablePanelGroup>`

const lockedCode = `<ResizablePanelGroup
  className="h-40 rounded-xl border ..."
  direction="horizontal"
  disabled
>
  <ResizablePanel defaultSize={40}>
    <div className="flex size-full items-center justify-center text-sm">Locked</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={60}>
    <div className="flex size-full items-center justify-center text-sm">Locked</div>
  </ResizablePanel>
</ResizablePanelGroup>`

const rtlCode = `<div dir="rtl">
  <ResizablePanelGroup className="h-48 rounded-xl border ..." direction="horizontal">
    <ResizablePanel defaultSize={32} minSize={20}>
      <div className="flex size-full items-center justify-center text-sm">المشاريع</div>
    </ResizablePanel>
    <ResizableHandle withHandle />
    <ResizablePanel defaultSize={68}>
      <div className="flex size-full items-center justify-center text-sm">تطبيق عيادات أتريب</div>
    </ResizablePanel>
  </ResizablePanelGroup>
</div>`

export function ResizablePage() {
  return (
    <ComponentDocPage
      componentId="resizable"
      title="Resizable"
      description="react-resizable-panels-backed split pane primitive with a tokenized resize handle: horizontal and vertical groups, hairline or grip handles, size constraints, collapsible panels, nested workbench layouts, locked groups, and RTL shells."
      base={{
        children: (
          <ResizablePanelGroup className={groupClassName} direction="horizontal">
            <ResizablePanel defaultSize={35}>
              <div className={panelClassName}>Projects</div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={65}>
              <div className={panelClassName}>Atrib Clinics app</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        ),
        code: baseCode,
        description:
          "Two horizontal panels split by a grip handle. The group has no intrinsic height, so the surrounding class supplies it; every alternative below varies one axis of this same layout.",
      }}
      alternatives={resizableAlternatives}
    />
  )
}

const resizableAlternatives: DocAlternative[] = [
  {
    id: "vertical",
    title: "Vertical",
    description:
      "`direction=\"vertical\"` stacks the panels and rotates the handle, so the separator becomes a full-width rule with a horizontal hit area.",
    code: verticalCode,
    children: (
      <ResizablePanelGroup
        className="h-64 w-full rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
        direction="vertical"
      >
        <ResizablePanel defaultSize={60}>
          <div className={panelClassName}>Editor</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={40}>
          <div className={panelClassName}>Console</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    ),
  },
  {
    id: "handle",
    title: "Handle affordance",
    description:
      "Without `withHandle` the separator is a one-pixel border rule with an invisible 24px hit area; with it, a raised grip pill is centered on the rule.",
    code: handleCode,
    children: (
      <div className="grid w-full gap-4">
        <ResizablePanelGroup
          className="h-32 w-full rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
          direction="horizontal"
        >
          <ResizablePanel defaultSize={50}>
            <div className={panelClassName}>Hairline handle</div>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize={50}>
            <div className={panelClassName}>Content</div>
          </ResizablePanel>
        </ResizablePanelGroup>

        <ResizablePanelGroup
          className="h-32 w-full rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
          direction="horizontal"
        >
          <ResizablePanel defaultSize={50}>
            <div className={panelClassName}>Grip handle</div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={50}>
            <div className={panelClassName}>Content</div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    ),
  },
  {
    id: "constraints",
    title: "Size constraints",
    description:
      "`defaultSize`, `minSize`, and `maxSize` are percentages of the group, so a navigation rail can never be dragged narrower or wider than its usable range.",
    code: constraintsCode,
    children: (
      <ResizablePanelGroup className={groupClassName} direction="horizontal">
        <ResizablePanel defaultSize={30} maxSize={45} minSize={20}>
          <div className={panelClassName}>Navigation · min 20% / max 45%</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={70} minSize={40}>
          <div className={panelClassName}>Content · min 40%</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    ),
  },
  {
    id: "collapsible",
    title: "Collapsible panel",
    description:
      "A `collapsible` panel snaps to `collapsedSize` once it is dragged below its `minSize`, and springs back to the minimum on the next drag out.",
    code: collapsibleCode,
    children: (
      <ResizablePanelGroup className={groupClassName} direction="horizontal">
        <ResizablePanel collapsedSize={6} collapsible defaultSize={28} minSize={18}>
          <div className={panelClassName}>Drag past 18% to collapse</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={72}>
          <div className={panelClassName}>Content</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    ),
  },
  {
    id: "three-panels",
    title: "Three panels",
    description:
      "Any number of panels can share a group as long as each pair is separated by a handle; the sizes always resolve back to 100% of the group.",
    code: threePanelCode,
    children: (
      <ResizablePanelGroup className={groupClassName} direction="horizontal">
        <ResizablePanel defaultSize={25} minSize={15}>
          <div className={panelClassName}>Files</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={50} minSize={25}>
          <div className={panelClassName}>Editor</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={25} minSize={15}>
          <div className={panelClassName}>Inspector</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    ),
  },
  {
    id: "nested",
    title: "Nested groups",
    description:
      "A vertical group nested inside a horizontal panel produces the workbench layout: explorer beside a stacked editor and terminal.",
    code: nestedCode,
    children: (
      <ResizablePanelGroup
        className="h-64 w-full rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
        direction="horizontal"
      >
        <ResizablePanel defaultSize={30} minSize={18}>
          <div className={panelClassName}>Explorer</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={70}>
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel defaultSize={65}>
              <div className={panelClassName}>Editor</div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={35}>
              <div className={panelClassName}>Terminal</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    ),
  },
  {
    id: "locked",
    title: "Locked group",
    description:
      "`disabled` on the group keeps the layout and the handle visible but stops both pointer and keyboard resizing — for read-only or presentation shells.",
    code: lockedCode,
    children: (
      <ResizablePanelGroup
        className="h-40 w-full rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"
        direction="horizontal"
        disabled
      >
        <ResizablePanel defaultSize={40}>
          <div className={panelClassName}>Locked</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={60}>
          <div className={panelClassName}>Locked</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Panel order follows DOM order, so under `dir=\"rtl\"` the first panel renders at the reading start edge and the handle hit area mirrors with it.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="w-full">
        <ResizablePanelGroup className={groupClassName} direction="horizontal">
          <ResizablePanel defaultSize={32} minSize={20}>
            <div className={panelClassName}>المشاريع</div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={68}>
            <div className={panelClassName}>تطبيق عيادات أتريب</div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    ),
  },
]
