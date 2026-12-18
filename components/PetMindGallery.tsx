"use client";
import PetMindShop from "@/components/PetMindShop";
import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { Play, X, Video, ArrowUpRight } from "lucide-react";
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
      <div className="mx-auto max-w-6xl px-5 pt-6 pb-12 md:pt-9 md:pb-20">
        <Link
          className="text-sm font-bold text-[#86562d]"
          href={prefix + "/services/personal-pet-video"}
        >
          ← My Pet Story
        </Link>
        <section
          aria-labelledby="pet-mind-title"
          className="mt-4 grid overflow-hidden rounded-[1.75rem] bg-[#f4e5d2] md:grid-cols-[2fr_3fr]"
        >
          <div className="relative aspect-[2/1] md:order-last md:aspect-auto">
            <Image
              src={`/pet-mind/banner-${lang}.webp`}
              alt={t(
                "모모가 앞발로 루루의 볼을 살짝 만지는 모습",
                "Lulu and Momo snuggling cheek to cheek in the sunlight",
              )}
              fill
              preload
              sizes="(min-width: 1152px) 668px, (min-width: 768px) 60vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col items-start justify-center px-6 py-6 lg:p-10">
            <h1
              id="pet-mind-title"
              className="text-4xl font-black tracking-tight lg:text-6xl"
            >
              {t("멍냥마음", "Pet Mind")}
            </h1>
            <p className="mt-3 break-keep leading-relaxed text-[#5c422d] lg:text-lg">
              {t(
                "느린 눈인사부터 작은 앞발의 꾹꾹이까지, 강아지와 고양이가 몸짓으로 건네는 이야기를 만나보세요.",
                "From a slow blink to a gentle paw on your blanket, discover what your pets might be telling you.",
              )}
            </p>
            <a
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#d6c1ab] bg-white px-5 py-3 font-bold"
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
        </section>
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
              {e.id >= 1 && e.id <= 5 && (
                <Link className="mt-3 inline-block text-sm font-bold text-[#803d19] underline underline-offset-4"
                  href={prefix + "/services/pet-mind/ep" + e.id}>
                  {t("행동 해설과 제작 노트 읽기 →", "Read the story and studio notes →")}
                </Link>
              )}
            </article>
          ))}
        </div>
        {!visible.length && (
          <p>{t("아직 공개된 영상이 없습니다.", "No episodes here yet.")}</p>
        )}
        {ko && <PetMindShop />}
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
        <aside
          aria-labelledby="protoface-title"
          className="mt-6 flex flex-col gap-5 rounded-3xl border border-[#dfcbb4] bg-[#fffdf8] p-6 md:flex-row md:items-center md:justify-between md:p-9"
        >
          <div className="max-w-2xl break-keep">
            <h2
              id="protoface-title"
              className="text-xl font-extrabold md:text-2xl"
            >
              {t(
                "프로토페이스로 반려동물 영상 만들기",
                "Create a pet video with Protoface",
              )}
            </h2>
            <p className="mt-2 leading-relaxed text-[#614d3d]">
              {t(
                "우리 아이의 사진 한 장으로 시작해 보세요. 프로토페이스에서 고개를 갸웃하거나 눈을 천천히 감는 모습을 짧은 AI 영상으로 만들 수 있어요.",
                "Start with a favorite photo of your pet. Use Protoface to turn a curious head tilt or a sleepy blink into a short AI video.",
              )}
            </p>
            <p
              id="protoface-disclosure"
              className="mt-4 text-sm leading-relaxed text-[#715844]"
            >
              <strong>{t("제휴 안내", "Affiliate disclosure")}</strong>{" "}
              {t(
                "이 링크를 통해 유료 서비스를 결제하면 FourFeetz Studios가 수수료를 받을 수 있습니다. 이용자에게 추가 비용은 없습니다.",
                "FourFeetz Studios may earn a commission if you make a purchase through this link, at no extra cost to you.",
              )}
            </p>
          </div>
          <a
            href="https://www.protoface.com/studio?fpr=fourfeetz"
            target="_blank"
            rel="sponsored nofollow noopener noreferrer"
            aria-describedby="protoface-disclosure"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#754328] px-5 py-3 font-bold text-white hover:bg-[#502d19] focus-visible:outline-offset-4"
          >
            {t("프로토페이스 바로가기", "Open Protoface Studio")}
            <ArrowUpRight aria-hidden="true" size={18} />
            <span className="sr-only">
              {t("새 탭에서 열기", "Opens in a new tab")}
            </span>
          </a>
        </aside>
        <dialog
          ref={dialog}
          className="fixed m-auto w-[min(94vw,45dvh)] overflow-y-auto rounded-2xl bg-black text-white backdrop:bg-black/80"
          aria-label={current?.title}
          onClose={() => {
            setCurrent(null);
            if (location.hash.startsWith("#ep"))
              history.replaceState(null, "", location.pathname);
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-1 px-3 py-2 text-sm">
            {current?.video && (
              <a
                href={`https://www.youtube.com/shorts/${current.video}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold underline"
              >
                {t("YouTube에서 보기", "Watch on YouTube")}
                <ArrowUpRight aria-hidden="true" size={14} />
                <span className="sr-only">{t("새 탭에서 열기", "Opens in a new tab")}</span>
              </a>
            )}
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
