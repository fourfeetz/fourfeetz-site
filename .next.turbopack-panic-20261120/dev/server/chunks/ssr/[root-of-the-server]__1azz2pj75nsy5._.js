module.exports = [
(()=>{"use strict";return[
"[project]/app/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RootLayout,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$next$2f$third$2d$parties$2f$dist$2f$google$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@next/third-parties/dist/google/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vercel$2f$analytics$2f$dist$2f$next$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@vercel/analytics/dist/next/index.mjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Header$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Header.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Footer.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RelatedPosts$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/RelatedPosts.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LanguageProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/LanguageProvider.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InfolinksConsent$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/InfolinksConsent.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$comments$2f$CommentsGate$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/comments/CommentsGate.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/script.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/localization.ts [app-rsc] (ecmascript)");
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
;
;
;
const metadata = {
    title: {
        default: "FourFeetz Studios | Original Animal Character Studio",
        template: "%s | FourFeetz Studios"
    },
    description: "Original animal characters, published films, relaxing videos, music, and selected production records by FourFeetz Studios.",
    metadataBase: new URL("https://fourfeetz.com"),
    other: {
        "google-adsense-account": "ca-pub-8793962309929245",
        "naver-site-verification": "114f76443087cc8fa294d3c654d19d4b271a7666"
    },
    alternates: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["englishLanguageAlternates"])("/", "/ko"),
    openGraph: {
        type: "website",
        siteName: "FourFeetz Studios",
        title: "FourFeetz Studios | Original Animal Character Studio",
        description: "Original animal characters, published films, relaxing videos, music, and selected production records by FourFeetz Studios.",
        url: "/",
        images: [
            {
                url: "/images/studio-hero.png",
                alt: "FourFeetz original animal character production studio"
            }
        ]
    },
    twitter: {
        card: "summary_large_image",
        title: "FourFeetz Studios | Original Animal Character Studio",
        description: "Original animal characters, published films, relaxing videos, music, and selected production records by FourFeetz Studios.",
        images: [
            "/images/studio-hero.png"
        ]
    }
};
async function RootLayout({ children }) {
    const language = (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["headers"])()).get("x-fourfeetz-language") === "ko" ? "ko" : "en";
    const path = (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["headers"])()).get("x-fourfeetz-path") ?? "";
    const infolinksEnabled = process.env.NEXT_PUBLIC_INFOLINKS_ENABLED === "true";
    const infolinksPid = Number(process.env.NEXT_PUBLIC_INFOLINKS_PID);
    const infolinksWsid = Number(process.env.NEXT_PUBLIC_INFOLINKS_WSID);
    const hasValidInfolinksConfig = infolinksEnabled && Number.isInteger(infolinksPid) && infolinksPid > 0 && Number.isInteger(infolinksWsid) && infolinksWsid >= 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        lang: language,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
            className: "font-sans",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LanguageProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LanguageProvider"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Header$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                            fileName: "[project]/app/layout.tsx",
                            lineNumber: 55,
                            columnNumber: 11
                        }, this),
                        children,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$comments$2f$CommentsGate$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            path: path
                        }, void 0, false, {
                            fileName: "[project]/app/layout.tsx",
                            lineNumber: 57,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RelatedPosts$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                            fileName: "[project]/app/layout.tsx",
                            lineNumber: 58,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                            fileName: "[project]/app/layout.tsx",
                            lineNumber: 59,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/layout.tsx",
                    lineNumber: 54,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$next$2f$third$2d$parties$2f$dist$2f$google$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GoogleAnalytics"], {
                    gaId: "G-T4L4K2EHN2"
                }, void 0, false, {
                    fileName: "[project]/app/layout.tsx",
                    lineNumber: 61,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vercel$2f$analytics$2f$dist$2f$next$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Analytics"], {}, void 0, false, {
                    fileName: "[project]/app/layout.tsx",
                    lineNumber: 62,
                    columnNumber: 9
                }, this),
                process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    src: "https://challenges.cloudflare.com/turnstile/v0/api.js",
                    strategy: "afterInteractive"
                }, void 0, false, {
                    fileName: "[project]/app/layout.tsx",
                    lineNumber: 63,
                    columnNumber: 55
                }, this) : null,
                hasValidInfolinksConfig ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InfolinksConsent$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    language: language,
                    pid: infolinksPid,
                    wsid: infolinksWsid
                }, void 0, false, {
                    fileName: "[project]/app/layout.tsx",
                    lineNumber: 64,
                    columnNumber: 36
                }, this) : null
            ]
        }, void 0, true, {
            fileName: "[project]/app/layout.tsx",
            lineNumber: 53,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/layout.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
}),
"[project]/auth.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "auth",
    ()=>auth,
    "handlers",
    ()=>handlers,
    "isAdminEmail",
    ()=>isAdminEmail,
    "signIn",
    ()=>signIn,
    "signOut",
    ()=>signOut
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next-auth/index.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$providers$2f$google$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next-auth/providers/google.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$auth$2f$core$2f$providers$2f$google$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@auth/core/providers/google.js [app-rsc] (ecmascript)");
;
;
function adminEmails() {
    return new Set((process.env.ADMIN_EMAILS ?? "").split(",").map((email)=>email.trim().toLowerCase()).filter(Boolean));
}
function isAdminEmail(email) {
    return Boolean(email && adminEmails().has(email.toLowerCase()));
}
const { handlers, auth, signIn, signOut } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"])({
    providers: [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$auth$2f$core$2f$providers$2f$google$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"]
    ],
    trustHost: true,
    pages: {
        signIn: "/admin/login"
    },
    callbacks: {
        signIn ({ user, account }) {
            return account?.provider === "google" && isAdminEmail(user.email);
        },
        authorized ({ auth: session }) {
            return isAdminEmail(session?.user?.email);
        },
        session ({ session }) {
            if (session.user) Object.assign(session.user, {
                isAdmin: isAdminEmail(session.user.email)
            });
            return session;
        }
    }
});
}),
"[project]/components/Footer.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/Footer.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/Footer.tsx", "default");
}),
"[project]/components/Footer.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/Footer.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/Header.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/Header.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/Header.tsx", "default");
}),
"[project]/components/Header.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Header$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/Header.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Header$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/InfolinksConsent.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/InfolinksConsent.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/InfolinksConsent.tsx", "default");
}),
"[project]/components/InfolinksConsent.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InfolinksConsent$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/InfolinksConsent.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InfolinksConsent$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/LanguageProvider.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LanguageProvider",
    ()=>LanguageProvider,
    "useLanguage",
    ()=>useLanguage
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const LanguageProvider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call LanguageProvider() from the server but LanguageProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/LanguageProvider.tsx", "LanguageProvider");
const useLanguage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call useLanguage() from the server but useLanguage is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/LanguageProvider.tsx", "useLanguage");
}),
"[project]/components/LanguageProvider.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LanguageProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/LanguageProvider.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LanguageProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/RelatedPosts.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/RelatedPosts.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/RelatedPosts.tsx", "default");
}),
"[project]/components/RelatedPosts.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RelatedPosts$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/RelatedPosts.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RelatedPosts$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/comments/CommentForm.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/comments/CommentForm.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/comments/CommentForm.tsx", "default");
}),
"[project]/components/comments/CommentForm.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$comments$2f$CommentForm$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/comments/CommentForm.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$comments$2f$CommentForm$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/comments/CommentsGate.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CommentsGate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/blog/repository.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$comments$2f$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/comments/repository.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$comments$2f$CommentForm$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/comments/CommentForm.tsx [app-rsc] (ecmascript)");
;
;
;
;
async function CommentsGate({ path }) {
    if (!/^\/(?:ko\/)?insights\/[a-z0-9-]+$/.test(path)) return null;
    const slug = path.split("/").pop();
    if (slug === "guides" || slug === "news") return null;
    const cms = path.startsWith("/ko/") ? await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPublicPost"])(slug) : null;
    if (cms && !cms.commentsEnabled) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "mx-auto max-w-3xl px-6 pb-16",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "rounded-2xl bg-[#f2e8dc] p-5 font-bold",
            children: "이 글의 댓글 작성이 중단되었습니다."
        }, void 0, false, {
            fileName: "[project]/components/comments/CommentsGate.tsx",
            lineNumber: 10,
            columnNumber: 93
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/comments/CommentsGate.tsx",
        lineNumber: 10,
        columnNumber: 43
    }, this);
    const comments = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$comments$2f$repository$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["listApprovedComments"])(path);
    const parents = comments.filter((comment)=>!comment.parentId);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "mx-auto max-w-3xl px-6 pb-20",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "text-3xl font-black",
                children: [
                    "댓글 ",
                    comments.length
                ]
            }, void 0, true, {
                fileName: "[project]/components/comments/CommentsGate.tsx",
                lineNumber: 13,
                columnNumber: 60
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-6 space-y-4",
                children: parents.map((comment)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: "rounded-2xl border border-[#eadfce] bg-white p-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 font-black",
                                children: [
                                    comment.nickname,
                                    comment.isAdminReply ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "rounded-full bg-[#6f4e37] px-2 py-1 text-xs text-white",
                                        children: "관리자"
                                    }, void 0, false, {
                                        fileName: "[project]/components/comments/CommentsGate.tsx",
                                        lineNumber: 13,
                                        columnNumber: 360
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/comments/CommentsGate.tsx",
                                lineNumber: 13,
                                columnNumber: 266
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 whitespace-pre-wrap leading-7",
                                children: comment.body
                            }, void 0, false, {
                                fileName: "[project]/components/comments/CommentsGate.tsx",
                                lineNumber: 13,
                                columnNumber: 457
                            }, this),
                            comments.filter((reply)=>reply.parentId === comment.id).map((reply)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "ml-4 mt-4 border-l-2 border-[#d8c3ad] pl-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "font-black",
                                            children: [
                                                reply.nickname,
                                                reply.isAdminReply ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "ml-2 rounded-full bg-[#6f4e37] px-2 py-1 text-xs text-white",
                                                    children: "관리자"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/comments/CommentsGate.tsx",
                                                    lineNumber: 13,
                                                    columnNumber: 738
                                                }, this) : null
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/comments/CommentsGate.tsx",
                                            lineNumber: 13,
                                            columnNumber: 674
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-2 whitespace-pre-wrap",
                                            children: reply.body
                                        }, void 0, false, {
                                            fileName: "[project]/components/comments/CommentsGate.tsx",
                                            lineNumber: 13,
                                            columnNumber: 838
                                        }, this)
                                    ]
                                }, reply.id, true, {
                                    fileName: "[project]/components/comments/CommentsGate.tsx",
                                    lineNumber: 13,
                                    columnNumber: 599
                                }, this))
                        ]
                    }, comment.id, true, {
                        fileName: "[project]/components/comments/CommentsGate.tsx",
                        lineNumber: 13,
                        columnNumber: 179
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/comments/CommentsGate.tsx",
                lineNumber: 13,
                columnNumber: 121
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$comments$2f$CommentForm$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                articlePath: path
            }, void 0, false, {
                fileName: "[project]/components/comments/CommentsGate.tsx",
                lineNumber: 13,
                columnNumber: 920
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/comments/CommentsGate.tsx",
        lineNumber: 13,
        columnNumber: 10
    }, this);
}
}),
"[project]/lib/blog/errors.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BlogRequestError",
    ()=>BlogRequestError
]);
class BlogRequestError extends Error {
    code;
    status;
    constructor(code, status){
        super(code);
        this.code = code;
        this.status = status;
    }
}
}),
"[project]/lib/blog/repository.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "blogDatabaseConfigured",
    ()=>blogDatabaseConfigured,
    "getAdminPost",
    ()=>getAdminPost,
    "getPublicPost",
    ()=>getPublicPost,
    "listAdminPosts",
    ()=>listAdminPosts,
    "listPublicPosts",
    ()=>listPublicPosts,
    "publishPost",
    ()=>publishPost,
    "saveDraft",
    ()=>saveDraft,
    "unpublishPost",
    ()=>unpublishPost
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$neondatabase$2f$serverless$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@neondatabase/serverless/index.mjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
;
;
const connectionString = ()=>process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
const db = ()=>{
    const url = connectionString();
    if (!url) throw new Error("BLOG_DATABASE_NOT_CONFIGURED");
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$neondatabase$2f$serverless$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["neon"])(url);
};
function mapPost(row) {
    return {
        id: String(row.id),
        slug: String(row.slug),
        locale: "ko",
        title: String(row.title),
        summary: String(row.summary),
        category: row.category,
        tags: row.tags ?? [],
        heroImageUrl: row.hero_image_url ? String(row.hero_image_url) : null,
        heroImageAlt: row.hero_image_alt ? String(row.hero_image_alt) : null,
        draft: row.draft_content,
        published: row.published_content,
        status: row.status,
        version: Number(row.version),
        commentsEnabled: Boolean(row.comments_enabled),
        publishedAt: row.published_at ? new Date(String(row.published_at)).toISOString() : null,
        updatedAt: new Date(String(row.updated_at)).toISOString()
    };
}
const blogDatabaseConfigured = ()=>Boolean(connectionString());
async function listPublicPosts() {
    if (!blogDatabaseConfigured()) return [];
    let rows;
    try {
        rows = await db()`select * from blog_posts where status = 'published' and published_content is not null order by published_at desc`;
    } catch (error) {
        if (typeof error === "object" && error && "code" in error && error.code === "42P01") return [];
        throw error;
    }
    return rows.map((row)=>mapPost(row)).filter((p)=>Boolean(p.published));
}
async function getPublicPost(slug) {
    if (!blogDatabaseConfigured()) return null;
    let rows;
    try {
        rows = await db()`select * from blog_posts where slug=${slug} and locale='ko' and status='published' and published_content is not null limit 1`;
    } catch (error) {
        if (typeof error === "object" && error && "code" in error && error.code === "42P01") return null;
        throw error;
    }
    const post = rows[0] ? mapPost(rows[0]) : null;
    return post?.published ? post : null;
}
async function listAdminPosts() {
    if (!blogDatabaseConfigured()) return [];
    const rows = await db()`select * from blog_posts order by updated_at desc`;
    return rows.map((r)=>mapPost(r));
}
async function getAdminPost(id) {
    if (!blogDatabaseConfigured()) return null;
    const rows = await db()`select * from blog_posts where id=${id} limit 1`;
    return rows[0] ? mapPost(rows[0]) : null;
}
async function saveDraft(input) {
    const sql = db();
    if (!input.id) {
        const id = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])();
        const rows = await sql`insert into blog_posts(id,slug,locale,title,summary,category,tags,hero_image_url,hero_image_alt,draft_content,status,version,comments_enabled)
      values(${id},${input.slug},'ko',${input.title},${input.summary},${input.category},${input.tags},${input.heroImageUrl},${input.heroImageAlt},${input.draft},'draft',1,${input.commentsEnabled}) returning *`;
        return mapPost(rows[0]);
    }
    const rows = await sql`update blog_posts set slug=${input.slug},title=${input.title},summary=${input.summary},category=${input.category},tags=${input.tags},hero_image_url=${input.heroImageUrl},hero_image_alt=${input.heroImageAlt},draft_content=${input.draft},comments_enabled=${input.commentsEnabled},version=version+1,updated_at=now() where id=${input.id} and version=${input.version} returning *`;
    if (!rows[0]) throw Object.assign(new Error("EDIT_CONFLICT"), {
        code: "EDIT_CONFLICT"
    });
    return mapPost(rows[0]);
}
async function publishPost(id, version) {
    const rows = await db()`update blog_posts set published_content=draft_content,status='published',published_at=coalesce(published_at,now()),version=version+1,updated_at=now() where id=${id} and version=${version} returning *`;
    if (!rows[0]) throw Object.assign(new Error("EDIT_CONFLICT"), {
        code: "EDIT_CONFLICT"
    });
    return mapPost(rows[0]);
}
async function unpublishPost(id, version) {
    const rows = await db()`update blog_posts set status='unpublished',version=version+1,updated_at=now() where id=${id} and version=${version} returning *`;
    if (!rows[0]) throw Object.assign(new Error("EDIT_CONFLICT"), {
        code: "EDIT_CONFLICT"
    });
    return mapPost(rows[0]);
}
}),
"[project]/lib/blog/security.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "assertSameOrigin",
    ()=>assertSameOrigin,
    "errorResponse",
    ()=>errorResponse,
    "hashSecret",
    ()=>hashSecret,
    "readJson",
    ()=>readJson,
    "requireAdmin",
    ()=>requireAdmin
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/auth.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/blog/errors.ts [app-rsc] (ecmascript)");
;
;
;
;
function assertSameOrigin(request) {
    if (request.headers.get("sec-fetch-site") === "cross-site") throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BlogRequestError"]("CROSS_SITE_REQUEST", 403);
    const origin = request.headers.get("origin");
    if (origin && origin !== new URL(request.url).origin) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BlogRequestError"]("CROSS_SITE_REQUEST", 403);
}
async function requireAdmin() {
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["auth"])();
    const email = session?.user?.email;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAdminEmail"])(email)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BlogRequestError"]("ADMIN_REQUIRED", 401);
    return email;
}
async function readJson(request, maxBytes = 250_000) {
    if (!request.headers.get("content-type")?.startsWith("application/json")) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BlogRequestError"]("UNSUPPORTED_MEDIA_TYPE", 415);
    const declared = Number(request.headers.get("content-length"));
    if (Number.isFinite(declared) && declared > maxBytes) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BlogRequestError"]("REQUEST_TOO_LARGE", 413);
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > maxBytes) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BlogRequestError"]("REQUEST_TOO_LARGE", 413);
    try {
        const value = JSON.parse(raw);
        if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error();
        return value;
    } catch  {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BlogRequestError"]("INVALID_JSON", 400);
    }
}
const hashSecret = (value)=>(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["createHash"])("sha256").update(`${process.env.COMMENT_TOKEN_PEPPER ?? ""}:${value}`).digest("hex");
function errorResponse(error) {
    const code = error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BlogRequestError"] ? error.code : error instanceof Error && "code" in error ? String(error.code) : "REQUEST_FAILED";
    const status = error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BlogRequestError"] ? error.status : code === "EDIT_CONFLICT" ? 409 : code.includes("unique") ? 409 : 400;
    return Response.json({
        error: code
    }, {
        status,
        headers: {
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff"
        }
    });
}
}),
"[project]/lib/comments/repository.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addAdminReply",
    ()=>addAdminReply,
    "deleteComment",
    ()=>deleteComment,
    "deleteOwnComment",
    ()=>deleteOwnComment,
    "listApprovedComments",
    ()=>listApprovedComments,
    "listModerationComments",
    ()=>listModerationComments,
    "moderateComment",
    ()=>moderateComment,
    "submitComment",
    ()=>submitComment
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$neondatabase$2f$serverless$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@neondatabase/serverless/index.mjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$security$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/blog/security.ts [app-rsc] (ecmascript) <locals>");
;
;
;
const url = ()=>process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
const db = ()=>{
    const value = url();
    if (!value) throw new Error("BLOG_DATABASE_NOT_CONFIGURED");
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$neondatabase$2f$serverless$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["neon"])(value);
};
async function listApprovedComments(articlePath) {
    if (!url()) return [];
    let rows;
    try {
        rows = await db()`select c.id,c.parent_id,c.nickname,c.body,c.is_admin_reply,c.created_at from insight_comments c left join insight_comments p on p.id=c.parent_id where c.article_path=${articlePath} and c.status='approved' and (c.parent_id is null or p.status='approved') order by c.created_at`;
    } catch (error) {
        if (typeof error === "object" && error && "code" in error && error.code === "42P01") return [];
        throw error;
    }
    return rows.map((r)=>({
            id: String(r.id),
            parentId: r.parent_id ? String(r.parent_id) : null,
            nickname: String(r.nickname),
            body: String(r.body),
            isAdminReply: Boolean(r.is_admin_reply),
            createdAt: new Date(String(r.created_at)).toISOString()
        }));
}
async function submitComment(input) {
    const sql = db();
    const bucket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$security$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["hashSecret"])(`rate:${input.fingerprint}`);
    const window = new Date(Math.floor(Date.now() / 600_000) * 600_000).toISOString();
    const rate = await sql`insert into insight_comment_rate_limits(bucket_hash,window_start,request_count) values(${bucket},${window},1) on conflict(bucket_hash,window_start) do update set request_count=insight_comment_rate_limits.request_count+1 returning request_count`;
    if (Number(rate[0].request_count) > 5) throw Object.assign(new Error("RATE_LIMITED"), {
        code: "RATE_LIMITED"
    });
    const duplicate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$security$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["hashSecret"])(`${input.articlePath}:${input.nickname.toLowerCase()}:${input.body}`);
    const rows = await sql`insert into insight_comments(id,article_path,nickname,body,status,delete_token_hash,fingerprint_hash,duplicate_hash) values(${(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])()},${input.articlePath},${input.nickname},${input.body},'pending',${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$security$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["hashSecret"])(input.deleteToken)},${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$security$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["hashSecret"])(input.fingerprint)},${duplicate}) returning id,created_at`;
    return {
        id: String(rows[0].id),
        createdAt: new Date(String(rows[0].created_at)).toISOString()
    };
}
async function deleteOwnComment(id, token) {
    const rows = await db()`delete from insight_comments where id=${id} and delete_token_hash=${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$security$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["hashSecret"])(token)} and is_admin_reply=false returning id`;
    return Boolean(rows[0]);
}
async function listModerationComments() {
    if (!url()) return [];
    return db()`select id,article_path,parent_id,nickname,body,status,is_admin_reply,created_at from insight_comments order by created_at desc limit 300`;
}
async function moderateComment(id, status, email) {
    const rows = await db()`update insight_comments set status=${status},moderated_at=now(),moderated_by=${email} where id=${id} returning id`;
    return Boolean(rows[0]);
}
async function deleteComment(id) {
    const rows = await db()`delete from insight_comments where id=${id} returning id`;
    return Boolean(rows[0]);
}
async function addAdminReply(parentId, body, email) {
    const sql = db();
    const parents = await sql`select article_path from insight_comments where id=${parentId} limit 1`;
    if (!parents[0]) throw new Error("PARENT_NOT_FOUND");
    const id = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])();
    await sql`insert into insight_comments(id,article_path,parent_id,nickname,body,status,is_admin_reply,fingerprint_hash,duplicate_hash,moderated_at,moderated_by) values(${id},${String(parents[0].article_path)},${parentId},'FourFeetz 관리자',${body},'approved',true,${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$security$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["hashSecret"])(email)},${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$security$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["hashSecret"])(`${parentId}:${body}`)},now(),${email})`;
    return id;
}
}),
"[project]/lib/koreanInsightAvailability.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getEnglishInsightPath",
    ()=>getEnglishInsightPath,
    "getKoreanInsightPath",
    ()=>getKoreanInsightPath,
    "isKoreanInsightRedirect",
    ()=>isKoreanInsightRedirect,
    "koreanInsightRedirectSlugs",
    ()=>koreanInsightRedirectSlugs,
    "koreanInsightRedirects",
    ()=>koreanInsightRedirects
]);
const koreanInsightRedirectSlugs = [
    "runway-dev-ai-media-platform",
    "adobe-firefly-agentic-studio",
    "elevenlabs-music-v2-references",
    "luma-ray-3-2-production-control",
    "magiclight-seedance-2-real-production-test",
    "how-haru-was-created",
    "google-flow-complete-guide",
    "runway-gen45-review",
    "kling-ai-complete-review",
    "flux-image-guide",
    "ai-lighting-guide",
    "camera-movement-guide",
    "ai-thumbnail-design-guide",
    "ai-storyboarding-guide",
    "character-consistency-guide",
    "best-ai-music-tools",
    "repeatable-ai-video-workflow",
    "image-to-video-prompts",
    "reframing-16-9-guide",
    "kling-vs-veo"
];
const koreanInsightRedirectSet = new Set(koreanInsightRedirectSlugs);
function isKoreanInsightRedirect(slug) {
    return koreanInsightRedirectSet.has(slug);
}
function getEnglishInsightPath(slug) {
    return `/insights/${slug}`;
}
function getKoreanInsightPath(slug) {
    return isKoreanInsightRedirect(slug) ? getEnglishInsightPath(slug) : `/ko/insights/${slug}`;
}
const koreanInsightRedirects = koreanInsightRedirectSlugs.map((slug)=>({
        source: `/ko/insights/${slug}`,
        destination: getEnglishInsightPath(slug),
        permanent: true
    }));
}),
"[project]/lib/localization.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "englishLanguageAlternates",
    ()=>englishLanguageAlternates,
    "getSiteLanguage",
    ()=>getSiteLanguage,
    "languageAlternates",
    ()=>languageAlternates,
    "localizedHref",
    ()=>localizedHref,
    "toEnglishPath",
    ()=>toEnglishPath,
    "toKoreanPath",
    ()=>toKoreanPath
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$koreanInsightAvailability$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/koreanInsightAvailability.ts [app-rsc] (ecmascript)");
;
const koreanPrefixes = new Set([
    "about",
    "contact",
    "editorial-policy",
    "characters",
    "films",
    "insights",
    "music",
    "news",
    "privacy",
    "refund-policy",
    "resources",
    "services",
    "shorts",
    "store",
    "tools",
    "terms",
    "videos"
]);
const koreanInsightFallbacks = new Map([
    [
        "/insights/runway-gen-4-review",
        "/insights/runway-gen45-review"
    ],
    [
        "/insights/veo3-complete-review",
        "/ko/insights"
    ]
]);
const koreanOnlyServiceSlugs = new Set([
    "personal-pet-video",
    "pet-video",
    "grooming-hotel",
    "pet-products",
    "veterinary",
    "pet-funeral",
    "pet-memorial-video"
]);
function getSiteLanguage(pathname) {
    return pathname === "/ko" || pathname.startsWith("/ko/") ? "ko" : "en";
}
function toKoreanPath(pathname) {
    if (pathname === "/ko" || pathname.startsWith("/ko/")) return pathname;
    if (pathname === "/" || pathname === "/en") return "/ko";
    if (koreanInsightFallbacks.has(pathname)) return koreanInsightFallbacks.get(pathname);
    if (pathname.startsWith("/insights/") && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$koreanInsightAvailability$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isKoreanInsightRedirect"])(pathname.slice("/insights/".length))) {
        return pathname;
    }
    const segments = pathname.split("/").filter(Boolean);
    const [section, ...rest] = segments;
    if (section === "works" || section === "films") {
        return rest.length ? `/ko/films/${rest.join("/")}` : "/ko/videos?type=long-form";
    }
    if (section === "shorts") {
        return rest.length ? `/ko/shorts/${rest.join("/")}` : "/ko/videos?type=shorts";
    }
    if (section && koreanPrefixes.has(section)) {
        return `/ko/${section}${rest.length ? `/${rest.join("/")}` : ""}`;
    }
    return "/ko";
}
function toEnglishPath(pathname) {
    if (pathname === "/ko") return "/en";
    if (!pathname.startsWith("/ko/")) return pathname;
    if (pathname === "/ko/shorts/cat-memorial-video") {
        return "/services/pet-memorial-video";
    }
    const segments = pathname.slice(4).split("/").filter(Boolean);
    const [section, ...rest] = segments;
    if (section === "films") {
        return rest.length ? `/works/${rest.join("/")}` : "/videos?type=long-form";
    }
    if (section === "shorts") {
        return rest.length ? `/shorts/${rest.join("/")}` : "/videos?type=shorts";
    }
    if (section === "services" && rest.length === 1 && koreanOnlyServiceSlugs.has(rest[0])) {
        if (rest[0] === "personal-pet-video" || rest[0] === "pet-memorial-video") return `/services/${rest[0]}`;
        return "/services";
    }
    if (section === "news") {
        return rest.length ? `/news/${rest.join("/")}` : "/news";
    }
    if (section === "insights" && rest.length === 1 && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$koreanInsightAvailability$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isKoreanInsightRedirect"])(rest[0])) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$koreanInsightAvailability$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getKoreanInsightPath"])(rest[0]);
    }
    if (section && koreanPrefixes.has(section)) {
        return `/${section}${rest.length ? `/${rest.join("/")}` : ""}`;
    }
    return "/";
}
function localizedHref(href, language) {
    if (language === "en" || !href.startsWith("/") || href.startsWith("//")) return href;
    const url = new URL(href, "https://fourfeetz.com");
    const localized = new URL(toKoreanPath(url.pathname), url.origin);
    url.searchParams.forEach((value, key)=>localized.searchParams.set(key, value));
    return `${localized.pathname}${localized.search}${url.hash}`;
}
function languageAlternates(englishPath, koreanPath = toKoreanPath(englishPath)) {
    return {
        canonical: koreanPath,
        languages: {
            en: englishPath,
            ko: koreanPath,
            "x-default": koreanPath
        }
    };
}
function englishLanguageAlternates(englishPath, koreanPath = toKoreanPath(englishPath)) {
    // Do not advertise a translated version when that URL redirects to the original.
    if (englishPath === koreanPath || koreanPath.startsWith("/ko/insights/") && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$koreanInsightAvailability$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isKoreanInsightRedirect"])(koreanPath.slice("/ko/insights/".length))) {
        return {
            canonical: englishPath
        };
    }
    return {
        canonical: englishPath,
        languages: {
            en: englishPath,
            ko: koreanPath,
            "x-default": koreanPath
        }
    };
}
}),
]})(),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[project]/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1azz2pj75nsy5._.js.map