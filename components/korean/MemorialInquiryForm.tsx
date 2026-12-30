"use client";

import PrivateInquiryForm, { type InquiryField } from "@/components/inquiries/PrivateInquiryForm";

const fields: readonly InquiryField[] = [
  { name: "name", label: "보호자 이름", required: true, maxLength: 80, autoComplete: "name" },
  { name: "contact", label: "답변받을 연락처 (이메일 또는 전화번호)", required: true, maxLength: 200, placeholder: "예: 이메일 주소 또는 전화번호" },
  { name: "petName", label: "반려동물 이름", required: true, maxLength: 100 },
  { name: "breed", label: "견종·묘종", optional: true, maxLength: 120 },
  { name: "petCount", label: "영상에 등장할 반려동물 수", optional: true, maxLength: 40, placeholder: "예: 1마리" },
  { name: "package", label: "희망 패키지", required: true, type: "select", emptyOption: "선택해 주세요", options: ["STANDARD", "DELUXE", "PREMIUM", "상담 후 결정"] },
  { name: "mood", label: "원하는 영상 분위기", optional: true, maxLength: 200, placeholder: "예: 따뜻하고 편안한 분위기" },
  { name: "finalMessage", label: "마지막에 전하고 싶은 메시지", optional: true, maxLength: 400, placeholder: "예: 사랑해, 항상 기억할게" },
  { name: "scenes", label: "꼭 넣고 싶은 장면", type: "textarea", optional: true, maxLength: 1300, placeholder: "예: 함께 산책하던 모습, 좋아하던 장난감" },
  { name: "notes", label: "참고사항", type: "textarea", optional: true, maxLength: 1300, placeholder: "사진 수, 일정 등 전달할 내용을 적어 주세요." },
];

export function MemorialInquiryForm() {
  return <PrivateInquiryForm
    locale="ko"
    kind="memorial"
    fields={fields}
    buttonClassName="inline-flex min-h-12 items-center justify-center rounded-full bg-[#8b6548] px-7 py-4 font-bold text-white transition hover:bg-[#765237] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a17859] focus-visible:ring-offset-2"
    submitLabel="추모영상 상담 접수하기"
    buildMessage={(v) => [
      `반려동물 이름: ${v.petName}`,
      `견종·묘종: ${v.breed || "미입력"}`,
      `영상에 등장할 반려동물 수: ${v.petCount || "상담 후 결정"}`,
      `희망 패키지: ${v.package}`,
      `원하는 영상 분위기: ${v.mood || "미입력"}`,
      "",
      "꼭 넣고 싶은 장면:",
      v.scenes || "미입력",
      "",
      "마지막에 전하고 싶은 메시지:",
      v.finalMessage || "미입력",
      "",
      "참고사항:",
      v.notes || "미입력",
    ].join("\n")}
  />;
}
