import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import {
  SlideoutFiltersExample,
  SlideoutPaymentDetailExample,
  SlideoutPaymentFormExample,
  SlideoutUserProfileExample,
} from "./slideout-examples"
import { Button } from "@/components/ui/button"
import {
  Slideout,
  SlideoutBody,
  SlideoutClose,
  SlideoutContent,
  SlideoutDescription,
  SlideoutFooter,
  SlideoutHeader,
  SlideoutTitle,
  SlideoutTrigger,
  type SlideoutContentProps,
  type SlideoutSide,
  type SlideoutSize,
  type SlideoutVariant,
} from "@/components/ui/slideout"

type Panel = "filters" | "payment" | "profile"

// Each panel gets a heading, header action and primary action that fit it.
const chrome = {
  ltr: {
    cancel: "Cancel",
    close: "Close",
    filters: { action: "Clear all", primary: "Apply", title: "Filters" },
    payment: { action: "Share", primary: "Done", title: "Payment" },
    profile: { action: "Edit", primary: "Done", title: "Profile" },
  },
  rtl: {
    cancel: "إلغاء",
    close: "إغلاق",
    filters: { action: "مسح الكل", primary: "تطبيق", title: "عوامل التصفية" },
    payment: { action: "مشاركة", primary: "تم", title: "الدفعة" },
    profile: { action: "تعديل", primary: "تم", title: "الملف الشخصي" },
  },
} as const

const bodyTextClassName =
  "text-[length:var(--bh-text-body-md-regular-font-size)] leading-[var(--bh-text-body-md-regular-line-height)] text-[var(--bh-content-subtle)]"

type PanelOptions = {
  action?: boolean
  dir?: "ltr" | "rtl"
  footer?: "both" | "primary" | "none"
  panel?: Panel
  side?: SlideoutSide
  size?: SlideoutSize
  variant?: SlideoutVariant
}

/** The header, body and footer of one panel, as an app would write them. */
function PanelParts({
  action = true,
  children,
  dir = "ltr",
  footer = "both",
  panel = "filters",
}: PanelOptions & { children: React.ReactNode }) {
  const text = chrome[dir]
  const copy = text[panel]

  return (
    <>
      <SlideoutHeader
        action={
          action ? (
            <Button inline size="lg" type="button" variant="link">
              {copy.action}
            </Button>
          ) : undefined
        }
      >
        <SlideoutTitle>{copy.title}</SlideoutTitle>
      </SlideoutHeader>
      <SlideoutBody>{children}</SlideoutBody>
      {footer === "none" ? null : (
        <SlideoutFooter>
          {footer === "both" ? (
            <SlideoutClose asChild>
              <Button size="lg" variant="soft">
                {text.cancel}
              </Button>
            </SlideoutClose>
          ) : null}
          <SlideoutClose asChild>
            <Button size="lg">{copy.primary}</Button>
          </SlideoutClose>
        </SlideoutFooter>
      )}
    </>
  )
}

/** Props that keep a docs panel open and still: no focus grab, no dismissal. */
const pinnedContentProps = {
  "aria-describedby": undefined,
  style: { animation: "none" },
  onEscapeKeyDown: (event: Event) => event.preventDefault(),
  onInteractOutside: (event: Event) => event.preventDefault(),
  onOpenAutoFocus: (event: Event) => event.preventDefault(),
} satisfies Partial<SlideoutContentProps>

/**
 * Docs only: renders an open panel in the page flow at its real width and its
 * natural height, so no example scrolls. In an app it opens over the page at full
 * height and its body scrolls.
 */
