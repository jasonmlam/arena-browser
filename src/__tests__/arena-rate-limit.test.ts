import assert from "node:assert/strict";
import { test } from "node:test";
import { retryArenaRead } from "../arena-rate-limit";

function response(status: number, headers: Record<string, string> = {}) {
  return { status, headers };
}

test("honors Retry-After and retries the same request", async () => {
  const responses = [response(429, { "Retry-After": "3" }), response(200)];
  const delays: number[] = [];
  const result = await retryArenaRead(
    async () => responses.shift()!,
    async (delay) => { delays.push(delay); },
  );
  assert.equal(result.status, 200);
  assert.deepEqual(delays, [3000]);
  assert.equal(responses.length, 0);
});

test("waits until Are.na's reset time when it is later than Retry-After", async (t) => {
  t.mock.method(Date, "now", () => 1_800_000_000_000);
  const responses = [
    response(429, {
      "Retry-After": new Date(Date.now() + 15_000).toUTCString(),
      "X-RateLimit-Reset": "1800000040",
    }),
    response(200),
  ];
  const delays: number[] = [];
  await retryArenaRead(
    async () => responses.shift()!,
    async (delay) => { delays.push(delay); },
  );
  assert.deepEqual(delays, [40_000]);
});

test("backs off and stops retrying when Are.na keeps rate limiting", async () => {
  let attempts = 0;
  const delays: number[] = [];
  const result = await retryArenaRead(
    async () => { attempts++; return response(429); },
    async (delay) => { delays.push(delay); },
  );
  assert.equal(result.status, 429);
  assert.equal(attempts, 3);
  assert.deepEqual(delays, [60_000, 60_000]);
});

test("returns other errors and rate limits that require a long wait", async () => {
  for (const initial of [response(403), response(429, { "Retry-After": "3600" })]) {
    assert.equal(
      await retryArenaRead(async () => initial, async () => assert.fail("Unexpected retry")),
      initial,
    );
  }
});
