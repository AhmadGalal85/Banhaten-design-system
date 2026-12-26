import { cameraAt, HEIGHT, invert, LENS, matrix, unit, WIDTH } from "./camera"

/**
 * Photographs the flat sheet: perspective, depth of field, motion blur, a soft glow around bright
 * lines, a vignette and a little grain. It works in linear light and only runs in the renderer.
 */
const SHUTTERS = 9
const vertex = `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`
const fragment = `#version 300 es
precision highp float;
uniform sampler2D sheet;
uniform mat3 toSheet[${SHUTTERS}];
uniform vec3 focus[${SHUTTERS}];
uniform vec4 region; // x, y, scale
uniform vec2 size;
uniform vec2 slope;
uniform float dark, seed;
out vec4 colour;
float hash(vec2 p) { p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19 + seed); return fract((p.x + p.y) * p.x); }
vec2 place(int i, vec2 s) { vec3 w = toSheet[i] * vec3(s, 1.); return ((w.xy / w.z + focus[i].xy) - region.xy) * region.z / size; }
void main() {
  vec2 s = vec2(gl_FragCoord.x - ${WIDTH / 2}., ${HEIGHT / 2}. - gl_FragCoord.y);
  int mid = ${SHUTTERS >> 1};
  vec3 w = toSheet[mid] * vec3(s, 1.);
  float away = dot(w.xy / w.z, slope) / ${LENS}.;
  float coc = min(27., 58. * max(0., abs(away) - .045));
  vec2 dx = dFdx(place(mid, s)) * size, dy = dFdy(place(mid, s)) * size;
  float texels = sqrt(max(abs(dx.x * dy.y - dx.y * dy.x), .0001));
  float spin = hash(gl_FragCoord.xy) * 6.2832;
  const int taps = 90;
  // Tap spacing decides how blurry each tap has to be for the disc to look smooth.
  float lod = log2(max(1., texels * max(.55, coc * .2)));
  vec3 sum = vec3(0.);
  for (int i = 0; i < taps; i++) {
    float r = sqrt((float(i) + .5) / float(taps)), a = float(i) * 2.39996 + spin;
    vec2 o = vec2(cos(a), sin(a)) * r * max(.62, coc);
    int shutter = (i * 4) % ${SHUTTERS};
    vec2 fringe = s * .00075 * dark;
    sum.r += textureLod(sheet, place(shutter, s + o + fringe), lod).r;
    sum.g += textureLod(sheet, place(shutter, s + o), lod).g;
    sum.b += textureLod(sheet, place(shutter, s + o - fringe), lod).b;
  }
  sum /= float(taps);
  vec2 uv = place(mid, s);
  float near = log2(max(1., texels));
  vec3 glow = vec3(0.);
  for (int i = 0; i < 64; i++) {
    float r = sqrt((float(i) + .5) / 64.), a = float(i) * 2.39996 + spin;
    glow += textureLod(sheet, place(mid, s + vec2(cos(a), sin(a)) * r * (i % 2 == 0 ? 16. : 46.)), near + 3.2).rgb / 64.;
  }
  // Bright lines bloom into the dark. A lit sheet stays crisp.
  float lit = dot(textureLod(sheet, uv, near + 6.).rgb, vec3(.3333));
  sum += max(vec3(0.), glow - sum) * .2 * (1. - smoothstep(.18, .5, lit));
  vec2 v = s / vec2(${WIDTH / 2}., ${HEIGHT / 2}.);
  sum *= 1. - dark * .62 * smoothstep(.35, 1.45, length(v));
  vec3 display = mix(sum * 12.92, 1.055 * pow(max(sum, vec3(0.)), vec3(1. / 2.4)) - .055, step(.0031308, sum));
  colour = vec4(display + (hash(gl_FragCoord.xy + 71.3) + hash(gl_FragCoord.xy + 13.7) - 1.) * mix(.006, .017, dark), 1.);
}`

const canvas = document.createElement("canvas")
canvas.width = WIDTH; canvas.height = HEIGHT
document.body.append(canvas)
const gl = canvas.getContext("webgl2", { antialias: false, preserveDrawingBuffer: true })!
console.info("lens", gl.getParameter(gl.getExtension("WEBGL_debug_renderer_info")!.UNMASKED_RENDERER_WEBGL))
const program = gl.createProgram()
for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
  const shader = gl.createShader(type)!
  gl.shaderSource(shader, source); gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "Shader failed")
  gl.attachShader(program, shader)
}
gl.linkProgram(program)
if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "Link failed")
gl.useProgram(program)
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
gl.enableVertexAttribArray(0); gl.bindAttribLocation(program, 0, "p"); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
for (const [key, value] of [
  [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
  [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
]) gl.texParameteri(gl.TEXTURE_2D, key, value)
const at = (name: string) => gl.getUniformLocation(program, name)

export type Plate = { x: number; y: number; scale: number; width: number; height: number; dark: number }

/** Takes a base64 JPEG of the sheet and returns the finished frame the same way. */
export async function develop(data: string, t: number, plate: Plate) {
  const bytes = Uint8Array.from(atob(data), c => c.charCodeAt(0))
  const image = await createImageBitmap(new Blob([bytes], { type: "image/jpeg" }))
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, image)
  gl.generateMipmap(gl.TEXTURE_2D)
  image.close()
  const inverses: number[] = [], points: number[] = []
  for (let i = 0; i < SHUTTERS; i++) {
    // A 180-degree shutter at 60 frames per second.
    const pose = cameraAt(Math.max(0, t + (i / (SHUTTERS - 1) - .5) / 120))
    inverses.push(...invert(matrix(pose)))
    points.push(pose.x, pose.y, 0)
  }
  const m = matrix(cameraAt(t))
  gl.uniformMatrix3fv(at("toSheet"), true, inverses)
  gl.uniform3fv(at("focus"), points)
  gl.uniform4f(at("region"), plate.x, plate.y, plate.scale, 0)
  gl.uniform2f(at("size"), plate.width, plate.height)
  gl.uniform2f(at("slope"), -m[6], -m[7])
  gl.uniform1f(at("dark"), unit(plate.dark))
  gl.uniform1f(at("seed"), (t * 60 % 97) / 97)
  gl.drawArrays(gl.TRIANGLES, 0, 3)
  return canvas.toDataURL("image/jpeg", .97).split(",")[1]
}
