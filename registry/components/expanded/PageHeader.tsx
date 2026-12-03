import { isValidElement, type ElementType, type ReactNode } from "react";
import { Home as MaterialHomeIcon } from "@nine-thirty-five/material-symbols-react/rounded/500";
import { Button } from "@/components/ui/button";
import { Breadcrumbs as OwnedBreadcrumbs } from "./Breadcrumbs";
import { Tabs, type TabsProps } from "../tabs";
import "./pageHeader.css";

export type PageHeaderBreadcrumb = {
  label: string;
  href?: string;
  current?: boolean;
  icon?: ReactNode;
};

export type PageHeaderAction = {
  label: string;
  ariaLabel?: string;
  disabled?: boolean;
  href?: string;
  onClick?: () => void;
};

export type PageHeaderTabs = Pick<
  TabsProps,
  | "activeIndex"
  | "ariaLabel"
  | "defaultActiveIndex"
  | "fullWidth"
  | "items"
  | "onActiveIndexChange"
>;

export type PageHeaderSize = "default" | "comfortable";

export type PageHeaderProps = {
  /** Action data rendered as secondary Buttons, or your own action nodes. */
  actions?: PageHeaderAction[] | ReactNode | false;
  breadcrumbLabel?: string;
  breadcrumbs?: PageHeaderBreadcrumb[] | false;
  /** Supporting content under the description, such as a status badge. */
  children?: ReactNode;
  className?: string;
  description?: ReactNode;
  dir?: "ltr" | "rtl";
  icon?: ReactNode | false;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  metaInfo?: string;
  /**
   * `comfortable` is the page heading inside an app shell whose header already
   * carries the breadcrumbs: 8px between title and description, 12px between
   * actions, 40px action Buttons, and no icon or tabs unless you pass them.
   * Neither size has block padding; the page layout spaces the header.
   */
  size?: PageHeaderSize;
  tabs?: PageHeaderTabs | false;
  /** Heading text; inline content such as a record name and its type is allowed. */
  title?: ReactNode;
};

function classes(...names: Array<string | false | undefined>) {
  return names.filter(Boolean).join(" ");
}

/** Action data is an array of plain `{ label }` objects; anything else is rendered as nodes. */
function isActionData(actions: PageHeaderProps["actions"]): actions is PageHeaderAction[] {
  return Array.isArray(actions) && actions.every((action) => action !== null && typeof action === "object" && !isValidElement(action) && "label" in action);
}

function HomeIcon() {
  return <MaterialHomeIcon aria-hidden="true" className="ds-page-header__home-icon" />;
}

function Action({ action, density }: { action: PageHeaderAction; density: "default" | "comfortable" }) {
  const label = (
    <span
      className="min-w-0 px-[var(--bh-button-label-padding-x)]"
      data-slot="button-label"
      dir="auto"
    >
      {action.label}
    </span>
  );

  if (action.href) {
    return (
      <Button asChild density={density} variant="secondary">
        <a
          aria-disabled={action.disabled || undefined}
          aria-label={action.ariaLabel}
          href={action.disabled ? undefined : action.href}
          onClick={(event) => {
            if (action.disabled) {
              event.preventDefault();
              return;
            }
            action.onClick?.();
          }}
          tabIndex={action.disabled ? -1 : undefined}
        >
          {label}
        </a>
      </Button>
    );
  }

  return (
    <Button
      aria-label={action.ariaLabel}
      disabled={action.disabled}
      onClick={action.onClick}
      density={density}
      type="button"
      variant="secondary"
    >
      {label}
    </Button>
  );
}

export function PageHeader({
  actions = [],
  breadcrumbLabel,
  breadcrumbs = [],
  children,
  className,
  description,
  dir,
  headingLevel = 1,
  icon,
  metaInfo,
  size = "default",
  tabs,
  title,
}: PageHeaderProps) {
  const comfortable = size === "comfortable";
  const breadcrumbItems = breadcrumbs === false ? [] : breadcrumbs;
  const actionItems = isActionData(actions) ? actions : [];
  const actionNodes = actions !== false && !isActionData(actions) ? actions : null;
  // The comfortable heading has no icon or tabs unless they are passed.
  const showIcon = icon !== false && !(comfortable && icon === undefined);
  const tabsConfig = tabs ?? (comfortable ? false : {});
  const Heading = `h${headingLevel}` as ElementType;

  return (
    <header
      className={classes("ds-page-header", comfortable && "ds-page-header--comfortable", className)}
      data-size={size}
      dir={dir}
    >
      {breadcrumbItems.length > 0 && (
        <OwnedBreadcrumbs
          aria-label={breadcrumbLabel ?? "Breadcrumb"}
          className="ds-page-header__breadcrumbs"
          dir={dir}
          items={breadcrumbItems}
        />
      )}

      <div className="ds-page-header__section">
        <div className="ds-page-header__topline">
          <div className="ds-page-header__copy">
            <div className="ds-page-header__heading-row">
              <div className="ds-page-header__heading-main">
                {showIcon && <span className="ds-page-header__icon">{icon ?? <HomeIcon />}</span>}
                {title && <Heading className="ds-page-header__title" dir="auto">{title}</Heading>}
              </div>
              {metaInfo && (
                <span className="ds-page-header__meta">
                  {metaInfo}
                </span>
              )}
            </div>
            {description && (
              <p className="ds-page-header__description" dir="auto">
                {description}
              </p>
            )}
            {children && <div className="ds-page-header__supporting">{children}</div>}
          </div>

          {actionItems.length > 0 && (
            <div className="ds-page-header__actions">
              {actionItems.map((action, index) => (
                <Action action={action} density={comfortable ? "comfortable" : "default"} key={`${action.label}-${index}`} />
              ))}
            </div>
          )}
          {actionNodes && <div className="ds-page-header__actions">{actionNodes}</div>}
        </div>

        {tabsConfig !== false && (
          <Tabs
            ariaLabel={tabsConfig.ariaLabel}
            className="ds-page-header__tabs"
            fullWidth={tabsConfig.fullWidth ?? true}
            items={tabsConfig.items}
            activeIndex={tabsConfig.activeIndex}
            defaultActiveIndex={tabsConfig.defaultActiveIndex}
            onActiveIndexChange={tabsConfig.onActiveIndexChange}
            rootClassName="ds-page-header__tabs-root"
            size="lg"
            variant="underline"
            dir={dir}
          />
        )}
      </div>
    </header>
  );
}
