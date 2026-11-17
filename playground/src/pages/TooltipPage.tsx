import { InfoIcon, SettingsIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import { tooltipPointerPositions } from "./shared/specs"

// Rendered through the shared shell, which appends RegistryComponentDocs
// (installation, usage, composition, API reference, RTL, live variants).

const supportText =
  "Anyone with the link can track this parcel on its way to Toukh."
const rtlLabel = "معلومات اكثر"
const rtlLinkLabel = "نسخ رابط التتبّع"
const rtlSupportText =
  "يمكن لأي شخص لديه الرابط تتبّع هذه الشحنة في طريقها إلى طوخ."

const baseCode = `import { InfoIcon } from "lucide-react"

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
  <div className="grid grid-cols-2 place-items-center gap-x-10 gap-y-16 pt-12">
    <Tooltip open>
      <TooltipTrigger asChild>
        <Button aria-label="Dark surface" size="icon-md" variant="secondary">
          <InfoIcon aria-hidden="true" />
        </Button>
      </TooltipTrigger>
      <TooltipContent forceMount pointerPosition="top-left" variant="dark">
        More information
      </TooltipContent>
    </Tooltip>

    <Tooltip open>
      <TooltipTrigger asChild>
        <Button aria-label="Default surface" size="icon-md" variant="outline">
          <InfoIcon aria-hidden="true" />
        </Button>
      </TooltipTrigger>
      <TooltipContent
        forceMount
        pointerPosition="bottom-center"
        variant="default"
      >
        More information
      </TooltipContent>
    </Tooltip>
  </div>
</TooltipProvider>`

const sizesCode = `<TooltipProvider delayDuration={0}>
  <div className="grid gap-x-20 gap-y-24 py-12 sm:grid-cols-2 sm:place-items-center">
    <Tooltip open>
      <TooltipTrigger asChild>
        <Button variant="secondary">Dark large</Button>
      </TooltipTrigger>
      <TooltipContent
        forceMount
        pointerPosition="top-center"
        size="lg"
        supportText="Anyone with the link can track this parcel on its way to Toukh."
      >
        Copy tracking link
      </TooltipContent>
    </Tooltip>

    <Tooltip open>
      <TooltipTrigger asChild>
        <Button variant="outline">Default large</Button>
      </TooltipTrigger>
      <TooltipContent
        forceMount
        pointerPosition="top-center"
        size="lg"
        supportText="Anyone with the link can track this parcel on its way to Toukh."
        variant="default"
      >
        Copy tracking link
      </TooltipContent>
    </Tooltip>
  </div>
</TooltipProvider>`

const shortcutCode = `<TooltipProvider delayDuration={0}>
  <div className="grid grid-cols-3 place-items-center gap-x-8 gap-y-16 pt-12">
    {/* Small tooltips render the "/" shortcut chip by default. */}
    <Tooltip open>
      <TooltipTrigger asChild>
        <Button aria-label="Default shortcut" size="icon-md" variant="secondary">
          <InfoIcon aria-hidden="true" />
        </Button>
      </TooltipTrigger>
      <TooltipContent forceMount pointerPosition="top-center">
        Search
      </TooltipContent>
    </Tooltip>

    <Tooltip open>
      <TooltipTrigger asChild>
        <Button aria-label="Custom shortcut" size="icon-md" variant="outline">
          <SettingsIcon aria-hidden="true" />
        </Button>
      </TooltipTrigger>
      <TooltipContent
        forceMount
        pointerPosition="top-center"
        shortcut="⌘K"
        variant="default"
      >
        Command palette
      </TooltipContent>
    </Tooltip>

    <Tooltip open>
      <TooltipTrigger asChild>
        <Button aria-label="No shortcut" size="icon-md" variant="secondary">
          <InfoIcon aria-hidden="true" />
        </Button>
      </TooltipTrigger>
      <TooltipContent
        forceMount
        pointerPosition="top-center"
        showShortcut={false}
      >
        No shortcut
      </TooltipContent>
    </Tooltip>
  </div>
</TooltipProvider>`

const pointerCode = `<TooltipProvider delayDuration={0}>
  <div className="grid grid-cols-2 place-items-center gap-x-10 gap-y-16 pt-12">
    <Tooltip open>
      <TooltipTrigger asChild>
        <Button aria-label="With pointer" size="icon-md" variant="secondary">
          <InfoIcon aria-hidden="true" />
        </Button>
      </TooltipTrigger>
      <TooltipContent forceMount pointerPosition="top-center">
        With pointer
      </TooltipContent>
    </Tooltip>

    <Tooltip open>
      <TooltipTrigger asChild>
        <Button aria-label="No pointer" size="icon-md" variant="secondary">
          <SettingsIcon aria-hidden="true" />
        </Button>
      </TooltipTrigger>
      <TooltipContent forceMount pointerPosition="none" showPointer={false}>
        No pointer
      </TooltipContent>
    </Tooltip>
  </div>
</TooltipProvider>`

const pointerPositionsCode = `import { tooltipPointerPositions } from "./shared/specs"

<TooltipProvider delayDuration={0}>
  <div
    dir="ltr"
    className="grid min-h-[560px] grid-cols-1 gap-x-16 gap-y-20 sm:grid-cols-2 lg:grid-cols-3"
  >
    {tooltipPointerPositions.map((pointerPosition) => (
      <Tooltip key={pointerPosition} open>
        <TooltipTrigger asChild>
          <Button
            aria-label={pointerPosition}
            size="icon-md"
            variant={pointerPosition.includes("bottom") ? "outline" : "secondary"}
          >
            <InfoIcon aria-hidden="true" />
          </Button>
        </TooltipTrigger>
        <TooltipContent
          forceMount
          pointerPosition={pointerPosition}
          showPointer={pointerPosition !== "none"}
          variant={pointerPosition.includes("bottom") ? "default" : "dark"}
        >
          More information
        </TooltipContent>
      </Tooltip>
    ))}
  </div>
</TooltipProvider>`

const rtlCode = `<TooltipProvider delayDuration={0}>
  <div dir="rtl" className="grid gap-y-24">
    <div className="grid min-h-[560px] grid-cols-1 gap-x-16 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
      {tooltipPointerPositions.map((pointerPosition) => (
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

    <div className="grid place-items-center pb-12 pt-12">
      <Tooltip open>
        <TooltipTrigger asChild>
          <Button variant="outline">نسخ رابط التتبّع</Button>
        </TooltipTrigger>
        <TooltipContent
          dir="rtl"
          forceMount
          pointerPosition="top-left"
          size="lg"
          supportText="يمكن لأي شخص لديه الرابط تتبّع هذه الشحنة في طريقها إلى طوخ."
          variant="default"
        >
          نسخ رابط التتبّع
        </TooltipContent>
      </Tooltip>
    </div>
  </div>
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
      description="Radix-backed tooltip primitive matched to the Figma Tooltip matrix: dark and default surfaces, small and large sizes, every pointer position, shortcut chip, close affordance, and bilingual RTL layout."
      tokens={tokens}
      base={{
        children: (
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
    description:
      "Dark is the default high-contrast help surface; default is the raised light surface for dense or dark product areas.",
    code: variantsCode,
    children: (
      <TooltipProvider delayDuration={0}>
        <div className="grid w-full grid-cols-2 place-items-center gap-x-10 gap-y-16 pt-12">
          <Tooltip open>
            <TooltipTrigger asChild>
              <Button
                aria-label="Dark surface"
                size="icon-md"
                variant="secondary"
              >
                <InfoIcon aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent
              forceMount
              pointerPosition="top-left"
              variant="dark"
            >
              More information
            </TooltipContent>
          </Tooltip>

          <Tooltip open>
            <TooltipTrigger asChild>
              <Button
                aria-label="Default surface"
                size="icon-md"
                variant="outline"
              >
                <InfoIcon aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent
              forceMount
              pointerPosition="bottom-center"
              variant="default"
            >
              More information
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Small is a single line with an optional shortcut; large adds support text and a close affordance on both surfaces.",
    code: sizesCode,
    children: (
      <TooltipProvider delayDuration={0}>
        <div className="grid w-full gap-x-20 gap-y-24 py-12 sm:grid-cols-2 sm:place-items-center">
          <Tooltip open>
            <TooltipTrigger asChild>
              <Button variant="secondary">Dark large</Button>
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

          <Tooltip open>
            <TooltipTrigger asChild>
              <Button variant="outline">Default large</Button>
            </TooltipTrigger>
            <TooltipContent
              forceMount
              pointerPosition="top-center"
              size="lg"
              supportText={supportText}
              variant="default"
            >
              Copy tracking link
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    ),
  },
  {
    id: "shortcut",
    title: "Shortcut",
    description:
      "Small tooltips render the `/` shortcut chip by default; pass `shortcut` for a custom key or `showShortcut={false}` to drop it.",
    code: shortcutCode,
    children: (
      <TooltipProvider delayDuration={0}>
        <div className="grid w-full grid-cols-3 place-items-center gap-x-8 gap-y-16 pt-12">
          <Tooltip open>
            <TooltipTrigger asChild>
              <Button
                aria-label="Default shortcut"
                size="icon-md"
                variant="secondary"
              >
                <InfoIcon aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent forceMount pointerPosition="top-center">
              Search
            </TooltipContent>
          </Tooltip>

          <Tooltip open>
            <TooltipTrigger asChild>
              <Button
                aria-label="Custom shortcut"
                size="icon-md"
                variant="outline"
              >
                <SettingsIcon aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent
              forceMount
              pointerPosition="top-center"
              shortcut="⌘K"
              variant="default"
            >
              Command palette
            </TooltipContent>
          </Tooltip>

          <Tooltip open>
            <TooltipTrigger asChild>
              <Button
                aria-label="No shortcut"
                size="icon-md"
                variant="secondary"
              >
                <InfoIcon aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent
              forceMount
              pointerPosition="top-center"
              showShortcut={false}
            >
              No shortcut
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    ),
  },
  {
    id: "pointer",
    title: "Pointer",
    description:
      "The pointer can be dropped entirely; `pointerPosition=\"none\"` also tightens the side offset to the pointerless spacing alias.",
    code: pointerCode,
    children: (
      <TooltipProvider delayDuration={0}>
        <div className="grid w-full grid-cols-2 place-items-center gap-x-10 gap-y-16 pt-12">
          <Tooltip open>
            <TooltipTrigger asChild>
              <Button
                aria-label="With pointer"
                size="icon-md"
                variant="secondary"
              >
                <InfoIcon aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent forceMount pointerPosition="top-center">
              With pointer
            </TooltipContent>
          </Tooltip>

          <Tooltip open>
            <TooltipTrigger asChild>
              <Button
                aria-label="No pointer"
                size="icon-md"
                variant="secondary"
              >
                <SettingsIcon aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent
              forceMount
              pointerPosition="none"
              showPointer={false}
            >
              No pointer
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    ),
  },
  {
    id: "pointer-positions",
    title: "Pointer positions",
    description:
      "Every Figma pointer position. Top and bottom left/right resolve through logical start/end so the document direction is respected.",
    code: pointerPositionsCode,
    children: (
      <TooltipProvider delayDuration={0}>
        <div
          dir="ltr"
          className="grid min-h-[560px] w-full grid-cols-1 gap-x-16 gap-y-20 sm:grid-cols-2 lg:grid-cols-3"
        >
          {tooltipPointerPositions.map((pointerPosition) => (
            <Tooltip key={pointerPosition} open>
              <TooltipTrigger asChild>
                <Button
                  aria-label={pointerPosition}
                  size="icon-md"
                  variant={
                    pointerPosition.includes("bottom") ? "outline" : "secondary"
                  }
                >
                  <InfoIcon aria-hidden="true" />
                </Button>
              </TooltipTrigger>
              <TooltipContent
                forceMount
                pointerPosition={pointerPosition}
                showPointer={pointerPosition !== "none"}
                variant={
                  pointerPosition.includes("bottom") ? "default" : "dark"
                }
              >
                More information
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content mirrors pointer offsets and slot placement, while the physical shortcut remains left to right inside the RTL tooltip.",
    code: rtlCode,
    children: (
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
    ),
  },
]
