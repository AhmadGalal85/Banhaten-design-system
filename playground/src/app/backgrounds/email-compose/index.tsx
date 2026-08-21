import {
  React,
  Button,
  ButtonGroup,
  CardSurface,
  CheckIcon,
  ChevronDownIcon,
  MailIcon,
  PlusIcon,
  SparklesIcon,
  Tag,
  UserPlusIcon,
  XIcon,
  Avatar,
  AvatarFallback,
  cn,
} from "../shared"
import "./styles.css"

const emailRecipients = [
  { initials: "S", name: "Shadcn", tone: "fuchsia" },
  { initials: "M", name: "Mehdi", tone: "neutral" },
] satisfies Array<{
  initials: string
  name: string
  tone: "fuchsia" | "neutral" | "sky"
}>

export function ComposeEmailBackground() {
  return (
    <div
      aria-label="Compose Email Background"
      className="email-compose-canvas"
      role="group"
    >
      <CardSurface
        className="email-composer email-compose-gap"
        data-gap="token"
        data-gap-id="compose-modal-shell"
      >
        <header className="email-composer__header">
          <div className="email-composer__title">
            <span className="email-title-icon" aria-hidden="true">
              <MailIcon />
            </span>
            <h3>Compose email</h3>
          </div>
          <Button
            aria-label="Close compose email"
            className="email-close-button"
            size="icon-lg"
            variant="outline"
          >
            <XIcon />
          </Button>
        </header>

        <div className="email-address-grid">
          <span className="email-address-label">FROM</span>
          <div className="email-address-row">
            <EmailPersonChip initials="RO" name="Rico Oktananda" tone="sky" />
          </div>

          <span className="email-address-label">TO</span>
          <div className="email-address-row">
            {emailRecipients.map((recipient) => (
              <EmailPersonChip key={recipient.name} {...recipient} />
            ))}
            <span className="email-add-people email-compose-gap">
              <UserPlusIcon aria-hidden="true" />
              Add people
            </span>
          </div>
        </div>

        <div className="email-editor" aria-label="Email body">
          <EmailEditorLine lineNumber={1}>
            Dear{" "}
            <EmailVariable tone="sky">{"{prospect first name}"}</EmailVariable>
          </EmailEditorLine>
          <EmailEditorLine lineNumber={2} />
          <EmailEditorLine lineNumber={3}>
            I noticed{" "}
            <EmailVariable tone="fuchsia">
              {"{prospect company name}"}
            </EmailVariable>{" "}
            doing exciting work.
          </EmailEditorLine>
          <EmailEditorLine lineNumber={4}>Your progress</EmailEditorLine>
          <EmailEditorLine lineNumber={5} />
          <EmailEditorLine lineNumber={6} muted>
            Press "/" for commands
          </EmailEditorLine>
          <EmailEditorLine lineNumber={7} />
          <EmailEditorLine lineNumber={8} />
        </div>

        <footer className="email-composer__footer">
          <div className="email-footer-actions">
            <Button
              aria-label="Add attachment or block"
              size="icon-lg"
              variant="outline"
            >
              <PlusIcon />
            </Button>
            <Button
              className="email-model-chip email-compose-gap"
              data-gap="icon asset"
              data-gap-id="verified-badge-and-model-mark"
              size="lg"
              type="button"
              variant="outline"
            >
              <SparklesIcon aria-hidden="true" />
              Sonnet 4.5
            </Button>
          </div>

          <div className="email-footer-send">
            <span className="email-draft-status">
              <span aria-hidden="true" />
              DRAFT
            </span>
            <ButtonGroup className="email-send-split" size="md">
              <Button className="email-send-button email-send-button--main" size="xl">
                Send
              </Button>
              <Button
                aria-label="Open send options"
                className="email-send-button email-send-button--menu"
                size="icon-xl"
              >
                <ChevronDownIcon />
              </Button>
            </ButtonGroup>
          </div>
        </footer>
      </CardSurface>
    </div>
  )
}

function EmailPersonChip({
  initials,
  name,
  tone,
}: {
  initials: string
  name: string
  tone: "fuchsia" | "neutral" | "sky"
}) {
  return (
    <Tag
      avatar={
        <Avatar
          className="email-person-avatar"
          data-gap-id="contact-avatars"
          size="sm"
        >
          <AvatarFallback className="email-person-avatar__fallback" size="sm">
            {initials}
          </AvatarFallback>
        </Avatar>
      }
      className="email-person-chip"
      data-tone={tone}
      size="lg"
      type="avatar"
    >
      <span>{name}</span>
      <span
        aria-label="Verified badge placeholder"
        className="email-verified-mark email-compose-gap"
        data-gap="icon asset"
        data-gap-id="verified-badge-and-model-mark"
        data-tone={tone}
        role="img"
      >
        <CheckIcon aria-hidden="true" />
      </span>
    </Tag>
  )
}

function EmailEditorLine({
  children,
  lineNumber,
  muted = false,
}: {
  children?: React.ReactNode
  lineNumber: number
  muted?: boolean
}) {
  return (
    <div className={cn("email-editor-line", muted && "is-muted")}>
      <span className="email-editor-line__number">{lineNumber}</span>
      <p>{children}</p>
    </div>
  )
}

function EmailVariable({
  children,
  tone,
}: {
  children: React.ReactNode
  tone: "fuchsia" | "sky"
}) {
  return (
    <Tag
      className="email-variable"
      data-tone={tone}
      size="xs"
    >
      {children}
    </Tag>
  )
}
