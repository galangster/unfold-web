// A small WebGL 2 renderer for two phones, lit by the same horizon as the sky:
// an iPhone 18 Pro and an iPhone Duo that folds. Sizes follow Apple's published
// ones, in widths of the iPhone (71.9 mm).
export const HEIGHT = 2.086;
const DEPTH = 0.1217;
export const DUO = { half: 1.1446, height: 1.638, depth: 0.0723 };
export const FOV = (26 * Math.PI) / 180;
const LENS_AT = 1 / Math.tan(FOV / 2);
/** Half the size of each display, and where the Duo's outer one starts. */
const FACE = [0.4632, 1.007] as const;
const INNER = [1.0973, 0.7717] as const;
const OUTER = [0.0415, 1.0616, 0.7717] as const;

const METAL = 0, GLASS = 1, BACK = 2, LENS = 3, FLASH = 4, SHADOW = 5, PANEL = 6, POLISH = 7, PAPER = 8, OUTSIDE = 9, SPINE = 10, WHITE = 11;

type Slab = { w: number; h: number; /** The corners' radius, on the right and on the left. */ r: number; l?: number; d: number; bevel: number; at?: [number, number, number]; side: number; front: number; back: number };

/** A plate with rounded corners and rounded edges. Each vertex: position, normal, place on the plate, material. */
function slab(mesh: number[], { w, h, r, l = r, d, bevel, at: [cx, cy, cz] = [0, 0, 0], side, front, back }: Slab) {
  const corner = 16, curve = 6;
  const rim: [number, number, number, number][] = [];
  for (const [sx, sy, from] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) {
    const round = sx > 0 ? r : l;
    for (let i = 0; i <= corner; i++) {
      const a = ((from + i / corner) * Math.PI) / 2;
      const nx = Math.cos(a), ny = Math.sin(a);
      rim.push([sx * (w / 2 - round) + nx * round, sy * (h / 2 - round) + ny * round, nx, ny]);
    }
  }
  const rings: [number, number, number, number][] = [];
  for (let i = 0; i <= curve; i++) { const a = (1 - i / curve) * Math.PI / 2; rings.push([bevel * (1 - Math.cos(a)), d / 2 - bevel + bevel * Math.sin(a), Math.cos(a), Math.sin(a)]); }
  for (let i = curve; i >= 0; i--) { const [inset, z, flat, up] = rings[i]; rings.push([inset, -z, flat, -up]); }

  const put = ([x, y, nx, ny]: number[], [inset, z, flat, up]: number[], material: number) => {
    const px = x - nx * inset, py = y - ny * inset;
    mesh.push(cx + px, cy + py, cz + z, nx * flat, ny * flat, up, (2 * px) / w, (2 * py) / h, material);
  };
  const cap = (z: number, up: number, material: number, a: number[], b: number[]) => {
    mesh.push(cx, cy, cz + z, 0, 0, up, 0, 0, material);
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

const camera = (mesh: number[], x: number, y: number, z: number, wide: number, ring: number) => {
  slab(mesh, { w: wide, h: wide, r: wide / 2, d: 0.036, bevel: 0.008, at: [x, y, z], side: ring, front: ring, back: ring });
  slab(mesh, { w: wide * 0.86, h: wide * 0.86, r: wide * 0.43, d: 0.012, bevel: 0.003, at: [x, y, z - 0.016], side: LENS, front: LENS, back: LENS });
};
const dot = (mesh: number[], x: number, y: number, z: number, wide: number, material: number) =>
  slab(mesh, { w: wide, h: wide, r: wide / 2, d: 0.008, bevel: 0.002, at: [x, y, z], side: material, front: material, back: material });

/** Seen from the front, so everything on the back is mirrored. */
function pro() {
  const mesh: number[] = [];
  // The shadow is a flat sheet behind the phone.
  for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [-1, 1], [1, -1], [1, 1]]) mesh.push(x * 1.1, y * 1.7, -0.34, 0, 0, 1, x, y, SHADOW);
  slab(mesh, { w: 1, h: HEIGHT, r: 0.18, d: DEPTH, bevel: 0.03, side: METAL, front: GLASS, back: BACK });
  const button = (x: number, from: number, to: number, out = 0.022) => slab(mesh, { w: out, h: (to - from) * HEIGHT, r: 0.008, d: 0.044, bevel: 0.007, at: [x, HEIGHT * (0.5 - (from + to) / 2), 0], side: METAL, front: METAL, back: METAL });
  button(-0.499, 0.19, 0.236);
  button(-0.499, 0.268, 0.345);
  button(-0.499, 0.367, 0.444);
  button(0.499, 0.296, 0.418);
  button(0.4945, 0.59, 0.71, 0.016);
  const back = -DEPTH / 2;
  // The camera plateau runs the whole width, and the glass below it is its own panel.
  slab(mesh, { w: 0.95, h: 0.6, r: 0.165, d: 0.05, bevel: 0.022, at: [0, 0.718, back - 0.008], side: BACK, front: BACK, back: BACK });
  slab(mesh, { w: 0.9, h: 1.3, r: 0.13, d: 0.008, bevel: 0.003, at: [0, -0.318, back - 0.001], side: BACK, front: PANEL, back: PANEL });
  for (const [x, y] of [[0.318, 0.853], [0.318, 0.583], [0.072, 0.718]]) camera(mesh, x, y, back - 0.044, 0.225, METAL);
  dot(mesh, -0.325, 0.862, back - 0.034, 0.082, FLASH);
  dot(mesh, -0.325, 0.718, back - 0.034, 0.018, LENS);
  dot(mesh, -0.325, 0.574, back - 0.034, 0.082, LENS);
  return mesh;
}