function InlineSlideout({
  children,
  className,
  dir,
  label,
  size = "sm",
  variant = "floating",
}: {
  children: React.ReactNode
  className?: string
  dir?: "ltr" | "rtl"
  label?: string
  size?: SlideoutSize
  variant?: SlideoutVariant
}) {
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null)

  return (
    <figure className="m-0 grid w-full min-w-0 justify-items-center gap-[var(--bh-space-md-8)]">
      {label ? (
        <figcaption className="text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] text-[var(--bh-content-subtle)]">
          {label}
        </figcaption>
      ) : null}
      <div className={`flex w-full min-w-0 justify-center ${className ?? ""}`} dir={dir} ref={setStage}>
        {stage ? (
          <Slideout modal={false} open>
            <SlideoutContent
              {...pinnedContentProps}
              className="!relative !inset-auto !max-w-full max-h-none"
              closeLabel={chrome[dir ?? "ltr"].close}
              container={stage}
              dir={dir}
              size={size}
              variant={variant}
            >
              {children}
            </SlideoutContent>
          </Slideout>
        ) : null}
      </div>
    </figure>
  )
}

/**
 * Docs only: a small screen with the panel open at its real place, so the
 * floating gap and the full edge show. `contain: layout` makes the frame the
 * panel's containing block.
 */
function ScreenSlideout({
  children,
  label,
  side = "end",
  size = "sm",
  variant = "floating",
}: {
  children: React.ReactNode
  label?: string
  side?: SlideoutSide
  size?: SlideoutSize
  variant?: SlideoutVariant
}) {
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null)

  return (
    <figure className="m-0 grid w-full min-w-0 gap-[var(--bh-space-md-8)]">
      {label ? (
        <figcaption className="text-center text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] text-[var(--bh-content-subtle)]">
          {label}
        </figcaption>
      ) : null}
      <div
        className="relative h-[var(--bh-space-19xl-384)] w-full overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-dim)] [contain:layout]"
        ref={setStage}
      >
        {stage ? (
          <Slideout modal={false} open>
            <SlideoutContent
              {...pinnedContentProps}
              closeLabel={chrome.ltr.close}
              container={stage}
              side={side}
              size={size}
              variant={variant}
            >
              {children}
            </SlideoutContent>
          </Slideout>
        ) : null}
      </div>
    </figure>
  )
}

// Writes a panel's code the way an app would, so it matches the preview.
function panelCode({
  action = true,
  body,
  dir = "ltr",
  footer = "both",
  panel = "filters",
  side,
  size,
  trigger = "Open",
  variant,
}: PanelOptions & { body: string; trigger?: string }) {
  const text = chrome[dir]
  const copy = text[panel]
  const contentProps = [
    dir === "rtl" ? `closeLabel="${text.close}"` : null,
    dir === "rtl" ? `dir="rtl"` : null,
    side ? `side="${side}"` : null,
    size ? `size="${size}"` : null,
    variant ? `variant="${variant}"` : null,
  ].filter(Boolean)
  const header = action
    ? `<SlideoutHeader
      action={
        <Button inline size="lg" type="button" variant="link">
          ${copy.action}
        </Button>
      }
    >`
    : "<SlideoutHeader>"
  const footerCode =
    footer === "none"
      ? ""
      : `
    <SlideoutFooter>${
        footer === "both"
          ? `
      <SlideoutClose asChild>
        <Button size="lg" variant="soft">
          ${text.cancel}
        </Button>
      </SlideoutClose>`
          : ""
      }
      <SlideoutClose asChild>
        <Button size="lg">${copy.primary}</Button>
      </SlideoutClose>
    </SlideoutFooter>`

  return `<Slideout>
  <SlideoutTrigger asChild>
    <Button variant="outline">${trigger}</Button>
  </SlideoutTrigger>
  <SlideoutContent${contentProps.length ? ` ${contentProps.join(" ")}` : ""}>
    ${header}
      <SlideoutTitle>${copy.title}</SlideoutTitle>
    </SlideoutHeader>
    <SlideoutBody>
      ${body}
    </SlideoutBody>${footerCode}
  </SlideoutContent>
</Slideout>`
}

const shortBody = `<p>Showing all client tasks</p>`

const baseCode = `import { Button } from "@/components/ui/button"
import {
  Slideout,
  SlideoutBody,
  SlideoutClose,
  SlideoutContent,
  SlideoutFooter,
  SlideoutHeader,
  SlideoutTitle,
  SlideoutTrigger,
} from "@/components/ui/slideout"

export function SlideoutBase() {
  return (
${panelCode({ body: "<SlideoutFiltersExample />", size: "sm", trigger: "Filters" })
  .split("\n")
  .map((line) => `    ${line}`)
  .join("\n")}
  )
}`

