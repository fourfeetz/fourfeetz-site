"use client";

import PrivateInquiryForm, { type InquiryField } from "@/components/inquiries/PrivateInquiryForm";

const fields: readonly InquiryField[] = [
  { name: "name", label: "이름", required: true, maxLength: 80, autoComplete: "name" },
  { name: "contact", label: "답변받을 연락처 (이메일 또는 전화번호)", required: true, maxLength: 200, placeholder: "예: 이메일 주소 또는 전화번호" },
  { name: "company", label: "회사명 또는 채널명", optional: true, maxLength: 160, autoComplete: "organization" },
  { name: "projectType", label: "프로젝트 종류", type: "select", required: true, emptyOption: "선택해 주세요", options: ["SNS 쇼츠", "캐릭터 애니메이션", "반려동물 영상", "반려동물 디지털 동화·이미지", "생일·입양 기념 작품", "추억·추모 작품", "브랜드 또는 제품 영상", "힐링 영상", "기타"] },
  { name: "length", label: "원하는 영상 길이 또는 작품 형태", optional: true, maxLength: 160, placeholder: "예: 30초 영상, 이미지 작품, 상담 후 결정" },
  { name: "budget", label: "예상 예산", optional: true, type: "select", emptyOption: "선택 안 함", options: ["10만원 미만", "10만~30만원", "30만~70만원", "70만원 이상", "아직 정하지 않음"] },
  { name: "message", label: "프로젝트 내용", type: "textarea", required: true, wide: true, rows: 6, maxLength: 3400 },
];

export default function KoreanQuoteForm({ buttonClassName }: { buttonClassName: string }) {
  return <PrivateInquiryForm
    locale="ko"
    kind="quote"
    fields={fields}
    buttonClassName={buttonClassName}
    submitLabel="무료 상담 접수하기"
    buildMessage={(v) => [
      `프로젝트 종류: ${v.projectType}`,
      `회사명 또는 채널명: ${v.company || "미입력"}`,
      `원하는 영상 길이 또는 작품 형태: ${v.length || "상담 후 결정"}`,
      `예상 예산: ${v.budget || "미입력"}`,
      "",
      "프로젝트 내용:",
      v.message,
    ].join("\n")}
  />;
}
