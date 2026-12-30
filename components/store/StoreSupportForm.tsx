"use client";

import type { StoreLanguage } from "@/lib/store";
import PrivateInquiryForm, { type InquiryField } from "@/components/inquiries/PrivateInquiryForm";

export default function StoreSupportForm({ language }: { language: StoreLanguage }) {
  const ko = language === "ko";
  const types = ko
    ? ["결제 문제", "파일 다운로드·열기 문제", "사용 방법 문의", "맞춤 제작 상담", "환불 요청", "기타 문의"]
    : ["Payment issue", "File download or opening issue", "How-to question", "Custom service inquiry", "Refund request", "Other"];
  const fields: readonly InquiryField[] = [
    { name: "type", label: ko ? "문의 유형" : "Inquiry type", type: "select", required: true, options: types },
    { name: "order", label: ko ? "구매번호 (있는 경우)" : "Order number (if available)", maxLength: 100, autoComplete: "off" },
    { name: "contact", label: ko ? "답변받을 연락처 (이메일 또는 전화번호)" : "Reply contact (email or phone)", required: true, maxLength: 200, wide: true, placeholder: ko ? "예: 이메일 주소 또는 전화번호" : "Email address or phone number" },
    { name: "message", label: ko ? "문의 내용" : "Message", type: "textarea", required: true, rows: 6, maxLength: 3700, wide: true },
  ];

  return <PrivateInquiryForm
    locale={language}
    kind="support"
    fields={fields}
    buttonClassName="min-h-12 rounded-full bg-[#6f4e37] px-7 py-3.5 font-black text-white transition hover:bg-[#765237] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a17859]"
    submitLabel={ko ? "스토어 문의 접수하기" : "Submit support inquiry"}
    buildMessage={(v) => [
      `${ko ? "문의 유형" : "Inquiry type"}: ${v.type}`,
      `${ko ? "구매번호" : "Order number"}: ${v.order || "-"}`,
      "",
      v.message,
    ].join("\n")}
  />;
}
