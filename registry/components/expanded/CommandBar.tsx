import "./commandBar.css";

import {
  ArrowUpDownIcon as LucideArrowUpDownIcon,
  BookOpenIcon,
  CommandIcon,
  CornerDownLeftIcon,
  SearchIcon as LucideSearchIcon,
  XIcon,
} from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { useResolvedDirection } from "@/hooks/use-direction";

export type CommandBarType = "default" | "recent" | "results" | "no-result";
export type CommandBarBreakpoint = "desktop" | "mobile";

export type CommandBarProps = {
  breakpoint?: CommandBarBreakpoint;
  className?: string;
  defaultValue?: string;
  dir?: "ltr" | "rtl";
  inputLabel?: string;
  messages?: Partial<CommandBarMessages>;
  nodeId?: string;
  onClear?: () => void;
  onSubmit?: (value: string) => void;
  onValueChange?: (value: string) => void;
  type?: CommandBarType;
  value?: string;
};

export type CommandBarMessages = {
  clear: string;
  commands: string;
  description: string;
  navigate: string;
  noResults: string;
  open: string;
  placeholder: string;
  recent: string;
  results: string;
  rootLabel: string;
  searchFor: string;
  searchText: string;
  shortcutLabel: string;
  tags: string[];
  title: string;
  tryDifferent: string;
};

type CommandRow = {
  readonly highlighted?: boolean;
  readonly shortcut?: boolean;
  readonly visual: "avatar" | "icon";
};

const defaultCommandBarMessages: CommandBarMessages = {
  clear: "Clear search",
  commands: "Commands",
  description: "Item description",
  navigate: "Navigate",
  noResults: "No results found",
  open: "Open",
  placeholder: "Search or type a command",
  recent: "Recent",
  results: "Results",
  rootLabel: "Command bar",
  searchFor: "Search for",
  searchText: "Search Text",
  shortcutLabel: "Command K",
  tags: ["All", "Tasks", "People", "Files", "Docs", "Comments"],
  title: "Title",
  tryDifferent: "Try using different keywords",
};

const arabicCommandBarMessages: CommandBarMessages = {
  clear: "\u0645\u0633\u062d \u0627\u0644\u0628\u062d\u062b",
  commands: "\u0627\u0644\u0623\u0648\u0627\u0645\u0631",
  description: "\u0627\u0644\u0646\u0635 \u0627\u0644\u062b\u0627\u0646\u0648\u064a",
  navigate: "\u062a\u0646\u0642\u0644",
  noResults:
    "\u0644\u0645 \u064a\u062a\u0645 \u0627\u0644\u0639\u062b\u0648\u0631 \u0639\u0644\u0649 \u0646\u062a\u0627\u0626\u062c",
  open: "\u0641\u062a\u062d",
  placeholder:
    "\u0627\u0628\u062d\u062b \u0623\u0648 \u0627\u0643\u062a\u0628 \u0623\u0645\u0631\u064b\u0627",
  recent: "\u0627\u0644\u0623\u062e\u064a\u0631\u0629",
  results: "\u0627\u0644\u0646\u062a\u0627\u0626\u062c",
  rootLabel: "\u0634\u0631\u064a\u0637 \u0627\u0644\u0623\u0648\u0627\u0645\u0631",
  searchFor: "\u0627\u0628\u062d\u062b \u0639\u0646",
  searchText: "\u0646\u0635 \u0627\u0644\u0628\u062d\u062b",
  shortcutLabel: "\u0627\u0644\u0623\u0645\u0631 K",
  tags: [
    "\u0627\u0644\u0643\u0644",
    "\u0627\u0644\u0645\u0647\u0627\u0645",
    "\u0627\u0644\u0623\u0634\u062e\u0627\u0635",
    "\u0627\u0644\u0645\u0644\u0641\u0627\u062a",
    "\u0627\u0644\u0645\u0633\u062a\u0646\u062f\u0627\u062a",
    "\u0627\u0644\u062a\u0639\u0644\u064a\u0642\u0627\u062a",
  ],
  title: "\u0627\u0644\u0639\u0646\u0648\u0627\u0646",
  tryDifferent:
    "\u062c\u0631\u0628 \u0627\u0633\u062a\u062e\u062f\u0627\u0645 \u0643\u0644\u0645\u0627\u062a \u0645\u062e\u062a\u0644\u0641\u0629",
};

const recentRows = [
  { visual: "icon", shortcut: true },
  { visual: "avatar" },
  { visual: "icon", shortcut: true, highlighted: true },
  { visual: "icon", shortcut: true },
  { visual: "icon", shortcut: true },
] as const;

