import type { ExampleCategoryId } from "../app/examples/types"
import { Canvas, COVER_WIDTH, coverFacts, type CoverProps, ExampleShot, FactBadges, Screen, Wordmark } from "./parts"

/**
 * The Product family: covers that show Banhaten as finished apps. Every
 * window is a real Examples screen, built only from library components.
 */

const title = "font-semibold tracking-[-0.035em] text-[var(--bh-content-default)]"
const lead = "text-[28px] leading-[1.4] text-[var(--bh-content-muted)]"

/* D1 · Product: words on the left, a desktop, a phone and a card on a brand stage. */
export function ProductCover({ brand }: CoverProps) {
  return (
    <Canvas brand={brand} className="bg-[var(--bh-bg-default)]">
      <div className="absolute inset-y-0 left-0 flex w-[700px] flex-col justify-between p-[var(--bh-space-10xl-80)]">
        <Wordmark />
        <div className="flex flex-col gap-[var(--bh-space-6xl-32)]">
          <h2 className={`${title} text-[80px] leading-[1]`}>Real products, in Arabic and English.</h2>
          <p className={`${lead} max-w-[520px]`}>
            {coverFacts.components} components and {coverFacts.screens} finished screens, one set of tokens.
          </p>
        </div>
        <FactBadges />
      </div>
      <div className="absolute bottom-[64px] right-[64px] top-[64px] w-[1120px] overflow-hidden rounded-[40px] bg-[var(--bh-bg-brand-subtle)]">
        <Screen category="dashboards" id="clinic-dashboard" scale={0.74} className="absolute left-[96px] top-[88px]" />
        <Screen category="mobile" id="virtual-travel-card" scale={0.62} className="absolute left-[40px] top-[420px]" />
        <div className="absolute right-[48px] top-[500px]">
          <ExampleShot category="elements" id="team-goals" className="relative" />
        </div>
      </div>
    </Canvas>
  )
}

/* D2 · Hero: centred words over one big window rising from the bottom edge. */
export function HeroCover({ brand }: CoverProps) {
  const scale = 0.9
  return (
    <Canvas brand={brand} className="bg-[linear-gradient(to_bottom,var(--bh-bg-default)_30%,var(--bh-bg-brand-subtle)_100%)]">
      <div className="absolute inset-x-0 top-[72px] flex flex-col items-center gap-[var(--bh-space-5xl-24)] text-center">
        <Wordmark />
        <h2 className={`${title} text-[92px] leading-[1]`}>From one button to the whole app.</h2>
        <FactBadges className="justify-center" />
      </div>
      <Screen
        category="dashboards"
        id="store-overview"
        scale={scale}
        className="absolute top-[364px]"
        style={{ left: (COVER_WIDTH - 1440 * scale) / 2 }}
      />
      <Screen category="mobile" id="virtual-travel-card" scale={0.62} className="absolute left-[120px] top-[480px]" />
      <div className="absolute right-[110px] top-[540px]">
        <ExampleShot category="elements" id="team-goals" className="relative" />
      </div>
    </Canvas>
  )
}

/* D3 · Perspective: a tilted floor of screens, the words on the open side. */
const floor: [ExampleCategoryId, string][] = [
  ["dashboards", "orders-table"], ["dashboards", "clinic-dashboard"], ["dashboards", "credit-usage"], ["dashboards", "schedule"],
  ["ai", "quota-copilot-draft"], ["dashboards", "store-overview"], ["dashboards", "collections-overview"], ["details", "invoice-detail"],
  ["dashboards", "status-overview"], ["settings", "profile-settings"], ["dashboards", "weekly-ai-usage-report"], ["dashboards", "automations"],
]

export function PerspectiveCover({ brand }: CoverProps) {
  return (
    <Canvas brand={brand} className="bg-[var(--bh-bg-brand-subtle)]">
      <div className="absolute inset-0" style={{ perspective: 3600 }}>
        <div
          className="absolute grid grid-cols-4 gap-[56px]"
          style={{ left: 520, top: -330, transform: "rotateX(40deg) rotateZ(-28deg)", transformOrigin: "center", transformStyle: "preserve-3d" }}
        >
          {floor.map(([category, id]) => (
            <Screen key={id} category={category} id={id} scale={0.56} />
          ))}
        </div>
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(100deg,var(--bh-bg-brand-subtle)_32%,transparent_54%)]" />
      <div className="absolute inset-y-0 left-0 flex w-[760px] flex-col justify-between p-[var(--bh-space-10xl-80)]">
        <Wordmark />
        <div className="flex flex-col gap-[var(--bh-space-6xl-32)]">
          <h2 className={`${title} text-[96px] leading-[0.98]`}>{coverFacts.screens} screens. One set of parts.</h2>
          <p className={`${lead} max-w-[560px]`}>Dashboards, tables, settings and agents, every one built from the library.</p>
        </div>
        <FactBadges />
      </div>
    </Canvas>
  )
}

