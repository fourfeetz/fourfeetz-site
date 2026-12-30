import "server-only";
import { neon } from "@neondatabase/serverless";
import { requireBlogDatabaseUrl } from "@/lib/blog/database";
export type NoticeKind="question"|"inquiry";

const db=()=>neon(requireBlogDatabaseUrl());
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function ownerEmailConfigured(env:NodeJS.ProcessEnv=process.env){
  return env.COMMENT_EMAIL_MODE==="resend"&&Boolean(env.RESEND_API_KEY&&env.COMMENT_NOTIFICATION_FROM&&env.COMMENT_NOTIFICATION_TO);
}
export async function sendOwnerNotice(kind:NoticeKind,id:string){
  if(!uuid.test(id)||!ownerEmailConfigured())return false;
  const sql=db();
  // Claim a single notification to avoid simultaneous sends; permit a stale
  // processing attempt to be retried. No visitor details are sent to email.
  const rows=await sql`update site_notification_queue set state='sending',updated_at=now(),attempts=attempts+1
    where kind=${kind} and entity_id=${id}::uuid and (state in ('pending','failed') or (state='sending' and updated_at<now()-interval '5 minutes')) returning entity_id`;
  if(!rows[0])return false;
  const isQuestion=kind==="question";
  const link="https://fourfeetz.com/admin/"+(isQuestion?"comments":"inquiries");
  try {
    const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{authorization:`Bearer ${process.env.RESEND_API_KEY}`,"content-type":"application/json","Idempotency-Key":`fourfeetz-${kind}-${id}`},body:JSON.stringify({
      from:process.env.COMMENT_NOTIFICATION_FROM,to:[process.env.COMMENT_NOTIFICATION_TO],
      subject:isQuestion?"[FourFeetz] 새 질문이 접수되었습니다":"[FourFeetz] 새 상담·지원 문의가 접수되었습니다",
      text:`FourFeetz에 ${isQuestion?"새 질문":"새 비공개 문의"}이 접수되었습니다. 관리자 로그인 후 확인하세요.\n${link}`
    }),cache:"no-store",signal:AbortSignal.timeout(12_000)});
    if(!response.ok)throw new Error("EMAIL_PROVIDER_REJECTED");
    await sql`update site_notification_queue set state='sent',sent_at=now(),updated_at=now() where kind=${kind} and entity_id=${id}::uuid`;
    return true;
  } catch {
    await sql`update site_notification_queue set state='failed',updated_at=now() where kind=${kind} and entity_id=${id}::uuid`.catch(()=>undefined);
    return false;
  }
}
export async function listOwnerNotices(){
  const rows=await db()`select kind,entity_id,state,attempts,created_at,sent_at from site_notification_queue order by created_at desc limit 200`;
  return rows.map(row=>({kind:String(row.kind),id:String(row.entity_id),state:String(row.state),attempts:Number(row.attempts),createdAt:new Date(String(row.created_at)).toISOString(),sentAt:row.sent_at?new Date(String(row.sent_at)).toISOString():null}));
}
