import {
  React,
  BadgeCheckIcon,
  Button,
  SparklesIcon,
  Avatar,
  AvatarFallback,
} from "../shared"
import "./styles.css"

export function InvestorProfileBackground() {
  return (
    <div
      aria-label="Investor Profile Background"
      className="investor-background-canvas"
      role="group"
    >
      <article
        className="investor-profile-shell investor-gap"
        data-gap="token"
        data-gap-id="large-card-radius-and-soft-elevation"
      >
        <h3>Investor Profile</h3>

        <section
          className="investor-profile-card investor-gap"
          data-gap="layout"
          data-gap-id="investor-profile-scene"
        >
          <header className="investor-profile-card__header">
            <span
              aria-label="Avatar image asset missing"
              className="investor-avatar investor-gap"
              data-gap="image asset"
              data-gap-id="avatar-artwork"
              role="img"
            >
              <Avatar size="xl">
                <AvatarFallback size="xl">SA</AvatarFallback>
              </Avatar>
            </span>

            <div className="investor-name-row">
              <h4>Sam Altman</h4>
              <span
                aria-label="Verified badge icon asset missing"
                className="investor-verified-mark investor-gap"
                data-gap="icon asset"
                data-gap-id="verification-and-brand-marks"
                role="img"
              >
                <BadgeCheckIcon aria-hidden="true" />
              </span>
            </div>

            <p>
              CEO &amp; Co-Founder of{" "}
              <span
                aria-label="OpenAI icon asset missing"
                className="investor-openai-mark investor-gap"
                data-gap="icon asset"
                data-gap-id="verification-and-brand-marks"
                role="img"
              >
                <SparklesIcon aria-hidden="true" />
              </span>{" "}
              OpenAI
            </p>
          </header>

          <div
            className="investor-summary-card investor-gap"
            data-gap="component"
            data-gap-id="profile-summary-card"
          >
            <dl className="investor-fact-grid">
              <InvestorFact
                label="Past Company"
                mark={
                  <span
                    aria-label="YC icon asset missing"
                    className="investor-brand-mark investor-brand-mark--yc investor-gap"
                    data-gap="icon asset"
                    data-gap-id="verification-and-brand-marks"
                    role="img"
                  >
                    Y
                  </span>
                }
                value="YC Combinator"
              />
              <InvestorFact
                label="School"
                mark={
                  <span
                    aria-label="Stanford icon asset missing"
                    className="investor-brand-mark investor-brand-mark--stanford investor-gap"
                    data-gap="icon asset"
                    data-gap-id="verification-and-brand-marks"
                    role="img"
                  >
                    S
                  </span>
                }
                value="Stanford University"
              />
            </dl>

            <div className="investor-ai-summary">
              <span>AI Summary</span>
              <p>
                Visionary entrepreneur, investor, and CEO of OpenAI, known for
                advancing artificial intelligence. Former Y Combinator presiden...
              </p>
            </div>
          </div>

          <div className="investor-profile-actions">
            <Button className="investor-profile-primary" size="xl">
              Explore profile
            </Button>
            <Button
              className="investor-profile-secondary"
              size="xl"
              variant="outline"
            >
              Get email
            </Button>
          </div>
        </section>
      </article>
    </div>
  )
}

function InvestorFact({
  label,
  mark,
  value,
}: {
  label: string
  mark: React.ReactNode
  value: string
}) {
  return (
    <div className="investor-fact">
      <dt>{label}</dt>
      <dd>
        {mark}
        <span>{value}</span>
      </dd>
    </div>
  )
}
