// A small WebGL 2 renderer for one iPhone: rounded metal frame, buttons, camera
// and glass, lit by the same horizon as the sky. Units are phone widths.
const WIDTH = 1;
export const HEIGHT = 2.098;
const DEPTH = 0.112;
export const FOV = (26 * Math.PI) / 180;

const METAL = 0, GLASS = 1, BACK = 2, LENS = 3, FLASH = 4, SHADOW = 5;

type Slab = { w: number; h: number; r: number; d: number; bevel: number; at?: [number, number, number]; side: number; front: number; back: number };

/** A plate with rounded corners and rounded edges. Each vertex: position, normal, place on the plate, material. */
function slab(out: number[], { w, h, r, d, bevel, at: [cx, cy, cz] = [0, 0, 0], side, front, back }: Slab) {
  const corner = 16, curve = 6;
  const rim: [number, number, number, number][] = [];
  for (const [sx, sy, from] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) {
    for (let i = 0; i <= corner; i++) {
      const a = ((from + i / corner) * Math.PI) / 2;
      const nx = Math.cos(a), ny = Math.sin(a);
      rim.push([sx * (w / 2 - r) + nx * r, sy * (h / 2 - r) + ny * r, nx, ny]);
    }
  }
  const rings: [number, number, number, number][] = [];
  for (let i = 0; i <= curve; i++) { const a = (1 - i / curve) * Math.PI / 2; rings.push([bevel * (1 - Math.cos(a)), d / 2 - bevel + bevel * Math.sin(a), Math.cos(a), Math.sin(a)]); }
  for (let i = curve; i >= 0; i--) { const [inset, z, flat, up] = rings[i]; rings.push([inset, -z, flat, -up]); }

  const put = ([x, y, nx, ny]: number[], [inset, z, flat, up]: number[], material: number) => {
    const px = x - nx * inset, py = y - ny * inset;
    out.push(cx + px, cy + py, cz + z, nx * flat, ny * flat, up, (2 * px) / w, (2 * py) / h, material);
  };
  const cap = (z: number, up: number, material: number, a: number[], b: number[]) => {
    out.push(cx, cy, cz + z, 0, 0, up, 0, 0, material);
    put(a, [bevel, z, 0, up], material);
    put(b, [bevel, z, 0, up], material);
  };
  rim.forEach((a, i) => {
    const b = rim[(i + 1) % rim.length];
    for (let k = 0; k + 1 < rings.length; k++) {
      const [p, q] = [rings[k], rings[k + 1]];
      put(a, p, side); put(a, q, side); put(b, p, side);
      put(b, p, side); put(a, q, side); put(b, q, side);
    }
    cap(d / 2, 1, front, a, b);
    cap(-d / 2, -1, back, b, a);
  });
}

function build() {
  const out: number[] = [];
  // The shadow is a flat sheet behind the phone.
  for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [-1, 1], [1, -1], [1, 1]]) out.push(x * 1.1, y * 1.7, -0.34, 0, 0, 1, x, y, SHADOW);
  slab(out, { w: WIDTH, h: HEIGHT, r: 0.17, d: DEPTH, bevel: 0.024, side: METAL, front: GLASS, back: BACK });
  const button = (x: number, y: number, h: number) => slab(out, { w: 0.022, h, r: 0.008, d: 0.044, bevel: 0.007, at: [x, y, 0], side: METAL, front: METAL, back: METAL });
  button(0.499, 0.3, 0.215);
  button(-0.499, 0.565, 0.075);
  button(-0.499, 0.38, 0.13);
  button(-0.499, 0.215, 0.13);
  slab(out, { w: 0.45, h: 0.47, r: 0.13, d: 0.036, bevel: 0.016, at: [0.235, 0.774, -DEPTH / 2 - 0.012], side: BACK, front: BACK, back: BACK });
  for (const [x, y] of [[0.345, 0.885], [0.345, 0.663], [0.142, 0.774]]) {
    slab(out, { w: 0.185, h: 0.185, r: 0.0925, d: 0.04, bevel: 0.008, at: [x, y, -DEPTH / 2 - 0.04], side: METAL, front: METAL, back: METAL });
    slab(out, { w: 0.158, h: 0.158, r: 0.079, d: 0.012, bevel: 0.003, at: [x, y, -DEPTH / 2 - 0.056], side: LENS, front: LENS, back: LENS });
  }
  slab(out, { w: 0.056, h: 0.056, r: 0.028, d: 0.01, bevel: 0.002, at: [0.142, 0.93, -DEPTH / 2 - 0.028], side: FLASH, front: FLASH, back: FLASH });
  return new Float32Array(out);
}

