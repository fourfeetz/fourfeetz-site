import { createHash, timingSafeEqual } from "node:crypto";

// Each queue claim may make at most two short HTTP requests. Both use the same
// provider idempotency key. The queue worker additionally limits claim count.
const MAX_INLINE_ATTEMPTS = 2;
const MAX_INLINE_DELAY_MS = 2_000;
const HTTP_RETRY_TIMEOUT_MS = 7_000;
export const MAX_AUTOMATIC_NOTICE_CLAIMS = 3;
export const MAX_RECOVERY_BATCH = 3;
// Resend stores idempotency keys for 24 hours. Keep a margin for execution
// time and clock differences; old ambiguous failures need operator review.
export const AUTOMATIC_RETRY_WINDOW_HOURS = 23;

export function validNoticeRetrySecret(secret: string | undefined): secret is string {
  return typeof secret === "string" && /^[A-Za-z0-9_-]{32,}$/.test(secret);
}

export function isNoticeRecoveryAuthorized(
  authorization: string | null,
  secret: string | undefined,
  environment: string | undefined,
): boolean {
  if (environment !== "production" || !validNoticeRetrySecret(secret) || !authorization) return false;
  const expected = createHash("sha256").update(`Bearer ${secret}`).digest();
  const actual = createHash("sha256").update(authorization).digest();
  return timingSafeEqual(expected, actual);
}

function retryDelay(response: Response | undefined, now: number): number | null {
  if (!response) return 750; // network or request timeout
  if (![408, 429, 500, 502, 503, 504].includes(response.status)) return null;

  const retryAfter = response.headers.get("retry-after");
  if (retryAfter === null) return 750;
  const seconds = Number(retryAfter);
  const delay = /^\d+(?:\.\d+)?$/.test(retryAfter)
    ? seconds * 1000
    : Math.max(0, Date.parse(retryAfter) - now);
  // A long provider cooldown (including quota exhaustion) belongs in the
  // queue; do not keep a request open or retry ahead of the provider.
  if (!Number.isFinite(delay) || delay > MAX_INLINE_DELAY_MS) return null;
  return Math.max(250, delay);
}

export async function sendNoticeWithRetry(
  send: (signal: AbortSignal) => Promise<Response>,
  wait: (ms: number) => Promise<void> = ms => new Promise(resolve => setTimeout(resolve, ms)),
): Promise<boolean> {
  for (let attempt = 1; attempt <= MAX_INLINE_ATTEMPTS; attempt++) {
    let response: Response | undefined;
    try {
      response = await send(AbortSignal.timeout(HTTP_RETRY_TIMEOUT_MS));
      if (response.ok) return true;
    } catch {
      // Network errors and timeout may be ambiguous. The caller reuses an
      // identical idempotency key and payload for the same queue claim.
    }
    if (attempt === MAX_INLINE_ATTEMPTS) return false;
    const delay = retryDelay(response, Date.now());
    if (delay === null) return false;
    await wait(delay);
  }
  return false;
}
