import {
  CheckIcon,
  Timeline,
  UserIcon,
  Avatar,
  AvatarFallback,
} from "../shared"
import "./styles.css"

const refundSimulationSteps = [
  "Booking #4892 located",
  "Cancellation policy reviewed",
  "Refund eligibility confirmed",
  "$487 refunded to card",
  "Confirmation email sent",
  "Done",
]

export function RefundSimulationBackground() {
  return (
    <div
      aria-label="Refund Simulation Background"
      className="refund-simulation-canvas refund-simulation-gap"
      data-gap="token"
      data-gap-id="warm-canvas-and-large-elevation"
      role="group"
    >
      <article
        className="refund-simulation-shell refund-simulation-gap"
        data-gap="layout"
        data-gap-id="simulation-conversation-shell"
      >
        <h3>Simulations</h3>

        <section
          aria-label="Refund simulation conversation"
          className="refund-conversation-card refund-simulation-gap"
        >
          <div
            className="refund-message refund-message--customer"
          >
            <RefundAvatar kind="customer" />
            <div className="refund-message__body">
              <h4>Customer</h4>
              <p>My stay was cancelled last minute. I need a full refund</p>
            </div>
          </div>

          <RefundProgressTimeline />

          <div
            className="refund-message refund-message--agent"
          >
            <RefundAvatar kind="agent" />
            <div className="refund-message__body">
              <h4>Agent</h4>
              <p>
                Refund of $487 issued to card <CardDots /> 4242. Arrives in 3-5
                business days. Confirmation sent.
              </p>
            </div>
          </div>
        </section>
      </article>
    </div>
  )
}

function RefundAvatar({ kind }: { kind: "agent" | "customer" }) {
  if (kind === "agent") {
    return (
      <Avatar
        className="refund-avatar refund-avatar--agent refund-simulation-gap"
        data-gap="image asset"
        data-gap-id="agent-blue-mosaic-avatar"
        size="sm"
      >
        <AvatarFallback className="refund-avatar__fallback" size="sm">
          <span className="refund-agent-mosaic" aria-hidden="true">
            {Array.from({ length: 9 }).map((_, index) => (
              <span key={index} />
            ))}
          </span>
        </AvatarFallback>
      </Avatar>
    )
  }

  return (
    <Avatar
      className="refund-avatar refund-avatar--customer refund-simulation-gap"
      data-gap="icon asset"
      data-gap-id="customer-identity-glyph"
      size="sm"
    >
      <AvatarFallback className="refund-avatar__fallback" size="sm">
        <UserIcon aria-hidden="true" />
      </AvatarFallback>
    </Avatar>
  )
}

function RefundProgressTimeline() {
  return (
    <Timeline
      ariaLabel="Refund progress"
      className="refund-progress-card"
      steps={refundSimulationSteps.map((label, index) => ({
        className: "refund-progress-row",
        icon: <CheckIcon />,
        label:
          label === "$487 refunded to card" ? (
            <>
              {label} <CardDots /> 4242
            </>
          ) : (
            label
          ),
        showCaption: false,
        showLeadingDate: false,
        showLine: index < refundSimulationSteps.length - 1,
        state:
          index === refundSimulationSteps.length - 1 ? "active" : "finished",
      }))}
      variant="icon"
    />
  )
}

function CardDots() {
  return (
    <span className="refund-card-dots" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </span>
  )
}
