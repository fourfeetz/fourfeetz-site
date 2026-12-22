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
      </div>
    </main>
  );
}
