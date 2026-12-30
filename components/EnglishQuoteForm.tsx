"use client";

import PrivateInquiryForm, { type InquiryField } from "@/components/inquiries/PrivateInquiryForm";

export default function EnglishQuoteForm({ buttonClassName, services }: { buttonClassName: string; services: readonly { title: string }[] }) {
  const fields: readonly InquiryField[] = [
    { name: "name", label: "Name", required: true, maxLength: 80, autoComplete: "name" },
    { name: "contact", label: "Reply contact (email or phone)", required: true, maxLength: 200, placeholder: "Email address or phone number" },
    { name: "company", label: "Company", optional: true, maxLength: 160, autoComplete: "organization" },
    { name: "projectType", label: "Project type", type: "select", required: true, emptyOption: "Select a service", options: services.map((service) => service.title) },
    { name: "budget", label: "Budget", optional: true, type: "select", emptyOption: "Not specified", options: ["$150–$299", "$300–$699", "$700–$1,499", "$1,500+", "Not sure yet"], wide: true },
    { name: "message", label: "Message", type: "textarea", required: true, wide: true, rows: 6, maxLength: 3400 },
  ];

  return <PrivateInquiryForm
    locale="en"
    kind="quote"
    fields={fields}
    buttonClassName={buttonClassName}
    submitLabel="Request a Quote"
    buildMessage={(v) => [
      `Project type: ${v.projectType}`,
      `Company: ${v.company || "Not provided"}`,
      `Budget: ${v.budget || "Not specified"}`,
      "",
      "Project details:",
      v.message,
    ].join("\n")}
  />;
}
