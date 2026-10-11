import * as React from "react"
import { ArrowUpRight, Check, Heart, Plus, Send, Sparkles } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"

type CardProps = { arabic: boolean }

export function ProfileCard({ arabic }: CardProps) {
  const [following, setFollowing] = React.useState(false)
  const copy = (en: string, ar: string) => arabic ? ar : en
  const number = new Intl.NumberFormat(arabic ? "ar-AE" : "en-US")

  return (
    <article className="landing-card landing-profile" dir={arabic ? "rtl" : "ltr"}>
      <div className="landing-profile-cover" aria-hidden="true"><span /><span /><span /></div>
      <div className="landing-profile-person">
        <Avatar size="2xl"><AvatarFallback>{copy("LN", "ل ن")}</AvatarFallback></Avatar>
        <Badge color="green" badgeStyle="light" type="dot">{copy("Available", "متاحة للعمل")}</Badge>
      </div>
      <div><h2>{copy("Lina Nasser", "لينا ناصر")}</h2><p className="landing-card-description">{copy("Product designer · Dubai", "مصممة منتجات · دبي")}</p></div>
      <div className="landing-profile-stats">
        <div><strong>{number.format(24)}</strong><span>{copy("Projects", "مشروعًا")}</span></div>
        <div><strong>{number.format(1280 + Number(following))}</strong><span>{copy("Followers", "متابعًا")}</span></div>
        <div><strong>{number.format(8)}</strong><span>{copy("Years creating", "سنوات من الإبداع")}</span></div>
      </div>
      <Button className="landing-profile-action landing-full-button" variant={following ? "outline" : "default"} aria-pressed={following} onClick={() => setFollowing(!following)}>
        {following ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}
        {following ? copy("Following", "تتابعها الآن") : copy("Follow Lina", "تابع لينا")}
      </Button>
    </article>
  )
}

export function PlanCard({ arabic }: CardProps) {
  const [billing, setBilling] = React.useState("monthly")
  const [selected, setSelected] = React.useState(false)
  const copy = (en: string, ar: string) => arabic ? ar : en
  const price = new Intl.NumberFormat(arabic ? "ar-AE" : "en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(billing === "monthly" ? 24 : 19)

  return (
    <article className="landing-card landing-plan" dir={arabic ? "rtl" : "ltr"}>
      <div className="landing-card-heading"><div><p className="landing-card-eyebrow">{copy("A LITTLE MORE POSSIBILITY", "إمكانيات أوسع لفريقك")}</p><h2>{copy("Studio plan", "خطة الاستوديو")}</h2></div><Sparkles aria-hidden="true" /></div>
      <SegmentedControl density="compact" aria-label={copy("Plan billing cycle", "دورة فوترة الخطة")} value={billing} onValueChange={(value) => { if (value === "monthly" || value === "yearly") { setBilling(value); setSelected(false) } }}>
        <SegmentedControlItem value="monthly">{copy("Monthly", "شهريًا")}</SegmentedControlItem>
        <SegmentedControlItem value="yearly">{copy("Yearly · save 21%", "سنويًا · وفر ٢١٪")}</SegmentedControlItem>
      </SegmentedControl>
      <div className="landing-plan-price"><strong>{price}</strong><span>{copy("/ month", "/ شهر")}</span></div>
      <p className="landing-card-description">{billing === "yearly" ? copy("$228 billed yearly. Illustrative pricing.", "٢٢٨ دولارًا تُدفع سنويًا. أسعار توضيحية.") : copy("Billed monthly. Illustrative pricing.", "تُدفع شهريًا. أسعار توضيحية.")}</p>
      <ul className="landing-plan-features">{[
        ["Unlimited projects", "مشاريع غير محدودة"],
        ["A home for your whole team", "مساحة لفريقك بالكامل"],
        ["Every component, every update", "كل المكونات والتحديثات"],
      ].map(([en, ar]) => <li key={en}><Check aria-hidden="true" />{copy(en, ar)}</li>)}</ul>
      <Button className="landing-full-button" variant={selected ? "outline" : "default"} onClick={() => setSelected(!selected)} aria-pressed={selected}>
        {selected ? <Check aria-hidden="true" /> : <ArrowUpRight aria-hidden="true" />}
        {selected ? copy("Plan selected · demo", "تم اختيار الخطة · تجربة") : copy("Choose Studio", "اختر الاستوديو")}
      </Button>
    </article>
  )
}

export function MessageCard({ arabic }: CardProps) {
  const [draft, setDraft] = React.useState("")
  const [messages, setMessages] = React.useState<string[]>([])
  const copy = (en: string, ar: string) => arabic ? ar : en
  const threadRef = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    if (threadRef.current) threadRef.current.scrollTop = threadRef.current.scrollHeight
  }, [messages])

  function sendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft.trim()) return
    setMessages((current) => [...current, draft.trim()])
    setDraft("")
  }

  return (
    <article className="landing-card landing-messages" dir={arabic ? "rtl" : "ltr"}>
      <div className="landing-card-heading"><div><p className="landing-card-eyebrow">{copy("SMALL MOMENTS OF CONNECTION", "لحظات صغيرة من التواصل")}</p><h2>{copy("Design together", "نصمم معًا")}</h2></div><Badge color="neutral" badgeStyle="outline">{copy("Demo", "تجربة")}</Badge></div>
      <div className="landing-message-thread" ref={threadRef} role="log" aria-label={copy("Demo conversation", "محادثة تجريبية")}>
        <div className="landing-message-bubble"><strong>{copy("Lina", "لينا")}</strong><p>{copy("The new components are ready ✨", "المكونات الجديدة جاهزة ✨")}</p></div>
        <div className="landing-message-bubble is-own"><strong>{copy("You", "أنت")}</strong><p>{copy("Love how it feels in both languages.", "أحببت تناسقها في كلتا اللغتين.")}</p></div>
        {messages.map((message, index) => <div className="landing-message-bubble is-own" key={index}><strong>{copy("You · demo", "أنت · تجربة")}</strong><p dir="auto">{message}</p></div>)}
      </div>
      <form className="landing-message-compose" onSubmit={sendMessage}>
        <Input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={copy("Write a message…", "اكتب رسالة…")} aria-label={copy("Demo message", "رسالة تجريبية")} maxLength={240} hasLabel={false} hasHelperText={false} showInfo={false} showAtSign={false} />
        <Button type="submit" size="icon" aria-label={copy("Send demo message", "إرسال رسالة تجريبية")} disabled={!draft.trim()}><Send aria-hidden="true" /></Button>
      </form>
      <p className="landing-card-description">{copy("Just a demo. Messages stay on this page.", "مجرد تجربة. تبقى الرسائل في هذه الصفحة.")}</p>
    </article>
  )
}

