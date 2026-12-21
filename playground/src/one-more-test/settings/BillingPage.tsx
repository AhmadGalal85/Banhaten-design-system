import {
  Add as AddIcon,
  ArrowOutward as ArrowOutwardIcon,
  Download as DownloadIcon,
  Remove as RemoveIcon,
  Warning as WarningIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button, Meter, PageHead, Section, useToast } from "./kit"
import { PRICE, money } from "./settings-data"
import type { Workspace } from "./SettingsView"

const visaLogo = new URL("../../lib/brands/visa.svg", import.meta.url).href

function Status() {
  return (
    <span className="omt-se-status">
      <i aria-hidden="true" />
      Paid
    </span>
  )
}

/** Settings · Billing & usage: plan, usage meters, next invoice, card, invoices. */
export function BillingPage({ workspace }: { workspace: Workspace }) {
  const toast = useToast()
  const { seats, setSeats, members, pending, bills, setBills, enrichLimit, setEnrichLimit } = workspace
  const taken = members.length + pending.length
  const enriched = 1950
  const enrichPct = (enriched / enrichLimit) * 100
  const scale = () => toast({ message: "Scale adds SSO, audit log and unlimited Copilot. Your rep will reach out." })

  return (
    <>
      <PageHead title="Billing & usage" sub="Growth plan, billed yearly. Renews on Feb 1, 2027.">
        <div className="omt-se-head-actions">
          <Button onClick={scale}>Compare plans</Button>
          <Button tone="primary" icon={ArrowOutwardIcon} onClick={scale}>
            Upgrade to Scale
          </Button>
        </div>
      </PageHead>

      <Section>
        <div className="omt-se-card">
          <div className="omt-se-plan">
            <b className="omt-se-plan-name">Growth</b>
            <span className="omt-se-status omt-se-plan-tag">
              <i aria-hidden="true" />
              Current
            </span>
            <p className="omt-se-plan-text">$49 per seat a month, billed yearly · Copilot and enrichment included</p>
          </div>
          <div className="omt-se-use">
            <div className="omt-se-u">
              <div className="omt-se-u-head">
                <span>Seats</span>
                <div className="omt-se-step" role="group" aria-label="Seats on the plan">
                  <button type="button" className="omt-se-step-btn" aria-label="Remove a seat" disabled={seats <= taken} onClick={() => setSeats(seats - 1)}>
                    <RemoveIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                  </button>
                  <output className="omt-se-step-value" aria-live="polite">
                    {seats}
                  </output>
                  <button type="button" className="omt-se-step-btn" aria-label="Add a seat" onClick={() => setSeats(seats + 1)}>
                    <AddIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <b className="omt-se-u-value">
                {taken} of {seats}
              </b>
              <Meter pct={(taken / seats) * 100} label="Seats" />
              <span className="omt-se-u-note">
                {taken} taken · {Math.max(0, seats - taken)} free
              </span>
            </div>
            <div className="omt-se-u">
              <div className="omt-se-u-head">
                <span>Copilot credits</span>
              </div>
              <b className="omt-se-u-value">7,420 of 10,000</b>
              <Meter pct={74.2} label="Copilot credits" />
              <span className="omt-se-u-note">Resets Dec 1</span>
            </div>
            <div className="omt-se-u">
              <div className="omt-se-u-head">
                <span>Account enrichments</span>
                {enrichPct >= 90 ? (
                  <Button
                    size="sm"
                    onClick={() => {
                      setEnrichLimit(enrichLimit + 1000)
                      setBills([{ date: "Nov 30, 2026", text: "Enrichment top-up · 1,000 accounts", amount: "$90" }, ...bills])
                      toast({ message: "Added 1,000 enrichments · $90 charged to Visa 3871" })
                    }}
                  >
                    Top up 1,000 · $90
                  </Button>
                ) : null}
              </div>
              <b className="omt-se-u-value">
                {enriched.toLocaleString("en-US")} of {enrichLimit.toLocaleString("en-US")}
              </b>
              <Meter pct={enrichPct} tone={enrichPct >= 90 ? "warn" : undefined} label="Account enrichments" />
              {enrichPct >= 90 ? (
                <span className="omt-se-u-note">
                  <span className="omt-se-warn">
                    <WarningIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                    {`${Math.round(enrichPct)}% used · new accounts won’t be enriched`}
                  </span>
                </span>
              ) : (
                <span className="omt-se-u-note">Resets Dec 1</span>
              )}
            </div>
            <div className="omt-se-u">
              <div className="omt-se-u-head">
                <span>Call recordings</span>
              </div>
              <b className="omt-se-u-value">38 of 100 hours</b>
              <Meter pct={38} label="Call recordings" />
              <span className="omt-se-u-note">Resets Dec 1</span>
            </div>
          </div>
        </div>
      </Section>

      <Section className="omt-se-two">
        <div className="omt-se-card omt-se-box">
          <span className="omt-se-k">Next invoice</span>
          <b className="omt-se-big">{money(seats * PRICE * 12)}</b>
          <p className="omt-se-box-text">
            {`Feb 1, 2027 · ${seats} seats × $${PRICE} × 12 months`}
          </p>
          <Button onClick={() => toast({ message: "Opening invoice preview…" })}>Preview invoice</Button>
        </div>
        <div className="omt-se-card omt-se-box">
          <span className="omt-se-k">Payment method</span>
          <div className="omt-se-cc">
            <span className="omt-se-cc-icon" aria-hidden="true">
              <img alt="" src={visaLogo} />
            </span>
            <span className="omt-se-cc-text">
              <b>Visa ending 3871</b>
              <span className="omt-se-cc-note">Expires 08/2028 · receipts to billing@fieldnote.io</span>
            </span>
          </div>
          <Button onClick={() => toast({ message: "Card updates open in a secure Stripe window." })}>Update</Button>
        </div>
      </Section>

      <Section
        title="Invoices"
        tools={
          <Button icon={DownloadIcon} className="omt-se-push" onClick={() => toast({ message: `Downloading ${bills.length} invoices as a ZIP` })}>
            Download all
          </Button>
        }
      >
        <div className="omt-se-card omt-se-table" data-kind="invoices" role="table" aria-label="Invoices">
          <div className="omt-se-tr omt-se-th" role="row">
            <span role="columnheader">Date</span>
            <span role="columnheader">Description</span>
            <span role="columnheader" className="omt-se-amount">
              Amount
            </span>
            <span role="columnheader">Status</span>
            <span role="columnheader" />
          </div>
          {bills.map((bill, index) => (
            <div className="omt-se-tr" role="row" key={`${bill.date}-${index}`}>
              <span className="omt-se-dim" role="cell">
                {bill.date}
              </span>
              <span role="cell">{bill.text}</span>
              <span className="omt-se-amount" role="cell">
                {bill.amount}
              </span>
              <span role="cell">
                <Status />
              </span>
              <span role="cell">
                <button
                  type="button"
                  className="omt-se-icon-btn"
                  aria-label={`Download invoice from ${bill.date}`}
                  title="Download PDF"
                  onClick={() => toast({ message: `Downloaded invoice from ${bill.date}` })}
                >
                  <DownloadIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                </button>
              </span>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
