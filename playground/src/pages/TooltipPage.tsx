import * as React from "react"
import {
  ContentCopyIcon,
  InfoIcon,
  LockIcon,
  SettingsIcon,
} from "@/components/ui/icons"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent as OverlayTooltipContent,
  TooltipProvider,
  TooltipTrigger,
  type TooltipContentProps,
} from "@/components/ui/tooltip"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { PinnedStage, usePinnedStage } from "./shared/pinned-stage"
import type { Direction } from "./shared/inspector"
import { tooltipPointerPositions } from "./shared/specs"

// Rendered through the shared shell, which appends RegistryComponentDocs
// (installation, usage, composition, API reference, RTL, live variants).

// Open examples render inside a PinnedStage (see shared/pinned-stage.tsx); the
// On hover example keeps the real overlay behaviour.
function TooltipContent(props: TooltipContentProps) {
  const stage = usePinnedStage()

  // Outside a stage (On hover) this is the normal overlay.
  if (stage === undefined) return <OverlayTooltipContent {...props} />
  // Wait for the stage element so the tooltip never flashes on document.body.
  if (stage === null) return null

  return <OverlayTooltipContent avoidCollisions={false} container={stage} {...props} />
}

const supportText =
  "Anyone with the link can track this parcel."
const rtlLabel = "معلومات اكثر"
const rtlLinkLabel = "نسخ رابط التتبّع"
const rtlSupportText =
  "يمكن لأي شخص لديه الرابط تتبّع هذه الشحنة."

const trackCursorOptions = [
  { value: "none", label: "None", hint: "Stays at the button" },
  { value: "both", label: "Both", hint: "Follows the cursor" },
  { value: "x", label: "X", hint: "Follows it sideways" },
  { value: "y", label: "Y", hint: "Follows it up and down" },
] as const

const pointerPositionsArrayCode = `const pointerPositions = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
  "center-left",
  "none",
  "center-right",
] as const`

const baseCode = `import { InfoIcon } from "@/components/ui/icons"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function TooltipBase() {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip open>
        <TooltipTrigger asChild>
          <Button aria-label="More information" size="icon-md" variant="secondary">
            <InfoIcon aria-hidden="true" />
          </Button>
        </TooltipTrigger>
        <TooltipContent forceMount pointerPosition="top-left">
          More information
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}`

const variantsCode = `<TooltipProvider delayDuration={0}>
  <div className="grid w-full grid-cols-2 place-items-center gap-x-10 pb-12">
    <Tooltip open>
      <TooltipTrigger asChild>
        <Button aria-label="Dark surface" size="icon-md" variant="secondary">
          <InfoIcon aria-hidden="true" />
        </Button>
      </TooltipTrigger>
      <TooltipContent forceMount pointerPosition="top-center" variant="dark">
        More information
      </TooltipContent>
    </Tooltip>

    <Tooltip open>
      <TooltipTrigger asChild>
        <Button aria-label="Default surface" size="icon-md" variant="secondary">
          <InfoIcon aria-hidden="true" />
        </Button>
      </TooltipTrigger>
      <TooltipContent forceMount pointerPosition="top-center" variant="default">
        More information
      </TooltipContent>
    </Tooltip>
  </div>
</TooltipProvider>`

const sizesCode = `<TooltipProvider delayDuration={0}>
  <div className="grid w-full gap-x-20 gap-y-24 pb-24 sm:grid-cols-2 sm:place-items-center">
    <Tooltip open>
      <TooltipTrigger asChild>
        <Button variant="secondary">Small</Button>
      </TooltipTrigger>
      <TooltipContent forceMount pointerPosition="top-center" size="sm">
        Copy tracking link
      </TooltipContent>
    </Tooltip>

    <Tooltip open>
      <TooltipTrigger asChild>
        <Button variant="secondary">Large</Button>
      </TooltipTrigger>
      <TooltipContent
        forceMount
        pointerPosition="top-center"
        size="lg"
        supportText="Anyone with the link can track this parcel."
      >
        Copy tracking link
      </TooltipContent>
    </Tooltip>
  </div>
</TooltipProvider>`

