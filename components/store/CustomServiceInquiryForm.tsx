"use client";

import PrivateInquiryForm, { type InquiryField } from "@/components/inquiries/PrivateInquiryForm";
import type { StoreLanguage } from "@/lib/store";

export default function CustomServiceInquiryForm({ language, serviceName, packageOptions }: { language: StoreLanguage; serviceName: string; packageOptions: string[] }) {
  const ko=language==="ko";
  const fields: readonly InquiryField[] = [
    { name:"package", label:ko?"희망 패키지":"Preferred package", type:"select", required:true, wide:true, options:[...packageOptions,ko?"상담 후 결정":"Not sure yet"] },
    { name:"contact", label:ko?"답변받을 연락처 (이메일 또는 전화번호)":"Reply contact (email or phone)", required:true, maxLength:200, wide:true, placeholder:ko?"예: 이메일 주소 또는 전화번호":"Email address or phone number" },
    { name:"message", label:ko?"원하는 작업 및 일정":"Work needed and desired schedule", type:"textarea", required:true, rows:6, maxLength:3500, wide:true, placeholder:ko?"원본 형식, 분량, 사용 목적 등을 적어 주세요.":"Describe file format, amount of work and intended use." },
  ];
  return <PrivateInquiryForm locale={language} kind="support" fields={fields} buttonClassName="min-h-12 rounded-full bg-[#6751dc] px-7 py-3.5 font-black text-white transition hover:bg-[#513ac1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7656ee]" submitLabel={ko?"상담 문의 접수하기":"Submit consultation request"} buildMessage={v=>[ko?"문의 유형: 맞춤 제작 상담":"Inquiry type: Custom service consultation",(ko?"서비스: ":"Service: ")+serviceName,(ko?"희망 패키지: ":"Preferred package: ")+v.package,"",v.message].join("\n")}/>;
}
