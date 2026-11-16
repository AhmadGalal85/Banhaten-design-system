export const businessPeriods = ["Last 30 days", "Last 7 days"] as const
export type BusinessPeriod = (typeof businessPeriods)[number]

const snapshots = {
  "Last 30 days": { revenue: 280000, previous: 250000, jobs: 50, previousJobs: 56, share: 42 },
  "Last 7 days": { revenue: 70000, previous: 62500, jobs: 13, previousJobs: 14, share: 38 },
}

export function getBusinessSnapshot(period: BusinessPeriod) {
  const snapshot = snapshots[period]
  const average = snapshot.revenue / snapshot.jobs
  const previousAverage = snapshot.previous / snapshot.previousJobs
  return {
    ...snapshot,
    average,
    growth: (snapshot.revenue / snapshot.previous - 1) * 100,
    ticketGrowth: (average / previousAverage - 1) * 100,
    fewerJobs: snapshot.previousJobs - snapshot.jobs,
  }
}

// Each series sums to its displayed revenue total.
export function getBusinessSeries(period: BusinessPeriod) {
  const { revenue, previous } = snapshots[period]
  const weights = period === "Last 30 days" ? [14, 22, 17, 18, 12, 13, 14, 9, 12, 10, 13, 11, 20] : [14, 22, 17, 18, 12, 13, 20]
  function distribute(total: number, values: number[]) {
    const sum = values.reduce((a, b) => a + b, 0)
    const amounts = values.map((weight) => Math.round(total * weight / sum))
    amounts[amounts.length - 1] += total - amounts.reduce((a, b) => a + b, 0)
    return amounts
  }
  const current = distribute(revenue, weights)
  const baseline = distribute(previous, weights.map((weight, i) => weight + (i % 3 - 1) * 3))
  return weights.map((_, index) => ({
    label: period === "Last 7 days" ? `Aug ${25 + index}` : `Aug ${1 + Math.round(index * 30 / (weights.length - 1))}`,
    current: current[index], previous: baseline[index],
  }))
}
