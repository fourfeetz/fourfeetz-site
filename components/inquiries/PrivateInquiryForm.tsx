"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { trackAction } from "@/lib/commerceEvents";
import { useTurnstile } from "./useTurnstile";

type Locale = "ko" | "en";
type InquiryKind = "quote" | "memorial" | "support";
type Values = Record<string, string>;
type Errors = Record<string, string>;
export type InquiryField = {
  name: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  placeholder?: string;
  autoComplete?: string;
  type?: "text" | "select" | "textarea";
  options?: readonly string[];
  emptyOption?: string;
  maxLength?: number;
  rows?: number;
  wide?: boolean;
};

type Props = {
  locale: Locale;
  kind: InquiryKind;
  fields: readonly InquiryField[];
  buildMessage: (values: Values) => string;
  buttonClassName: string;
  submitLabel?: string;
};

const fallbackEmail = "fourfeetzstudio@gmail.com";
const fieldClass = "w-full rounded-2xl border border-[#d8c3ad] bg-[#fffdf8] px-4 py-3.5 font-medium outline-none transition focus:border-[#8b6548] focus:ring-2 focus:ring-[#a17859]/25";
const messages = {
  ko: {
    privacy: "입력한 개인정보와 문의 내용은 문의 접수·상담·답변 처리에 사용되며 공개되지 않습니다. 개인정보 처리방침을 확인하고 동의합니다.",
    privacyLink: "개인정보 처리방침",
    privateNote: "이 문의는 공개 게시판에 올라가지 않습니다. 사진, 비밀번호, 다운로드 토큰, 인증번호, 카드번호 등 민감한 정보는 입력하지 마세요. 사진 등 자료 전달은 상담 후 안내합니다.",
    required: "필수 항목을 입력하거나 선택해 주세요.",
    contact: "답변받을 수 있는 이메일 주소 또는 전화번호를 입력해 주세요.",
    length: "입력 내용을 줄여 주세요.",
    messageLength: "문의와 세부 항목을 합친 내용이 4,000자 이하여야 합니다. 내용을 줄여 주세요.",
    consent: "개인정보 처리방침에 동의해 주세요.",
    check: "보안 확인을 완료한 뒤 제출해 주세요.",
    unavailable: "현재 웹 문의 접수를 이용할 수 없습니다. 잠시 후 다시 시도하거나 이메일로 문의해 주세요.",
    loading: "보안 확인을 불러오는 중입니다…",
    pending: "보안 확인을 완료해 주세요.",
    verified: "보안 확인 완료",
    securityError: "보안 확인을 완료하지 못했습니다. 다시 확인해 주세요.",
    reloadCheck: "보안 확인 다시 시도",
    sending: "문의 접수 중…",
    success: "문의가 접수되었습니다.",
    successBody: "아래 접수번호를 보관해 주세요. 입력하신 연락처로 답변드릴 수 있습니다.",
    reference: "접수번호",
    invalid: "입력 내용을 확인해 주세요. 입력값은 그대로 보관되어 있습니다.",
    rateLimit: "문의가 너무 자주 접수되었습니다. 잠시 후 다시 시도해 주세요.",
    securityFailed: "보안 확인을 다시 완료하고 제출해 주세요.",
    networkError: "접수 결과를 확인하지 못했습니다. 내용은 유지됩니다. 이미 접수되었을 가능성이 있으므로 중복 제출이 우려되면 이메일로 확인해 주세요.",
    emailFallback: "다시 시도하거나 이메일로 문의하기",
    submit: "문의 접수하기",
    optional: "(선택)",
    noJs: "웹 문의를 이용하려면 JavaScript가 필요합니다. 이용할 수 없다면 이메일로 문의해 주세요.",
  },
  en: {
    privacy: "I consent to the collection and use of the information I enter to receive, process and respond to my inquiry. My submission will not be published. I have read the privacy policy.",
    privacyLink: "Privacy policy",
    privateNote: "Your inquiry is private, not a public post. Do not enter photos, passwords, download tokens, verification codes, full card numbers or other sensitive information. We will explain how to share files after consultation.",
    required: "Please complete or select this required field.",
    contact: "Please enter an email address or phone number where you can receive a reply.",
    length: "Please shorten this entry.",
    messageLength: "The message and additional details must total no more than 4,000 characters. Please shorten your submission.",
    consent: "Please consent to the privacy policy.",
    check: "Please complete the security check before submitting.",
    unavailable: "The website inquiry form is temporarily unavailable. Please try again later or inquire by email.",
    loading: "Loading the security check…",
    pending: "Please complete the security check.",
    verified: "Security check complete",
    securityError: "The security check could not be completed. Please try it again.",
    reloadCheck: "Try the security check again",
    sending: "Submitting your inquiry…",
    success: "Your inquiry has been received.",
    successBody: "Keep the reference below. We can reply using the contact details you entered.",
    reference: "Reference",
    invalid: "Please check your entries. The information you entered has been preserved.",
    rateLimit: "Too many inquiries have been submitted recently. Please wait before trying again.",
    securityFailed: "Please complete the security check again and submit.",
    networkError: "We could not confirm receipt. Your entries are preserved. If it may have been received, inquire by email to avoid duplicate submissions.",
    emailFallback: "Try again or inquire by email",
    submit: "Submit inquiry",
    optional: "(optional)",
    noJs: "JavaScript is required for the website form. If you cannot use it, please inquire by email.",
  },
};

