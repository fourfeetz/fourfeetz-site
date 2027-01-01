"use client";

import PrivateInquiryForm, { type InquiryField } from "@/components/inquiries/PrivateInquiryForm";

type Language = "ko" | "en";
type Props = { language: Language; category?: string };
type Values = Record<string, string>;

const copy = {
  ko: {
    eyebrow: "FOURFEETZ · 정보 제보",
    title: "우리 업체 정보 등록·수정 요청",
    intro: "반려생활 정보센터에 아직 없는 업체나 변경된 정보를 알려 주세요. 운영자가 공식 자료와 등록 정보를 확인한 뒤 안내 페이지에 반영할 수 있습니다.",
    rule: "공개해도 되는 업체 정보만 작성해 주세요. 정보 등록은 무료이며 접수 즉시 게시되거나 순위·등록을 보장하지 않습니다. 개인 연락처와 문의 메시지는 비공개로 처리합니다. 응급 상황은 이 양식에 접수하지 말고 해당 기관에 직접 전화해 주세요.",
    submit: "정보 등록·수정 요청 접수",
    request: "요청 구분",
    new: "신규 정보 등록",
    update: "기존 정보 수정",
    category: "업종·정보 유형",
    categories: ["동물병원·응급의료", "반려동물 장례·추모", "펫호텔·돌봄", "애견카페·운동장·여가시설", "미용·훈련", "반려동물 용품·기타 서비스", "지원사업·공공기관", "기타 정보"],
    company: "업체·기관명",
    companyPlaceholder: "공식 상호 또는 기관명",
    region: "지역",
    regionPlaceholder: "예: 경남 김해시 장유동",
    address: "공개 주소",
    addressPlaceholder: "사업장 도로명주소",
    publicPhone: "공개 전화번호",
    publicPhonePlaceholder: "고객이 연락할 수 있는 대표번호",
    officialUrl: "공식 정보 출처 URL",
    officialUrlPlaceholder: "https:// 공식 홈페이지·공식 공지·공공기관 정보",
    hours: "영업시간·휴무일·응급/예약 안내",
    hoursPlaceholder: "예: 평일 09:00–18:00, 주말 및 휴일 별도 확인",
    price: "서비스·가격(공개 가능한 경우)",
    pricePlaceholder: "서비스 종류, 공개 요금 및 가격 기준·추가비 등",
    details: "등록·수정할 내용 및 확인 근거",
    detailsPlaceholder: "요청할 항목, 변경된 기존 정보, 참고 공지와 확인 날짜 등을 작성해 주세요.",
    name: "담당자명",
    contact: "회신 받을 이메일 또는 전화번호(비공개)",
    contactPlaceholder: "담당자 이메일 또는 업무 연락처",
    choose: "선택해 주세요",
    context: "접수 페이지",
    heading: "[반려생활 정보 등록·수정 요청]",
  },
  en: {
    eyebrow: "FOURFEETZ · DIRECTORY SUBMISSIONS",
    title: "Request a new or corrected business listing",
    intro: "Tell us about a business or changed information that is not yet listed accurately in Pet Life. We may update the directory after checking the official information and registration details.",
    rule: "Please provide only business information that you have permission to make public. Submitting a request is free and does not guarantee publication or ranking. Private contact details and the original request are not published. For emergencies, call the relevant provider directly instead of using this form.",
    submit: "Submit listing request",
    request: "Request type",
    new: "Add a new listing",
    update: "Correct an existing listing",
    category: "Business or information type",
    categories: ["Veterinary / emergency care", "Pet funeral / memorial", "Boarding / pet care", "Pet-friendly cafes / activities", "Grooming / training", "Pet supplies / other services", "Public programmes / official institutions", "Other information"],
    company: "Business or institution name",
    companyPlaceholder: "Official business or institution name",
    region: "City, region and country",
    regionPlaceholder: "e.g. London, United Kingdom",
    address: "Public address",
    addressPlaceholder: "Business street address",
    publicPhone: "Public telephone",
    publicPhonePlaceholder: "Published customer telephone",
    officialUrl: "Official information source URL",
    officialUrlPlaceholder: "https:// official website, announcement or official public listing",
    hours: "Hours, closure days and emergency or booking policy",
    hoursPlaceholder: "e.g. weekdays 09:00–18:00; call ahead for holidays",
    price: "Services and prices (if published)",
    pricePlaceholder: "Services, published prices, scope and possible extras",
    details: "Requested information or correction and evidence",
    detailsPlaceholder: "What should be added or corrected? Include official notices and date checked.",
    name: "Contact person",
    contact: "Email or phone for a reply (private)",
    contactPlaceholder: "Business email or a phone number for replies",
    choose: "Select an option",
    context: "Source page",
    heading: "[Pet Life directory listing / correction request]",
  },
} as const;

