/** Small deterministic PRNG so "random" decoration renders the same on server and client. */
export function prng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 10000) / 10000;
  };
}

/** A clip-path polygon with ragged, torn-paper edges. */
export function tornEdges(seed: number, jag = 1.4, steps = 18) {
  const rand = prng(seed);
  const pts: string[] = [];
  const j = () => rand() * jag;
  const f = (n: number) => n.toFixed(2);
  for (let i = 0; i <= steps; i++)
    pts.push(`${f((i / steps) * 100)}% ${f(j())}%`);
  for (let i = 1; i <= steps; i++)
    pts.push(`${f(100 - j() * 0.6)}% ${f((i / steps) * 100)}%`);
  for (let i = steps - 1; i >= 0; i--)
    pts.push(`${f((i / steps) * 100)}% ${f(100 - j())}%`);
  for (let i = steps - 1; i >= 1; i--)
    pts.push(`${f(j() * 0.6)}% ${f((i / steps) * 100)}%`);
  return `polygon(${pts.join(", ")})`;
}
