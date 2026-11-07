// Figma plugin-API helpers for building component demos from library instances.
// Paste into the javascript_tool of a signed-in Figma tab open on the Banhaten
// Design system 3.0 file (LVAWtr5A5oEcAvsBmk6vdt). Defines window.__D.
// Helpers live only in the tab's window and vanish on reload.
const D = (window.__D = {})

D.clean = (s) => String(s).replace(/[^A-Za-z0-9 :|,"\-\/().=#@]/g, "_")

D.init = async () => {
  D.vars = {}
  for (const v of await figma.variables.getLocalVariablesAsync()) D.vars[v.name] = v
  const cols = await figma.variables.getLocalVariableCollectionsAsync()
  D.colorMode = cols.find((c) => c.name === "Color mode")
  D.modeId = Object.fromEntries(D.colorMode.modes.map((m) => [m.name, m.modeId]))
  D.styles = {}
  for (const s of await figma.getLocalTextStylesAsync()) D.styles[s.name] = s
}

D.v = (name) => {
  const v = D.vars[name]
  if (!v) throw new Error("Missing variable " + name)
  return v
}

D.paint = (name) =>
  figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", D.v(name))

D.fill = (node, name) => {
  node.fills = name ? [D.paint(name)] : []
}

D.stroke = (node, name, weight = 1) => {
  node.strokes = [D.paint(name)]
  node.strokeWeight = weight
  node.strokeAlign = "INSIDE"
}

D.bind = (node, field, name) => node.setBoundVariable(field, D.v(name))

D.radius = (node, name) => {
  for (const f of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"]) D.bind(node, f, name)
}

D.frame = (name, o = {}) => {
  const f = figma.createFrame()
  f.name = name
  f.layoutMode = o.dir || "VERTICAL"
  f.primaryAxisSizingMode = o.main || "AUTO"
  f.counterAxisSizingMode = o.cross || "AUTO"
  f.fills = []
  f.clipsContent = false
  if (o.align) f.counterAxisAlignItems = o.align
  if (o.justify) f.primaryAxisAlignItems = o.justify
  if (o.gap) D.bind(f, "itemSpacing", o.gap)
  const pad = o.pad
  if (pad) {
    const [t, r, b, l] = Array.isArray(pad) ? pad : [pad, pad, pad, pad]
    D.bind(f, "paddingTop", t)
    D.bind(f, "paddingRight", r)
    D.bind(f, "paddingBottom", b)
    D.bind(f, "paddingLeft", l)
  }
  if (o.w) f.resize(o.w, f.height)
  return f
}

D.text = async (chars, style, colorVar, o = {}) => {
  const s = D.styles[style]
  if (!s) throw new Error("Missing text style " + style)
  await figma.loadFontAsync(s.fontName)
  const t = figma.createText()
  await t.setTextStyleIdAsync(s.id)
  t.characters = chars
  if (colorVar) D.fill(t, colorVar)
  if (o.align) t.textAlignHorizontal = o.align
  if (o.fill) t.layoutAlign = "STRETCH"
  if (o.name) t.name = o.name
  return t
}

// Instance of the variant of component set `setId` whose variant properties match `variant`.
D.inst = async (setId, variant = {}, props = {}) => {
  const set = await figma.getNodeByIdAsync(setId)
  const comp = set.type === "COMPONENT_SET"
    ? set.children.find((c) => Object.entries(variant).every(([k, v]) => c.variantProperties && c.variantProperties[k] === v))
    : set
  if (!comp) throw new Error("No variant " + JSON.stringify(variant) + " in " + setId)
  const inst = comp.createInstance()
  D.setProps(inst, props)
  return inst
}

// Set component props by key prefix (the keys carry a #id suffix).
D.setProps = (inst, props) => {
  const keys = Object.keys(inst.componentProperties)
  const out = {}
  for (const [name, value] of Object.entries(props)) {
    const key = keys.find((k) => k === name || k.replace(/#\d+:\d+$/, "") === name)
    if (!key) throw new Error("No prop " + name + " on " + inst.name + ": " + keys.join(", "))
    out[key] = value
  }
  inst.setProperties(out)
}

// Overwrite the characters of every text layer named `layer` inside `inst`.
// Overwrite the characters of text layers inside `inst`. `layer` is the layer
// name; `parent` (optional) restricts to layers whose parent has that name. The
// required-marker "*" text is never touched.
D.setText = async (inst, layer, chars, parent) => {
  const hits = inst.findAll(
    (n) => n.type === "TEXT" && n.name === layer && n.characters !== "*" && (!parent || n.parent.name === parent)
  )
  if (!hits.length) throw new Error("No text layer " + layer + " in " + inst.name)
  for (const t of hits) {
    for (const f of t.getRangeAllFontNames(0, Math.max(1, t.characters.length))) await figma.loadFontAsync(f)
    t.characters = chars
  }
}

// Props of the nested "_Input Label" instance inside an Input or Textarea.
D.labelProps = (inst, props) => {
  const label = inst.findOne((n) => {
    if (n.type !== "INSTANCE" || !n.mainComponent) return false
    const main = n.mainComponent
    return /Input Label/.test(main.parent && main.parent.type === "COMPONENT_SET" ? main.parent.name : main.name)
  })
  if (!label) throw new Error("No nested label in " + inst.name)
  D.setProps(label, props)
}

D.mode = (frame, name) => frame.setExplicitVariableModeForCollection(D.colorMode, D.modeId[name])

D.hide = (inst, layer) => {
  for (const n of inst.findAll((x) => x.name === layer)) n.visible = false
}

"helpers ready"