/* D4 · Cascade: three windows stepping down to the corner, a phone at the edge. */
export function CascadeCover({ brand }: CoverProps) {
  const scale = 0.6
  return (
    <Canvas brand={brand} className="bg-[var(--bh-bg-subtle)]">
      <div className="absolute inset-y-0 left-0 flex w-[700px] flex-col justify-between p-[var(--bh-space-10xl-80)]">
        <Wordmark />
        <div className="flex flex-col gap-[var(--bh-space-6xl-32)]">
          <h2 className={`${title} text-[84px] leading-[1]`}>Dashboards, tables and records, ready to ship.</h2>
          <p className={`${lead} max-w-[540px]`}>Open a screen, change the data, keep the craft.</p>
        </div>
        <FactBadges />
      </div>
      <Screen category="dashboards" id="orders-table" scale={scale} className="absolute left-[1000px] top-[56px]" />
      <Screen category="dashboards" id="collections-overview" scale={scale} className="absolute left-[860px] top-[250px]" />
      <Screen category="dashboards" id="clinic-dashboard" scale={scale} className="absolute left-[720px] top-[444px]" />
      <Screen category="mobile" id="virtual-travel-card" scale={0.6} className="absolute left-[1580px] top-[360px]" />
    </Canvas>
  )
}

/* D5 · Agents: the AI screens on the brand colour. */
export function AgentsCover({ brand }: CoverProps) {
  return (
    <Canvas brand={brand} className="bg-[var(--bh-bg-brand-default)] text-[var(--bh-content-on-brand)]">
      <div className="absolute inset-y-0 left-0 flex w-[700px] flex-col justify-between p-[var(--bh-space-10xl-80)]">
        <Wordmark inverse />
        <div className="flex flex-col gap-[var(--bh-space-6xl-32)]">
          <h2 className="text-[88px] font-semibold leading-[1] tracking-[-0.035em]">AI agents, built from the same kit.</h2>
          <p className="max-w-[540px] text-[28px] leading-[1.4] opacity-85">Plans, steps, approvals and copilots, next to the rest of your product.</p>
        </div>
        <FactBadges onBrand />
      </div>
      <Screen category="ai" id="agent-run-approval" scale={0.8} crop={{ x: 340, y: 120, width: 780 }} height={560} className="absolute left-[1120px] top-[72px]" />
      <Screen category="ai" id="quota-copilot-draft" scale={0.68} className="absolute left-[720px] top-[392px]" />
    </Canvas>
  )
}

/* D6 · Phones: four phone screens in a row, cropped by the bottom edge. */
const phones: { id: string; top: number }[] = [
  { id: "pharmacy-delivery-tracker", top: 340 },
  { id: "gym-membership-picker", top: 290 },
  { id: "virtual-travel-card", top: 390 },
  { id: "plan-options", top: 310 },
]

export function PhonesCover({ brand }: CoverProps) {
  return (
    <Canvas brand={brand} className="bg-[linear-gradient(to_bottom,var(--bh-bg-default)_25%,var(--bh-bg-brand-subtle)_100%)]">
      <div className="absolute left-[var(--bh-space-10xl-80)] right-[var(--bh-space-10xl-80)] top-[72px] flex items-end justify-between gap-[var(--bh-space-8xl-48)]">
        <div className="flex flex-col gap-[var(--bh-space-5xl-24)]">
          <Wordmark />
          <h2 className={`${title} text-[88px] leading-[1]`}>Made for the phone, too.</h2>
        </div>
        <FactBadges className="max-w-[560px] justify-end pb-[var(--bh-space-md-8)]" />
      </div>
      <div className="absolute inset-x-0 top-0 flex justify-center gap-[56px]">
        {phones.map((phone) => (
          <Screen key={phone.id} category="mobile" id={phone.id} scale={0.86} style={{ marginTop: phone.top }} />
        ))}
      </div>
    </Canvas>
  )
}

export const productCovers = [
  { id: "product", letter: "D1", name: "Product", idea: "Words on the left; a desktop, a phone and a card on a brand stage.", Cover: ProductCover },
  { id: "hero", letter: "D2", name: "Hero", idea: "Centred words over one big window rising from the bottom edge.", Cover: HeroCover },
  { id: "perspective", letter: "D3", name: "Perspective", idea: "Twelve screens on a tilted floor, the words on the open side.", Cover: PerspectiveCover },
  { id: "cascade", letter: "D4", name: "Cascade", idea: "Three windows stepping down to the corner, a phone at the edge.", Cover: CascadeCover },
  { id: "agents", letter: "D5", name: "Agents", idea: "The AI screens on the brand colour.", Cover: AgentsCover },
  { id: "phones", letter: "D6", name: "Phones", idea: "Four phone screens in a row, cropped by the bottom edge.", Cover: PhonesCover },
] as const