function LiveExample() {
  return (
    <div className="flex flex-wrap gap-[var(--bh-space-md-8)]">
      {(["floating", "full"] as const).map((variant) => (
        <Slideout key={variant}>
          <SlideoutTrigger asChild>
            <Button size="md" variant="outline">
              {variant === "floating" ? "Open floating" : "Open full"}
            </Button>
          </SlideoutTrigger>
          <SlideoutContent data-audit-slideout size="sm" variant={variant}>
            <PanelParts>
              <SlideoutFiltersExample />
            </PanelParts>
          </SlideoutContent>
        </Slideout>
      ))}
    </div>
  )
}

function ControlledExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button onClick={() => setOpen(true)} size="md">
        Open from outside
      </Button>
      <p className={bodyTextClassName}>The slideout is {open ? "open" : "closed"}.</p>
      <Slideout onOpenChange={setOpen} open={open}>
        <SlideoutContent data-audit-slideout size="sm">
          <SlideoutHeader>
            <SlideoutTitle>Leave approved</SlideoutTitle>
            <SlideoutDescription>Laila approved your leave for 24–25 November.</SlideoutDescription>
          </SlideoutHeader>
          <SlideoutBody>
            <p className={bodyTextClassName}>Your calendar now shows you as away.</p>
          </SlideoutBody>
          <SlideoutFooter>
            <Button onClick={() => setOpen(false)} size="lg" variant="soft">
              Done
            </Button>
          </SlideoutFooter>
        </SlideoutContent>
      </Slideout>
    </div>
  )
}

const controlledCode = `const [open, setOpen] = React.useState(false)

return (
  <>
    <Button onClick={() => setOpen(true)}>Open from outside</Button>
    <Slideout onOpenChange={setOpen} open={open}>
      <SlideoutContent size="sm">
        <SlideoutHeader>
          <SlideoutTitle>Leave approved</SlideoutTitle>
          <SlideoutDescription>Laila approved your leave for 24–25 November.</SlideoutDescription>
        </SlideoutHeader>
        <SlideoutBody>
          <p>Your calendar now shows you as away.</p>
        </SlideoutBody>
        <SlideoutFooter>
          <Button onClick={() => setOpen(false)} size="lg" variant="soft">
            Done
          </Button>
        </SlideoutFooter>
      </SlideoutContent>
    </Slideout>
  </>
)`

const sizes: SlideoutSize[] = ["sm", "md", "lg"]
const sizeWidths: Record<SlideoutSize, string> = { lg: "512", md: "384", sm: "320" }

export function SlideoutPage() {
  return (
    <ComponentDocPage
      componentId="slideout"
      title="Slideout"
      description="A side panel that slides over the page for details, filters or forms."
      base={{
        children: (
          <InlineSlideout size="sm">
            <PanelParts>
              <SlideoutFiltersExample />
            </PanelParts>
          </InlineSlideout>
        ),
        code: baseCode,
      }}
      alternatives={slideoutAlternatives}
    />
  )
}

