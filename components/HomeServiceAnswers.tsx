import Link from "next/link";
import type { StoreLanguage } from "@/lib/store";

type Answer = { question: string; answer: string; href: string; link: string };

const answers: Record<StoreLanguage, Answer[]> = {
  ko: [
    {
      question: "반려동물 맞춤 영상 제작 비용과 기간은?",
      answer: "최대 15초 99,000원(1장면), 30초 199,000원(2장면), 45초 299,000원(최대 5장면)부터 상담합니다. 자료와 제작 방향 확정 후 예상 작업일은 각각 2일, 4일, 6일이며 수정 1회, 2회, 3회가 포함됩니다. 추가 요청과 납기에 따라 견적이 달라질 수 있습니다.",
      href: "/ko/services/pet-memorial-video",
      link: "추모영상 구성·가격·제작 예시",
    },
    {
      question: "사진이 1~3장뿐이어도 영상 제작을 의뢰할 수 있나요?",
      answer: "기본 상담은 선명한 사진 1~3장으로 시작할 수 있습니다. 얼굴이나 무늬가 잘 보이는 사진과 담고 싶은 이야기를 준비해 주세요. 필요한 사진은 구성을 확인한 뒤 안내하며 AI 제작 과정에서 털이나 표정 등 일부 표현은 원본과 달라질 수 있습니다.",
      href: "/ko/services/personal-pet-video",
      link: "맞춤 영상 사진 준비 가이드",
    },
    {
      question: "펫호텔·미용실·용품점 홍보영상은 무엇을 준비해야 하나요?",
      answer: "업체명, 로고, 실제 시설이나 상품 사진, 소개할 서비스, 원하는 게시 채널을 준비해 주세요. 예시 영상은 AI 포트폴리오이며 실제 업체 시설이나 상품 사용 후기가 아닙니다. 제작 범위와 사용 권리를 먼저 협의합니다.",
      href: "/ko/services/pet-video#pet-business-portfolio",
      link: "업체용 서비스와 공개 제작 사례",
    },
    {
      question: "영상 대신 돌봄 기록지나 맞춤 사진 앨범을 구매할 수 있나요?",
      answer: "돌봄 기록지와 사업장 운영 서식은 상품 상세에서 무료 PDF 미리보기를 확인할 수 있습니다. 맞춤 사진 앨범은 1마리 사진 6~12장으로 A4 6~8쪽 디지털 PDF 제작을 상담하며, 인쇄물은 제공하지 않습니다.",
      href: "/ko/store",
      link: "디지털 자료와 앨범 구성 확인",
    },
    {
      question: "상담하려면 사진을 공개해야 하나요?",
      answer: "아닙니다. 먼저 사이트에서 비공개 제작 상담을 접수할 수 있습니다. 제공한 사진은 상담과 제작 목적에 맞게 다루며 포트폴리오 등에 공개하는 경우 별도 동의가 필요합니다.",
      href: "/ko/services#contact",
      link: "비공개 제작 상담 접수",
    },
  ],
  en: [
    {
      question: "How much does a custom pet video cost and how long does it take?",
      answer: "Personal pet films start at $75 for up to 15 seconds (one scene), $150 for up to 30 seconds (two scenes), or $225 for up to 45 seconds (up to five scenes). Estimated production is 2, 4, or 6 business days after materials and direction are confirmed, with 1, 2, or 3 included revisions respectively. Extra work and schedule changes may affect the quote.",
      href: "/services/pet-memorial-video",
      link: "Memorial film options, pricing and examples",
    },
    {
      question: "Can I request a film with only one to three pet photos?",
      answer: "Yes. A consultation can begin with one to three clear photos. Share a photo that shows your pet’s face or markings and tell us the memory you want to preserve. We may request additional material after reviewing the concept. AI-assisted creation can vary from the source photo in details such as fur and expression.",
      href: "/services/personal-pet-video",
      link: "Personal pet film guide",
    },
    {
      question: "What should my grooming salon, pet hotel or pet shop prepare for a promotional video?",
      answer: "Have your business name, logo, real facility or product photos, verified service details and posting channel ready. Our AI concept portfolio illustrates creative approaches; it is not a record of real client facilities or first-hand product tests. We agree on creative scope and usage before production.",
      href: "/services#pet-business-portfolio",
      link: "Pet business portfolio and service information",
    },
    {
      question: "Can I buy care records or a custom photo album instead of a video?",
      answer: "View free PDF previews of our pet-care and business operations templates on their product pages. The custom pet album is a consultation-based, 6–8 page A4 digital PDF made for one pet from 6–12 photos; no printed copy is included.",
      href: "/store",
      link: "Explore digital products and album samples",
    },
    {
      question: "Do I have to share my pet photos publicly to ask for a quote?",
      answer: "No. You can submit a private project inquiry on the site. Photos are used for consultation and production, and portfolio sharing requires separate consent.",
      href: "/services#contact",
      link: "Submit a private inquiry",
    },
  ],
};

export default function HomeServiceAnswers({ language }: { language: StoreLanguage }) {
  return (
    <section aria-labelledby="home-service-answers" className="border-y border-[#eadfce] bg-white px-6 py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-black uppercase tracking-[.25em] text-[#a67c52]">{language === "ko" ? "제작·구매 전 확인" : "Before you order"}</p>
        <h2 id="home-service-answers" className="mt-3 text-3xl font-black tracking-tight text-[#2b2119] md:text-4xl">
          {language === "ko" ? "가격부터 준비 자료까지, 자주 묻는 질문" : "Common questions about prices, materials and delivery"}
        </h2>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {answers[language].map(({ question, answer, href, link }) => (
            <article key={question} className="rounded-2xl border border-[#eadfce] bg-[#fffdf8] p-5 md:p-6">
              <h3 className="text-xl font-black text-[#2b2119]">{question}</h3>
              <p className="mt-3 leading-7 text-[#76685d]">{answer}</p>
              <Link href={href} className="mt-4 inline-block font-bold text-[#6f4e37] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6f4e37]">{link} →</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
