import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import {
  arabicSocialButtonMessages,
  SocialButton,
} from "@/components/ui/social-button"
import {
  socialButtonPlatforms,
  socialButtonStates,
  socialButtonVariants,
  type SocialButtonPlatform,
  type SocialButtonPlatformSpec,
  type SocialButtonSize,
  type SocialButtonState,
  type SocialButtonVariant,
} from "./shared/specs"

const baseCode = `import { SocialButton } from "@/components/ui/social-button"

export function SocialButtonBase() {
  return <SocialButton platform="google" />
}`

const platformsCode = `<div className="flex flex-wrap items-center gap-3">
  {["apple", "facebook", "google", "linkedin", "twitter", "whatsapp"].map((platform) => (
    <SocialButton key={platform} platform={platform} />
  ))}
</div>`

const variantsCode = `{/* Solid */}
<SocialButton platform="facebook" />

{/* Outlined */}
<SocialButton platform="facebook" variant="outline" />`

const sizesCode = `{/* Label + icon, 36px tall and platform-width locked */}
<SocialButton platform="whatsapp" />

{/* Icon only, 36px square, label moves to aria-label */}
<SocialButton platform="whatsapp" size="icon" />
<SocialButton platform="whatsapp" size="icon" variant="outline" />`

const statesCode = `{/* Default */}
<SocialButton platform="linkedin" />

{/* Disabled */}
<SocialButton disabled platform="linkedin" />`

const linkCode = `<SocialButton asChild platform="google" variant="outline">
  <a href="#social-button" />
</SocialButton>`

const matrixCode = `{/* One row per platform: solid, outlined, icon outlined, icon solid */}
<SocialButton platform="apple" variant="solid" />
<SocialButton platform="apple" variant="outline" />
<SocialButton platform="apple" size="icon" variant="outline" />
<SocialButton platform="apple" size="icon" variant="solid" />`

const rtlCode = `{/* Explicit Arabic label */}
<div dir="rtl" className="flex flex-wrap items-center gap-3">
  <SocialButton label="تسجيل الدخول بأبل" platform="apple" variant="outline" />
</div>

{/* Or the shipped Arabic message table */}
<div dir="rtl" className="flex flex-wrap items-center gap-3">
  <SocialButton
    dir="rtl"
    messages={arabicSocialButtonMessages}
    platform="apple"
  />
</div>`

export function SocialButtonPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="social-button"
      title="Social Button"
      description="Social sign-in buttons from Figma node 165:12883: six platform palettes, solid and outlined variants, icon-only mode, disabled state, link composition, and Arabic labels on a mirrored layout."
      tokens={tokens}
      base={{
        children: <SocialButton data-audit-social-button platform="google" />,
        code: baseCode,
        description:
          "A solid Google button with no options applied: 36px tall, 8px radius, platform-locked width, and the shared social button shadow.",
      }}
      anatomy={{
        description:
          "Measured from the live button. The width comes from a per-platform token, so the label never changes the box.",
        options: [
          {
            id: "size",
            label: "Size",
            values: [
              { id: "default", label: "default" },
              { id: "icon", label: "icon" },
            ],
          },
          {
            id: "variant",
            label: "Variant",
            values: socialButtonVariants.map((variant) => ({
              id: variant.id,
              label: variant.label,
            })),
          },
          {
            id: "platform",
            label: "Platform",
            values: socialButtonPlatforms.map((platform) => ({
              id: platform.id,
              label: platform.label,
            })),
          },
        ],
        render: (selection) => (
          <SocialButton
            platform={selection.platform as SocialButtonPlatform}
            size={selection.size as SocialButtonSize}
            variant={selection.variant as SocialButtonVariant}
          />
        ),
      }}
      alternatives={socialButtonAlternatives}
    />
  )
}

function SocialMatrixHeader({ label }: { label: string }) {
  return (
    <div className="flex min-h-10 items-center rounded-md bg-muted px-3 py-2 text-xs font-medium text-muted-foreground">
      {label}
    </div>
  )
}

function SocialButtonCell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-12 items-center justify-center rounded-md bg-background px-3 py-2">
      {children}
    </div>
  )
}

