import Image from "next/image";
import Link from "next/link";

const earlierPromos = [
  {
    title: { ko: "펫케이크·반려동물 생일파티", en: "Pet Cakes & Birthday Parties" },
    description: {
      ko: "특별한 기념일과 축하 분위기를 담은 업체 홍보용 편집 영상입니다.",
      en: "A promotional edit that showcases the joy of a special pet celebration.",
    },
    poster: "/images/services/puppy-birthday-surprise-poster.jpg",
    blog: "https://blog.naver.com/fourfeetz/224534926566",
  },
  {
    title: { ko: "반려동물 장례·추모 서비스", en: "Pet Memorial Services" },
    description: {
      ko: "함께한 기억을 따뜻하고 존중하는 분위기로 담은 업체 홍보용 편집 영상입니다.",
      en: "A respectful promotional edit focused on cherished memories and a gentle farewell.",
    },
    poster: "/images/services/pet-memorial-0914-cover.jpg",
    blog: "https://blog.naver.com/fourfeetz/224534928131",
  },
];

export default function PetBusinessPortfolio({ language }: { language: "ko" | "en" }) {
  const ko = language === "ko";
  const title = ko ? "프리미엄 펫택시 — 오늘의 VIP는 사모예드" : "Premium Pet Taxi — Today's VIP Is a Samoyed";
  return (
    <section id="pet-business-portfolio" aria-labelledby="pet-business-portfolio-heading" className="scroll-mt-24 border-y border-[#eadfce] bg-white px-6 py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-black uppercase tracking-[0.28em] text-[#a67c52]">Pet Business Portfolio</p>
        <h2 id="pet-business-portfolio-heading" className="mt-3 text-3xl font-black tracking-tight text-[#2b2119] md:text-5xl">
          {ko ? "반려동물 업체 홍보영상" : "Commercial Videos for Pet Businesses"}
        </h2>
        <p className="mt-4 max-w-3xl leading-8 text-[#76685d]">
          {ko ? "반려동물 업종별로 제작한 AI 광고 포트폴리오입니다. 실제 업체의 시설·서비스나 의뢰 사례가 아닌 가상 콘셉트 영상입니다." : "Explore AI commercial concepts for different pet businesses. These fictional portfolio samples do not represent actual facilities, services or client commissions."}
        </p>

        <article id="family-photo-story" className="mt-8 grid gap-8 rounded-[32px] border border-[#eadfce] bg-[#fffaf4] p-6 md:grid-cols-[260px_1fr] md:items-center md:p-8">
          <iframe
            title={ko ? "13년 동안, 너는 나의 모든 순간에 있었다" : "Thirteen Years, Every Moment Together"}
            src="https://www.youtube-nocookie.com/embed/fyOKtDfl-hk"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="mx-auto aspect-[9/16] w-full max-w-[260px] rounded-2xl bg-black shadow-lg"
          />
          <div>
            <p className="text-sm font-black text-[#a67c52]">{ko ? "가족사진 포트폴리오 · 45초 · 세로형 9:16" : "Family photo portfolio · 45 sec · Portrait 9:16"}</p>
            <h3 className="mt-3 text-2xl font-black leading-tight text-[#2b2119] md:text-3xl">{ko ? "13년 동안, 너는 나의 모든 순간에 있었다" : "Thirteen Years, Every Moment Together"}</h3>
            <p className="mt-4 leading-7 text-[#76685d]">
              {ko ? "결혼과 아이의 탄생, 가족의 변화 속에서 늘 함께한 반려견의 이야기를 담았습니다. AI로 제작한 가상의 가족 이야기로, 실제 촬영 사례가 아닙니다." : "A faithful dog stays by the family's side through marriage, a child's birth and thirteen years of changing memories. An AI-created fictional story, not an actual client shoot."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={ko ? "/ko/store" : "/store"} className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#6f4e37] px-6 py-3 font-black text-white transition hover:bg-[#573b29]">
                {ko ? "반려동물 추억 앨범 보기" : "Explore Pet Memory Albums"}
              </Link>
              <a href="https://www.youtube.com/shorts/fyOKtDfl-hk" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#6f4e37]/40 bg-white px-6 py-3 font-black text-[#6f4e37]">
                {ko ? "YouTube에서 보기" : "Watch on YouTube (Korean)"}
              </a>
              <a href="https://blog.naver.com/fourfeetz/224538565173" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#6f4e37]/40 bg-white px-6 py-3 font-black text-[#6f4e37]">
                {ko ? "블로그 제작 이야기" : "Read the Naver Blog (Korean)"}
              </a>
            </div>
          </div>
        </article>

        <article className="mt-8 grid gap-8 rounded-[32px] border border-[#eadfce] bg-[#fffaf4] p-6 md:grid-cols-[260px_1fr] md:items-center md:p-8">
          <iframe
            title={title}
            src="https://www.youtube-nocookie.com/embed/4pvwdi0LIu8"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="mx-auto aspect-[9/16] w-full max-w-[260px] rounded-2xl bg-black shadow-lg"
          />
          <div>
            <p className="text-sm font-black text-[#a67c52]">{ko ? "신규 포트폴리오 · 27초 · 세로형 9:16" : "New portfolio · 27 sec · Portrait 9:16"}</p>
            <h3 className="mt-3 text-2xl font-black leading-tight text-[#2b2119] md:text-3xl">{title}</h3>
            <p className="mt-4 leading-7 text-[#76685d]">
              {ko ? "사모예드와 보호자가 함께하는 여정을 고급스러운 영상과 차분한 분위기로 표현했습니다. 펫택시, 반려동물 이동 서비스 등 업종에 어울리는 SNS 광고 사례입니다." : "A calm, refined commercial follows a Samoyed and its owner on a journey together, illustrating a storytelling approach for pet taxis and pet transportation businesses."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={ko ? "/ko/services#contact" : "/services#contact"} className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#6f4e37] px-6 py-3 font-black text-white transition hover:bg-[#573b29]">
                {ko ? "홍보영상 제작 문의" : "Request a Commercial"}
              </Link>
              <a href="https://www.youtube.com/shorts/4pvwdi0LIu8" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#6f4e37]/40 bg-white px-6 py-3 font-black text-[#6f4e37]">
                {ko ? "YouTube에서 보기" : "Watch on YouTube"}
              </a>
            </div>
          </div>
        </article>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {earlierPromos.map((promo) => (
            <article key={promo.blog} className="grid gap-5 rounded-[28px] border border-[#eadfce] bg-[#fffdf8] p-5 sm:grid-cols-[120px_1fr] sm:items-center">
              <div className="relative mx-auto aspect-[9/16] w-full max-w-[120px] overflow-hidden rounded-2xl bg-[#f2e8dc]">
                <Image src={promo.poster} alt={promo.title[language]} fill sizes="120px" className="object-cover" />
              </div>
              <div>
                <h3 className="text-xl font-black text-[#2b2119]">{promo.title[language]}</h3>
                <p className="mt-2 leading-7 text-[#76685d]">{promo.description[language]}</p>
                <a href={promo.blog} className="mt-4 inline-block font-bold text-[#6f4e37] underline underline-offset-4">
                  {ko ? "네이버 블로그에서 홍보영상 보기 →" : "Watch the promotional edit on Naver Blog (Korean) →"}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
