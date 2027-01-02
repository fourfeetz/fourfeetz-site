import test from "node:test";
import assert from "node:assert/strict";
import {
  AUTOMATIC_RETRY_WINDOW_HOURS,
  MAX_AUTOMATIC_NOTICE_CLAIMS,
  MAX_RECOVERY_BATCH,
  isNoticeRecoveryAuthorized,
  sendNoticeWithRetry,
} from "../../lib/inquiries/notice-retry.ts";

const success = () => new Response(null, { status: 200 });

test("notice recovery requires a strong matching secret and production environment", () => {
  const secret = "example_0123456789-example-0123456789";
  assert.equal(isNoticeRecoveryAuthorized("Bearer " + secret, secret, "production"), true);
  for (const [authorization, configuredSecret, environment] of [
    [null, secret, "production"],
    ["Bearer " + secret, secret, "preview"],
    ["Bearer " + secret, undefined, "production"],
    ["Bearer secret", "secret", "production"],
    ["Bearer " + secret + "x", secret, "production"],
    [secret, secret, "production"],
    ["Bearer " + secret, secret, undefined],
  ] as const) {
    assert.equal(isNoticeRecoveryAuthorized(authorization, configuredSecret, environment), false);
  }
});

test("transient email failures are retried once and successful sends stop", async () => {
  for (const result of [500, 502, 503, 504, 408, 429, "network"] as const) {
    let count = 0;
    const delays: number[] = [];
    assert.equal(await sendNoticeWithRetry(async signal => {
      assert.equal(signal.aborted, false);
      if (++count === 1) {
        if (result === "network") throw new Error("network");
        return new Response(null, { status: result });
      }
      return success();
    }, async ms => { delays.push(ms); }), true);
    assert.equal(count, 2);
    assert.deepEqual(delays, [750]);
  }
  let count = 0;
  assert.equal(await sendNoticeWithRetry(async () => { count++; return success(); }, async () => { assert.fail("successful requests do not wait"); }), true);
  assert.equal(count, 1);
});

test("permanent errors and long provider cooldowns are not retried inline", async () => {
  for (const response of [
    new Response(null, { status: 400 }),
    new Response(null, { status: 401 }),
    new Response(null, { status: 409 }),
    new Response(null, { status: 429, headers: { "Retry-After": "60" } }),
    new Response(null, { status: 429, headers: { "Retry-After": "not a date" } }),
  ]) {
    let count = 0;
    assert.equal(await sendNoticeWithRetry(async () => { count++; return response; }, async () => { assert.fail("must defer to operator/queue"); }), false);
    assert.equal(count, 1);
  }
});

test("short retry-after is honored and a persistent transient error is bounded", async () => {
  let count = 0;
  const delays: number[] = [];
  assert.equal(await sendNoticeWithRetry(async () => {
    count++;
    return new Response(null, { status: 503, headers: { "Retry-After": "2" } });
  }, async ms => { delays.push(ms); }), false);
  assert.equal(count, 2);
  assert.deepEqual(delays, [2000]);
  // Resend's reported idempotency-key lifetime is 24h. Leave margin and keep
  // each scheduled invocation and each notification's claim count bounded.
  assert.ok(AUTOMATIC_RETRY_WINDOW_HOURS < 24);
  assert.ok(MAX_AUTOMATIC_NOTICE_CLAIMS <= 3);
  assert.ok(MAX_RECOVERY_BATCH <= 3);
});
