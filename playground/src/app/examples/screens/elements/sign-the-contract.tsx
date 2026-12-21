import * as React from "react"
import {
  InkEraser as InkEraserIcon,
  Undo as UndoIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"
import {
  Edit as EditFilledIcon,
  Error as ErrorFilledIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500/filled"

import { Button, CloseButton } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Kbd } from "@/components/ui/kbd"
import { ToggleField } from "@/components/ui/toggle"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "The original contract signing dialog: a drawn signature, a terms toggle with its error and the sign actions.",
  components: ["Kbd", "Close button", "Button", "Divider", "Toggle"],
}

// The drawn signature from the Figma canvas (a 214 × 70 vector, 3px round stroke).
const signaturePath =
  "M 0 64.8 C 0.3 64.8 0.6 64.8 12.2 58.2 C 23.7 51.6 46.5 38.4 58.5 30.8 C 70.6 23.2 71.3 21.5 71.6 20.0 C 72.9 14.3 72.9 9.5 72.5 7.6 C 70.6 0.7 50.3 20.1 44.0 26.1 C 33.6 35.9 33.9 59.1 34.4 63.4 C 34.7 65.5 35.9 67.1 37.3 68.1 C 39.9 70.1 43.6 69.8 47.1 69.5 C 49.0 69.3 50.9 68.5 57.9 63.4 C 64.8 58.2 76.7 48.7 87.1 38.6 C 107.1 19.3 114.6 9.1 113.8 11.8 C 111.7 18.4 112.9 26.4 115.3 30.9 C 116.3 33.0 118.3 33.8 120.3 34.1 C 124.5 34.9 131.2 31.8 143.7 25.0 C 152.0 20.5 163.7 12.6 169.5 9.9 C 175.3 7.1 174.6 9.4 174.3 11.3 C 173.7 14.4 174.6 18.4 176.3 22.8 C 177.0 24.6 178.6 25.1 180.3 25.3 C 189.1 26.2 202.9 15.5 210.0 10.6 C 228.7 -2.2 180.7 33.4 172.3 36.8 C 166.4 39.1 151.7 34.8 138.8 27.0 C 126.7 19.6 117.0 3.5 111.5 2.3 C 105.0 0.8 98.6 -0.1 94.6 0.0 C 93.0 0.1 92.0 0.5 89 0.8"

export function Screen() {
  const [agreed, setAgreed] = React.useState(false)

  return (
    <section
      aria-label="Sign the contract"
      className={`${blockClass} flex w-full max-w-[555px] flex-col items-center rounded-[var(--bh-radius-4xl-20)] bg-[var(--bh-bg-default)] p-[var(--bh-space-md-8)] shadow-[var(--elevation-03)]`}
    >
      <header className="flex w-full items-center justify-between px-[var(--bh-space-4xl-20)] pt-[var(--bh-space-4xl-20)] pb-[22px] flex-wrap gap-2 @max-md/block:px-3">
        <h2 className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]">Sign the contract</h2>
        <div className="flex items-center gap-[var(--bh-space-md-8)]">
          <Kbd>ESC</Kbd>
          <CloseButton size="md" />
        </div>
      </header>

      <div className="flex w-full flex-col items-center gap-[var(--bh-space-3xl-16)]">
        <div className="flex w-full flex-col gap-[var(--bh-space-lg-10)] overflow-hidden rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-3xl-16)]">
          <div aria-label="Signature pad" className="relative h-[195px] w-full overflow-hidden" role="img">
            <svg
              aria-hidden="true"
              className="absolute top-[63px] left-1/2 max-w-full -translate-x-1/2 overflow-visible text-[var(--bh-border-strong)]"
              fill="none"
              height="70"
              viewBox="0 0 214.3 69.8"
              width="214"
            >
              <path d={signaturePath} stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
            </svg>
          </div>
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-[var(--bh-space-md-8)]">
              <Button size="sm" variant="ghost">
                <UndoIcon aria-hidden="true" data-icon="inline-start" />
                Back
              </Button>
              <Divider className="h-[var(--bh-space-4xl-20)]" direction="vertical" />
              <Button size="sm" variant="ghost">
                <InkEraserIcon aria-hidden="true" data-icon="inline-start" />
                Clear
              </Button>
            </div>
            <Button size="sm" variant="ghost">
              Save signature
            </Button>
          </div>
        </div>

        <div className="flex w-full flex-col gap-[var(--bh-space-5xl-24)] px-[var(--bh-space-4xl-20)] pb-[var(--bh-space-4xl-20)] @max-md/block:px-2">
          <div className="flex flex-col gap-[var(--bh-space-3xl-16)]">
            <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">
              This contract will be signed by and sent to the subsequent signee
            </p>
            <div className="flex flex-col overflow-hidden rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)]">
              <div className="p-[var(--bh-space-4xl-20)]">
                <ToggleField
                  checked={agreed}
                  label="By signing, I confirm that I have read and therefore agree to all contractual terms, which become legally binding"
                  onCheckedChange={setAgreed}
                  size="sm"
                />
              </div>
              {agreed ? null : (
                <div
                  className="flex items-center gap-[var(--bh-space-md-8)] bg-[var(--bh-bg-danger-subtle)] px-[var(--bh-space-4xl-20)] py-[var(--bh-space-xl-12)] text-[var(--bh-content-danger-strong)] @max-md/block:px-3"
                  role="alert"
                >
                  <ErrorFilledIcon aria-hidden="true" className="size-[18px] text-[var(--bh-content-danger-default)] shrink-0" />
                  <p className="m-0 bh-text-body-md-medium">Please confirm that you agree to all terms before signing</p>
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-[var(--bh-space-md-8)]">
              <EditFilledIcon aria-hidden="true" className="size-[18px] shrink-0 text-[var(--bh-content-muted)]" />
              <span className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">Manage signatures</span>
            </div>
            <div className="flex items-center gap-[var(--bh-space-xl-12)]">
              <Button size="lg" variant="soft">
                Cancel
              </Button>
              <Button size="lg">Sign the contract</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
