"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { Play, X, Video } from "lucide-react";
import type { Episode, Cut } from "@/lib/petMind";
type Card = Pick<Episode, "id" | "animal"> & Cut;
export default function Gallery({
  items,
  lang,
}: {
  items: Card[];
  lang: "ko" | "en";
}) {
  const ko = lang === "ko",
    prefix = ko ? "/ko" : "",
    t = (a: string, b: string) => (ko ? a : b);
  const [filter, setFilter] = useState("all"),
    [current, setCurrent] = useState<Card | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const channel = ko ? "UCexmntn-Qh0ApUSeVVHRa1w" : "UCeOKw0hLuWggApkkz5KbzGQ";
  useEffect(() => {
    function read() {
      const id = Number(location.hash.slice(3));
      const item = items.find((v) => v.id === id);
      if (item) {
        setCurrent(item);
        dialog.current?.showModal();
      } else dialog.current?.close();
    }
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [items]);
  const visible = items.filter((e) => filter === "all" || filter === e.animal);
  return (
    <main className="bg-[#fbf7f0] text-[#332319]">
      <div className="mx-auto max-w-6xl px-5 py-12 md:py-20">
        <Link
          className="text-sm font-bold text-[#86562d]"
          href={prefix + "/services/personal-pet-video"}
        >
          ← My Pet Story
        </Link>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="text-5xl font-black tracking-tight md:text-7xl">
              {t("멍냥마음", "Pet Mind")}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#705b4a]">
              {t(
                "느린 눈인사부터 작은 앞발의 꾹꾹이까지, 강아지와 고양이가 몸짓으로 건네는 이야기를 만나보세요.",
                "From a slow blink to a gentle paw on your blanket, discover what your pets might be telling you.",
              )}
            </p>
          </div>
          <a
            className="inline-flex items-center gap-2 rounded-full border border-[#d6c1ab] bg-white px-5 py-3 font-bold"
            target="_blank"
            rel="noopener noreferrer"
            href={
              "https://www.youtube.com/channel/" +
              channel +
              "?sub_confirmation=1"
            }
          >
            <Video className="text-red-600" />
            {t("멍냥마음 구독", "Subscribe on YouTube")}
          </a>
        </div>
        <div className="my-8 flex gap-2">
          {["all", "dog", "cat"].map((key, i) => (
            <button
              key={key}
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className="cursor-pointer rounded-full bg-[#efe6d9] px-5 py-2.5 font-bold aria-pressed:bg-[#583924] aria-pressed:text-white"
            >
              {[t("전체", "All"), t("강아지", "Dogs"), t("고양이", "Cats")][i]}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">
          {visible.map((e) => (
            <article key={e.id}>
              <a href={"#ep" + e.id} className="group block">
                <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-[#eadccc] shadow-md">
                  <Image
                    unoptimized
                    fill
                    src={e.image}
                    alt=""
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/70 p-2 text-white">
                    <Play fill="currentColor" size={16} />
                  </span>
                </div>
                <p className="mt-4 text-xs font-bold tracking-widest text-[#895328]">
                  EP. {String(e.id).padStart(3, "0")}
                </p>
                <h2 className="mt-1 text-lg font-extrabold leading-snug">
                  {e.title}
                </h2>
              </a>
              <p className="mt-2 text-sm leading-relaxed text-[#705b4a]">
                {e.description}
              </p>
            </article>
          ))}
        </div>
        {!visible.length && (
          <p>{t("아직 공개된 영상이 없습니다.", "No episodes here yet.")}</p>
        )}
        <section className="mt-14 rounded-3xl bg-[#422e20] px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold">
            {t(
              "우리 아이의 이야기도 영상으로 만나보세요",
              "Give your pet a story of their own",
            )}
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              className="rounded-full bg-white px-5 py-3 font-bold text-[#422e20]"
              href={prefix + "/services/personal-pet-video"}
            >
              {t("맞춤 영상 알아보기", "Explore My Pet Story")}
            </Link>
            <Link
              className="px-4 py-3 underline"
              href={prefix + "/services#contact"}
            >
              {t("무료 상담받기", "Free consultation")}
            </Link>
          </div>
        </section>
        <dialog
          ref={dialog}
          className="fixed m-auto w-[min(94vw,45dvh)] overflow-hidden rounded-2xl bg-black text-white backdrop:bg-black/80"
          aria-label={current?.title}
          onClose={() => {
            setCurrent(null);
            if (location.hash.startsWith("#ep"))
              history.replaceState(null, "", location.pathname);
          }}
        >
          <div className="flex items-center justify-between px-3 py-2">
            <Link
              href={(ko ? "" : "/ko") + "/services/pet-mind#ep" + current?.id}
              className="font-bold underline"
            >
              {t("Watch in English", "한국어로 보기")}
            </Link>
            <button
              className="cursor-pointer p-2"
              aria-label={t("닫기", "Close")}
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          {current &&
            (current.video ? (
              <iframe
                key={current.video}
                title={current.title}
                className="aspect-[9/16] w-full"
                src={
                  "https://www.youtube-nocookie.com/embed/" +
                  current.video +
                  "?autoplay=1&playsinline=1"
                }
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <video
                aria-label={current.title}
                className="aspect-[9/16] w-full"
                controls
                autoPlay
                playsInline
                src={"/pet-mind/en" + current.id + ".mp4"}
              />
            ))}
        </dialog>
      </div>
    </main>
  );
}
