"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import styles from "./QuickAccess.module.css";

const shortcuts = [
  { slug: "emergency-vets", icon: "emergency", ko: "응급 동물병원", en: "Emergency vets", emergency: true },
  { slug: "benefits", icon: "benefits", ko: "지원사업", en: "Pet benefits", emergency: false },
  { slug: "facilities", icon: "facility", ko: "호텔·카페·시설", en: "Pet facilities", emergency: false },
  { slug: "funerals", icon: "memorial", ko: "장례식장", en: "Pet funeral", emergency: false },
  { slug: "", icon: "home", ko: "반려생활 전체", en: "Pet Life Center", emergency: false },
] as const;
type IconName = (typeof shortcuts)[number]["icon"] | "launcher" | "close";

function QuickIcon({ icon }: { icon: IconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {icon === "emergency" ? <><rect x="3" y="6" width="18" height="15" rx="3"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M12 10v7M8.5 13.5h7"/></> :
       icon === "memorial" ? <><path d="M12 20s-8-4.8-8-10a4.6 4.6 0 0 1 8-3.1A4.6 4.6 0 0 1 20 10c0 5.2-8 10-8 10Z"/><path d="M12 10v5m-2.5-2.5h5"/></> :
       icon === "facility" ? <><path d="M3 11 12 3l9 8v10H3zM9 21v-6h6v6"/><path d="M7 11h2m6 0h2"/></> :
       icon === "benefits" ? <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4"/></> :
       icon === "home" ? <><ellipse cx="7" cy="8" rx="2" ry="3"/><ellipse cx="12" cy="5.5" rx="2" ry="3"/><ellipse cx="17" cy="8" rx="2" ry="3"/><path d="M12 12c-3.3 0-7 4.4-7 6.2 0 1.8 1.4 2.8 3.2 2.8 1.7 0 2.5-1.5 3.8-1.5s2.1 1.5 3.8 1.5c1.8 0 3.2-1 3.2-2.8 0-1.8-3.7-6.2-7-6.2Z"/></> :
       icon === "launcher" ? <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></> :
       <path d="m6 6 12 12M18 6 6 18"/>}
    </svg>
  );
}

function omitRail(path: string) {
  const normalized = path.replace(/^\/(?:ko|en)(?=\/|$)/, "");
  return /^(?:\/(?:admin|api|auth|login|checkout|payment|payments|orders|order|account|success|fail)(?:\/|$)|\/store\/(?:checkout|payment|payments|orders|order|success|fail|receipt|download)(?:\/|$))/.test(normalized);
}

function QuickAccess({ pathname }: { pathname: string }) {
  const { lang } = useLanguage();
  const ko = lang === "ko";
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const title = ko ? "반려생활 바로가기" : "Pet Life shortcuts";
  const prefix = ko ? "/ko/pet-life" : "/pet-life";

  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus();
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !container.current?.contains(event.target)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <nav ref={container} aria-label={title} className={styles.rail}
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}>
      <button ref={toggle} type="button" aria-expanded={open} aria-controls="pet-life-shortcuts"
        aria-label={open ? (ko ? "반려생활 바로가기 닫기" : "Close Pet Life shortcuts") : title}
        className={styles.toggle} onClick={() => setOpen((current) => !current)}>
        <QuickIcon icon={open ? "close" : "launcher"}/>
        <span>{ko ? "바로가기" : "Pet Life"}</span>
      </button>
      <div id="pet-life-shortcuts" className={styles.panel} data-open={open}>
        <p className={styles.title}>{title}</p>
        <ul className={styles.links}>
          {shortcuts.map(({ slug, icon, ko: koreanLabel, en: englishLabel, emergency }, index) => {
            const href = prefix + (slug ? "/" + slug : "");
            return (
              <li key={slug}>
                <Link href={href} ref={index === 0 ? firstLink : undefined}
                  className={`${styles.link} ${emergency ? styles.emergency : ""}`}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={() => {
                    if (open && pathname === href) toggle.current?.focus();
                    setOpen(false);
                  }}>
                  <span className={styles.icon}><QuickIcon icon={icon}/></span>
                  <span>{ko ? koreanLabel : englishLabel}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

export default function QuickAccessShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (omitRail(pathname)) return <>{children}</>;
  return (
    <>
      <QuickAccess key={pathname} pathname={pathname}/>
      <div className={styles.pageArea}>{children}</div>
    </>
  );
}
