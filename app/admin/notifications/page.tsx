import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth,isAdminEmail } from "@/auth";
import { requireAdmin } from "@/lib/blog/security";
import { listOwnerNotices,ownerEmailConfigured,sendOwnerNotice } from "@/lib/inquiries/notify";
export const dynamic="force-dynamic";
async function retry(form:FormData){"use server";await requireAdmin();const kind=form.get("kind");if(kind==="question"||kind==="inquiry")await sendOwnerNotice(kind,String(form.get("id")??""));revalidatePath("/admin/notifications")}
export default async function Page(){
 const session=await auth();if(!isAdminEmail(session?.user?.email))redirect("/admin/login");
 const ready=ownerEmailConfigured();const rows=await listOwnerNotices().catch(()=>null);const labels:Record<string,string>={pending:"대기",sending:"발송 중",sent:"발송 요청 성공",failed:"발송 실패"};
 return <main className="mx-auto max-w-5xl px-5 py-12">
 <nav className="flex flex-wrap gap-4 font-bold text-[#6f4e37]"><Link href="/admin/insights">← 글 관리</Link><Link href="/admin/comments">질문·답변 관리</Link><Link href="/admin/inquiries">비공개 문의 관리</Link></nav>
 <h1 className="mt-4 text-4xl font-black">메일 알림 관리</h1><p className="mt-4 text-[#76685d]">새 질문·문의 접수 알림의 발송 상태입니다. 메시지 원문이나 연락처는 알림 메일에 포함하지 않습니다. 발송 요청 성공은 메일 제공업체가 요청을 수락했다는 뜻입니다.</p>
 <p className={`mt-5 rounded-xl p-5 font-bold ${ready?"bg-green-50":"bg-amber-50"}`}>{ready?"메일 발송 서비스 설정됨":"메일 발송 서비스 미연결 · 질문과 문의는 관리자 화면에 보존됩니다."}</p>
 {rows===null?<p className="mt-5">알림 저장소를 확인할 수 없습니다.</p>:rows.length===0?<p className="mt-5 rounded-xl bg-white p-5">아직 새 알림이 없습니다.</p>:<div className="mt-6 space-y-3">{rows.map(row=><article key={row.kind+row.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-5"><div><p className="font-bold">{row.kind==="question"?"질문":"비공개 문의"} · {labels[row.state]??row.state}</p><p className="mt-1 text-xs">{new Date(row.createdAt).toLocaleString("ko-KR",{timeZone:"Asia/Seoul"})} · 시도 {row.attempts}회</p></div>{ready&&row.state!=="sent"?<form action={retry}><input type="hidden" name="kind" value={row.kind}/><input type="hidden" name="id" value={row.id}/><button className="rounded-full border px-4 py-2 font-bold">알림 재시도</button></form>:null}</article>)}</div>}
 </main>
}
