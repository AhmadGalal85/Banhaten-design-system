/* Data for the Insights · Pipeline report screen, copied from the reference. */

export type Period = "30d" | "90d" | "12m"

export type Kpi = {
  label: string
  tip: string
  /** Final value in the unit `format` expects (thousands of dollars, percent or days). */
  value: number
  format: "money" | "percent" | "days"
  /** Change badge: always good news in the reference, so always green. */
  change: string
  up: boolean
  /** Sparkline y values in a 100 × 28 viewBox, 16 points. */
  spark: number[]
}

export type PeriodData = {
  label: string
  /** Closed won ARR in thousands, its rise and the win rate, for the AI paragraph. */
  won: number
  wonChange: string
  winRate: string
  kpis: Kpi[]
  /** Cumulative closed won ARR, y in a 1000 × 220 viewBox (0 is the top). */
  current: number[]
  previous: number[]
  /** The chart top is 1.12 × the final value. */
  max: number
  /** Date for each point, and the four axis labels. */
  dates: string[]
  axis: string[]
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
/** "Oct 5" style label; `month` is zero-based and days roll over. */
function day(year: number, month: number, date: number) {
  const d = new Date(year, month, date)
  return `${months[d.getMonth()]} ${d.getDate()}`
}

export const periods: Record<Period, PeriodData> = {
  "30d": {
    label: "30 days",
    won: 412,
    wonChange: "14%",
    winRate: "31%",
    kpis: [
      { label: "Pipeline", tip: "Total open ARR across all stages, excluding Closed won and lost deals.", value: 1840, format: "money", change: "9%", up: true, spark: [26, 22.9, 19.3, 21.4, 20.3, 18.1, 14.7, 11.1, 7.1, 6.7, 7.7, 3.2, 3.4, 5.8, 6.5, 2] },
      { label: "Closed won", tip: "New ARR from deals moved to Closed won in this period.", value: 412, format: "money", change: "14%", up: true, spark: [21.4, 20.2, 23.6, 26, 18.4, 16.9, 12.8, 15.1, 11.4, 5.7, 5.3, 9.2, 2, 5.2, 9.2, 7.6] },
      { label: "Win rate", tip: "Won deals divided by all deals that closed (won + lost) in this period.", value: 31, format: "percent", change: "4%", up: true, spark: [14.1, 20.7, 22.4, 26, 22.3, 24.1, 16.6, 12.8, 10.6, 14, 7.7, 15, 8.3, 14.6, 2, 12.2] },
      { label: "Sales cycle", tip: "Median days from Qualified to Closed won. Lower is better.", value: 38, format: "days", change: "6%", up: false, spark: [8.9, 4.4, 4.8, 8.8, 2, 9.3, 10.2, 6.2, 12.2, 10.5, 7.4, 13.4, 19.4, 25.3, 25.8, 26] },
    ],
    current: [216.4, 212.8, 207.6, 200.9, 194.5, 189.3, 183.5, 176.7, 173.6, 167.5, 161.3, 156.2, 151.6, 145.8, 137.1, 128.6, 120.7, 116.8, 108, 99.2, 95.1, 88.2, 77.9, 72.2, 67.6, 59.4, 48.2, 43.9, 32.6, 23.6],
    previous: [212.3, 207.9, 200.3, 195.8, 190, 185.7, 179.8, 174.5, 167.8, 164.5, 159.8, 153.6, 150.1, 144.2, 139.8, 136.7, 131.4, 128.3, 124.4, 119.9, 115.7, 108.3, 102.7, 98.6, 93.6, 88.8, 84.3, 80.4, 76.5, 69.4],
    max: 412 * 1.12,
    dates: Array.from({ length: 30 }, (_, i) => day(2025, 9, 21 + i)),
    axis: ["Oct 21", "Oct 31", "Nov 9", "Nov 19"],
  },
  "90d": {
    label: "90 days",
    won: 1186,
    wonChange: "22%",
    winRate: "34%",
    kpis: [
      { label: "Pipeline", tip: "Total open ARR across all stages, excluding Closed won and lost deals.", value: 2460, format: "money", change: "18%", up: true, spark: [26, 22.4, 18.4, 21.1, 19.6, 21.2, 18.7, 16.6, 13.3, 9.8, 10.2, 6.9, 2.7, 4.4, 2, 3] },
      { label: "Closed won", tip: "New ARR from deals moved to Closed won in this period.", value: 1186, format: "money", change: "22%", up: true, spark: [26, 25.6, 20.8, 22.4, 17.7, 12.9, 11.7, 7.9, 7.1, 8.7, 7.7, 4.6, 4.2, 5.1, 5.1, 2] },
      { label: "Win rate", tip: "Won deals divided by all deals that closed (won + lost) in this period.", value: 34, format: "percent", change: "6%", up: true, spark: [17.2, 21.7, 23.8, 26, 23.8, 15.5, 14.5, 17.2, 19.3, 16, 10.7, 2, 7.5, 8.6, 12.8, 13.7] },
      { label: "Sales cycle", tip: "Median days from Qualified to Closed won. Lower is better.", value: 41, format: "days", change: "9%", up: false, spark: [24.8, 22.4, 23.3, 26, 21.6, 20.5, 23.1, 23.5, 18.7, 14.3, 11.3, 7.2, 6.1, 8.3, 5, 2] },
    ],
    current: [213.9, 201, 187.3, 178.4, 165.1, 153.4, 137.4, 127.4, 107.3, 87.3, 66.2, 47.8, 23.6],
    previous: [204.5, 189.7, 172.3, 163.8, 156.5, 147.9, 131.8, 120, 102.9, 96.7, 88.7, 78, 71.1],
    max: 1186 * 1.12,
    dates: Array.from({ length: 13 }, (_, i) => day(2025, 7, 24 + i * 7)),
    axis: ["Aug 24", "Sep 21", "Oct 19", "Nov 16"],
  },
  "12m": {
    label: "12 months",
    won: 4310,
    wonChange: "37%",
    winRate: "32%",
    kpis: [
      { label: "Pipeline", tip: "Total open ARR across all stages, excluding Closed won and lost deals.", value: 2460, format: "money", change: "41%", up: true, spark: [22, 19.9, 24.1, 23.7, 26, 22, 23.7, 18.6, 19.3, 12, 8.8, 8.3, 2, 4.4, 4.5, 3.7] },
      { label: "Closed won", tip: "New ARR from deals moved to Closed won in this period.", value: 4310, format: "money", change: "37%", up: true, spark: [10.5, 15, 17.6, 14.4, 5.5, 2, 8.4, 17, 25, 26, 14.2, 10.8, 8, 11.4, 18.8, 2.1] },
      { label: "Win rate", tip: "Won deals divided by all deals that closed (won + lost) in this period.", value: 32, format: "percent", change: "3%", up: true, spark: [26, 20.3, 18.7, 16.7, 18.9, 19.5, 23, 22.9, 17.6, 13.4, 7.1, 4.9, 7.9, 8.6, 3.2, 2] },
      { label: "Sales cycle", tip: "Median days from Qualified to Closed won. Lower is better.", value: 46, format: "days", change: "12%", up: false, spark: [15.1, 14.8, 9.9, 7.9, 5.5, 17.9, 7.3, 3.7, 2, 13.5, 26, 23.7, 19.6, 25.5, 24.1, 11.6] },
    ],
    current: [210.6, 195.2, 181.5, 164, 154.5, 143.6, 122, 102.6, 84.6, 60.7, 34.6, 23.6],
    previous: [203.8, 188.4, 180.7, 165.2, 151.7, 137.6, 121.5, 107, 99.6, 90.4, 80.8, 62.9],
    max: 4310 * 1.12,
    dates: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
    axis: ["Dec", "Apr", "Jul", "Nov"],
  },
}

export type Severity = "critical" | "medium" | "low"

export type RiskDeal = {
  id: string
  /** Account slug from data.ts: opens the account panel. */
  account: string
  title: string
  arr: string
  note: string
  tag: string
  when: string
}

export const severities: { key: Severity; label: string }[] = [
  { key: "critical", label: "Critical" },
  { key: "medium", label: "Medium" },
  { key: "low", label: "Low" },
]

export const risks: Record<Severity, RiskDeal[]> = {
  critical: [
    { id: "FN-214", account: "linear", title: "Linear — Expansion · 40 seats", arr: "$84k", note: "Champion went quiet after pricing call. Close date in 9 days.", tag: "NO CONTACT 14D", when: "2d ago" },
    { id: "FN-198", account: "figma", title: "Figma — Platform 2027", arr: "$110k", note: "Procurement asked for a 30% discount; competitor demo booked.", tag: "COMPETITOR", when: "3d ago" },
    { id: "FN-187", account: "arc", title: "Arc — Team plan", arr: "$12k", note: "Main contact left the company. Engagement down 60% this month.", tag: "CHAMPION LEFT", when: "5d ago" },
  ],
  medium: [
    { id: "FN-221", account: "vercel", title: "Vercel — Annual renewal", arr: "$46k", note: "Usage flat for 6 weeks; renewal in 41 days.", tag: "LOW USAGE", when: "1d ago" },
    { id: "FN-203", account: "notion", title: "Notion — Sales workspace", arr: "$64k", note: "Close date pushed twice this quarter.", tag: "SLIPPING", when: "4d ago" },
  ],
  low: [
    { id: "FN-230", account: "raycast", title: "Raycast — Pilot → paid", arr: "$18k", note: "Only one stakeholder engaged so far.", tag: "SINGLE THREAD", when: "6h ago" },
  ],
}

export type LossReason = { label: string; count: number; tone: string; finding: string }

/** 100 lost deals over the last 12 months; `count` is also the percentage. */
export const lossReasons: LossReason[] = [
  { label: "Price", count: 38, tone: "price", finding: "Most price objections came from teams under 25 seats. A starter tier would have kept 4 of them." },
  { label: "Timing", count: 24, tone: "timing", finding: "Deals lost to timing stalled after legal review — average 19 days with no next step." },
  { label: "Competitor", count: 21, tone: "competitor", finding: "HubSpot won 3 of 5 head-to-heads, always on bundled marketing seats." },
  { label: "No decision", count: 17, tone: "none", finding: "No champion identified in 80% of these — single-threaded deals." },
]

export const lossFacts = [
  { label: "Lost ARR", value: "$1.42M" },
  { label: "Avg. lost deal", value: "$14k" },
  { label: "Top competitor", value: "HubSpot" },
]

export type Rep = "all" | "tb" | "mo" | "on" | "kl"

export const teamStats: Record<Rep, { label: string; value: string }[]> = {
  all: stats("928", "2,693", "80", "209 / 364"),
  tb: stats("702", "2,089", "43", "195 / 364"),
  mo: stats("702", "2,116", "40", "191 / 364"),
  on: stats("752", "2,230", "50", "201 / 364"),
  kl: stats("666", "2,008", "34", "188 / 364"),
}

function stats(calls: string, emails: string, meetings: string, days: string) {
  return [
    { label: "Calls", value: calls },
    { label: "Emails", value: emails },
    { label: "Meetings", value: meetings },
    { label: "Active days", value: days },
  ]
}

/**
 * Daily activity level (0–4) for the last 52 weeks, one digit per day,
 * week by week (seven days per column), oldest first.
 */
export const activity: Record<Rep, string> = {
  all:
    "0021020010101000011200100120011011001110000222110011020000100100102000011120002201000310220" +
    "0020220031221001222300211310022320002222000113210000130001102200220100010213001120100322420" +
    "0032120023110001211200223140030420000342100342340043113004324400240400034130004334400344430" +
    "0043130034332000211000310140043344003431300344040033024004141200131410044142001043110034100",
  tb:
    "0010000011010000101100100110011001001001100122110012200000100000011120020011002112100220110" +
    "0212000011122001100100100020001122002210100211110010222000132000102010012233001013000111310" +
    "0112120011310001011100220200012222001313200333030001122003133300113310023133000101000000220" +
    "0202200032333002401300332000021321001441300002400033444001201300221120021024000401300202220",
  mo:
    "0110110011010001010100100110011111000011000200020010002001001000000010001021001220000221100" +
    "0121200001020002212200111220020102002111000020210021031000002200010210022100002112100122310" +
    "0202220013032002102000100320002321003122200131000022213003232300332300031100001232000210200" +
    "0142230023113000311000142310022410003221300023120044303003301000111110042243002411400402020",
  on:
    "0101100010111001101000001000002100000011000010120010110000121100202210000011002222000202210" +
    "0102100012011001121200220210020212002122100101220022112002011100213220011200002112000313010" +
    "0111130030212001330000230220003221002230100201320000030003321100323100033202002301100132310" +
    "0233410033314003331400032330041021000311000232310022122000244000023110033312003013100124330",
  kl:
    "0111000001000000110000111110020200000101000011100022212000210100100000000001000010200000110" +
    "0102100022002002120100212010010202002102200110210001020001220100012120010010001023300202120" +
    "0210100012211002231200022210000321001021200003310023211001322000311110022130002323200320120" +
    "0120010034201002120200032310041132004210200433120020212002323300331200043133004111300111120",
}