const VERTEX = `#version 300 es
layout(location=0) in vec3 aAt; layout(location=1) in vec3 aNormal; layout(location=2) in vec2 aPlace; layout(location=3) in float aMaterial;
uniform mat3 uTurn; uniform vec3 uMove; uniform float uScale, uAspect, uLens;
out vec3 vEye, vNormal, vAt; out vec2 vPlace; flat out int vMaterial;
void main() {
  vAt = aAt; vPlace = aPlace; vMaterial = int(aMaterial + .5);
  vNormal = uTurn * aNormal;
  vEye = uTurn * aAt * uScale + uMove;
  gl_Position = vec4(vEye.x * uLens / uAspect, vEye.y * uLens, (vEye.z * -5.05 - 1.) / 4.95, -vEye.z);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 vEye, vNormal, vAt; in vec2 vPlace; flat in int vMaterial;
uniform float uDay, uGlow, uSwap, uScroll; uniform vec2 uLong, uPages;
uniform sampler2D uFrom, uTo, uPage;
out vec4 color;

float square(float x) { return x * x; }
vec3 toLinear(vec3 c) { return pow(c, vec3(2.2)); }
float plate(vec2 p, vec2 half_, float r) { vec2 q = abs(p) - half_ + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }

// What the phone sees around it. rough 0 is a mirror, 1 is chalk.
vec3 around(vec3 d, float rough) {
  float soft = mix(.012, .3, rough);
  float behind = smoothstep(.7, -.7, d.z);
  float rim = exp(-d.y * d.y / soft) * mix(.05, 1., behind);
  vec3 night = vec3(.010, .010, .012) + vec3(.030, .032, .040) * smoothstep(-.1, 1., d.y);
  night += vec3(1., .62, .25) * rim * (.25 + uGlow) * 1.25;
  night += vec3(1., .86, .62) * exp(-square(d.y - .06) / (soft * .35)) * behind * uGlow * 1.1;
  vec3 day = mix(vec3(.30, .26, .21), vec3(1.02, .99, .94), smoothstep(-.45, .35, d.y));
  day = mix(day, vec3(.16, .14, .12), .75 * exp(-square(d.x * 1.4 + .15) / (.03 + soft)) * smoothstep(.2, .9, d.z));
  // A tall window on the left and a thin one on the right give the edges their shape.
  float window = smoothstep(-.95 - rough * .3, -.72, d.x) * smoothstep(-.38, -.62 + rough * .1, d.x) * smoothstep(-.5, .25, d.y);
  float strip = exp(-square((d.x - .82) / (.05 + rough * .2))) * smoothstep(-.7, .1, d.y);
  float front = smoothstep(-.55, .35, d.z);
  vec3 lights = (vec3(.82, .88, 1.) * window * .75 + vec3(1., .93, .82) * strip * .9) * front;
  return mix(night + lights, day + lights * .7, uDay);
}

vec3 screen(sampler2D still, float page, vec2 at) {
  vec3 c = texture(still, at).rgb;
  float y = 1. - at.y;
  // A long page slides between the bars that the picture already holds.
  vec3 sliding = texture(uPage, vec2(at.x, 1. - ((y - .1244) * uLong.x + uScroll * uLong.y))).rgb;
  return page > .5 && y > .1244 && y < .9248 ? sliding : c;
}

void main() {
  if (vMaterial == ${SHADOW}) {
    float far = plate(vAt.xy + vec2(0., .1), vec2(.42, .98), .2);
    color = vec4(vec3(.13, .08, .02), 1.) * .42 * uDay * pow(smoothstep(.55, -.25, far), 2.2);
    return;
  }
  vec3 n = normalize(vNormal), v = normalize(-vEye), r = reflect(-v, n);
  float facing = clamp(dot(n, v), 0., 1.);
  float edge = pow(1. - facing, 5.);
  vec3 c, shine = vec3(0.);
  if (vMaterial == ${METAL}) {
    vec3 base = vec3(.80, .66, .50);
    c = around(r, .16) * mix(base, vec3(1.), edge) * 1.15 + around(n, 1.) * base * .16;
    // Antenna lines.
    float line = min(abs(abs(vAt.y) - .80), abs(abs(vAt.x) - .30) + step(.5, abs(vAt.x)));
    if (abs(vAt.z) < .05) c *= mix(.45, 1., smoothstep(.004, .008, line));
  } else if (vMaterial == ${GLASS}) {
    vec2 half_ = vec2(.4715, 1.0222);
    float inside = -plate(vAt.xy, half_, .142);
    vec2 at = vAt.xy / half_ * .5 + .5;
    vec3 shown;
    float front = uSwap * 1.16 - .08;
    float over = at.y + .035 * cos((at.x - .5) * 3.);
    // Both pictures are read on every pixel: reading one or the other leaves a seam in some browsers.
    shown = mix(screen(uTo, uPages.y, at), screen(uFrom, uPages.x, at), step(front, over));
    c = mix(vec3(.004), toLinear(shown), smoothstep(-fwidth(inside), fwidth(inside), inside));
    float glint = step(.001, uSwap) * step(uSwap, .999) * exp(-abs(over - front) * 26.) * step(0., inside);
    c += vec3(1., .72, .34) * glint * .55;
    shine = around(r, .05) * (.03 + .8 * edge) * mix(1., .55, uDay);
  } else if (vMaterial == ${BACK}) {
    vec3 base = vec3(.52, .42, .31);
    c = around(n, 1.) * base * .55 + around(r, .42) * (.10 + .5 * edge) * mix(base, vec3(1.), .4);
  } else if (vMaterial == ${LENS}) {
    float d = length(vPlace);
    c = vec3(.006) + vec3(.03, .05, .09) * smoothstep(.75, .35, d) + vec3(.02) * smoothstep(.04, .0, abs(d - .62));
    c *= 1. - .8 * smoothstep(.34, .28, d);
    c += around(r, .03) * (.09 + .6 * edge);
  } else {
    c = vec3(.75, .66, .48) * (.25 + .5 * uDay) + around(r, .3) * .2;
  }
  if (vMaterial != ${GLASS}) c /= 1. + max(c - .8, 0.) * .6;
  color = vec4(pow(c + shine * (1. - c), vec3(1. / 2.2)), 1.);
}`;

