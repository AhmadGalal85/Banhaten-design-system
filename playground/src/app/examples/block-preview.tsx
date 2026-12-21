import * as React from "react"
import {
  Check as CheckIcon,
  ContentCopy as CopyIcon,
  DesktopWindows as WebIcon,
  Mobile as MobileIcon,
  TabletMac as TabletIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/button-group"
import { cn } from "@/lib/utils"

import { CodeBlock } from "../../pages/shared/docs"
import { loadExampleSource, type ExampleSource } from "./catalog"
import { previewSize } from "./categories"
import { ExampleCanvas, WhenVisible } from "./example-frame"
import type { ExampleMeta } from "./types"

const devices = [
  { id: "web", label: "Web", icon: WebIcon },
  { id: "tablet", label: "Tablet", icon: TabletIcon },
  { id: "mobile", label: "Mobile", icon: MobileIcon },
] as const

export type Device = typeof devices[number]["id"]
export const webMinWidth = 1152

type BlockPreviewProps = {
  meta: ExampleMeta
  defaultDevice: Device
}

export function BlockPreview({ meta, defaultDevice }: BlockPreviewProps) {
  const phoneOnly = meta.frame === "mobile"
  const [choice, setChoice] = React.useState<Device>()
  const device = phoneOnly ? "mobile" : choice ?? defaultDevice
  const [mode, setMode] = React.useState<"view" | "code">("view")
  const [source, setSource] = React.useState<ExampleSource | "loading" | "error">()
  const [manualCopy, setManualCopy] = React.useState(false)
  const container = React.useRef<HTMLElement>(null)

  // Source files include images. Load once, when Code is first selected.
  function fetchSource() {
    setSource("loading")
    loadExampleSource(meta).then(setSource, () => setSource("error"))
  }

  // A sticky toolbar can be used halfway down a tall screen. Keep the new
  // layout in sight even when it is much shorter than the previous one.
  function revealStart() {
    const node = container.current
    if (node && node.getBoundingClientRect().top < 104) {
      node.scrollIntoView({ block: "start", behavior: "instant" })
    }
  }

  const height = previewSize(meta).height
  return (
    <section
      aria-label={meta.title}
      className="relative isolate min-w-0 scroll-mt-28 rounded-xl border border-border bg-background outline-none focus-visible:ring-2 focus-visible:ring-ring"
      data-example-thumb={meta.id}
      id={`block-preview-${meta.id}`}
      ref={container}
      tabIndex={-1}
    >
      <div className="sticky top-[6.5rem] z-10 flex flex-wrap items-center justify-between gap-2 rounded-t-xl border-b border-border bg-background p-2 [--bh-button-group-icon-size:18px] sm:px-3 sm:py-2.5">
        <ToggleGroup
          aria-label={`${meta.title} display`}
          density="compact"
          value={mode}
          onValueChange={(next) => {
            if (next !== "view" && next !== "code") return
            if (next === "code" && (!source || source === "error")) fetchSource()
            setManualCopy(false)
            setMode(next)
            revealStart()
          }}
        >
          <ToggleGroupItem value="view">View</ToggleGroupItem>
          <ToggleGroupItem value="code">Code</ToggleGroupItem>
        </ToggleGroup>
        {mode === "code" ? (
          typeof source === "object" && (
            <CopyCodeButton code={source.source} onBlocked={() => setManualCopy(true)} />
          )
        ) : phoneOnly ? (
          <span className="me-1 inline-flex items-center gap-2 text-sm font-medium">
            <MobileIcon aria-hidden="true" className="size-[18px] text-[var(--bh-content-muted)]" />
            Mobile only
          </span>
        ) : (
          <ToggleGroup
            aria-label={`${meta.title} preview size`}
            density="compact"
            mode="iconOnly"
            value={device}
            onValueChange={(value) => {
              const next = devices.find((item) => item.id === value)
              if (next) setChoice(next.id)
              revealStart()
            }}
          >
            {devices.map(({ id, label, icon: Icon }) => (
              <ToggleGroupItem key={id} value={id} aria-label={label} title={label}>
                <Icon aria-hidden="true" />
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        )}
      </div>
      {mode === "code" && (
        <div className="overflow-hidden rounded-b-xl [&_pre]:max-h-[70svh]">
          {source === "error" ? (
            <div role="alert" className="flex items-center gap-3 p-4 text-sm">
              Couldn’t load the source.
              <Button size="sm" variant="secondary" onClick={fetchSource}>Retry</Button>
            </div>
          ) : !source || source === "loading" ? (
            <div className="h-48 animate-pulse p-4" role="status">Loading source…</div>
          ) : manualCopy ? (
            <textarea
              aria-label="Full block source"
              autoFocus
              className="docs-code-scroll docs-code-font block h-[70svh] w-full resize-none bg-muted px-5 py-4 text-sm leading-[26px]"
              dir="ltr"
              onFocus={(event) => event.currentTarget.select()}
              readOnly
              value={source.source}
              wrap="off"
            />
          ) : (
            <CodeBlock
              embedded
              copyable={false}
              code={source.source.replace(/data:image\/[\w+.-]+;base64,[A-Za-z0-9+/=]+/g, "…embedded image…")}
            />
          )}
        </div>
      )}
      <div
        hidden={mode === "code"}
        className={cn("isolate overflow-x-auto rounded-b-xl bg-[var(--bh-bg-subtle)]", phoneOnly && "py-4 sm:py-8")}
        data-block-device={device}
      >
        <div
          className={cn("mx-auto w-full", !phoneOnly && device !== "web" && "bg-background ring-1 ring-border")}
          style={device === "mobile" ? { maxWidth: phoneOnly ? meta.figma.width : 402 }
            : device === "tablet" ? { width: choice ? 768 : "100%" }
            : { minWidth: webMinWidth }}
        >
          <WhenVisible minHeight={height}>
            <ExampleCanvas meta={meta} size="responsive" />
          </WhenVisible>
        </div>
      </div>
    </section>
  )
}

function CopyCodeButton({ code, onBlocked }: { code: string; onBlocked: () => void }) {
  const [state, setState] = React.useState<"idle" | "copied" | "blocked">("idle")

  React.useEffect(() => {
    if (state !== "copied") return
    const timer = window.setTimeout(() => setState("idle"), 1800)
    return () => window.clearTimeout(timer)
  }, [state])

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setState("copied")
    } catch {
      setState("blocked")
      onBlocked()
    }
  }

  return (
    <>
      <Button
        className="min-w-28 [--bh-button-icon-size:18px]"
        onClick={copy}
        size="sm"
        variant="secondary"
      >
        {state === "copied" ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
        <span aria-live="polite">{state === "copied" ? "Copied" : "Copy code"}</span>
      </Button>
      {state === "blocked" && (
        <p role="alert" className="w-full text-sm">Clipboard unavailable. Full source selected for manual copying.</p>
      )}
    </>
  )
}
