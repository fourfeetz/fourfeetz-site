import { auth, isAdminEmail } from "../../../auth";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const base = "https://api.github.com/repos/fourfeetz/pet-mind-automation";
const github = "https://github.com/fourfeetz/pet-mind-automation";
type Run = { id: number; name: string; status: string; conclusion: string | null; updated_at: string };
type Issue = { number: number; title: string; state: string; updated_at: string; pull_request?: unknown };
async function read<T>(path: string): Promise<T | null> {
  const token = process.env.PET_MIND_GITHUB_READ_TOKEN;
  if (!token) return null;
  try {
    const response = await fetch(base + path, { headers: { Authorization: "Bearer " + token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" }, cache: "no-store", redirect: "error", signal: AbortSignal.timeout(8000) });
    if (!response.ok) return null;
    return await response.json() as T;
  } catch { return null; }
}

export default async function PetMindDashboard() {
  const session = await auth();
  if (!isAdminEmail(session?.user?.email)) redirect("/admin/login");
  const [runs, issues, pulls] = await Promise.all([
    read<{ workflow_runs: Run[] }>("/actions/runs?per_page=10"),
    read<Issue[]>("/issues?state=open&per_page=20"),
    read<Issue[]>("/pulls?state=open&per_page=20"),
  ]);
  const connected = runs !== null && issues !== null && pulls !== null;
  return <main className="mx-auto max-w-5xl space-y-6 p-5 text-stone-900">
    <header><p className="text-sm text-stone-600">FourFeetz 관리자 · 비공개</p><h1 className="text-3xl font-bold">멍냥 마음 제작 현황</h1><p className="mt-2">EP001 · 실제 GitHub 기록 기반</p><p className="text-sm">조회 시각: {new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" })}</p><a className="underline" href="/admin/pet-mind">새로고침</a></header>
    <section className="rounded-xl bg-white p-5"><h2 className="text-xl font-semibold">연결 상태</h2><p>{connected ? "GitHub 조회 성공" : "일부 또는 전체 GitHub 데이터 조회 불가"}</p><p className="text-sm">실행 기록이 없거나 조회에 실패하면 제작 완료로 판단하지 않습니다. ChatGPT 및 Codex의 내부 실행 상태와 실제 크레딧은 이 페이지에서 확인되지 않습니다.</p></section>
    <section className="rounded-xl bg-white p-5"><h2 className="text-xl font-semibold">최근 자동 실행</h2>{runs?.workflow_runs?.length ? runs.workflow_runs.map(r => <div key={r.id} className="border-b py-3"><a className="font-medium underline" href={github + "/actions/runs/" + r.id}>{r.name}</a><p>{r.status} · {r.conclusion ?? "결과 대기"}</p><p className="text-sm">{r.updated_at}</p></div>) : <p>확인 가능한 기록 없음</p>}</section>
    <section className="rounded-xl bg-white p-5"><h2 className="text-xl font-semibold">열린 작업</h2>{issues?.filter(i => !i.pull_request).map(i => <p key={i.number} className="py-2"><a className="underline" href={github + "/issues/" + i.number}>#{i.number} {i.title}</a> · {i.updated_at}</p>)}{issues === null && <p>조회 불가</p>}</section>
    <section className="rounded-xl bg-white p-5"><h2 className="text-xl font-semibold">개발 PR</h2>{pulls?.map(i => <p key={i.number} className="py-2"><a className="underline" href={github + "/pull/" + i.number}>#{i.number} {i.title}</a> · {i.updated_at}</p>)}{pulls === null && <p>조회 불가</p>}</section>
    <section className="rounded-xl bg-white p-5"><h2 className="text-xl font-semibold">제작 파일 및 상세 기록</h2><div className="flex flex-wrap gap-4"><a className="underline" href={github + "/actions"}>Actions</a><a className="underline" href={github + "/issues"}>Issues</a><a className="underline" href="https://drive.google.com/drive/folders/1sHjLV04-tw2aMxEgubjVf0C3GUp433ym">비공개 Drive</a></div></section>
  </main>;
}
