/**
 * The two liquid-crisp surfaces that need a GPU: poured honey and the field of dots and pixels.
 * One hidden WebGL canvas draws every frame on the page; each surface copies its own picture out,
 * so a page full of posters still uses a single context.
 */
export type ShaderName = "honey" | "dot"

/** Where the pointer has been, newest first: x, y in surface units, strength 0 to 1. */
export type Trail = readonly (readonly [x: number, y: number, strength: number])[]

export type ShaderFrame = {
  width: number
  height: number
  time: number
  /** How many units fit in the height. Bigger shows more of the surface. */
  span?: number
  trail?: Trail
  /** 0 is only the mark, 1 is the whole field. */
  spread?: number
}

const TRAIL = 6

const vertex = `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`

const head = `#version 300 es
precision highp float;
uniform vec2 size;
uniform float time, span, spread;
uniform vec3 trail[${TRAIL}];
out vec4 color;
const float TAU = 6.28318530718;
float hash(vec2 p) { p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
vec3 light(vec3 hex) { return pow(hex, vec3(2.2)); }
`

const honey = `${head}
// Ribbons that fold over each other as they land, the way honey does when it is poured slowly.
vec2 stir(vec2 p) {
  float t = time * .16;
  for (int i = 0; i < ${TRAIL}; i++) {
    vec2 d = p - trail[i].xy;
    p += d * trail[i].z * .42 * exp(-dot(d, d) * 5.);
  }
  p += .34 * vec2(sin(p.y * 1.55 + t * 1.3 + 1.3), cos(p.x * 1.2 - t + .4));
  p += .16 * vec2(sin(p.y * 2.9 - t * .9 + 4.), cos(p.x * 2.3 + t * 1.1 + 2.));
  return p;
}
float pour(vec2 p) {
  vec2 q = stir(p);
  float lane = q.y * 1.12 + q.x * .5 + .36 * sin(q.x * 1.25 + time * .07);
  float f = fract(lane), id = floor(lane);
  // Each ribbon has a slow shoulder and a steep leading edge that hangs over the next one.
  float roll = max(sin(3.14159 * pow(f, .62)), 0.);
  float h = pow(roll, .78);
  // Threads the pour leaves inside a ribbon, fading towards the crease.
  h += sin(f * TAU * (3. + mod(id, 2.)) + sin(q.x * 1.7 + id * 2.1) * 1.5) * .05 * roll;
  return h + .1 * sin(q.x * 2.1 - q.y * 1.3);
}
vec3 shade(vec2 p) {
  float e = .0045 * span;
  float h = pour(p);
  vec2 slope = vec2(pour(p + vec2(e, 0.)) - pour(p - vec2(e, 0.)), pour(p + vec2(0., e)) - pour(p - vec2(0., e))) / (2. * e);
  vec3 n = normalize(vec3(-slope * .36, 1.));

  // Thin honey glows, thick honey goes dark. Light enters from the lower right.
  float thick = smoothstep(1.05, .02, h);
  float through = clamp(dot(n.xy, normalize(vec2(.5, -.85))) * .85 + .52, 0., 1.);
  vec3 deep = light(vec3(.4, .13, .0)), amber = light(vec3(.93, .47, .0)), gold = light(vec3(1., .7, .0)), glow = light(vec3(1., .86, .28));
  vec3 c = mix(amber, gold, smoothstep(.1, .75, through));
  c = mix(c, glow, pow(through, 3.) * .85 * (1. - thick * .7));
  c = mix(c, deep, pow(thick, 2.) * .94);

  // Two softboxes reflected in the skin, warm because they come through a glaze.
  vec3 r = reflect(vec3(0., 0., -1.), n);
  float key = smoothstep(.66, .97, dot(r, normalize(vec3(-.5, .72, .55))));
  float strip = smoothstep(.945, .99, dot(r, normalize(vec3(.62, .3, .72))));
  float lit = smoothstep(.55, .1, thick);
  c = mix(c, light(vec3(1., .94, .66)), (key * .8 + strip * .45 * (1. - key)) * lit);
  return c;
}
void main() {
  // Four samples a pixel keep the creases clean.
  vec3 c = vec3(0.);
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(i < 2 ? -.25 : .25, i % 2 == 0 ? -.25 : .25);
    c += shade((gl_FragCoord.xy + o - size * .5) / size.y * span) * .25;
  }
  vec3 display = pow(clamp(c, 0., 1.), vec3(1. / 2.2));
  color = vec4(display + (hash(gl_FragCoord.xy) - .5) * .012, 1.);
}`

