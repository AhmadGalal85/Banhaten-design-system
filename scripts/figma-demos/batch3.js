// Builders for the first 12 playground demos: tabs, page header, sidebar, alerts,
// table, modal, toast, upload queue, booking, cards, verify, preferences.
// Run after helpers.js, sheet.js and batch2.js. Each builder is D.demos.<name>() and
// returns the new section id. This file also overrides a few helpers (see "core").
// It was assembled after the demos were built and folds in the by-hand fixes
// listed in the README, so it has not been re-run end to end.
;(() => {
const D = window.__D

// ---- core ------------------------------------------------------------------
// Many text layers are bound to a component property. Writing `characters` on
// them is silently ignored, so write through the owning instance's property.
D.put = async (t, chars) => {
  const ref = t.componentPropertyReferences && t.componentPropertyReferences.characters
  if (ref) { let p = t.parent; while (p) { if (p.type === "INSTANCE" && p.componentProperties && p.componentProperties[ref]) { p.setProperties({ [ref]: chars }); return } p = p.parent } }
  for (const f of t.getRangeAllFontNames(0, Math.max(1, t.characters.length))) await figma.loadFontAsync(f)
  t.characters = chars
}
D.setNth = async (nodes, chars) => { for (let i = 0; i < nodes.length && i < chars.length; i++) await D.put(nodes[i], chars[i]) }
D.setAll = async (inst, pred, chars) => { for (const t of inst.findAll((n) => n.type === "TEXT" && pred(n))) await D.put(t, chars) }
D.setText = async (inst, layer, chars, parent) => {
  if (/Button Group Item/.test(inst.name) && layer === "Label") { const keys = Object.keys(inst.componentProperties); const k = keys.find((x) => x.startsWith("Label#")); const rk = keys.find((x) => x.startsWith("RTL label#")); inst.setProperties({ [k]: chars, ...(rk ? { [rk]: chars } : {}) }); return }
  const hits = inst.findAll((n) => n.type === "TEXT" && n.name === layer && n.characters !== "*" && (!parent || n.parent.name === parent))
  if (!hits.length) throw new Error("No text layer " + layer + " in " + inst.name)
  for (const t of hits) await D.put(t, chars)
}
// Icon lookup without creating a stray instance on the page (createInstance puts it there).
D.warm = () => { if (!D.iconMap) D.iconMap = Object.fromEntries(window.__p.find((p) => p.name.trim() === "Icons").findAll((n) => n.type === "COMPONENT" || n.type === "COMPONENT_SET").map((n) => [n.name.trim(), n])) }
D.iid = (...names) => { D.warm(); const n = names.find((x) => D.iconMap[x]); if (!n) throw new Error("No icon among " + names.join(",")); const c = D.iconMap[n]; return (c.type === "COMPONENT_SET" ? c.defaultVariant : c).id }
// Case-insensitive variant matching (the library mixes "False"/"false", "Default"/"default").
D.inst = async (setId, variant = {}, props = {}) => {
  const set = await figma.getNodeByIdAsync(setId); const norm = (s) => String(s).toLowerCase()
  const comp = set.type === "COMPONENT_SET" ? set.children.find((c) => Object.entries(variant).every(([k, v]) => c.variantProperties && norm(c.variantProperties[k]) === norm(v))) : set
  if (!comp) throw new Error("No variant " + JSON.stringify(variant) + " in " + setId)
  const inst = comp.createInstance(); D.setProps(inst, props); return inst
}
// Remove anything a failed build left on the page.
if (!D.__sheet0) { D.__sheet0 = D.sheet; D.sheet = async (...a) => { const before = new Set(figma.currentPage.children); try { return await D.__sheet0(...a) } catch (e) { figma.currentPage.children.filter((n) => !before.has(n)).forEach((n) => n.remove()); throw e } } }
D.badge = async (parent, label, color, RTL, size = "sm") => { const b = await D.inst("165:5043", { type: "Default", style: "Light", size, color, RTL }, {}); parent.appendChild(b); await D.setAll(b, () => true, label); return b }

const S = { button: "138:2724", iconButton: "158:2400", input: "465:7062", textarea: "204:38558", select: "473:77743", tabs: "225:9832", header: "1154:2816", alert: "158:4645", menuItem: "6461:4142", wsHeader: "6466:5575", footerUser: "6466:5299", avatar: "172:2124", progress: "177:7992", checkCard: "167:5545", checkbox: "167:5503", group: "390:12399", divider: "165:3111" }
const NO_ICONS = { "has Leading icon": false, "Has trailing icon": false }
const rev = (node) => { const kids = [...node.children]; kids.reverse().forEach((k, i) => node.insertChild(i, k)) }
const btn = (style, label, RTL, rtl, size = "sm (36)", state = "Default") => D.inst(S.button, { style, state, size, RTL }, { "Show leading icon": false, "Show trailing icon": false, [rtl ? "AR label" : "label"]: label })
const hideUp = (t, stop) => { let p = t.parent; while (p && p.parent && p.parent !== stop && !/Tab Item|Breadcrum|Link/i.test(p.name)) p = p.parent; (p || t).visible = false }
const label = async (parent, chars, align) => { const t = await D.text(chars, "Body/body-sm/medium", "content/default", { name: "Label", align }); parent.appendChild(t); D.stretch(t); return t }
const avatar = async (parent, initials, size = "md (32)") => { const a = await D.inst(S.avatar, { type: "Initials", form: "Circlular", size }, { "Bottom status": false, "Top status": false }); parent.appendChild(a); await D.setAll(a, () => true, initials); return a }
const topLine = (n) => { n.strokes = [D.paint("border/subtle")]; n.strokeWeight = 1; n.strokeLeftWeight = 0; n.strokeRightWeight = 0; n.strokeBottomWeight = 0; n.strokeTopWeight = 1; n.strokeAlign = "INSIDE" }
// A list row with a library Radio or Toogle (their selected state works at the top level only).
const controlRow = async (parent, kind, active, text, support, rtl, align) => {
  const row = D.hstack(parent, kind === "radio" ? "Radio option" : "Toggle option", { gap: "space/xl-12", main: "FIXED", align: "MIN" }); D.stretch(row)
  const ctl = kind === "radio" ? await D.inst("197:46439", { state: "Default", isActive: active ? "True" : "False" }) : await D.inst("175:23379", { Size: "md", State: "Default", Active: active ? "True" : "False", "Has icon": "False" })
  const col = D.vstack(row, "Text", { gap: "space/xxs-2", noFill: true }); col.layoutGrow = 1; col.layoutSizingHorizontal = "FILL"
  const a = await D.text(text, "Body/body-md (base)/medium", "content/default", { name: "Label", align }); col.appendChild(a); a.layoutSizingHorizontal = "FILL"
  if (support) { const b = await D.text(support, "Body/body-sm/regular", "content/subtle", { name: "Support", align }); col.appendChild(b); b.layoutSizingHorizontal = "FILL" }
  row.insertChild(rtl ? 1 : 0, ctl)
  return row
}

// ---- Account settings tabs -------------------------------------------------
const TABS = {
  ltr: { tabs: ["Profile", "Security", "Notifications"], nameLabel: "Full name", nameValue: "Sara Whitfield", emailLabel: "Email address", emailValue: "sara.whitfield@banhaten.com", bioLabel: "Bio", bioValue: "Product designer working on the Banhaten console and design system.", save: "Save changes" },
  rtl: { tabs: ["الإشعارات", "الأمان", "الملف الشخصي"], nameLabel: "الاسم الكامل", nameValue: "سارة الشمري", emailLabel: "البريد الإلكتروني", emailValue: "sara.whitfield@banhaten.com", bioLabel: "نبذة تعريفية", bioValue: "مصممة منتجات تعمل على لوحة بنهاتن ونظام التصميم.", save: "حفظ التغييرات" },
}
D.demos.tabs = () => D.sheet("Account settings tabs", TABS, async ({ frame, rtl, RTL, c }) => {
  const card = D.card(frame, 448)
  const tabs = await D.inst(S.tabs, { Style: "Underline", Size: "md", "Full Width": "True", RTL }); card.appendChild(tabs); D.stretch(tabs)
  const items = tabs.findAll((n) => n.type === "TEXT" && n.name === "Tab item")
  await D.setNth(items, c.tabs); items.slice(3).forEach((t) => hideUp(t, tabs)) // the Tabs RTL variant does not mirror item order, so RTL copy is listed reversed
  const field = async (l, v) => { const i = await D.inst(S.input, { Type: "Default", State: "Filled", Style: "Default", Size: "lg", RTL }, { ...NO_ICONS, "Has helper text": false }); card.appendChild(i); D.stretch(i); D.labelProps(i, { isRequired: false, isOptional: false, hasInformationIcon: false }); await D.setText(i, "Label", l); await D.setText(i, "Value", v) }
  await field(c.nameLabel, c.nameValue); await field(c.emailLabel, c.emailValue)
  const bio = await D.inst(S.textarea, { Type: "Default", State: "Filled", "Has error": "False", RTL }, { "Has helper text": false }); card.appendChild(bio); D.stretch(bio)
  D.labelProps(bio, { isRequired: false, isOptional: false, hasInformationIcon: false }); await D.setText(bio, "Label", c.bioLabel); await D.setText(bio, "Text", c.bioValue, "Textarea")
  const row = D.row(card, "Actions", { justify: rtl ? "MIN" : "MAX" }); row.appendChild(await btn("Primary", c.save, RTL, rtl))
}, { w: 600 })

// ---- Billing page header ---------------------------------------------------
const PH = {
  ltr: { crumbs: ["Settings", "Workspace", "Billing"], title: "Billing", desc: "Manage your plan, payment method and invoices.", tabs: ["Overview", "Invoices", "Payment methods", "Usage"], download: "Download invoices", upgrade: "Upgrade plan", rows: [["Current plan", "Business, $480.00 / month", "Active", "Green"], ["Next invoice", "Nov 15, 2026", "In 15 days", "Neutral"], ["Payment method", "Visa ending in 4242", "Default", "Neutral"], ["Seats used", "24 of 30", "6 left", "Neutral"]] },
  rtl: { crumbs: ["الفوترة", "مساحة العمل", "الإعدادات"], title: "الفوترة", desc: "أدر خطتك وطريقة الدفع والفواتير.", tabs: ["نظرة عامة", "الفواتير", "طرق الدفع", "الاستخدام"], download: "تنزيل الفواتير", upgrade: "ترقية الخطة", rows: [["الخطة الحالية", "الأعمال، 480.00 دولار شهرياً", "نشطة", "Green"], ["الفاتورة القادمة", "15 نوفمبر 2026", "بعد 15 يوماً", "Neutral"], ["طريقة الدفع", "فيزا تنتهي بـ 4242", "الافتراضية", "Neutral"], ["المقاعد المستخدمة", "24 من 30", "متبقي 6", "Neutral"]] },
}
D.demos.header = () => D.sheet("Billing page header", PH, async ({ frame, RTL, c, align }) => {
  const ph = await D.inst(S.header, {}, { showBreadcrumbs: true, hasTabs: true, showActions: true, showButton1: true, showButton02: true, showButton03: false, showButton04: false, hasDescription: true, hasIcon: false, showMetaInfo: false })
  frame.appendChild(ph); D.stretch(ph)
  await D.setText(ph, "Title", c.title); await D.setText(ph, "Description", c.desc)
  const crumbs = ph.findAll((n) => n.type === "TEXT" && n.name === "Text" && /Breadcrum/i.test(n.parent.name))
  await D.setNth(crumbs, c.crumbs); crumbs.slice(3).forEach((t) => hideUp(t, ph)) // RTL copy is listed reversed, as for the tabs demo
  const tabs = ph.findAll((n) => n.type === "TEXT" && n.name === "Tab item")
  await D.setNth(tabs, c.tabs); tabs.slice(4).forEach((t) => hideUp(t, ph))
  const btns = ph.findAll((n) => n.type === "TEXT" && n.name === "Label" && n.parent.name === "Text")
  const shown = btns.filter((t) => { let p = t; while (p && p !== ph) { if (p.visible === false) return false; p = p.parent } return true })
  await D.setNth(shown, [c.download, c.upgrade])
  const card = D.card(frame, null, { gap: "space/none", pad: "space/none" })
  let i = 0
  for (const [l, value, note, color] of c.rows) {
    const r = D.hstack(card, "Row", { gap: "space/3xl-16", pad: "space/3xl-16", main: "FIXED" }); D.stretch(r)
    if (i++) D.stroke(r, "border/subtle")
    const lab = await D.text(l, "Body/body-md (base)/regular", "content/subtle", { name: "Label", align }); r.appendChild(lab); lab.layoutGrow = 1; lab.layoutSizingHorizontal = "FILL"
    r.appendChild(await D.text(value, "Body/body-md (base)/semibold", "content/default", { name: "Value" }))
    await D.badge(r, note, color, RTL)
  }
}, { w: 960 })

// ---- App shell with sidebar ------------------------------------------------
const SB = {
  ltr: { ws: "Banhaten", plan: "Workspace", user: "Sara Whitfield", email: "sara.whitfield@banhaten.com", groups: ["Workspace", "Account"], items: [["Overview", "dashboard-line"], ["Projects", "folder-line"], ["Inbox", "inbox-line", "12"], ["Team", "team-line"], ["Settings", "settings-3-line"]], title: "Projects", body: "Eleven projects, three updated this week." },
  rtl: { ws: "بنهاتن", plan: "مساحة العمل", user: "سارة الشمري", email: "sara.whitfield@banhaten.com", groups: ["مساحة العمل", "الحساب"], items: [["نظرة عامة", "dashboard-line"], ["المشاريع", "folder-line"], ["البريد الوارد", "inbox-line", "12"], ["الفريق", "team-line"], ["الإعدادات", "settings-3-line"]], title: "المشاريع", body: "أحد عشر مشروعاً، ثلاثة منها تحدثت هذا الأسبوع." },
}
D.demos.sidebar = () => D.sheet("App shell with sidebar", SB, async ({ frame, rtl, c, align }) => {
  const shell = D.frame("App shell", { dir: "HORIZONTAL", main: "FIXED", cross: "FIXED", align: "MIN" }); frame.appendChild(shell); shell.resize(640, 380)
  D.fill(shell, "bg/default"); D.stroke(shell, "border/default"); D.radius(shell, "radius/2xl-12"); shell.clipsContent = true
  const side = D.frame("Sidebar", { gap: "space/xs-4", pad: "space/md-8" }); const content = D.frame("Content", { gap: "space/md-8", pad: "space/5xl-24" })
  for (const part of rtl ? [content, side] : [side, content]) shell.appendChild(part)
  side.resize(260, 380); side.layoutSizingHorizontal = "FIXED"; side.layoutSizingVertical = "FILL"; D.fill(side, "bg/subtle")
  content.layoutGrow = 1; content.layoutSizingHorizontal = "FILL"; content.layoutSizingVertical = "FILL"
  const hdr = await D.inst(S.wsHeader, { variant: "Card", collapsed: "false", state: "Default" }); side.appendChild(hdr); D.stretch(hdr)
  await D.setText(hdr, "Acme Inc", c.ws); await D.setText(hdr, "Pro plan", c.plan)
  const gl = async (chars) => { const t = await D.text(chars, "Body/body-xs/medium", "content/muted", { name: "Group", align }); side.appendChild(t); D.stretch(t) }
  await gl(c.groups[0])
  for (let i = 0; i < c.items.length; i++) {
    if (i === 3) await gl(c.groups[1])
    const [l, icon, badge] = c.items[i]
    const m = await D.inst(S.menuItem, { variant: "Default", state: i === 1 ? "active" : "Default", collapsed: "false" }, { leadingIcon: D.iid(icon, "dashboard-line"), showLeadingIcon: true, showSupportText: false, showTrailingIcon: false, hasBadge: !!badge })
    side.appendChild(m); D.stretch(m); await D.setText(m, "Menu item", l)
    if (badge) { const bt = m.findAll((n) => n.type === "TEXT" && n.name !== "Menu item" && n.name !== "Support"); if (bt[0]) await D.put(bt[0], badge) }
  }
  const spacer = D.frame("Spacer", { main: "FIXED" }); side.appendChild(spacer); spacer.layoutGrow = 1; spacer.layoutSizingVertical = "FILL"; spacer.resize(1, 1)
  const foot = await D.inst(S.footerUser, { collapsed: "false", state: "Default", type: "supporting text" }); side.appendChild(foot); D.stretch(foot)
  await D.setText(foot, "Label", c.user); await D.setText(foot, "Suport", c.email)
  const t1 = await D.text(c.title, "Heading/heading-xs/semibold", "content/default", { name: "Title", align }); content.appendChild(t1); D.stretch(t1)
  const t2 = await D.text(c.body, "Body/body-md (base)/regular", "content/subtle", { name: "Body", align }); content.appendChild(t2); D.stretch(t2)
}, { w: 760 })

// ---- Billing alerts --------------------------------------------------------
const AL = {
  ltr: { heading: "Billing", alerts: [["Info", "Plan changes on November 1", "Your Team plan moves to the new pricing. The monthly total goes from $48.00 to $54.00.", ["See what changes", "Keep current plan"]], ["Successs", "Payment received", "We charged $48.00 to the Visa ending in 4242 on October 12. A receipt was emailed to billing@banhaten.com.", ["Download receipt"]], ["Warning", "Your card expires next month", "The Visa ending in 4242 expires on 11/26. Update it to avoid a failed renewal on November 12.", ["Update card", "Remind me later"]], ["Danger", "Invoice INV-2048 failed", "The payment of $48.00 was declined by your bank. Retry now or switch to another payment method.", ["Retry payment", "Change method"]]] },
  rtl: { heading: "الفوترة", alerts: [["Info", "تتغير خطتك في 1 نوفمبر", "تنتقل خطة الفريق إلى الأسعار الجديدة. يرتفع الإجمالي الشهري من 48.00 إلى 54.00 دولاراً.", ["اعرف ما سيتغير", "الإبقاء على الخطة الحالية"]], ["Successs", "تم استلام الدفعة", "تم خصم 48.00 دولاراً من بطاقة فيزا المنتهية بـ 4242 في 12 أكتوبر. أُرسل الإيصال إلى بريدك الإلكتروني.", ["تنزيل الإيصال"]], ["Warning", "تنتهي صلاحية بطاقتك الشهر القادم", "تنتهي صلاحية بطاقة فيزا المنتهية بـ 4242 في 11/26. حدّثها لتجنب فشل التجديد في 12 نوفمبر.", ["تحديث البطاقة", "ذكّرني لاحقاً"]], ["Danger", "فشلت الفاتورة INV-2048", "رفض البنك دفعة بقيمة 48.00 دولاراً. أعد المحاولة الآن أو اختر وسيلة دفع أخرى.", ["إعادة المحاولة", "تغيير وسيلة الدفع"]]] },
}
D.demos.alerts = () => D.sheet("Billing alerts", AL, async ({ frame, RTL, c, align }) => {
  D.bind(frame, "itemSpacing", "space/xl-12"); frame.counterAxisAlignItems = "MIN"
  const h = await D.text(c.heading, "Body/body-lg/semibold", "content/default", { name: "Heading", align }); frame.appendChild(h); D.stretch(h)
  for (const [status, title, desc, actions] of c.alerts) {
    const a = await D.inst(S.alert, { status, isExpandable: "True", RTL }, { "Actions Links": true, "Close Button": true }); frame.appendChild(a); D.stretch(a)
    await D.setText(a, "Alert Title", title); await D.setText(a, "Description", desc)
    // The RTL variant names its link layers differently, so find them through their parent.
    const links = a.findAll((n) => n.type === "TEXT" && n.parent.name === "Link Button")
    await D.setNth(links, actions)
    links.slice(actions.length).forEach((t) => { let p = t.parent; while (p && p.type !== "INSTANCE") p = p.parent; (p && p !== a ? p : t.parent).visible = false })
  }
}, { w: 600 })

// ---- Team members table ----------------------------------------------------
const MEMBERS = [["SW", "Sara Whitfield", "sara.whitfield@banhaten.com", 0, 0], ["OH", "Omar Haddad", "omar.haddad@banhaten.com", 1, 0], ["LP", "Lina Petrov", "lina.petrov@banhaten.com", 2, 0], ["DO", "Daniel Okafor", "daniel.okafor@banhaten.com", 2, 1], ["MT", "Mei Tanaka", "mei.tanaka@banhaten.com", 3, 0], ["RM", "Ravi Menon", "ravi.menon@banhaten.com", 3, 2]]
const ROLE_COLOR = ["Fuchsia", "Blue", "Neutral", "Neutral"], STATUS_COLOR = ["Green", "Neutral", "Danger"]
const TBL = {
  ltr: { cols: ["Member", "Role", "Status", "Actions"], names: MEMBERS.map((m) => m[1]), initials: MEMBERS.map((m) => m[0]), roles: ["Owner", "Admin", "Editor", "Viewer"], statuses: ["Active", "Invited", "Suspended"], range: "Showing 1 to 6 of 24 members" },
  rtl: { cols: ["العضو", "الدور", "الحالة", "الإجراءات"], names: ["سارة الشمري", "عمر حداد", "لينا الخطيب", "داود العلي", "مي الحربي", "رامي منصور"], initials: ["سش", "عح", "لخ", "دع", "مح", "رم"], roles: ["مالك", "مشرف", "محرر", "مشاهد"], statuses: ["نشط", "مدعو", "معلق"], range: "عرض 1 إلى 6 من 24 عضواً" },
}
D.demos.table = () => D.sheet("Team members table", TBL, async ({ frame, rtl, RTL, c }) => {
  const card = D.card(frame, null, { gap: "space/none", pad: "space/none" }); card.clipsContent = true
  const widths = [null, 140, 150, 90]
  const cell = (row, i) => { const f = D.frame("Cell", { dir: "HORIZONTAL", main: "FIXED", align: "CENTER", gap: "space/xl-12", justify: i === 3 ? (rtl ? "MIN" : "MAX") : "MIN" }); row.appendChild(f); if (widths[i]) { f.resize(widths[i], f.height); f.layoutSizingHorizontal = "FIXED" } else { f.layoutGrow = 1; f.layoutSizingHorizontal = "FILL" } return f }
  const head = D.hstack(card, "Header", { pad: ["space/xl-12", "space/3xl-16", "space/xl-12", "space/3xl-16"], main: "FIXED", gap: "space/xl-12" }); D.stretch(head); D.fill(head, "bg/subtle")
  for (let i = 0; i < 4; i++) { const f = cell(head, i); f.appendChild(await D.text(c.cols[i], "Body/body-sm/semibold", "content/subtle", { name: "Column" })) }
  for (let r = 0; r < MEMBERS.length; r++) {
    const [, , email, role, status] = MEMBERS[r]
    const row = D.hstack(card, "Row", { pad: ["space/xl-12", "space/3xl-16", "space/xl-12", "space/3xl-16"], main: "FIXED", gap: "space/xl-12" }); D.stretch(row); topLine(row)
    const m = cell(row, 0); await avatar(m, c.initials[r])
    const who = D.vstack(m, "Member", { gap: "space/none", noFill: true })
    who.appendChild(await D.text(c.names[r], "Body/body-md (base)/semibold", "content/default", { name: "Name" })); who.appendChild(await D.text(email, "Body/body-xs/regular", "content/muted", { name: "Email" }))
    await D.badge(cell(row, 1), c.roles[role], ROLE_COLOR[role], RTL)
    const st = await D.inst("165:5043", { type: "Dot", style: "Light", size: "sm", color: STATUS_COLOR[status], RTL }, {}); cell(row, 2).appendChild(st); await D.setAll(st, () => true, c.statuses[status])
    cell(row, 3).appendChild(await D.inst(S.iconButton, { style: "Ghost", state: "Default", size: "sm (36)", form: "Default" }, { Icon: D.iid("more-2-fill", "more-fill", "more-line") }))
  }
  const foot = D.hstack(card, "Footer", { pad: "space/3xl-16", main: "FIXED", justify: "SPACE_BETWEEN" }); D.stretch(foot); topLine(foot)
  foot.appendChild(await D.text(c.range, "Body/body-sm/regular", "content/subtle", { name: "Range" }))
  const pag = D.hstack(foot, "Pagination", { gap: "space/xs-4" })
  pag.appendChild(await D.inst(S.iconButton, { style: "Ghost", state: "Disabled", size: "sm (36)", form: "Default" }, { Icon: D.iid("arrow-left-s-line") }))
  for (const p of ["1", "2", "3", "4"]) pag.appendChild(await D.inst(S.button, { style: p === "1" ? "Primary" : "Ghost", state: "Default", size: "sm (36)", RTL }, { "Show leading icon": false, "Show trailing icon": false, label: p, "AR label": p }))
  pag.appendChild(await D.inst(S.iconButton, { style: "Ghost", state: "Default", size: "sm (36)", form: "Default" }, { Icon: D.iid("arrow-right-s-line") }))
  if (rtl) { // the library layouts do not mirror: reverse columns, member cell and footer
    for (const row of card.children) {
      if (row.name === "Header" || row.name === "Row") { rev(row); const member = row.children[row.children.length - 1]; member.primaryAxisAlignItems = "MAX"; if (row.name === "Row") rev(member); member.findAll((n) => n.type === "TEXT").forEach((t) => { t.textAlignHorizontal = "RIGHT" }) }
      else if (row.name === "Footer") { rev(row); rev(row.findOne((n) => n.name === "Pagination")) }
    }
  }
}, { w: 960 })

// ---- Delete project confirmation -------------------------------------------
const MODAL = {
  ltr: { note: "Banhaten Console · Last deployed on October 24, 2026", title: "Delete Banhaten Console?", body: "This permanently deletes 14 environments, 3 API keys and 2,380 stored files. Your team will lose access immediately, and this cannot be undone.", label: "Project name", help: "Type the project name exactly as shown to continue.", cancel: "Cancel", confirm: "Delete project", name: "Banhaten Console" },
  rtl: { note: "لوحة بنهاتن · آخر نشر في 24 أكتوبر 2026", title: "هل تريد حذف لوحة بنهاتن؟", body: "سيؤدي هذا إلى حذف 14 بيئة و3 مفاتيح واجهة برمجية و2,380 ملفاً نهائياً. سيفقد فريقك الوصول فوراً ولا يمكن التراجع عن ذلك.", label: "اسم المشروع", help: "اكتب اسم المشروع كما هو موضح للمتابعة.", cancel: "إلغاء", confirm: "حذف المشروع", name: "لوحة بنهاتن" },
}
D.demos.modal = () => D.sheet("Delete project confirmation", MODAL, async ({ frame, rtl, RTL, align, c }) => {
  D.bind(frame, "itemSpacing", "space/3xl-16")
  frame.appendChild(await D.text(c.note, "Body/body-sm/regular", "content/subtle", { name: "Context", align: "CENTER" }))
  const dlg = D.card(frame, 440, { gap: "space/3xl-16", pad: "space/5xl-24", name: "Modal" })
  const head = D.hstack(dlg, "Header", { gap: "space/xl-12", main: "FIXED", align: "MIN" }); D.stretch(head)
  head.appendChild(D.icon("error-warning-fill", { size: 20, color: "content/danger/strong" }))
  const tt = await D.text(c.title, "Body/body-lg/semibold", "content/default", { name: "Title", align }); head.appendChild(tt); tt.layoutGrow = 1; tt.layoutSizingHorizontal = "FILL"
  head.appendChild(await D.inst(S.iconButton, { style: "Ghost", state: "Default", size: "xs (32)", form: "Default" }, { Icon: D.iid("close-line") }))
  if (rtl) rev(head)
  const body = await D.text(c.body, "Body/body-md (base)/regular", "content/subtle", { name: "Description", align }); dlg.appendChild(body); D.stretch(body)
  const inp = await D.inst(S.input, { Type: "Default", State: "Default", Style: "Default", Size: "lg", RTL }, NO_ICONS); dlg.appendChild(inp); D.stretch(inp)
  D.labelProps(inp, { isRequired: true, isOptional: false, hasInformationIcon: false }); await D.setText(inp, "Label", c.label); await D.setText(inp, "Value", c.name); await D.setText(inp, "Text", c.help, "Helper Text")
  const foot = D.row(dlg, "Footer", { gap: "space/md-8", justify: rtl ? "MIN" : "MAX" })
  const cancel = await btn("Outline", c.cancel, RTL, rtl), del = await btn("Danger", c.confirm, RTL, rtl)
  for (const b of rtl ? [del, cancel] : [cancel, del]) foot.appendChild(b)
}, { w: 600 })

// ---- Save and undo notifications -------------------------------------------
const TOAST = {
  ltr: { triggers: ["Save changes", "Simulate a failed save", "Autosave"], toasts: [["checkbox-circle-fill", "content/success/strong", "Changes saved", "Q4 roadmap was updated.", "Undo"], ["error-warning-fill", "content/danger/strong", "Couldn't save changes", "The connection dropped while saving Q4 roadmap.", "Retry"], ["information-fill", "content/brand/default", "Draft saved automatically", "Last edit at 9:42 AM", null]] },
  rtl: { triggers: ["حفظ التغييرات", "محاكاة فشل الحفظ", "الحفظ التلقائي"], toasts: [["checkbox-circle-fill", "content/success/strong", "تم حفظ التغييرات", "تم تحديث خطة الربع الرابع.", "تراجع"], ["error-warning-fill", "content/danger/strong", "تعذر حفظ التغييرات", "انقطع الاتصال أثناء حفظ خطة الربع الرابع.", "إعادة المحاولة"], ["information-fill", "content/brand/default", "تم حفظ المسودة تلقائياً", "آخر تعديل الساعة 9:42 صباحاً", null]] },
}
D.demos.toast = () => D.sheet("Save and undo notifications", TOAST, async ({ frame, rtl, RTL, align, c }) => {
  D.bind(frame, "itemSpacing", "space/5xl-24")
  const trig = D.hstack(frame, "Triggers", { gap: "space/md-8" })
  const styles = ["Primary", "Danger", "Outline"]
  for (let i = 0; i < 3; i++) trig.appendChild(await btn(styles[i], c.triggers[i], RTL, rtl))
  if (rtl) rev(trig)
  const stack = D.vstack(frame, "Toasts", { gap: "space/xl-12" })
  for (const [icon, color, title, desc, action] of c.toasts) {
    const t = D.frame("Toast", { dir: "HORIZONTAL", main: "FIXED", align: "CENTER", gap: "space/xl-12", pad: "space/3xl-16" }); stack.appendChild(t); D.stretch(t)
    D.fill(t, "bg/default"); D.stroke(t, "border/default"); D.radius(t, "radius/xl-10")
    t.effects = [{ type: "DROP_SHADOW", color: { r: 0, g: 0, b: 0, a: 0.12 }, offset: { x: 0, y: 4 }, radius: 12, spread: 0, visible: true, blendMode: "NORMAL" }]
    t.appendChild(D.icon(icon, { size: 20, color }))
    const tx = D.vstack(t, "Text", { gap: "space/xxs-2", noFill: true }); tx.layoutGrow = 1; tx.layoutSizingHorizontal = "FILL"
    const a = await D.text(title, "Body/body-md (base)/semibold", "content/default", { name: "Title", align }); tx.appendChild(a); a.layoutSizingHorizontal = "FILL"
    const b = await D.text(desc, "Body/body-sm/regular", "content/subtle", { name: "Description", align }); tx.appendChild(b); b.layoutSizingHorizontal = "FILL"
    if (action) t.appendChild(await btn("Ghost", action, RTL, rtl))
    if (rtl) rev(t)
  }
}, { w: 600 })

// ---- Upload queue ----------------------------------------------------------
const UP = {
  ltr: { title: "Upload queue", overall: "Overall progress", pct: "41%", summary: "1 of 4 files uploaded · 1 failed", hint: "Network error. Check your connection and try again.", retry: "Retry", states: ["Uploaded", "Uploading", "Queued", "Failed"], files: [["design-spec-v3.pdf", "4.2 MB"], ["product-tour.mp4", "48.6 MB"], ["brand-assets.zip", "12.1 MB"], ["invoice-export.csv", "860 KB"]] },
  rtl: { title: "قائمة الرفع", overall: "التقدم الإجمالي", pct: "41%", summary: "تم رفع 1 من 4 ملفات · فشل 1", hint: "خطأ في الشبكة. تحقق من اتصالك وحاول مرة أخرى.", retry: "إعادة المحاولة", states: ["تم الرفع", "جارٍ الرفع", "في الانتظار", "فشل"], files: [["design-spec-v3.pdf", "4.2 MB"], ["product-tour.mp4", "48.6 MB"], ["brand-assets.zip", "12.1 MB"], ["invoice-export.csv", "860 KB"]] },
}
D.demos.progress = () => D.sheet("Upload queue", UP, async ({ frame, rtl, RTL, align, c }) => {
  const card = D.card(frame, 384)
  const title = await D.text(c.title, "Heading/heading-xs/semibold", "content/default", { align, name: "Title" }); card.appendChild(title); D.stretch(title)
  const sum = D.vstack(card, "Overall", { gap: "space/md-8" })
  const top = D.row(sum, "Label", { justify: "SPACE_BETWEEN" })
  top.appendChild(await D.text(c.overall, "Body/body-sm/medium", "content/default", { name: "Overall" })); top.appendChild(await D.text(c.pct, "Body/body-sm/regular", "content/subtle", { name: "Percent" }))
  if (rtl) rev(top)
  const bar = await D.inst(S.progress, { Progress: "40%", RTL, Size: "sm" }); sum.appendChild(bar); D.stretch(bar)
  const sm = await D.text(c.summary, "Body/body-xs/regular", "content/muted", { align, name: "Summary" }); sum.appendChild(sm); D.stretch(sm)
  const colors = ["Green", "Blue", "Neutral", "Danger"]
  for (let i = 0; i < 4; i++) {
    const [name, size] = c.files[i]
    const item = D.vstack(card, "File", { gap: "space/md-8", pad: "space/xl-12" }); D.stroke(item, "border/subtle"); D.radius(item, "radius/xl-10")
    const row = D.row(item, "File row", { gap: "space/xl-12" })
    row.appendChild(D.icon("file-line", { size: 20, color: "content/subtle" }))
    const nm = D.vstack(row, "Name", { gap: "space/none", noFill: true }); nm.layoutGrow = 1; nm.layoutSizingHorizontal = "FILL"
    const n1 = await D.text(name, "Body/body-sm/semibold", "content/default", { name: "File name", align }); nm.appendChild(n1); n1.layoutSizingHorizontal = "FILL"
    const n2 = await D.text(size, "Body/body-xs/regular", "content/muted", { name: "Size", align }); nm.appendChild(n2); n2.layoutSizingHorizontal = "FILL"
    await D.badge(row, c.states[i], colors[i], RTL)
    if (rtl) rev(row)
    if (i === 1) { const b = await D.inst(S.progress, { Progress: "60%", RTL, Size: "sm" }); item.appendChild(b); D.stretch(b) }
    if (i === 3) { const h = D.row(item, "Failed", { justify: "SPACE_BETWEEN" }); const ht = await D.text(c.hint, "Body/body-xs/regular", "content/danger/strong", { name: "Error", align }); h.appendChild(ht); ht.layoutGrow = 1; ht.layoutSizingHorizontal = "FILL"; h.appendChild(await btn("Outline", c.retry, RTL, rtl, "xs (32)")); if (rtl) rev(h) }
  }
}, { w: 600 })

// ---- Booking form ----------------------------------------------------------
const BK = {
  ltr: { legend: "Plan your stay", dest: "Destination", city: "Cairo", arr: "Arrival", dep: "Departure", d1: "December 12", d2: "December 15", room: "Room type", rooms: [["Deluxe room", "Nile view, king bed"], ["Standard room", "City view, queen bed"], ["Family suite", "Two bedrooms, living area"]], guests: "Guests", nights: "3 nights", total: "Total: 360 USD", book: "Reserve now" },
  rtl: { legend: "خطط لإقامتك", dest: "الوجهة", city: "القاهرة", arr: "تاريخ الوصول", dep: "تاريخ المغادرة", d1: "12 ديسمبر", d2: "15 ديسمبر", room: "نوع الغرفة", rooms: [["غرفة ديلوكس", "إطلالة على النيل، سرير كبير"], ["غرفة عادية", "إطلالة على المدينة، سرير مزدوج"], ["جناح عائلي", "غرفتان نوم وصالة معيشة"]], guests: "عدد الضيوف", nights: "3 ليالٍ", total: "الإجمالي: 360 دولار", book: "احجز الآن" },
}
D.demos.booking = () => D.sheet("Booking form", BK, async ({ frame, rtl, RTL, align, c }) => {
  const card = D.card(frame, 420)
  const lg = await D.text(c.legend, "Body/body-md (base)/semibold", "content/default", { name: "Legend", align }); card.appendChild(lg); D.stretch(lg)
  const sel = await D.inst(S.select, { Type: "Default", State: "Filled", Style: "Default", Size: "lg", RTL }, { "Has label": true, "Has helper text": false, "Has leading icon": false }); card.appendChild(sel); D.stretch(sel)
  D.labelProps(sel, { isRequired: false, isOptional: false, hasInformationIcon: false }); await D.setText(sel, "Label", c.dest); await D.setText(sel, "Value", c.city)
  const dates = D.row(card, "Dates", { gap: "space/xl-12", align: "MIN" })
  for (const [l, v] of rtl ? [[c.dep, c.d2], [c.arr, c.d1]] : [[c.arr, c.d1], [c.dep, c.d2]]) {
    const col = D.vstack(dates, "Date", { gap: "space/none", noFill: true }); col.layoutGrow = 1; col.layoutSizingHorizontal = "FILL"
    const i = await D.inst(S.input, { Type: "Default", State: "Filled", Style: "Default", Size: "lg", RTL }, { "Has helper text": false, "Has trailing icon": false, "has Leading icon": true, "Leading icon": D.iid("calendar-line") }); col.appendChild(i); D.stretch(i)
    D.labelProps(i, { isRequired: false, isOptional: false, hasInformationIcon: false }); await D.setText(i, "Label", l); await D.setText(i, "Value", v)
  }
  const rooms = D.vstack(card, "Room type", { gap: "space/xl-12" }); await label(rooms, c.room, align)
  for (let i = 0; i < 3; i++) await controlRow(rooms, "radio", i === 0, c.rooms[i][0], c.rooms[i][1], rtl, align)
  const g = D.row(card, "Guests", { justify: "SPACE_BETWEEN" }); g.appendChild(await D.text(c.guests, "Body/body-sm/medium", "content/default", { name: "Label" }))
  const st = D.hstack(g, "Stepper", { gap: "space/xl-12" })
  const minus = await D.inst(S.iconButton, { style: "Outline", state: "Default", size: "sm (36)", form: "Default" }, { Icon: D.iid("subtract-line") }), plus = await D.inst(S.iconButton, { style: "Outline", state: "Default", size: "sm (36)", form: "Default" }, { Icon: D.iid("add-line") }), cnt = await D.text("2", "Body/body-md (base)/semibold", "content/default", { name: "Count" })
  for (const x of rtl ? [plus, cnt, minus] : [minus, cnt, plus]) st.appendChild(x)
  if (rtl) g.insertChild(0, st)
  const sep = await D.inst(S.divider, { Direction: "Horizontal", Type: "Solid" }); card.appendChild(sep); D.stretch(sep)
  const sum = D.row(card, "Summary", { justify: "SPACE_BETWEEN" }); const n = await D.text(c.nights, "Body/body-sm/regular", "content/subtle", { name: "Nights" }), t = await D.text(c.total, "Body/body-md (base)/semibold", "content/default", { name: "Total" }); for (const x of rtl ? [t, n] : [n, t]) sum.appendChild(x)
  const book = await btn("Primary", c.book, RTL, rtl, "lg (48)"); card.appendChild(book); D.stretch(book)
}, { w: 600 })

// ---- Article cards (built from tokens plus library buttons) -----------------
const CARDS = {
  ltr: { read: "Read article", save: "Save", items: [["Tokens that scale with the team", "Design systems · 6 min read", "How a small team in Cairo rebuilt its design tokens and cut the time to ship a new screen by half."], ["Designing for both directions", "Localization · 8 min read", "Notes from a year of testing right-to-left layouts, from mirrored icons to number formatting."], ["Design reviews that people look forward to", "Process · 12 min read", "A walk through the studio's review process: how feedback is gathered, weighed and turned into the next iteration, with examples from three recent launches."]] },
  rtl: { read: "اقرأ المقال", save: "حفظ", items: [["رموز تنمو مع الفريق", "أنظمة التصميم · قراءة 6 دقائق", "كيف أعاد فريق صغير في القاهرة بناء رموز التصميم وقلّص وقت إطلاق الشاشة الجديدة إلى النصف."], ["التصميم للاتجاهين", "التوطين · قراءة 8 دقائق", "ملاحظات من عام كامل في اختبار التخطيطات من اليمين إلى اليسار، من انعكاس الأيقونات إلى تنسيق الأرقام."], ["مراجعات تصميم يتطلع إليها الجميع", "العملية · قراءة 12 دقيقة", "جولة في عملية المراجعة داخل الاستوديو: كيف تُجمع الملاحظات وتُوزن وتتحول إلى النسخة التالية، مع أمثلة من ثلاثة إطلاقات حديثة."]] },
}
const IMG = ["bg/accent/blue/subtle", "bg/accent/purple/subtle", "bg/accent/amber/subtle"]
D.demos.cards = () => D.sheet("Article cards", CARDS, async ({ frame, rtl, RTL, align, c }) => {
  D.bind(frame, "itemSpacing", "space/3xl-16"); frame.counterAxisAlignItems = "MIN"
  const media = (parent, i, w, h) => { const m = D.frame("Media", { dir: "VERTICAL", main: "FIXED", cross: "FIXED", align: "CENTER", justify: "CENTER" }); parent.appendChild(m); m.resize(w || 100, h); m.layoutSizingHorizontal = w ? "FIXED" : "FILL"; m.layoutSizingVertical = "FIXED"; D.fill(m, IMG[i]); m.appendChild(D.icon("image-line", { size: 32, color: "content/muted" })); return m }
  const body = async (parent, item) => {
    const b = D.frame("Content", { gap: "space/xl-12", pad: "space/3xl-16" }); parent.appendChild(b); b.layoutGrow = 1; b.layoutSizingHorizontal = "FILL"
    for (const [chars, style, color, name] of [[item[1], "Body/body-xs/medium", "content/muted", "Subtitle"], [item[0], "Heading/heading-xs/semibold", "content/default", "Title"], [item[2], "Body/body-sm/regular", "content/subtle", "Description"]]) { const t = await D.text(chars, style, color, { name, align }); b.appendChild(t); t.layoutSizingHorizontal = "FILL" }
    const row = D.hstack(b, "Actions", { gap: "space/md-8" }); const read = await btn("Primary", c.read, RTL, rtl), save = await btn("Secondary", c.save, RTL, rtl)
    for (const x of rtl ? [save, read] : [read, save]) row.appendChild(x)
    if (rtl) b.counterAxisAlignItems = "MAX"
    return b
  }
  const grid = D.hstack(frame, "Vertical cards", { gap: "space/3xl-16", align: "MIN", main: "FIXED" }); D.stretch(grid)
  for (const i of rtl ? [1, 0] : [0, 1]) {
    const card = D.frame("Article card", { gap: "space/none", pad: "space/none" }); grid.appendChild(card); card.layoutGrow = 1; card.layoutSizingHorizontal = "FILL"; card.layoutSizingVertical = "HUG"; card.clipsContent = true
    D.fill(card, "bg/default"); D.stroke(card, "border/default"); D.radius(card, "radius/2xl-12")
    media(card, i, null, 160); const ct = await body(card, c.items[i]); ct.layoutSizingVertical = "HUG"
  }
  const h = D.frame("Article card horizontal", { dir: "HORIZONTAL", main: "FIXED", cross: "AUTO", align: "MIN", gap: "space/none" }); frame.appendChild(h); D.stretch(h); h.clipsContent = true
  D.fill(h, "bg/default"); D.stroke(h, "border/default"); D.radius(h, "radius/2xl-12")
  const m = media(h, 2, 280, 200); m.layoutSizingVertical = "FILL"
  await body(h, c.items[2])
  if (rtl) h.insertChild(0, h.children[1])
}, { w: 960 })

// ---- Verify your phone -----------------------------------------------------
const VF = {
  ltr: { title: "Verify your phone", explain: "We sent a 6 digit code by SMS to", phone: "+20 100 555 0142", label: "Verification code", help: "The code expires in 10 minutes.", verify: "Verify", resendIn: "You can request a new code in 00:42", resend: "Resend code" },
  rtl: { title: "تحقق من هاتفك", explain: "أرسلنا رمزاً من 6 أرقام عبر رسالة نصية إلى", phone: "+20 100 555 0142", label: "رمز التحقق", help: "تنتهي صلاحية الرمز خلال 10 دقائق.", verify: "تحقق", resendIn: "يمكنك طلب رمز جديد خلال 00:42", resend: "إعادة إرسال الرمز" },
}
D.demos.verify = () => D.sheet("Verify your phone", VF, async ({ frame, rtl, RTL, align, c }) => {
  const card = D.card(frame, 384)
  const head = D.vstack(card, "Header", { gap: "space/md-8", align: rtl ? "MAX" : "MIN" })
  head.appendChild(D.icon("smartphone-line", { size: 24, color: "content/default" }))
  const t = await D.text(c.title, "Heading/heading-xs/semibold", "content/default", { name: "Title", align }); head.appendChild(t); D.stretch(t)
  const ex = await D.text(c.explain + " " + c.phone, "Body/body-md (base)/regular", "content/subtle", { name: "Explanation", align }); head.appendChild(ex); D.stretch(ex)
  const code = D.vstack(card, "Code", { gap: "space/md-8" })
  await label(code, c.label, align)
  const boxes = D.hstack(code, "OTP", { gap: "space/md-8", main: "FIXED", justify: rtl ? "MAX" : "MIN" }); D.stretch(boxes)
  for (let i = 0; i < 6; i++) {
    if (i === 3) boxes.appendChild(await D.text("-", "Body/body-md (base)/regular", "content/muted", { name: "Separator" }))
    const b = D.frame("Digit", { dir: "VERTICAL", main: "FIXED", cross: "FIXED", align: "CENTER", justify: "CENTER" }); boxes.appendChild(b); b.resize(44, 52); b.layoutSizingHorizontal = "FIXED"; b.layoutSizingVertical = "FIXED"
    D.fill(b, "bg/default"); D.stroke(b, "border/default"); D.radius(b, "radius/lg-8")
  }
  const hp = await D.text(c.help, "Body/body-xs/regular", "content/muted", { name: "Help", align }); code.appendChild(hp); D.stretch(hp)
  const v = await btn("Primary", c.verify, RTL, rtl, "lg (48)", "Disabled"); card.appendChild(v); D.stretch(v)
  const rs = D.vstack(card, "Resend", { gap: "space/xs-4", align: "CENTER" })
  rs.appendChild(await D.text(c.resendIn, "Body/body-sm/regular", "content/subtle", { name: "Countdown" }))
  rs.appendChild(await D.text(c.resend, "Body/body-sm/medium", "content/disabled", { name: "Resend" }))
}, { w: 600 })

// ---- Notification preferences ----------------------------------------------
const PF = {
  ltr: { legend: "Notification preferences", channels: "Channels", ch: [["Email", "ahmed@banhaten.com", "mail-line"], ["Push", "On this device", "notification-3-line"], ["SMS", "+20 100 555 0142", "chat-1-line"]], scope: "Notify me about", sc: [["Everything", "Comments, mentions and status changes"], ["Mentions only", "When someone tags you directly"], ["Nothing", "Mute all project activity"]], digest: "Digest frequency", dg: ["Daily", "Weekly", "Monthly"], extras: "Additional options", summary: ["Weekly summary report", "Every Sunday at 9 AM."], quiet: ["Quiet hours", "Pause push and SMS between 10 PM and 7 AM."], tips: "Send me product tips and release notes", save: "Save preferences" },
  rtl: { legend: "تفضيلات الإشعارات", channels: "القنوات", ch: [["البريد الإلكتروني", "ahmed@banhaten.com", "mail-line"], ["الإشعارات الفورية", "على هذا الجهاز", "notification-3-line"], ["الرسائل النصية", "+20 100 555 0142", "chat-1-line"]], scope: "أبلغني عن", sc: [["كل شيء", "التعليقات والإشارات وتغييرات الحالة"], ["الإشارات فقط", "عندما يذكرك أحد مباشرة"], ["لا شيء", "كتم كل نشاط المشروع"]], digest: "تكرار الملخص", dg: ["يومي", "أسبوعي", "شهري"], extras: "خيارات إضافية", summary: ["تقرير الملخص الأسبوعي", "كل يوم أحد الساعة 9 صباحاً."], quiet: ["ساعات الهدوء", "إيقاف الإشعارات الفورية والرسائل من 10 مساءً إلى 7 صباحاً."], tips: "أرسل لي نصائح المنتج وملاحظات الإصدار", save: "حفظ التفضيلات" },
}
D.demos.prefs = () => D.sheet("Notification preferences", PF, async ({ frame, rtl, RTL, align, c }) => {
  const card = D.card(frame, 420)
  const lg = await D.text(c.legend, "Body/body-md (base)/semibold", "content/default", { name: "Legend", align }); card.appendChild(lg); D.stretch(lg)
  const ch = D.vstack(card, "Channels", { gap: "space/md-8" }); await label(ch, c.channels, align)
  for (let i = 0; i < 3; i++) { const k = await D.inst(S.checkCard, { type: "With Icon", state: i < 2 ? "Selected" : "Default", RTL }, { iconName: D.iid(c.ch[i][2], "mail-line"), label: c.ch[i][0], supportText: c.ch[i][1], "RTL label": c.ch[i][0], "RTL supportText": c.ch[i][1] }); ch.appendChild(k); D.stretch(k) }
  const sc = D.vstack(card, "Scope", { gap: "space/xl-12" }); await label(sc, c.scope, align)
  for (let i = 0; i < 3; i++) await controlRow(sc, "radio", i === 1, c.sc[i][0], c.sc[i][1], rtl, align)
  const dg = D.vstack(card, "Digest", { gap: "space/md-8" }); await label(dg, c.digest, align)
  const seg = D.hstack(dg, "Segmented control", { gap: "space/none" })
  for (let i = 0; i < 3; i++) { const b = await D.inst(S.group, { type: "Default", state: i === 1 ? "Active" : "Default", size: "sm", RTL }, { showDivider: false, hasLeadingIcon: false, hasTrailingIcon: false }); seg.appendChild(b); await D.setText(b, "Label", c.dg[i]) }
  if (rtl) rev(seg)
  const ex = D.vstack(card, "Extras", { gap: "space/xl-12" }); await label(ex, c.extras, align)
  await controlRow(ex, "toggle", true, c.summary[0], c.summary[1], rtl, align); await controlRow(ex, "toggle", false, c.quiet[0], c.quiet[1], rtl, align)
  const cb = await D.inst(S.checkbox, { checkLocation: "Leading", hasSupportText: "False", RTL }); ex.appendChild(cb); cb.layoutSizingHorizontal = "FILL"; await D.setText(cb, "Label", c.tips)
  const row = D.row(card, "Actions", { justify: rtl ? "MIN" : "MAX" }); row.appendChild(await btn("Primary", c.save, RTL, rtl))
}, { w: 600 })
})()
