import {
  Info as InfoIcon,
  Settings as SettingsIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const supportText =
  "Anyone with the link can track this parcel."
const rtlLabel = "معلومات اكثر"
const rtlLinkLabel = "نسخ رابط التتبّع"
const rtlSupportText =
  "يمكن لأي شخص لديه الرابط تتبّع هذه الشحنة."

export function TooltipDemo() {
  return (
    <TooltipProvider delayDuration={0}>
      <div className="grid gap-[var(--bh-space-6xl-32)]">
        <div className="flex flex-wrap items-center gap-[var(--bh-space-6xl-32)]">
          <Tooltip defaultOpen>
            <TooltipTrigger asChild>
              <Button size="icon-lg" variant="secondary" aria-label="More information">
                <InfoIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent pointerPosition="top-left">
              More information
            </TooltipContent>
          </Tooltip>

          <Tooltip defaultOpen>
            <TooltipTrigger asChild>
              <Button size="icon-lg" variant="outline" aria-label="Settings help">
                <SettingsIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent pointerPosition="bottom-center" variant="default">
              More information
            </TooltipContent>
          </Tooltip>

          <Tooltip defaultOpen>
            <TooltipTrigger asChild>
              <Button size="icon-lg" variant="ghost-primary" aria-label="No pointer help">
                <InfoIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent pointerPosition="none" showPointer={false}>
              More information
            </TooltipContent>
          </Tooltip>
        </div>

        <div className="flex flex-wrap items-center gap-[var(--bh-space-6xl-32)]">
          <Tooltip defaultOpen>
            <TooltipTrigger asChild>
              <Button variant="secondary">Dark large</Button>
            </TooltipTrigger>
            <TooltipContent
              pointerPosition="center-right"
              size="lg"
              supportText={supportText}
            >
              Copy tracking link
            </TooltipContent>
          </Tooltip>

          <Tooltip defaultOpen>
            <TooltipTrigger asChild>
              <Button variant="outline">Default large</Button>
            </TooltipTrigger>
            <TooltipContent
              pointerPosition="top-center"
              size="lg"
              supportText={supportText}
              variant="default"
            >
              Copy tracking link
            </TooltipContent>
          </Tooltip>
        </div>

        <div dir="rtl" className="flex flex-wrap items-center gap-[var(--bh-space-6xl-32)]">
          <Tooltip defaultOpen>
            <TooltipTrigger asChild>
              <Button size="icon-lg" variant="secondary" aria-label={rtlLabel}>
                <InfoIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent dir="rtl" pointerPosition="top-left">
              {rtlLabel}
            </TooltipContent>
          </Tooltip>

          <Tooltip defaultOpen>
            <TooltipTrigger asChild>
              <Button variant="outline">{rtlLinkLabel}</Button>
            </TooltipTrigger>
            <TooltipContent
              dir="rtl"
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
  )
}
