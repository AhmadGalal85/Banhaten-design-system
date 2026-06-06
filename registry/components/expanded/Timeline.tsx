import type { ReactNode } from "react";
import "./timeline.css";

export type TimelineOrientation = "vertical" | "horizontal";
export type TimelineVariant = "default" | "icon";
export type TimelineItemState = "finished" | "active" | "inactive";

export type TimelineStep = {
  bottomDate?: string;
  caption?: string;
  date?: string;
  icon?: ReactNode;
  id?: string;
  label?: string;
  showBottomDate?: boolean;
  showCaption?: boolean;
  showLeadingDate?: boolean;
  showLine?: boolean;
  showPaddingBottom?: boolean;
  showTopDate?: boolean;
  state?: TimelineItemState;
  topDate?: string;
};

export type TimelineItemProps = TimelineStep & {
  className?: string;
  orientation?: TimelineOrientation;
  rtl?: boolean;
  rtlCaption?: string;
  rtlDate?: string;
  rtlLabel?: string;
  variant?: TimelineVariant;
};

export type TimelineProps = {
  ariaLabel?: string;
  className?: string;
  orientation?: TimelineOrientation;
  rtl?: boolean;
  rtlCaption?: string;
  rtlDate?: string;
  rtlLabel?: string;
  steps?: TimelineStep[];
  variant?: TimelineVariant;
};

const defaultDate = "Mar 15. 2050";
const defaultLabel = "Label";
const defaultCaption = "Caption";
const defaultRtlLabel = "\u0645\u0644\u0635\u0642";
const defaultRtlCaption = "\u062a\u0633\u0645\u064a\u0629";

function classes(...names: Array<string | false | undefined>) {
  return names.filter(Boolean).join(" ");
}

function defaultStepsFor(orientation: TimelineOrientation): TimelineStep[] {
  const count = orientation === "vertical" ? 7 : 6;
  return Array.from({ length: count }, (_, index) => ({
    id: `${orientation}-${index}`,
    state: "finished",
  }));
}

function Indicator({
  icon,
  orientation,
  rtl,
  showLine,
  state,
  variant,
}: {
  icon?: ReactNode;
  orientation: TimelineOrientation;
  rtl: boolean;
  showLine: boolean;
  state: TimelineItemState;
  variant: TimelineVariant;
}) {
  const marker = (
    <span
      aria-hidden="true"
      className={classes(
        "ds-timeline__marker",
        `ds-timeline__marker--${variant}`,
        `ds-timeline__marker--${state}`,
      )}
    >
      {variant === "icon" && (icon ?? <CheckIcon />)}
    </span>
  );
  const line = showLine ? (
    <span aria-hidden="true" className={classes("ds-timeline__line", `ds-timeline__line--${state}`)} />
  ) : null;

  return (
    <span
      className={classes(
        "ds-timeline__indicator",
        `ds-timeline__indicator--${orientation}`,
        rtl && "ds-timeline__indicator--rtl",
      )}
      aria-hidden="true"
    >
      {orientation === "horizontal" && rtl ? (
        <>
          {line}
          {marker}
        </>
      ) : (
        <>
          {marker}
          {line}
        </>
      )}
    </span>
  );
}

export function TimelineItem({
  bottomDate,
  caption = defaultCaption,
  className,
  date = defaultDate,
  icon,
  label = defaultLabel,
  orientation = "vertical",
  rtl = false,
  rtlCaption = defaultRtlCaption,
  rtlDate,
  rtlLabel = defaultRtlLabel,
  showBottomDate = false,
  showCaption = true,
  showLeadingDate = true,
  showLine = true,
  showPaddingBottom,
  showTopDate = false,
  state = "finished",
  topDate,
  variant = "default",
}: TimelineItemProps) {
  const displayDate = rtl ? (rtlDate ?? date) : date;
  const displayLabel = rtl ? rtlLabel : label;
  const displayCaption = rtl ? rtlCaption : caption;
  const displayTopDate = topDate ?? displayDate;
  const displayBottomDate = bottomDate ?? displayDate;
  const hasPaddingBottom = showPaddingBottom ?? orientation === "vertical";

  const body = (
    <span className="ds-timeline__body">
      {showTopDate && <span className="ds-timeline__date ds-timeline__date--top">{displayTopDate}</span>}
      <span className="ds-timeline__copy">
        <span className="ds-timeline__label">{displayLabel}</span>
        {showCaption && <span className="ds-timeline__caption">{displayCaption}</span>}
      </span>
      {showBottomDate && <span className="ds-timeline__date ds-timeline__date--bottom">{displayBottomDate}</span>}
      {hasPaddingBottom && <span aria-hidden="true" className="ds-timeline__bottom-space" />}
    </span>
  );

  const indicator = (
    <Indicator
      icon={icon}
      orientation={orientation}
      rtl={rtl}
      showLine={showLine}
      state={state}
      variant={variant}
    />
  );

  const leadingDate = showLeadingDate ? (
    <span className="ds-timeline__date ds-timeline__date--leading">{displayDate}</span>
  ) : null;

  return (
    <div
      className={classes(
        "ds-timeline-item",
        `ds-timeline-item--${orientation}`,
        `ds-timeline-item--${variant}`,
        `ds-timeline-item--${state}`,
        rtl ? "ds-timeline-item--rtl" : "ds-timeline-item--ltr",
        className,
      )}
      dir={rtl ? "rtl" : "ltr"}
      role="listitem"
    >
      {orientation === "vertical" && rtl ? (
        <>
          {body}
          {indicator}
          {leadingDate}
        </>
      ) : orientation === "vertical" ? (
        <>
          {leadingDate}
          {indicator}
          {body}
        </>
      ) : (
        <>
          {leadingDate}
          {indicator}
          {body}
        </>
      )}
    </div>
  );
}

export function Timeline({
  ariaLabel = "Timeline",
  className,
  orientation = "vertical",
  rtl = false,
  rtlCaption = defaultRtlCaption,
  rtlDate,
  rtlLabel = defaultRtlLabel,
  steps,
  variant = "default",
}: TimelineProps) {
  const resolvedSteps = steps ?? defaultStepsFor(orientation);

  return (
    <div
      aria-label={ariaLabel}
      className={classes(
        "ds-timeline",
        `ds-timeline--${orientation}`,
        `ds-timeline--${variant}`,
        rtl ? "ds-timeline--rtl" : "ds-timeline--ltr",
        className,
      )}
      dir={rtl ? "rtl" : "ltr"}
      role="list"
    >
      {resolvedSteps.map((step, index) => (
        <TimelineItem
          {...step}
          key={step.id ?? index}
          orientation={orientation}
          rtl={rtl}
          rtlCaption={rtlCaption}
          rtlDate={rtlDate}
          rtlLabel={rtlLabel}
          showTopDate={step.showTopDate ?? orientation === "horizontal"}
          showBottomDate={step.showBottomDate ?? false}
          showPaddingBottom={step.showPaddingBottom ?? orientation === "vertical"}
          variant={variant}
        />
      ))}
    </div>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" className="ds-timeline__check" fill="none" viewBox="0 0 18 18">
      <path d="m6.98 11.5 5.1-5.1 1.06 1.06-6.16 6.16-3.3-3.3 1.06-1.06 2.24 2.24Z" fill="currentColor" />
    </svg>
  );
}
