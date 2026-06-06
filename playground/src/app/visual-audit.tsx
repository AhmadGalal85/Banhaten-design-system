import { ComponentPageHeader, SectionHeader, ShadowAudit } from "../playground/shared"
import type { BrandTheme, Direction, RadiusMode, Theme } from "./types"
import {
  useAccordionAudit,
  useAvatarAudit,
  useBadgeAudit,
  useButtonAudit,
  useButtonGroupAudit,
  useCheckboxAudit,
  useDividerAudit,
  useMenuAudit,
  useRadioCardAudit,
  useSelectAudit,
  useSocialButtonAudit,
  useTagAudit,
  useTextareaAudit,
} from "./audit/hooks"
import { AuditSampleSurface } from "./audit/samples"
import {
  AccordionAudit,
  AuditTable,
  AvatarAudit,
  BadgeAudit,
  ButtonGroupAudit,
  CheckboxAudit,
  DividerAudit,
  MenuAudit,
  RadioCardAudit,
  SelectAudit,
  SocialButtonAudit,
  TagAudit,
  TextareaAudit,
  TokenPanel,
} from "./audit/tables"

export function VisualAuditPage({
  brandTheme,
  direction,
  radiusMode,
  theme,
  tokens,
}: {
  brandTheme: BrandTheme
  direction: Direction
  radiusMode: RadiusMode
  theme: Theme
  tokens: Record<string, string>
}) {
  const metrics = useButtonAudit(theme, direction, brandTheme, radiusMode)
  const badgeMetrics = useBadgeAudit(theme, direction, brandTheme, radiusMode)
  const tagMetrics = useTagAudit(theme, direction, brandTheme, radiusMode)
  const accordionMetrics = useAccordionAudit(
    theme,
    direction,
    brandTheme,
    radiusMode
  )
  const avatarMetrics = useAvatarAudit(theme, direction, brandTheme, radiusMode)
  const socialButtonMetrics = useSocialButtonAudit(
    theme,
    direction,
    brandTheme,
    radiusMode
  )
  const buttonGroupMetrics = useButtonGroupAudit(
    theme,
    direction,
    brandTheme,
    radiusMode
  )
  const dividerMetrics = useDividerAudit(theme, direction, brandTheme, radiusMode)
  const menuMetrics = useMenuAudit(theme, direction, brandTheme, radiusMode)
  const textareaMetrics = useTextareaAudit(
    theme,
    direction,
    brandTheme,
    radiusMode
  )
  const selectMetrics = useSelectAudit(theme, direction, brandTheme, radiusMode)
  const checkboxMetrics = useCheckboxAudit(
    theme,
    direction,
    brandTheme,
    radiusMode
  )
  const radioCardMetrics = useRadioCardAudit(
    theme,
    direction,
    brandTheme,
    radiusMode
  )

  return (
    <section id="audit" className="py-8">
      <ComponentPageHeader
        title="Visual Audit"
        description="Computed CSS values and token snapshots for the currently rendered component surfaces."
      />

      <SectionHeader
        title="Computed Tables"
        description="Computed values from the rendered buttons, plus token values for shadow, color, radius, spacing, and focus review."
      />

      <AuditSampleSurface />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
        <AuditTable metrics={metrics} />
        <TokenPanel tokens={tokens} />
      </div>

      <ShadowAudit tokens={tokens} />
      <ButtonGroupAudit metrics={buttonGroupMetrics} tokens={tokens} />
      <CheckboxAudit metrics={checkboxMetrics} tokens={tokens} />
      <RadioCardAudit metrics={radioCardMetrics} tokens={tokens} />
      <DividerAudit metrics={dividerMetrics} tokens={tokens} />
      <MenuAudit metrics={menuMetrics} tokens={tokens} />
      <SocialButtonAudit metrics={socialButtonMetrics} tokens={tokens} />
      <SelectAudit metrics={selectMetrics} tokens={tokens} />
      <TextareaAudit metrics={textareaMetrics} tokens={tokens} />
      <BadgeAudit metrics={badgeMetrics} tokens={tokens} />
      <TagAudit metrics={tagMetrics} tokens={tokens} />
      <AvatarAudit metrics={avatarMetrics} tokens={tokens} />
      <AccordionAudit metrics={accordionMetrics} tokens={tokens} />
    </section>
  )
}
