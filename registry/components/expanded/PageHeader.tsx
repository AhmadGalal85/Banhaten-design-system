import type { ReactNode } from "react";
import { HomeIcon as LucideHomeIcon } from "lucide-react";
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
  "activeIndex" | "ariaLabel" | "defaultActiveIndex" | "items" | "onActiveIndexChange"
>;

export type PageHeaderProps = {
  actions?: PageHeaderAction[] | false;
  breadcrumbLabel?: string;
  breadcrumbs?: PageHeaderBreadcrumb[] | false;
  className?: string;
  description?: string;
  dir?: "ltr" | "rtl";
  icon?: ReactNode | false;
  metaInfo?: string;
  tabs?: PageHeaderTabs | false;
  title?: string;
};

function classes(...names: Array<string | false | undefined>) {
  return names.filter(Boolean).join(" ");
}

function HomeIcon() {
  return <LucideHomeIcon aria-hidden="true" className="ds-page-header__home-icon" strokeWidth="var(--bh-icon-stroke-190)" />;
}

function Breadcrumbs({ items, label }: { items: PageHeaderBreadcrumb[]; label?: string }) {
  return (
    <nav aria-label={label} className="ds-page-header__breadcrumbs">
      <ol>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isCurrent = item.current === true;
          const content = (
            <>
              {item.icon && <span className="ds-page-header__breadcrumb-icon">{item.icon}</span>}
              <span className="ds-page-header__breadcrumb-label">{item.label}</span>
            </>
          );

          return (
            <li key={`${item.label}-${index}`}>
              {item.href && !isCurrent ? (
                <a href={item.href}>{content}</a>
              ) : (
                <span aria-current={isCurrent ? "page" : undefined} className={isCurrent ? "is-current" : undefined}>
                  {content}
                </span>
              )}
              {!isLast && (
                <span aria-hidden="true" className="ds-page-header__breadcrumb-separator">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function Action({ action }: { action: PageHeaderAction }) {
  const className = "ds-page-header__action";
  const label = <span>{action.label}</span>;

  if (action.href) {
    return (
      <a aria-label={action.ariaLabel} className={className} href={action.href}>
        {label}
      </a>
    );
  }

  return (
    <button
      aria-label={action.ariaLabel}
      className={className}
      disabled={action.disabled}
      onClick={action.onClick}
      type="button"
    >
      {label}
    </button>
  );
}

export function PageHeader({
  actions = [],
  breadcrumbLabel,
  breadcrumbs = [],
  className,
  description,
  dir,
  icon,
  metaInfo,
  tabs = {},
  title,
}: PageHeaderProps) {
  const breadcrumbItems = breadcrumbs === false ? [] : breadcrumbs;
  const actionItems = actions === false ? [] : actions;
  const showIcon = icon !== false;

  return (
    <header className={classes("ds-page-header", className)} dir={dir}>
      {breadcrumbItems.length > 0 && <Breadcrumbs items={breadcrumbItems} label={breadcrumbLabel} />}

      <div className="ds-page-header__section">
        <div className="ds-page-header__topline">
          <div className="ds-page-header__copy">
            <div className="ds-page-header__heading-row">
              <div className="ds-page-header__heading-main">
                {showIcon && <span className="ds-page-header__icon">{icon ?? <HomeIcon />}</span>}
                {title && <h1>{title}</h1>}
              </div>
              {metaInfo && (
                <span className="ds-page-header__meta">
                  {metaInfo}
                </span>
              )}
            </div>
            {description && (
              <p className="ds-page-header__description">
                {description}
              </p>
            )}
          </div>

          {actionItems.length > 0 && (
            <div className="ds-page-header__actions">
              {actionItems.map((action, index) => (
                <Action action={action} key={`${action.label}-${index}`} />
              ))}
            </div>
          )}
        </div>

        {tabs !== false && (
          <Tabs
            ariaLabel={tabs.ariaLabel}
            className="ds-page-header__tabs"
            fullWidth
            items={tabs.items}
            activeIndex={tabs.activeIndex}
            defaultActiveIndex={tabs.defaultActiveIndex}
            onActiveIndexChange={tabs.onActiveIndexChange}
            size="md"
            variant="underline"
            dir={dir}
          />
        )}
      </div>
    </header>
  );
}
