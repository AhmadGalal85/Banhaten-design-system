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

const platformIds = socialButtonPlatforms.map((platform) => platform.id)

const baseCode = `import { SocialButton } from "@/components/ui/social-button"

export function SocialButtonBase() {
  return <SocialButton platform="google" />
}`

const matrixCode = `{/* One row per platform: solid, outlined, icon outlined, icon solid */}
<SocialButton platform="apple" variant="solid" />
<SocialButton platform="apple" variant="outline" />
<SocialButton platform="apple" size="icon" variant="outline" />
<SocialButton platform="apple" size="icon" variant="solid" />`

const statesCode = `{/* Default */}
<SocialButton platform="linkedin" />

{/* Disabled */}
<SocialButton disabled platform="linkedin" />`

export function SocialButtonPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  void direction

  return (
    <ComponentDocPage
      componentId="social-button"
      title="Social Button"
      description="Deprecated: use Button with the provider's logo instead. Social Button remains available in 0.15.0."
      tokens={tokens}
      base={{
        children: <SocialButton data-audit-social-button platform="google" />,
        code: baseCode,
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

/** Solid, outlined, icon outline and icon solid, wrapping when they don't fit. */
function SocialVariantRow({
  platform,
  state,
}: {
  platform: SocialButtonPlatformSpec
  state: SocialButtonState
}) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-3">
      <SocialButtonStatePreview platform={platform} state={state} variant="solid" />
      <SocialButtonStatePreview platform={platform} state={state} variant="outline" />
      <SocialButtonStatePreview platform={platform} size="icon" state={state} variant="outline" />
      <SocialButtonStatePreview platform={platform} size="icon" state={state} variant="solid" />
    </div>
  )
}

const socialButtonAlternatives: DocAlternative[] = [
  {
    id: "platforms",
    title: "Platforms",
    code: `<div className="flex w-full flex-wrap items-center gap-3">
  {(["apple", "facebook", "google", "linkedin", "twitter", "whatsapp"] as const).map(
    (platform) => (
      <SocialButton key={platform} platform={platform} />
    )
  )}
</div>`,
    children: (
      <div className="flex w-full flex-wrap items-center gap-3">
        {platformIds.map((platform) => (
          <SocialButton data-audit-social-button key={platform} platform={platform} />
        ))}
      </div>
    ),
  },
  {
    id: "variants",
    title: "Outline",
    code: `<div className="flex w-full flex-wrap items-center gap-3">
  {(["apple", "facebook", "google", "linkedin", "twitter", "whatsapp"] as const).map(
    (platform) => (
      <SocialButton key={platform} platform={platform} variant="outline" />
    )
  )}
</div>`,
    children: (
      <div className="flex w-full flex-wrap items-center gap-3">
        {platformIds.map((platform) => (
          <SocialButton
            data-audit-social-button
            key={platform}
            platform={platform}
            variant="outline"
          />
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Icon only",
    code: `<div className="flex w-full flex-wrap items-center gap-3">
  {(["apple", "facebook", "google", "linkedin", "twitter", "whatsapp"] as const).map(
    (platform) => (
      <SocialButton key={platform} platform={platform} size="icon" />
    )
  )}
  {(["apple", "facebook", "google", "linkedin", "twitter", "whatsapp"] as const).map(
    (platform) => (
      <SocialButton
        key={\`outline-\${platform}\`}
        platform={platform}
        size="icon"
        variant="outline"
      />
    )
  )}
</div>`,
    children: (
      <div className="flex w-full flex-wrap items-center gap-3">
        {platformIds.map((platform) => (
          <SocialButton
            data-audit-social-button
            key={platform}
            platform={platform}
            size="icon"
          />
        ))}
        {platformIds.map((platform) => (
          <SocialButton
            data-audit-social-button
            key={`outline-${platform}`}
            platform={platform}
            size="icon"
            variant="outline"
          />
        ))}
      </div>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: `<div className="flex w-full flex-wrap items-center gap-3">
  <SocialButton disabled platform="google" />
  <SocialButton disabled platform="google" variant="outline" />
  <SocialButton disabled platform="google" size="icon" />
</div>`,
    children: (
      <div className="flex w-full flex-wrap items-center gap-3">
        <SocialButton data-audit-social-button disabled platform="google" />
        <SocialButton data-audit-social-button disabled platform="google" variant="outline" />
        <SocialButton data-audit-social-button disabled platform="google" size="icon" />
      </div>
    ),
  },
  {
    id: "label",
    title: "Custom label",
    code: `<div className="flex w-full flex-wrap items-center gap-3">
  <SocialButton label="Continue with Google" platform="google" />
  <SocialButton label="Continue with Apple" platform="apple" variant="outline" />
</div>`,
    children: (
      <div className="flex w-full flex-wrap items-center gap-3">
        <SocialButton data-audit-social-button label="Continue with Google" platform="google" />
        <SocialButton
          data-audit-social-button
          label="Continue with Apple"
          platform="apple"
          variant="outline"
        />
      </div>
    ),
  },
  {
    id: "link",
    title: "As a link",
    code: `<div className="flex w-full flex-wrap items-center gap-3">
  <SocialButton asChild platform="google" variant="outline">
    <a href="#social-button" />
  </SocialButton>
  <SocialButton asChild platform="apple">
    <a href="#social-button" />
  </SocialButton>
</div>`,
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
    title: "Right to left",
    code: `<div dir="rtl" className="flex w-full flex-wrap items-center gap-3">
  {(["apple", "facebook", "google", "linkedin", "twitter", "whatsapp"] as const).map(
    (platform) => (
      <SocialButton
        key={platform}
        messages={arabicSocialButtonMessages}
        platform={platform}
      />
    )
  )}
  <SocialButton label="تسجيل الدخول بجوجل" platform="google" variant="outline" />
</div>`,
    children: (
      <div dir="rtl" className="flex w-full flex-wrap items-center gap-3">
        {platformIds.map((platform) => (
          <SocialButton
            data-audit-social-button
            key={platform}
            messages={arabicSocialButtonMessages}
            platform={platform}
          />
        ))}
        <SocialButton
          data-audit-social-button
          label="تسجيل الدخول بجوجل"
          platform="google"
          variant="outline"
        />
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

            <div className="mt-4 grid gap-3">
              {socialButtonStates.map((state) => (
                <div
                  className="grid min-w-0 grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-3"
                  key={`${platform.id}-${state.id}`}
                >
                  <span className="text-xs font-medium text-muted-foreground">
                    {state.label}
                  </span>
                  <SocialVariantRow platform={platform} state={state.id} />
                </div>
              ))}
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
      <div className="grid w-full min-w-0 gap-4 rounded-md border border-border bg-card p-4">
        {socialButtonPlatforms.map((platform) => (
          <div
            className="grid min-w-0 items-center gap-3 sm:grid-cols-[9rem_minmax(0,1fr)]"
            key={platform.id}
          >
            <div>
              <p className="text-sm font-medium">{platform.label}</p>
              <p className="text-xs text-muted-foreground">
                Hugs its label ({platform.width.ltr}px in Figma)
              </p>
            </div>
            <SocialVariantRow platform={platform} state="default" />
          </div>
        ))}
      </div>
    ),
  },
]
