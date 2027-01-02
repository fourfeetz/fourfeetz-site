import { isNoticeRecoveryAuthorized } from "@/lib/inquiries/notice-retry";
import { recoverOwnerNotices } from "@/lib/inquiries/notify";

export const runtime = "nodejs";
export const maxDuration = 60;
const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };

export async function POST(request: Request) {
  if (!isNoticeRecoveryAuthorized(request.headers.get("authorization"), process.env.OWNER_NOTICE_RETRY_SECRET, process.env.VERCEL_ENV)) {
    return Response.json({ ok: false }, { status: 401, headers });
  }
  try {
    const result = await recoverOwnerNotices();
    return Response.json({ ok: true, ...result }, { headers });
  } catch {
    // No IDs, contact data, or provider error bodies in responses or logs.
    return Response.json({ ok: false }, { status: 503, headers });
  }
}
