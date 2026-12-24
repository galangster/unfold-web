/** A small constellation with one star for each part of a page. The same seed always draws the same one. */
export function StarPath({ stars, seed }: { stars: number; seed: string }) {
  const base = [...seed].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) >>> 0, 7);
  const chance = (n: number) => { const wave = Math.sin(base * 0.001 + n * 12.9898) * 43758.5453; return wave - Math.floor(wave); };
  const width = 24 + stars * 16;
  const points = Array.from({ length: stars }, (_, i) => ({
    x: Math.round(12 + i * 16 + chance(i) * 8),
    y: Math.round((i % 2 ? 8 : 30) + chance(i + 50) * 14),
  }));
  return (
    <svg className="star-path" viewBox={`0 0 ${width} 54`} width={width} height={54} aria-hidden="true">
      <polyline points={points.map(({ x, y }) => `${x},${y}`).join(" ")} pathLength={1} />
      {points.map(({ x, y }, i) => <circle key={i} cx={x} cy={y} r={i === stars - 1 ? 2.6 : 1.8} />)}
    </svg>
  );
}
