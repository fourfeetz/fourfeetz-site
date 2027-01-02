"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Search as SearchIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { koreanNavItems, navItems } from "@/lib/i18n";
import { NEWS_PUBLIC } from "@/lib/news-visibility";
import { storeCategories } from "@/lib/store";
import { toEnglishPath, toKoreanPath } from "@/lib/localization";
import { useLanguage } from "@/components/LanguageProvider";
import SearchModal from "@/components/SearchModal";
import AddShortcut from "@/components/AddShortcut";
import { petLifeSections, petLifeGuide } from "@/lib/pet-life/sections";

export default function Header() {
  const { lang, t } = useLanguage();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobilePersonalOpen, setMobilePersonalOpen] = useState(false);
  const [mobileVideoOpen, setMobileVideoOpen] = useState(false);
  const [mobileStoreOpen, setMobileStoreOpen] = useState(false);
  const [desktopVideoMode, setDesktopVideoMode] = useState<"hover" | "click" | null>(null);
  const desktopVideoButton = useRef<HTMLButtonElement>(null);
  const [desktopStoreMode, setDesktopStoreMode] = useState<"hover" | "click" | null>(null);
  const desktopStoreButton = useRef<HTMLButtonElement>(null);
  const [mobileLifeOpen, setMobileLifeOpen] = useState(false);
  const [desktopLifeMode, setDesktopLifeMode] = useState<"hover" | "click" | null>(null);
  const desktopLifeButton = useRef<HTMLButtonElement>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const closeMenus = window.setTimeout(() => {
      setMobileOpen(false);
      setMobilePersonalOpen(false);
      setMobileVideoOpen(false);
      setDesktopVideoMode(null);
      setDesktopStoreMode(null);
      setMobileStoreOpen(false);
      setDesktopLifeMode(null);
      setMobileLifeOpen(false);
      setSearchOpen(false);
    }, 0);
    return () => window.clearTimeout(closeMenus);
  }, [pathname]);

  const closeSearch = useCallback(() => setSearchOpen(false), []);

  function isActive(href: string) {
    return pathname === href || (!["/", "/ko", "/en"].includes(href) && pathname.startsWith(`${href}/`));
  }

  const localizedNav = lang === "ko" ? koreanNavItems : navItems;
  const videoLabels = lang === "ko"
    ? { videos: "영상 전체", business: "업체용", music: "음악", characters: "캐릭터" }
    : { videos: "All Videos", business: "For Businesses", music: "Music", characters: "Characters" };
  const videoItems = (["videos", "business", "music", "characters"] as const).flatMap((key) =>
    localizedNav.filter((item) => item.key === key).map(({ href }) => ({ href, key, label: videoLabels[key] })),
  );
  const activeNavItems = localizedNav.filter((item) =>
    (NEWS_PUBLIC || item.key !== "news") &&
    (item.key === "videos" || !videoItems.some(({ key }) => key === item.key)),
  );
  const homeHref = lang === "ko" ? "/ko" : "/en";
  const englishHref = toEnglishPath(pathname);
  const koreanHref = toKoreanPath(pathname);
  const personalHref = lang === "ko" ? "/ko/services/personal-pet-video" : "/services/personal-pet-video";
  const memorialHref = lang === "ko" ? "/ko/services/pet-memorial-video" : "/services/pet-memorial-video";
  const memorialLabel = lang === "ko" ? "추모영상" : "Memorial Video";
  const celebrationHref = lang === "ko" ? "/ko/services/pet-celebration-video" : "/services/pet-celebration-video";
  const celebrationLabel = lang === "ko" ? "축하영상" : "Celebration Video";
  const mindHref = lang === "ko" ? "/ko/services/pet-mind" : "/services/pet-mind";
  const mindLabel = lang === "ko" ? "멍냥마음" : "Pet Mind";
  const mvHref = lang === "ko" ? "/ko/services/pet-mv" : "/services/pet-mv";
  const mvLabel = lang === "ko" ? "멍냥뮤비" : "Pet Music Videos";
  const personalIsActive = isActive(mvHref) || isActive(mindHref) || isActive(personalHref) || isActive(memorialHref) || isActive(celebrationHref);
  const videoLabel = lang === "ko" ? "영상 콘텐츠" : "Video Content";
  const videoToggleLabel = lang === "ko" ? "영상 콘텐츠 하위 메뉴" : "Video Content submenu";
  const videoIsActive = !personalIsActive && videoItems.some(({ href }) => isActive(href));
  const desktopVideoOpen = desktopVideoMode !== null;
  const storeHref = lang === "ko" ? "/ko/store" : "/store";
  const storeLabel = lang === "ko" ? "스토어" : "Store";
  const storeToggleLabel = lang === "ko" ? "스토어 하위 메뉴" : "Store submenu";
  const storeItems = [...storeCategories.map(({ id, label }) => ({ href: `${storeHref}#category-${id}`, label: label[lang] })), { href: `${storeHref}/pet-picks`, label: lang === "ko" ? "추천 반려동물 용품" : "Recommended Pet Supplies" }];
  const storeIsActive = isActive(storeHref);
  const desktopStoreOpen = desktopStoreMode !== null;
  const lifePrefix = lang === "ko" ? "/ko" : "";
  const lifeHref = lifePrefix + "/pet-life";
  const lifeLabel = lang === "ko" ? "반려생활 정보" : "Pet Life Info";
  const lifeToggleLabel = lang === "ko" ? "반려생활 정보 하위 메뉴" : "Pet Life Info submenu";
  const lifeItems = [
    ...petLifeSections.map(section => ({href: lifeHref + "/" + section.slug, label: lang === "ko" ? section.ko : section.en})),
    {href: lifeHref + "/" + petLifeGuide.slug, label: lang === "ko" ? petLifeGuide.ko : petLifeGuide.en},
    {href: lifePrefix + "/tools", label: lang === "ko" ? "무료 도구" : "Free Tools"},
  ];
  const lifeIsActive = isActive(lifeHref) || isActive(lifePrefix + "/tools");
  const desktopLifeOpen = desktopLifeMode !== null;

  function closeMobileMenu() {
    setMobileOpen(false);
    setMobilePersonalOpen(false);
    setMobileVideoOpen(false);
    setMobileStoreOpen(false);
    setMobileLifeOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#e6d8c8] bg-[#fbf7f0]/90 backdrop-blur-xl print:hidden">
      <div className="mx-auto flex max-w-[1440px] items-center gap-2 px-[clamp(1rem,2vw,2rem)] sm:gap-[clamp(0.75rem,1.5vw,1.5rem)] py-4">
        <Link
          href={homeHref}
          aria-label={lang === "ko" ? "FourFeetz Studios 홈으로 이동" : "FourFeetz Studios home"}
          aria-current={pathname === homeHref ? "page" : undefined}
          scroll
          onClick={(event) => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            closeMobileMenu();
            if (pathname === homeHref && !window.location.search && !window.location.hash) {
              event.preventDefault();
              window.scrollTo({ top: 0, left: 0, behavior: "instant" });
            }
          }}
          className="relative inline-flex min-h-11 shrink-0 cursor-pointer items-center rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a67c52]"
        >
          <Image
            src="/images/ui/logos/fourfeetz-logo.png"
            alt="FourFeetz Studios"
            width={240}
            height={80}
            priority
            className="h-auto w-[112px] sm:w-[170px] 2xl:w-[185px]"
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden min-w-0 flex-1 flex-nowrap items-center justify-center gap-[clamp(0.75rem,calc(5vw-3rem),2rem)] xl:flex">
          {activeNavItems.map((item) => item.key === "personal" ? (
            <div key={item.href} className="group/menu relative py-2">
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`relative inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold transition after:absolute after:inset-x-0 after:-bottom-2.5 after:h-0.5 after:origin-left after:bg-[#6f4e37] after:transition-transform hover:text-[#2b2119] ${personalIsActive ? "text-[#2b2119] after:scale-x-100" : "text-[#6f4e37] after:scale-x-0 hover:after:scale-x-100"}`}
              >
                {t.nav[item.key]}
                <ChevronDown className="size-3.5 transition group-hover/menu:rotate-180 group-focus-within/menu:rotate-180" aria-hidden="true" />
              </Link>
              <div className="invisible absolute left-1/2 top-full z-20 w-48 -translate-x-1/2 pt-3 opacity-0 transition duration-150 group-hover/menu:visible group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:opacity-100">
                <div className="rounded-2xl border border-[#e6d8c8] bg-[#fbf7f0] p-2 shadow-xl shadow-[#6f4e37]/10">
                  <Link href={celebrationHref} aria-current={pathname === celebrationHref ? "page" : undefined} className="block rounded-xl px-4 py-3 text-sm font-bold text-[#6f4e37] transition hover:bg-white hover:text-[#2b2119] focus-visible:bg-white focus-visible:text-[#2b2119] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52]">
                    {celebrationLabel}
                  </Link>
                  <Link href={memorialHref} aria-current={pathname === memorialHref ? "page" : undefined} className="block rounded-xl px-4 py-3 text-sm font-bold text-[#6f4e37] transition hover:bg-white hover:text-[#2b2119] focus-visible:bg-white focus-visible:text-[#2b2119] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52]">
                    {memorialLabel}
                  </Link>
                  <Link href={mindHref} aria-current={pathname === mindHref ? "page" : undefined} className="block rounded-xl px-4 py-3 text-sm font-bold text-[#6f4e37] transition hover:bg-white hover:text-[#2b2119] focus-visible:bg-white focus-visible:text-[#2b2119] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52]">
                    {mindLabel}
                  </Link>
                  <Link href={mvHref} aria-current={pathname === mvHref ? "page" : undefined} className="block rounded-xl px-4 py-3 text-sm font-bold text-[#6f4e37] transition hover:bg-white hover:text-[#2b2119] focus-visible:bg-white focus-visible:text-[#2b2119] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52]">
                    {mvLabel}
                  </Link>
                </div>
              </div>
            </div>
          ) : item.key === "videos" ? (
            <div
              key={item.href}
              className="relative py-2"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setDesktopVideoMode((mode) => mode ?? "hover");
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse" && !event.currentTarget.contains(document.activeElement)) {
                  setDesktopVideoMode(null);
                }
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setDesktopVideoMode(null);
              }}
              onKeyDown={(event) => {
                if (event.key !== "Escape" || !desktopVideoOpen) return;
                event.preventDefault();
                setDesktopVideoMode(null);
                desktopVideoButton.current?.focus();
              }}
            >
              <div className={`group relative inline-flex items-center whitespace-nowrap text-sm font-semibold transition after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-2.5 after:h-0.5 after:bg-[#6f4e37] ${videoIsActive ? "text-[#2b2119] after:scale-x-100" : "text-[#6f4e37] after:scale-x-0 hover:after:scale-x-100"}`}>
                <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setDesktopVideoMode(null)} className="rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a67c52]">
                  {videoLabel}
                </Link>
              <button
                ref={desktopVideoButton}
                type="button"
                aria-label={videoToggleLabel}
                aria-expanded={desktopVideoOpen}
                aria-controls="desktop-video-submenu"
                onClick={() => setDesktopVideoMode((mode) => mode === "click" ? null : "click")}
                className="grid min-h-6 min-w-7 place-items-center rounded focus-visible:outline-2 focus-visible:outline-[#a67c52]"
              >
                <ChevronDown className={`size-3.5 transition ${desktopVideoOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              </div>
              <div id="desktop-video-submenu" hidden={!desktopVideoOpen} className="absolute left-1/2 top-full z-20 w-48 -translate-x-1/2 pt-3">
                <div className="rounded-2xl border border-[#e6d8c8] bg-[#fbf7f0] p-2 shadow-xl shadow-[#6f4e37]/10">
                  {videoItems.map(({ href, label }) => (
                    <Link key={href} href={href} onClick={() => setDesktopVideoMode(null)} aria-current={pathname === href ? "page" : undefined} className={`block rounded-xl px-4 py-3 text-sm font-bold hover:bg-white focus-visible:bg-white focus-visible:outline-2 focus-visible:outline-[#a67c52] ${videoIsActive && isActive(href) ? "bg-white text-[#2b2119]" : "text-[#6f4e37]"}`}>
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : item.key === "tools" ? (
            <div
              key={item.href}
              className="relative py-2"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setDesktopLifeMode((mode) => mode ?? "hover");
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse" && !event.currentTarget.contains(document.activeElement)) {
                  setDesktopLifeMode(null);
                }
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setDesktopLifeMode(null);
              }}
              onKeyDown={(event) => {
                if (event.key !== "Escape" || !desktopLifeOpen) return;
                event.preventDefault();
                setDesktopLifeMode(null);
                desktopLifeButton.current?.focus();
              }}
            >
              <div className={`group relative inline-flex items-center whitespace-nowrap text-sm font-semibold transition after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-2.5 after:h-0.5 after:bg-[#6f4e37] ${lifeIsActive ? "text-[#2b2119] after:scale-x-100" : "text-[#6f4e37] after:scale-x-0 hover:after:scale-x-100"}`}>
                <Link href={lifeHref} aria-current={pathname === lifeHref ? "page" : undefined} onClick={() => setDesktopLifeMode(null)} className="rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a67c52]">
                  {lifeLabel}
                </Link>
              <button
                ref={desktopLifeButton}
                type="button"
                aria-label={lifeToggleLabel}
                aria-expanded={desktopLifeOpen}
                aria-controls="desktop-life-submenu"
                onClick={() => setDesktopLifeMode((mode) => mode === "click" ? null : "click")}
                className="grid min-h-6 min-w-7 place-items-center rounded focus-visible:outline-2 focus-visible:outline-[#a67c52]"
              >
                <ChevronDown className={`size-3.5 transition ${desktopLifeOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              </div>
              <div id="desktop-life-submenu" hidden={!desktopLifeOpen} className="absolute left-1/2 top-full z-20 w-56 -translate-x-1/2 pt-3">
                <div className="rounded-2xl border border-[#e6d8c8] bg-[#fbf7f0] p-2 shadow-xl shadow-[#6f4e37]/10">
                  {lifeItems.map(({ href, label }) => (
                    <Link key={href} href={href} onClick={() => setDesktopLifeMode(null)} aria-current={pathname === href ? "page" : undefined} className={`block rounded-xl px-4 py-3 text-sm font-bold hover:bg-white focus-visible:bg-white focus-visible:outline-2 focus-visible:outline-[#a67c52] ${lifeIsActive && isActive(href) ? "bg-white text-[#2b2119]" : "text-[#6f4e37]"}`}>
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : item.key === "store" ? (
            <div
              key={item.href}
              className="relative py-2"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setDesktopStoreMode((mode) => mode ?? "hover");
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse" && !event.currentTarget.contains(document.activeElement)) {
                  setDesktopStoreMode(null);
                }
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setDesktopStoreMode(null);
              }}
              onKeyDown={(event) => {
                if (event.key !== "Escape" || !desktopStoreOpen) return;
                event.preventDefault();
                setDesktopStoreMode(null);
                desktopStoreButton.current?.focus();
              }}
            >
              <div className={`group relative inline-flex items-center whitespace-nowrap text-sm font-semibold transition after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-2.5 after:h-0.5 after:bg-[#6f4e37] ${storeIsActive ? "text-[#2b2119] after:scale-x-100" : "text-[#6f4e37] after:scale-x-0 hover:after:scale-x-100"}`}>
                <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setDesktopStoreMode(null)} className="rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a67c52]">
                  {storeLabel}
                </Link>
              <button
                ref={desktopStoreButton}
                type="button"
                aria-label={storeToggleLabel}
                aria-expanded={desktopStoreOpen}
                aria-controls="desktop-store-submenu"
                onClick={() => setDesktopStoreMode((mode) => mode === "click" ? null : "click")}
                className="grid min-h-6 min-w-7 place-items-center rounded focus-visible:outline-2 focus-visible:outline-[#a67c52]"
              >
                <ChevronDown className={`size-3.5 transition ${desktopStoreOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              </div>
              <div id="desktop-store-submenu" hidden={!desktopStoreOpen} className="absolute left-1/2 top-full z-20 w-56 -translate-x-1/2 pt-3">
                <div className="rounded-2xl border border-[#e6d8c8] bg-[#fbf7f0] p-2 shadow-xl shadow-[#6f4e37]/10">
                  {storeItems.map(({ href, label }) => (
                    <a key={href} href={href} onClick={() => setDesktopStoreMode(null)} aria-current={pathname === href ? "page" : undefined} className={`block rounded-xl px-4 py-3 text-sm font-bold hover:bg-white focus-visible:bg-white focus-visible:outline-2 focus-visible:outline-[#a67c52] ${storeIsActive && isActive(href) ? "bg-white text-[#2b2119]" : "text-[#6f4e37]"}`}>
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative whitespace-nowrap py-2 text-sm font-semibold transition after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-[#6f4e37] after:transition-transform hover:text-[#2b2119] ${isActive(item.href) ? "text-[#2b2119] after:scale-x-100" : "text-[#6f4e37] after:scale-x-0 hover:after:scale-x-100"}`}
            >
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 xl:gap-3">
          <div className="hidden items-center rounded-full border border-[#d9c7b4] bg-white p-1 text-[11px] font-black xl:flex" aria-label={lang === "ko" ? "언어 선택" : "Language selector"}>
            <Link href={englishHref} hrefLang="en" lang="en" aria-current={lang === "en" ? "page" : undefined} className={`rounded-full px-2.5 py-2 transition ${lang === "en" ? "bg-[#6f4e37] text-white" : "text-[#9a8775] hover:text-[#2b2119]"}`}>EN</Link>
            <span className="text-[#d8c3ad]" aria-hidden="true">|</span>
            <Link href={koreanHref} hrefLang="ko" lang="ko" aria-current={lang === "ko" ? "page" : undefined} className={`rounded-full px-2.5 py-2 transition ${lang === "ko" ? "bg-[#6f4e37] text-white" : "text-[#9a8775] hover:text-[#2b2119]"}`}>KO</Link>
          </div>
          <AddShortcut language={lang} />
          <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search FourFeetz" aria-haspopup="dialog" aria-expanded={searchOpen} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#d9c7b4] bg-white text-[#6f4e37] transition duration-200 hover:border-[#6f4e37] hover:bg-[#f6eee4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52]">
            <SearchIcon size={20} strokeWidth={2.2} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => setMobileOpen((open) => !open)} aria-expanded={mobileOpen} aria-controls="mobile-navigation" aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} className="flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-[#d9c7b4] bg-white text-[#6f4e37] transition hover:border-[#6f4e37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52] xl:hidden">
            <span className={`h-0.5 w-5 bg-current transition ${mobileOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-current transition ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-current transition ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>
      <div id="mobile-navigation" inert={!mobileOpen} className={`border-t border-[#e6d8c8] bg-[#fbf7f0] transition-[max-height,opacity] duration-300 xl:hidden ${mobileOpen ? "max-h-[calc(100dvh-5rem)] overflow-y-auto opacity-100" : "max-h-0 overflow-hidden border-t-transparent opacity-0"}`}>
        <nav aria-label="Mobile navigation" className="mx-auto grid max-w-7xl gap-1 px-6 py-4">
          <div className="mb-2 flex items-center gap-2 rounded-xl border border-[#e6d8c8] bg-white p-2 text-xs font-black">
            <Link href={englishHref} hrefLang="en" lang="en" tabIndex={mobileOpen ? 0 : -1} className={`flex-1 rounded-lg px-4 py-2 text-center ${lang === "en" ? "bg-[#6f4e37] text-white" : "text-[#6f4e37]"}`}>EN</Link>
            <Link href={koreanHref} hrefLang="ko" lang="ko" tabIndex={mobileOpen ? 0 : -1} className={`flex-1 rounded-lg px-4 py-2 text-center ${lang === "ko" ? "bg-[#6f4e37] text-white" : "text-[#6f4e37]"}`}>KO</Link>
          </div>
          {activeNavItems.map((item) => item.key === "personal" ? (
            <div key={item.href}>
              <div className={`flex items-stretch rounded-xl transition ${personalIsActive ? "bg-white text-[#2b2119] shadow-sm" : "text-[#6f4e37] hover:bg-white/70 hover:text-[#2b2119]"}`}>
                <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} tabIndex={mobileOpen ? 0 : -1} className="flex flex-1 items-center rounded-l-xl px-4 py-3 text-sm font-bold">
                  {t.nav[item.key]}
                </Link>
                <button type="button" onClick={() => setMobilePersonalOpen((open) => !open)} aria-expanded={mobilePersonalOpen} aria-controls="mobile-personal-submenu" aria-label={lang === "ko" ? `My Pet Story 하위 메뉴 ${mobilePersonalOpen ? "접기" : "펼치기"}` : `${mobilePersonalOpen ? "Collapse" : "Expand"} My Pet Story submenu`} tabIndex={mobileOpen ? 0 : -1} className="grid w-12 place-items-center rounded-r-xl border-l border-[#e6d8c8] text-[#6f4e37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#a67c52]">
                  <ChevronDown className={`size-4 transition ${mobilePersonalOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
              </div>
              <div id="mobile-personal-submenu" className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ${mobilePersonalOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="min-h-0">
                  <Link href={celebrationHref} onClick={closeMobileMenu} aria-current={pathname === celebrationHref ? "page" : undefined} tabIndex={mobileOpen && mobilePersonalOpen ? 0 : -1} className={`ml-4 mt-1 block rounded-xl border-l-2 border-[#d8c3ad] px-5 py-3 text-sm font-bold transition ${pathname === celebrationHref ? "bg-white text-[#2b2119]" : "text-[#76685d] hover:bg-white/70 hover:text-[#2b2119]"}`}>
                    {celebrationLabel}
                  </Link>
                  <Link href={memorialHref} aria-current={pathname === memorialHref ? "page" : undefined} tabIndex={mobileOpen && mobilePersonalOpen ? 0 : -1} className={`ml-4 mt-1 block rounded-xl border-l-2 border-[#d8c3ad] px-5 py-3 text-sm font-bold transition ${pathname === memorialHref ? "bg-white text-[#2b2119]" : "text-[#76685d] hover:bg-white/70 hover:text-[#2b2119]"}`}>
                    {memorialLabel}
                  </Link>
                  <Link href={mindHref} aria-current={pathname === mindHref ? "page" : undefined} tabIndex={mobileOpen && mobilePersonalOpen ? 0 : -1} className={`ml-4 mt-1 block rounded-xl border-l-2 border-[#d8c3ad] px-5 py-3 text-sm font-bold transition ${pathname === mindHref ? "bg-white text-[#2b2119]" : "text-[#76685d] hover:bg-white/70 hover:text-[#2b2119]"}`}>
                    {mindLabel}
                  </Link>
                  <Link href={mvHref} aria-current={pathname === mvHref ? "page" : undefined} onClick={closeMobileMenu} tabIndex={mobileOpen && mobilePersonalOpen ? 0 : -1} className={`ml-4 mt-1 block rounded-xl border-l-2 border-[#d8c3ad] px-5 py-3 text-sm font-bold transition ${pathname === mvHref ? "bg-white text-[#2b2119]" : "text-[#76685d] hover:bg-white/70 hover:text-[#2b2119]"}`}>
                    {mvLabel}
                  </Link>
                </div>
              </div>
            </div>
          ) : item.key === "videos" ? (
            <div key={item.href}>
              <div className={`flex items-stretch rounded-xl transition ${videoIsActive ? "bg-white text-[#2b2119] shadow-sm" : "text-[#6f4e37] hover:bg-white/70"}`}>
                <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={closeMobileMenu} className="flex flex-1 items-center rounded-l-xl px-4 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-[#a67c52]">
                  {videoLabel}
                </Link>
                <button type="button" aria-label={videoToggleLabel} aria-expanded={mobileVideoOpen} aria-controls="mobile-video-submenu" onClick={() => setMobileVideoOpen((open) => !open)} className="grid w-12 shrink-0 place-items-center rounded-r-xl border-l border-[#e6d8c8] focus-visible:outline-2 focus-visible:outline-[#a67c52]">
                  <ChevronDown className={`size-4 transition ${mobileVideoOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
              </div>
              <div id="mobile-video-submenu" hidden={!mobileVideoOpen}>
                {videoItems.map(({ href, label }) => (
                  <Link key={href} href={href} onClick={closeMobileMenu} aria-current={pathname === href ? "page" : undefined} className={`ml-4 mt-1 block rounded-xl border-l-2 border-[#d8c3ad] px-5 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-[#a67c52] ${videoIsActive && isActive(href) ? "bg-white text-[#2b2119]" : "text-[#76685d] hover:bg-white/70"}`}>
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ) : item.key === "tools" ? (
            <div key={item.href}>
              <div className={`flex items-stretch rounded-xl transition ${lifeIsActive ? "bg-white text-[#2b2119] shadow-sm" : "text-[#6f4e37] hover:bg-white/70"}`}>
                <Link href={lifeHref} aria-current={pathname === lifeHref ? "page" : undefined} onClick={closeMobileMenu} className="flex flex-1 items-center rounded-l-xl px-4 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-[#a67c52]">
                  {lifeLabel}
                </Link>
                <button type="button" aria-label={lifeToggleLabel} aria-expanded={mobileLifeOpen} aria-controls="mobile-life-submenu" onClick={() => setMobileLifeOpen((open) => !open)} className="grid w-12 shrink-0 place-items-center rounded-r-xl border-l border-[#e6d8c8] focus-visible:outline-2 focus-visible:outline-[#a67c52]">
                  <ChevronDown className={`size-4 transition ${mobileLifeOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
              </div>
              <div id="mobile-life-submenu" hidden={!mobileLifeOpen}>
                {lifeItems.map(({ href, label }) => (
                  <Link key={href} href={href} onClick={closeMobileMenu} aria-current={pathname === href ? "page" : undefined} className={`ml-4 mt-1 block rounded-xl border-l-2 border-[#d8c3ad] px-5 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-[#a67c52] ${lifeIsActive && isActive(href) ? "bg-white text-[#2b2119]" : "text-[#76685d] hover:bg-white/70"}`}>
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ) : item.key === "store" ? (
            <div key={item.href}>
              <div className={`flex items-stretch rounded-xl transition ${storeIsActive ? "bg-white text-[#2b2119] shadow-sm" : "text-[#6f4e37] hover:bg-white/70"}`}>
                <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={closeMobileMenu} className="flex flex-1 items-center rounded-l-xl px-4 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-[#a67c52]">
                  {storeLabel}
                </Link>
                <button type="button" aria-label={storeToggleLabel} aria-expanded={mobileStoreOpen} aria-controls="mobile-store-submenu" onClick={() => setMobileStoreOpen((open) => !open)} className="grid w-12 shrink-0 place-items-center rounded-r-xl border-l border-[#e6d8c8] focus-visible:outline-2 focus-visible:outline-[#a67c52]">
                  <ChevronDown className={`size-4 transition ${mobileStoreOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
              </div>
              <div id="mobile-store-submenu" hidden={!mobileStoreOpen}>
                {storeItems.map(({ href, label }) => (
                  <a key={href} href={href} onClick={closeMobileMenu} aria-current={pathname === href ? "page" : undefined} className={`ml-4 mt-1 block rounded-xl border-l-2 border-[#d8c3ad] px-5 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-[#a67c52] ${storeIsActive && isActive(href) ? "bg-white text-[#2b2119]" : "text-[#76685d] hover:bg-white/70"}`}>
                    {label}
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <Link key={item.href} href={item.href} onClick={closeMobileMenu} aria-current={isActive(item.href) ? "page" : undefined} tabIndex={mobileOpen ? 0 : -1} className={`rounded-xl px-4 py-3 text-sm font-bold transition ${isActive(item.href) ? "bg-white text-[#2b2119] shadow-sm" : "text-[#6f4e37] hover:bg-white/70 hover:text-[#2b2119]"}`}>
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>
      </div>
      {searchOpen ? <SearchModal onClose={closeSearch} /> : null}
    </header>
  );
}
