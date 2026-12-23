const MAX = 5;
const WINDOW_MS = 10 * 60 * 1000;
const sends = new Map<string, number[]>();

/** Allows five sends per address every ten minutes.
 *  shortcut: counted per running server, so a large attack can get past it. Add a Vercel Firewall rate limit if that happens. */
export function allowSend(ip: string, now: number) {
  for (const [key, times] of sends) {
    const recent = times.filter((t) => now - t < WINDOW_MS);
    if (recent.length) sends.set(key, recent);
    else sends.delete(key);
  }
  const times = sends.get(ip) ?? [];
  if (times.length >= MAX) return false;
  sends.set(ip, [...times, now]);
  return true;
}
