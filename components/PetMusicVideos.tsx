"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, ArrowUpRight } from "lucide-react";
import { useState } from "react";

const video = "kLYmyhk_8Ug";

export default function PetMusicVideos({ lang }: { lang: "ko" | "en" }) {
  const ko = lang === "ko";
  const [playing, setPlaying] = useState(false);
  const song = ko ? "겨울나기" : "Wintering";
  return (
    <main className="bg-[#fbf7f0] text-[#38271d]">
      <div className="mx-auto max-w-5xl px-5 py-7 md:py-12">
        <Link href={(ko ? "/ko" : "") + "/services/personal-pet-video"} className="text-sm font-bold text-[#805532] hover:underline">← My Pet Story</Link>
        <h1 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl">{ko ? "멍냥뮤비" : "Pet Music Videos"}</h1>
        <p className="mt-3 text-[#705849]">{ko ? "노래 한 곡에 담은 강아지와 고양이의 이야기" : "Stories of dogs and cats, one song at a time."}</p>
        <article className="mt-7 grid items-center gap-7 rounded-3xl bg-gradient-to-br from-[#493426] to-[#201c1a] p-5 text-[#fff7e9] md:grid-cols-[340px_1fr] md:gap-12 md:p-10">
          <div className="relative mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-2xl bg-black shadow-xl">
            {playing ? (
              <iframe className="absolute inset-0 size-full" title={song + " | M.C THE MAX"}
                src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1&playsinline=1&rel=0`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            ) : (
              <button type="button" onClick={() => setPlaying(true)} aria-label={ko ? "겨울나기 재생" : "Play Wintering"}
                className="group absolute inset-0 cursor-pointer focus-visible:outline-4 focus-visible:-outline-offset-4">
                <Image src="/pet-mv/wintering.webp" alt="" fill sizes="(max-width: 420px) 82vw, 340px" className="object-cover" />
                <span className="absolute bottom-[17%] left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-full border border-white/60 bg-black/55 text-white transition group-hover:bg-black/80">
                  <Play fill="currentColor" aria-hidden="true" />
                </span>
              </button>
            )}
          </div>
          <div className="pb-3">
            <p className="text-xs font-bold tracking-widest text-[#e8c59c]">FOURFEETZ MUSIC VIDEOS · EP.001</p>
            <h2 className="mt-5 text-4xl font-bold md:text-5xl">{song}</h2>
            <p className="mt-3 tracking-widest">M.C THE MAX</p>
            <p className="my-7 max-w-sm text-lg leading-relaxed text-[#f0dfcd] [word-break:keep-all]">
              {ko ? "눈밭에서 늘 내게 먼저 달려오던 너. 주둥이에 하얗게 털이 센 올겨울엔 내가 네 곁으로 갈게." : "You always ran to me across the snow. Now that your muzzle has turned white, this winter it’s my turn to come to you."}
            </p>
            <a href={`https://www.youtube.com/shorts/${video}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#fff4e4] px-5 py-3 text-sm font-bold text-[#39291f] hover:bg-white">
              {ko ? "유튜브에서 보기" : "Watch on YouTube"} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </article>
        <section className="mt-10 rounded-3xl border border-[#eadfce] bg-white p-6 md:p-9">
          <p className="text-xs font-black tracking-[.18em] text-[#8b6044]">FOURFEETZ · VISUAL STORYBOARD</p>
          <h2 className="mt-3 text-2xl font-black">{ko ? "반려동물 이야기에서 감정의 흐름을 설계하는 방법" : "How to shape an emotional visual story about a pet"}</h2>
          <p className="mt-4 leading-8 text-[#705849]">{ko ? "공개 작품의 시각적 주제는 겨울 풍경과 시간이 흐르며 달라진 반려견과 보호자의 관계입니다. 아래는 특정 곡의 가사나 음악 구조를 재현하지 않고 독립적인 영상 이야기를 만드는 기획 실습입니다." : "The published visual theme is a winter setting and a changing relationship between a pet and guardian over time. The following exercise is an independent visual storytelling plan, not a reproduction of lyrics or musical structure."}</p>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {(ko?[["01 시작","어린 반려견과 보호자가 함께했던 일상","사진의 무늬와 체형, 보호자의 표현을 기록합니다."],["02 변화","오랜 시간이 지나 달라진 모습","동일한 동물의 외형을 유지하면서 나이 변화는 점진적으로 표현합니다."],["03 결말","보호자가 곁을 지키는 조용한 장면","과장된 동작보다 표정과 자세, 머무는 시간을 확인합니다."]]:[["01 Beginning","An everyday moment together","Record coat markings, proportions and the guardian's expression."],["02 Change","Life changes gradually over time","Keep the same pet recognizable while aging it gradually."],["03 Closure","A quiet moment of companionship","Review expression, pose and the time held rather than exaggerated movement."]]).map(([label,title,detail]) => <article key={label} className="rounded-xl bg-[#fbf7f0] p-5"><p className="text-xs font-bold text-[#805532]">{label}</p><h3 className="mt-2 font-black">{title}</h3><p className="mt-2 text-sm leading-7">{detail}</p></article>)}
          </div>
          <p className="mt-5 text-sm leading-7 text-[#705849]">{ko ? "실제 음원을 사용한 공개·상업 배포에는 별도의 권리 확인이 필요합니다. 제시한 스토리보드는 영상 기획 예시로, 특정 노래의 음원·가사·멜로디를 제공하지 않습니다." : "Publishing or commercially distributing music requires appropriate rights clearance. This visual storyboard exercise does not provide any recording, lyrics or melody."}</p>
          <Link className="mt-5 inline-block font-bold underline underline-offset-4" href={(ko?"/ko":"")+"/services/personal-pet-video"}>{ko?"사진으로 제작하는 반려동물 영상 안내":"Explore photo-based pet videos"} →</Link>
        </section>
      </div>
    </main>
  );
}