const dot = `${head}
// Measured from the mark: four diamonds 6.615 from the middle, four squares 4.96 across and down.
const float EDGE = 6.615, CORNER = 4.96, DOT = 2.338, PIXEL = 1.652;
float tile(vec2 p, float turn, float half_) {
  float a = turn * TAU / 8., s = sin(a), c = cos(a);
  p = mat2(c, -s, s, c) * p;
  // It shrinks a little on the way round, so neighbours never touch while they turn.
  float r = half_ * (1. - .3 * abs(sin(turn * TAU / 2.)));
  vec2 d = abs(p) - r;
  return max(d.x, d.y);
}
/** A ring leaves the middle every few seconds. Tiles turn an eighth, hold, and turn back into the mark. */
float flip(vec2 at, out float crest, out float beat) {
  float clock = time / 6. - length(at) / (EDGE * 2.) * .085;
  beat = max(floor(clock), 0.);
  float part = clock < 0. ? 1. : fract(clock);
  float turn = smoothstep(0., .13, part) + smoothstep(.3, .43, part);
  crest = smoothstep(0., .06, part) * (1. - smoothstep(.36, .56, part));
  for (int i = 0; i < ${TRAIL}; i++) {
    float near = exp(-dot(at - trail[i].xy, at - trail[i].xy) / 110.) * trail[i].z;
    turn += near; crest = max(crest, near);
  }
  return turn;
}
/** The star the eight tiles leave open. */
float star(vec2 p) {
  p = abs(p); if (p.y > p.x) p = p.yx;
  return max(p.y - EDGE / 2., (p.x - p.y - EDGE / 2.) * .7071);
}
const vec3 FIELD = vec3(.106, .247, 1.), SHADE = vec3(.055, .153, .82), PALE = vec3(.72, .79, 1.), INK = vec3(.043, .047, .09), RED = vec3(1., .33, .2);
vec3 paint(vec2 cell, float beat) {
  // Mirrored in eight directions, so chance still lands as a pattern.
  vec2 c = abs(cell); if (c.y > c.x) c = c.yx;
  if (c.x + c.y < 1.5) return FIELD;
  float pick = hash(c * 3.1 + beat * 1.7 + 2.3);
  return pick < .2 ? RED : pick < .38 ? PALE : pick < .56 ? INK : FIELD;
}
void main() {
  float unit = span / size.y;
  vec2 p = (gl_FragCoord.xy - size * .5) * unit;
  vec2 cell = floor(p / (EDGE * 2.) + .5), home = cell * EDGE * 2., q = p - home;

  float crest, beat, heat;
  vec2 owner = home + sign(q + 1e-5) * CORNER;
  float best = tile(p - owner, flip(owner, heat, beat), PIXEL + unit * .7);
  vec2 side = home + (abs(q.x) > abs(q.y) ? vec2(sign(q.x) * EDGE, 0.) : vec2(0., sign(q.y) * EDGE));
  float d = tile(p - side, 1. + flip(side, crest, beat), DOT);
  if (d < best) { best = d; heat = crest; owner = side; }

  // The star closes as the ring arrives and opens again in its next color.
  float open; flip(home, open, beat);
  float s = star(q) + open * EDGE * .62;
  float grown = smoothstep(0., .4, spread * 1.6 - length(home) / span);
  vec3 c = mix(FIELD, paint(cell, beat), (1. - smoothstep(-unit * .7, unit * .7, s)) * grown);
  float mine = step(length(owner), 7.1);
  vec3 piece = mix(SHADE, vec3(1.), max(heat, mine));
  c = mix(c, piece, (1. - smoothstep(-unit * .7, unit * .7, best)) * max(grown, mine));
  color = vec4(c, 1.);
}`

type Program = { program: WebGLProgram; at: (name: string) => WebGLUniformLocation | null }

let canvas: HTMLCanvasElement | null = null
let gl: WebGL2RenderingContext | null | undefined
let programs: Partial<Record<ShaderName, Program>> = {}

function compile(context: WebGL2RenderingContext, source: string): Program {
  const program = context.createProgram()!
  for (const [type, text] of [[context.VERTEX_SHADER, vertex], [context.FRAGMENT_SHADER, source]] as const) {
    const shader = context.createShader(type)!
    context.shaderSource(shader, text)
    context.compileShader(shader)
    if (!context.getShaderParameter(shader, context.COMPILE_STATUS)) throw new Error(context.getShaderInfoLog(shader) ?? "Shader error")
    context.attachShader(program, shader)
  }
  context.bindAttribLocation(program, 0, "p")
  context.linkProgram(program)
  const places = new Map<string, WebGLUniformLocation | null>()
  return {
    program,
    at: (name) => {
      if (!places.has(name)) places.set(name, context.getUniformLocation(program, name))
      return places.get(name)!
    },
  }
}

function start() {
  if (gl !== undefined) return gl
  canvas = document.createElement("canvas")
  gl = canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true })
  if (!gl) return gl
  canvas.addEventListener("webglcontextlost", (event) => { event.preventDefault(); gl = undefined; programs = {} })
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  return gl
}

/** Draws one frame and returns the shared canvas with it in the bottom left, or null without WebGL. */
export function drawShader(name: ShaderName, { width, height, time, span = name === "honey" ? 2.6 : 74, trail = [], spread = 1 }: ShaderFrame) {
  const context = start()
  if (!context || !canvas) return null
  // Growing only: resizing the drawing buffer for every poster would be the slowest part.
  if (canvas.width < width) canvas.width = width
  if (canvas.height < height) canvas.height = height
  const { program, at } = programs[name] ??= compile(context, name === "honey" ? honey : dot)
  context.viewport(0, 0, width, height)
  context.enable(context.SCISSOR_TEST)
  context.scissor(0, 0, width, height)
  context.useProgram(program)
  context.uniform2f(at("size"), width, height)
  context.uniform1f(at("time"), time)
  context.uniform1f(at("span"), span)
  context.uniform1f(at("spread"), spread)
  const flat = new Float32Array(TRAIL * 3)
  trail.slice(0, TRAIL).forEach((point, index) => flat.set(point, index * 3))
  context.uniform3fv(at("trail"), flat)
  context.drawArrays(context.TRIANGLES, 0, 3)
  return canvas
}