const closeButtonCode = `<TooltipProvider delayDuration={0}>
  <div className="grid w-full place-items-center pb-24">
    <Tooltip open>
      <TooltipTrigger asChild>
        <Button variant="secondary">Copy tracking link</Button>
      </TooltipTrigger>
      <TooltipContent
        forceMount
        pointerPosition="top-center"
        showCloseButton={false}
        size="lg"
        supportText="Anyone with the link can track this parcel."
      >
        Copy tracking link
      </TooltipContent>
    </Tooltip>
  </div>
</TooltipProvider>`

const shortcutCode = `<TooltipProvider delayDuration={0}>
  <div className="grid w-full place-items-center pb-12">
    <Tooltip open>
      <TooltipTrigger asChild>
        <Button aria-label="Command palette" size="icon-md" variant="secondary">
          <SettingsIcon aria-hidden="true" />
        </Button>
      </TooltipTrigger>
      <TooltipContent forceMount pointerPosition="top-center" shortcut="⌘K">
        Command palette
      </TooltipContent>
    </Tooltip>
  </div>
</TooltipProvider>`

const noShortcutCode = `<TooltipProvider delayDuration={0}>
  <div className="grid w-full place-items-center pb-12">
    <Tooltip open>
      <TooltipTrigger asChild>
        <Button aria-label="More information" size="icon-md" variant="secondary">
          <InfoIcon aria-hidden="true" />
        </Button>
      </TooltipTrigger>
      <TooltipContent forceMount pointerPosition="top-center" showShortcut={false}>
        More information
      </TooltipContent>
    </Tooltip>
  </div>
</TooltipProvider>`

const pointerCode = `<TooltipProvider delayDuration={0}>
  <div className="grid w-full place-items-center pt-12">
    <Tooltip open>
      <TooltipTrigger asChild>
        <Button aria-label="Settings" size="icon-md" variant="secondary">
          <SettingsIcon aria-hidden="true" />
        </Button>
      </TooltipTrigger>
      <TooltipContent forceMount pointerPosition="none" showPointer={false}>
        Settings
      </TooltipContent>
    </Tooltip>
  </div>
</TooltipProvider>`

const pointerPositionsCode = `${pointerPositionsArrayCode}

return (
  <TooltipProvider delayDuration={0}>
    <div
      dir="ltr"
      className="grid min-h-[560px] w-full grid-cols-1 gap-x-16 gap-y-20 sm:grid-cols-2 lg:grid-cols-3"
    >
      {pointerPositions.map((pointerPosition) => (
        <Tooltip key={pointerPosition} open>
          <TooltipTrigger asChild>
            <Button aria-label={pointerPosition} size="icon-md" variant="secondary">
              <InfoIcon aria-hidden="true" />
            </Button>
          </TooltipTrigger>
          <TooltipContent
            forceMount
            pointerPosition={pointerPosition}
            showPointer={pointerPosition !== "none"}
          >
            More information
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  </TooltipProvider>
)`

const hoverCode = `<TooltipProvider delayDuration={300}>
  <div className="grid w-full place-items-center">
    <Tooltip>
      <TooltipTrigger asChild>
        <Button aria-label="Copy tracking link" size="icon-md" variant="secondary">
          <ContentCopyIcon aria-hidden="true" />
        </Button>
      </TooltipTrigger>
      <TooltipContent pointerPosition="top-center" showShortcut={false}>
        Copy tracking link
      </TooltipContent>
    </Tooltip>
  </div>
</TooltipProvider>`

const trackCursorCode = `const options = [
  { value: "none", label: "None", hint: "Stays at the button" },
  { value: "both", label: "Both", hint: "Follows the cursor" },
  { value: "x", label: "X", hint: "Follows it sideways" },
  { value: "y", label: "Y", hint: "Follows it up and down" },
] as const

return (
  <TooltipProvider>
    <div className="grid w-full max-w-md grid-cols-2 gap-4">
      {options.map(({ value, label, hint }) => (
        <Tooltip key={value} trackCursor={value}>
          <TooltipTrigger asChild>
            <Button className="h-20" variant="secondary">
              {label}
            </Button>
          </TooltipTrigger>
          <TooltipContent pointerPosition="none" showShortcut={false}>
            {hint}
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  </TooltipProvider>
)`

