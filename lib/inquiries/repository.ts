import "server-only";
import { neon } from "@neondatabase/serverless";
import { randomUUID } from "node:crypto";
import { requireBlogDatabaseUrl } from "@/lib/blog/database";
import { hashSecret, BlogRequestError } from "@/lib/blog/security";
import type { InquiryInput } from "./validation";

const db=()=>neon(requireBlogDatabaseUrl());
const reference=(id:string)=>"FFQ-"+id.slice(0,8).toUpperCase();
export async function createInquiry(input: InquiryInput, fingerprint: string) {
  if (!process.env.COMMENT_TOKEN_PEPPER) throw new BlogRequestError("INQUIRY_UNAVAILABLE",503);
  const sql=db(); const now=Date.now();
  // Bound storage of rate-limit hashes; this deletes only expired buckets.
  await sql`delete from site_inquiry_rate_limits where window_start<now()-interval '1 day'`;
  const bucket=hashSecret("inquiry-rate:"+fingerprint);
  const windowStart=new Date(Math.floor(now/600_000)*600_000).toISOString();
  const rate=await sql`insert into site_inquiry_rate_limits(bucket_hash,window_start,request_count) values(${bucket},${windowStart},1) on conflict(bucket_hash,window_start) do update set request_count=site_inquiry_rate_limits.request_count+1 returning request_count`;
  if (Number(rate[0]?.request_count)>6) throw new BlogRequestError("INQUIRY_RATE_LIMIT",429);
  const dedupe=hashSecret(JSON.stringify([bucket,windowStart,input]));
  const id=randomUUID();
  const rows=await sql`with inserted as (
      insert into site_inquiries(id,kind,locale,contact_name,contact,message,dedupe_hash)
      values(${id},${input.kind},${input.locale},${input.name},${input.contact},${input.message},${dedupe})
      on conflict(dedupe_hash) do nothing returning id
    ), queued as (
      insert into site_notification_queue(kind,entity_id) select 'inquiry',id from inserted on conflict do nothing returning entity_id
    ) select id from inserted`;
  if (!rows[0]) {
    const prior=await sql`select id from site_inquiries where dedupe_hash=${dedupe} limit 1`;
    if (!prior[0]) throw new BlogRequestError("INQUIRY_UNAVAILABLE",503);
    const existing=String(prior[0].id);return {id:existing,reference:reference(existing),created:false};
  }
  return {id,reference:reference(id),created:true};
}
export async function listInquiries(){
  const rows=await db()`select id,kind,locale,contact_name,contact,message,status,created_at from site_inquiries order by (status='new') desc,created_at desc limit 200`;
  return rows.map(row=>({id:String(row.id),reference:reference(String(row.id)),kind:String(row.kind),locale:String(row.locale),name:String(row.contact_name),contact:String(row.contact),message:String(row.message),status:String(row.status),createdAt:new Date(String(row.created_at)).toISOString()}));
}
export async function setInquiryStatus(id:string,status:"new"|"resolved"){
  if(!/^[0-9a-f-]{36}$/i.test(id))return false;
  const rows=await db()`update site_inquiries set status=${status},resolved_at=case when ${status}='resolved' then now() else null end where id=${id}::uuid returning id`;
  return Boolean(rows[0]);
}
export async function deleteInquiry(id:string) {
  if(!/^[0-9a-f-]{36}$/i.test(id))return false;
  const rows=await db()`with removed as (delete from site_inquiries where id=${id}::uuid returning id),
    cleanup as (delete from site_notification_queue where kind='inquiry' and entity_id in (select id from removed) returning entity_id)
    select id from removed`;
  return Boolean(rows[0]);
}
