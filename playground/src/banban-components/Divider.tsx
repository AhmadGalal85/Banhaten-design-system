import "./divider.css";

export type DividerBorderStyle = "solid" | "dotted";
export type DividerDirection = "horizontal";

export type DividerProps = {
  borderStyle?: DividerBorderStyle;
  direction?: DividerDirection;
};

export type ContentDividerProps = {
  actionLabel?: string;
  borderStyle?: DividerBorderStyle;
  dir?: "ltr" | "rtl" | "auto";
  disabled?: boolean;
  label?: string;
  onAction?: () => void;
};

export function Divider({ borderStyle = "solid" }: DividerProps) {
  return <hr className={`ds-divider ds-divider--${borderStyle}`} />;
}

export function ContentDivider({
  actionLabel,
  borderStyle = "solid",
  dir = "ltr",
  disabled = false,
  label,
  onAction,
}: ContentDividerProps) {
  return (
    <div className={`ds-content-divider ds-content-divider--${borderStyle}`} dir={dir}>
      <span aria-hidden="true" className="ds-content-divider__rule" />
      {actionLabel && onAction ? (
        <button className="ds-content-divider__button" disabled={disabled} onClick={onAction} type="button">
          {actionLabel}
        </button>
      ) : (
        <span className="ds-content-divider__label">{label ?? "Text"}</span>
      )}
      <span aria-hidden="true" className="ds-content-divider__rule" />
    </div>
  );
}
