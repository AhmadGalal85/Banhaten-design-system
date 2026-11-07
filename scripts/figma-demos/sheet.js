// Shared layout helpers for demo builders. Run after helpers.js.
// D.sheet(title, copy, build, opts) builds the four frames (LTR/RTL x Light/Dark)
// of one demo inside a Section placed below everything already on the page.
;(() => {
const D = window.__D

D.stretch = (n) => {
  n.layoutSizingHorizontal = "FILL"
}

// Compact property list of a component set, for finding variant names.
D.defs = async (id) => {
  let n = await figma.getNodeByIdAsync(id)
  if (n.parent && n.parent.type === "COMPONENT_SET") n = n.parent
  return D.clean(
    n.name.trim() + " #" + n.id + " :: " +
      Object.entries(n.componentPropertyDefinitions)
        .map(([k, v]) => k.replace(/#\d+:\d+/, "") + ":" + v.type[0] + (v.variantOptions ? "(" + v.variantOptions.join("/") + ")" : "(" + String(v.defaultValue).slice(0, 12) + ")"))
        .join(", ")
  )
}

// Card surface: bordered, rounded container with bound fill, padding and gap.
D.card = (parent, w, o = {}) => {
  const card = D.frame(o.name || "Card surface", { gap: o.gap || "space/3xl-16", pad: o.pad || "space/5xl-24", align: o.align })
  parent.appendChild(card)
  if (w) {
    card.resize(w, card.height)
    card.layoutSizingHorizontal = "FIXED"
  } else {
    D.stretch(card)
  }
  D.fill(card, "bg/default")
  D.stroke(card, "border/default")
  D.radius(card, "radius/2xl-12")
  return card
}

D.row = (parent, name, o = {}) => {
  const row = D.frame(name, { dir: "HORIZONTAL", main: "FIXED", cross: "AUTO", align: o.align || "CENTER", gap: o.gap, justify: o.justify })
  parent.appendChild(row)
  D.stretch(row)
  return row
}

D.sheet = async (title, copy, build, opts = {}) => {
  const page = figma.currentPage
  const W = opts.w || 600
  const top = page.children.reduce((m, n) => Math.max(m, n.y + n.height), -200) + 200
  const frames = []
  let y = top
  for (const dir of ["ltr", "rtl"]) {
    let x = 0
    let h = 0
    for (const mode of ["Light", "Dark"]) {
      const rtl = dir === "rtl"
      const frame = D.frame(`${title} / ${dir.toUpperCase()} / ${mode}`, { align: "CENTER", pad: opts.pad || "space/7xl-40" })
      page.appendChild(frame)
      frame.resize(W, frame.height)
      D.fill(frame, "bg/default")
      D.mode(frame, mode)
      await build({ frame, dir, mode, rtl, RTL: rtl ? "True" : "False", align: rtl ? "RIGHT" : "LEFT", c: copy[dir] })
      frame.x = x
      frame.y = y
      x += W + 60
      h = Math.max(h, frame.height)
      frames.push(frame)
    }
    y += h + 60
  }
  const sec = figma.createSection()
  sec.name = opts.section || title
  sec.x = -60
  sec.y = top - 60
  sec.resizeWithoutConstraints(W * 2 + 60 + 120, y - top + 60)
  for (const f of frames) {
    const ax = f.x, ay = f.y
    sec.appendChild(f)
    f.x = ax + 60
    f.y = ay - top + 60
  }
  return D.clean(`${sec.id} ${frames.map((f) => Math.round(f.height)).join(",")}`)
}
})()