export type Pose = { x: number; y: number; size: number; rx: number; ry: number; rz: number };
export type Shot = { from: number; to: number; swap: number; scroll: number; day: number; glow: number };

export function createPhone(canvas: HTMLCanvasElement, screens: TexImageSource[], page: HTMLImageElement, pageScreen: number) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const mesh = build();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
  [[3, 0], [3, 3], [2, 6], [1, 8]].forEach(([count, start], i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, count, gl.FLOAT, false, 36, start * 4);
  });

  const sharp = gl.getExtension("EXT_texture_filter_anisotropic");
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  const texture = (source: TexImageSource) => {
    const it = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, it);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    return it;
  };
  const textures = screens.map(texture);
  const long = texture(page);
  const at = Object.fromEntries(["uTurn", "uMove", "uScale", "uAspect", "uLens", "uDay", "uGlow", "uSwap", "uScroll", "uLong", "uPages", "uFrom", "uTo", "uPage"].map((name) => [name, gl.getUniformLocation(program, name)]));
  gl.uniform1i(at.uFrom, 0);
  gl.uniform1i(at.uTo, 1);
  gl.uniform1i(at.uPage, 2);
  gl.activeTexture(gl.TEXTURE2);
  gl.bindTexture(gl.TEXTURE_2D, long);
  // How much of the long page one screen covers, and how much is left to scroll.
  const cover = (page.naturalWidth * (852 / 393)) / page.naturalHeight;
  gl.uniform2f(at.uLong, cover, 1 - cover * (0.9248 - 0.1244));
  gl.enable(gl.DEPTH_TEST);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  return {
    resize(width: number, height: number) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      gl.uniform1f(at.uAspect, width / height);
    },
    clear() { gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); },
    /** x and y are the middle of the phone in window heights from the middle of the window. */
    draw({ x, y, size, rx, ry, rz }: Pose, { from, to, swap, scroll, day, glow }: Shot) {
      const [a, b, c, d, e, f] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry), Math.cos(rz), Math.sin(rz)];
      // Turn about the phone's own height first, then tilt, then lean.
      gl.uniformMatrix3fv(at.uTurn, false, [
        e * c - f * b * d, f * c + e * b * d, -a * d,
        -f * a, e * a, b,
        e * d + f * b * c, f * d - e * b * c, a * c,
      ]);
      const lens = 1 / Math.tan(FOV / 2);
      gl.uniform1f(at.uLens, lens);
      gl.uniform1f(at.uScale, size / HEIGHT);
      gl.uniform3f(at.uMove, x, y, -lens / 2);
      gl.uniform1f(at.uDay, day);
      gl.uniform1f(at.uGlow, glow);
      gl.uniform1f(at.uSwap, swap);
      gl.uniform1f(at.uScroll, scroll);
      gl.uniform2f(at.uPages, Number(from === pageScreen), Number(to === pageScreen));
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, textures[from]);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, textures[to]);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.depthMask(false);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.disable(gl.BLEND);
      gl.depthMask(true);
      gl.drawArrays(gl.TRIANGLES, 6, mesh.length / 9 - 6);
    },
  };
}
