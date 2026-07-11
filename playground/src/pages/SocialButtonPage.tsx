import * as React from "react"
import {
  ComponentPageHeader,
  PropertySection,
  SectionHeader,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import { Button } from "@/components/ui/button"
import { SocialButton } from "@/components/ui/social-button"
import {
  socialButtonPlatforms,
  socialButtonShadowSpecs,
  socialButtonSizes,
  socialButtonStates,
  socialButtonTokenNames,
  socialButtonVariants,
  type SocialButtonPlatform,
  type SocialButtonPlatformSpec,
  type SocialButtonSize,
  type SocialButtonState,
  type SocialButtonVariant,
} from "./shared/specs"

export function SocialButtonPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="social-button" className="pb-8">
      <ComponentPageHeader
        title="Social Button"
        description="Focused inspection page for Figma node 165:12883: platform colors, 36px rhythm, 8px radius, social button shadow, focus ring, icon-only mode, RTL layout, and explicit localized labels."
      />

      <RegistryComponentDocs componentId="social-button" omitSections={["visualReference"]} />

      
      <section id="social-button-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Figma Matrix"
          description="Default state rows for every platform with solid, outlined, outlined icon-only, and solid icon-only variants."
        />

        <div className="mt-5 overflow-x-auto rounded-md border border-border bg-card">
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
                      {platform.width.ltr}px / {platform.width.rtl}px RTL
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
      </section>

      <section id="social-button-states" className="border-b border-border py-8">
        <SectionHeader
          title="Interaction States"
          description="Default and disabled states from the Figma component set. Hover and focus-visible styling are native CSS states."
        />

        <div className="mt-5 grid gap-4 xl:grid-cols-2">
          {socialButtonPlatforms.map((platform) => (
            <div
              key={platform.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">{platform.label}</h3>
                  <p className="text-xs text-muted-foreground">
                    {platform.solidBg} solid / {platform.outlineIcon} outline icon
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">
                  {platform.width.ltr}px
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
      </section>

      <section id="social-button-rtl" className="border-b border-border py-8">
        <SectionHeader
          title="Arabic And RTL"
          description="The same platform variants rendered with explicit Arabic labels and inherited RTL layout."
        />

        <div dir="rtl" className="mt-5 rounded-md border border-border bg-card p-4">
          <div className="flex flex-wrap items-center gap-3">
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
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {socialButtonPlatforms.map((platform) => (
              <SocialButton
                key={`rtl-solid-${platform.id}`}
                data-audit-social-button
                label={platform.labelAr}
                platform={platform.id}
              />
            ))}
          </div>
        </div>
      </section>

          </section>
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
