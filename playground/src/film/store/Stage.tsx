import * as React from "react"
import { inertProps } from "@/lib/inert-props"
import { DarkMode, LightMode } from "@nine-thirty-five/material-symbols-react/rounded/500"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { StoreDashboard } from "../../app/examples/screens/dashboards/online-store-dashboard"
import { FilmTime, OrderCount, OrdersChart } from "./Orders"
import { camera, darkButton, ease, hold, lightsOut, openMenu, pointer, unit } from "./motion"

// Keep the actual example mounted. Only its chart and counter read the film clock.
const Dashboard = React.memo(function Dashboard() {
  return <StoreDashboard family="bar" stat="Orders" statValue={<OrderCount />} chart={<OrdersChart />} />
})

function Appearance({ t, amount }: { t: number; amount: number }) {
  const dark = t >= lightsOut
  return (
    <div className="store-appearance" style={{
      opacity: amount,
      transform: `translateY(${(amount - 1) * 9}px) scale(${.86 + .14 * amount})`,
    }}>
      <div className="mb-3 bh-text-body-sm-semibold">Appearance</div>
      <SegmentedControl aria-label="Appearance" size="lg" value={dark ? "dark" : "light"}>
        <SegmentedControlItem value="light" className="w-28"><LightMode />Light</SegmentedControlItem>
        <SegmentedControlItem value="dark" className="w-28"><DarkMode />Dark</SegmentedControlItem>
      </SegmentedControl>
    </div>
  )
}

function Cursor({ t }: { t: number }) {
  const { x, y, scale, opacity } = pointer(t)
  if (!opacity) return null
  return (
    <svg className="store-pointer" width="20" height="23" viewBox="0 0 78 90" style={{
      opacity, transform: `translate(${x}px, ${y}px) scale(${scale})`,
    }}>
      {/* The pointer from the Ping film, with the tip at the click location. */}
      <path d="M6 8Q5 3 10 6L70 46Q74 50 69 51L44 54L56 76Q57 79 54 80L45 85Q42 86 41 83L29 60L12 78Q8 81 8 75Z" fill="#131419" stroke="white" strokeWidth="5" strokeLinejoin="round" />
    </svg>
  )
}

function frameScale() {
  return Math.min(window.innerWidth / 1280, window.innerHeight / 960)
}

export function Stage({ t, ready }: { t: number; ready: boolean }) {
  const [fit, setFit] = React.useState(frameScale)
  React.useEffect(() => {
    const resize = () => setFit(frameScale())
    window.addEventListener("resize", resize)
    return () => window.removeEventListener("resize", resize)
  }, [])
  // Rasterize the type above native size before the perspective transform.
  const density = Math.min(3, Math.ceil(fit * 3))
  const { x, y, zoom, pitch, yaw, roll } = camera(t)
  const menu = hold(t, openMenu, 12.02)
  const sweep = ease(t, lightsOut, 13.1)
  const scroll = 596 * (ease(t, 14.48, 15.9) - ease(t, 16.85, 18.47))
  const close = unit(zoom, .95, 3)
  return (
    <div
      className="store-stage"
      role="img"
      aria-label="A camera tour of the Online store dashboard. Weekly orders rise to 1,236. The cursor inspects Saturday, switches to dark mode and scrolls to the top customers."
      data-slot="film-stage"
      data-ready={ready ? "" : undefined}
    >
      <div className="store-lens" style={{ transform: `scale(${fit / density})` }} {...inertProps}>
        <div className="store-plane" style={{
          zoom: density,
          transform: `perspective(1900px) scale3d(${zoom}, ${zoom}, ${zoom}) rotateZ(${roll}deg) rotateY(${yaw}deg) rotateX(${pitch}deg) translate(${-x}px, ${-y}px)`,
        }}>
          <FilmTime.Provider value={Math.min(t, 7)}>
            {[false, true].map(dark => (
              <div key={String(dark)} className={dark ? "store-surface dark" : "store-surface"} data-theme="blue" style={{
                visibility: (dark ? sweep === 0 : sweep === 1) ? "hidden" : "visible",
                clipPath: dark && sweep > 0 && sweep < 1
                  ? `circle(${sweep * 1490}px at ${darkButton.x}px ${darkButton.y}px)`
                  : undefined,
              }}>
                <div className="store-content" style={{
                  transform: scroll ? `translateY(${-scroll}px)` : undefined,
                  filter: menu ? `blur(${1.6 * menu}px)` : undefined,
                }}>
                  <Dashboard />
                </div>
                {menu > 0 && <Appearance t={t} amount={menu} />}
              </div>
            ))}
          </FilmTime.Provider>
          <Cursor t={t} />
        </div>
      </div>
      {/* A tilted focal plane softens foreground and distant rows on close passes. */}
      <div className="store-focus" style={{
        opacity: close,
        maskImage: `linear-gradient(${180 + roll}deg, black, transparent 32%, transparent 68%, black)`,
      }} />
    </div>
  )
}
