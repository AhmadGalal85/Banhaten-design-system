import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

const panelClassName =
  "flex size-full items-center justify-center text-sm text-[var(--bh-content-subtle)]"

const surfaceClassName =
  "rounded-xl border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]"

const groupClassName = `h-48 ${surfaceClassName}`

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
      <ResizablePanel defaultSize="35%">
        <div className="flex size-full items-center justify-center text-sm">Projects</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="65%">
        <div className="flex size-full items-center justify-center text-sm">Clinic booking app</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}`

const verticalCode = `<ResizablePanelGroup
  className="h-64 ${surfaceClassName}"
  direction="vertical"
>
  <ResizablePanel defaultSize="60%">
    <div className="${panelClassName}">Editor</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize="40%">
    <div className="${panelClassName}">Console</div>
  </ResizablePanel>
</ResizablePanelGroup>`

const handleCode = `<div className="grid w-full gap-4">
  <ResizablePanelGroup
    className="h-32 ${surfaceClassName}"
    direction="horizontal"
  >
    <ResizablePanel defaultSize="50%">
      <div className="${panelClassName}">Hairline handle</div>
    </ResizablePanel>
    <ResizableHandle />
    <ResizablePanel defaultSize="50%">
      <div className="${panelClassName}">Content</div>
    </ResizablePanel>
  </ResizablePanelGroup>

  <ResizablePanelGroup
    className="h-32 ${surfaceClassName}"
    direction="horizontal"
  >
    <ResizablePanel defaultSize="50%">
      <div className="${panelClassName}">Grip handle</div>
    </ResizablePanel>
    <ResizableHandle withHandle />
    <ResizablePanel defaultSize="50%">
      <div className="${panelClassName}">Content</div>
    </ResizablePanel>
  </ResizablePanelGroup>
</div>`

const constraintsCode = `<ResizablePanelGroup
  className="${groupClassName}"
  direction="horizontal"
>
  <ResizablePanel defaultSize="30%" maxSize="45%" minSize="20%">
    <div className="${panelClassName}">Navigation · min 20% / max 45%</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize="70%" minSize="40%">
    <div className="${panelClassName}">Content · min 40%</div>
  </ResizablePanel>
</ResizablePanelGroup>`

const collapsibleCode = `<ResizablePanelGroup
  className="${groupClassName}"
  direction="horizontal"
>
  <ResizablePanel collapsedSize="6%" collapsible defaultSize="28%" minSize="18%">
    <div className="${panelClassName}">Drag past 18% to collapse</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize="72%">
    <div className="${panelClassName}">Content</div>
  </ResizablePanel>
</ResizablePanelGroup>`

const threePanelCode = `<ResizablePanelGroup
  className="${groupClassName}"
  direction="horizontal"
>
  <ResizablePanel defaultSize="25%" minSize="15%">
    <div className="${panelClassName}">Files</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize="50%" minSize="25%">
    <div className="${panelClassName}">Editor</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize="25%" minSize="15%">
    <div className="${panelClassName}">Inspector</div>
  </ResizablePanel>
</ResizablePanelGroup>`

const nestedCode = `<ResizablePanelGroup
  className="h-64 ${surfaceClassName}"
  direction="horizontal"
>
  <ResizablePanel defaultSize="30%" minSize="18%">
    <div className="${panelClassName}">Explorer</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize="70%">
    <ResizablePanelGroup direction="vertical">
      <ResizablePanel defaultSize="65%">
        <div className="${panelClassName}">Editor</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="35%">
        <div className="${panelClassName}">Terminal</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  </ResizablePanel>
</ResizablePanelGroup>`

const lockedCode = `<ResizablePanelGroup
  className="h-40 ${surfaceClassName}"
  direction="horizontal"
  disabled
>
  <ResizablePanel defaultSize="40%">
    <div className="${panelClassName}">Locked</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize="60%">
    <div className="${panelClassName}">Locked</div>
  </ResizablePanel>
