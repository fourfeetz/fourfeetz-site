import "server-only";
import { neon } from "@neondatabase/serverless";
import { requireBlogDatabaseUrl } from "@/lib/blog/database";
import { AUTOMATIC_RETRY_WINDOW_HOURS, MAX_AUTOMATIC_NOTICE_CLAIMS, MAX_RECOVERY_BATCH, sendNoticeWithRetry } from "@/lib/inquiries/notice-retry";
export type NoticeKind="question"|"inquiry";

const db=()=>neon(requireBlogDatabaseUrl());
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function ownerEmailConfigured(env:NodeJS.ProcessEnv=process.env){
  return env.COMMENT_EMAIL_MODE==="resend"&&Boolean(env.RESEND_API_KEY&&env.COMMENT_NOTIFICATION_FROM&&env.COMMENT_NOTIFICATION_TO);
}
export async function sendOwnerNotice(kind:NoticeKind,id:string,scheduled=false){
  if((kind!=="question"&&kind!=="inquiry")||!uuid.test(id)||!ownerEmailConfigured())return false;
  const sql=db();
  // Atomic claim avoids simultaneous sends; a stale attempt can be retried.
  // Scheduled recovery does not claim old/ambiguous or exhausted rows, but
  // preserves the existing explicitly initiated admin retry function.
  const rows=await sql`update site_notification_queue set state='sending',updated_at=now(),attempts=attempts+1
    where kind=${kind} and entity_id=${id}::uuid and (state in ('pending','failed') or (state='sending' and updated_at<now()-interval '5 minutes'))
    and (not ${scheduled}::boolean or (
      attempts<${MAX_AUTOMATIC_NOTICE_CLAIMS}
      and created_at>now()-${AUTOMATIC_RETRY_WINDOW_HOURS}::int*interval '1 hour'
      and updated_at<now()-interval '5 minutes'
    )) returning attempts`;
  if(!rows[0])return false;
  const claim=Number(rows[0].attempts);
  const isQuestion=kind==="question";
  const link="https://fourfeetz.com/admin/"+(isQuestion?"comments":"inquiries");
  try {
    // Only send a generic notice to the configured site owner, without
    // visitor details. Reuse exact body and idempotency key for every attempt.
    const body=JSON.stringify({
      from:process.env.COMMENT_NOTIFICATION_FROM,to:[process.env.COMMENT_NOTIFICATION_TO],
      subject:isQuestion?"[FourFeetz] 새 질문이 접수되었습니다":"[FourFeetz] 새 상담·지원 문의가 접수되었습니다",
      text:`FourFeetz에 ${isQuestion?"새 질문":"새 비공개 문의"}이 접수되었습니다. 관리자 로그인 후 확인하세요.\n${link}`
    });
    const headers={authorization:`Bearer ${process.env.RESEND_API_KEY}`,"content-type":"application/json","Idempotency-Key":`fourfeetz-${kind}-${id}`};
    const ok=await sendNoticeWithRetry(signal=>fetch("https://api.resend.com/emails",{method:"POST",headers,body,cache:"no-store",signal}));
    if(!ok)throw new Error("EMAIL_PROVIDER_REJECTED");
    await sql`update site_notification_queue set state='sent',sent_at=now(),updated_at=now()
      where kind=${kind} and entity_id=${id}::uuid and state='sending' and attempts=${claim}`;
    return true;
  } catch {
    await sql`update site_notification_queue set state='failed',updated_at=now()
      where kind=${kind} and entity_id=${id}::uuid and state='sending' and attempts=${claim}`.catch(()=>undefined);
    return false;
  }
}

export async function recoverOwnerNotices(){
  if(!ownerEmailConfigured())throw new Error("NOTICE_EMAIL_UNAVAILABLE");
  const sql=db();
  const rows=await sql`select kind,entity_id from site_notification_queue
    where state in ('pending','failed','sending') and attempts<${MAX_AUTOMATIC_NOTICE_CLAIMS}
      and created_at>now()-${AUTOMATIC_RETRY_WINDOW_HOURS}::int*interval '1 hour'
      and updated_at<now()-interval '5 minutes'
    order by updated_at asc,kind,entity_id limit ${MAX_RECOVERY_BATCH}`;
  let sent=0;
  // Serial to honor provider rate limits; each send rechecks eligibility
  // atomically in case a manual retry or another worker has won the claim.
  for(const row of rows){
    if(row.kind!=="question"&&row.kind!=="inquiry")continue;
    if(await sendOwnerNotice(row.kind,String(row.entity_id),true))sent++;
  }
  return {examined:rows.length,sent};
}

export async function listOwnerNotices(){
  const rows=await db()`select kind,entity_id,state,attempts,created_at,sent_at from site_notification_queue order by created_at desc limit 200`;
  return rows.map(row=>({kind:String(row.kind),id:String(row.entity_id),state:String(row.state),attempts:Number(row.attempts),createdAt:new Date(String(row.created_at)).toISOString(),sentAt:row.sent_at?new Date(String(row.sent_at)).toISOString():null}));
}
