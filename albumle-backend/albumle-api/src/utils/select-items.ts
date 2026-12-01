export function selectItems<T>(items: T[], n: number, date: Date = new Date()): T[] {
  const day = Math.floor(date.getTime() / 86_400_000);
  const pool = [...items];
  const count = Math.max(0, Math.min(n, pool.length));

  for (let i = 0; i < count; i++) {
    const x = Math.sin(day * 10_000 + i) * 10_000;
    const random = x - Math.floor(x);
    const j = i + Math.floor(random * (pool.length - i));
    [pool[i], pool[j]] = [pool[j]!, pool[i]!];
  }

  return pool.slice(0, count);
}