function isValidContact(contact: string) {
  if (!contact || contact.length > 200) return false;
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phone = /^\+?[0-9().\s-]+$/;
  return email.test(contact) || (phone.test(contact) && contact.replace(/\D/g, "").length >= 6);
}

export default function PrivateInquiryForm({ locale, kind, fields, buildMessage, buttonClassName, submitLabel }: Props) {
  const text = messages[locale];
  const id = useId();
  const requestLock = useRef(false);
  const started = useRef(false);
  const [errors, setErrors] = useState<Errors>({});
  const [error, setError] = useState("");
  const [allowFallback, setAllowFallback] = useState(false);
  const [busy, setBusy] = useState(false);
  const [reference, setReference] = useState("");
  const { botMode, host, challengeStatus, reset, getToken, remove } = useTurnstile(locale);

  function clearError(name: string) {
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function focusField(form: HTMLFormElement, name: string) {
    const control = form.elements.namedItem(name);
    if (control instanceof HTMLElement) control.focus();
  }

  function fail(message: string, fallback = true) {
    setError(message);
    setAllowFallback(fallback);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (requestLock.current || reference) return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    const values: Values = {};
    const nextErrors: Errors = {};
    fields.forEach((field) => {
      values[field.name] = String(formData.get(field.name) ?? "").trim();
      if (field.required && !values[field.name]) nextErrors[field.name] = text.required;
      if (field.maxLength && values[field.name].length > field.maxLength) nextErrors[field.name] = text.length;
    });
    if (!isValidContact(values.contact ?? "")) nextErrors.contact = text.contact;
    if (formData.get("privacy") !== "yes") nextErrors.privacy = text.consent;
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setError("");
      setAllowFallback(false);
      focusField(form, Object.keys(nextErrors)[0]);
      return;
    }
    const message = buildMessage(values).trim();
    if (!message || message.length > 4000) {
      fail(text.messageLength, false);
      return;
    }
    setErrors({});
    if (botMode === "unavailable") {
      fail(text.unavailable);
      return;
    }
    const botToken = getToken();
    if (!botToken) {
      fail(challengeStatus === "error" ? text.securityError : text.check, challengeStatus === "error");
      return;
    }

    requestLock.current = true;
    setBusy(true);
    setError("");
    setAllowFallback(false);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    let accepted = false;
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        signal: controller.signal,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          locale, kind,
          ...(values.name ? { name: values.name } : {}),
          contact: values.contact,
          message,
          consent: true,
          botToken,
        }),
      });
      const data: unknown = await response.json().catch(() => null);
      const result = data && typeof data === "object"
        ? data as { ok?: unknown; reference?: unknown; error?: unknown; code?: unknown }
        : null;
      if (response.status === 201 && result?.ok === true && typeof result.reference === "string" && result.reference.trim()) {
        accepted = true;
        setReference(result.reference);
        form.reset();
        trackAction(kind === "memorial" ? "memorial_inquiry_submitted" : "private_inquiry_submitted", { inquiry_kind: kind });
      } else {
        const code = typeof result?.error === "string" ? result.error : result?.code;
        if (code === "BOT_CHECK_FAILED") fail(text.securityFailed);
        else if (code === "INQUIRY_RATE_LIMIT" || response.status === 429) fail(text.rateLimit);
        else if (code === "INVALID_INPUT" || response.status === 400) fail(text.invalid);
        else if (code === "INQUIRY_UNAVAILABLE" || response.status === 503) fail(text.unavailable);
        else fail(text.networkError);
      }
    } catch {
      fail(text.networkError);
    } finally {
      clearTimeout(timer);
      setBusy(false);
      requestLock.current = accepted;
      // Turnstile response tokens are single-use. Obtain a fresh one on failure only.
      if (accepted) remove();
      else reset();
    }
  }

  const locked = busy || Boolean(reference);
  function fieldError(name: string) {
    return errors[name] ? <span id={`${id}-${name}-error`} role="alert" className="text-sm font-semibold text-[#a13f2f]">{errors[name]}</span> : null;
  }

  return (
    <form
      method="post"
      action="/api/inquiries"
      noValidate
      onSubmit={handleSubmit}
      onFocus={() => {
        if (!started.current) {
          started.current = true;
          if (kind === "memorial") trackAction("memorial_form_start");
        }
      }}
      aria-busy={busy}
      className="grid gap-5 rounded-[32px] border border-[#eadfce] bg-white p-6 shadow-sm md:grid-cols-2 md:p-9"
    >
      {fields.map((field) => {
        const common = {
          name: field.name,
          required: field.required,
          disabled: locked,
          "aria-invalid": Boolean(errors[field.name]),
          "aria-describedby": errors[field.name] ? `${id}-${field.name}-error` : undefined,
          onChange: () => clearError(field.name),
          className: fieldClass,
        };
        return (
          <label key={field.name} className={`grid gap-2 text-sm font-bold text-[#4e4944]${field.wide ? " md:col-span-2" : ""}`}>
            <span>{field.label}{field.optional ? <span className="ml-1 font-medium text-[#76685d]">{text.optional}</span> : null}</span>
            {field.type === "select" ? (
              <select {...common} defaultValue={field.emptyOption !== undefined ? "" : field.options?.[0]}>
                {field.emptyOption !== undefined ? <option value="" disabled={field.required}>{field.emptyOption}</option> : null}
                {field.options?.map((option) => <option key={option}>{option}</option>)}
              </select>
            ) : field.type === "textarea" ? (
              <textarea {...common} rows={field.rows ?? 4} placeholder={field.placeholder} maxLength={field.maxLength} />
            ) : (
              <input {...common} type="text" autoComplete={field.autoComplete} placeholder={field.placeholder} maxLength={field.maxLength} />
            )}
            {fieldError(field.name)}
          </label>
        );
      })}
      <div className="md:col-span-2">
        <p className="text-sm leading-6 text-[#76685d]">{text.privateNote}</p>
        <label className="mt-4 flex items-start gap-3 text-sm leading-6 text-[#706963]">
          <input type="checkbox" name="privacy" value="yes" required disabled={locked} onChange={() => clearError("privacy")} aria-invalid={Boolean(errors.privacy)} aria-describedby={errors.privacy ? `${id}-privacy-error` : undefined} className="mt-1 size-5 shrink-0 accent-[#6f4e37]" />
          <span>{text.privacy} <Link href={locale === "ko" ? "/ko/privacy" : "/privacy"} target="_blank" rel="noopener noreferrer" className="font-bold text-[#6f4e37] underline underline-offset-4">{text.privacyLink}</Link></span>
        </label>
        {fieldError("privacy")}
      </div>
      {!reference ? (
        <div className="grid gap-4 md:col-span-2">
          {botMode === "turnstile" ? (
            <div>
              {/* Render explicitly. Do not use .cf-turnstile or call global reset/getResponse. */}
              <div ref={host} />
              <p role="status" className="mt-2 text-sm font-medium text-[#76685d]">
                {challengeStatus === "loading" ? text.loading :
                  challengeStatus === "ready" ? text.verified :
                  challengeStatus === "error" ? text.securityError : text.pending}
              </p>
              {challengeStatus === "error" ? <button type="button" disabled={busy} onClick={reset} className="mt-2 text-sm font-bold text-[#6f4e37] underline">{text.reloadCheck}</button> : null}
            </div>
          ) : null}
          <button type="submit" disabled={locked} className={`${buttonClassName} disabled:cursor-not-allowed disabled:opacity-60`}>
            {busy ? text.sending : submitLabel || text.submit}
          </button>
          {error ? <p role="alert" className="text-sm font-semibold leading-6 text-[#a13f2f]">{error}</p> : null}
          {allowFallback ? (
            <p className="text-sm leading-6 text-[#76685d]">{text.emailFallback}: <a href={`mailto:${fallbackEmail}`} className="font-bold text-[#6f4e37] underline underline-offset-4">{fallbackEmail}</a></p>
          ) : null}
          <noscript><p className="text-sm leading-6">{text.noJs} <a href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a></p></noscript>
        </div>
      ) : (
        <div role="status" aria-live="polite" className="rounded-2xl border border-[#bed8c9] bg-[#f1f8f3] p-5 text-[#254f39] md:col-span-2">
          <p className="text-lg font-black">{text.success}</p>
          <p className="mt-2 text-sm leading-6">{text.successBody}</p>
          <p className="mt-3 break-all font-mono font-bold">{text.reference}: {reference}</p>
        </div>
      )}
    </form>
  );
}
