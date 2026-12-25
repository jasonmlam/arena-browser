const MAX_RETRIES = 2;
const MAX_RETRY_DELAY = 120_000;
const DEFAULT_RETRY_DELAY = 60_000;

function retryDelay(headers: Record<string, string>, now: number): number {
  const values = new Map(
    Object.entries(headers).map(([name, value]) => [name.toLowerCase(), value.trim()]),
  );
  const retryAfter = values.get("retry-after") ?? "";
  const retryAfterDelay = /^\d+$/.test(retryAfter)
    ? Number(retryAfter) * 1000
    : Date.parse(retryAfter) - now;
  const reset = values.get("x-ratelimit-reset") ?? "";
  const resetDelay = /^\d+$/.test(reset) ? Number(reset) * 1000 - now : NaN;
  const delays = [retryAfterDelay, resetDelay].filter((delay) => delay >= 0);
  return delays.length ? Math.max(1000, ...delays) : DEFAULT_RETRY_DELAY;
}

export async function retryArenaRead<T extends { status: number; headers: Record<string, string> }>(
  request: () => Promise<T>,
  wait: (ms: number) => Promise<void> = (ms) =>
    new Promise((resolve) => window.setTimeout(resolve, ms)),
): Promise<T> {
  let response = await request();
  for (let retries = 0; response.status === 429 && retries < MAX_RETRIES; retries++) {
    const delay = retryDelay(response.headers, Date.now());
    if (delay > MAX_RETRY_DELAY) break;
    await wait(delay);
    response = await request();
  }
  return response;
}
