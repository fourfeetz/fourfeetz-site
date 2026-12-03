(()=>{"use strict";module.exports = [
"[project]/components/Footer.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LanguageProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/LanguageProvider.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/localization.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const footerLinks = [
    {
        href: "/services/personal-pet-video",
        koreanHref: "/ko/services/personal-pet-video",
        label: "My Pet Story"
    },
    {
        href: "/services/pet-memorial-video",
        koreanHref: "/ko/services/pet-memorial-video",
        label: "Memorial Video"
    },
    {
        href: "/services",
        koreanHref: "/ko/services/pet-video",
        label: "Pet Business Content",
        koreanOnly: true
    },
    {
        href: "/videos",
        label: "Videos"
    },
    {
        href: "/characters",
        label: "Characters"
    },
    {
        href: "/insights",
        label: "Insights"
    },
    {
        href: "/news",
        koreanHref: "/ko/news",
        label: "News",
        koreanOnly: true
    },
    {
        href: "/resources",
        label: "Resources"
    },
    {
        href: "/store",
        label: "Store"
    },
    {
        href: "/services",
        label: "Services"
    },
    {
        href: "/tools",
        label: "Production Tools"
    },
    {
        href: "/about",
        label: "About"
    },
    {
        href: "/editorial-policy",
        koreanHref: "/ko/editorial-policy",
        label: "Editorial Policy"
    },
    {
        href: "/privacy",
        koreanHref: "/ko/privacy",
        label: "Privacy"
    },
    {
        href: "/refund-policy",
        koreanHref: "/ko/refund-policy",
        label: "Refund Policy"
    },
    {
        href: "/terms",
        koreanHref: "/ko/terms",
        label: "Terms"
    },
    {
        href: "/contact",
        koreanHref: "/ko/contact",
        label: "Contact"
    }
];
function Footer() {
    const { lang } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LanguageProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const labels = lang === "ko" ? {
        Videos: "영상",
        Characters: "캐릭터",
        Insights: "인사이트",
        News: "뉴스",
        Resources: "리소스",
        Store: "스토어",
        Services: "제작 의뢰",
        "Production Tools": "제작 도구",
        About: "소개",
        "Editorial Policy": "편집 및 AI 원칙",
        Privacy: "개인정보 처리방침",
        "Refund Policy": "환불정책",
        Terms: "이용약관",
        Contact: "문의",
        "My Pet Story": "My Pet Story",
        "Memorial Video": "추모영상",
        "Pet Business Content": "업체용 콘텐츠"
    } : {};
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "border-t border-[#e6d8c8] bg-[#fffdf8] px-6 py-12 print:hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto grid max-w-7xl gap-8 md:grid-cols-[minmax(260px,0.55fr)_minmax(0,1.45fr)]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                            src: "/images/ui/logos/fourfeetz-logo.png",
                            alt: "FourFeetz Studios",
                            width: 700,
                            height: 180,
                            className: "h-auto w-[260px]"
                        }, void 0, false, {
                            fileName: "[project]/components/Footer.tsx",
                            lineNumber: 54,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/Footer.tsx",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-x-4 gap-y-3 text-sm font-bold text-[#6f4e37] md:justify-end lg:gap-x-3",
                        children: footerLinks.filter((item)=>lang === "ko" || !("koreanOnly" in item && item.koreanOnly)).map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: lang === "ko" && item.koreanHref ? item.koreanHref : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localizedHref"])(item.href, lang),
                                className: "whitespace-nowrap hover:text-[#2b2119]",
                                children: labels[item.label] ?? item.label
                            }, `${item.href}-${item.label}`, false, {
                                fileName: "[project]/components/Footer.tsx",
                                lineNumber: 64,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/Footer.tsx",
                        lineNumber: 62,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Footer.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto mt-10 max-w-7xl border-t border-[#e6d8c8] pt-6 text-sm text-[#9a8775]",
                children: [
                    lang === "ko" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mb-2 leading-6",
                        children: "포피츠(FourFeetz) · 대표 박민식 · 사업자등록번호 865-16-02920 · 주소 경상남도 김해시 생림면 마사로 181 · Tel. 070-4284-3201 · 이메일 fourfeetzstudio@gmail.com"
                    }, void 0, false, {
                        fileName: "[project]/components/Footer.tsx",
                        lineNumber: 72,
                        columnNumber: 11
                    }, this) : null,
                    "© 2026 FourFeetz Studios. All rights reserved."
                ]
            }, void 0, true, {
                fileName: "[project]/components/Footer.tsx",
                lineNumber: 70,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Footer.tsx",
        lineNumber: 51,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/Header.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/i18n.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/localization.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LanguageProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/LanguageProvider.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SearchModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SearchModal.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
function Header() {
    const { lang, t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LanguageProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const [mobileOpen, setMobileOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mobilePersonalOpen, setMobilePersonalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [searchOpen, setSearchOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const closeMenus = window.setTimeout(()=>{
            setMobileOpen(false);
            setMobilePersonalOpen(false);
            setSearchOpen(false);
        }, 0);
        return ()=>window.clearTimeout(closeMenus);
    }, [
        pathname
    ]);
    const closeSearch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>setSearchOpen(false), []);
    function isActive(href) {
        return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
    }
    const activeNavItems = lang === "ko" ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["koreanNavItems"] : __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["navItems"];
    const homeHref = lang === "ko" ? "/ko" : "/en";
    const englishHref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toEnglishPath"])(pathname);
    const koreanHref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toKoreanPath"])(pathname);
    const personalHref = lang === "ko" ? "/ko/services/personal-pet-video" : "/services/personal-pet-video";
    const memorialHref = lang === "ko" ? "/ko/services/pet-memorial-video" : "/services/pet-memorial-video";
    const memorialLabel = lang === "ko" ? "추모영상" : "Memorial Video";
    const personalIsActive = isActive(personalHref) || isActive(memorialHref);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-50 border-b border-[#e6d8c8] bg-[#fbf7f0]/90 backdrop-blur-xl print:hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto flex max-w-[1440px] items-center gap-3 px-6 py-4 xl:gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: homeHref,
                        className: "relative shrink-0 min-[1400px]:translate-x-[66px]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                            src: "/images/ui/logos/fourfeetz-logo.png",
                            alt: "FourFeetz Studios",
                            width: 240,
                            height: 80,
                            priority: true,
                            className: "h-auto w-[170px] 2xl:w-[185px]"
                        }, void 0, false, {
                            fileName: "[project]/components/Header.tsx",
                            lineNumber: 48,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/Header.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Primary navigation",
                        className: "hidden min-w-0 flex-1 items-center justify-center gap-3 xl:flex min-[1400px]:gap-[0.7cm]",
                        children: activeNavItems.map((item)=>item.key === "personal" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "group/menu relative py-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: item.href,
                                        "aria-current": pathname === item.href ? "page" : undefined,
                                        className: `relative inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold transition after:absolute after:inset-x-0 after:-bottom-2.5 after:h-0.5 after:origin-left after:bg-[#6f4e37] after:transition-transform hover:text-[#2b2119] ${personalIsActive ? "text-[#2b2119] after:scale-x-100" : "text-[#6f4e37] after:scale-x-0 hover:after:scale-x-100"}`,
                                        children: [
                                            t.nav[item.key],
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                className: "size-3.5 transition group-hover/menu:rotate-180 group-focus-within/menu:rotate-180",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/components/Header.tsx",
                                                lineNumber: 67,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/Header.tsx",
                                        lineNumber: 61,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "invisible absolute left-1/2 top-full z-20 w-48 -translate-x-1/2 pt-3 opacity-0 transition duration-150 group-hover/menu:visible group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:opacity-100",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "rounded-2xl border border-[#e6d8c8] bg-[#fbf7f0] p-2 shadow-xl shadow-[#6f4e37]/10",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: memorialHref,
                                                "aria-current": pathname === memorialHref ? "page" : undefined,
                                                className: "block rounded-xl px-4 py-3 text-sm font-bold text-[#6f4e37] transition hover:bg-white hover:text-[#2b2119] focus-visible:bg-white focus-visible:text-[#2b2119] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52]",
                                                children: memorialLabel
                                            }, void 0, false, {
                                                fileName: "[project]/components/Header.tsx",
                                                lineNumber: 71,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/Header.tsx",
                                            lineNumber: 70,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/Header.tsx",
                                        lineNumber: 69,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, item.href, true, {
                                fileName: "[project]/components/Header.tsx",
                                lineNumber: 60,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: item.href,
                                "aria-current": isActive(item.href) ? "page" : undefined,
                                className: `relative whitespace-nowrap py-2 text-sm font-semibold transition after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-[#6f4e37] after:transition-transform hover:text-[#2b2119] ${isActive(item.href) ? "text-[#2b2119] after:scale-x-100" : "text-[#6f4e37] after:scale-x-0 hover:after:scale-x-100"}`,
                                children: t.nav[item.key]
                            }, item.href, false, {
                                fileName: "[project]/components/Header.tsx",
                                lineNumber: 78,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/Header.tsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ml-auto flex shrink-0 items-center gap-2 xl:gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hidden items-center rounded-full border border-[#d9c7b4] bg-white p-1 text-[11px] font-black xl:flex",
                                "aria-label": lang === "ko" ? "언어 선택" : "Language selector",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: englishHref,
                                        hrefLang: "en",
                                        lang: "en",
                                        "aria-current": lang === "en" ? "page" : undefined,
                                        className: `rounded-full px-2.5 py-2 transition ${lang === "en" ? "bg-[#6f4e37] text-white" : "text-[#9a8775] hover:text-[#2b2119]"}`,
                                        children: "EN"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Header.tsx",
                                        lineNumber: 91,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#d8c3ad]",
                                        "aria-hidden": "true",
                                        children: "|"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Header.tsx",
                                        lineNumber: 92,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: koreanHref,
                                        hrefLang: "ko",
                                        lang: "ko",
                                        "aria-current": lang === "ko" ? "page" : undefined,
                                        className: `rounded-full px-2.5 py-2 transition ${lang === "ko" ? "bg-[#6f4e37] text-white" : "text-[#9a8775] hover:text-[#2b2119]"}`,
                                        children: "KO"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Header.tsx",
                                        lineNumber: 93,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Header.tsx",
                                lineNumber: 90,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setSearchOpen(true),
                                "aria-label": "Search FourFeetz",
                                "aria-haspopup": "dialog",
                                "aria-expanded": searchOpen,
                                className: "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#d9c7b4] bg-white text-[#6f4e37] transition duration-200 hover:border-[#6f4e37] hover:bg-[#f6eee4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                    size: 20,
                                    strokeWidth: 2.2,
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/components/Header.tsx",
                                    lineNumber: 96,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/Header.tsx",
                                lineNumber: 95,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setMobileOpen((open)=>!open),
                                "aria-expanded": mobileOpen,
                                "aria-controls": "mobile-navigation",
                                "aria-label": mobileOpen ? "Close navigation menu" : "Open navigation menu",
                                className: "flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-[#d9c7b4] bg-white text-[#6f4e37] transition hover:border-[#6f4e37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52] xl:hidden",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `h-0.5 w-5 bg-current transition ${mobileOpen ? "translate-y-2 rotate-45" : ""}`
                                    }, void 0, false, {
                                        fileName: "[project]/components/Header.tsx",
                                        lineNumber: 99,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `h-0.5 w-5 bg-current transition ${mobileOpen ? "opacity-0" : ""}`
                                    }, void 0, false, {
                                        fileName: "[project]/components/Header.tsx",
                                        lineNumber: 100,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `h-0.5 w-5 bg-current transition ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`
                                    }, void 0, false, {
                                        fileName: "[project]/components/Header.tsx",
                                        lineNumber: 101,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Header.tsx",
                                lineNumber: 98,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Header.tsx",
                        lineNumber: 89,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Header.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "mobile-navigation",
                className: `overflow-hidden border-t border-[#e6d8c8] bg-[#fbf7f0] transition-[max-height,opacity] duration-300 xl:hidden ${mobileOpen ? "max-h-[640px] opacity-100" : "max-h-0 border-t-transparent opacity-0"}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    "aria-label": "Mobile navigation",
                    className: "mx-auto grid max-w-7xl gap-1 px-6 py-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-2 flex items-center gap-2 rounded-xl border border-[#e6d8c8] bg-white p-2 text-xs font-black",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: englishHref,
                                    hrefLang: "en",
                                    lang: "en",
                                    tabIndex: mobileOpen ? 0 : -1,
                                    className: `flex-1 rounded-lg px-4 py-2 text-center ${lang === "en" ? "bg-[#6f4e37] text-white" : "text-[#6f4e37]"}`,
                                    children: "EN"
                                }, void 0, false, {
                                    fileName: "[project]/components/Header.tsx",
                                    lineNumber: 108,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: koreanHref,
                                    hrefLang: "ko",
                                    lang: "ko",
                                    tabIndex: mobileOpen ? 0 : -1,
                                    className: `flex-1 rounded-lg px-4 py-2 text-center ${lang === "ko" ? "bg-[#6f4e37] text-white" : "text-[#6f4e37]"}`,
                                    children: "KO"
                                }, void 0, false, {
                                    fileName: "[project]/components/Header.tsx",
                                    lineNumber: 109,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Header.tsx",
                            lineNumber: 107,
                            columnNumber: 11
                        }, this),
                        activeNavItems.map((item)=>item.key === "personal" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `flex items-stretch rounded-xl transition ${personalIsActive ? "bg-white text-[#2b2119] shadow-sm" : "text-[#6f4e37] hover:bg-white/70 hover:text-[#2b2119]"}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: item.href,
                                                "aria-current": pathname === item.href ? "page" : undefined,
                                                tabIndex: mobileOpen ? 0 : -1,
                                                className: "flex flex-1 items-center rounded-l-xl px-4 py-3 text-sm font-bold",
                                                children: t.nav[item.key]
                                            }, void 0, false, {
                                                fileName: "[project]/components/Header.tsx",
                                                lineNumber: 114,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setMobilePersonalOpen((open)=>!open),
                                                "aria-expanded": mobilePersonalOpen,
                                                "aria-controls": "mobile-personal-submenu",
                                                "aria-label": lang === "ko" ? `My Pet Story 하위 메뉴 ${mobilePersonalOpen ? "접기" : "펼치기"}` : `${mobilePersonalOpen ? "Collapse" : "Expand"} My Pet Story submenu`,
                                                tabIndex: mobileOpen ? 0 : -1,
                                                className: "grid w-12 place-items-center rounded-r-xl border-l border-[#e6d8c8] text-[#6f4e37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#a67c52]",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                    className: `size-4 transition ${mobilePersonalOpen ? "rotate-180" : ""}`,
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/Header.tsx",
                                                    lineNumber: 118,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/Header.tsx",
                                                lineNumber: 117,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/Header.tsx",
                                        lineNumber: 113,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        id: "mobile-personal-submenu",
                                        className: `grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ${mobilePersonalOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "min-h-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: memorialHref,
                                                "aria-current": pathname === memorialHref ? "page" : undefined,
                                                tabIndex: mobileOpen && mobilePersonalOpen ? 0 : -1,
                                                className: `ml-4 mt-1 block rounded-xl border-l-2 border-[#d8c3ad] px-5 py-3 text-sm font-bold transition ${pathname === memorialHref ? "bg-white text-[#2b2119]" : "text-[#76685d] hover:bg-white/70 hover:text-[#2b2119]"}`,
                                                children: memorialLabel
                                            }, void 0, false, {
                                                fileName: "[project]/components/Header.tsx",
                                                lineNumber: 123,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/Header.tsx",
                                            lineNumber: 122,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/Header.tsx",
                                        lineNumber: 121,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, item.href, true, {
                                fileName: "[project]/components/Header.tsx",
                                lineNumber: 112,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: item.href,
                                "aria-current": isActive(item.href) ? "page" : undefined,
                                tabIndex: mobileOpen ? 0 : -1,
                                className: `rounded-xl px-4 py-3 text-sm font-bold transition ${isActive(item.href) ? "bg-white text-[#2b2119] shadow-sm" : "text-[#6f4e37] hover:bg-white/70 hover:text-[#2b2119]"}`,
                                children: t.nav[item.key]
                            }, item.href, false, {
                                fileName: "[project]/components/Header.tsx",
                                lineNumber: 130,
                                columnNumber: 13
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Header.tsx",
                    lineNumber: 106,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Header.tsx",
                lineNumber: 105,
                columnNumber: 7
            }, this),
            searchOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SearchModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                onClose: closeSearch
            }, void 0, false, {
                fileName: "[project]/components/Header.tsx",
                lineNumber: 136,
                columnNumber: 21
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/components/Header.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/InfolinksConsent.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>InfolinksConsent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/script.js [app-ssr] (ecmascript)");
"use client";
;
;
;
const CONSENT_STORAGE_KEY = "fourfeetz-advertising-consent";
const copy = {
    en: {
        title: "Advertising choices",
        description: "With your permission, Infolinks may use cookies and similar technologies to provide and measure advertising. No Infolinks script is loaded before you accept.",
        accept: "Allow advertising",
        decline: "Decline",
        manage: "Ad privacy",
        privacy: "Privacy Policy"
    },
    ko: {
        title: "광고 개인정보 선택",
        description: "동의하면 Infolinks가 광고 제공과 측정을 위해 쿠키 및 유사 기술을 사용할 수 있습니다. 동의 전에는 Infolinks 스크립트를 불러오지 않습니다.",
        accept: "광고 허용",
        decline: "거부",
        manage: "광고 개인정보",
        privacy: "개인정보 처리방침"
    }
};
function InfolinksConsent({ language, pid, wsid }) {
    const [consent, setConsent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const labels = copy[language];
    const privacyHref = language === "ko" ? "/ko/privacy" : "/privacy";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const restoreConsent = window.setTimeout(()=>{
            const savedConsent = window.localStorage.getItem(CONSENT_STORAGE_KEY);
            if (savedConsent === "accepted" || savedConsent === "declined") {
                setConsent(savedConsent);
                return;
            }
            setIsOpen(true);
        }, 0);
        return ()=>window.clearTimeout(restoreConsent);
    }, []);
    function saveConsent(nextConsent) {
        window.localStorage.setItem(CONSENT_STORAGE_KEY, nextConsent);
        if (consent === "accepted" && nextConsent === "declined") {
            window.location.reload();
            return;
        }
        setConsent(nextConsent);
        setIsOpen(false);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            consent === "accepted" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        id: "fourfeetz-infolinks-config",
                        strategy: "afterInteractive",
                        children: `window.infolinks_pid=${pid};window.infolinks_wsid=${wsid};`
                    }, void 0, false, {
                        fileName: "[project]/components/InfolinksConsent.tsx",
                        lineNumber: 62,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        id: "fourfeetz-infolinks-main",
                        src: "https://resources.infolinks.com/js/infolinks_main.js",
                        strategy: "lazyOnload"
                    }, void 0, false, {
                        fileName: "[project]/components/InfolinksConsent.tsx",
                        lineNumber: 65,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/InfolinksConsent.tsx",
                lineNumber: 61,
                columnNumber: 9
            }, this) : null,
            isOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-label": labels.title,
                className: "fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-3xl rounded-3xl border border-[#decdb9] bg-[#fffaf3] p-5 shadow-2xl md:p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-lg font-black text-[#2b2119]",
                        children: labels.title
                    }, void 0, false, {
                        fileName: "[project]/components/InfolinksConsent.tsx",
                        lineNumber: 71,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm leading-6 text-[#665a50]",
                        children: labels.description
                    }, void 0, false, {
                        fileName: "[project]/components/InfolinksConsent.tsx",
                        lineNumber: 72,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-4 flex flex-wrap items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>saveConsent("accepted"),
                                className: "rounded-full bg-[#6f4e37] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#513728] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52] focus-visible:ring-offset-2",
                                children: labels.accept
                            }, void 0, false, {
                                fileName: "[project]/components/InfolinksConsent.tsx",
                                lineNumber: 74,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>saveConsent("declined"),
                                className: "rounded-full border border-[#a67c52] px-5 py-2.5 text-sm font-bold text-[#6f4e37] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52] focus-visible:ring-offset-2",
                                children: labels.decline
                            }, void 0, false, {
                                fileName: "[project]/components/InfolinksConsent.tsx",
                                lineNumber: 77,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: privacyHref,
                                className: "text-sm font-bold text-[#6f4e37] underline underline-offset-4",
                                children: labels.privacy
                            }, void 0, false, {
                                fileName: "[project]/components/InfolinksConsent.tsx",
                                lineNumber: 80,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/InfolinksConsent.tsx",
                        lineNumber: 73,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/InfolinksConsent.tsx",
                lineNumber: 70,
                columnNumber: 9
            }, this) : consent ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>setIsOpen(true),
                className: "fixed bottom-3 left-3 z-[99] rounded-full border border-[#decdb9] bg-[#fffaf3] px-3 py-2 text-xs font-bold text-[#6f4e37] shadow-md hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52] focus-visible:ring-offset-2",
                children: labels.manage
            }, void 0, false, {
                fileName: "[project]/components/InfolinksConsent.tsx",
                lineNumber: 84,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/components/InfolinksConsent.tsx",
        lineNumber: 59,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/LanguageProvider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LanguageProvider",
    ()=>LanguageProvider,
    "useLanguage",
    ()=>useLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/i18n.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/localization.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const LanguageContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(null);
function LanguageProvider({ children }) {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const lang = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSiteLanguage"])(pathname);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LanguageContext.Provider, {
        value: {
            lang,
            t: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dict"][lang]
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/components/LanguageProvider.tsx",
        lineNumber: 18,
        columnNumber: 10
    }, this);
}
function useLanguage() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(LanguageContext);
    if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
    return context;
}
}),
"[project]/components/RelatedPosts.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RelatedPosts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$contentIndex$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/contentIndex.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function RelatedPosts() {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const related = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$contentIndex$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getRelatedContent"])(pathname, 4);
    if (!related.length) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "aria-labelledby": "related-posts-title",
        className: "border-t border-[#eadfce] bg-white px-6 py-20 md:py-24",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-7xl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm font-black uppercase tracking-[0.35em] text-[#a67c52]",
                    children: "Continue Exploring"
                }, void 0, false, {
                    fileName: "[project]/components/RelatedPosts.tsx",
                    lineNumber: 17,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    id: "related-posts-title",
                    className: "mt-3 text-4xl font-black tracking-tight text-[#2b2119] md:text-6xl",
                    children: "Related Posts"
                }, void 0, false, {
                    fileName: "[project]/components/RelatedPosts.tsx",
                    lineNumber: 18,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
                    children: related.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: item.href,
                            "aria-label": `Open related post: ${item.title}`,
                            className: "group flex min-h-56 flex-col rounded-3xl border border-[#eadfce] bg-[#fffdf8] p-6 shadow-sm transition duration-200 hover:-translate-y-[3px] hover:shadow-lg hover:shadow-[#6f4e37]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6f4e37] focus-visible:ring-offset-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs font-black uppercase tracking-[0.18em] text-[#a67c52]",
                                            children: item.type
                                        }, void 0, false, {
                                            fileName: "[project]/components/RelatedPosts.tsx",
                                            lineNumber: 23,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            size: 18,
                                            className: "text-[#a67c52] transition-transform duration-200 group-hover:translate-x-1",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/components/RelatedPosts.tsx",
                                            lineNumber: 24,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/RelatedPosts.tsx",
                                    lineNumber: 22,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "mt-4 text-xl font-black leading-snug text-[#2b2119]",
                                    children: item.title
                                }, void 0, false, {
                                    fileName: "[project]/components/RelatedPosts.tsx",
                                    lineNumber: 26,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-3 line-clamp-3 text-sm leading-6 text-[#76685d]",
                                    children: item.description
                                }, void 0, false, {
                                    fileName: "[project]/components/RelatedPosts.tsx",
                                    lineNumber: 27,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-auto pt-6 text-xs font-bold text-[#9a8775]",
                                    children: item.category
                                }, void 0, false, {
                                    fileName: "[project]/components/RelatedPosts.tsx",
                                    lineNumber: 28,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, item.href, true, {
                            fileName: "[project]/components/RelatedPosts.tsx",
                            lineNumber: 21,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/RelatedPosts.tsx",
                    lineNumber: 19,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/RelatedPosts.tsx",
            lineNumber: 16,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/RelatedPosts.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/SearchModal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SearchModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-ssr] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$contentIndex$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/contentIndex.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function normalize(value) {
    return value.trim().toLocaleLowerCase();
}
function SearchModal({ onClose }) {
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const dialogRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const results = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const normalizedQuery = normalize(query);
        if (!normalizedQuery) return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$contentIndex$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["searchableContent"].slice(0, 10);
        return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$contentIndex$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["searchableContent"].filter((item)=>[
                item.title,
                item.description,
                item.type,
                item.category,
                ...item.characters ?? [],
                ...item.tools ?? [],
                ...item.keywords ?? []
            ].join(" ").toLocaleLowerCase().includes(normalizedQuery)).slice(0, 12);
    }, [
        query
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const previouslyFocused = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        inputRef.current?.focus();
        function handleKeyDown(event) {
            if (event.key === "Escape") {
                event.preventDefault();
                onClose();
                return;
            }
            if (event.key !== "Tab" || !dialogRef.current) return;
            const focusable = Array.from(dialogRef.current.querySelectorAll('input, button, a[href], [tabindex]:not([tabindex="-1"])'));
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
        document.addEventListener("keydown", handleKeyDown);
        return ()=>{
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
            previouslyFocused?.focus();
        };
    }, [
        onClose
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-[100] flex items-start justify-center bg-[#2b2119]/55 p-4 pt-[8vh] backdrop-blur-sm sm:p-6 sm:pt-[10vh]",
        onMouseDown: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: dialogRef,
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "site-search-title",
            className: "flex max-h-[82vh] w-full max-w-3xl flex-col overflow-hidden rounded-[28px] border border-[#eadfce] bg-[#fffdf8] shadow-2xl shadow-black/20",
            onMouseDown: (event)=>event.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-6 border-b border-[#eadfce] p-5 sm:p-7",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-black uppercase tracking-[0.3em] text-[#a67c52]",
                                    children: "Discover FourFeetz"
                                }, void 0, false, {
                                    fileName: "[project]/components/SearchModal.tsx",
                                    lineNumber: 77,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    id: "site-search-title",
                                    className: "mt-2 text-2xl font-black text-[#2b2119] sm:text-3xl",
                                    children: "Search"
                                }, void 0, false, {
                                    fileName: "[project]/components/SearchModal.tsx",
                                    lineNumber: 78,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/SearchModal.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: onClose,
                            "aria-label": "Close search",
                            className: "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#d9c7b4] bg-white text-[#6f4e37] transition duration-200 hover:border-[#6f4e37] hover:bg-[#f6eee4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52]",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                size: 19,
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/SearchModal.tsx",
                                lineNumber: 81,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/SearchModal.tsx",
                            lineNumber: 80,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/SearchModal.tsx",
                    lineNumber: 75,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-5 pb-3 sm:p-7 sm:pb-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            htmlFor: "global-search-input",
                            className: "sr-only",
                            children: "Search Films, Shorts, Characters, Insights, and Resources"
                        }, void 0, false, {
                            fileName: "[project]/components/SearchModal.tsx",
                            lineNumber: 86,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-3 rounded-2xl border border-[#d9c7b4] bg-white px-4 focus-within:border-[#6f4e37] focus-within:ring-2 focus-within:ring-[#a67c52]/25",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                    size: 20,
                                    className: "shrink-0 text-[#a67c52]",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/components/SearchModal.tsx",
                                    lineNumber: 88,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    ref: inputRef,
                                    id: "global-search-input",
                                    type: "search",
                                    value: query,
                                    onChange: (event)=>setQuery(event.target.value),
                                    placeholder: "Search films, characters, tools...",
                                    autoComplete: "off",
                                    className: "min-w-0 flex-1 bg-transparent py-4 text-base font-semibold text-[#2b2119] outline-none placeholder:text-[#9a8775]"
                                }, void 0, false, {
                                    fileName: "[project]/components/SearchModal.tsx",
                                    lineNumber: 89,
                                    columnNumber: 13
                                }, this),
                                query ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setQuery(""),
                                    className: "text-xs font-black uppercase tracking-[0.14em] text-[#6f4e37] hover:text-[#2b2119]",
                                    children: "Clear"
                                }, void 0, false, {
                                    fileName: "[project]/components/SearchModal.tsx",
                                    lineNumber: 90,
                                    columnNumber: 22
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/SearchModal.tsx",
                            lineNumber: 87,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/SearchModal.tsx",
                    lineNumber: 85,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "overflow-y-auto px-5 pb-5 sm:px-7 sm:pb-7",
                    "aria-live": "polite",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-3 flex items-center justify-between gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-black uppercase tracking-[0.2em] text-[#a67c52]",
                                    children: query ? "Results" : "Explore"
                                }, void 0, false, {
                                    fileName: "[project]/components/SearchModal.tsx",
                                    lineNumber: 96,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-bold text-[#9a8775]",
                                    children: [
                                        results.length,
                                        " ",
                                        results.length === 1 ? "result" : "results"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/SearchModal.tsx",
                                    lineNumber: 97,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/SearchModal.tsx",
                            lineNumber: 95,
                            columnNumber: 11
                        }, this),
                        results.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid gap-3 sm:grid-cols-2",
                            children: results.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.href,
                                    onClick: onClose,
                                    "aria-label": `Open ${item.title}`,
                                    className: "group rounded-2xl border border-[#eadfce] bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#d4b99d] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6f4e37]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-start justify-between gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "rounded-full bg-[#f2e8dc] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#6f4e37]",
                                                    children: item.type
                                                }, void 0, false, {
                                                    fileName: "[project]/components/SearchModal.tsx",
                                                    lineNumber: 105,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                    size: 17,
                                                    className: "text-[#a67c52] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/SearchModal.tsx",
                                                    lineNumber: 106,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/SearchModal.tsx",
                                            lineNumber: 104,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "mt-3 text-lg font-black leading-snug text-[#2b2119]",
                                            children: item.title
                                        }, void 0, false, {
                                            fileName: "[project]/components/SearchModal.tsx",
                                            lineNumber: 108,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-2 line-clamp-2 text-sm leading-6 text-[#76685d]",
                                            children: item.description
                                        }, void 0, false, {
                                            fileName: "[project]/components/SearchModal.tsx",
                                            lineNumber: 109,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, `${item.type}-${item.href}-${item.title}`, true, {
                                    fileName: "[project]/components/SearchModal.tsx",
                                    lineNumber: 103,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/SearchModal.tsx",
                            lineNumber: 101,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-2xl border border-dashed border-[#d9c7b4] bg-white p-8 text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-black text-[#2b2119]",
                                    children: "No results found"
                                }, void 0, false, {
                                    fileName: "[project]/components/SearchModal.tsx",
                                    lineNumber: 115,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 text-sm text-[#76685d]",
                                    children: "Try a title, character, category, or production tool."
                                }, void 0, false, {
                                    fileName: "[project]/components/SearchModal.tsx",
                                    lineNumber: 116,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/SearchModal.tsx",
                            lineNumber: 114,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/SearchModal.tsx",
                    lineNumber: 94,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "border-t border-[#eadfce] bg-[#f7efe5] px-5 py-3 text-right text-xs font-bold text-[#8a7767] sm:px-7",
                    children: "Press ESC to close"
                }, void 0, false, {
                    fileName: "[project]/components/SearchModal.tsx",
                    lineNumber: 121,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/SearchModal.tsx",
            lineNumber: 74,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/SearchModal.tsx",
        lineNumber: 73,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/comments/CommentForm.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CommentForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function CommentForm({ articlePath }) {
    const [nickname, setNickname] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [body, setBody] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [msg, setMsg] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    async function submit(e) {
        e.preventDefault();
        setBusy(true);
        setMsg("제출 중…");
        try {
            const botToken = process.env.NEXT_PUBLIC_COMMENTS_BOT_MODE === "mock" ? "preview-pass" : window.turnstile?.getResponse?.() ?? "";
            const r = await fetch("/api/comments", {
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify({
                    articlePath,
                    nickname,
                    body,
                    botToken
                })
            });
            const j = await r.json();
            if (!r.ok) throw new Error(j.error);
            localStorage.setItem(`fourfeetz-comment-delete-${j.comment.id}`, j.deleteToken);
            setNickname("");
            setBody("");
            setMsg("댓글이 접수되었습니다. 관리자 승인 후 공개됩니다. 이 기기에는 삭제용 토큰이 안전하게 보관됩니다.");
        } catch (e) {
            setMsg(`제출 실패: ${e instanceof Error ? e.message : "REQUEST_FAILED"}`);
        } finally{
            setBusy(false);
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        onSubmit: submit,
        className: "mt-8 grid gap-4 rounded-3xl border border-[#eadfce] bg-white p-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-black",
                children: "댓글은 관리자 승인 후 공개됩니다."
            }, void 0, false, {
                fileName: "[project]/components/comments/CommentForm.tsx",
                lineNumber: 2,
                columnNumber: 1019
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm leading-6 text-[#76685d]",
                children: "이름·연락처·주소 등 개인정보를 댓글에 입력하지 마세요. 파일과 HTML은 허용되지 않습니다."
            }, void 0, false, {
                fileName: "[project]/components/comments/CommentForm.tsx",
                lineNumber: 2,
                columnNumber: 1068
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                "aria-label": "닉네임",
                placeholder: "닉네임 (40자 이하)",
                value: nickname,
                onChange: (e)=>setNickname(e.target.value),
                maxLength: 40,
                required: true,
                className: "rounded-xl border p-3"
            }, void 0, false, {
                fileName: "[project]/components/comments/CommentForm.tsx",
                lineNumber: 2,
                columnNumber: 1172
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                "aria-label": "댓글",
                placeholder: "댓글 (2~1500자, 링크 최대 2개)",
                value: body,
                onChange: (e)=>setBody(e.target.value),
                minLength: 2,
                maxLength: 1500,
                required: true,
                className: "min-h-32 rounded-xl border p-3"
            }, void 0, false, {
                fileName: "[project]/components/comments/CommentForm.tsx",
                lineNumber: 2,
                columnNumber: 1341
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "comment-turnstile",
                className: "cf-turnstile",
                "data-sitekey": process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
            }, void 0, false, {
                fileName: "[project]/components/comments/CommentForm.tsx",
                lineNumber: 2,
                columnNumber: 1539
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                disabled: busy,
                className: "rounded-full bg-[#6f4e37] px-6 py-3 font-black text-white",
                children: "댓글 제출"
            }, void 0, false, {
                fileName: "[project]/components/comments/CommentForm.tsx",
                lineNumber: 2,
                columnNumber: 1651
            }, this),
            msg ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                role: "status",
                className: "text-sm font-bold",
                children: msg
            }, void 0, false, {
                fileName: "[project]/components/comments/CommentForm.tsx",
                lineNumber: 2,
                columnNumber: 1764
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/components/comments/CommentForm.tsx",
        lineNumber: 2,
        columnNumber: 918
    }, this);
}
}),
"[project]/data/shorts.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getShort",
    ()=>getShort,
    "shorts",
    ()=>shorts
]);
const shorts = [
    {
        id: "short-013",
        slug: "heavenly-steps-together",
        type: "episode",
        title: "Together, Beyond the Clouds",
        description: "Two small dogs climb a flower-lined stairway toward a warm, cloud-filled sky in a gentle memorial short about love that remains close.",
        category: "Pet Memorial Short",
        badge: "MEMORIAL FILM",
        duration: "55 sec",
        tools: [],
        aspectRatio: "9:16",
        spokenLanguage: "No dialogue",
        koreanSpokenLanguage: "대사 없음",
        moods: [
            "Gentle",
            "Reflective",
            "Warm"
        ],
        koreanMoods: [
            "따뜻함",
            "차분함",
            "추억"
        ],
        productionNotes: [
            {
                label: "Format",
                value: "A 55-second vertical memorial short presented in its original 9:16 composition."
            },
            {
                label: "Visual Direction",
                value: "Soft daylight, flower-lined steps, and an open sky create a peaceful, memory-led atmosphere without presenting a real customer story."
            },
            {
                label: "Music",
                value: "Lingering Piano Notes accompanies the short with a quiet piano arrangement."
            }
        ],
        koreanProductionNotes: [
            {
                label: "형식",
                value: "원본 9:16 구성을 유지한 55초 세로형 추모 쇼츠입니다."
            },
            {
                label: "시각 연출",
                value: "꽃으로 둘러싸인 계단과 열린 하늘, 부드러운 빛으로 실제 고객 사례가 아닌 평온한 추억의 정서를 표현했습니다."
            },
            {
                label: "음악",
                value: "조용한 피아노 편곡의 Lingering Piano Notes를 함께 사용합니다."
            }
        ],
        video: "/videos/services/pet-memorial-heavenly-steps.mp4",
        soundtrack: "/audio/music/lingering-piano-notes.mp3",
        poster: "/images/services/pet-memorial-heavenly-steps-cover.jpg",
        endFrame: "/images/shorts/pet-memorial/heavenly-steps-story-frame.png",
        gallery: [
            {
                src: "/images/shorts/pet-memorial/heavenly-steps-story-frame.png",
                alt: "꽃길 계단 위에서 함께 하늘을 바라보는 두 강아지",
                caption: "두 아이가 함께 이어가는 평온한 기억의 장면입니다."
            }
        ],
        music: {
            title: "Lingering Piano Notes",
            href: "/music/lingering-piano-notes"
        },
        publishedAt: "2026-10-20",
        uploadDate: "2026-10-20T20:31:11+09:00",
        updatedAt: "2026-10-20",
        featured: true,
        publishStatus: "published"
    },
    {
        id: "short-012",
        slug: "haru-luna-teddy-bear-chase",
        type: "episode",
        title: "HARU & LUNA: The Teddy Bear Chase",
        description: "HARU steals LUNA's teddy bear and races into the backyard. LUNA gives chase, leaps in for a slow-motion recovery, and escapes with the toy—leaving HARU to become the pursuer.",
        category: "HARU & LUNA Shorts",
        duration: "28.5 sec",
        tools: [
            "Protoface Studio",
            "Seedance 2.0",
            "CapCut"
        ],
        characters: [
            "HARU",
            "LUNA"
        ],
        aspectRatio: "9:16",
        moods: [
            "Animal Comedy",
            "Cinematic Chase",
            "Slow Motion"
        ],
        koreanMoods: [
            "동물 코미디",
            "시네마틱 추격",
            "슬로모션"
        ],
        productionNotes: [
            {
                label: "First Frame",
                value: "The chase scenes were generated in Protoface Studio with Seedance 2.0 from a First Frame image, then reviewed for motion and character interaction."
            },
            {
                label: "Motion Test",
                value: "The production tested a fast backyard chase, direction changes, two-animal interaction, LUNA's leap, the teddy-bear recovery, slow motion, and cinematic camera angles."
            },
            {
                label: "Prompt Finding",
                value: "Visual roles such as ‘golden retriever puppy’ and ‘tabby cat’ expressed the chase relationship more clearly than character names alone. Goal-led actions such as ‘puppy runs away / cat chases after the puppy’ were more effective than stacking many motion restrictions."
            },
            {
                label: "Generation & Edit",
                value: "The test used 480p generation; each 15-second generation used 135 credits. FourFeetz selected the strongest results from multiple generations and completed the 28.5-second vertical short in CapCut."
            }
        ],
        koreanProductionNotes: [
            {
                label: "First Frame",
                value: "First Frame 이미지를 기준으로 Protoface Studio의 Seedance 2.0에서 추격 장면을 생성하고, 움직임과 두 동물의 상호작용을 확인했습니다."
            },
            {
                label: "동작 테스트",
                value: "마당을 가로지르는 빠른 추격, 방향 전환, 두 동물의 상호작용, LUNA의 도약과 곰인형 탈환, 슬로모션 및 영화적인 카메라 앵글을 테스트했습니다."
            },
            {
                label: "프롬프트에서 확인한 점",
                value: "캐릭터 이름만 쓰는 것보다 ‘golden retriever puppy’, ‘tabby cat’처럼 시각적 역할을 지정했을 때 추격 관계가 더 분명했습니다. 동작 제한을 많이 쌓기보다 ‘puppy runs away / cat chases after the puppy’처럼 행동 목적을 설명하는 방식이 효과적이었습니다."
            },
            {
                label: "생성과 편집",
                value: "480p로 테스트했으며 15초 생성 1회에 135 credits가 사용됐습니다. 여러 생성 결과에서 좋은 장면을 선택하고 CapCut에서 28.5초 세로형 쇼츠로 완성했습니다."
            }
        ],
        video: "/videos/shorts/haru-luna/haru-luna-teddy-bear-chase.mp4",
        poster: "/images/shorts/haru-luna/haru-luna-teddy-bear-chase-poster.webp",
        characterLinks: [
            {
                name: "HARU",
                href: "/characters/haru"
            },
            {
                name: "LUNA",
                href: "/characters/luna"
            }
        ],
        insight: {
            title: "Read the Protoface Production Experience",
            href: "/insights/protoface-real-production-experience"
        },
        affiliate: {
            provider: "Protoface Studio",
            href: "https://protoface.com/studio?fpr=fourfeetz",
            code: "FOURFEETZ",
            offer: "$10 in FREE EXTRA CREDITS with Studio Unlimited"
        },
        publishedAt: "2026-09-11",
        uploadDate: "2026-09-11T11:31:51Z",
        updatedAt: "2026-09-11",
        featured: true,
        publishStatus: "published"
    },
    {
        id: "short-011",
        slug: "puppy-cat-playtime-chaos",
        type: "episode",
        title: "The Puppy Wants to Play… But the Cat Says No!",
        description: "A playful golden retriever puppy keeps trying to win over a very unimpressed cat, turning a quiet living room into a lighthearted comedy short.",
        category: "Animal Comedy Shorts",
        duration: "20 sec",
        tools: [
            "Google Flow",
            "CapCut"
        ],
        aspectRatio: "9:16",
        spokenLanguage: "English",
        koreanSpokenLanguage: "영어",
        moods: [
            "Funny",
            "Playful",
            "Dog & Cat"
        ],
        koreanMoods: [
            "코믹",
            "장난스러움",
            "강아지와 고양이"
        ],
        productionNotes: [
            {
                label: "Story",
                value: "An eager puppy repeatedly tries to start a game while the cat answers with calm, unmistakable disapproval."
            },
            {
                label: "Format",
                value: "A 20-second vertical comedy short presented in its original 1080 × 1920, 9:16 composition."
            },
            {
                label: "Language",
                value: "The finished version includes English dialogue and on-screen English captions for international short-form audiences."
            },
            {
                label: "Production",
                value: "Created as a compact dog-and-cat character comedy and finished for mobile viewing by FourFeetz Studio."
            }
        ],
        video: "/videos/shorts/dog-and-cat/dog-and-cat-0907-eng.mp4",
        poster: "/images/shorts/dog-and-cat/dog-and-cat-0907-eng-poster.jpg",
        publishedAt: "2026-09-07",
        uploadDate: "2026-09-07T07:56:40Z",
        updatedAt: "2026-09-07",
        featured: true,
        publishStatus: "published"
    },
    {
        id: "short-010",
        slug: "oli-peaceful-swim",
        type: "episode",
        title: "OLI’s Peaceful Swim",
        description: "OLI the little otter enjoys a calm swim, gently floating through the water in this relaxing FourFeetz short.",
        category: "OLI Shorts",
        duration: "29.351 sec",
        tools: [],
        characters: [
            "OLI"
        ],
        aspectRatio: "9:16",
        moods: [
            "Calm",
            "Relaxing",
            "Otter Story"
        ],
        koreanMoods: [
            "평온함",
            "편안함",
            "수달 이야기"
        ],
        productionNotes: [
            {
                label: "Format",
                value: "A 29.351-second vertical short presented in its original 1080 × 1920, 9:16 composition."
            },
            {
                label: "Character",
                value: "OLI, the official FourFeetz otter character, is the central character in the finished short."
            },
            {
                label: "Audio",
                value: "The finished MP4 includes its audio track, so no separate audio playback is added to the video page."
            }
        ],
        video: "/videos/shorts/oli/oli-peaceful-swim.mp4",
        poster: "/images/shorts/oli/oli-peaceful-swim-poster.png",
        insight: {
            title: "Read the Production Record",
            href: "/insights/oli-swimming-scene-lessons"
        },
        publishedAt: "2026-08-09",
        uploadDate: "2026-08-09T22:49:42+09:00",
        updatedAt: "2026-08-09",
        featured: true,
        publishStatus: "published"
    },
    {
        id: "short-009",
        slug: "cozy-retriever-kitten-sleep-short",
        type: "episode",
        title: "A Golden Retriever Fell Asleep… Then a Tiny Kitten Joined Him",
        description: "A sleepy young retriever slowly dozes off in the warm afternoon sunlight. Then a tiny ginger tabby kitten walks over, curls up beside him, and turns a quiet nap into the sweetest moment.",
        category: "Animal Story Shorts",
        duration: "32 sec",
        tools: [
            "Google Flow",
            "Veo"
        ],
        aspectRatio: "9:16",
        spokenLanguage: "No dialogue",
        koreanSpokenLanguage: "대사 없음",
        moods: [
            "Cozy",
            "Relaxing",
            "Animal Story"
        ],
        koreanMoods: [
            "포근함",
            "편안함",
            "동물 이야기"
        ],
        productionNotes: [
            {
                label: "Format",
                value: "A 32.323-second vertical short presented in its original 9:16 composition."
            },
            {
                label: "Language",
                value: "No dialogue."
            },
            {
                label: "Mood",
                value: "Cozy, relaxing animal storytelling in warm afternoon light."
            },
            {
                label: "Music",
                value: "Sunbeam Paws Lullaby, a gentle instrumental track created for the finished short."
            }
        ],
        video: "/videos/shorts/cozy-retriever-kitten/cozy-retriever-kitten-sleep-short.mp4",
        poster: "/images/shorts/cozy-retriever-kitten/cozy-retriever-kitten-poster.png",
        insight: {
            title: "Read the Production Story",
            href: "/insights/cozy-retriever-kitten-sleep-short"
        },
        publishedAt: "2026-08-09",
        uploadDate: "2026-08-09T22:15:03+09:00",
        updatedAt: "2026-08-09",
        featured: true,
        publishStatus: "published"
    },
    {
        id: "short-008",
        slug: "haru-luna-quiet-rainy-evening",
        type: "episode",
        title: "A Quiet Rainy Evening with HARU & LUNA",
        description: "HARU and LUNA rest beside a rain-streaked window as warm piano, small glances, and a quiet shared pause shape a gentle evening short.",
        category: "HARU & LUNA Shorts",
        duration: "32 sec",
        tools: [
            "Google Flow",
            "CapCut"
        ],
        characters: [
            "HARU",
            "LUNA"
        ],
        productionNotes: [
            {
                label: "Format",
                value: "A 32-second vertical short presented in its original 9:16 composition."
            },
            {
                label: "Characters",
                value: "HARU and LUNA were given different reaction timing so their quiet movements would not feel mechanically synchronized."
            },
            {
                label: "Music",
                value: "Rainy Window with HARU & LUNA, an original warm piano-based piece created for this rainy-window scene."
            },
            {
                label: "Production",
                value: "Produced by FourFeetz Studio and finished as a responsive H.264/AAC web release."
            }
        ],
        video: "/videos/shorts/haru-luna/haru-luna-rainy-evening-vertical-v2.mp4",
        poster: "/images/shorts/haru-luna/haru-luna-rainy-evening-vertical-v2-poster.webp",
        characterLinks: [
            {
                name: "HARU",
                href: "/characters/haru"
            },
            {
                name: "LUNA",
                href: "/characters/luna"
            }
        ],
        music: {
            title: "Rainy Window with HARU & LUNA",
            href: "/music/rainy-window-with-haru-luna"
        },
        insight: {
            title: "Read the Production Story",
            href: "/insights/haru-luna-rainy-window-ai-pet-video"
        },
        publishedAt: "2026-08-06",
        uploadDate: "2026-08-06T22:36:25+09:00",
        updatedAt: "2026-08-06",
        featured: true,
        publishStatus: "published"
    },
    {
        id: "short-007",
        slug: "ruru-tries-to-be-scary",
        type: "episode",
        episode: "EP.01",
        title: "RURU Tries to Be Scary… But He’s Too Cute!",
        description: "RURU peeks around a forest tree and tries his very best to look scary, but this shy red panda is simply too cute.",
        category: "RURU Shorts",
        duration: "25 sec",
        tools: [],
        characters: [
            "RURU"
        ],
        productionNotes: [
            {
                label: "Story",
                value: "RURU gathers his courage behind a tree and practices a scary entrance, only for his curious and gentle personality to shine through."
            },
            {
                label: "Character",
                value: "The short preserves RURU's compact red panda proportions, russet fur, brown collar, and gold RURU name tag."
            },
            {
                label: "Format",
                value: "A 25-second vertical character film composed for a 9:16 canvas."
            },
            {
                label: "Music",
                value: "RURU Theme, the official FourFeetz character theme inspired by RURU's curious and shy personality."
            }
        ],
        video: "/videos/shorts/ruru/ruru-tries-to-be-scary.mp4",
        poster: "/images/shorts/ruru/ruru-tries-to-be-scary-cover.png",
        characterHref: "/characters/ruru",
        music: {
            title: "RURU Theme",
            href: "/music/ruru-theme"
        },
        publishedAt: "2026-07-27",
        uploadDate: "2026-07-27T22:02:43+09:00",
        updatedAt: "2026-07-27",
        featured: true,
        publishStatus: "published"
    },
    {
        id: "short-006",
        slug: "hugo-and-haru-meadow",
        type: "episode",
        episode: "EP.01",
        title: "HUGO Shorts EP.01",
        description: "HUGO grazes in a sunlit meadow while HARU runs nearby, turning a quiet summer afternoon into a gentle story of friendship.",
        category: "HUGO Shorts",
        duration: "36 sec",
        tools: [
            "Google Flow",
            "ChatGPT",
            "Suno",
            "CapCut"
        ],
        characters: [
            "HUGO",
            "HARU"
        ],
        productionNotes: [
            {
                label: "Story",
                value: "HUGO explores the meadow at his own calm pace while HARU's playful movement gives the scene warmth and contrast."
            },
            {
                label: "Visual Direction",
                value: "Golden natural light, soft countryside depth, and low character-level framing keep the short intimate and cinematic."
            },
            {
                label: "Continuity",
                value: "The sequence protects HUGO's cream coat, compact calf proportions, collar tag, and HARU's position across extended shots."
            },
            {
                label: "Format",
                value: "A 36-second vertical character film composed for a 9:16 canvas."
            },
            {
                label: "Music",
                value: "Hugo and Haru Meadow, an original FourFeetz soundtrack created for this short."
            }
        ],
        video: "/videos/shorts/hugo/hugo-and-haru-meadow.mp4",
        poster: "/images/shorts/hugo/hugo-and-haru-meadow-cover-v2.png",
        gallery: [
            {
                src: "/images/shorts/hugo/hugo-and-haru-meadow-frame-01.png",
                alt: "HUGO grazing in a sunlit meadow while HARU runs in the background",
                caption: "HUGO's quiet grazing and HARU's playful movement establish the friendship at the center of the short."
            },
            {
                src: "/images/shorts/hugo/hugo-and-haru-meadow-frame-02.png",
                alt: "A wide profile of HUGO grazing with HARU crossing the distant meadow",
                caption: "The wider profile keeps both characters readable while opening the landscape around them."
            },
            {
                src: "/images/shorts/hugo/hugo-and-haru-meadow-frame-03.png",
                alt: "HUGO in a green meadow with HARU approaching from behind",
                caption: "A low camera height preserves HUGO's gentle scale and brings HARU into the same visual world."
            }
        ],
        characterLinks: [
            {
                name: "HUGO",
                href: "/characters/hugo"
            },
            {
                name: "HARU",
                href: "/characters/haru"
            }
        ],
        music: {
            title: "Hugo and Haru Meadow",
            href: "/music/hugo-and-haru-meadow"
        },
        publishedAt: "2026-07-25",
        uploadDate: "2026-07-25T21:45:29+09:00",
        updatedAt: "2026-07-25",
        featured: true,
        publishStatus: "published"
    },
    {
        id: "short-005",
        slug: "luna-shorts-ep01",
        type: "episode",
        episode: "EP.01",
        title: "LUNA Shorts EP.01",
        description: "LUNA quietly watches the world outside while HARU sleeps nearby. Then curiosity calls, and she slips out of frame.",
        category: "LUNA Shorts",
        duration: "30 sec",
        tools: [],
        characters: [
            "LUNA",
            "HARU"
        ],
        productionNotes: [
            {
                label: "Moment",
                value: "LUNA watches the world beyond the window while HARU sleeps peacefully nearby."
            },
            {
                label: "Story Beat",
                value: "A quiet observation becomes a small act of curiosity as LUNA slips out of frame."
            },
            {
                label: "Format",
                value: "A 30-second vertical short film composed in a 9:16 format."
            },
            {
                label: "Music",
                value: "Window Cat Paws, an original FourFeetz soundtrack created for this LUNA short."
            }
        ],
        video: "/videos/shorts/luna/luna-shorts-ep01.mp4",
        poster: "/images/shorts/luna/luna-shorts-ep01-cover.png",
        endFrame: "/images/shorts/luna/luna-shorts-ep01-end-frame.png",
        characterHref: "/characters/luna",
        music: {
            title: "Window Cat Paws",
            href: "/music/window-cat-paws"
        },
        publishedAt: "2026-07-22",
        uploadDate: "2026-07-22T20:27:55+09:00",
        featured: true,
        publishStatus: "published"
    },
    {
        id: "short-001",
        slug: "morning-with-haru",
        type: "episode",
        episode: "EP.01",
        title: "Morning with HARU",
        description: "A peaceful morning moment with HARU in cinematic style.",
        category: "HARU Shorts",
        duration: "15 sec",
        tools: [
            "Google Flow",
            "Runway",
            "Kling AI",
            "ChatGPT",
            "Suno"
        ],
        characters: [
            "HARU"
        ],
        productionNotes: [
            {
                label: "Moment",
                value: "A quiet morning scene centered on HARU's calm expression and gentle movement."
            },
            {
                label: "Visual Direction",
                value: "Warm natural light, soft pacing, and a cinematic vertical composition."
            },
            {
                label: "Format",
                value: "A 15-second short-form character film designed for vertical platforms."
            }
        ],
        video: "/videos/shorts/haru/short-001.mp4",
        poster: "/images/shorts/haru/short-001.jpg",
        publishedAt: "2026-07-15",
        uploadDate: "2026-07-15T16:43:10+09:00",
        publishStatus: "published"
    },
    {
        id: "short-002",
        slug: "watching-the-sunset",
        type: "episode",
        episode: "EP.02",
        title: "Watching the Sunset",
        description: "HARU quietly watches the beautiful countryside at sunset.",
        category: "HARU Shorts",
        duration: "24 sec",
        tools: [
            "Google Flow",
            "Runway",
            "Kling AI",
            "ChatGPT",
            "Suno"
        ],
        characters: [
            "HARU"
        ],
        productionNotes: [
            {
                label: "Moment",
                value: "HARU pauses to watch the countryside as the daylight fades."
            },
            {
                label: "Visual Direction",
                value: "Golden-hour color, restrained motion, and a peaceful cinematic atmosphere."
            },
            {
                label: "Format",
                value: "A 24-second short-form character film designed for vertical platforms."
            }
        ],
        video: "/videos/shorts/haru/short-002.mp4",
        poster: "/images/shorts/haru/short-002-v2.jpg",
        publishedAt: "2026-07-15",
        uploadDate: "2026-07-15T22:39:27+09:00",
        publishStatus: "published"
    },
    {
        id: "short-003",
        slug: "haru-ep03-best-friends",
        type: "episode",
        episode: "EP.03",
        title: "HARU & PORI — A Golden Evening Together",
        description: "HARU and PORI meet in a flower-filled garden, run and play together in the golden evening light, then rest side by side.",
        category: "HARU Shorts",
        duration: "18 sec",
        tools: [
            "Google Flow",
            "Kling AI",
            "ChatGPT"
        ],
        characters: [
            "HARU",
            "PORI"
        ],
        productionNotes: [
            {
                label: "Story",
                value: "HARU and PORI meet among the flowers, share a playful run through the garden, and settle down together as the evening grows calm."
            },
            {
                label: "Characters",
                value: "HARU and PORI carry the story through warm, gentle interaction and a quiet final moment side by side."
            },
            {
                label: "Format",
                value: "AI Animated Short"
            },
            {
                label: "Aspect Ratio",
                value: "9:16 vertical"
            }
        ],
        video: "/videos/shorts/haru/short-003.mp4",
        poster: "/images/shorts/haru/short-003-cover.png",
        gallery: [
            {
                src: "/images/shorts/haru/short-003-together.png",
                alt: "HARU and PORI lying side by side in a flower-filled garden at golden hour",
                caption: "A quiet pause together after playing in the garden."
            },
            {
                src: "/images/shorts/haru/short-003-wide.png",
                alt: "Wide vertical view of HARU and PORI together in a warm flower garden",
                caption: "The wider garden composition establishes the warm evening setting."
            }
        ],
        characterLinks: [
            {
                name: "HARU",
                href: "/characters/haru"
            },
            {
                name: "PORI",
                href: "/characters/pori"
            }
        ],
        insight: {
            title: "Read the Two-Character Production Record",
            href: "/insights/haru-pori-two-character-scene"
        },
        publishedAt: "2026-07-16",
        uploadDate: "2026-07-16T21:56:29+09:00",
        updatedAt: "2026-07-22",
        featured: true,
        publishStatus: "published"
    },
    {
        id: "short-004",
        slug: "haru-first-journey-vertical-cut",
        type: "vertical-cut",
        title: "HARU First Journey — Vertical Cut",
        description: "A vertical edit of HARU’s main theme film, created for short-form viewing on YouTube Shorts, Instagram Reels, and TikTok.",
        category: "Vertical Cut",
        badge: "OFFICIAL VERTICAL CUT",
        duration: "58 sec",
        tools: [
            "Google Flow",
            "Runway",
            "Kling AI",
            "CapCut",
            "ChatGPT"
        ],
        characters: [
            "HARU"
        ],
        productionNotes: [
            {
                label: "Source Film",
                value: "The official vertical edit of HARU — First Journey, preserving the story and cinematic tone of the original film."
            },
            {
                label: "Vertical Reframing",
                value: "Key shots were reframed for a 9:16 canvas while keeping HARU and the important story details inside the mobile safe area."
            },
            {
                label: "Editorial",
                value: "The pacing and transitions were refined in CapCut for short-form viewing without presenting the edit as a new episode."
            },
            {
                label: "Distribution",
                value: "Prepared for YouTube Shorts, Instagram Reels, and TikTok."
            }
        ],
        video: "/videos/shorts/haru/short-004.mp4",
        poster: "/images/works/haru-first-journey/video-thumbnails/haru-first-journey.jpg",
        originalFilmHref: "/works/haru-first-journey",
        publishedAt: "2026-07-17",
        uploadDate: "2026-07-17T20:57:58+09:00",
        publishStatus: "published"
    },
    {
        id: "short-014",
        slug: "cat-memorial-video",
        type: "episode",
        title: "Until We Meet Again",
        description: "A peaceful cat memorial video shaped by warm sunlight, a flower-lined path, and the hope of meeting again.",
        category: "Pet Memorial Short",
        badge: "MEMORIAL FILM",
        duration: "46.602 sec",
        tools: [],
        aspectRatio: "9:16",
        spokenLanguage: "Korean",
        koreanSpokenLanguage: "한국어",
        moods: [
            "Warm",
            "Peaceful",
            "Reflective"
        ],
        koreanMoods: [
            "따뜻함",
            "평온함",
            "추억"
        ],
        productionNotes: [
            {
                label: "Format",
                value: "A 46.602-second vertical cat memorial video presented in its original 9:16 composition."
            },
            {
                label: "Visual Direction",
                value: "Warm sunlight and a flower-lined path create a peaceful remembrance shaped around the hope of meeting again."
            }
        ],
        koreanProductionNotes: [
            {
                label: "형식",
                value: "원본 9:16 구성을 유지한 46.602초 세로형 고양이 추모영상입니다."
            },
            {
                label: "시각 연출",
                value: "따뜻한 햇살과 꽃길을 따라 평화롭게 다시 만나는 순간을 표현했습니다."
            }
        ],
        video: "/videos/shorts/cat-memorial/cat-memorial-video.mp4",
        soundtrack: "/audio/music/fading-into-silence.mp3",
        poster: "/images/shorts/cat-memorial/cat-in-pink-flower-field.png",
        music: {
            title: "Fading into Silence",
            href: "/music/fading-into-silence"
        },
        publishedAt: "2026-11-03",
        uploadDate: "2026-11-03T21:35:00+09:00",
        updatedAt: "2026-11-03",
        featured: false,
        publishStatus: "published",
        koreanOnly: true
    }
];
function getShort(slug) {
    return shorts.find((short)=>short.slug === slug);
}
}),
];})()

//# sourceMappingURL=_0dmdt_ke0e28e._.js.map