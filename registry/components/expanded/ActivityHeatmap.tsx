import type { ComponentPropsWithoutRef } from "react";
import "./activityHeatmap.css";

export type ActivityHeatmapLevel = 0 | 1 | 2 | 3 | 4;

export type ActivityHeatmapItem = {
  id?: string;
  label?: string;
  level: ActivityHeatmapLevel;
};

export type ActivityHeatmapProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children" | "dir"
> & {
  ariaLabel?: string;
  dir?: "ltr" | "rtl";
  items?: readonly ActivityHeatmapItem[];
};

function classes(...names: Array<string | false | undefined>) {
  return names.filter(Boolean).join(" ");
}

function normalizeLevel(level: ActivityHeatmapLevel): ActivityHeatmapLevel {
  return Math.max(0, Math.min(4, Math.round(level))) as ActivityHeatmapLevel;
}

export function ActivityHeatmap({
  ariaLabel = "Activity heatmap",
  className,
  dir,
  items = [],
  tabIndex = 0,
  ...props
}: ActivityHeatmapProps) {
  return (
    <div
      {...props}
      aria-label={ariaLabel}
      className={classes("ds-activity-heatmap", className)}
      data-slot="activity-heatmap"
      dir={dir}
      role="img"
      tabIndex={tabIndex}
    >
      <span
        aria-hidden="true"
        className="ds-activity-heatmap__grid"
        data-slot="activity-heatmap-grid"
      >
        {items.map((item, index) => (
          <span
            className="ds-activity-heatmap__cell"
            data-level={normalizeLevel(item.level)}
            data-slot="activity-heatmap-cell"
            key={item.id ?? index}
            title={item.label}
          />
        ))}
      </span>
    </div>
  );
}
