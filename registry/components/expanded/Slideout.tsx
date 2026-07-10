import type { ReactNode } from "react";
import { XIcon } from "lucide-react";
import "./slideout.css";

export type SlideoutSize = "small" | "medium" | "large";
export type SlideoutBreakpoint = "desktop" | "mobile";

export type SlideoutProps = {
  actionLabel?: string;
  breakpoint?: SlideoutBreakpoint;
  children?: ReactNode;
  className?: string;
  closeLabel?: string;
  dir?: "ltr" | "rtl";
  footer?: boolean;
  headerAction?: boolean;
  onAction?: () => void;
  onClose?: () => void;
  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
  primaryActionLabel?: string;
  secondaryAction?: boolean;
  secondaryActionLabel?: string;
  size?: SlideoutSize;
  title?: string;
};

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Slideout({
  actionLabel,
  breakpoint = "desktop",
  children,
  className = "",
  closeLabel,
  dir,
  footer = true,
  headerAction = true,
  onAction,
  onClose,
  onPrimaryAction,
  onSecondaryAction,
  primaryActionLabel,
  secondaryAction = true,
  secondaryActionLabel,
  size = "small",
  title,
}: SlideoutProps) {
  const rtl = dir === "rtl";
  const hasFooterActions = Boolean(primaryActionLabel || (secondaryAction && secondaryActionLabel));

  return (
    <aside
      className={cx(
        "ds-slideout",
        `ds-slideout--${size}`,
        `ds-slideout--${breakpoint}`,
        rtl && "ds-slideout--rtl",
        className,
      )}
      data-node-id="256:19065"
      dir={dir}
    >
      <section aria-label={title} className="ds-slideout__panel" role="dialog">
        <header className="ds-slideout__header">
          <div className="ds-slideout__heading-wrap">
            <h2 className="ds-slideout__title">{title}</h2>
            {headerAction && actionLabel && (
              <button className="ds-slideout__text-button" type="button" onClick={onAction}>
                {actionLabel}
              </button>
            )}
          </div>
          {closeLabel && (
            <button aria-label={closeLabel} className="ds-slideout__close" type="button" onClick={onClose}>
              <CloseIcon />
            </button>
          )}
        </header>
        <div className="ds-slideout__body">{children}</div>
        {footer && hasFooterActions && (
          <footer className="ds-slideout__footer">
            {primaryActionLabel && (
              <button className="ds-slideout__button ds-slideout__button--primary" type="button" onClick={onPrimaryAction}>
                {primaryActionLabel}
              </button>
            )}
            {secondaryAction && secondaryActionLabel && (
              <button className="ds-slideout__button ds-slideout__button--secondary" type="button" onClick={onSecondaryAction}>
                {secondaryActionLabel}
              </button>
            )}
          </footer>
        )}
      </section>
    </aside>
  );
}

function CloseIcon() {
  return <XIcon aria-hidden="true" height="var(--slideout-space-4xl)" strokeWidth="var(--bh-icon-stroke-220)" width="var(--slideout-space-4xl)" />;
}