const rtlCode = `${pointerPositionsArrayCode}

return (
  <TooltipProvider delayDuration={0}>
    <div dir="rtl" className="grid w-full gap-y-24">
      <div className="grid min-h-[560px] grid-cols-1 gap-x-16 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
        {pointerPositions.map((pointerPosition) => (
          <Tooltip key={pointerPosition} open>
            <TooltipTrigger asChild>
              <Button aria-label="معلومات اكثر" size="icon-md" variant="secondary">
                <InfoIcon aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent
              dir="rtl"
              forceMount
              pointerPosition={pointerPosition}
              showPointer={pointerPosition !== "none"}
              variant={pointerPosition.includes("bottom") ? "default" : "dark"}
            >
              معلومات اكثر
            </TooltipContent>
          </Tooltip>
        ))}
      </div>

      <div className="grid place-items-center py-12">
        <Tooltip open>
          <TooltipTrigger asChild>
            <Button variant="secondary">غامق</Button>
          </TooltipTrigger>
          <TooltipContent
            dir="rtl"
            forceMount
            pointerPosition="top-center"
            shortcut="⌘B"
          >
            غامق
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="grid place-items-center py-12">
        <Tooltip open>
          <TooltipTrigger asChild>
            <Button variant="outline">نسخ رابط التتبّع</Button>
          </TooltipTrigger>
          <TooltipContent
            dir="rtl"
            forceMount
            pointerPosition="top-left"
            size="lg"
            supportText="يمكن لأي شخص لديه الرابط تتبّع هذه الشحنة."
            variant="default"
          >
            نسخ رابط التتبّع
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  </TooltipProvider>
)`

const multilineCode = `<TooltipProvider delayDuration={0}>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button aria-label="Where replies go" size="icon-md" variant="secondary">
        <InfoIcon aria-hidden="true" />
      </Button>
    </TooltipTrigger>
    <TooltipContent pointerPosition="bottom-center" showShortcut={false} side="top">
      Texts go out from your business number, so every reply lands in the shared inbox.
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`

const iconCode = `import { LockIcon } from "@/components/ui/icons"

<TooltipProvider delayDuration={0}>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="secondary">Export</Button>
    </TooltipTrigger>
    <TooltipContent
      icon={<LockIcon className="text-[var(--bh-content-warning-default)]" />}
      pointerPosition="bottom-center"
      showCloseButton={false}
      side="top"
      size="lg"
      supportText="Ask Laila for access to download this report."
    >
      Only admins can export
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`

export function TooltipPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="tooltip"
      title="Tooltip"
      description="A short hint that appears when people hover over or focus an element."
      tokens={tokens}
      base={{
        children: (
          <PinnedStage>
            <TooltipProvider delayDuration={0}>
              <div className="flex min-h-[120px] w-full items-end justify-center pb-8">
                <Tooltip open>
                  <TooltipTrigger asChild>
                    <Button
                      aria-label="More information"
                      size="icon-md"
                      variant="secondary"
                    >
                      <InfoIcon aria-hidden="true" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent forceMount pointerPosition="top-left">
                    More information
                  </TooltipContent>
                </Tooltip>
              </div>
            </TooltipProvider>
          </PinnedStage>
        ),
        code: baseCode,
        description:
          "A dark, small tooltip anchored to an icon trigger with the default top-left pointer. Every alternative below changes one axis of this component.",
      }}
      alternatives={tooltipAlternatives}
    />
  )
}

