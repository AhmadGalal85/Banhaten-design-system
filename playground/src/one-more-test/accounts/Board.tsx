import { type Account, type Stage, formatArr, owners, stages } from "../data"
import { FitBars, Initials, Logo, StageDot, Unread } from "../parts"

/** Board layout: one column per stage, a card per account, in the table's order. */
export function Board({
  rows,
  weights,
  selected,
  onOpenAccount,
}: {
  rows: Account[]
  weights: Record<Stage, number>
  selected: string | null
  onOpenAccount: (slug: string) => void
}) {
  return (
    <div className="omt-board" role="list" aria-label="Accounts by stage">
      {stages.map((stage) => {
        const cards = rows.filter((account) => account.stage === stage)
        const total = cards.reduce((sum, account) => sum + account.arr, 0)
        return (
          <section key={stage} className="omt-board-col" role="listitem" aria-label={stage}>
            <header className="omt-board-head">
              <StageDot stage={stage} />
              <h2 className="omt-board-name">{stage}</h2>
              <span className="omt-board-count">{cards.length}</span>
              <span className="omt-board-total">{formatArr(total)}</span>
            </header>
            <div className="omt-board-cards">
              {cards.map((account) => (
                <button
                  key={account.slug}
                  type="button"
                  className="omt-card"
                  data-selected={account.slug === selected ? "" : undefined}
                  onClick={() => onOpenAccount(account.slug)}
                >
                  <span className="omt-card-row">
                    <Logo account={account} />
                    <span className="omt-card-name">{account.name}</span>
                    {account.unread ? <Unread label="Unread activity" /> : null}
                  </span>
                  <span className="omt-card-row">
                    <span className="omt-card-arr">{formatArr(account.arr)}</span>
                    <span className="omt-card-fit">
                      Fit {account.score}
                      <FitBars score={account.score} bars={5} />
                    </span>
                  </span>
                  <span className="omt-card-row">
                    <span className="omt-card-owner">
                      <Initials owner={account.owner} size="sm" />
                      {owners[account.owner].first}
                    </span>
                    <span className="omt-card-time">{account.touched}</span>
                  </span>
                </button>
              ))}
            </div>
            <footer className="omt-board-foot">
              <span>Weighted · {weights[stage]}%</span>
              <span className="omt-board-weighted">{formatArr(Math.round((total * weights[stage]) / 100))}</span>
            </footer>
          </section>
        )
      })}
    </div>
  )
}
