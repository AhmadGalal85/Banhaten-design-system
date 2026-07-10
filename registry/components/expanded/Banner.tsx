import type { ReactNode } from "react";
import { MegaphoneIcon as LucideMegaphoneIcon, XIcon } from "lucide-react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import "./banner.css";

export type BannerType = "slim" | "single-action-inline" | "single-action" | "input";
export type BannerSize = "floating" | "full-width";
export type BannerColor = "brand" | "grey" | "brand-light";
export type BannerContent = "title" | "title-description";
export type BannerDirection = "ltr" | "rtl";

export type BannerProps = {
  actionLabel?: string;
  ariaLabel?: string;
  className?: string;
  closeLabel?: string;
  color?: BannerColor;
  content?: BannerContent;
  dir?: BannerDirection;
  description?: string;
  icon?: ReactNode;
  inputAriaLabel?: string;
  inputPlaceholder?: string;
  linkLabel?: string;
  onAction?: () => void;
  onClose?: () => void;
  showIcon?: boolean;
  showInlineAction?: boolean;
  size?: BannerSize;
  title?: string;
  type?: BannerType;
};

function MegaphoneIcon() {
  return <LucideMegaphoneIcon aria-hidden="true" className="ds-banner__icon" strokeWidth="var(--bh-icon-stroke-210)" />;
}

function CloseIcon() {
  return <XIcon aria-hidden="true" className="ds-banner__close-icon" strokeWidth="var(--bh-icon-stroke-225)" />;
}

function getBannerActionVariant(color: BannerColor): ButtonProps["variant"] {
  if (color === "brand-light") return "default";
  if (color === "grey") return "secondary";
  return "white";
}

function cx(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Banner({
  actionLabel,
  ariaLabel,
  className = "",
  closeLabel,
  color = "brand",
  content = "title",
  description,
  dir,
  icon,
  inputAriaLabel,
  inputPlaceholder,
  linkLabel,
  onAction,
  onClose,
  showIcon = true,
  showInlineAction,
  size = "floating",
  title,
  type = "slim",
}: BannerProps) {
  const hasDescription = content === "title-description" && Boolean(title || description);
  const titleOnlyMessage = title ?? description;
  const isInlineAction = type === "slim" || type === "single-action-inline";
  const inlineActionLabel = type === "single-action-inline" ? actionLabel : linkLabel;
  const hasInlineAction = isInlineAction && (showInlineAction ?? true) && Boolean(inlineActionLabel);
  const actionVariant = getBannerActionVariant(color);
  const closeButton = (
    <Button
      aria-label={closeLabel ?? "Dismiss banner"}
      className="ds-banner__close"
      onClick={onClose}
      size="icon-xs"
      type="button"
      variant="ghost"
    >
      <CloseIcon />
    </Button>
  );

  return (
    <section
      aria-label={ariaLabel}
      className={cx(
        "ds-banner",
        `ds-banner--${type}`,
        `ds-banner--${size}`,
        `ds-banner--${color}`,
        `ds-banner--${content}`,
        dir === "rtl" && "ds-banner--rtl",
        className,
      )}
      dir={dir}
    >
      <div className="ds-banner__main">
        <div className="ds-banner__leading">
          {showIcon && <span className="ds-banner__icon-wrap">{icon ?? <MegaphoneIcon />}</span>}
          {hasDescription ? (
            <span className="ds-banner__message">
              {title && <strong className="ds-banner__title">{title}</strong>}
              {title && description && <span className="ds-banner__separator">{"\u00b7"}</span>}
              {description && <span className="ds-banner__description">{description}</span>}
            </span>
          ) : titleOnlyMessage ? (
            <span className="ds-banner__title-only">{titleOnlyMessage}</span>
          ) : null}
        </div>

        {hasInlineAction && (
          <Button
            className="ds-banner__link"
            onClick={onAction}
            size="sm"
            type="button"
            variant={type === "single-action-inline" ? actionVariant : "link"}
          >
            {inlineActionLabel}
          </Button>
        )}
      </div>

      {type === "single-action" && (
        <div className="ds-banner__tail">
          {actionLabel && (
            <Button
              className="ds-banner__action"
              onClick={onAction}
              size="sm"
              type="button"
              variant={actionVariant}
            >
              {actionLabel}
            </Button>
          )}
          {closeButton}
        </div>
      )}

      {type === "input" && (
        <div className="ds-banner__tail ds-banner__tail--input">
          <Input
            aria-label={inputAriaLabel}
            className="ds-banner__input"
            hasInformationIcon={false}
            placeholder={inputPlaceholder}
            size="md"
          />
          {actionLabel && (
            <Button
              className="ds-banner__action"
              onClick={onAction}
              size="sm"
              type="button"
              variant={actionVariant}
            >
              {actionLabel}
            </Button>
          )}
          {closeButton}
        </div>
      )}

      {isInlineAction && closeButton}
    </section>
  );
}
