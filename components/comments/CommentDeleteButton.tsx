"use client";
export default function CommentDeleteButton({id, ko}: {id: string; ko: boolean}) {
  return <button className="mt-3 text-xs font-bold text-red-700 underline" onClick={async () => {
    const token = localStorage.getItem(`fourfeetz-comment-delete-${id}`);
    if (!token) { alert(ko ? "이 브라우저에 해당 질문의 삭제 토큰이 없습니다." : "This browser has no deletion token for this question."); return; }
    if (!confirm(ko ? "내 질문을 삭제할까요?" : "Delete your question?")) return;
    const response = await fetch(`/api/comments/${id}`, {method: "DELETE", headers: {"content-type": "application/json"}, body: JSON.stringify({token})});
    if (response.ok) { localStorage.removeItem(`fourfeetz-comment-delete-${id}`); location.reload(); }
    else alert(ko ? "삭제하지 못했습니다. 관리 토큰을 확인해 주세요." : "Could not delete the question. Check your deletion token.");
  }}>{ko ? "내 질문 삭제" : "Delete my question"}</button>;
}