/** The Duo lies open, its screen facing you and its hinge at x = 0: the half that stays, the half that folds over it, and the spine between them. */
function duo() {
  const { half, height: h, depth: d } = DUO;
  // The screens meet exactly on the hinge, and their rounded rims tuck under it.
  const lap = 0.004;
  const stays: number[] = [], folds: number[] = [], spine: number[] = [];
  slab(stays, { w: half + lap, h, r: 0.2, l: 0.012, d, bevel: lap, at: [(half - lap) / 2, 0, 0], side: POLISH, front: PAPER, back: WHITE });
  slab(folds, { w: half + lap, h, r: 0.012, l: 0.2, d, bevel: lap, at: [(lap - half) / 2, 0, 0], side: POLISH, front: PAPER, back: OUTSIDE });
  // It hides inside the open phone and comes round to close the gap when it folds.
  slab(spine, { w: 0.15, h: h - 0.03, r: 0.02, d: 0.016, bevel: 0.007, at: [0, 0, d / 2 - 0.014], side: SPINE, front: SPINE, back: SPINE });
  const back = -d / 2;
  slab(stays, { w: 0.58, h: 0.27, r: 0.135, d: 0.034, bevel: 0.014, at: [0.76, 0.585, back - 0.006], side: WHITE, front: WHITE, back: WHITE });
  camera(stays, 0.915, 0.585, back - 0.034, 0.21, POLISH);
  camera(stays, 0.685, 0.585, back - 0.034, 0.21, POLISH);
  dot(stays, 0.532, 0.63, back - 0.025, 0.05, FLASH);
  dot(stays, 0.532, 0.545, back - 0.025, 0.014, LENS);
  const key = (x: number, y: number, w: number, tall: number) => slab(stays, { w, h: tall, r: 0.006, d: 0.034, bevel: 0.005, at: [x, y, 0], side: POLISH, front: POLISH, back: POLISH });
  key(0.52, h / 2, 0.15, 0.018);
  key(0.71, h / 2, 0.15, 0.018);
  key(half, 0.27, 0.018, 0.2);
  key(half - 0.002, -0.25, 0.014, 0.23);
  return [stays, folds, spine];
}