const tooltipAlternatives: DocAlternative[] = [
  {
    id: "variants",
    title: "Variants",
    code: variantsCode,
    children: (
      <PinnedStage>
        <TooltipProvider delayDuration={0}>
          <div className="grid w-full grid-cols-2 place-items-center gap-x-10 pb-12">
            <Tooltip open>
              <TooltipTrigger asChild>
                <Button aria-label="Dark surface" size="icon-md" variant="secondary">
                  <InfoIcon aria-hidden="true" />
                </Button>
              </TooltipTrigger>
              <TooltipContent forceMount pointerPosition="top-center" variant="dark">
                More information
              </TooltipContent>
            </Tooltip>

            <Tooltip open>
              <TooltipTrigger asChild>
                <Button aria-label="Default surface" size="icon-md" variant="secondary">
                  <InfoIcon aria-hidden="true" />
                </Button>
              </TooltipTrigger>
              <TooltipContent forceMount pointerPosition="top-center" variant="default">
                More information
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </PinnedStage>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: sizesCode,
    children: (
      <PinnedStage>
        <TooltipProvider delayDuration={0}>
          <div className="grid w-full gap-x-20 gap-y-24 pb-24 sm:grid-cols-2 sm:place-items-center">
            <Tooltip open>
              <TooltipTrigger asChild>
                <Button variant="secondary">Small</Button>
              </TooltipTrigger>
              <TooltipContent forceMount pointerPosition="top-center" size="sm">
                Copy tracking link
              </TooltipContent>
            </Tooltip>

            <Tooltip open>
              <TooltipTrigger asChild>
                <Button variant="secondary">Large</Button>
              </TooltipTrigger>
              <TooltipContent
                forceMount
                pointerPosition="top-center"
                size="lg"
                supportText={supportText}
              >
                Copy tracking link
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </PinnedStage>
    ),
  },
  {
    id: "multiline",
    title: "Multiline",
    code: multilineCode,
    children: (
      <PinnedStage>
        <TooltipProvider delayDuration={0}>
          <div className="grid w-full place-items-center pt-20">
            <Tooltip open>
              <TooltipTrigger asChild>
                <Button aria-label="Where replies go" size="icon-md" variant="secondary">
                  <InfoIcon aria-hidden="true" />
                </Button>
              </TooltipTrigger>
              <TooltipContent forceMount pointerPosition="bottom-center" showShortcut={false}>
                Texts go out from your business number, so every reply lands in the shared inbox.
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </PinnedStage>
    ),
  },
  {
    id: "with-icon",
    title: "With icon",
    code: iconCode,
    children: (
      <PinnedStage>
        <TooltipProvider delayDuration={0}>
          <div className="grid w-full place-items-center pt-24">
            <Tooltip open>
              <TooltipTrigger asChild>
                <Button variant="secondary">Export</Button>
              </TooltipTrigger>
              <TooltipContent
                forceMount
                icon={<LockIcon className="text-[var(--bh-content-warning-default)]" />}
                pointerPosition="bottom-center"
                showCloseButton={false}
                size="lg"
                supportText="Ask Laila for access to download this report."
              >
                Only admins can export
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </PinnedStage>
    ),
  },
  {
    id: "without-close-button",
    title: "Without close button",
    code: closeButtonCode,
    children: (
      <PinnedStage>
        <TooltipProvider delayDuration={0}>
          <div className="grid w-full place-items-center pb-24">
            <Tooltip open>
              <TooltipTrigger asChild>
                <Button variant="secondary">Copy tracking link</Button>
              </TooltipTrigger>
              <TooltipContent
                forceMount
                pointerPosition="top-center"
                showCloseButton={false}
                size="lg"
                supportText={supportText}
              >
                Copy tracking link
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </PinnedStage>
    ),
  },
  {
    id: "shortcut",
    title: "Shortcut",
    code: shortcutCode,
    children: (
      <PinnedStage>
        <TooltipProvider delayDuration={0}>
          <div className="grid w-full place-items-center pb-12">
            <Tooltip open>
              <TooltipTrigger asChild>
                <Button aria-label="Command palette" size="icon-md" variant="secondary">
                  <SettingsIcon aria-hidden="true" />
                </Button>
              </TooltipTrigger>
              <TooltipContent forceMount pointerPosition="top-center" shortcut="⌘K">
                Command palette
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </PinnedStage>
    ),
  },
  {
    id: "without-shortcut",
    title: "Without shortcut",
    code: noShortcutCode,
    children: (
      <PinnedStage>
        <TooltipProvider delayDuration={0}>
          <div className="grid w-full place-items-center pb-12">
            <Tooltip open>
              <TooltipTrigger asChild>
                <Button aria-label="More information" size="icon-md" variant="secondary">
                  <InfoIcon aria-hidden="true" />
                </Button>
              </TooltipTrigger>
              <TooltipContent forceMount pointerPosition="top-center" showShortcut={false}>
                More information
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </PinnedStage>
    ),
  },
  {
    id: "pointer",
    title: "Without pointer",
    code: pointerCode,
    children: (
      <PinnedStage>
        <TooltipProvider delayDuration={0}>
          <div className="grid w-full place-items-center pt-12">
            <Tooltip open>
              <TooltipTrigger asChild>
                <Button aria-label="Settings" size="icon-md" variant="secondary">
                  <SettingsIcon aria-hidden="true" />
                </Button>
              </TooltipTrigger>
              <TooltipContent forceMount pointerPosition="none" showPointer={false}>
                Settings
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </PinnedStage>
    ),
  },
  {
    id: "pointer-positions",
    title: "Pointer positions",
    code: pointerPositionsCode,
    children: (
      <PinnedStage>
        <TooltipProvider delayDuration={0}>
          <div
            dir="ltr"
            className="grid min-h-[560px] w-full grid-cols-1 gap-x-16 gap-y-20 sm:grid-cols-2 lg:grid-cols-3"
          >
            {tooltipPointerPositions.map((pointerPosition) => (
              <Tooltip key={pointerPosition} open>
                <TooltipTrigger asChild>
                  <Button aria-label={pointerPosition} size="icon-md" variant="secondary">
                    <InfoIcon aria-hidden="true" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent
                  forceMount
                  pointerPosition={pointerPosition}
                  showPointer={pointerPosition !== "none"}
                >
                  More information
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      </PinnedStage>
    ),
  },
  {
    id: "hover",
    title: "On hover",
    code: hoverCode,
    children: (
      <TooltipProvider delayDuration={300}>
        <div className="grid w-full place-items-center">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button aria-label="Copy tracking link" size="icon-md" variant="secondary">
                <ContentCopyIcon aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent pointerPosition="top-center" showShortcut={false}>
              Copy tracking link
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    ),
  },
  {
    id: "track-cursor",
    title: "Follow the cursor",
    code: trackCursorCode,
    children: (
      <TooltipProvider>
        <div className="grid w-full max-w-md grid-cols-2 gap-4">
          {trackCursorOptions.map(({ value, label, hint }) => (
            <Tooltip key={value} trackCursor={value}>
              <TooltipTrigger asChild>
                <Button className="h-20" variant="secondary">
                  {label}
                </Button>
              </TooltipTrigger>
              <TooltipContent pointerPosition="none" showShortcut={false}>
                {hint}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <PinnedStage>
        <TooltipProvider delayDuration={0}>
          <div dir="rtl" className="grid w-full gap-y-24">
            <div className="grid min-h-[560px] grid-cols-1 gap-x-16 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
              {tooltipPointerPositions.map((pointerPosition) => (
                <Tooltip key={pointerPosition} open>
                  <TooltipTrigger asChild>
                    <Button
                      aria-label={rtlLabel}
                      size="icon-md"
                      variant="secondary"
                    >
                      <InfoIcon aria-hidden="true" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent
                    dir="rtl"
                    forceMount
                    pointerPosition={pointerPosition}
                    showPointer={pointerPosition !== "none"}
                    variant={
                      pointerPosition.includes("bottom") ? "default" : "dark"
                    }
                  >
                    {rtlLabel}
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>

            <div className="grid place-items-center py-12">
              <Tooltip open>
                <TooltipTrigger asChild>
                  <Button variant="secondary">غامق</Button>
                </TooltipTrigger>
                <TooltipContent
                  data-bidi-probe="tooltip-shortcut-rtl"
                  dir="rtl"
                  forceMount
                  pointerPosition="top-center"
                  shortcut="⌘B"
                >
                  غامق
                </TooltipContent>
              </Tooltip>
            </div>

            <div className="grid place-items-center py-12">
              <Tooltip open>
                <TooltipTrigger asChild>
                  <Button variant="outline">{rtlLinkLabel}</Button>
                </TooltipTrigger>
                <TooltipContent
                  dir="rtl"
                  forceMount
                  pointerPosition="top-left"
                  size="lg"
                  supportText={rtlSupportText}
                  variant="default"
                >
                  {rtlLinkLabel}
                </TooltipContent>
              </Tooltip>
            </div>
          </div>
        </TooltipProvider>
      </PinnedStage>
    ),
  },
]
