module.exports=[(()=>{"use strict";return["[project]/src/app/favicon.ico.mjs { IMAGE => \"[project]/src/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/app/favicon.ico (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 48,
    height: 48
};
}),"[project]/src/app/projects/[slug]/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "__next_create_empty_gsp_error",
    ()=>__next_create_empty_gsp_error,
    "default",
    ()=>ProjectPage,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Reveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Reveal.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Site$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Site.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
function generateStaticParams() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["projects"].map((p)=>({
            slug: p.slug
        }));
}
async function generateMetadata({ params }) {
    const { slug } = await params;
    const project = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["projects"].find((p)=>p.slug === slug);
    if (!project) return {};
    return {
        title: `${project.name} case study — Mobasara Khatun`,
        description: project.overview[0]
    };
}
function ProjectPage({ params }) {
    // Header and footer are shared by every case study, so they stay in the
    // prefetched shell. Only the project content reads `params` (inside Suspense).
    // Unknown slugs render the not-found UI; Next.js adds a noindex tag for them.
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Site$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SiteHeader"], {}, void 0, false, {
                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Suspense"], {
                fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(CaseSkeleton, {}, void 0, false, {
                    fileName: "[project]/src/app/projects/[slug]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 27
                }, this),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(CaseStudy, {
                    params: params
                }, void 0, false, {
                    fileName: "[project]/src/app/projects/[slug]/page.tsx",
                    lineNumber: 33,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Site$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SiteFooter"], {}, void 0, false, {
                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/projects/[slug]/page.tsx",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
function CaseSkeleton() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "skillpage case",
        "aria-busy": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                href: "/#projects",
                className: "back",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Site$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Arrow"], {
                        dir: "left"
                    }, void 0, false, {
                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    " All projects"
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "case__skeleton"
            }, void 0, false, {
                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/projects/[slug]/page.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
async function CaseStudy({ params }) {
    const { slug } = await params;
    const index = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["projects"].findIndex((p)=>p.slug === slug);
    if (index === -1) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const project = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["projects"][index];
    const prev = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["projects"][(index - 1 + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["projects"].length) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["projects"].length];
    const next = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["projects"][(index + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["projects"].length];
    const facts = [
        {
            label: "Company",
            value: project.company
        },
        {
            label: "Role",
            value: project.role
        },
        {
            label: "Period",
            value: project.period
        },
        {
            label: "Platforms",
            value: "Android & iOS"
        }
    ].filter((f)=>Boolean(f.value));
    const sections = [
        {
            title: "Overview",
            body: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "case__paras",
                children: project.overview.map((para)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "case__text",
                        children: para
                    }, para, false, {
                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                        lineNumber: 73,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                lineNumber: 71,
                columnNumber: 9
            }, this)
        },
        {
            title: "Apps",
            body: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "chips chips--lg",
                children: project.apps.map((a)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: a
                    }, a, false, {
                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                        lineNumber: 85,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                lineNumber: 83,
                columnNumber: 9
            }, this)
        },
        {
            title: "What I built",
            body: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "slashes",
                children: project.built.map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: b
                    }, b, false, {
                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                        lineNumber: 95,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                lineNumber: 93,
                columnNumber: 9
            }, this)
        },
        {
            title: "Stack",
            body: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                className: "stackgroups",
                children: project.techStack.map((g)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "stackgroup",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: g.group
                            }, void 0, false, {
                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                lineNumber: 106,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "chips chips--lg",
                                    children: g.items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: item
                                        }, item, false, {
                                            fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                            lineNumber: 110,
                                            columnNumber: 21
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                    lineNumber: 108,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                lineNumber: 107,
                                columnNumber: 15
                            }, this)
                        ]
                    }, g.group, true, {
                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                        lineNumber: 105,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                lineNumber: 103,
                columnNumber: 9
            }, this)
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Reveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "skillpage case",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        href: "/#projects",
                        className: "back",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Site$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Arrow"], {
                                dir: "left"
                            }, void 0, false, {
                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                lineNumber: 128,
                                columnNumber: 11
                            }, this),
                            " All projects"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "skillpage__hero",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "case__top",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "eyebrow",
                                        children: [
                                            "/ Case study ",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Site$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pad"])(index)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                        lineNumber: 133,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "tag",
                                        children: project.tag
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                        lineNumber: 134,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                lineNumber: 132,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "display case__title",
                                children: project.name
                            }, void 0, false, {
                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                lineNumber: 136,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "h-secondary case__kind",
                                children: project.kind
                            }, void 0, false, {
                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                lineNumber: 137,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                className: "case__facts",
                                children: facts.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                children: f.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                                lineNumber: 142,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                children: f.value
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                                lineNumber: 143,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, f.label, true, {
                                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                        lineNumber: 141,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                lineNumber: 139,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Site$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["StoreLinks"], {
                                links: project.links
                            }, void 0, false, {
                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                lineNumber: 148,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                        lineNumber: 131,
                        columnNumber: 9
                    }, this),
                    project.results && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "panel panel--dark stats case__results",
                        "aria-label": "Results",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "display stats__title reveal",
                                children: "Results"
                            }, void 0, false, {
                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                lineNumber: 153,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "stats__grid",
                                children: project.results.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "stat reveal",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "stat__value",
                                                children: r.value
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                                lineNumber: 157,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "stat__label",
                                                children: r.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                                lineNumber: 158,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, r.label, true, {
                                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                        lineNumber: 156,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                lineNumber: 154,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                        lineNumber: 152,
                        columnNumber: 11
                    }, this),
                    sections.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                            className: "sgroup case__section",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "sgroup__aside reveal",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "row__num",
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Site$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pad"])(i)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                            lineNumber: 168,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "h-secondary sgroup__title",
                                            children: s.title
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                            lineNumber: 169,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                    lineNumber: 167,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "case__body reveal",
                                    children: s.body
                                }, void 0, false, {
                                    fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                    lineNumber: 171,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, s.title, true, {
                            fileName: "[project]/src/app/projects/[slug]/page.tsx",
                            lineNumber: 166,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "case__pager",
                        "aria-label": "More projects",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                href: `/projects/${prev.slug}`,
                                className: "case__pager-link",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Site$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Arrow"], {
                                                dir: "left"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                                lineNumber: 178,
                                                columnNumber: 15
                                            }, this),
                                            " Previous"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                        lineNumber: 177,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        className: "display",
                                        children: prev.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                        lineNumber: 180,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                lineNumber: 176,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                href: `/projects/${next.slug}`,
                                className: "case__pager-link case__pager-link--next",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "Next ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Site$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Arrow"], {
                                                dir: "right"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                                lineNumber: 184,
                                                columnNumber: 20
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                        lineNumber: 183,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        className: "display",
                                        children: next.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                        lineNumber: 186,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                                lineNumber: 182,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/projects/[slug]/page.tsx",
                        lineNumber: 175,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/projects/[slug]/page.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/projects/[slug]/page.tsx",
        lineNumber: 122,
        columnNumber: 5
    }, this);
}
const __next_create_empty_gsp_error = function generateStaticParams() {
    return new Error('When using Cache Components, all `generateStaticParams` functions must return at least one result. This is to ensure that we can perform build-time validation that there is no other dynamic accesses that would cause a runtime error.\n\nLearn more: https://nextjs.org/docs/messages/empty-generate-static-params');
};
}),"[project]/src/components/Reveal.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/components/Reveal.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/Reveal.tsx", "default");
}),"[project]/src/components/Reveal.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Reveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/Reveal.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Reveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/components/Site.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Arrow",
    ()=>Arrow,
    "SiteFooter",
    ()=>SiteFooter,
    "SiteHeader",
    ()=>SiteHeader,
    "StoreLinks",
    ()=>StoreLinks,
    "pad",
    ()=>pad
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs [external] (node:fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content.ts [app-rsc] (ecmascript)");
;
;
;
;
;
/** Only show resume buttons once the PDF has been added to /public. */ const hasResume = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].existsSync(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), "public", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].resumeUrl));
const pad = (n)=>String(n + 1).padStart(2, "0");
function Arrow({ dir = "up" }) {
    const rotate = dir === "right" ? 45 : dir === "left" ? -135 : 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 14 14",
        fill: "none",
        "aria-hidden": "true",
        style: rotate ? {
            transform: `rotate(${rotate}deg)`
        } : undefined,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M3 11L11 3M11 3H4.5M11 3V9.5",
            stroke: "currentColor",
            strokeWidth: "1.6"
        }, void 0, false, {
            fileName: "[project]/src/components/Site.tsx",
            lineNumber: 22,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Site.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
function SiteHeader() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "nav",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                href: "/",
                className: "nav__logo",
                children: [
                    "Mobasara",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "."
                    }, void 0, false, {
                        fileName: "[project]/src/components/Site.tsx",
                        lineNumber: 31,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Site.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "nav__links",
                "aria-label": "Primary",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        href: "/#about",
                        children: "About"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Site.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        href: "/#work",
                        children: "Experience"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Site.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        href: "/#projects",
                        children: "Projects"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Site.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        href: "/#skills",
                        children: "Skills"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Site.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Site.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "nav__actions",
                children: [
                    hasResume && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].resumeUrl,
                        download: true,
                        className: "btn btn--ghost nav__resume",
                        children: [
                            "Resume ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Arrow, {
                                dir: "right"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Site.tsx",
                                lineNumber: 42,
                                columnNumber: 20
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Site.tsx",
                        lineNumber: 41,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].email}`,
                        className: "btn btn--dark",
                        children: [
                            "Get in touch ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Arrow, {}, void 0, false, {
                                fileName: "[project]/src/components/Site.tsx",
                                lineNumber: 46,
                                columnNumber: 24
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Site.tsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Site.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Site.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
function SiteFooter() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "panel panel--dark footer",
        id: "contact",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "eyebrow eyebrow--light",
                children: "/ Contact"
            }, void 0, false, {
                fileName: "[project]/src/components/Site.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "display footer__title",
                children: [
                    "Let's build ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                        fileName: "[project]/src/components/Site.tsx",
                        lineNumber: 58,
                        columnNumber: 26
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "footer__accent",
                        children: "something"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Site.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Site.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "footer__grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].email}`,
                        className: "footer__email",
                        children: [
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].email,
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Arrow, {}, void 0, false, {
                                fileName: "[project]/src/components/Site.tsx",
                                lineNumber: 64,
                                columnNumber: 27
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Site.tsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "footer__links",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].linkedin,
                                    target: "_blank",
                                    rel: "noreferrer",
                                    children: [
                                        "LinkedIn ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Arrow, {}, void 0, false, {
                                            fileName: "[project]/src/components/Site.tsx",
                                            lineNumber: 69,
                                            columnNumber: 24
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Site.tsx",
                                    lineNumber: 68,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/Site.tsx",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].github,
                                    target: "_blank",
                                    rel: "noreferrer",
                                    children: [
                                        "GitHub ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Arrow, {}, void 0, false, {
                                            fileName: "[project]/src/components/Site.tsx",
                                            lineNumber: 74,
                                            columnNumber: 22
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Site.tsx",
                                    lineNumber: 73,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/Site.tsx",
                                lineNumber: 72,
                                columnNumber: 11
                            }, this),
                            hasResume && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].resumeUrl,
                                    download: true,
                                    children: [
                                        "Resume ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Arrow, {}, void 0, false, {
                                            fileName: "[project]/src/components/Site.tsx",
                                            lineNumber: 80,
                                            columnNumber: 24
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Site.tsx",
                                    lineNumber: 79,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/Site.tsx",
                                lineNumber: 78,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Site.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Site.tsx",
                lineNumber: 62,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "footer__bottom",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "© 2026 ",
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["profile"].name
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Site.tsx",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Flutter Developer · Android & iOS"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Site.tsx",
                        lineNumber: 89,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Site.tsx",
                lineNumber: 87,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Site.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
function StoreLinks({ links, small = false }) {
    if (links.length === 0) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `store-links${small ? " store-links--sm" : ""}`,
        children: links.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: l.href,
                target: "_blank",
                rel: "noreferrer",
                className: "btn btn--ghost",
                children: [
                    l.label,
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Arrow, {}, void 0, false, {
                        fileName: "[project]/src/components/Site.tsx",
                        lineNumber: 101,
                        columnNumber: 21
                    }, this)
                ]
            }, l.href, true, {
                fileName: "[project]/src/components/Site.tsx",
                lineNumber: 100,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/Site.tsx",
        lineNumber: 98,
        columnNumber: 5
    }, this);
}
}),"[project]/src/content.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "about",
    ()=>about,
    "certifications",
    ()=>certifications,
    "education",
    ()=>education,
    "experience",
    ()=>experience,
    "profile",
    ()=>profile,
    "projects",
    ()=>projects,
    "skillGroups",
    ()=>skillGroups,
    "skills",
    ()=>skills,
    "stats",
    ()=>stats,
    "workflow",
    ()=>workflow
]);
const profile = {
    name: "Mobasara Khatun",
    firstName: "Mobasara",
    role: "Software Engineer",
    email: "mobasaradev@gmail.com",
    linkedin: "https://www.linkedin.com/in/mobasaradev/",
    github: "https://github.com/mobasaradev",
    resumeUrl: "/mobasara-khatun-resume.pdf",
    summary: "Flutter Developer with 3+ years of experience building, maintaining and releasing production Android and iOS apps, including multi-vendor eCommerce, ride-sharing and mobile banking apps.",
    summaryMore: "Skilled in Dart, Flutter, Riverpod, GetX, REST APIs, real-time features (Socket.IO, FCM, Google Maps), CI/CD and release management. Works across the full SDLC and applies the AI-Driven Development Life Cycle (AI-DLC) with custom AI agent skills in Claude Code and Gemini (Google Antigravity) to speed up code review, automation and QA."
};
const about = {
    headline: "I build Flutter apps used by over a million people, from first commit to App Store release.",
    body: [
        "For 3+ years I've built, maintained and released production Android and iOS apps across eCommerce, ride-sharing and mobile banking — writing clean, modular code and shipping regular updates.",
        "I work across the full SDLC and use an AI-driven workflow (AI-DLC) with custom agent skills in Claude Code and Gemini to speed up code review, automation and QA."
    ],
    facts: [
        {
            label: "Currently",
            value: "Software Engineer Grade I, 6amTech"
        },
        {
            label: "Based in",
            value: "Bangladesh"
        },
        {
            label: "Experience",
            value: "3+ years with Flutter"
        },
        {
            label: "Education",
            value: "BA, English Literature"
        }
    ]
};
const stats = [
    {
        value: "3+",
        label: "Years shipping Flutter"
    },
    {
        value: "1M+",
        label: "Users served at Garibook"
    },
    {
        value: "4.7",
        label: "Top store rating"
    },
    {
        value: "9",
        label: "Production apps on Android & iOS"
    }
];
const experience = [
    {
        role: "Software Engineer Grade I",
        company: "6amTech",
        period: "Jan 2026 – Present",
        points: [
            "Develop and maintain 6amMart and StackFood, multi-vendor eCommerce products, each with a User app, Store app and Delivery Man app on Android and iOS.",
            "Maintain production code structure, a branch-based GitHub workflow, CI/CD pipelines, deep linking, app versioning and client support.",
            "Implement Socket.IO, Firebase Cloud Messaging (FCM), Google Maps, video player, local database and Google and Apple Sign-In.",
            "Apply an AI-DLC agentic workflow with Claude Code and Gemini (Google Antigravity) across the SDLC, using custom skills: Skill Creator, Code Review, Custom Automation, Flutter Layout Basics and Visual QA."
        ]
    },
    {
        role: "Mobile Application Developer",
        company: "Garibook",
        period: "Jan 2025 – Dec 2025",
        points: [
            "Developed new features and UI/UX improvements for a live app on Google Play Store and Apple App Store.",
            "Reviewed code with teammates, reduced unnecessary dependencies and simplified existing code to improve performance.",
            "Fixed bugs and shipped regular updates across Android and iOS."
        ]
    },
    {
        role: "Flutter Developer",
        company: "Connekt Studio",
        period: "Mar 2023 – Dec 2024",
        points: [
            "First and only Flutter developer; built the mobile app front end from scratch to match the existing website's design and flow.",
            "Wrote clean, modular, reusable code and managed GitHub branches and version control independently.",
            "Built and tested APKs and improved responsiveness and UI performance in a remote setup."
        ]
    }
];
const projects = [
    {
        slug: "6ammart",
        name: "6amMart",
        kind: "Multi-vendor eCommerce super app platform",
        tag: "3 connected apps",
        points: [
            "Multi-vendor marketplace covering Grocery, Food, Pharmacy, Shop, Parcel and Rental.",
            "Features across the Customer, Store and Deliveryman apps on Android and iOS.",
            "Real-time features with Socket.IO, FCM, Google Maps and deep linking."
        ],
        stack: [
            "Flutter",
            "Socket.IO",
            "FCM",
            "Google Maps",
            "Deep Linking"
        ],
        overview: [
            "A multi-vendor delivery platform by 6amTech, sold on CodeCanyon. One system runs six businesses — Grocery, Food, Pharmacy, Shop, Parcel and Rental — through a shared Customer app, Store app and Deliveryman app.",
            "As Software Engineer Grade I since January 2026, I develop and maintain features across all three Flutter apps on Android and iOS, keeping the production code structured and releases versioned.",
            "The hard part is real time across three apps: orders, store updates and rider locations have to reach everyone instantly (Socket.IO, FCM, Google Maps), and deep links open the right screen. Buyers run the product under their own brand, so every change must stay stable across many installations."
        ],
        techStack: [
            {
                group: "Framework",
                items: [
                    "Flutter",
                    "Dart"
                ]
            },
            {
                group: "State & architecture",
                items: [
                    "GetX",
                    "Repository pattern",
                    "MVC"
                ]
            },
            {
                group: "Backend & APIs",
                items: [
                    "REST API",
                    "Laravel backend",
                    "Firebase"
                ]
            },
            {
                group: "Real-time & location",
                items: [
                    "Socket.IO",
                    "FCM",
                    "Google Maps",
                    "Geolocator"
                ]
            },
            {
                group: "Auth & media",
                items: [
                    "Google Sign-In",
                    "Apple Sign-In",
                    "Video player"
                ]
            },
            {
                group: "Storage",
                items: [
                    "Local database",
                    "Shared Preferences"
                ]
            },
            {
                group: "Delivery",
                items: [
                    "Deep linking",
                    "Git & GitHub",
                    "CI/CD",
                    "App versioning"
                ]
            }
        ],
        company: "6amTech",
        role: "Software Engineer Grade I",
        period: "Jan 2026 – Present",
        apps: [
            "Customer App",
            "Store App",
            "Deliveryman App"
        ],
        built: [
            "Contributed to the multi-vendor marketplace solution covering 6 business modules: Grocery, Food, Pharmacy, Shop, Parcel and Rental.",
            "Developed and maintained features across the Customer App, Store App and Deliveryman App on Android and iOS.",
            "Implemented real-time features using Socket.IO, Firebase Cloud Messaging (FCM), Google Maps integration and deep linking."
        ],
        results: [
            {
                value: "6",
                label: "Business modules"
            },
            {
                value: "3",
                label: "Connected apps"
            },
            {
                value: "2",
                label: "Platforms: Android & iOS"
            }
        ],
        links: [
            {
                label: "View on CodeCanyon",
                href: "https://codecanyon.net/item/6ammart-multivendor-food-grocery-ecommerce-parcel-pharmacy-delivery-app-with-admin-website/36772112"
            }
        ]
    },
    {
        slug: "stackfood",
        name: "StackFood",
        kind: "Multi-restaurant online food delivery solution",
        tag: "3 connected apps",
        points: [
            "Ordering and delivery system linking restaurants, customers and delivery personnel.",
            "Maintained and enhanced core functionality across Customer, Restaurant and Deliveryman apps.",
            "REST APIs for order management, live tracking via Google Maps and FCM push notifications."
        ],
        stack: [
            "Flutter",
            "REST API",
            "Google Maps",
            "FCM"
        ],
        overview: [
            "A multi-restaurant food ordering and delivery solution by 6amTech, sold on CodeCanyon, with a Laravel admin and restaurant panel behind three Flutter apps.",
            "I maintain and enhance core features across the Customer, Restaurant and Deliveryman apps, alongside 6amMart, which shares much of the same architecture.",
            "The focus is the order lifecycle: placing an order, restaurant confirmation, rider pickup and live tracking on Google Maps, with FCM notifications at every step and REST APIs keeping the three apps in sync."
        ],
        techStack: [
            {
                group: "Framework",
                items: [
                    "Flutter",
                    "Dart"
                ]
            },
            {
                group: "State & architecture",
                items: [
                    "GetX",
                    "Repository pattern"
                ]
            },
            {
                group: "Backend & APIs",
                items: [
                    "REST API",
                    "Laravel admin & restaurant panel",
                    "Firebase"
                ]
            },
            {
                group: "Real-time & location",
                items: [
                    "FCM",
                    "Google Maps",
                    "Geolocator"
                ]
            },
            {
                group: "Storage",
                items: [
                    "Local database",
                    "Shared Preferences"
                ]
            },
            {
                group: "Delivery",
                items: [
                    "Git & GitHub",
                    "CI/CD",
                    "App versioning"
                ]
            }
        ],
        company: "6amTech",
        role: "Software Engineer Grade I",
        period: "Jan 2026 – Present",
        apps: [
            "Customer App",
            "Restaurant App",
            "Deliveryman App"
        ],
        built: [
            "Worked on the multi-restaurant food ordering and delivery system, supporting seamless interaction between restaurants, customers and delivery personnel.",
            "Maintained and enhanced core functionality across the Customer App, Restaurant App and Deliveryman App built with Flutter.",
            "Integrated REST APIs for order management, live order tracking via Google Maps, and push notifications via FCM."
        ],
        results: [
            {
                value: "3",
                label: "Connected apps"
            },
            {
                value: "2",
                label: "Platforms: Android & iOS"
            }
        ],
        links: [
            {
                label: "View on CodeCanyon",
                href: "https://codecanyon.net/item/stackfood-multi-restaurant-food-delivery-app-with-laravel-admin-and-restaurant-panel-v10/33571750"
            }
        ]
    },
    {
        slug: "garibook",
        name: "Garibook",
        kind: "Ride-booking & ride-sharing apps",
        tag: "1M+ users",
        points: [
            "Ride-booking and driver apps serving 1M+ users and 50,000+ drivers, rated up to 4.7+.",
            "Google Sign-In, latest Flutter upgrade and legacy restructure: dependencies cut from 78 to 54.",
            "Real-time live support with Supabase and a top-driver leaderboard by trips and earnings."
        ],
        stack: [
            "Flutter",
            "Riverpod",
            "HTTP",
            "REST API",
            "Supabase",
            "Google Sign-In"
        ],
        overview: [
            "A Bangladeshi ride-booking platform for in-city rides and intercity trips, with separate rider and driver apps on Google Play and the App Store, serving 1M+ users and 50,000+ drivers.",
            "As Mobile Application Developer through 2025, I shipped new features and UI improvements, reviewed code with the team and released regular updates for both platforms.",
            "Much of the work was modernising a legacy codebase: upgrading to the latest Flutter, restructuring code and cutting packages from 78 to 54. I also added Google Sign-In, a Supabase-powered live support system and a driver leaderboard."
        ],
        techStack: [
            {
                group: "Framework",
                items: [
                    "Flutter",
                    "Dart"
                ]
            },
            {
                group: "State & architecture",
                items: [
                    "Riverpod",
                    "Clean Architecture"
                ]
            },
            {
                group: "Backend & APIs",
                items: [
                    "REST API",
                    "HTTP",
                    "Supabase (Realtime)"
                ]
            },
            {
                group: "Maps & notifications",
                items: [
                    "Google Maps",
                    "FCM"
                ]
            },
            {
                group: "Auth",
                items: [
                    "Google Sign-In"
                ]
            },
            {
                group: "UI",
                items: [
                    "Splash animations (Lottie)",
                    "Custom typography"
                ]
            },
            {
                group: "Delivery",
                items: [
                    "Google Play",
                    "App Store",
                    "Git & GitHub",
                    "Shorebird"
                ]
            }
        ],
        company: "Garibook",
        role: "Mobile Application Developer",
        period: "Jan 2025 – Dec 2025",
        apps: [
            "Rider App",
            "Driver App"
        ],
        built: [
            "Maintained and improved ride-booking and driver apps serving 1M+ users and 50,000+ drivers, with top Play Store and App Store ratings (up to 4.7+).",
            "Integrated Google Sign-In, upgraded to the latest Flutter version, and restructured legacy code, reducing package dependencies from 78 to 54.",
            "Built new UI components connected to REST APIs with HTTP and Riverpod, added splash animations, and redesigned typography.",
            "Developed a real-time live support system with Supabase and a leaderboard of top drivers sorted by completed trips and earnings."
        ],
        results: [
            {
                value: "1M+",
                label: "Users"
            },
            {
                value: "50K+",
                label: "Drivers"
            },
            {
                value: "4.7",
                label: "Top store rating"
            },
            {
                value: "9",
                label: "Production apps on Android & iOS"
            }
        ],
        links: [
            {
                label: "Google Play",
                href: "https://play.google.com/store/apps/details?id=com.garibook.user"
            },
            {
                label: "App Store",
                href: "https://apps.apple.com/app/id6444159035"
            }
        ]
    },
    {
        slug: "zura-pay",
        name: "Zura Pay",
        kind: "Mobile banking app (Nigeria)",
        tag: "Built from scratch",
        points: [
            "Full UI from scratch with responsive layouts across devices.",
            "Firebase Authentication and FCM for secure login and push notifications.",
            "Money transfers, transaction history, virtual cards and mobile top-up using MVVM with GetX."
        ],
        stack: [
            "Flutter",
            "GetX",
            "MVVM",
            "Firebase Auth",
            "FCM",
            "REST API"
        ],
        overview: [
            "A mobile banking app for Nigeria covering money transfers, transaction history, virtual cards and mobile top-up.",
            "I built the full UI from scratch, with responsive layouts that work across phone sizes, and implemented the core money features.",
            "Banking apps need trust: secure login with Firebase Authentication, push notifications for every transaction, and a clean MVVM structure with GetX so business logic stays separate from the UI."
        ],
        techStack: [
            {
                group: "Framework",
                items: [
                    "Flutter",
                    "Dart"
                ]
            },
            {
                group: "State & architecture",
                items: [
                    "GetX",
                    "MVVM"
                ]
            },
            {
                group: "Backend & APIs",
                items: [
                    "REST API",
                    "Firebase Authentication",
                    "FCM"
                ]
            },
            {
                group: "Security & storage",
                items: [
                    "Flutter Secure Storage",
                    "Shared Preferences"
                ]
            },
            {
                group: "UI",
                items: [
                    "Responsive layouts",
                    "Custom design system"
                ]
            }
        ],
        apps: [
            "Mobile Banking App"
        ],
        built: [
            "Built the full UI from scratch with responsive layouts across devices.",
            "Integrated Firebase Authentication and Firebase Cloud Messaging (FCM) for secure login and push notifications.",
            "Implemented money transfers, transaction history, virtual cards and mobile top-up using MVVM with GetX and REST APIs."
        ],
        links: []
    }
];
const workflow = [
    {
        title: "Plan",
        detail: "Break features down across the SDLC and turn repeated tasks into reusable agent skills.",
        tools: [
            "Claude Code",
            "Gemini (Antigravity)",
            "Skill Creator"
        ]
    },
    {
        title: "Build",
        detail: "Write Flutter screens and features with agent help, following layout rules the agent knows.",
        tools: [
            "Claude Code",
            "Flutter Layout Basics"
        ]
    },
    {
        title: "Review",
        detail: "Run AI-assisted code review on every branch before it is merged.",
        tools: [
            "Code Review",
            "GitHub"
        ]
    },
    {
        title: "QA",
        detail: "Check screens visually and catch layout and behaviour issues early.",
        tools: [
            "Visual QA"
        ]
    },
    {
        title: "Release",
        detail: "Automate builds, versioning and store releases, with over-the-air fixes when needed.",
        tools: [
            "Custom Automation",
            "CI/CD",
            "Shorebird"
        ]
    }
];
const skillGroups = [
    {
        id: "mobile",
        title: "Mobile",
        intro: "Cross-platform apps for Android and iOS from a single Flutter codebase, shipped to real users since 2023.",
        items: [
            {
                name: "Dart",
                detail: "The language behind every app I've built and maintained, from a first front end to multi-app commerce platforms.",
                usedAt: [
                    "6amTech",
                    "Garibook",
                    "Connekt Studio"
                ]
            },
            {
                name: "Flutter",
                detail: "Production apps on Google Play and the App Store: a from-scratch front end matching an existing website, a ride-booking platform, and User, Store and Delivery Man apps for 6amMart and StackFood.",
                usedAt: [
                    "6amTech",
                    "Garibook",
                    "Connekt Studio"
                ]
            },
            {
                name: "Riverpod",
                detail: "State management for new UI components wired to REST APIs over HTTP in the Garibook rider and driver apps.",
                usedAt: [
                    "Garibook"
                ]
            },
            {
                name: "GetX",
                detail: "State management, routing and dependency injection for Zura Pay's money transfers, virtual cards and top-up flows.",
                usedAt: [
                    "Zura Pay"
                ]
            },
            {
                name: "MVVM",
                detail: "Architecture for Zura Pay, keeping banking logic separate from a fully custom, responsive UI.",
                usedAt: [
                    "Zura Pay"
                ]
            },
            {
                name: "MVC",
                detail: "Model-View-Controller structure that keeps data, UI and app logic in separate, easy-to-follow layers.",
                usedAt: []
            },
            {
                name: "Clean Architecture",
                detail: "Presentation, domain and data layers with dependencies pointing inward, so features stay testable and easy to change.",
                usedAt: []
            },
            {
                name: "DDD",
                detail: "Domain-Driven Design: modelling code around real business concepts like orders, stores and deliveries, with clear boundaries between them.",
                usedAt: []
            },
            {
                name: "Android & iOS",
                detail: "Shipping the same features and fixes to both platforms, including native-feeling Google and Apple Sign-In.",
                usedAt: [
                    "6amTech",
                    "Garibook"
                ]
            }
        ]
    },
    {
        id: "ai",
        title: "AI-Assisted Development",
        intro: "An AI-Driven Development Life Cycle with custom agent skills, used to speed up code review, automation and QA.",
        items: [
            {
                name: "AI-DLC",
                detail: "The AI-Driven Development Life Cycle applied across planning, building, reviewing and testing at 6amTech.",
                usedAt: [
                    "6amTech"
                ]
            },
            {
                name: "SDLC",
                detail: "Work across the full software lifecycle: requirements, implementation, code review, testing, release and client support.",
                usedAt: [
                    "6amTech",
                    "Garibook",
                    "Connekt Studio"
                ]
            },
            {
                name: "Claude Code",
                detail: "Agentic coding in the terminal and IDE, driven by custom skills for review, automation and layout checks.",
                usedAt: [
                    "6amTech"
                ]
            },
            {
                name: "Gemini (Google Antigravity)",
                detail: "A second agentic environment in the same workflow, used alongside Claude Code across the SDLC.",
                usedAt: [
                    "6amTech"
                ]
            },
            {
                name: "Custom Agent Skills",
                detail: "Built and used Skill Creator, Code Review, Custom Automation, Flutter Layout Basics and Visual QA skills.",
                usedAt: [
                    "6amTech"
                ]
            },
            {
                name: "Agentic Workflows",
                detail: "Multi-step agent workflows that take on repetitive review and QA work so releases move faster.",
                usedAt: [
                    "6amTech"
                ]
            }
        ]
    },
    {
        id: "backend",
        title: "Backend Integration",
        intro: "Connecting apps to APIs, auth and real-time data services.",
        items: [
            {
                name: "REST API",
                detail: "Order management for StackFood, banking features for Zura Pay and new Garibook screens, all backed by REST endpoints.",
                usedAt: [
                    "StackFood",
                    "Zura Pay",
                    "Garibook"
                ]
            },
            {
                name: "HTTP",
                detail: "Networking layer paired with Riverpod for Garibook's new UI components.",
                usedAt: [
                    "Garibook"
                ]
            },
            {
                name: "Firebase Authentication",
                detail: "Secure login for the Zura Pay mobile banking app.",
                usedAt: [
                    "Zura Pay"
                ]
            },
            {
                name: "Firebase Cloud Messaging",
                detail: "Push notifications for order updates, delivery status and banking alerts.",
                usedAt: [
                    "6amMart",
                    "StackFood",
                    "Zura Pay"
                ]
            },
            {
                name: "Supabase",
                detail: "Real-time live support system for Garibook riders and drivers.",
                usedAt: [
                    "Garibook"
                ]
            }
        ]
    },
    {
        id: "release",
        title: "DevOps & Release",
        intro: "Getting builds out the door reliably and keeping live apps healthy.",
        items: [
            {
                name: "CI/CD Pipelines",
                detail: "Automated build and release pipelines for multi-app eCommerce products.",
                usedAt: [
                    "6amTech"
                ]
            },
            {
                name: "Git & GitHub",
                detail: "Daily version control; managed branches independently as the only Flutter developer at Connekt Studio.",
                usedAt: [
                    "6amTech",
                    "Garibook",
                    "Connekt Studio"
                ]
            },
            {
                name: "Branching Strategy",
                detail: "Branch-based GitHub workflow that keeps production code stable while features are in progress.",
                usedAt: [
                    "6amTech",
                    "Connekt Studio"
                ]
            },
            {
                name: "Shorebird",
                detail: "Over-the-air code push for Flutter, so fixes reach users without waiting on a full store release.",
                usedAt: []
            },
            {
                name: "Google Play Store & Apple App Store",
                detail: "Regular releases and updates for live apps, including Garibook's highly rated rider and driver apps.",
                usedAt: [
                    "6amTech",
                    "Garibook"
                ]
            },
            {
                name: "App Versioning",
                detail: "Version and build-number management across several apps released in parallel.",
                usedAt: [
                    "6amTech"
                ]
            }
        ]
    },
    {
        id: "realtime",
        title: "Real-time & Platform",
        intro: "The features that make an app feel live: tracking, messaging, links and offline data.",
        items: [
            {
                name: "Socket.IO",
                detail: "Real-time updates across the 6amMart Customer, Store and Deliveryman apps.",
                usedAt: [
                    "6amMart",
                    "6amTech"
                ]
            },
            {
                name: "Google Maps",
                detail: "Live order tracking for StackFood and location features for 6amMart deliveries.",
                usedAt: [
                    "6amMart",
                    "StackFood"
                ]
            },
            {
                name: "Push Notifications",
                detail: "Timely alerts for orders, deliveries and transactions via FCM.",
                usedAt: [
                    "6amMart",
                    "StackFood",
                    "Zura Pay"
                ]
            },
            {
                name: "Deep Linking",
                detail: "Links that open the right screen inside the app, from marketing pages to order details.",
                usedAt: [
                    "6amMart",
                    "6amTech"
                ]
            },
            {
                name: "Local Database",
                detail: "On-device storage for faster loads and data that survives restarts.",
                usedAt: [
                    "6amTech"
                ]
            },
            {
                name: "Social Sign-In",
                detail: "Google and Apple Sign-In for 6amTech products and Google Sign-In for Garibook.",
                usedAt: [
                    "6amTech",
                    "Garibook"
                ]
            },
            {
                name: "OOP",
                detail: "Clean, modular, reusable code that teammates can extend without rewriting.",
                usedAt: [
                    "Connekt Studio",
                    "Garibook"
                ]
            }
        ]
    },
    {
        id: "soft",
        title: "Soft Skills",
        intro: "How I work with people, not just code.",
        items: [
            {
                name: "Communication",
                detail: "Client support for 6amTech products, turning customer issues into clear fixes.",
                usedAt: [
                    "6amTech"
                ]
            },
            {
                name: "Team Collaboration",
                detail: "Code reviews with teammates at Garibook to simplify code and cut unnecessary dependencies.",
                usedAt: [
                    "Garibook"
                ]
            },
            {
                name: "Problem-Solving",
                detail: "Restructured Garibook's legacy code and reduced package dependencies from 78 to 54.",
                usedAt: [
                    "Garibook"
                ]
            },
            {
                name: "Time Management",
                detail: "Delivered a full app front end as the only Flutter developer in a remote setup.",
                usedAt: [
                    "Connekt Studio"
                ]
            },
            {
                name: "Adaptability",
                detail: "Moved between eCommerce, ride-sharing and mobile banking, each with very different requirements.",
                usedAt: [
                    "6amTech",
                    "Garibook",
                    "Zura Pay"
                ]
            }
        ]
    }
];
const skills = skillGroups.map((g)=>({
        id: g.id,
        title: g.title,
        items: g.items.map((s)=>s.name)
    }));
const education = {
    degree: "Bachelor of Arts, English Literature",
    school: "National University, Bangladesh"
};
const certifications = [
    {
        issuer: "Udemy",
        title: "Flutter & Dart: The Complete Guide"
    },
    {
        issuer: "SkillUp",
        title: "Simplilearn"
    }
];
})]})(),"[externals]/next/dist/server/app-render/module-loading/track-module-loading.external.js [external] (next/dist/server/app-render/module-loading/track-module-loading.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/module-loading/track-module-loading.external.js", () => require("next/dist/server/app-render/module-loading/track-module-loading.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:fs [external] (node:fs, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:fs", () => require("node:fs"));

module.exports = mod;
}),"[externals]/node:path [external] (node:path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),"[project]/src/app/favicon.ico (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/favicon.117ezoe8m31dk.ico" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),"[project]/src/app/projects/[slug]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/projects/[slug]/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__105lv9j7keegw._.js.map