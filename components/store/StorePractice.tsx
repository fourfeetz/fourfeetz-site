import Image from "next/image";
import Link from "next/link";
import type { StoreLanguage } from "@/lib/store";

const practicePrompt = "Keep the pet's face, fur markings and body proportions consistent with the reference photo. In a quiet room, the pet gently turns its head toward a window, then pauses. Subtle breathing, soft daylight, fixed eye-level camera, one small natural movement, stable background, no text or logo.";

export default function StorePractice({ language, creator = false }: { language: StoreLanguage; creator?: boolean }) {
  const ko = language === "ko";
  const prefix = ko ? "/ko" : "";
  const steps = ko ? [
    ["01 · 사진", "사용 권한이 있는 반려동물 사진 한 장을 준비합니다. 얼굴과 털 무늬가 잘 보이는 사진이 좋습니다."],
    ["02 · 생성", "이미지→영상 도구에 사진과 아래 프롬프트를 입력합니다. 9:16, 5~8초, 정지 카메라를 출발점으로 사용하세요."],
    ["03 · 검수", "눈·귀·다리와 털 무늬를 첫 프레임과 비교합니다. 동작이 어색하면 고개 움직임을 더 작게 줄여 다시 시도합니다."],
  ] : [
    ["01 · Reference", "Choose a pet photo you have permission to use, with the face and fur markings clearly visible."],
    ["02 · Generate", "Use an image-to-video tool with the photo and prompt below. Start with 9:16, 5–8 seconds and a fixed camera."],
    ["03 · Review", "Compare the eyes, ears, legs and markings against the first frame. If motion looks wrong, retry with a smaller head turn."],
  ];
  return <section id="practice" className="border-y border-[#eadfce] bg-[#fffdf8] px-5 py-14 sm:px-6"><div className="mx-auto max-w-6xl">
    <p className="text-xs font-black uppercase tracking-[0.2em] text-[#a67c52]">{creator ? "Studio case study" : "Free practice"}</p>
    <h2 className="mt-3 text-3xl font-black tracking-tight text-[#2b2119]">{creator ? (ko ? "완성 영상으로 배우는 멀티컷 제작" : "Learn multi-shot production from a finished film") : (ko ? "사진 한 장으로 첫 쇼츠 만들어 보기" : "Try your first short from one pet photo")}</h2>
    {creator ? <div className="mt-7 grid gap-6 md:grid-cols-[0.65fr_1fr]">
      <Link href={prefix + "/services/pet-mind/ep6"} className="relative mx-auto aspect-[9/16] w-full max-w-xs overflow-hidden rounded-3xl bg-[#f2e8dc]"><Image src={ko ? "/pet-mind/ko6.webp" : "/pet-mind/en6.webp"} alt={ko ? "멍냥마음 EP.006 루루" : "Pet Mind EP.006 Lulu"} fill sizes="320px" className="object-contain" /><span className="absolute inset-x-3 bottom-3 rounded-xl bg-black/80 p-3 text-center font-bold text-white">{ko ? "완성 영상 보기 ▶" : "Watch the finished film ▶"}</span></Link>
      <div className="space-y-4 leading-7 text-[#76685d]">
        <p>{ko ? "멍냥마음 EP.006 제작에서는 1~4번째 장면을 유지하고, 중복된 손이 나타난 5번째 장면만 HappyWan으로 다시 만들었습니다. 이는 실제 포피츠 제작 기록입니다." : "In Pet Mind EP.006, FourFeetz kept shots 1–4 and regenerated shot 5 in HappyWan to correct a duplicate hand. This is a real studio production record."}</p>
        <ul className="list-disc space-y-2 pl-5"><li>{ko ? "장면별로 하나의 행동을 정하고 여러 컷을 연결합니다." : "Assign one action to each shot and join the clips."}</li><li>{ko ? "같은 사진·털 무늬·배경의 기준을 유지하고 컷 사이를 비교합니다." : "Keep reference, markings and setting consistent, then compare cuts."}</li><li>{ko ? "오류가 있는 컷만 수정해 재생성 범위를 줄입니다." : "Repair the failed shot instead of regenerating the whole sequence."}</li></ul>
        <Link href={prefix + "/insights/pet-mind-sweater-retake"} className="inline-block font-black text-[#6f4e37] underline underline-offset-4">{ko ? "실제 제작 과정 자세히 보기 →" : "Read the production notes →"}</Link>
        <p className="rounded-xl border border-[#eadfce] bg-white p-4 text-sm">{ko ? "이 영상은 크리에이터 팩 프롬프트로 만들어진 것으로 검증된 결과가 아닙니다. 제작 사례를 통해 작업 방향을 설명하며, 개별 모델의 상품 호환성은 아직 검증되지 않았습니다." : "This film is a studio example, not a verified result of the Creator Pack prompts. Product-specific model compatibility has not yet been verified."}</p>
      </div>
    </div> : <div className="mt-6 grid gap-6 lg:grid-cols-2">
      <div><video controls playsInline preload="none" poster="/images/shorts/cozy-retriever-kitten/cozy-retriever-kitten-poster.png" className="mx-auto max-h-[420px] w-full rounded-2xl bg-black" src="/videos/shorts/cozy-retriever-kitten/cozy-retriever-kitten-sleep-short.mp4" /><p className="mt-3 text-sm leading-6 text-[#76685d]">{ko ? "포피츠 기존 제작 영상: 이런 잔잔한 움직임을 연습할 수 있습니다. 아래 프롬프트의 검증된 생성 결과는 아닙니다." : "Existing FourFeetz studio film illustrating gentle motion. It is not a verified output of the practice prompt below."}</p></div>
      <div><ol className="space-y-3">{steps.map(([head, body]) => <li key={head} className="rounded-xl border border-[#eadfce] bg-white p-4"><strong className="text-[#2b2119]">{head}</strong><p className="mt-1 text-sm leading-6 text-[#76685d]">{body}</p></li>)}</ol><p className="mt-5 text-sm font-black text-[#2b2119]">{ko ? "무료 연습 프롬프트 (복사해 사용)" : "Free practice prompt (copy and customize)"}</p><p className="mt-2 select-all break-words rounded-xl bg-[#f2e8dc] p-4 text-sm leading-6 text-[#2b2119]">{practicePrompt}</p><p className="mt-3 text-xs leading-5 text-[#76685d]">{ko ? "권장 설정은 예시입니다. 모델별 동작과 품질은 다르며, 외부 생성료는 별도입니다." : "Suggested settings are examples, not tested guarantees. External generation fees are separate."}</p></div>
    </div>}
  </div></section>;
}
