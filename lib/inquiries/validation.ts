import { BlogRequestError } from "../blog/errors.ts";

export const inquiryKinds = ["quote", "memorial", "support"] as const;
export type InquiryKind = typeof inquiryKinds[number];
export type InquiryLocale = "ko" | "en";
export type InquiryInput = { kind: InquiryKind; locale: InquiryLocale; name: string; contact: string; message: string };

export function validateInquiry(value: unknown): InquiryInput {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new BlogRequestError("INVALID_INPUT", 400);
  const body = value as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (body.consent !== true || !inquiryKinds.includes(body.kind as InquiryKind) || !["ko", "en"].includes(String(body.locale))
      || name.length > 80 || contact.length < 3 || contact.length > 200 || message.length < 2 || message.length > 4000
      || /[\u0000-\u001f\u007f]/.test(contact+name) || /[\u0000\u007f]/.test(message)) {
    throw new BlogRequestError("INVALID_INPUT", 400);
  }
  // Support phone or email (as shown on the forms); do not collect payment details.
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const phone = /^[+()\d\s.-]+$/.test(contact) && contact.replace(/\D/g, "").length >= 6 && contact.replace(/\D/g, "").length <= 15;
  if (!email && !phone) throw new BlogRequestError("INVALID_INPUT", 400);
  return { kind: body.kind as InquiryKind, locale: body.locale as InquiryLocale, name, contact, message };
}
