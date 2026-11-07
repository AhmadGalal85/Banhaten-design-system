// Builders for the second batch of demos: pricing, empty states, filters, activity,
// command, account menu, setup checklist, support chat, revenue. Run after
// helpers.js, sheet.js and login.js (which defines D.icon/D.vstack/D.hstack, see
// the README). Each builder is D.demos.<name>() and returns the new section id.
// The code below is what ran in the Figma tab; the README lists the follow-up
// patches that were applied by hand afterwards.
;(() => {
const D = window.__D

// ---- shared bits -----------------------------------------------------------
D.icon = (name, o = {}) => {
  if (!D.iconMap) D.iconMap = Object.fromEntries(window.__p.find((p) => p.name.trim() === "Icons").findAll((n) => n.type === "COMPONENT" || n.type === "COMPONENT_SET").map((n) => [n.name.trim(), n]))
  let c = D.iconMap[name]
  if (!c) throw new Error("No icon " + name)
  if (c.type === "COMPONENT_SET") c = c.defaultVariant
  const i = c.createInstance()
  const s = o.size || 16
  i.resize(s, s)
  if (o.color) for (const v of i.findAll((n) => n.type !== "TEXT" && "fills" in n)) v.fills = [D.paint(o.color)]
  return i
}
D.vstack = (parent, name, o = {}) => { const f = D.frame(name, o); parent.appendChild(f); if (!o.noFill) D.stretch(f); return f }
D.hstack = (parent, name, o = {}) => { const f = D.frame(name, { dir: "HORIZONTAL", align: "CENTER", ...o }); parent.appendChild(f); return f }
// Border variable names differ from the CSS ones.
D.alias = { "border/accent/blue/default": "border/brand/strong" }
D.__v = D.__v || D.v
D.v = (name) => D.__v(D.alias[name] || name)
// Button Group Item and the Badge RTL variants keep their text in component props / separate layers.
D.__st = D.__st || D.setText
D.setText = async (inst, layer, chars, parent) => {
  if (/Button Group Item/.test(inst.name) && layer === "Label") {
    const keys = Object.keys(inst.componentProperties)
    const k = keys.find((x) => x.startsWith("Label#"))
    const rk = keys.find((x) => x.startsWith("RTL label#"))
    inst.setProperties({ [k]: chars, ...(rk ? { [rk]: chars } : {}) })
    return
  }
  return D.__st(inst, layer, chars, parent)
}
const iid = (...names) => { if (!D.iconMap) D.iconMap = Object.fromEntries(window.__p.find((p) => p.name.trim() === "Icons").findAll((n) => n.type === "COMPONENT" || n.type === "COMPONENT_SET").map((n) => [n.name.trim(), n])); const n = names.find((x) => D.iconMap[x]); if (!n) throw new Error("No icon among " + names.join(",")); const c = D.iconMap[n]; return (c.type === "COMPONENT_SET" ? c.defaultVariant : c).id }
const setAll = async (inst, pred, chars) => { for (const t of inst.findAll((n) => n.type === "TEXT" && pred(n))) { for (const f of t.getRangeAllFontNames(0, Math.max(1, t.characters.length))) await figma.loadFontAsync(f); t.characters = chars } }
const badge = async (parent, label, color, RTL) => { const b = await D.inst("165:5043", { type: "Default", style: "Light", size: "sm", color, RTL }, {}); parent.appendChild(b); await setAll(b, () => true, label); return b }

const S = { button: "138:2724", badge: "165:5043", group: "390:12399", input: "465:7062", select: "473:77743", tag: "188:64712", divider: "165:3111", avatar: "172:2124" }

// ---- Pricing plans ---------------------------------------------------------
const PRICING = {
  ltr: { billedYearly: "Billed yearly", monthly: "Monthly", perMonth: "/ month", popular: "Popular", save: "Save 20%", yearly: "Yearly", plans: [
    { cta: "Start for free", features: ["Up to 3 projects", "2 team members", "Community support"], name: "Starter", price: "$0", summary: "For side projects and trying things out." },
    { cta: "Start 14-day trial", features: ["Unlimited projects", "Up to 15 team members", "Role-based access", "Priority email support"], name: "Team", price: "$19", summary: "For product teams shipping every week." },
    { cta: "Talk to sales", features: ["Everything in Team", "Single sign-on", "Audit log and exports", "Dedicated success manager"], name: "Business", price: "$63", summary: "For organizations with security needs." } ] },
  rtl: { billedYearly: "تُدفع سنوياً", monthly: "شهري", perMonth: "/ شهر", popular: "الأكثر شيوعاً", save: "وفّر 20%", yearly: "سنوي", plans: [
    { cta: "ابدأ مجاناً", features: ["حتى 3 مشاريع", "عضوان في الفريق", "دعم المجتمع"], name: "المبتدئ", price: "$0", summary: "للمشاريع الجانبية وتجربة الأفكار." },
    { cta: "ابدأ تجربة 14 يوماً", features: ["مشاريع غير محدودة", "حتى 15 عضواً في الفريق", "صلاحيات حسب الدور", "دعم بريدي ذو أولوية"], name: "الفريق", price: "$19", summary: "لفرق المنتجات التي تطلق كل أسبوع." },
    { cta: "تحدث مع المبيعات", features: ["كل ما في خطة الفريق", "تسجيل دخول موحد", "سجل التدقيق والتصدير", "مدير نجاح مخصص"], name: "الأعمال", price: "$63", summary: "للمؤسسات ذات متطلبات الأمان." } ] },
}
D.demos.pricing = () => D.sheet("Pricing plans", PRICING, async ({ frame, rtl, RTL, align, c }) => {
  const top = D.hstack(frame, "Billing period", { gap: "space/xl-12" })
  const seg = D.hstack(top, "Segmented control", { gap: "space/none" })
  for (const [label, state] of [[c.monthly, "Default"], [c.yearly, "Active"]]) {
    const b = await D.inst(S.group, { type: "Default", state, size: "sm", RTL }, { showDivider: false, hasLeadingIcon: false, hasTrailingIcon: false })
    seg.appendChild(b); await D.setText(b, "Label", label)
  }
  await badge(top, c.save, "Green", RTL)
  const row = D.hstack(frame, "Plans", { gap: "space/3xl-16", align: "MIN", main: "FIXED" }); D.stretch(row)
  const order = rtl ? [...c.plans].reverse() : c.plans
  for (const plan of order) {
    const popular = plan.name === c.plans[1].name
    const card = D.frame(plan.name, { gap: "space/3xl-16", pad: "space/5xl-24" })
    row.appendChild(card); card.layoutGrow = 1; card.layoutSizingHorizontal = "FILL"; card.layoutSizingVertical = "FILL"
    D.fill(card, "bg/default"); D.stroke(card, popular ? "border/accent/blue/default" : "border/default", popular ? 2 : 1); D.radius(card, "radius/2xl-12")
    const head = D.hstack(card, "Name", { gap: "space/md-8", main: "FIXED" }); D.stretch(head)
    head.appendChild(await D.text(plan.name, "Body/body-md (base)/semibold", "content/default", { name: "Plan name" }))
    if (popular) await badge(head, c.popular, "Blue", RTL)
    const sum = await D.text(plan.summary, "Body/body-sm/regular", "content/subtle", { align, name: "Summary" }); card.appendChild(sum); D.stretch(sum)
    const price = D.vstack(card, "Price", { gap: "space/xs-4" })
    const line = D.hstack(price, "Amount", { gap: "space/md-8", align: "MAX" })
    line.appendChild(await D.text(plan.price, "Heading/heading-lg/semibold", "content/default", { name: "Amount" }))
    line.appendChild(await D.text(c.perMonth, "Body/body-sm/regular", "content/subtle", { name: "Period" }))
    if (plan.price !== "$0") price.appendChild(await D.text(c.billedYearly, "Body/body-xs/regular", "content/muted", { name: "Billed" }))
    const list = D.vstack(card, "Features", { gap: "space/md-8" })
    for (const f of plan.features) {
      const r = D.hstack(list, "Feature", { gap: "space/md-8" }); D.stretch(r)
      r.appendChild(D.icon("check-line", { size: 16, color: "content/default" }))
      r.appendChild(await D.text(f, "Body/body-sm/regular", "content/default", { name: "Feature" }))
    }
    const cta = await D.inst(S.button, { style: popular ? "Primary" : "Outline", state: "Default", size: "md (40)", RTL }, { "Show leading icon": false, "Show trailing icon": false, [rtl ? "AR label" : "label"]: plan.cta })
    card.appendChild(cta); D.stretch(cta)
  }
}, { w: 960 })

// ---- Empty states ----------------------------------------------------------
const EMPTY = {
  ltr: { cases: [
    { icon: "folder-add-line", title: "No projects yet", desc: "Projects keep your files, members and settings together. Create one to get started.", a: "Import from Git", b: "Create project" },
    { icon: "search-line", title: "No results found", desc: "Nothing matches “quarterly forecast”. Try a different keyword or remove a filter.", a: "Browse templates", b: "Clear search" },
    { icon: "wifi-off-line", title: "You are offline", desc: "We could not reach the server. Check your connection and try again.", b: "Try again" } ] },
  rtl: { cases: [
    { icon: "folder-add-line", title: "لا توجد مشاريع بعد", desc: "تجمع المشاريع ملفاتك وأعضاءك وإعداداتك في مكان واحد. أنشئ مشروعاً للبدء.", a: "استيراد من Git", b: "إنشاء مشروع" },
    { icon: "search-line", title: "لم يتم العثور على نتائج", desc: "لا شيء يطابق “توقعات الربع”. جرّب كلمة مختلفة أو أزل إحدى التصفيات.", a: "تصفح القوالب", b: "مسح البحث" },
    { icon: "wifi-off-line", title: "أنت غير متصل", desc: "تعذّر الوصول إلى الخادم. تحقق من اتصالك ثم حاول مرة أخرى.", b: "حاول مرة أخرى" } ] },
}
D.demos.empty = () => D.sheet("Empty states", EMPTY, async ({ frame, rtl, c }) => {
  frame.itemSpacing = 16
  for (const k of c.cases) {
    const card = D.card(frame, 384, { align: "CENTER", name: k.title })
    const two = !!k.a
    const e = await D.inst("1170:3949", { type: "Icon", size: "Sm" }, { hasActions: true, hasTwoActions: two })
    card.appendChild(e); D.stretch(e)
    D.setProps(e, { icon: iid(k.icon) })
    await D.setText(e, "Title", k.title); await D.setText(e, "Subtitle", k.desc)
    const btns = e.findAll((n) => n.type === "INSTANCE" && /^Button(0\d)?$/.test(n.name))
    const spec = two ? [[k.a, "Outline"], [k.b, "Primary"]] : [[k.b, "Primary"]]
    const ordered = rtl ? [...spec].reverse() : spec
    for (let i = 0; i < ordered.length; i++) {
      const t = btns[i].findOne((n) => n.type === "TEXT")
      for (const f of t.getRangeAllFontNames(0, Math.max(1, t.characters.length))) await figma.loadFontAsync(f)
      t.characters = ordered[i][0]
      try { btns[i].setProperties({ style: ordered[i][1] }) } catch (e2) {}
    }
  }
})

// ---- Results filter bar ----------------------------------------------------
const FILTERS = {
  ltr: { search: "Search by customer or invoice number", status: "Pending", region: "Cairo", clear: "Clear all", count: "2 invoices", pending: "Pending", rows: [["Nile Logistics", "INV-2041", "Cairo", "$4,820"], ["Palm Hospitality", "INV-2046", "Cairo", "$5,260"]] },
  rtl: { search: "ابحث باسم العميل أو رقم الفاتورة", status: "قيد الانتظار", region: "القاهرة", clear: "مسح الكل", count: "2 فواتير", pending: "قيد الانتظار", rows: [["النيل للشحن", "INV-2041", "القاهرة", "$4,820"], ["بالم للضيافة", "INV-2046", "القاهرة", "$5,260"]] },
}
D.demos.filters = () => D.sheet("Results filter bar", FILTERS, async ({ frame, rtl, RTL, c }) => {
  const bar = D.row(frame, "Toolbar", { gap: "space/xl-12" })
  const search = await D.inst(S.input, { Type: "Default", State: "Default", Style: "Default", Size: "lg", RTL }, { "Has label": false, "Has helper text": false, "Has trailing icon": false, "has Leading icon": true, "Leading icon": iid("search-line") })
  await D.setText(search, "Value", c.search)
  bar.appendChild(search); search.layoutGrow = 1; search.layoutSizingHorizontal = "FILL"
  for (const v of [c.status, c.region]) {
    const s = await D.inst(S.select, { Type: "Default", State: "Filled", Style: "Default", Size: "lg", RTL }, { "Has label": false, "Has helper text": false, "Has leading icon": false })
    bar.appendChild(s); s.layoutSizingHorizontal = "FIXED"; s.resize(168, s.height)
    await D.setText(s, "Value", v)
  }
  const meta = D.row(frame, "Applied filters", { justify: "SPACE_BETWEEN" })
  const tags = D.hstack(meta, "Tags", { gap: "space/md-8" })
  for (const v of [c.status, c.region]) {
    const t = await D.inst(S.tag, { Type: "Simple", State: "Default", Size: "md", "Has close button": "True", RTL }, {})
    tags.appendChild(t); await D.setText(t, "Text", v, "Tag")
  }
  tags.appendChild(await D.inst(S.button, { style: "Ghost", state: "Default", size: "sm (36)", RTL }, { "Show leading icon": false, "Show trailing icon": false, [rtl ? "AR label" : "label"]: c.clear }))
  meta.appendChild(await D.text(c.count, "Body/body-sm/regular", "content/subtle", { name: "Count" }))
  const list = D.vstack(frame, "Results", { gap: "space/none" })
  D.stroke(list, "border/default"); D.radius(list, "radius/xl-10"); list.clipsContent = true
  let i = 0
  for (const [name, inv, region, amount] of c.rows) {
    const r = D.hstack(list, "Row", { gap: "space/3xl-16", pad: ["space/xl-12", "space/3xl-16", "space/xl-12", "space/3xl-16"], main: "FIXED" }); D.stretch(r)
    if (i++) D.stroke(r, "border/subtle")
    const names = D.vstack(r, "Customer", { gap: "space/none", noFill: true }); names.layoutGrow = 1; names.layoutSizingHorizontal = "FILL"
    names.appendChild(await D.text(name, "Body/body-md (base)/semibold", "content/default", { name: "Customer" }))
    names.appendChild(await D.text(inv, "Body/body-xs/regular", "content/muted", { name: "Invoice" }))
    r.appendChild(await D.text(region, "Body/body-sm/regular", "content/subtle", { name: "Region" }))
    await badge(r, c.pending, "Neutral", RTL)
    r.appendChild(await D.text(amount, "Body/body-md (base)/semibold", "content/default", { name: "Amount" }))
  }
}, { w: 960 })

// ---- Activity feed ---------------------------------------------------------
const ACT = {
  ltr: { title: "Activity", markAll: "Mark all as read", today: "Today", yesterday: "Yesterday", events: [
    ["Sara Nabil commented on", "Q4 launch plan", "12 minutes ago", "Can we move the pricing review to Thursday? Finance is out until then.", true],
    ["Omar Hassan invited you to", "Design System workspace", "2 hours ago", null, true],
    ["Lina Farouk merged", "Fix table header contrast", "5 hours ago", null, false],
    ["Karim Adel uploaded 3 files to", "Brand assets", "Yesterday, 6:40 PM", null, true],
    ["Mona Sayed assigned you to", "Onboarding checklist", "Yesterday, 11:15 AM", null, false] ] },
  rtl: { title: "النشاط", markAll: "تحديد الكل كمقروء", today: "اليوم", yesterday: "أمس", events: [
    ["سارة نبيل علقت على", "خطة إطلاق الربع الرابع", "قبل 12 دقيقة", "هل يمكننا نقل مراجعة الأسعار إلى الخميس؟ الفريق المالي غائب حتى ذلك الحين.", true],
    ["عمر حسن دعاك إلى", "مساحة نظام التصميم", "قبل ساعتين", null, true],
    ["لينا فاروق دمجت", "إصلاح تباين رأس الجدول", "قبل 5 ساعات", null, false],
    ["كريم عادل رفع 3 ملفات إلى", "أصول العلامة التجارية", "أمس، 6:40 م", null, true],
    ["منى سيد كلفتك بمهمة", "قائمة التهيئة", "أمس، 11:15 ص", null, false] ] },
}
D.demos.activity = () => D.sheet("Activity feed", ACT, async ({ frame, rtl, RTL, align, c }) => {
  const card = D.card(frame, 520)
  const head = D.row(card, "Header", { justify: "SPACE_BETWEEN" })
  head.appendChild(await D.text(c.title, "Body/body-lg/semibold", "content/default", { name: "Title" }))
  head.appendChild(await D.inst(S.button, { style: "Ghost", state: "Default", size: "sm (36)", RTL }, { "Show leading icon": false, "Show trailing icon": false, [rtl ? "AR label" : "label"]: c.markAll }))
  const label = async (chars) => { const t = await D.text(chars, "Body/body-sm/medium", "content/subtle", { align, name: "Group" }); card.appendChild(t); D.stretch(t) }
  await label(c.today)
  for (let i = 0; i < c.events.length; i++) {
    if (i === 3) await label(c.yesterday)
    const [lab, link, time, caption, unread] = c.events[i]
    const item = await D.inst("584:11163", { type: "Caption", RTL }, { showLine: false, showPaddingBottom: false, hasCaption: !!caption, hasSupportText: false, hasLink: true, hasTimestamp: true, hasActionButtons: false, hasTwoActionButtons: false, hasStatus: unread })
    card.appendChild(item); D.stretch(item)
    await setAll(item, (n) => n.name === "Label", lab)
    await setAll(item, (n) => n.name === "Link", link)
    await setAll(item, (n) => n.name === "Date", time)
    if (caption) await setAll(item, (n) => n.name === "Caption", caption)
  }
}, { w: 760 })

// ---- Command palette -------------------------------------------------------
const CMD = {
  ltr: { placeholder: "Search pages, actions and files", groups: ["Pages", "Actions"], items: [["Dashboard", "G D", "dashboard-line"], ["Billing", "G B", "bank-card-line"], ["Team members", "G T", "team-line"], ["Create invoice", "Ctrl N", "file-add-line"], ["Invite teammate", "Ctrl I", "user-add-line"], ["Switch theme", "Ctrl L", "contrast-2-line"]] },
  rtl: { placeholder: "ابحث في الصفحات والإجراءات والملفات", groups: ["الصفحات", "الإجراءات"], items: [["لوحة التحكم", "G D", "dashboard-line"], ["الفوترة", "G B", "bank-card-line"], ["أعضاء الفريق", "G T", "team-line"], ["إنشاء فاتورة", "Ctrl N", "file-add-line"], ["دعوة عضو للفريق", "Ctrl I", "user-add-line"], ["تبديل المظهر", "Ctrl L", "contrast-2-line"]] },
}
D.demos.command = () => D.sheet("Command palette", CMD, async ({ frame, rtl, RTL, align, c }) => {
  const card = D.card(frame, 440, { gap: "space/md-8", pad: "space/md-8" })
  const search = await D.inst(S.input, { Type: "Default", State: "Default", Style: "Default", Size: "lg", RTL }, { "Has label": false, "Has helper text": false, "Has trailing icon": false, "has Leading icon": true, "Leading icon": iid("search-line") })
  card.appendChild(search); D.stretch(search); await D.setText(search, "Value", c.placeholder)
  const gl = async (chars) => { const t = await D.text(chars, "Body/body-xs/medium", "content/muted", { align, name: "Group" }); card.appendChild(t); D.stretch(t) }
  for (let i = 0; i < c.items.length; i++) {
    if (i === 0) await gl(c.groups[0])
    if (i === 3) await gl(c.groups[1])
    const [title, key, icon] = c.items[i]
    const it = await D.inst("259:4048", { Type: "With Icon", State: i === 0 ? "Hover" : "Default", RTL: rtl ? "true" : "False" }, { "Show Shortcut": true, Icon: iid(icon, "file-line") })
    card.appendChild(it); D.stretch(it)
    await setAll(it, (n) => n.name === "Title", title)
    await setAll(it, (n) => n.name === "Caption", key)
    for (const d of it.findAll((n) => n.name === "Description")) d.visible = false
  }
}, { w: 600 })

// ---- Account menu ----------------------------------------------------------
const MENU = {
  ltr: { initials: "LM", name: "Layla Mansour", email: "layla.mansour@banhaten.com", items: [["Your profile", "Ctrl P", "user-line"], ["Billing", "Ctrl B", "bank-card-line"], ["Settings", "Ctrl ,", "settings-3-line"]], dnd: "Pause notifications", language: "Language", out: "Sign out" },
  rtl: { initials: "ل م", name: "ليلى منصور", email: "layla.mansour@banhaten.com", items: [["ملفك الشخصي", "Ctrl P", "user-line"], ["الفوترة", "Ctrl B", "bank-card-line"], ["الإعدادات", "Ctrl ,", "settings-3-line"]], dnd: "إيقاف الإشعارات مؤقتاً", language: "اللغة", out: "تسجيل الخروج" },
}
D.demos.menu = () => D.sheet("Account menu", MENU, async ({ frame, c }) => {
  const panel = D.card(frame, 300, { gap: "space/xs-4", pad: "space/md-8", name: "Menu" })
  const head = D.hstack(panel, "Account", { gap: "space/xl-12", pad: ["space/md-8", "space/xl-12", "space/md-8", "space/xl-12"], main: "FIXED" }); D.stretch(head)
  const av = await D.inst(S.avatar, { type: "Initials", form: "Circlular", size: "md (32)" }, { "Bottom status": false, "Top status": false })
  head.appendChild(av); await setAll(av, (n) => n.type === "TEXT", c.initials)
  const who = D.vstack(head, "Who", { gap: "space/none", noFill: true })
  who.appendChild(await D.text(c.name, "Body/body-sm/semibold", "content/default", { name: "Name" }))
  who.appendChild(await D.text(c.email, "Body/body-xs/regular", "content/muted", { name: "Email" }))
  // Menu item defaults turn on the avatar, badge and switch: switch them off explicitly.
  const base = { "has Badge": false, "has Avatar": false, "has Switch": false, "Has Trailing Icon": false, "has Right Text": false, "has leading icon": true }
  const item = async (label, props) => { const m = await D.inst("174:15047", { Type: "Default" }, { ...base, ...props }); panel.appendChild(m); D.stretch(m); await setAll(m, (n) => n.name === "Label", label); return m }
  for (const [label, key, icon] of c.items) { const m = await item(label, { "leading Icon": iid(icon, "user-line"), "has Right Text": true }); await setAll(m, (n) => n.name === "Text Right", key) }
  await item(c.dnd, { "leading Icon": iid("notification-off-line", "notification-line"), "has Switch": true })
  await item(c.language, { "leading Icon": iid("global-line", "earth-line"), "Has Trailing Icon": true })
  const sep = await D.inst(S.divider, { Direction: "Horizontal", Type: "Solid" }); panel.appendChild(sep); D.stretch(sep)
  const out = await item(c.out, { "leading Icon": iid("logout-box-r-line", "logout-box-line") })
  for (const t of out.findAll((n) => n.type === "TEXT" || n.type === "VECTOR")) D.fill(t, "content/danger/strong")
}, { w: 600 })

// ---- Setup checklist -------------------------------------------------------
const ONB = {
  ltr: { title: "Get your store ready", summary: "Setup progress", count: "2 of 5 complete", steps: [["Complete your profile", "Name, logo and business details.", "Edit"], ["Invite your team", "Add the people who manage orders.", "Invite"], ["Set up payments", "Accept cards and bank transfers.", "Connect"], ["Connect a custom domain", "Use your own address for the storefront.", "Add domain"], ["Launch your store", "Publish your store to customers.", "Go live"]] },
  rtl: { title: "جهّز متجرك", summary: "تقدم الإعداد", count: "اكتمل 2 من 5", steps: [["أكمل ملفك التعريفي", "الاسم والشعار وبيانات النشاط.", "تعديل"], ["ادعُ فريقك", "أضف من يديرون الطلبات.", "دعوة"], ["إعداد المدفوعات", "اقبل البطاقات والتحويلات البنكية.", "ربط"], ["اربط نطاقاً مخصصاً", "استخدم عنوانك الخاص للمتجر.", "إضافة نطاق"], ["أطلق متجرك", "انشر متجرك لعملائك.", "ابدأ الآن"]] },
}
D.demos.onboarding = () => D.sheet("Setup checklist", ONB, async ({ frame, rtl, RTL, align, c }) => {
  const card = D.card(frame, 384)
  const title = await D.text(c.title, "Heading/heading-xs/semibold", "content/default", { align, name: "Title" }); card.appendChild(title); D.stretch(title)
  const sum = D.row(card, "Progress summary", { justify: "SPACE_BETWEEN" })
  sum.appendChild(await D.text(c.summary, "Body/body-sm/medium", "content/default", { name: "Summary" }))
  sum.appendChild(await D.text(c.count, "Body/body-sm/regular", "content/subtle", { name: "Count" }))
  const bar = await D.inst("177:7992", { Progress: "40%", RTL, Size: "lg" }); card.appendChild(bar); D.stretch(bar)
  const list = D.vstack(card, "Steps", { gap: "space/md-8" })
  for (let i = 0; i < c.steps.length; i++) {
    const [t, hint, action] = c.steps[i]
    const done = i < 2, current = i === 2
    const row = D.hstack(list, "Step", { gap: "space/xl-12", pad: current ? "space/xl-12" : ["space/md-8", "space/xl-12", "space/md-8", "space/xl-12"], main: "FIXED" }); D.stretch(row)
    if (current) { D.fill(row, "bg/subtle"); D.stroke(row, "border/default"); D.radius(row, "radius/xl-10") }
    row.appendChild(D.icon(done ? "checkbox-circle-fill" : current ? "record-circle-line" : "checkbox-blank-circle-line", { size: 20, color: done ? "content/success/strong" : current ? "content/default" : "content/muted" }))
    const text = D.vstack(row, "Text", { gap: "space/xxs-2", noFill: true }); text.layoutGrow = 1; text.layoutSizingHorizontal = "FILL"
    const tt = await D.text(t, current ? "Body/body-md (base)/semibold" : "Body/body-md (base)/medium", done ? "content/muted" : "content/default", { align, name: "Title" })
    text.appendChild(tt); tt.layoutSizingHorizontal = "FILL"
    if (done) tt.textDecoration = "STRIKETHROUGH"
    if (current) {
      const h = await D.text(hint, "Body/body-sm/regular", "content/subtle", { align, name: "Hint" }); text.appendChild(h); h.layoutSizingHorizontal = "FILL"
      row.appendChild(await D.inst(S.button, { style: "Primary", state: "Default", size: "sm (36)", RTL }, { "Show leading icon": false, "Show trailing icon": false, [rtl ? "AR label" : "label"]: action }))
    }
  }
}, { w: 600 })

// ---- Support chat ----------------------------------------------------------
const CHAT = {
  ltr: { agent: "Layla Hassan", role: "Support agent", today: "Today", ai: "LH", ci: "YO", placeholder: "Write a message", file: "checkout-error.png", msgs: [["agent", "Hi Youssef, thanks for reaching out. How can I help today?", "10:41 AM"], ["customer", "My card was declined at checkout, but my bank says nothing failed on their side.", "10:42 AM", true], ["agent", "Thanks for the screenshot. I can see the request was blocked by a duplicate-charge check. I have cleared it, so please try again.", "10:44 AM"]] },
  rtl: { agent: "ليلى حسن", role: "وكيل الدعم", today: "اليوم", ai: "لح", ci: "ي", placeholder: "اكتب رسالة", file: "خطأ-الدفع.png", msgs: [["agent", "مرحباً يوسف، شكراً لتواصلك. كيف يمكنني مساعدتك اليوم؟", "10:41 ص"], ["customer", "تم رفض بطاقتي عند الدفع، لكن البنك يقول إنه لا توجد أي عملية فاشلة من جانبهم.", "10:42 ص", true], ["agent", "شكراً على لقطة الشاشة. تم حظر الطلب بسبب فحص الخصم المكرر. قمت بإزالته، يرجى المحاولة مرة أخرى.", "10:44 ص"]] },
}
D.demos.chat = () => D.sheet("Support chat", CHAT, async ({ frame, rtl, RTL, align, c }) => {
  const card = D.card(frame, 384, { pad: "space/3xl-16" })
  const avatar = async (parent, initials) => { const a = await D.inst(S.avatar, { type: "Initials", form: "Circlular", size: "sm (24)" }, { "Bottom status": false, "Top status": false }); parent.appendChild(a); await setAll(a, () => true, initials); return a }
  const head = D.hstack(card, "Header", { gap: "space/xl-12", main: "FIXED" }); D.stretch(head)
  await avatar(head, c.ai)
  const who = D.vstack(head, "Agent", { gap: "space/none", noFill: true })
  who.appendChild(await D.text(c.agent, "Body/body-sm/semibold", "content/default", { name: "Name" }))
  who.appendChild(await D.text(c.role, "Body/body-xs/regular", "content/muted", { name: "Role" }))
  const sep = await D.inst(S.divider, { Direction: "Horizontal", Type: "Solid" }); card.appendChild(sep); D.stretch(sep)
  const day = await D.text(c.today, "Body/body-xs/medium", "content/muted", { align: "CENTER", name: "Day" }); card.appendChild(day); D.stretch(day)
  for (const [from, text, time, file] of c.msgs) {
    const mine = from === "customer"
    const row = D.hstack(card, "Message", { gap: "space/md-8", main: "FIXED", align: "MAX", justify: mine ? "MAX" : "MIN" }); D.stretch(row)
    if (!mine) await avatar(row, c.ai)
    const col = D.vstack(row, "Bubble group", { gap: "space/xs-4", noFill: true, align: mine ? "MAX" : "MIN" }); col.maxWidth = 260
    const b = D.frame("Bubble", { pad: "space/xl-12" }); col.appendChild(b); D.radius(b, "radius/xl-10")
    D.fill(b, mine ? "bg/inverse" : "bg/subtle")
    const tx = await D.text(text, "Body/body-sm/regular", mine ? "content/inverse" : "content/default", { align, name: "Text" }); b.appendChild(tx); tx.textAutoResize = "HEIGHT"; tx.layoutSizingHorizontal = "FILL"; b.layoutSizingHorizontal = "HUG"; b.maxWidth = 260
    if (file) { const tag = await D.inst(S.tag, { Type: "Simple", State: "Default", Size: "md", "Has close button": "False", RTL }, {}); col.appendChild(tag); await setAll(tag, (n) => n.name === "Text", c.file) }
    col.appendChild(await D.text(time, "Body/body-xs/regular", "content/muted", { name: "Time" }))
    if (mine) await avatar(row, c.ci)
  }
  const comp = D.hstack(card, "Composer", { gap: "space/md-8", main: "FIXED" }); D.stretch(comp)
  const inp = await D.inst(S.input, { Type: "Default", State: "Default", Style: "Default", Size: "lg", RTL }, { "Has label": false, "Has helper text": false, "Has trailing icon": false, "has Leading icon": false })
  comp.appendChild(inp); inp.layoutGrow = 1; inp.layoutSizingHorizontal = "FILL"; await D.setText(inp, "Value", c.placeholder)
  comp.appendChild(await D.inst("158:2400", { style: "Primary", state: "Default", size: "lg (48)", form: "Default" }, { Icon: iid("send-plane-fill", "send-plane-line") }))
}, { w: 600 })

// ---- Revenue overview ------------------------------------------------------
const REV = {
  ltr: { title: "Revenue overview", periods: ["7D", "30D", "90D"], vs: "vs previous period", metrics: [["Total revenue", "$154K", "+12.4%", "Green"], ["Orders", "3,120", "+9.2%", "Green"], ["Average order value", "$49.33", "-1.6%", "Danger"]] },
  rtl: { title: "نظرة عامة على الإيرادات", periods: ["7 أيام", "30 يوماً", "90 يوماً"], vs: "مقارنة بالفترة السابقة", metrics: [["إجمالي الإيرادات", "$154K", "+12.4%", "Green"], ["الطلبات", "3,120", "+9.2%", "Green"], ["متوسط قيمة الطلب", "$49.33", "-1.6%", "Danger"]] },
}
D.demos.revenue = () => D.sheet("Revenue overview", REV, async ({ frame, RTL, align, c }) => {
  const head = D.row(frame, "Header", { justify: "SPACE_BETWEEN" })
  head.appendChild(await D.text(c.title, "Body/body-lg/semibold", "content/default", { name: "Title" }))
  const seg = D.hstack(head, "Segmented control", { gap: "space/none" })
  for (let i = 0; i < 3; i++) { const b = await D.inst(S.group, { type: "Default", state: i === 0 ? "Active" : "Default", size: "sm", RTL }, { showDivider: false, hasLeadingIcon: false, hasTrailingIcon: false }); seg.appendChild(b); await D.setText(b, "Label", c.periods[i]) }
  const tiles = D.row(frame, "Metrics", { gap: "space/xl-12", align: "MIN" })
  for (const [label, value, delta, color] of c.metrics) {
    const t = D.card(tiles, null, { gap: "space/md-8", pad: "space/3xl-16", name: label }); t.layoutGrow = 1; t.layoutSizingHorizontal = "FILL"
    const l = await D.text(label, "Body/body-sm/regular", "content/subtle", { align, name: "Label" }); t.appendChild(l); D.stretch(l)
    const v = await D.text(value, "Heading/heading-md/semibold", "content/default", { align, name: "Value" }); t.appendChild(v); D.stretch(v)
    const r = D.hstack(t, "Delta", { gap: "space/md-8" })
    await badge(r, delta, color, RTL)
    r.appendChild(await D.text(c.vs, "Body/body-xs/regular", "content/muted", { name: "Versus" }))
  }
  const chartCard = D.card(frame, null, { pad: "space/3xl-16", name: "Chart card", align: "CENTER" })
  chartCard.appendChild(await D.inst("6647:100036", { Variant: "Gradient area" }, {}))
}, { w: 960 })
})()
