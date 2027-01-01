import Image from "next/image";
import Link from "next/link";
import { characterStudies, musicStudies, videoStudies, type Lang } from "@/lib/content/mediaStudies";

type Figure = { src: string; alt: string; caption?: string };
type Props = {
  slug: string;
  kind: "video" | "music" | "character";
  language: Lang;
  title: string;
  figures?: Figure[];
  reference?: { href: string; label: string };
};
const sources = { video: videoStudies, music: musicStudies, character: characterStudies };

export default function MediaStudyPanel({ slug, kind, language, title, figures = [], reference }: Props) {
  const record = sources[kind][slug];
  if (!record) return null;
  const ko = language === "ko";
  const steps = [
    { label: ko ? "작품 관찰과 공개 근거" : "Observation & published context", text: record.observation[language], accent: "bg-[#e7efe9] text-[#325b46]" },
    { label: ko ? "직접 적용해 보는 예시" : "Worked example to try", text: record.application[language], accent: "bg-[#f5ead6] text-[#79542a]" },
    { label: ko ? "완성 전 검수 기준" : "Review checklist", text: record.verification[language], accent: "bg-[#e8e4f6] text-[#574589]" },
  ];
  // These are existing published assets only. Never present illustrative guidelines as a production log.
  const unique = [...new Map(figures.filter(f => f.src && f.src.startsWith("/images/")).map(f => [f.src, f])).values()].slice(0, 3);
  return <section id="editorial-study" aria-labelledby={"study-" + slug} className="border-y border-[#eadfce] bg-[#fffaf4] px-5 py-12 sm:px-8 sm:py-16">
    <div className="mx-auto max-w-6xl">
      <div className="max-w-3xl">
        <p className="text-xs font-extrabold tracking-[.18em] text-[#805d42]">FOURFEETZ · {ko ? "작품 해설과 실습" : "EDITORIAL STUDY"}</p>
        <h2 id={"study-" + slug} className="mt-3 break-keep text-3xl font-black tracking-tight leading-tight text-[#2b2119] sm:text-4xl">{record.heading[language]}</h2>
        <p className="mt-3 break-keep text-sm leading-6 text-[#65594c]">{ko ? "공개 작품과 제작 기록을 바탕으로 설명합니다. 적용 예시는 이해를 돕기 위한 별도 실습이며, 실제 제작 기록과 구분합니다." : "Based on the published work and available production notes. The application is an illustrative exercise, not an undocumented production log."}</p>
      </div>
      {unique.length > 0 && <div className={"mt-7 grid gap-4 " + (unique.length === 1 ? "sm:grid-cols-[0.46fr_0.54fr] sm:items-center" : (unique.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"))}>
        {unique.map((f, i) => <figure key={f.src} className="overflow-hidden rounded-2xl border border-[#e5dacd] bg-white p-3 shadow-sm">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#f4eee5]">
            <Image src={f.src} alt={f.alt || title} fill sizes="(min-width: 768px) 36vw, 100vw" className="object-contain" />
          </div>
          <figcaption className="px-1 pb-1 pt-3 text-sm leading-6 text-[#514a42]">
            <span className="mb-1 block text-xs font-bold text-[#805d42]">{ko ? "공개 작품 이미지" : "Published work image"} {unique.length > 1 ? i+1 : ""}</span>
            {f.caption ?? (i===0 ? record.caption[language] : (ko ? "동일 작품의 공개 이미지로 앞의 대표 이미지와 비교하세요." : "Compare this published image from the same work with the first image."))}
          </figcaption>
        </figure>)}
        {unique.length === 1 && <article className="rounded-2xl border border-[#e5dacd] bg-white p-6 sm:p-7">
          <h3 className="text-xl font-black text-[#2b2119]">{steps[0].label}</h3><p className="mt-3 break-keep leading-8 text-[#514a42]">{steps[0].text}</p>
        </article>}
      </div>}
      <div aria-label={ko ? "작품을 분석하고 적용하는 세 단계" : "Three steps from observation to review"} className="mt-8 grid gap-4 md:grid-cols-3">
        {steps.map((s,i) => <article key={s.label} className="rounded-2xl border border-[#e5dacd] bg-white p-5 shadow-sm sm:p-6">
          <div className={"mb-3 inline-flex rounded-lg px-3 py-1 text-xs font-black " + s.accent}>{(i+1).toString().padStart(2,"0")} · {s.label}</div>
          <h3 className="sr-only">{s.label}</h3>
          <p className="break-keep text-[15px] leading-7 text-[#514a42]">{unique.length === 1 && i===0 ? (ko ? "위 공개 이미지를 먼저 관찰한 다음 아래 실습 예시와 검수 기준으로 연결하세요." : "Start with the published image above, then use the example and review criteria to apply the observation.") : s.text}</p>
        </article>)}
      </div>
      {reference && <Link href={reference.href} className="mt-6 inline-flex text-sm font-black text-[#6f4e37] underline underline-offset-4">{reference.label} →</Link>}
    </div>
  </section>;
}