export function ButtonsCard({ arabic }: CardProps) {
  const [action, setAction] = React.useState<"ready" | "saved" | "added" | "liked" | "cleared">("ready")
  const [liked, setLiked] = React.useState(false)
  const copy = (en: string, ar: string) => arabic ? ar : en
  const status = {
    ready: ["Every detail has a state. Give one a click.", "لكل تفصيل حالة. جرّب الضغط على أحد الأزرار."],
    saved: ["Your demo changes are saved.", "تم حفظ تغييراتك التجريبية."],
    added: ["A little more possibility, added.", "أُضيفت إمكانية جديدة إلى تجربتك."],
    liked: ["A little appreciation goes a long way.", "لمسة تقدير تصنع فارقًا."],
    cleared: ["All clear. Ready to begin again.", "تمت إعادة الضبط. جاهز للبدء من جديد."],
  }[action]

  return (
    <article className="landing-card landing-buttons" dir={arabic ? "rtl" : "ltr"}>
      <div><p className="landing-card-eyebrow">{copy("THE LITTLE BUILDING BLOCKS", "التفاصيل التي تصنع الفرق")}</p><h2>{copy("Press, play, repeat", "اضغط، جرّب، كرر")}</h2></div>
      <div className="landing-button-samples">
        <Button onClick={() => setAction("saved")}><Check aria-hidden="true" />{copy("Save changes", "حفظ التغييرات")}</Button>
        <Button variant="outline" onClick={() => setAction("added")}><Plus aria-hidden="true" />{copy("Add new", "إضافة جديد")}</Button>
        <Button variant="soft" aria-pressed={liked} onClick={() => { setLiked(!liked); setAction(liked ? "ready" : "liked") }}><Heart aria-hidden="true" fill={liked ? "currentColor" : "none"} />{liked ? copy("Liked", "أعجبك") : copy("Like", "أعجبني")}</Button>
        <Button variant="ghost" onClick={() => { setAction("cleared"); setLiked(false) }}>{copy("Reset", "إعادة ضبط")}</Button>
      </div>
      <div className="landing-badge-samples"><Badge color="green" badgeStyle="light" type="dot">{copy("Published", "منشور")}</Badge><Badge color="purple" badgeStyle="light">{copy("Design", "تصميم")}</Badge><Badge color="amber" badgeStyle="outline">{copy("In review", "قيد المراجعة")}</Badge></div>
      <p className="landing-demo-status" role="status">{copy(status[0], status[1])}</p>
    </article>
  )
}

export function PreferencesCard({ arabic }: CardProps) {
  const [density, setDensity] = React.useState("comfortable")
  const [fontSize, setFontSize] = React.useState(20)
  const copy = (en: string, ar: string) => arabic ? ar : en
  const sizeLabel = `${new Intl.NumberFormat(arabic ? "ar-AE" : "en-US").format(fontSize)} ${copy("px", "بكسل")}`

  return (
    <article className="landing-card landing-preferences" dir={arabic ? "rtl" : "ltr"}>
      <div><p className="landing-card-eyebrow">{copy("MAKE ROOM FOR YOUR STYLE", "مساحة تناسب أسلوبك")}</p><h2>{copy("A comfortable fit", "راحة في كل تفصيل")}</h2></div>
      <div className="landing-preference-field"><span>{copy("Density", "الكثافة")}</span>
        <SegmentedControl density="compact" aria-label={copy("Preview density", "كثافة المعاينة")} value={density} onValueChange={(value) => { if (value === "compact" || value === "comfortable") setDensity(value) }}>
          <SegmentedControlItem value="compact">{copy("Compact", "مضغوط")}</SegmentedControlItem>
          <SegmentedControlItem value="comfortable">{copy("Comfortable", "مريح")}</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div className="landing-preference-field"><span>{copy("Text size", "حجم النص")}</span><strong>{sizeLabel}</strong></div>
      <Slider min={14} max={28} step={1} value={[fontSize]} onValueChange={([value]) => setFontSize(value)} ariaLabels={[copy("Preview text size", "حجم نص المعاينة")]} ariaValueText={sizeLabel} />
      <div className="landing-type-sample" style={{ fontSize, padding: density === "compact" ? "12px" : "24px" }}>{copy("Good design feels like home.", "التصميم الجميل يمنحك شعورًا بالألفة.")}</div>
    </article>
  )
}
