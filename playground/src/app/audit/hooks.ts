import * as React from "react"

import type { BrandTheme, Direction, RadiusMode, Theme } from "../types"
import type {
  AccordionMetric,
  AuditMetric,
  AvatarMetric,
  BadgeMetric,
  ButtonGroupMetric,
  CheckboxMetric,
  DividerMetric,
  MenuMetric,
  RadioCardMetric,
  SelectMetric,
  SocialButtonMetric,
  TagMetric,
  TextareaMetric,
} from "./types"

export function useButtonAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<AuditMetric[]>([])

  React.useLayoutEffect(() => {
    const buttons = Array.from(
      document.querySelectorAll<HTMLButtonElement>("[data-audit-button]")
    )

    setMetrics(
      buttons.map((button, index) => {
        const styles = getComputedStyle(button)
        const variant = button.dataset.variant || "default"
        const size = button.dataset.size || "default"

        return {
          key: `${index}-${variant}-${size}`,
          variant,
          size,
          height: styles.height,
          paddingInline: `${styles.paddingInlineStart} / ${styles.paddingInlineEnd}`,
          radius: styles.borderRadius,
          gap: styles.gap,
          fontFamily: styles.fontFamily,
          fontSize: styles.fontSize,
          fontWeight: styles.fontWeight,
          lineHeight: styles.lineHeight,
          letterSpacing:
            styles.letterSpacing === "normal" ? "0px" : styles.letterSpacing,
          shadow: styles.boxShadow === "none" ? "none" : styles.boxShadow,
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

export function useBadgeAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<BadgeMetric[]>([])

  React.useLayoutEffect(() => {
    const rootStyles = getComputedStyle(document.documentElement)
    const badgeShadow = rootStyles.getPropertyValue("--shadow-badge").trim()
    const badges = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-badge]")
    )

    setMetrics(
      badges.map((badge, index) => {
        const styles = getComputedStyle(badge)
        const shadow = styles.boxShadow

        return {
          key: `${index}-${badge.dataset.style || "light"}-${badge.dataset.color || "neutral"}-${badge.dataset.type || "default"}-${badge.dataset.size || "sm"}`,
          style: badge.dataset.style || "light",
          color: badge.dataset.color || "neutral",
          type: badge.dataset.type || "default",
          size: badge.dataset.size || "default",
          number: badge.dataset.showNumber || "false",
          height: styles.height,
          paddingInline: `${styles.paddingInlineStart} / ${styles.paddingInlineEnd}`,
          radius: styles.borderRadius,
          gap: styles.gap,
          font: `${styles.fontSize} / ${styles.fontWeight}`,
          border: styles.outlineColor,
          shadow: shadow && shadow !== "none" ? badgeShadow || shadow : "-",
          direction: styles.direction,
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

export function useTagAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<TagMetric[]>([])

  React.useLayoutEffect(() => {
    const tags = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-tag]")
    )

    setMetrics(
      tags.map((tag, index) => {
        const styles = getComputedStyle(tag)

        return {
          key: `${index}-${tag.dataset.type || "simple"}-${tag.dataset.state || "default"}-${tag.dataset.size || "md"}`,
          type: tag.dataset.type || "simple",
          state: tag.dataset.state || "default",
          size: tag.dataset.size || "md",
          close: tag.querySelector("[data-slot='tag-close']") ? "true" : "false",
          height: styles.height,
          paddingInline: `${styles.paddingInlineStart} / ${styles.paddingInlineEnd}`,
          radius: styles.borderRadius,
          gap: styles.gap,
          font: `${styles.fontSize} / ${styles.fontWeight}`,
          border: `${styles.borderTopWidth} ${styles.borderTopColor}`,
          background: styles.backgroundColor,
          color: styles.color,
          direction: styles.direction,
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

export function useSocialButtonAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<SocialButtonMetric[]>([])

  React.useLayoutEffect(() => {
    const buttons = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-social-button]")
    )

    setMetrics(
      buttons.map((button, index) => {
        const styles = getComputedStyle(button)
        const shadow = styles.boxShadow

        return {
          key: `${index}-${button.dataset.platform || "platform"}-${button.dataset.variant || "solid"}-${button.dataset.size || "default"}-${button.dataset.state || "default"}`,
          platform: button.dataset.platform || "-",
          variant: button.dataset.variant || "solid",
          size: button.dataset.size || "default",
          state: button.dataset.state || "default",
          width: styles.width,
          height: styles.height,
          paddingInline: `${styles.paddingInlineStart} / ${styles.paddingInlineEnd}`,
          radius: styles.borderRadius,
          gap: styles.gap,
          font: `${styles.fontSize} / ${styles.fontWeight} / ${styles.lineHeight}`,
          border: styles.borderColor,
          background: styles.backgroundColor,
          shadow: shadow && shadow !== "none" ? shadow : "-",
          direction: styles.direction,
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

export function useButtonGroupAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<ButtonGroupMetric[]>([])

  React.useLayoutEffect(() => {
    const groups = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-button-group]")
    )

    setMetrics(
      groups.map((group, index) => {
        const styles = getComputedStyle(group)
        const item = group.querySelector<HTMLElement>(
          "[data-slot='button-group-item']"
        )
        const itemStyles = item ? getComputedStyle(item) : undefined
        const rootStyles = getComputedStyle(document.documentElement)
        const shadow = styles.boxShadow

        return {
          key: `${index}-${group.dataset.mode || "default"}-${group.dataset.size || "md"}-${group.dataset.direction || styles.direction}`,
          mode: group.dataset.mode || "default",
          size: group.dataset.size || "md",
          direction: group.dataset.direction || styles.direction,
          width: styles.width,
          height: styles.height,
          itemWidth: itemStyles?.width || "-",
          itemPaddingInline: itemStyles
            ? `${itemStyles.paddingInlineStart} / ${itemStyles.paddingInlineEnd}`
            : "-",
          itemGap: itemStyles?.gap || "-",
          radius: styles.borderRadius,
          border: styles.borderColor,
          background: styles.backgroundColor,
          shadow: shadow && shadow !== "none" ? shadow : "-",
          divider:
            rootStyles.getPropertyValue("--bh-button-group-divider").trim() ||
            "-",
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

export function useDividerAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<DividerMetric[]>([])

  React.useLayoutEffect(() => {
    const rootStyles = getComputedStyle(document.documentElement)
    const dividerColor = rootStyles.getPropertyValue("--bh-border-subtle").trim()
    const dividers = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-divider]")
    )

    setMetrics(
      dividers.map((divider, index) => {
        const styles = getComputedStyle(divider)
        const image =
          styles.backgroundImage && styles.backgroundImage !== "none"
            ? styles.backgroundImage
            : "-"

        return {
          key: `${index}-${divider.dataset.direction || "horizontal"}-${divider.dataset.type || "solid"}`,
          direction: divider.dataset.direction || "horizontal",
          type: divider.dataset.type || "solid",
          width: styles.width,
          height: styles.height,
          color:
            styles.backgroundColor === "rgba(0, 0, 0, 0)"
              ? dividerColor
              : styles.backgroundColor,
          image,
          role: divider.getAttribute("role") || "-",
          orientation: divider.getAttribute("aria-orientation") || "-",
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

export function useMenuAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<MenuMetric[]>([])

  React.useLayoutEffect(() => {
    const items = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-menu-item]")
    )

    setMetrics(
      items.map((item, index) => {
        const itemStyles = getComputedStyle(item)
        const content = item.querySelector<HTMLElement>(
          "[data-slot='menu-item-content']"
        )
        const title = item.querySelector<HTMLElement>(
          "[data-slot='menu-item-title']"
        )
        const meta = item.querySelector<HTMLElement>(
          "[data-slot='menu-item-meta'], [data-slot='menu-item-description']"
        )
        const menu = item.closest<HTMLElement>("[data-slot='menu']")
        const contentStyles = content ? getComputedStyle(content) : null
        const titleStyles = title ? getComputedStyle(title) : null
        const metaStyles = meta ? getComputedStyle(meta) : null
        const menuStyles = menu ? getComputedStyle(menu) : null
        const shadow = menuStyles?.boxShadow || ""

        return {
          key: `${index}-${item.dataset.kind || "default"}-${item.dataset.state || "default"}`,
          kind: item.dataset.kind || "default",
          state: item.dataset.state || "default",
          direction: item.dir || itemStyles.direction,
          width: itemStyles.width,
          height: itemStyles.height,
          contentHeight: contentStyles?.height || "-",
          contentPadding: contentStyles
            ? `${contentStyles.paddingBlockStart} / ${contentStyles.paddingInlineStart}`
            : "-",
          contentRadius: contentStyles?.borderRadius || "-",
          contentGap: contentStyles?.gap || "-",
          titleFont: titleStyles
            ? `${titleStyles.fontSize} / ${titleStyles.fontWeight} / ${titleStyles.lineHeight}`
            : "-",
          metaFont: metaStyles
            ? `${metaStyles.fontSize} / ${metaStyles.fontWeight} / ${metaStyles.lineHeight}`
            : "-",
          shadow: shadow && shadow !== "none" ? shadow : "-",
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

export function useTextareaAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<TextareaMetric[]>([])

  React.useLayoutEffect(() => {
    const roots = Array.from(
      document.querySelectorAll<HTMLElement>("[data-slot='textarea-root']")
    )

    setMetrics(
      roots.map((root, index) => {
        const rootStyles = getComputedStyle(root)
        const surface = root.querySelector<HTMLElement>(
          "[data-slot='textarea-surface']"
        )
        const control = root.querySelector<HTMLTextAreaElement>(
          "[data-slot='textarea-control']"
        )
        const helper = root.querySelector<HTMLElement>(
          "[data-slot='textarea-helper-text']"
        )
        const surfaceStyles = surface ? getComputedStyle(surface) : null
        const controlStyles = control ? getComputedStyle(control) : null
        const helperStyles = helper ? getComputedStyle(helper) : null
        const shadow = surfaceStyles?.boxShadow || ""

        return {
          key: `${index}-${root.dataset.type || "default"}-${root.dataset.state || "placeholder"}-${root.dir || rootStyles.direction}`,
          mode: root.dataset.type || "default",
          state: root.dataset.state || "placeholder",
          direction: root.dir || rootStyles.direction,
          width: rootStyles.width,
          surfaceHeight: surfaceStyles?.height || "-",
          padding: surfaceStyles
            ? `${surfaceStyles.paddingBlockStart} / ${surfaceStyles.paddingInlineStart}`
            : "-",
          radius: surfaceStyles?.borderRadius || "-",
          border: surfaceStyles?.borderColor || "-",
          background: surfaceStyles?.backgroundColor || "-",
          shadow: shadow && shadow !== "none" ? shadow : "-",
          font: controlStyles
            ? `${controlStyles.fontSize} / ${controlStyles.fontWeight} / ${controlStyles.lineHeight}`
            : "-",
          helperColor: helperStyles?.color || "-",
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

export function useSelectAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<SelectMetric[]>([])

  React.useLayoutEffect(() => {
    const roots = Array.from(
      document.querySelectorAll<HTMLElement>("[data-slot='select-root']")
    )

    setMetrics(
      roots.map((root, index) => {
        const trigger = root.querySelector<HTMLButtonElement>(
          "[data-slot='select-trigger']"
        )
        const value = root.querySelector<HTMLElement>("[data-slot='select-value']")
        const menu = root.querySelector<HTMLElement>("[data-slot='select-menu']")
        const item = root.querySelector<HTMLElement>(
          "[data-slot='select-menu-item']"
        )
        const itemContent = root.querySelector<HTMLElement>(
          "[data-slot='select-menu-item-content']"
        )
        const rootStyles = getComputedStyle(root)
        const triggerStyles = trigger ? getComputedStyle(trigger) : null
        const valueStyles = value ? getComputedStyle(value) : null
        const menuStyles = menu ? getComputedStyle(menu) : null
        const itemStyles = item ? getComputedStyle(item) : null
        const itemContentStyles = itemContent
          ? getComputedStyle(itemContent)
          : null
        const triggerShadow = triggerStyles?.boxShadow || ""
        const menuShadow = menuStyles?.boxShadow || ""

        return {
          key: `${index}-${root.dataset.variant || "default"}-${root.dataset.state || "default"}-${root.dir || rootStyles.direction}`,
          variant: root.dataset.variant || "default",
          state: root.dataset.state || "default",
          size: trigger?.dataset.size || "lg",
          direction: root.dir || rootStyles.direction,
          triggerHeight: triggerStyles?.height || "-",
          triggerPadding: triggerStyles
            ? `${triggerStyles.paddingBlockStart} / ${triggerStyles.paddingInlineStart}`
            : "-",
          triggerRadius: triggerStyles?.borderRadius || "-",
          triggerBorder: triggerStyles?.borderColor || "-",
          triggerBackground: triggerStyles?.backgroundColor || "-",
          triggerShadow:
            triggerShadow && triggerShadow !== "none" ? triggerShadow : "-",
          valueFont: valueStyles
            ? `${valueStyles.fontSize} / ${valueStyles.fontWeight} / ${valueStyles.lineHeight}`
            : "-",
          menuRadius: menuStyles?.borderRadius || "-",
          menuShadow: menuShadow && menuShadow !== "none" ? menuShadow : "-",
          itemHeight: itemStyles?.height || "-",
          itemPadding: itemContentStyles
            ? `${itemContentStyles.paddingBlockStart} / ${itemContentStyles.paddingInlineStart}`
            : "-",
          itemGap: itemContentStyles?.gap || "-",
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

export function useCheckboxAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<CheckboxMetric[]>([])

  React.useLayoutEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-checkbox]")
    )

    setMetrics(
      targets.map((target, index) => {
        const styles = getComputedStyle(target)
        const control = target.querySelector<HTMLElement>(
          "[data-slot='checkbox-control']"
        )
        const label = target.querySelector<HTMLElement>(
          "[data-slot='checkbox-card-label']"
        )
        const controlStyles = control ? getComputedStyle(control) : null
        const labelStyles = label ? getComputedStyle(label) : null
        const shadow = styles.boxShadow

        return {
          key: `${index}-${target.dataset.slot || "checkbox"}-${target.dataset.state || "default"}`,
          slot: target.dataset.slot || "-",
          state: target.dataset.state || "-",
          checked: target.dataset.checked || (target.getAttribute("aria-checked") || "-"),
          width: styles.width,
          height: styles.height,
          controlSize: controlStyles
            ? `${controlStyles.width} / ${controlStyles.height}`
            : "-",
          controlRadius: controlStyles?.borderRadius || "-",
          controlBackground: controlStyles?.backgroundColor || "-",
          controlBorder: controlStyles?.borderColor || "-",
          surfaceBackground: styles.backgroundColor,
          shadow: shadow && shadow !== "none" ? shadow : "-",
          font: labelStyles
            ? `${labelStyles.fontSize} / ${labelStyles.fontWeight} / ${labelStyles.lineHeight}`
            : "-",
          direction: styles.direction,
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

export function useRadioCardAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<RadioCardMetric[]>([])

  React.useLayoutEffect(() => {
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-radio-card]")
    )

    setMetrics(
      cards.map((card, index) => {
        const styles = getComputedStyle(card)
        const layout = card.querySelector<HTMLElement>(
          "[data-slot='radio-card-layout']"
        )
        const indicator = card.querySelector<HTMLElement>(
          "[data-slot='radio-card-indicator'] > span"
        )
        const label = card.querySelector<HTMLElement>(
          "[data-slot='radio-card-label']"
        )
        const description = card.querySelector<HTMLElement>(
          "[data-slot='radio-card-description']"
        )
        const layoutStyles = layout ? getComputedStyle(layout) : null
        const indicatorStyles = indicator ? getComputedStyle(indicator) : null
        const labelStyles = label ? getComputedStyle(label) : null
        const descriptionStyles = description
          ? getComputedStyle(description)
          : null
        const shadow = styles.boxShadow

        return {
          key: `${index}-${card.dataset.type || "with-icon"}-${card.dataset.state || "default"}-${card.dataset.direction || "ltr"}`,
          type: card.dataset.type || "with-icon",
          state: card.dataset.state || "default",
          direction: card.dataset.direction || "ltr",
          width: styles.width,
          height: styles.height,
          padding: `${styles.paddingBlockStart} / ${styles.paddingInlineStart}`,
          radius: styles.borderRadius,
          background: styles.backgroundColor,
          shadow: shadow && shadow !== "none" ? shadow : "-",
          layoutGap: layoutStyles?.gap || "-",
          indicator: indicatorStyles
            ? `${indicatorStyles.width} / ${indicatorStyles.height}`
            : "-",
          labelFont: labelStyles
            ? `${labelStyles.fontSize} / ${labelStyles.fontWeight} / ${labelStyles.lineHeight}`
            : "-",
          descriptionFont: descriptionStyles
            ? `${descriptionStyles.fontSize} / ${descriptionStyles.fontWeight} / ${descriptionStyles.lineHeight}`
            : "-",
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

export function useAccordionAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<AccordionMetric[]>([])

  React.useLayoutEffect(() => {
    const rootTokenStyles = getComputedStyle(document.documentElement)
    const accordionItemShadow = rootTokenStyles
      .getPropertyValue("--shadow-accordion-item")
      .trim()
    const accordions = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-accordion]")
    )

    setMetrics(
      accordions.map((accordion, index) => {
        const rootStyles = getComputedStyle(accordion)
        const trigger = accordion.querySelector<HTMLElement>(
          "[data-slot='accordion-trigger']"
        )
        const contentInner = accordion.querySelector<HTMLElement>(
          "[data-slot='accordion-content'] > div"
        )
        const item = accordion.querySelector<HTMLElement>(
          "[data-slot='accordion-item']"
        )
        const triggerStyles = trigger ? getComputedStyle(trigger) : null
        const contentStyles = contentInner ? getComputedStyle(contentInner) : null
        const itemStyles = item ? getComputedStyle(item) : null
        const itemShadow = itemStyles?.boxShadow

        return {
          key: `${index}-${accordion.dataset.variant || "default"}-${accordion.dataset.size || "default"}`,
          variant: accordion.dataset.variant || "default",
          size: accordion.dataset.size || "default",
          itemGap: rootStyles.gap === "normal" ? "-" : rootStyles.gap || "-",
          triggerHeight: triggerStyles?.height || "-",
          triggerPaddingInline: triggerStyles
            ? `${triggerStyles.paddingInlineStart} / ${triggerStyles.paddingInlineEnd}`
            : "-",
          triggerPaddingBlock: triggerStyles
            ? `${triggerStyles.paddingBlockStart} / ${triggerStyles.paddingBlockEnd}`
            : "-",
          triggerRadius: triggerStyles?.borderRadius || "-",
          triggerFont: triggerStyles
            ? `${triggerStyles.fontSize} / ${triggerStyles.fontWeight}`
            : "-",
          contentPaddingBlock: contentStyles
            ? `${contentStyles.paddingBlockStart} / ${contentStyles.paddingBlockEnd}`
            : "-",
          contentLineHeight: contentStyles?.lineHeight || "-",
          itemShadow:
            itemShadow && itemShadow !== "none"
              ? accordionItemShadow || itemShadow
              : "-",
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

export function useAvatarAudit(
  theme: Theme,
  direction: Direction,
  brandTheme: BrandTheme,
  radiusMode: RadiusMode
) {
  const [metrics, setMetrics] = React.useState<AvatarMetric[]>([])

  React.useLayoutEffect(() => {
    const rootStyles = getComputedStyle(document.documentElement)
    const avatarBadgeShadow = rootStyles
      .getPropertyValue("--shadow-avatar-badge")
      .trim()
    const avatars = Array.from(
      document.querySelectorAll<HTMLElement>("[data-audit-avatar]")
    )

    setMetrics(
      avatars.map((avatar, index) => {
        const styles = getComputedStyle(avatar)
        const fallback = avatar.querySelector<HTMLElement>(
          "[data-slot='avatar-fallback']"
        )
        const badge = avatar.querySelector<HTMLElement>("[data-slot='avatar-badge']")
        const fallbackStyles = fallback ? getComputedStyle(fallback) : null
        const badgeStyles = badge ? getComputedStyle(badge) : null

        return {
          key: `${index}-${avatar.dataset.size || "default"}`,
          size: avatar.dataset.size || "default",
          width: styles.width,
          height: styles.height,
          radius: formatRadius(styles.borderRadius),
          fallbackFont: fallbackStyles?.fontSize || "-",
          fallbackWeight: fallbackStyles?.fontWeight || "-",
          badgeSize: badgeStyles ? `${badgeStyles.width} / ${badgeStyles.height}` : "-",
          badgeShadow: badgeStyles ? avatarBadgeShadow || badgeStyles.boxShadow : "-",
        }
      })
    )
  }, [theme, direction, brandTheme, radiusMode])

  return metrics
}

function formatRadius(radius: string) {
  const numericRadius = Number.parseFloat(radius)

  if (Number.isFinite(numericRadius) && numericRadius > 1000) {
    return "full"
  }

  return radius
}