const VERTEX = `#version 300 es
layout(location=0) in vec3 aAt; layout(location=1) in vec3 aNormal; layout(location=2) in vec2 aPlace; layout(location=3) in float aMaterial;
uniform mat3 uTurn; uniform vec3 uMove; uniform float uScale, uAspect, uLens, uFold, uShift;
out vec3 vEye, vNormal, vAt; out vec2 vPlace; flat out int vMaterial;
void main() {
  vAt = aAt; vPlace = aPlace; vMaterial = int(aMaterial + .5);
  // The hinge turns on the line where the two halves of the screen meet.
  float c = cos(uFold), s = sin(uFold);
  vec3 at = aAt - vec3(0., 0., ${DUO.depth / 2 + 0.006});
  at = vec3(at.x * c + at.z * s, at.y, at.z * c - at.x * s) + vec3(uShift, 0., ${DUO.depth / 2 + 0.006});
  vNormal = uTurn * vec3(aNormal.x * c + aNormal.z * s, aNormal.y, aNormal.z * c - aNormal.x * s);
  vEye = uTurn * at * uScale + uMove;
  gl_Position = vec4(vEye.x * uLens / uAspect, vEye.y * uLens, (vEye.z * -4.8 - 6.4) / 3.2, -vEye.z);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 vEye, vNormal, vAt; in vec2 vPlace; flat in int vMaterial;
uniform float uDay, uGlow, uSwap, uSoft, uScroll, uFold; uniform vec2 uLong, uPages, uWindow; uniform vec3 uTouch;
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
  // A long page slides between the two bars and fades out under them.
  vec3 sliding = texture(uPage, vec2(at.x, 1. - ((y - uWindow.x) * uLong.x + uScroll * uLong.y))).rgb;
  float inside = smoothstep(uWindow.x, uWindow.x + .022, y) * smoothstep(uWindow.y - .018, uWindow.y - .062, y);
  return mix(c, sliding, page * inside);
}

// The picture on a display, and a finger's light on it.
vec3 picture(vec2 at, float inside, float wide) {
  float front = uSwap * 1.16 - .08;
  float over = at.y + .035 * cos((at.x - .5) * 3.);
  // Both pictures are read on every pixel: reading one or the other leaves a seam in some browsers.
  vec3 before = toLinear(screen(uFrom, uPages.x, at)), after = toLinear(screen(uTo, uPages.y, at));
  vec3 c = mix(after, before, mix(step(front, over), 1. - uSwap, uSoft));
  float glint = step(.001, uSwap) * step(uSwap, .999) * exp(-abs(over - front) * 26.) * (1. - uSoft);
  c += vec3(1., .72, .34) * glint * .55;
  float finger = length((at - uTouch.xy) * vec2(wide, 1.));
  float press = smoothstep(.034, .028, finger) * uTouch.z;
  c = mix(c, vec3(.55, .5, .42), press * .42);
  return mix(vec3(.004), c, smoothstep(-fwidth(inside), fwidth(inside), inside));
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
    // Brushed silver aluminum.
    vec3 base = vec3(.80, .81, .83);
    c = around(r, .2) * mix(base, vec3(1.), edge) * 1.1 + around(n, 1.) * base * .3;
    // Silver takes less of the sunrise's color than gold did.
    c = mix(vec3(dot(c, vec3(.3, .55, .15))), c, .55);
    // Antenna lines.
    float line = min(abs(abs(vAt.y) - .80), abs(abs(vAt.x) - .30) + step(.5, abs(vAt.x)));
    if (abs(vAt.z) < .05) c *= mix(.6, 1., smoothstep(.004, .008, line));
  } else if (vMaterial == ${GLASS}) {
    vec2 half_ = vec2(${FACE[0]}, ${FACE[1]});
    c = picture(vAt.xy / half_ * .5 + .5, -plate(vAt.xy, half_, .143), .46);
    shine = around(r, .05) * (.011 + .8 * edge) * mix(1., .55, uDay);
  } else if (vMaterial == ${PAPER}) {
    vec2 half_ = vec2(${INNER[0]}, ${INNER[1]});
    c = picture(vAt.xy / half_ * .5 + .5, -plate(vAt.xy, half_, .155), 1.42);
    // One sheet across the hinge: what little is left of the crease only shows in the light.
    float crease = exp(-square(vAt.x / .02));
    c *= 1. - .16 * crease - .55 * smoothstep(.5, 2.6, abs(uFold));
    shine = around(r, .12) * (.008 + .16 * edge);
  } else if (vMaterial == ${OUTSIDE}) {
    // The display on the outside of the half that folds.
    vec2 at = vec2((-vAt.x - ${OUTER[0]}) / ${OUTER[1]}, vAt.y / ${OUTER[2]} * .5 + .5);
    vec2 from = vec2(-vAt.x - ${OUTER[0] + OUTER[1] / 2}, vAt.y);
    float inside = -plate(from, vec2(${OUTER[1] / 2}, ${OUTER[2]}), from.x > 0. ? .155 : .05);
    c = mix(vec3(.004), toLinear(texture(uPage, at).rgb), smoothstep(-fwidth(inside), fwidth(inside), inside));
    shine = around(r, .05) * (.01 + .16 * edge);
  } else if (vMaterial == ${BACK}) {
    vec3 base = vec3(.74, .75, .77);
    c = around(n, 1.) * base * .8 + around(r, .4) * (.16 + .5 * edge) * base + base * (.06 + .14 * uDay);
  } else if (vMaterial == ${PANEL}) {
    vec3 base = vec3(.80, .81, .83);
    c = around(n, 1.) * base * .8 + around(r, .3) * (.10 + .6 * edge) + base * (.075 + .17 * uDay);
  } else if (vMaterial == ${WHITE}) {
    vec3 base = vec3(.93, .91, .87);
    c = around(n, 1.) * base * .8 + around(r, .18) * (.09 + .6 * edge) + base * (.09 + .07 * vAt.y + .04 * vAt.x);
    c = mix(vec3(dot(c, vec3(.3, .55, .15))), c, .5);
  } else if (vMaterial == ${POLISH}) {
    vec3 base = vec3(.88, .86, .83);
    c = around(r, .06) * mix(base, vec3(1.), edge) * 1.25 + around(n, 1.) * base * .22 + base * .02;
    // Where the halves meet at the hinge it is dark.
    if (abs(vPlace.x) > .98) c *= smoothstep(.002, .02, abs(vAt.x));
  } else if (vMaterial == ${SPINE}) {
    vec3 base = vec3(.80, .78, .75);
    c = around(r, .5) * base * .8 + around(n, 1.) * base * .5 + base * .03;
  } else if (vMaterial == ${LENS}) {
    float d = length(vPlace);
    c = vec3(.006) + vec3(.03, .05, .09) * smoothstep(.75, .35, d) + vec3(.02) * smoothstep(.04, .0, abs(d - .62));
    c *= 1. - .8 * smoothstep(.34, .28, d);
    c += around(r, .03) * (.09 + .6 * edge);
  } else {
    c = vec3(.75, .66, .48) * (.25 + .5 * uDay) + around(r, .3) * .2;
  }
  if (vMaterial != ${GLASS} && vMaterial != ${PAPER} && vMaterial != ${OUTSIDE}) c /= 1. + max(c - .8, 0.) * .6;
  color = vec4(pow(c + shine * (1. - c), vec3(1. / 2.2)), 1.);
}`;