function SocialButtonStatePreview({
  platform,
  variant,
  state,
  size = "default",
}: {
  platform: SocialButtonPlatformSpec
  variant: SocialButtonVariant
  state: SocialButtonState
  size?: SocialButtonSize
}) {
  return (
    <SocialButton
      data-audit-social-button
      disabled={state === "disabled"}
      label={platform.labelEn}
      platform={platform.id}
      size={size}
      variant={variant}
    />
  )
}

const socialButtonAlternatives: DocAlternative[] = [
  {
    id: "platforms",
    title: "Platforms",
    description:
      "Six platform palettes. Each one owns its background, hover, border, icon color, and a width token sized to its own label.",
    code: platformsCode,
    children: (
      <div className="flex w-full flex-wrap items-center gap-3">
        {socialButtonPlatforms.map((platform) => (
          <SocialButton
            key={`solid-${platform.id}`}
            data-audit-social-button
            label={platform.labelEn}
            platform={platform.id}
          />
        ))}
      </div>
    ),
  },
  {
    id: "variants",
    title: "Variants",
    description:
      "Solid paints the platform color across the surface; outlined keeps a neutral raised surface and tints only the brand icon.",
    code: variantsCode,
    children: (
      <div className="grid w-full gap-3">
        {socialButtonVariants.map((variant) => (
          <div
            key={variant.id}
            className="flex min-w-0 flex-wrap items-center gap-3"
          >
            {socialButtonPlatforms.map((platform) => (
              <SocialButton
                key={`${variant.id}-${platform.id}`}
                data-audit-social-button
                label={platform.labelEn}
                platform={platform.id}
                variant={variant.id}
              />
            ))}
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "The default size keeps the label; `size=\"icon\"` collapses to a 36px square and promotes the platform label to `aria-label`.",
    code: sizesCode,
    children: (
      <div className="grid w-full gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          {socialButtonPlatforms.map((platform) => (
            <SocialButton
              key={`size-default-${platform.id}`}
              data-audit-social-button
              label={platform.labelEn}
              platform={platform.id}
            />
          ))}
        </div>
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          {socialButtonPlatforms.map((platform) => (
            <SocialButton
              key={`size-icon-outline-${platform.id}`}
              data-audit-social-button
              platform={platform.id}
              size="icon"
              variant="outline"
            />
          ))}
          {socialButtonPlatforms.map((platform) => (
            <SocialButton
              key={`size-icon-solid-${platform.id}`}
              data-audit-social-button
              platform={platform.id}
              size="icon"
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "states",
    title: "Interaction states",
    description:
      "Default and disabled from the Figma component set, per platform and across all four variant/size pairings. Hover and focus-visible stay native CSS states.",
    code: statesCode,
    children: (
      <div className="grid w-full gap-4 xl:grid-cols-2">
        {socialButtonPlatforms.map((platform) => (
          <div
            key={platform.id}
            className="min-w-0 rounded-md border border-border bg-card p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="text-sm font-semibold">{platform.label}</h4>
                <p className="text-xs text-muted-foreground">
                  {platform.solidBg} solid / {platform.outlineIcon} outline icon
                </p>
              </div>
              <p className="text-xs text-muted-foreground">
                Hugs its label ({platform.width.ltr}px in Figma)
              </p>
            </div>

            <div className="mt-4 overflow-x-auto">
              <div className="grid min-w-[560px] grid-cols-[5.5rem_repeat(4,minmax(5.5rem,1fr))] gap-3 text-sm">
                <SocialMatrixHeader label="State" />
                <SocialMatrixHeader label="Solid" />
                <SocialMatrixHeader label="Outlined" />
                <SocialMatrixHeader label="Icon outline" />
                <SocialMatrixHeader label="Icon solid" />

                {socialButtonStates.map((state) => (
                  <React.Fragment key={`${platform.id}-${state.id}`}>
                    <div className="flex items-center rounded-md bg-background px-3 py-2 text-xs font-medium">
                      {state.label}
                    </div>
                    <SocialButtonCell>
                      <SocialButtonStatePreview
                        platform={platform}
                        variant="solid"
                        state={state.id}
                      />
                    </SocialButtonCell>
                    <SocialButtonCell>
                      <SocialButtonStatePreview
                        platform={platform}
                        variant="outline"
                        state={state.id}
                      />
                    </SocialButtonCell>
                    <SocialButtonCell>
                      <SocialButtonStatePreview
                        platform={platform}
                        variant="outline"
                        size="icon"
                        state={state.id}
                      />
                    </SocialButtonCell>
                    <SocialButtonCell>
                      <SocialButtonStatePreview
                        platform={platform}
                        variant="solid"
                        size="icon"
                        state={state.id}
                      />
                    </SocialButtonCell>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "matrix",
    title: "Platform matrix",
    description:
      "The default-state Figma matrix: every platform against solid, outlined, outlined icon-only, and solid icon-only, with its LTR and RTL width tokens.",
    code: matrixCode,
    children: (
      <div className="w-full min-w-0 overflow-x-auto rounded-md border border-border bg-card">
        <div className="min-w-[920px] p-4">
          <div className="grid grid-cols-[9rem_repeat(4,minmax(9rem,1fr))] gap-3 text-sm">
            <SocialMatrixHeader label="Platform" />
            <SocialMatrixHeader label="Solid" />
            <SocialMatrixHeader label="Outlined" />
            <SocialMatrixHeader label="Icon outline" />
            <SocialMatrixHeader label="Icon solid" />

            {socialButtonPlatforms.map((platform) => (
              <React.Fragment key={platform.id}>
                <div className="flex min-h-12 flex-col justify-center rounded-md bg-background px-3 py-2">
                  <p className="font-medium">{platform.label}</p>
                  <p className="text-xs text-muted-foreground">
                    Hugs its label ({platform.width.ltr}px in Figma)
                  </p>
                </div>
                <SocialButtonCell>
                  <SocialButtonStatePreview
                    platform={platform}
                    variant="solid"
                    state="default"
                  />
                </SocialButtonCell>
                <SocialButtonCell>
                  <SocialButtonStatePreview
                    platform={platform}
                    variant="outline"
                    state="default"
                  />
                </SocialButtonCell>
                <SocialButtonCell>
                  <SocialButtonStatePreview
                    platform={platform}
                    variant="outline"
                    size="icon"
                    state="default"
                  />
                </SocialButtonCell>
                <SocialButtonCell>
                  <SocialButtonStatePreview
                    platform={platform}
                    variant="solid"
                    size="icon"
                    state="default"
                  />
                </SocialButtonCell>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "link",
    title: "As a link",
    description:
      "`asChild` renders the button as an anchor for OAuth redirects while keeping the platform surface, icon, and focus treatment.",
    code: linkCode,
    children: (
      <div className="flex w-full flex-wrap items-center gap-3">
        <SocialButton
          data-audit-social-button
          asChild
          platform="google"
          variant="outline"
        >
          <a href="#social-button" />
        </SocialButton>
        <SocialButton data-audit-social-button asChild platform="apple">
          <a href="#social-button" />
        </SocialButton>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic labels through the explicit `label` prop or the shipped `arabicSocialButtonMessages` table. The mirrored layout swaps to the wider RTL width tokens.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-4">
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          {socialButtonPlatforms.map((platform) => (
            <SocialButton
              key={`rtl-${platform.id}`}
              data-audit-social-button
              label={platform.labelAr}
              platform={platform.id}
              variant="outline"
            />
          ))}
        </div>
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          {socialButtonPlatforms.map((platform) => (
            <SocialButton
              key={`rtl-solid-${platform.id}`}
              data-audit-social-button
              label={platform.labelAr}
              platform={platform.id}
            />
          ))}
        </div>
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          {socialButtonPlatforms.map((platform) => (
            <SocialButton
              key={`rtl-messages-${platform.id}`}
              data-audit-social-button
              dir="rtl"
              messages={arabicSocialButtonMessages}
              platform={platform.id}
            />
          ))}
        </div>
      </div>
    ),
  },
]
