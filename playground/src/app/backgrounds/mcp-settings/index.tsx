import {
  React,
  Button,
  Code2Icon,
  CreditCardIcon,
  EyeIcon,
  UserIcon,
  UsersIcon,
  Avatar,
  AvatarFallback,
  cn,
} from "../shared"
import "./styles.css"

const mcpSidebarItems = [
  { icon: UserIcon, label: "Account" },
  { icon: EyeIcon, label: "Preferences" },
  { icon: CreditCardIcon, label: "Plan & Billing" },
  { icon: UsersIcon, label: "Team" },
  { active: true, icon: Code2Icon, label: "MCP" },
] satisfies Array<{
  active?: boolean
  icon: React.ElementType
  label: string
}>

type McpToolOption = {
  id: "claude" | "lovable" | "cursor" | "codex" | "other"
  label: string
  selected?: boolean
}

const mcpToolOptions: McpToolOption[] = [
  { id: "claude", label: "Claude Code", selected: true },
  { id: "lovable", label: "Lovable" },
  { id: "cursor", label: "Cursor" },
  { id: "codex", label: "Codex" },
  { id: "other", label: "Other" },
]

const mcpSteps = [
  {
    body: "Open a terminal and run this command to add Mobbin as an MCP server.",
    title: "Run the setup command",
  },
  {
    body: "On first use, a browser window will open automatically. Sign in with your Mobbin account to authorize access.",
    command: true,
    title: "Authorize",
  },
  {
    body: "MCP is now connected and ready to be used.",
    title: "All done!",
  },
]

export function McpSettingsBackground() {
  return (
    <div
      aria-label="MCP Settings Background"
      className="mcp-settings-canvas"
      role="group"
    >
      <section
        className="mcp-settings-shell mcp-gap"
        data-gap="layout/composition pattern"
        data-gap-id="settings-page-shell"
      >
        <McpBrandMark />

        <nav aria-label="Account settings" className="mcp-settings-nav">
          {mcpSidebarItems.map(({ active, icon: Icon, label }) => (
            <div
              className={cn(
                "mcp-settings-nav__item",
                active && "is-active"
              )}
              key={label}
            >
              <span
                className="mcp-nav-icon mcp-gap mcp-gap--quiet"
                data-gap="icon asset"
              >
                <Icon aria-hidden="true" />
              </span>
              <span>{label}</span>
            </div>
          ))}
        </nav>

        <div
          className="mcp-account-avatar mcp-gap"
          data-gap="image asset"
          data-gap-id="account-avatar-badge"
        >
          <Avatar size="lg">
            <AvatarFallback className="mcp-account-avatar__fallback" size="lg">
              MB
            </AvatarFallback>
          </Avatar>
          <span className="mcp-account-badge">
            <Code2Icon aria-hidden="true" />
          </span>
        </div>

        <main className="mcp-settings-content">
          <header className="mcp-page-intro">
            <h3>MCP</h3>
            <p>Connect your AI agents directly to Mobbin.</p>
            <span className="mcp-inline-link">See documentation</span>
          </header>

          <section className="mcp-connect-section">
            <h4>Connect tool</h4>
            <div
              className="mcp-tool-grid mcp-gap"
              data-gap="component"
              data-gap-id="connect-tool-picker"
            >
              {mcpToolOptions.map((tool) => (
                <McpToolCard key={tool.id} {...tool} />
              ))}
            </div>
            <p>
              You can also connect non-coding tools like ChatGPT and Claude, see
              all <span className="mcp-inline-link">supported clients</span>.
            </p>
          </section>

          <section
            className="mcp-setup-steps mcp-gap"
            data-gap="component"
            data-gap-id="numbered-setup-steps"
          >
            {mcpSteps.map((step, index) => (
              <McpSetupStep
                key={step.title}
                number={index + 1}
                {...step}
              />
            ))}
          </section>
        </main>
      </section>
    </div>
  )
}

function McpBrandMark() {
  return (
    <span
      aria-label="Mobbin brand mark placeholder"
      className="mcp-brand-mark mcp-gap"
      data-gap="icon asset"
      data-gap-id="tool-and-navigation-icons"
      role="img"
    >
      <span />
      <span />
      <span />
    </span>
  )
}

function McpToolCard({
  id,
  label,
  selected,
}: McpToolOption) {
  const isSelected = selected === true

  return (
    <button
      aria-pressed={isSelected}
      className={cn("mcp-tool-card", isSelected && "is-selected")}
      type="button"
    >
      <span className="mcp-tool-icon mcp-gap" data-gap="icon asset">
        <span data-tool-icon={id} />
      </span>
      <span>{label}</span>
    </button>
  )
}

function McpSetupStep({
  body,
  command = false,
  number,
  title,
}: {
  body: string
  command?: boolean
  number: number
  title: string
}) {
  return (
    <article className="mcp-step">
      <span className="mcp-step__number">{number}</span>
      <div className="mcp-step__content">
        <h5>{title}</h5>
        <p>{body}</p>
        {command ? (
          <div className="mcp-command-card mcp-gap" data-gap="component">
            <code>
              <span>claude mcp add mobbin {"\\"}</span>
              <span>--transport http https://api.mobbin.com/mcp</span>
            </code>
            <Button className="mcp-copy-button" size="lg">
              Copy
            </Button>
          </div>
        ) : null}
      </div>
    </article>
  )
}
