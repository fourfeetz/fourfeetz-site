"use client";
import { useState } from "react";

type Row = { id: string; article_path: string; nickname: string; body: string; status: string; is_admin_reply: boolean; created_at: string };
const statusLabels: Record<string, string> = { pending: "승인 대기", approved: "공개", hidden: "숨김", spam: "스팸" };

export default function ModerationList({ initial }: { initial: Row[] }) {
  const [rows, setRows] = useState(initial);
  const [msg, setMsg] = useState("");
  const [answerFor, setAnswerFor] = useState<string | null>(null);
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);

  async function action(id: string, name: string, body?: string) {
    setBusy(true);
    try {
      const response = await fetch(`/api/admin/comments/${id}`, {
        method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: name, body }),
      });
      const data = await response.json();
      if (!response.ok || data.ok === false) throw new Error(data.error ?? "NOT_FOUND");
      if (name === "reply") {
        location.reload();
        return;
      }
      setMsg("처리했습니다.");
      if (name === "delete") location.reload();
      else if (["approved", "hidden", "spam"].includes(name)) setRows(v => v.map(x => x.id === id ? {...x, status: name} : x));
    } catch {
      setMsg("처리하지 못했습니다. 다시 시도해 주세요.");
    } finally {
      setBusy(false);
    }
  }

  return <div className="mt-8">
    <p role="status" className="font-bold">{msg}</p>
    {rows.length === 0 ? <p className="mt-4 text-[#76685d]">접수된 질문이 없습니다.</p> : null}
    <div className="mt-4 space-y-4">{rows.map(row => (
      <article key={row.id} className="rounded-2xl border border-[#eadfce] bg-white p-5">
        <div className="flex flex-wrap justify-between gap-2">
          <p className="font-black">{row.is_admin_reply ? "A · 운영자 답변" : `Q · ${row.nickname}`}</p>
          <p className="text-sm font-bold">{statusLabels[row.status] ?? row.status} · {row.article_path}</p>
        </div>
        <p className="mt-3 whitespace-pre-wrap leading-7">{row.body}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button disabled={busy} onClick={() => void action(row.id, "approved")} className="rounded-full bg-green-700 px-4 py-2 text-sm font-black text-white">승인</button>
          <button disabled={busy} onClick={() => void action(row.id, "hidden")} className="rounded-full border px-4 py-2 text-sm font-black">숨김</button>
          <button disabled={busy} onClick={() => void action(row.id, "spam")} className="rounded-full border px-4 py-2 text-sm font-black">스팸</button>
          <button disabled={busy} onClick={() => confirm("질문과 답변을 삭제할까요?") && void action(row.id, "delete")} className="rounded-full border border-red-300 px-4 py-2 text-sm font-black text-red-700">삭제</button>
          {!row.is_admin_reply ? <button disabled={busy} onClick={() => {setAnswerFor(row.id); setAnswer("");}} className="rounded-full border border-[#6f4e37] px-4 py-2 text-sm font-black">답변 작성</button> : null}
        </div>
        {answerFor === row.id ? (
          <form className="mt-4 grid gap-3" onSubmit={e => {e.preventDefault(); void action(row.id, "reply", answer.trim());}}>
            <label className="font-black" htmlFor={`answer-${row.id}`}>운영자 답변</label>
            <textarea id={`answer-${row.id}`} className="min-h-32 rounded-xl border p-3" value={answer} onChange={e => setAnswer(e.target.value)} required minLength={2} maxLength={1500} />
            <p className="text-sm text-[#76685d]">{row.status === "approved" ? "저장하면 공개된 질문 아래에 답변이 표시됩니다." : "답변을 저장한 후 질문을 승인하면 함께 공개됩니다."}</p>
            <div className="flex gap-2">
              <button disabled={busy || answer.trim().length < 2} className="rounded-full bg-[#6f4e37] px-4 py-2 font-black text-white">답변 저장</button>
              <button type="button" disabled={busy} onClick={() => {setAnswerFor(null); setAnswer("");}} className="rounded-full border px-4 py-2 font-bold">취소</button>
            </div>
          </form>
        ) : null}
      </article>
    ))}</div>
  </div>;
}
