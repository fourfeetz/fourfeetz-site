"use client";

import { useEffect, useRef, useState } from "react";

type Locale = "ko" | "en";
type WidgetOptions = {
  sitekey: string;
  language: Locale;
  size: "normal" | "compact";
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
  "timeout-callback": () => void;
};
type TurnstileApi = {
  render: (container: HTMLElement, options: WidgetOptions) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

function turnstileApi(): TurnstileApi | undefined {
  // The public question form declares a narrower interface globally.
  return (window as unknown as { turnstile?: TurnstileApi }).turnstile;
}

const mode = process.env.NEXT_PUBLIC_COMMENTS_BOT_MODE;
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const isNonProduction =
  process.env.NODE_ENV !== "production" ||
  process.env.NEXT_PUBLIC_VERCEL_ENV === "preview" ||
  process.env.NEXT_PUBLIC_VERCEL_ENV === "development";
const botMode =
  mode === "turnstile" && siteKey ? "turnstile" :
  mode === "mock" && isNonProduction ? "mock" : "unavailable";

export function useTurnstile(locale: Locale) {
  const host = useRef<HTMLDivElement>(null);
  const widget = useRef<{ api: TurnstileApi; id: string } | null>(null);
  const token = useRef("");
  const [challengeStatus, setChallengeStatus] = useState<"loading" | "pending" | "ready" | "error">(
    botMode === "turnstile" ? "loading" : botMode === "mock" ? "ready" : "error"
  );
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (botMode !== "turnstile" || !siteKey) return;
    const container = host.current;
    if (!container) return;

    let disposed = false;
    let timer: ReturnType<typeof setTimeout>;
    let ownedWidget: { api: TurnstileApi; id: string } | null = null;
    const start = Date.now();
    token.current = "";

    function mountWidget() {
      if (disposed || !container || !siteKey) return;
      const api = turnstileApi();
      if (!api || typeof api.render !== "function") {
        if (Date.now() - start >= 12000) {
          setChallengeStatus("error");
          return;
        }
        timer = setTimeout(mountWidget, 200);
        return;
      }
      try {
        setChallengeStatus("pending");
        const id = api.render(container, {
          sitekey: siteKey,
          language: locale,
          size: container.clientWidth < 305 ? "compact" : "normal",
          callback: (response) => {
            if (disposed) return;
            token.current = response;
            setChallengeStatus("ready");
          },
          "expired-callback": () => {
            if (disposed) return;
            token.current = "";
            setChallengeStatus("pending");
          },
          "error-callback": () => {
            if (disposed) return;
            token.current = "";
            setChallengeStatus("error");
          },
          "timeout-callback": () => {
            if (disposed) return;
            token.current = "";
            setChallengeStatus("error");
          },
        });
        ownedWidget = { api, id };
        widget.current = ownedWidget;
      } catch {
        setChallengeStatus("error");
      }
    }

    // Existing root-layout script can load after this component is mounted.
    timer = setTimeout(mountWidget, 0);
    return () => {
      disposed = true;
      clearTimeout(timer);
      token.current = "";
      if (ownedWidget) {
        try { ownedWidget.api.remove(ownedWidget.id); } catch { /* Already removed. */ }
        if (widget.current === ownedWidget) widget.current = null;
      }
    };
  }, [attempt, locale]);

  function reset() {
    token.current = "";
    if (botMode !== "turnstile") return;
    const current = widget.current;
    if (current) {
      try {
        setChallengeStatus("pending");
        current.api.reset(current.id);
        return;
      } catch { /* Recreate this specific widget below. */ }
    }
    setChallengeStatus("loading");
    setAttempt((value) => value + 1);
  }

  function getToken() {
    if (botMode === "mock") return "preview-pass";
    return botMode === "turnstile" ? token.current : "";
  }

  function remove() {
    token.current = "";
    const current = widget.current;
    if (current) {
      try { current.api.remove(current.id); } catch { /* Widget may have already been removed. */ }
      widget.current = null;
    }
  }

  return { botMode, host, challengeStatus, reset, getToken, remove };
}
