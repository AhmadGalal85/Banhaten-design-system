import {
  React,
  Badge,
  BadgeCheckIcon,
  Button,
  CreditCardIcon,
  HandPointerIcon,
  InfoIcon,
  LogOutIcon,
  Menu,
  MessageCircleIcon,
  PlusIcon,
  ToggleLeftIcon,
  ZapIcon,
  Avatar,
  cn,
} from "../shared"
import "./styles.css"

const profileMenuItems = [
  {
    icon: BadgeCheckIcon,
    label: "Profile",
    selected: true,
  },
  {
    action: "plus",
    icon: MessageCircleIcon,
    label: "Community",
  },
  {
    action: "pro",
    icon: CreditCardIcon,
    label: "Subscription",
  },
  {
    icon: ToggleLeftIcon,
    label: "Settings",
  },
  {
    divider: true,
    icon: InfoIcon,
    label: "Help center",
  },
  {
    icon: LogOutIcon,
    label: "Sign out",
  },
] satisfies Array<{
  action?: "plus" | "pro"
  divider?: boolean
  icon: React.ElementType
  label: string
  selected?: boolean
}>

export function ProfileMenuBackground() {
  return (
    <div
      aria-label="Profile Menu Background"
      className="profile-menu-canvas"
      role="group"
    >
      <div className="profile-menu-horizon" />
      <div
        aria-hidden="true"
        className="profile-menu-shell profile-menu-shell--back profile-menu-gap"
        data-gap="token"
      />
      <div
        aria-hidden="true"
        className="profile-menu-shell profile-menu-shell--mid profile-menu-gap"
        data-gap="layout"
      />

      <article
        className="profile-menu-panel"
        data-gap-id="oversized-profile-menu-scene"
      >
        <ProfileAccountCard />

        <nav
          aria-label="Profile navigation"
          className="profile-menu-list profile-menu-gap profile-menu-gap--quiet"
          data-gap="component"
        >
          {profileMenuItems.map((item) => (
            <React.Fragment key={item.label}>
              {item.divider ? <div className="profile-menu-separator" /> : null}
              <ProfileMenuRow {...item} />
            </React.Fragment>
          ))}
        </nav>
      </article>

      <div
        aria-hidden="true"
        className="profile-menu-reflection profile-menu-gap"
        data-gap="token"
        data-gap-id="large-radius-and-reflection-elevation"
      />
    </div>
  )
}

function ProfileAccountCard() {
  return (
    <header
      className="profile-account-card profile-menu-gap"
      data-gap="component"
      data-gap-id="account-header-row"
    >
      <div className="profile-account-card__copy">
        <h3>Sophie Bennett</h3>
        <p>sophie@ui.live</p>
      </div>

      <div
        className="profile-avatar-wrap profile-menu-gap"
        data-gap="image asset"
        data-gap-id="avatar-and-hand-cursor"
      >
        <Avatar className="profile-avatar" size="xl">
          <span className="profile-avatar-blob" />
        </Avatar>
        <span className="profile-hand-cursor" aria-hidden="true">
          <HandPointerIcon />
        </span>
      </div>
    </header>
  )
}

function ProfileMenuRow({
  action,
  icon: Icon,
  label,
  selected,
}: (typeof profileMenuItems)[number]) {
  return (
    <div
      className={cn(
        "profile-menu-row",
        selected && "is-selected profile-menu-gap"
      )}
      data-gap={selected ? "component" : undefined}
      data-gap-id={selected ? "jumbo-menu-item-with-accessories" : undefined}
    >
      <span
        className="profile-menu-icon profile-menu-gap profile-menu-gap--quiet"
        data-gap-id="reference-icon-family"
      >
        <Icon aria-hidden="true" />
      </span>
      <span className="profile-menu-label">{label}</span>
      {action === "plus" ? (
        <Button
          aria-label="Add community"
          className="profile-menu-plus-button"
          size="icon-xl"
          variant="outline"
        >
          <PlusIcon />
        </Button>
      ) : null}
      {action === "pro" ? (
        <Badge
          badgeStyle="solid"
          className="profile-pro-badge profile-menu-gap"
          color="green"
          data-gap="component"
          size="lg"
        >
          <ZapIcon aria-hidden="true" />
          PRO
        </Badge>
      ) : null}
    </div>
  )
}