/** x and y are the middle of the phone in window heights from the middle of the window. */
export type Pose = { x: number; y: number; size: number; rx: number; ry: number; rz: number };
export type Picture = { screen: WebGLTexture; page?: { texture: WebGLTexture; width: number; height: number } };
export type Shot = {
  from: Picture; to: Picture; swap: number;
  /** Fade from one picture to the next, as the app's tabs do, instead of letting light run over it. */
  soft: boolean;
  scroll: number; day: number; glow: number;
  touch: readonly [x: number, y: number, strength: number];
  /** The Duo: how far it is open, from 0 to 1, and the picture on its outside. */
  open?: number; outside?: Picture;
};

/** Turn about the phone's own height first, then tilt, then lean. */
function turned({ rx, ry, rz }: Pose) {
  const [a, b, c, d, e, f] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry), Math.cos(rz), Math.sin(rz)];
  return [
    e * c - f * b * d, f * c + e * b * d, -a * d,
    -f * a, e * a, b,
    e * d + f * b * c, f * d - e * b * c, a * c,
  ];
}
/** The closed Duo is half as wide, so it moves over to stay in the middle. */
const shiftFor = (open: number) => (-DUO.half / 2) * (1 + Math.cos(Math.PI * open)) / 2;

/** Which place on the display is under a point of the window: 0 to 1 from the left and from the top, or nothing. */
export function placeOn(pose: Pose, at: { x: number; y: number }, width: number, height: number, folding: boolean) {
  const m = turned(pose);
  const scale = pose.size / (folding ? DUO.height : HEIGHT);
  const ray = [((at.x / width) * 2 - 1) * (width / height) / LENS_AT, (1 - (at.y / height) * 2) / LENS_AT, -1];
  const middle = [pose.x, pose.y, -LENS_AT / 2];
  const normal = m.slice(6);
  const lift = ((folding ? DUO.depth : DEPTH) / 2) * scale;
  const along = ray[0] * normal[0] + ray[1] * normal[1] + ray[2] * normal[2];
  if (along > -0.05) return null;
  const far = (middle[0] * normal[0] + middle[1] * normal[1] + middle[2] * normal[2] + lift) / along;
  const hit = ray.map((value, i) => (value * far - middle[i]) / scale);
  const [x, y] = [0, 3].map((row) => hit[0] * m[row] + hit[1] * m[row + 1] + hit[2] * m[row + 2]);
  const [w, h] = folding ? INNER : FACE;
  return { x: x / w / 2 + 0.5, y: 0.5 - y / h / 2 };
}

