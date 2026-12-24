export const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

// The app's horizon, drawn for a whole window. Distances are in window heights,
// with x measured from the middle and y from the top.
export const FRAGMENT = `
precision highp float;
uniform vec2 uSize;
uniform float uTime, uHorizon, uSun, uDay, uGlow, uStars;
uniform vec2 uPointer;
uniform vec3 uPulse;

const vec3 NIGHT = vec3(.0392);
const vec3 PAPER = vec3(.9804, .9686, .9490);
const vec3 GOLD = vec3(.7843, .6471, .3608);
const vec3 HOT = vec3(1., .955, .85);

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float pool(vec2 at, vec2 size) { vec2 d = at / size; return exp(-dot(d, d) * 3.); }

float stars(vec2 at, float scale, float chance) {
  vec2 cell = floor(at * scale);
  float seed = hash(cell);
  if (seed < 1. - chance) return 0.;
  vec2 place = vec2(hash(cell + 7.1), hash(cell + 3.7)) * .7 + .15;
  float d = length(fract(at * scale) - place) / scale;
  float size = (.0006 + .0009 * hash(cell + 1.3));
  float twinkle = .55 + .45 * sin(uTime * (.4 + seed) + seed * 40.);
  return smoothstep(size + 1.2 / uSize.y, size * .3, d) * twinkle * (.3 + .7 * hash(cell + 9.2));
}

void main() {
  float aspect = uSize.x / uSize.y;
  vec2 at = vec2((gl_FragCoord.x - .5 * uSize.x) / uSize.y, 1. - gl_FragCoord.y / uSize.y);
  float across = at.x / (.5 * aspect);
  float horizon = uHorizon + min(.065 * aspect, .1) * across * across;
  float air = smoothstep(1. / uSize.y, -1. / uSize.y, at.y - horizon);
  vec2 sun = vec2(uPointer.x * .03, uHorizon - uSun);

  // The light behind the horizon, or around the sun once it is up.
  vec2 heart = vec2(sun.x, min(sun.y, uHorizon));
  float wide = min(.62 * aspect, 1.);
  float angle = atan(at.y - sun.y, at.x - sun.x);
  float rays = 1. + .1 * sin(angle * 9. + uTime * .06) * sin(angle * 17. - uTime * .045);
  float glow = (pool(at - heart, vec2(wide, .62)) * .5 + pool(at - heart, vec2(wide * .5, .26)) * .55) * rays * uGlow * air;
  float edge = exp(-pow((at.y - horizon) * uSize.y / 1.3, 2.)) * exp(-across * across * 3.5) * min(uGlow, 1.);

  float away = length(at - sun);
  float up = smoothstep(-.03, .06, uSun);
  float disc = (smoothstep(.024, .012, away) + .75 * exp(-away * away / .0035) + .3 * exp(-away * away / .022)) * up * air;

  // Morning is a front of light that leaves the sun and crosses the page.
  float flood = smoothstep(0., .4, uDay * 2.6 - away * .95 - (1. - air) * .35);
  float front = flood * (1. - flood) * 4.;

  vec2 finger = at - vec2(uPointer.x * .5 * aspect, uPointer.y * .5 + .5);
  float touch = pool(finger, vec2(.3)) * .07 * min(1., abs(uPointer.x) * 50.);

  float ring = 0.;
  if (uPulse.z >= 0.) {
    float far = length(at - uPulse.xy);
    ring = exp(-pow((far - uPulse.z * .5) / .012, 2.)) * (1. - uPulse.z) * .5 + exp(-far * far / .02) * (1. - uPulse.z) * .5;
  }

  float light = glow + touch * air + ring * .5;
  vec3 night = mix(NIGHT, mix(GOLD, vec3(.95, .82, .56), clamp(glow * .5, 0., 1.)), clamp(light * .82, 0., .92));
  night += GOLD * edge * .85;
  float dust = 0.;
  if (uStars > 0. && flood < 1.) {
    vec2 drift = uPointer * -.006;
    dust = stars(at + drift, 15., .3) + stars(at + drift * 2. + 4., 28., .16) * .7;
    dust *= uStars * air * (1. - clamp(glow * 1.4, 0., 1.));
  }
  night += vec3(.96, .92, .85) * dust;
  night = mix(night, HOT, clamp(disc, 0., 1.));

  vec3 day = mix(PAPER, vec3(.905, .775, .48), clamp(glow * .5 + touch * 1.6, 0., .75));
  day = mix(day, GOLD, edge * .5);
  day = mix(day, vec3(1., .99, .96), clamp(disc, 0., 1.));

  vec3 color = mix(night, day, flood) + front * GOLD * .16;
  color += (hash(gl_FragCoord.xy + fract(uTime)) - .5) / 160.;
  gl_FragColor = vec4(color, 1.);
}`;
