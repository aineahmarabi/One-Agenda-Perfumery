const hits = new Map<string, number[]>();

/** Simple in-memory throttle: at most `max` attempts per 15 minutes. */
export function allow(key: string, max: number) {
  const since = Date.now() - 15 * 60_000;
  const recent = (hits.get(key) ?? []).filter((t) => t > since);
  if (recent.length >= max) return false;
  hits.set(key, [...recent, Date.now()]);
  return true;
}