const commandRows = [
  { visual: "icon", shortcut: true },
  { visual: "icon", shortcut: true },
  { visual: "icon", shortcut: true },
  { visual: "icon", shortcut: true },
  { visual: "icon", shortcut: true },
  { visual: "icon", shortcut: true },
] as const;

const resultRows = [
  { visual: "icon", shortcut: true },
  { visual: "avatar" },
  { visual: "icon", shortcut: true, highlighted: true },
  { visual: "icon", shortcut: true },
  { visual: "icon", shortcut: true },
  { visual: "avatar" },
  { visual: "icon", shortcut: true },
  { visual: "icon", shortcut: true },
  { visual: "icon", shortcut: true },
] as const;

export function CommandBar({
  breakpoint = "desktop",
  className = "",
  defaultValue = "",
  dir,
  inputLabel,
  messages: messageOverrides,
  nodeId,
  onClear,
  onSubmit,
  onValueChange,
  type = "default",
  value,
}: CommandBarProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const resolvedDirection = useResolvedDirection(dir, rootRef);
  const rtl = resolvedDirection === "rtl";
  const copy = { ...defaultCommandBarMessages, ...messageOverrides };
  const [internalValue, setInternalValue] = useState(defaultValue);
  const searchValue = value ?? internalValue;
  const filled = searchValue.length > 0;
  const hasPanel = type !== "default";
  const hasFooter = breakpoint === "desktop" && (type === "recent" || type === "results");

  function updateValue(nextValue: string) {
    if (value === undefined) setInternalValue(nextValue);
    onValueChange?.(nextValue);
  }

  function clearValue() {
    updateValue("");
    onClear?.();
  }

  return (
    <section
      aria-label={copy.rootLabel}
      className={[
        "ds-command-bar",
        `ds-command-bar--${breakpoint}`,
        `ds-command-bar--${type}`,
        rtl ? "ds-command-bar--rtl" : "ds-command-bar--ltr",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-node-id={nodeId}
      dir={resolvedDirection}
      ref={rootRef}
    >
      <div className={breakpoint === "mobile" ? "ds-command-bar__input-wrap" : undefined}>
        <SearchInput
          breakpoint={breakpoint}
          copy={copy}
          filled={filled}
          hasDivider={hasPanel && breakpoint === "desktop"}
          inputLabel={inputLabel ?? copy.placeholder}
          value={searchValue}
          onClear={clearValue}
          onSubmit={onSubmit}
          onValueChange={updateValue}
        />
      </div>

      {type === "recent" && <RecentPanel copy={copy} />}
      {type === "results" && <ResultsPanel copy={copy} />}
      {type === "no-result" && <EmptyPanel copy={copy} />}
      {hasFooter && <CommandFooter copy={copy} />}
    </section>
  );
}

function SearchInput({
  breakpoint,
  copy,
  filled,
  hasDivider,
  inputLabel,
  onClear,
  onSubmit,
  onValueChange,
  value,
}: {
  breakpoint: CommandBarBreakpoint;
  copy: CommandBarMessages;
  filled: boolean;
  hasDivider: boolean;
  inputLabel: string;
  onClear: () => void;
  onSubmit?: (value: string) => void;
  onValueChange: (value: string) => void;
  value: string;
}) {
  const className = [
    "ds-command-bar__search",
    filled ? "ds-command-bar__search--filled" : "ds-command-bar__search--default",
    hasDivider ? "ds-command-bar__search--divider" : "",
  ]
    .filter(Boolean)
    .join(" ");
  const iconSize =
    breakpoint === "mobile"
      ? "var(--command-space-4xl)"
      : "var(--command-space-5xl)";
  return (
    <div className={className} role="search">
      <span className="ds-command-bar__search-content">
        <SearchIcon size={iconSize} />
        <input
          aria-label={inputLabel}
          className="ds-command-bar__search-input"
          onChange={(event) => onValueChange(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") onSubmit?.(value);
          }}
          placeholder={copy.placeholder}
          type="search"
          value={value}
        />
      </span>
      {filled ? (
        <button aria-label={copy.clear} className="ds-command-bar__close" onClick={onClear} type="button">
          <CloseIcon />
        </button>
      ) : (
        breakpoint === "desktop" && <Shortcut label={copy.shortcutLabel} />
      )}
    </div>
  );
}

function RecentPanel({ copy }: { copy: CommandBarMessages }) {
  return (
    <div className="ds-command-bar__content">
      <div className="ds-command-bar__main">
        <CommandSection copy={copy} items={recentRows} label={copy.recent} />
        <CommandSection copy={copy} items={commandRows} label={copy.commands} />
      </div>
    </div>
  );
}

function ResultsPanel({ copy }: { copy: CommandBarMessages }) {
  return (
    <div className="ds-command-bar__content">
      <div className="ds-command-bar__main">
        <FilterSection copy={copy} />
        <CommandSection copy={copy} items={resultRows} label={copy.results} />
      </div>
    </div>
  );
}

function EmptyPanel({ copy }: { copy: CommandBarMessages }) {
  return (
    <div className="ds-command-bar__empty">
      <div className="ds-command-bar__empty-wrap">
        <span className="ds-command-bar__empty-icon">
          <SearchIcon size="var(--command-space-5xl)" />
        </span>
        <strong>{copy.noResults}</strong>
        <span>{copy.tryDifferent}</span>
      </div>
    </div>
  );
}

function FilterSection({ copy }: { copy: CommandBarMessages }) {
  return (
    <div className="ds-command-bar__filter">
      <SectionHeading>{copy.searchFor}</SectionHeading>
      <div className="ds-command-bar__tags" aria-label={copy.searchFor}>
        {copy.tags.map((tag) => (
          <Button
            className="ds-command-bar__tag"
            key={tag}
            size="sm"
            type="button"
            variant="secondary"
          >
            {tag}
          </Button>
        ))}
      </div>
    </div>
  );
}

function CommandSection({
  copy,
  items,
  label,
}: {
  copy: CommandBarMessages;
  items: ReadonlyArray<CommandRow>;
  label: string;
}) {
  return (
    <div className="ds-command-bar__section">
      <SectionHeading>{label}</SectionHeading>
      <div className="ds-command-bar__group">
        {items.map((item, index) => (
          <CommandItem copy={copy} item={item} key={`${label}-${index}`} />
        ))}
      </div>
    </div>
  );
}

function SectionHeading({ children }: { children: string }) {
  return (
    <div className="ds-command-bar__section-heading">
      <span>{children}</span>
    </div>
  );
}

function CommandItem({
  copy,
  item,
}: {
  copy: CommandBarMessages;
  item: CommandRow;
}) {
  return (
    <button
      className={["ds-command-bar__item", item.highlighted ? "is-highlighted" : ""].filter(Boolean).join(" ")}
      type="button"
    >
      {item.visual === "avatar" ? <Avatar /> : <IconWrap />}
      <span className="ds-command-bar__item-copy">
        <strong>{copy.title}</strong>
        <span>{copy.description}</span>
      </span>
      {item.shortcut && <Shortcut label={copy.shortcutLabel} />}
    </button>
  );
}

function CommandFooter({ copy }: { copy: CommandBarMessages }) {
  return (
    <footer className="ds-command-bar__footer">
      <span className="ds-command-bar__footer-content">
        <span className="ds-command-bar__footer-hint">
          <ArrowUpDownIcon />
          <span>{copy.navigate}</span>
        </span>
        <span className="ds-command-bar__footer-hint">
          <EnterIcon />
          <span>{copy.open}</span>
        </span>
      </span>
    </footer>
  );
}

function Shortcut({ label }: { label: string }) {
  return (
    <kbd aria-label={label} className="ds-command-bar__shortcut">
      <CommandIcon aria-hidden="true" className="ds-command-bar__shortcut-icon" />
      <span aria-hidden="true" className="ds-command-bar__shortcut-key">
        K
      </span>
    </kbd>
  );
}

export { arabicCommandBarMessages };

function IconWrap() {
  return (
    <span className="ds-command-bar__icon-wrap">
      <BookIcon />
    </span>
  );
}

function Avatar() {
  return <span aria-hidden="true" className="ds-command-bar__avatar" />;
}

function SearchIcon({
  size = "var(--command-space-5xl)",
}: {
  size?: string;
}) {
  return <LucideSearchIcon aria-hidden="true" height={size} strokeWidth="var(--bh-icon-stroke-200)" width={size} />;
}

function CloseIcon() {
  return <XIcon aria-hidden="true" height="var(--command-space-4xl)" strokeWidth="var(--bh-icon-stroke-220)" width="var(--command-space-4xl)" />;
}

function BookIcon() {
  return <BookOpenIcon aria-hidden="true" height="var(--command-space-4xl)" strokeWidth="var(--bh-icon-stroke-180)" width="var(--command-space-4xl)" />;
}

function ArrowUpDownIcon() {
  return <LucideArrowUpDownIcon aria-hidden="true" height="var(--command-shortcut-icon-size)" strokeWidth="var(--bh-icon-stroke-190)" width="var(--command-shortcut-icon-size)" />;
}

function EnterIcon() {
  return <CornerDownLeftIcon aria-hidden="true" height="var(--command-shortcut-icon-size)" strokeWidth="var(--bh-icon-stroke-190)" width="var(--command-shortcut-icon-size)" />;
}
