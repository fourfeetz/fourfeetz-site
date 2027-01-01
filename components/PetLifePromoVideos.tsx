"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { petLifePromos, type PetLifePromo } from "@/lib/petLifePromos";

function PromoCard({ promo, language }: { promo: PetLifePromo; language: "ko" | "en" }) {
  const [playing, setPlaying] = useState(false);
  const ko = language === "ko";
  const title = promo.title[language];
  return (
    <article id={`pet-life-video-${promo.slug}`} className="scroll-mt-24 flex flex-col rounded-[28px] border border-[#eadfce] bg-[#fffdf8] p-5 shadow-sm sm:p-6">
      <div className="relative mx-auto aspect-[9/16] w-full max-w-[240px] overflow-hidden rounded-2xl bg-[#f2e8dc] shadow-md">
        {playing ? (
          <iframe
            title={title}
            src={`https://www.youtube-nocookie.com/embed/${promo.youtubeId}?autoplay=1&playsinline=1&rel=0`}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0 bg-black"
          />
        ) : (
          <button type="button" aria-label={`${ko ? "영상 재생" : "Play video"}: ${title}`} onClick={() => setPlaying(true)} className="group absolute inset-0 w-full cursor-pointer overflow-hidden rounded-2xl focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[#6f4e37]">
            <Image src={`/images/pet-life-promos/${promo.slug}.webp`} alt="" fill sizes="240px" className="object-contain" />
            <span className="absolute inset-0 grid place-items-center bg-[#2b2119]/10 transition group-hover:bg-[#2b2119]/25">
              <span aria-hidden="true" className="grid size-14 place-items-center rounded-full bg-white/95 text-2xl text-[#6f4e37] shadow-lg">▶</span>
            </span>
            <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-white">{ko ? "18초" : "18 sec"}</span>
          </button>
        )}
      </div>
      <div className="mt-5 flex flex-1 flex-col">
        <p className="text-xs font-black uppercase tracking-wider text-[#a67c52]">{ko ? "반려생활 정보 · AI 영상" : "Pet Life Info · AI illustration"}</p>
        <h3 className="mt-2 text-xl font-black leading-tight text-[#2b2119]">{title}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-[#76685d]">{promo.description[language]}</p>
        <Link href={`${ko ? "/ko" : ""}/pet-life/${promo.slug}`} className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-[#6f4e37] px-4 py-3 text-center text-sm font-black text-white transition hover:bg-[#573b29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52] focus-visible:ring-offset-2">
          {ko ? "정보 바로가기 →" : "Explore this feature →"}
        </Link>
        <a href={`https://www.youtube.com/shorts/${promo.youtubeId}`} className="mt-3 text-center text-sm font-bold text-[#6f4e37] underline underline-offset-4">
          {ko ? "YouTube에서 보기" : "Watch on YouTube (Korean)"}
        </a>
      </div>
    </article>
  );
}

export default function PetLifePromoVideos({ language }: { language: "ko" | "en" }) {
  const ko = language === "ko";
  const published = petLifePromos.filter(({ youtubeId }) => /^[A-Za-z0-9_-]{11}$/.test(youtubeId));
  if (!published.length) return null;

  return (
    <section id="pet-life-info-promos" aria-labelledby="pet-life-info-promos-heading" className="scroll-mt-24 border-y border-[#eadfce] bg-[#fffaf4] px-6 py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-black uppercase tracking-[0.28em] text-[#a67c52]">Pet Life Info Shorts</p>
        <h2 id="pet-life-info-promos-heading" className="mt-3 text-3xl font-black tracking-tight text-[#2b2119] md:text-5xl">
          {ko ? "반려생활 정보, 영상으로 만나보세요" : "Explore Pet Life Info in Short Videos"}
        </h2>
        <p className="mt-4 max-w-3xl leading-8 text-[#76685d]">
          {ko ? "생활 속 필요한 포피츠의 무료 정보 기능을 짧은 영상으로 소개합니다. 영상과 포스터는 AI로 제작한 가상 장면이며 실제 시설이나 이용 사례가 아닙니다." : "Get to know FourFeetz's free pet-life information features in short videos. These Korean-language videos and posters use AI-generated fictional illustrations, not real facilities or customer experiences."}
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {published.map((promo) => <PromoCard key={promo.slug} promo={promo} language={language} />)}
        </div>
      </div>
    </section>
  );
}
