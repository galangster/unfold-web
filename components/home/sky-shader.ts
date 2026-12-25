export const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

// The app's horizon, drawn for a whole window. Distances are in window heights,
// with x measured from the middle and y from the top.
export const FRAGMENT = `
precision highp float;
uniform vec2 uSize;
uniform float uTall, uTime, uHorizon, uSun, uDay, uGlow, uStars;
uniform vec3 uGround;
uniform vec2 uPointer;
uniform vec3 uPulse;

float square(float x) { return x * x; }
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
float cloud(vec2 p) { return noise(p) * .55 + noise(p * 2.1 + 7.) * .3 + noise(p * 4.3 + 3.) * .15; }

float stars(vec2 at, float scale, float chance) {
  vec2 cell = floor(at * scale);
  float seed = hash(cell);
  if (seed < 1. - chance) return 0.;
  vec2 place = vec2(hash(cell + 7.1), hash(cell + 3.7)) * .7 + .15;
  float d = length(fract(at * scale) - place) / scale;
  float bright = pow(hash(cell + 9.2), 3.);
  float size = .0005 + .0009 * bright;
  float twinkle = .7 + .3 * sin(uTime * (.5 + seed) + seed * 40.);
  // The glow ends before the edge of its cell, or the edge shows as a square.
  float halo = exp(-d * 260.) * smoothstep(.15 / scale, 0., d);
  return (smoothstep(size + 1.1 / uSize.y, size * .3, d) * (.25 + .75 * bright) + halo * bright * bright * .45) * twinkle;
}

void main() {
  float aspect = uSize.x / uSize.y;
  vec2 at = vec2((gl_FragCoord.x - .5 * uSize.x) / uSize.y, (uTall - gl_FragCoord.y) / uSize.y);
  float across = at.x / (.5 * aspect);
  float limb = uHorizon + min(.065 * aspect, .1) * across * across;
  float up = limb - at.y;
  float air = smoothstep(-.8 / uSize.y, .8 / uSize.y, up);
  float high = max(up, 0.);
  vec2 sun = vec2(uPointer.x * .02, uHorizon - uSun);

  // Light bends around the edge of the world: thin and bright at the edge, long and faint above it.
  float reach = across * across + .5 * at.x * at.x;
  float light = exp(-high * 34.) * exp(-reach * 1.7) * .62
    + exp(-high * 9.) * exp(-reach * 2.3) * .30
    + exp(-high * 3.1) * exp(-reach * 1.9) * .17;
  light *= uGlow * (.94 + .06 * noise(vec2(across * 3., uTime * .12)));
  float away = length((at - sun) * vec2(1., 1.12));
  float risen = smoothstep(-.03, .05, uSun);
  float bloom = (.95 * exp(-away * away * 420.) + .5 * exp(-away * 15.) + .16 * exp(-away * 4.2)) * risen;
  bloom += .22 * exp(-abs(at.y - sun.y) * 95.) * exp(-abs(at.x) * 3.6) * risen;
  light = max(light + bloom * uGlow, 1e-4);
  light += .035 * exp(-dot(at - .5 * uPointer * vec2(aspect, 1.) - vec2(0., .5), at - .5 * uPointer * vec2(aspect, 1.) - vec2(0., .5)) * 9.) * min(1., abs(uPointer.x) * 50.);

  if (uPulse.z >= 0.) {
    float far = length(at - uPulse.xy);
    light += exp(-far * 26.) * (1. - uPulse.z) * .8 + exp(-far * 6.) * (1. - uPulse.z) * .14;
  }

  vec3 night = mix(vec3(.034, .034, .037), vec3(.022, .025, .036), smoothstep(.1, .9, high) * .8);
  if (uStars > 0. && uDay < 1.) {
    vec2 drift = uPointer * -.006 + vec2(uTime * .0006, 0.);
    float river = exp(-square((at.y - .34 + at.x * .42) * 3.2));
    float mist = cloud(at * 3.2 + 11.) * cloud(at * 7. + 2.);
    float dust = stars(at + drift, 13., .26) + stars(at + drift * 2. + 4., 27., .15 + .2 * river) * .75 + stars(at + drift * 3. + 9., 55., .05 + .22 * river) * .5;
    vec3 far = vec3(1., .96, .89) * dust + vec3(.62, .56, .60) * river * mist * .17;
    // A falling star now and then.
    float turn = floor(uTime / 11.), when = fract(uTime / 11.) * 11.;
    vec2 start = vec2((hash(vec2(turn, 3.)) - .5) * aspect * .8, .08 + .2 * hash(vec2(turn, 8.)));
    vec2 way = normalize(vec2(hash(vec2(turn, 5.)) > .5 ? 1. : -1., .42));
    vec2 back = at - start - way * when * .85;
    float along = clamp(dot(back, -way), 0., .16);
    float trail = exp(-square(length(back + way * along) * 900. / (1. - along * 5.))) * (1. - along / .16);
    far += vec3(1., .93, .8) * trail * step(when, .7) * step(1., turn) * smoothstep(.7, .3, when);
    night += far * uStars * exp(-light * 5.);
  }
  // Each color fades at its own pace, so the light runs from white through gold to ember.
  vec3 glow = vec3(pow(light, .92), pow(light, 1.16) * .84, pow(light, 1.62) * .62) * 1.18;
  night += glow * (1. - night);
  vec3 ground = uGround + (1. - uGround) * vec3(.9, .62, .3) * exp(min(up, 0.) * 26.) * exp(-reach * 2.2) * .085 * uGlow;
  night = mix(ground, night, air);

  // Morning comes up from the edge of the world. Leaves move in the window light.
  float lit = smoothstep(0., 1., uDay * 2.05 - abs(up) * 1.05);
  vec3 color = night;
  if (lit > 0.) {
    vec2 wind = vec2(sin(uTime * .21), cos(uTime * .17)) * .05 + uPointer * .015;
    vec2 slant = vec2(at.x * .86 + at.y * .5, at.y * .86 - at.x * .5);
    float leaves = cloud(slant * vec2(3.4, 2.2) + wind * 1.6 + 5.);
    float shade = smoothstep(.62, .36, leaves) * smoothstep(-.1, .75, .55 + at.x * .55 / max(aspect, .7) - at.y * .5 + .2 * cloud(slant * 1.3 + wind));
    float warm = exp(-dot(at - vec2(.32 * aspect, -.05), at - vec2(.32 * aspect, -.05)) * 1.1);
    vec3 day = vec3(.980, .968, .949) + vec3(.02, .012, -.018) * warm;
    day -= vec3(.045, .066, .100) * shade;
    day -= vec3(.0, .012, .035) * uGlow * smoothstep(.2, 1.1, at.y);
    color = mix(night, day, lit) + vec3(.50, .27, .05) * lit * (1. - lit) * 1.25;
  }
  color += (hash(gl_FragCoord.xy + fract(uTime)) - .5) / 140.;
  gl_FragColor = vec4(color, 1.);
}`;

/** A program that draws `fragment` over the whole canvas, or null where the browser can't. */
export function compile(gl: WebGLRenderingContext, fragment: string) {
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}