const slideoutAlternatives: DocAlternative[] = [
  {
    id: "variants",
    title: "Floating and full",
    code: `${panelCode({ body: shortBody, size: "sm", trigger: "Open floating" })}

${panelCode({ body: shortBody, size: "sm", trigger: "Open full", variant: "full" })}`,
    children: (
      <div className="grid w-full gap-[var(--bh-space-5xl-24)]">
        {(["floating", "full"] as const).map((variant) => (
          <ScreenSlideout key={variant} label={variant} size="sm" variant={variant}>
            <PanelParts footer="primary">
              <p className={bodyTextClassName}>Showing all client tasks</p>
            </PanelParts>
          </ScreenSlideout>
        ))}
      </div>
    ),
  },
  {
    id: "live",
    title: "Open over the page",
    code: `${panelCode({ body: "<SlideoutFiltersExample />", size: "sm", trigger: "Open floating" })}

${panelCode({ body: "<SlideoutFiltersExample />", size: "sm", trigger: "Open full", variant: "full" })}`,
    children: <LiveExample />,
  },
  {
    id: "profile",
    title: "Profile",
    code: panelCode({ body: "<SlideoutUserProfileExample />", panel: "profile", size: "md" }),
    children: (
      <InlineSlideout size="md">
        <PanelParts panel="profile">
          <SlideoutUserProfileExample />
        </PanelParts>
      </InlineSlideout>
    ),
  },
  {
    id: "payment-details",
    title: "Payment details",
    code: panelCode({ body: "<SlideoutPaymentDetailExample />", panel: "payment", size: "lg" }),
    children: (
      <InlineSlideout size="lg">
        <PanelParts panel="payment">
          <SlideoutPaymentDetailExample />
        </PanelParts>
      </InlineSlideout>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: sizes
      .map((size) => panelCode({ body: shortBody, size, trigger: sizeWidths[size] }))
      .join("\n\n"),
    children: (
      <div className="flex w-full min-w-0 flex-wrap items-start justify-center gap-[var(--bh-space-6xl-32)]">
        {sizes.map((size) => (
          <div className="min-w-0 max-w-full" key={size}>
            <InlineSlideout label={`${size} · ${sizeWidths[size]}`} size={size}>
              <PanelParts>
                <p className={bodyTextClassName}>Showing all client tasks</p>
              </PanelParts>
            </InlineSlideout>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "mobile",
    title: "Mobile",
    code: panelCode({ body: "<SlideoutPaymentFormExample />", panel: "payment", size: "lg" }),
    children: (
      // Below 640 a side panel fills the screen. This frame stands in for a phone.
      <InlineSlideout className="mx-auto max-w-[375px]" size="lg" variant="full">
        <PanelParts panel="payment">
          <SlideoutPaymentFormExample />
        </PanelParts>
      </InlineSlideout>
    ),
  },
  {
    id: "placement",
    title: "Placement",
    code: (["start", "bottom"] as const)
      .map((side) => panelCode({ body: shortBody, footer: "primary", side, trigger: side }))
      .join("\n\n"),
    children: (
      <div className="grid w-full gap-[var(--bh-space-5xl-24)]">
        <ScreenSlideout label="start" side="start" size="sm">
          <PanelParts footer="primary">
            <p className={bodyTextClassName}>Showing all client tasks</p>
          </PanelParts>
        </ScreenSlideout>
        <ScreenSlideout label="bottom" side="bottom" size="sm">
          <PanelParts action={false} footer="none">
            <p className={bodyTextClassName}>Showing all client tasks</p>
          </PanelParts>
        </ScreenSlideout>
      </div>
    ),
  },
  {
    id: "without-header-action",
    title: "Without header action",
    code: panelCode({ action: false, body: shortBody, size: "sm" }),
    children: (
      <InlineSlideout size="sm">
        <PanelParts action={false}>
          <p className={bodyTextClassName}>Showing all client tasks</p>
        </PanelParts>
      </InlineSlideout>
    ),
  },
  {
    id: "without-footer",
    title: "Without footer",
    code: panelCode({ body: shortBody, footer: "none", size: "sm" }),
    children: (
      <InlineSlideout size="sm">
        <PanelParts footer="none">
          <p className={bodyTextClassName}>Showing all client tasks</p>
        </PanelParts>
      </InlineSlideout>
    ),
  },
  {
    id: "primary-only",
    title: "Primary action only",
    code: panelCode({ body: shortBody, footer: "primary", size: "sm" }),
    children: (
      <InlineSlideout size="sm">
        <PanelParts footer="primary">
          <p className={bodyTextClassName}>Showing all client tasks</p>
        </PanelParts>
      </InlineSlideout>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: controlledCode,
    children: <ControlledExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: panelCode({
      body: `<SlideoutUserProfileExample dir="rtl" />`,
      dir: "rtl",
      panel: "profile",
      size: "md",
      trigger: "الملف الشخصي",
    }),
    children: (
      <InlineSlideout dir="rtl" size="md">
        <PanelParts dir="rtl" panel="profile">
          <SlideoutUserProfileExample dir="rtl" />
        </PanelParts>
      </InlineSlideout>
    ),
  },
]
