import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth,isAdminEmail } from "@/auth";
import { requireAdmin } from "@/lib/blog/security";
import { deleteInquiry,listInquiries,setInquiryStatus } from "@/lib/inquiries/repository";

export const dynamic="force-dynamic";
const kindLabels:Record<string,string>={quote:"제작 상담",memorial:"추모영상 상담",support:"스토어 지원"};
async function update(form:FormData){"use server";await requireAdmin();const id=String(form.get("id")??"");const status=form.get("status");if(status==="new"||status==="resolved")await setInquiryStatus(id,status);revalidatePath("/admin/inquiries")}
async function remove(form:FormData){"use server";await requireAdmin();if(form.get("confirm")==="yes")await deleteInquiry(String(form.get("id")??""));revalidatePath("/admin/inquiries")}
export default async function Page(){
 const session=await auth();if(!isAdminEmail(session?.user?.email))redirect("/admin/login");
 const rows=await listInquiries().catch(()=>null);
 return <main className="mx-auto max-w-5xl px-5 py-12">
 <nav className="flex flex-wrap gap-4 font-bold text-[#6f4e37]"><Link href="/admin/insights">← 글 관리</Link><Link href="/admin/comments">질문·답변 관리</Link><Link href="/admin/notifications">메일 알림 관리</Link></nav>
 <h1 className="mt-4 text-4xl font-black">비공개 문의 관리</h1><p className="mt-4 text-[#76685d]">사이트로 직접 접수된 제작 상담·추모영상·스토어 문의입니다. 고객 정보는 공개되지 않습니다. 일반 이메일 또는 전화로 직접 답변한 뒤 처리 완료로 표시하세요.</p>
 {rows===null?<p className="mt-6 rounded-xl bg-amber-50 p-5">문의 저장소에 연결할 수 없습니다. 운영 설정을 확인하세요.</p>:rows.length===0?<p className="mt-8 rounded-2xl bg-white p-6">접수된 문의가 없습니다.</p>:<div className="mt-8 space-y-4">{rows.map(row=><article key={row.id} className="rounded-2xl border border-[#eadfce] bg-white p-6">
 <div className="flex flex-wrap items-center justify-between gap-3"><span className="font-black">{kindLabels[row.kind]??row.kind} · {row.locale.toUpperCase()} · {row.status==="new"?"미처리":"처리 완료"}</span><span className="text-xs font-bold">{row.reference} · {new Date(row.createdAt).toLocaleString("ko-KR",{timeZone:"Asia/Seoul"})}</span></div>
 <p className="mt-3 break-all font-bold">{row.name||"이름 미입력"} · {row.contact}</p><p className="mt-4 whitespace-pre-wrap break-words">{row.message}</p>
 <div className="mt-5 flex flex-wrap gap-4"><form action={update}><input type="hidden" name="id" value={row.id}/><input type="hidden" name="status" value={row.status==="new"?"resolved":"new"}/><button className="rounded-full border px-5 py-2 font-bold">{row.status==="new"?"처리 완료":"미처리로 변경"}</button></form>
 <form action={remove} className="flex flex-wrap items-center gap-2"><input type="hidden" name="id" value={row.id}/><label className="text-sm"><input type="checkbox" name="confirm" value="yes" required/> 삭제 확인</label><button className="rounded-full border border-red-600 px-4 py-2 text-red-700">삭제</button></form></div>
 </article>)}</div>}
 </main>
}
