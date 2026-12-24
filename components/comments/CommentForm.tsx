"use client";
import { useState } from "react";

export default function CommentForm({ articlePath }: { articlePath: string }) {
  const ko = articlePath.startsWith("/ko/");
  const mode = process.env.NEXT_PUBLIC_COMMENTS_BOT_MODE;
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const disabled = mode !== "mock" && (mode !== "turnstile" || !siteKey);
  const [nickname, setNickname] = useState("");
  const [body, setBody] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const botToken = mode === "mock" ? "preview-pass" : window.turnstile?.getResponse?.() ?? "";
    if (!botToken) {
      setMsg(ko ? "보안 확인을 완료해 주세요." : "Please complete the security check.");
      return;
    }
    setBusy(true);
    setMsg(ko ? "제출 중…" : "Submitting…");
    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ articlePath, nickname, body, botToken }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      try {
        localStorage.setItem(`fourfeetz-comment-delete-${data.comment.id}`, data.deleteToken);
      } catch {
        // The question was accepted even if this browser cannot store its deletion token.
      }
      setNickname("");
      setBody("");
      setMsg(ko ? "질문이 접수되었습니다. 운영자 확인 후 공개되며 직접 답변드립니다." : "Your question was received. It will appear after moderation, and the studio can answer it directly.");
    } catch {
      setMsg(ko ? "질문을 제출하지 못했습니다. 다시 시도해 주세요." : "Your question could not be submitted. Please try again.");
    } finally {
      setBusy(false);
      if (mode === "turnstile") {
        try { window.turnstile?.reset?.(); } catch { /* Widget may no longer be mounted. */ }
      }
    }
  }

  if (disabled) return <div className="mt-8 grid gap-2 rounded-3xl border border-[#eadfce] bg-white p-5" role="status"><strong>{ko ? "질문 접수가 현재 중단되어 있습니다." : "Questions are temporarily closed."}</strong><p className="text-sm leading-6 text-[#76685d]">{ko ? "질문 기능 준비가 완료된 뒤 다시 이용할 수 있습니다." : "Please check back once the question form is available."}</p></div>;
  return (
    <form onSubmit={submit} className="mt-8 grid gap-4 rounded-3xl border border-[#eadfce] bg-white p-5">
      <h3 className="text-xl font-black">{ko ? "질문하기" : "Ask a question"}</h3>
      <p className="text-sm leading-6 text-[#76685d]">{ko ? "질문은 운영자 승인 후 공개됩니다. 이름·연락처·주소 등 개인정보를 입력하지 마세요. 파일과 HTML은 허용되지 않습니다." : "Questions are published after review. Do not include personal or contact details. Files and HTML are not allowed."}</p>
      <input aria-label={ko ? "닉네임" : "Nickname"} placeholder={ko ? "닉네임 (40자 이하)" : "Nickname (up to 40 characters)"} value={nickname} onChange={e => setNickname(e.target.value)} maxLength={40} required className="rounded-xl border p-3" />
      <textarea aria-label={ko ? "질문 내용" : "Your question"} placeholder={ko ? "이 글에 대해 궁금한 점을 적어주세요 (2~1500자)" : "What would you like to ask? (2–1500 characters)"} value={body} onChange={e => setBody(e.target.value)} minLength={2} maxLength={1500} required className="min-h-32 rounded-xl border p-3" />
      {mode === "turnstile" ? <div id="comment-turnstile" className="cf-turnstile" data-sitekey={siteKey} /> : null}
      <button disabled={busy} className="rounded-full bg-[#6f4e37] px-6 py-3 font-black text-white">{ko ? "질문 등록" : "Submit question"}</button>
      {msg ? <p role="status" className="text-sm font-bold">{msg}</p> : null}
    </form>
  );
}

declare global {
  interface Window { turnstile?: { getResponse?: () => string; reset?: () => void } }
}
