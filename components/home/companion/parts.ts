// The companion's colors and measures, as they are in unfold-app.
export const Fixed = { white: "#FFFFFF" } as const;
/** The companion's pearl. */
export const PEARL = {
  glint: '#FFFDF7',
  lit: '#FFF9F0',
  mid: '#E6D7C2',
  dark: '#9C866D',
  eyeDeep: '#211B17',
  halo: '#D0AA5F',
} as const;
/**
 * What a companion can be made of. Each is one satin material: where the light
 * falls, its body, its shade, and the light it gives. Pearl is where it starts.
 */
export const COMPANION_TONES = {
  pearl: { lit: '#FFF9F0', mid: '#E6D7C2', dark: '#9C866D', glow: '#D0AA5F' },
  honey: { lit: '#FFF3D3', mid: '#EFC77A', dark: '#A8763A', glow: '#E3AE54' },
  rose: { lit: '#FFF1EC', mid: '#EBC2B5', dark: '#A87669', glow: '#DE9C86' },
  sage: { lit: '#F6F8EA', mid: '#C9D3B1', dark: '#7D8B68', glow: '#B4C28C' },
  sky: { lit: '#F4F9FC', mid: '#BFD2DF', dark: '#71889B', glow: '#9DBBD0' },
  dusk: { lit: '#F8F1FA', mid: '#D0BFDC', dark: '#86739A', glow: '#B79ACB' },
} as const;
/** What the companion turns into, for as long as it is that. */
export const COMPANION_FORM_COLORS = {
  flame: { lit: '#FFF6D8', mid: '#F6BE62', dark: '#C9662F', glow: '#F0A045' },
  heart: { lit: '#FFEDE6', mid: '#EBA594', dark: '#AE5B53', glow: '#E48A78' },
  star: { lit: '#FFFBE6', mid: '#F2D079', dark: '#AE8234', glow: '#EBC05E' },
  moon: { lit: '#FAF9F4', mid: '#CDD3DF', dark: '#76829A', glow: '#9FAFD0' },
  sun: { lit: '#FFFBE3', mid: '#F7CF72', dark: '#C78A35', glow: '#F2BC55' },
  book: { lit: '#FFFCF4', mid: '#EDE0CA', dark: '#B29B7B', glow: '#D9BE8C' },
  cloud: { lit: '#FFFFFF', mid: '#D8DEE6', dark: '#8E9AAA', glow: '#AFC0D2' },
  bell: { lit: '#FFF6D9', mid: '#E3BB66', dark: '#97692C', glow: '#E0B255' },
} as const;
export const COMPANION_LEAF = { lit: '#C6D6A2', dark: '#6C8B57' } as const;
export const COMPANION_BLUSH = '#E58C78';
/** Its eyes are lit by its own glow: how much red, green and blue of it each depth lets through. */
export const COMPANION_IRIS = { deep: [0.3, 0.22, 0.17], warm: [0.5, 0.4, 0.31] } as const;
export const COMPANION_TONE_NAMES = ['pearl', 'honey', 'rose', 'sage', 'sky', 'dusk'] as const;
export const COMPANION_HALOS = ['ring', 'twin', 'stars', 'laurel'] as const;
export const HEAD = { cx: 25.8, cy: 25.8, r: 22.2 } as const;
export const VIEWBOX = { x: -8, y: -18, w: 68, h: 78 } as const;
export const COMPANION_SPHERE_SCALE = 0.27;
export const COMPANION_SPLIT_X = 17.5;
export const COMPANION_THINKING_Y = -3.8;