/** Use the existing private inquiry pipeline so consent, anti-spam checks, and owner notifications stay consistent. */
export default function ListingRequest({ language, category }: Props) {
  const t = copy[language];
  const fields: InquiryField[] = [
    { name: "requestType", type: "select", required: true, label: t.request, options: [t.new, t.update], emptyOption: t.choose, maxLength: 80 },
    { name: "serviceType", type: "select", required: true, label: t.category, options: t.categories, emptyOption: t.choose, maxLength: 100 },
    { name: "company", label: t.company, required: true, placeholder: t.companyPlaceholder, maxLength: 160, autoComplete: "organization" },
    { name: "region", label: t.region, required: true, placeholder: t.regionPlaceholder, maxLength: 120 },
    { name: "address", label: t.address, optional: true, placeholder: t.addressPlaceholder, maxLength: 200, autoComplete: "street-address" },
    { name: "publicPhone", label: t.publicPhone, optional: true, placeholder: t.publicPhonePlaceholder, maxLength: 60 },
    { name: "officialUrl", label: t.officialUrl, required: true, placeholder: t.officialUrlPlaceholder, maxLength: 450, wide: true },
    { name: "hours", label: t.hours, optional: true, type: "textarea", placeholder: t.hoursPlaceholder, rows: 3, maxLength: 400, wide: true },
    { name: "price", label: t.price, optional: true, type: "textarea", placeholder: t.pricePlaceholder, rows: 3, maxLength: 600, wide: true },
    { name: "details", label: t.details, optional: true, type: "textarea", placeholder: t.detailsPlaceholder, rows: 4, maxLength: 1000, wide: true },
    { name: "name", label: t.name, optional: true, autoComplete: "name", maxLength: 80 },
    { name: "contact", label: t.contact, required: true, placeholder: t.contactPlaceholder, maxLength: 200 },
  ];

  function buildMessage(values: Values) {
    const context = (category ?? "Pet Life").trim().slice(0, 100);
    const page = typeof window !== "undefined" ? window.location.pathname.slice(0, 200) : "";
    const rows = fields.filter((field) => !["name", "contact"].includes(field.name))
      .filter((field) => values[field.name])
      .map((field) => `${field.label}: ${values[field.name]}`);
    return [t.heading, `${t.context}: ${context}${page ? ` (${page})` : ""}`, ...rows].join("\n");
  }

  return (
    <section id="listing-request" aria-labelledby="listing-request-title" className="scroll-mt-24 border-t border-[#e5dace] bg-[#f8f5ef] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-black tracking-[0.18em] text-[#8b6548]">{t.eyebrow}</p>
        <h2 id="listing-request-title" className="mt-3 text-2xl font-black tracking-tight text-[#35291f] sm:text-3xl">{t.title}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#675b4e] sm:text-base">{t.intro}</p>
        <div className="my-6 rounded-2xl border border-[#d7c5b1] bg-white p-4 text-sm leading-6 text-[#625447]">{t.rule}</div>
        <PrivateInquiryForm locale={language} kind="support" fields={fields} buildMessage={buildMessage} buttonClassName="min-h-12 rounded-2xl bg-[#27624b] px-6 py-3.5 font-bold text-white transition hover:bg-[#204e3d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#27624b] focus-visible:ring-offset-2" submitLabel={t.submit} />
      </div>
    </section>
  );
}
