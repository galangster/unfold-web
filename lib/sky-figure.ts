// The picture the app shows on its first run: a harp, from Psalm 33:2. The
// fifteen pictures a real series can draw stay a surprise, so none is shown here.
type Point = readonly [number, number];

const POINTS: Point[] = [[28, 66], [24, 36], [28, 6], [44, 14], [60, 8], [76, 16], [62, 34], [44, 53]];
const LINES: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [3, 7], [4, 6]];

const length = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** Gives every day a star: the longest line gets one in its middle until there are enough. Same rule as the app. */
export function planSky(days: number) {
  const points = [...POINTS];
  const lines = [...LINES];
  while (points.length < days) {
    let longest = 0;
    lines.forEach(([a, b], i) => {
      const [c, d] = lines[longest];
      if (length(points[a], points[b]) > length(points[c], points[d])) longest = i;
    });
    const [a, b] = lines[longest];
    const middle = points.push([(points[a][0] + points[b][0]) / 2, (points[a][1] + points[b][1]) / 2]) - 1;
    lines.splice(longest, 1, [a, middle], [middle, b]);
  }

  // Each new star joins one that is already lit.
  const order: number[] = [];
  const visit = (at: number) => {
    order.push(at);
    for (const [a, b] of lines) {
      const next = a === at ? b : b === at ? a : -1;
      if (next >= 0 && !order.includes(next)) visit(next);
    }
  };
  visit(0);
  const day = new Map(order.map((point, i) => [point, i]));

  return {
    stars: order.map((i) => ({ x: points[i][0], y: points[i][1] })),
    lines: lines.map(([a, b]) => {
      const [from, to] = [day.get(a)!, day.get(b)!].sort((m, n) => m - n);
      return { from, to };
    }),
  };
}