</ResizablePanelGroup>`

const rtlCode = `<div dir="rtl" className="w-full">
  <ResizablePanelGroup
    className="${groupClassName}"
    direction="horizontal"
  >
    <ResizablePanel defaultSize="32%" minSize="20%">
      <div className="${panelClassName}">المشاريع</div>
    </ResizablePanel>
    <ResizableHandle withHandle />
    <ResizablePanel defaultSize="68%">
      <div className="${panelClassName}">تطبيق حجز العيادة</div>
    </ResizablePanel>
  </ResizablePanelGroup>
</div>`

export function ResizablePage() {
  return (
    <ComponentDocPage
      componentId="resizable"
      title="Resizable"
      description="Panels people can resize by dragging the line between them."
      base={{
        children: (
          <ResizablePanelGroup className={groupClassName} direction="horizontal">
            <ResizablePanel defaultSize="35%">
              <div className={panelClassName}>Projects</div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="65%">
              <div className={panelClassName}>Clinic booking app</div>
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
    code: verticalCode,
    children: (
      <ResizablePanelGroup className={`h-64 ${surfaceClassName}`} direction="vertical">
        <ResizablePanel defaultSize="60%">
          <div className={panelClassName}>Editor</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="40%">
          <div className={panelClassName}>Console</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    ),
  },
  {
    id: "handle",
    title: "Grip handle",
    code: handleCode,
    children: (
      <div className="grid w-full gap-4">
        <ResizablePanelGroup className={`h-32 ${surfaceClassName}`} direction="horizontal">
          <ResizablePanel defaultSize="50%">
            <div className={panelClassName}>Hairline handle</div>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize="50%">
            <div className={panelClassName}>Content</div>
          </ResizablePanel>
        </ResizablePanelGroup>

        <ResizablePanelGroup className={`h-32 ${surfaceClassName}`} direction="horizontal">
          <ResizablePanel defaultSize="50%">
            <div className={panelClassName}>Grip handle</div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="50%">
            <div className={panelClassName}>Content</div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    ),
  },
  {
    id: "constraints",
    title: "Size constraints",
    code: constraintsCode,
    children: (
      <ResizablePanelGroup className={groupClassName} direction="horizontal">
        <ResizablePanel defaultSize="30%" maxSize="45%" minSize="20%">
          <div className={panelClassName}>Navigation · min 20% / max 45%</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="70%" minSize="40%">
          <div className={panelClassName}>Content · min 40%</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    ),
  },
  {
    id: "collapsible",
    title: "Collapsible panel",
    code: collapsibleCode,
    children: (
      <ResizablePanelGroup className={groupClassName} direction="horizontal">
        <ResizablePanel collapsedSize="6%" collapsible defaultSize="28%" minSize="18%">
          <div className={panelClassName}>Drag past 18% to collapse</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="72%">
          <div className={panelClassName}>Content</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    ),
  },
  {
    id: "three-panels",
    title: "Three panels",
    code: threePanelCode,
    children: (
      <ResizablePanelGroup className={groupClassName} direction="horizontal">
        <ResizablePanel defaultSize="25%" minSize="15%">
          <div className={panelClassName}>Files</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="50%" minSize="25%">
          <div className={panelClassName}>Editor</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="25%" minSize="15%">
          <div className={panelClassName}>Inspector</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    ),
  },
  {
    id: "nested",
    title: "Nested groups",
    code: nestedCode,
    children: (
      <ResizablePanelGroup className={`h-64 ${surfaceClassName}`} direction="horizontal">
        <ResizablePanel defaultSize="30%" minSize="18%">
          <div className={panelClassName}>Explorer</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="70%">
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel defaultSize="65%">
              <div className={panelClassName}>Editor</div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="35%">
              <div className={panelClassName}>Terminal</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    ),
  },
  {
    id: "locked",
    title: "Disabled",
    code: lockedCode,
    children: (
      <ResizablePanelGroup
        className={`h-40 ${surfaceClassName}`}
        direction="horizontal"
        disabled
      >
        <ResizablePanel defaultSize="40%">
          <div className={panelClassName}>Locked</div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="60%">
          <div className={panelClassName}>Locked</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl" className="w-full">
        <ResizablePanelGroup className={groupClassName} direction="horizontal">
          <ResizablePanel defaultSize="32%" minSize="20%">
            <div className={panelClassName}>المشاريع</div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="68%">
            <div className={panelClassName}>تطبيق حجز العيادة</div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    ),
  },
]