export function createPhones(canvas: HTMLCanvasElement, slide: readonly [number, number]) {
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

  const parts = [pro(), ...duo()];
  const counts = parts.map((part) => part.length / 9);
  const starts = counts.map((_, i) => counts.slice(0, i).reduce((sum, count) => sum + count, 0));
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(parts.flat()), gl.STATIC_DRAW);
  [[3, 0], [3, 3], [2, 6], [1, 8]].forEach(([count, start], i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, count, gl.FLOAT, false, 36, start * 4);
  });

  const sharp = gl.getExtension("EXT_texture_filter_anisotropic");
  const at = Object.fromEntries(["uTurn", "uMove", "uScale", "uAspect", "uLens", "uFold", "uShift", "uDay", "uGlow", "uSwap", "uSoft", "uScroll", "uLong", "uPages", "uWindow", "uTouch", "uFrom", "uTo", "uPage"].map((name) => [name, gl.getUniformLocation(program, name)]));
  gl.uniform1i(at.uFrom, 0);
  gl.uniform1i(at.uTo, 1);
  gl.uniform1i(at.uPage, 2);
  gl.uniform1f(at.uLens, LENS_AT);
  gl.uniform2f(at.uWindow, ...slide);
  gl.enable(gl.DEPTH_TEST);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);
  // Pictures are changed on a unit of their own, so the ones in use stay where they are.
  const bind = (texture: WebGLTexture) => { gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, texture); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); };

  return {
    resize(width: number, height: number) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      gl.uniform1f(at.uAspect, width / height);
    },
    clear() { gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); },
    texture(source: TexImageSource) {
      const texture = gl.createTexture()!;
      bind(texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      return texture;
    },
    /** Lays smaller pictures over parts of a larger one that is `tall` pixels high. */
    patch(texture: WebGLTexture, tall: number, patches: { x: number; y: number; canvas: HTMLCanvasElement }[]) {
      bind(texture);
      for (const { x, y, canvas: patch } of patches) gl.texSubImage2D(gl.TEXTURE_2D, 0, x, tall - y - patch.height, gl.RGBA, gl.UNSIGNED_BYTE, patch);
      gl.generateMipmap(gl.TEXTURE_2D);
    },
    drop(texture: WebGLTexture) { gl.deleteTexture(texture); },
    draw(pose: Pose, { from, to, swap, soft, scroll, day, glow, touch, open, outside }: Shot) {
      const folding = open !== undefined;
      gl.uniformMatrix3fv(at.uTurn, false, turned(pose));
      gl.uniform1f(at.uScale, pose.size / (folding ? DUO.height : HEIGHT));
      gl.uniform3f(at.uMove, pose.x, pose.y, -LENS_AT / 2);
      gl.uniform1f(at.uDay, day);
      gl.uniform1f(at.uGlow, glow);
      gl.uniform1f(at.uSwap, swap);
      gl.uniform1f(at.uSoft, Number(soft));
      gl.uniform1f(at.uScroll, scroll);
      gl.uniform2f(at.uPages, Number(!!from.page), Number(!!to.page));
      gl.uniform3f(at.uTouch, touch[0], 1 - touch[1], touch[2]);
      const page = to.page ?? from.page;
      if (page) {
        // How much of the long page one screen covers, and how much is left to scroll.
        const cover = (page.width * (874 / 402)) / page.height;
        gl.uniform2f(at.uLong, cover, 1 - cover * (slide[1] - slide[0]));
      }
      [from.screen, to.screen, outside?.screen ?? page?.texture ?? from.screen].forEach((texture, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, texture); });
      const part = (i: number, fold: number, skip = 0) => { gl.uniform1f(at.uFold, fold); gl.drawArrays(gl.TRIANGLES, starts[i] + skip, counts[i] - skip); };
      gl.uniform1f(at.uShift, folding ? shiftFor(open) : 0);
      if (folding) {
        const angle = Math.PI * (1 - open);
        part(1, 0);
        part(2, angle);
        if (open < 0.9) part(3, angle / 2);
        return;
      }
      gl.enable(gl.BLEND);
      gl.depthMask(false);
      gl.uniform1f(at.uFold, 0);
      gl.drawArrays(gl.TRIANGLES, starts[0], 6);
      gl.disable(gl.BLEND);
      gl.depthMask(true);
      part(0, 0, 6);
    },
  };
}
