import { getQuestionSettings } from "@/lib/comments/settings";
import { listApprovedComments } from "@/lib/comments/repository";
import CommentDeleteButton from "./CommentDeleteButton";
import CommentForm from "./CommentForm";

export default async function CommentsGate({ path }: { path: string }) {
  const settings = await getQuestionSettings(path);
  if (!settings) return null;
  const ko = path.startsWith("/ko/");
  if (!settings.enabled) return settings.cms ? <section className="mx-auto max-w-3xl px-6 pb-16"><p className="rounded-2xl bg-[#f2e8dc] p-5 font-bold">{ko ? "이 글의 질문 접수가 중단되었습니다." : "Questions are closed for this article."}</p></section> : null;
  const comments = await listApprovedComments(path);
  const questions = comments.filter((comment) => !comment.parentId);
  return (
    <section className="mx-auto max-w-3xl px-6 pb-20" aria-label={ko ? "질문과 답변" : "Questions and answers"}>
      <h2 className="text-3xl font-black">{ko ? "질문과 답변" : "Questions & answers"} <span className="text-xl text-[#76685d]">{questions.length}</span></h2>
      <p className="mt-3 leading-7 text-[#76685d]">{ko ? "이 글에 대해 궁금한 점이 있으신가요? 질문을 남기시면 FourFeetz 운영자가 직접 답변합니다." : "Have a question about this article? Ask FourFeetz Studios directly."}</p>
      <div className="mt-6 space-y-4">
        {questions.map((question) => (
          <article key={question.id} className="rounded-2xl border border-[#eadfce] bg-white p-5">
            <div className="flex items-center gap-2 font-black"><span className="rounded-full bg-[#f2e8dc] px-2 py-1 text-xs">Q</span>{question.nickname}</div>
            <p className="mt-3 whitespace-pre-wrap leading-7">{question.body}</p>
            <CommentDeleteButton id={question.id} ko={ko} />
            {comments.filter((answer) => answer.parentId === question.id && answer.isAdminReply).map((answer) => (
              <div key={answer.id} className="ml-4 mt-4 border-l-2 border-[#d8c3ad] pl-4">
                <p className="font-black"><span className="mr-2 rounded-full bg-[#6f4e37] px-2 py-1 text-xs text-white">A</span>{ko ? "FourFeetz 운영자 답변" : "FourFeetz Studios answer"}</p>
                <p className="mt-2 whitespace-pre-wrap">{answer.body}</p>
              </div>
            ))}
          </article>
        ))}
        {questions.length === 0 ? <p className="text-sm text-[#76685d]">{ko ? "아직 등록된 질문이 없습니다." : "No questions yet."}</p> : null}
      </div>
      <CommentForm articlePath={path} />
    </section>
  );
}
