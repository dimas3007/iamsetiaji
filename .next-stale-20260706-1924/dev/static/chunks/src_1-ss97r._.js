(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/editorial/editorial-statement.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EditorialEmphasis",
    ()=>EditorialEmphasis,
    "EditorialStatement",
    ()=>EditorialStatement
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
function EditorialStatement({ children, className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("philosophy-statement max-w-5xl text-[clamp(2.25rem,6.4vw,7rem)] font-light leading-[0.98] tracking-tight text-stone-950", className),
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/editorial/editorial-statement.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_c = EditorialStatement;
function EditorialEmphasis({ children, note, variant = "strong" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("philosophy-emphasis editorial-keyword", variant === "strong" && "font-semibold", variant === "italic" && "font-serif italic", variant === "muted" && "text-stone-950/48", variant === "underline" && "font-medium"),
        "data-note": note,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/editorial/editorial-statement.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_c1 = EditorialEmphasis;
var _c, _c1;
__turbopack_context__.k.register(_c, "EditorialStatement");
__turbopack_context__.k.register(_c1, "EditorialEmphasis");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/editorial/editorial-timeline.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EditorialTimeline",
    ()=>EditorialTimeline
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function EditorialTimeline({ entries }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "experience-timeline",
        children: entries.map((entry, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                className: "experience-entry",
                style: {
                    "--entry-index": index
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "experience-entry-year",
                        children: entry.year
                    }, void 0, false, {
                        fileName: "[project]/src/components/editorial/editorial-timeline.tsx",
                        lineNumber: 16,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "experience-entry-copy",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "experience-entry-title",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: entry.company
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/editorial/editorial-timeline.tsx",
                                        lineNumber: 19,
                                        columnNumber: 15
                                    }, this),
                                    entry.role ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "experience-entry-divider",
                                                children: "—"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/editorial/editorial-timeline.tsx",
                                                lineNumber: 22,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "experience-entry-role",
                                                children: entry.role
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/editorial/editorial-timeline.tsx",
                                                lineNumber: 23,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/editorial/editorial-timeline.tsx",
                                lineNumber: 18,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "experience-entry-description",
                                children: entry.description
                            }, void 0, false, {
                                fileName: "[project]/src/components/editorial/editorial-timeline.tsx",
                                lineNumber: 27,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/editorial/editorial-timeline.tsx",
                        lineNumber: 17,
                        columnNumber: 11
                    }, this)
                ]
            }, `${entry.company}-${entry.year}`, true, {
                fileName: "[project]/src/components/editorial/editorial-timeline.tsx",
                lineNumber: 11,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/editorial/editorial-timeline.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
_c = EditorialTimeline;
var _c;
__turbopack_context__.k.register(_c, "EditorialTimeline");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/editorial/editorial-work-showcase.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EditorialWorkShowcase",
    ()=>EditorialWorkShowcase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function EditorialWorkShowcase({ cases }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "work-showcase-track",
        style: {
            "--work-count": cases.length
        },
        children: cases.map((workCase, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                className: "work-case-panel",
                "data-tone": workCase.tone,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "work-case-copy",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "work-case-meta-row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: workCase.eyebrow
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                                        lineNumber: 23,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            String(index + 1).padStart(2, "0"),
                                            " /",
                                            " ",
                                            String(cases.length).padStart(2, "0"),
                                            " projects"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                                        lineNumber: 24,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                                lineNumber: 22,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "work-case-title",
                                children: workCase.title
                            }, void 0, false, {
                                fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                                lineNumber: 29,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "work-case-tagline",
                                children: workCase.tagline
                            }, void 0, false, {
                                fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                                lineNumber: 30,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "work-case-role",
                                children: [
                                    "Role: ",
                                    workCase.role
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                                lineNumber: 31,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "work-case-description",
                                children: workCase.description
                            }, void 0, false, {
                                fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                                lineNumber: 32,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                        lineNumber: 21,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "work-case-visual",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: workCase.visualLabel
                        }, void 0, false, {
                            fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                            lineNumber: 36,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                        lineNumber: 35,
                        columnNumber: 11
                    }, this)
                ]
            }, workCase.title, true, {
                fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                lineNumber: 16,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = EditorialWorkShowcase;
var _c;
__turbopack_context__.k.register(_c, "EditorialWorkShowcase");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/profile.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "navigationItems",
    ()=>navigationItems,
    "profile",
    ()=>profile
]);
const profile = {
    name: "Dimas Setiaji",
    role: "Full-Stack Developer \u00b7 Digital Builder",
    tagline: "I build products, systems, and digital experiences that feel useful and alive.",
    location: "Bandung, Indonesia",
    locationLabel: "Based in Bandung, Indonesia",
    availability: "Available for collaboration",
    shortAvailability: "Open for thoughtful builds",
    focusAreas: [
        "Product systems",
        "Web apps",
        "Digital craft"
    ],
    bio: "Based in Bandung, Indonesia, I build digital products from small ideas into useful systems. I enjoy working at the intersection of design, code, automation, and product thinking.",
    workingStyle: "I like calm, useful software: systems that reduce friction, interfaces that feel considered, and products that can keep growing after the first launch.",
    stats: [
        {
            value: "7+",
            label: "Years Experience"
        },
        {
            value: "5+",
            label: "Products Built"
        },
        {
            value: "100+",
            label: "Users Reached"
        }
    ]
};
const navigationItems = [
    "Home",
    "About",
    "Experience",
    "Work",
    "Skills",
    "Contact"
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/editorial-nav.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EditorialNav",
    ()=>EditorialNav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/profile.ts [app-client] (ecmascript)");
;
;
function EditorialNav({ activeSection, onNavigate }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        "aria-label": "Primary",
        className: "editorial-nav stage-enter fixed left-1/2 top-5 z-30 flex w-[min(92vw,760px)] -translate-x-1/2 items-center justify-between gap-4 px-1 py-3 text-stone-950 sm:top-7",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "font-serif text-lg italic tracking-tight text-stone-950 transition duration-300 hover:opacity-55 focus:outline-none focus-visible:ring-1 focus-visible:ring-stone-950 sm:text-xl",
                type: "button",
                onClick: ()=>onNavigate("home"),
                children: "DS"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/editorial-nav.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-4 sm:gap-7",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["navigationItems"].map((item)=>{
                    const section = item.toLowerCase();
                    const isActive = activeSection === section;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        "aria-current": isActive ? "page" : undefined,
                        className: `editorial-nav-link text-[0.7rem] font-semibold uppercase tracking-[0.22em] transition duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-stone-950 sm:text-xs ${isActive ? "text-stone-950" : "text-stone-950/42 hover:text-stone-950"}`,
                        type: "button",
                        onClick: ()=>onNavigate(section),
                        children: item
                    }, item, false, {
                        fileName: "[project]/src/components/ui/editorial-nav.tsx",
                        lineNumber: 27,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/ui/editorial-nav.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/editorial-nav.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_c = EditorialNav;
var _c;
__turbopack_context__.k.register(_c, "EditorialNav");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/liquid-glass-distortion-filters.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LiquidGlassDistortionFilters",
    ()=>LiquidGlassDistortionFilters
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function LiquidGlassDistortionFilters() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        "aria-hidden": "true",
        className: "pointer-events-none fixed size-0 overflow-hidden",
        focusable: "false",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                id: "liquid-glass-bend",
                colorInterpolationFilters: "sRGB",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feTurbulence", {
                        baseFrequency: "0.012 0.018",
                        numOctaves: "2",
                        result: "noise",
                        seed: "7",
                        type: "fractalNoise"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/liquid-glass-distortion-filters.tsx",
                        lineNumber: 9,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feGaussianBlur", {
                        in: "noise",
                        result: "softNoise",
                        stdDeviation: "0.45"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/liquid-glass-distortion-filters.tsx",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feDisplacementMap", {
                        in: "SourceGraphic",
                        in2: "softNoise",
                        scale: "18",
                        xChannelSelector: "R",
                        yChannelSelector: "G"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/liquid-glass-distortion-filters.tsx",
                        lineNumber: 17,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/liquid-glass-distortion-filters.tsx",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                id: "liquid-cursor-bend",
                colorInterpolationFilters: "sRGB",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feTurbulence", {
                        baseFrequency: "0.024 0.032",
                        numOctaves: "2",
                        result: "cursorNoise",
                        seed: "11",
                        type: "fractalNoise"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/liquid-glass-distortion-filters.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feGaussianBlur", {
                        in: "cursorNoise",
                        result: "softCursorNoise",
                        stdDeviation: "0.35"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/liquid-glass-distortion-filters.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feDisplacementMap", {
                        in: "SourceGraphic",
                        in2: "softCursorNoise",
                        scale: "24",
                        xChannelSelector: "R",
                        yChannelSelector: "B"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/liquid-glass-distortion-filters.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/liquid-glass-distortion-filters.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/liquid-glass-distortion-filters.tsx",
        lineNumber: 3,
        columnNumber: 5
    }, this);
}
_c = LiquidGlassDistortionFilters;
var _c;
__turbopack_context__.k.register(_c, "LiquidGlassDistortionFilters");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/contact.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "contact",
    ()=>contact
]);
const contact = {
    email: "hello@iamsetiaji.com",
    socialLinks: [
        {
            label: "GitHub",
            href: "https://github.com/iamsetiaji"
        },
        {
            label: "LinkedIn",
            href: "https://linkedin.com/in/iamsetiaji"
        },
        {
            label: "X / Twitter",
            href: "https://x.com/iamsetiaji"
        }
    ],
    cvHref: "#"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/experience.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "experienceEntries",
    ()=>experienceEntries
]);
const experienceEntries = [
    {
        company: "Eido Labs",
        role: "Co-Founder",
        year: "2025",
        description: "Building experimental digital products and systems."
    },
    {
        company: "Tike Social",
        role: "Co-Founder",
        year: "2024",
        description: "Focused on product development and early-stage platform design."
    },
    {
        company: "OpenBlock Labs",
        role: "Founding Product Designer",
        year: "2023",
        description: "Worked on product systems for onchain and crypto-native tools."
    },
    {
        company: "Cruize Finance",
        role: "Product Designer",
        year: "2022-2023",
        description: "Designed trading and financial interfaces for web-based systems."
    },
    {
        company: "Earlier experience",
        year: "Before",
        description: "Worked with teams designing digital products, UI systems, and experimental interfaces."
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/work-cases.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "workCases",
    ()=>workCases
]);
const workCases = [
    {
        eyebrow: "Project 01",
        title: "AI Dashboard System",
        tagline: "Making complex data feel simple and alive",
        role: "Full-stack / Product Design",
        description: "Built a system that transforms raw AI outputs into structured, usable workflows for teams.",
        visualLabel: "Structured intelligence",
        tone: "warm"
    },
    {
        eyebrow: "Project 02",
        title: "Crypto Trading Interface",
        tagline: "Designed for speed, clarity, and consequence",
        role: "UI/UX + Product System",
        description: "A trading interface focused on reducing cognitive load during high-pressure decisions.",
        visualLabel: "Signal over noise",
        tone: "cool"
    },
    {
        eyebrow: "Project 03",
        title: "Automation Platform",
        tagline: "Turning repetitive tasks into invisible systems",
        role: "Developer + Designer",
        description: "A no-code automation layer for internal tools and workflow optimization.",
        visualLabel: "Quiet operations",
        tone: "neutral"
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/stage/workspace-stage.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WorkspaceStage",
    ()=>WorkspaceStage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/editorial/editorial-statement.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$timeline$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/editorial/editorial-timeline.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$work$2d$showcase$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/editorial/editorial-work-showcase.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$editorial$2d$nav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/editorial-nav.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$liquid$2d$glass$2d$distortion$2d$filters$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/liquid-glass-distortion-filters.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$contact$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/contact.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/experience.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$work$2d$cases$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/work-cases.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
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
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
const storySections = [
    "home",
    "about",
    "experience",
    "work",
    "contact"
];
const closingSocialLinks = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$contact$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["contact"].socialLinks.filter((link)=>[
        "GitHub",
        "X / Twitter"
    ].includes(link.label));
function WorkspaceStage() {
    _s();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const heroRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const workSectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const workTrackRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [activeSection, setActiveSection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("home");
    const handleNavigate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WorkspaceStage.useCallback[handleNavigate]": (section)=>{
            const target = document.getElementById(section);
            setActiveSection(section);
            target?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }["WorkspaceStage.useCallback[handleNavigate]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WorkspaceStage.useEffect": ()=>{
            const root = rootRef.current;
            if (!root) return;
            const rootElement = root;
            const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
            if (mediaQuery.matches) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(root.querySelectorAll(".story-reveal, .stage-enter"), {
                    autoAlpha: 1,
                    y: 0,
                    filter: "blur(0px)"
                });
                return;
            }
            const context = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "WorkspaceStage.useEffect.context": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(".stage-enter", {
                        autoAlpha: 0,
                        y: 24,
                        filter: "blur(10px)"
                    }, {
                        autoAlpha: 1,
                        y: 0,
                        filter: "blur(0px)",
                        duration: 1.15,
                        ease: "power3.out",
                        stagger: 0.12,
                        delay: 0.25
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(".ambient-float", {
                        y: -10,
                        duration: 5.2,
                        ease: "sine.inOut",
                        repeat: -1,
                        yoyo: true,
                        stagger: 0.35
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(".editorial-hero-title", {
                        y: -82,
                        autoAlpha: 0.28,
                        filter: "blur(8px)",
                        ease: "none",
                        scrollTrigger: {
                            trigger: heroRef.current,
                            start: "28% top",
                            end: "bottom top",
                            scrub: 1
                        }
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(".editorial-line").forEach({
                        "WorkspaceStage.useEffect.context": (item, index)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(item, {
                                autoAlpha: index === 0 ? 1 : 0.24,
                                y: 34,
                                filter: "blur(14px)"
                            }, {
                                autoAlpha: 1,
                                y: 0,
                                filter: "blur(0px)",
                                ease: "none",
                                scrollTrigger: {
                                    trigger: item,
                                    start: "top 88%",
                                    end: "top 48%",
                                    scrub: 0.9
                                }
                            });
                        }
                    }["WorkspaceStage.useEffect.context"]);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(".philosophy-statement").forEach({
                        "WorkspaceStage.useEffect.context": (item)=>{
                            const emphasis = item.querySelectorAll(".philosophy-emphasis");
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(item, {
                                autoAlpha: 0.28,
                                y: 48,
                                color: "rgba(28, 25, 23, 0.34)",
                                filter: "blur(12px)"
                            }, {
                                autoAlpha: 1,
                                y: 0,
                                color: "rgba(28, 25, 23, 1)",
                                filter: "blur(0px)",
                                ease: "none",
                                scrollTrigger: {
                                    trigger: item,
                                    start: "top 86%",
                                    end: "top 42%",
                                    scrub: 0.9
                                }
                            });
                            if (emphasis.length > 0) {
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(emphasis, {
                                    autoAlpha: 0.46,
                                    y: 12,
                                    filter: "blur(8px)"
                                }, {
                                    autoAlpha: 1,
                                    y: 0,
                                    filter: "blur(0px)",
                                    stagger: 0.08,
                                    ease: "none",
                                    scrollTrigger: {
                                        trigger: item,
                                        start: "top 70%",
                                        end: "top 38%",
                                        scrub: 0.8
                                    }
                                });
                            }
                        }
                    }["WorkspaceStage.useEffect.context"]);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(".experience-entry").forEach({
                        "WorkspaceStage.useEffect.context": (item)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(item, {
                                autoAlpha: 0,
                                y: 18,
                                filter: "blur(10px)"
                            }, {
                                autoAlpha: 1,
                                y: 0,
                                filter: "blur(0px)",
                                ease: "none",
                                scrollTrigger: {
                                    trigger: item,
                                    start: "top 84%",
                                    end: "top 58%",
                                    scrub: 0.75
                                }
                            });
                        }
                    }["WorkspaceStage.useEffect.context"]);
                    const workSection = workSectionRef.current;
                    const workTrack = workTrackRef.current;
                    if (workSection && workTrack) {
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].matchMedia({
                            "(min-width: 900px)": {
                                "WorkspaceStage.useEffect.context": ()=>{
                                    const getDistance = {
                                        "WorkspaceStage.useEffect.context.getDistance": ()=>workTrack.scrollWidth - window.innerWidth
                                    }["WorkspaceStage.useEffect.context.getDistance"];
                                    const horizontalTween = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(workTrack, {
                                        x: {
                                            "WorkspaceStage.useEffect.context.horizontalTween": ()=>-Math.max(0, getDistance())
                                        }["WorkspaceStage.useEffect.context.horizontalTween"],
                                        ease: "none",
                                        scrollTrigger: {
                                            trigger: workSection,
                                            start: "top top",
                                            end: {
                                                "WorkspaceStage.useEffect.context.horizontalTween": ()=>`+=${Math.max(window.innerWidth, getDistance())}`
                                            }["WorkspaceStage.useEffect.context.horizontalTween"],
                                            scrub: 1,
                                            pin: true,
                                            anticipatePin: 1,
                                            invalidateOnRefresh: true,
                                            snap: {
                                                snapTo: 1 / Math.max(1, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$work$2d$cases$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["workCases"].length - 1),
                                                duration: {
                                                    min: 0.16,
                                                    max: 0.5
                                                },
                                                ease: "power2.out"
                                            }
                                        }
                                    });
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(".work-case-panel").forEach({
                                        "WorkspaceStage.useEffect.context": (item)=>{
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(item, {
                                                autoAlpha: 0.62,
                                                scale: 0.98,
                                                filter: "blur(8px)"
                                            }, {
                                                autoAlpha: 1,
                                                scale: 1,
                                                filter: "blur(0px)",
                                                ease: "none",
                                                scrollTrigger: {
                                                    trigger: item,
                                                    containerAnimation: horizontalTween,
                                                    start: "left 74%",
                                                    end: "left 38%",
                                                    scrub: 0.8
                                                }
                                            });
                                        }
                                    }["WorkspaceStage.useEffect.context"]);
                                    return horizontalTween;
                                }
                            }["WorkspaceStage.useEffect.context"]
                        });
                    }
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(".story-reveal").forEach({
                        "WorkspaceStage.useEffect.context": (item)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(item, {
                                autoAlpha: 0,
                                y: 56,
                                filter: "blur(12px)"
                            }, {
                                autoAlpha: 1,
                                y: 0,
                                filter: "blur(0px)",
                                duration: 1,
                                ease: "power3.out",
                                scrollTrigger: {
                                    trigger: item,
                                    start: "top 78%",
                                    end: "top 48%",
                                    scrub: 0.8
                                }
                            });
                        }
                    }["WorkspaceStage.useEffect.context"]);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(".contact-closing-content", {
                        autoAlpha: 0,
                        y: 38,
                        filter: "blur(16px)"
                    }, {
                        autoAlpha: 1,
                        y: 0,
                        filter: "blur(0px)",
                        ease: "none",
                        scrollTrigger: {
                            trigger: "#contact",
                            start: "top 82%",
                            end: "top 38%",
                            scrub: 0.9
                        }
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(".work-showcase-track", {
                        autoAlpha: 0,
                        y: -28,
                        filter: "blur(12px)",
                        ease: "none",
                        scrollTrigger: {
                            trigger: "#contact",
                            start: "top bottom",
                            end: "top 42%",
                            scrub: 1
                        }
                    });
                    storySections.forEach({
                        "WorkspaceStage.useEffect.context": (section)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                                trigger: `#${section}`,
                                start: "top center",
                                end: "bottom center",
                                onEnter: {
                                    "WorkspaceStage.useEffect.context": ()=>setActiveSection(section)
                                }["WorkspaceStage.useEffect.context"],
                                onEnterBack: {
                                    "WorkspaceStage.useEffect.context": ()=>setActiveSection(section)
                                }["WorkspaceStage.useEffect.context"]
                            });
                        }
                    }["WorkspaceStage.useEffect.context"]);
                }
            }["WorkspaceStage.useEffect.context"], root);
            const setSceneX = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(rootElement, "--scene-x", {
                duration: 0.9,
                ease: "power3.out"
            });
            const setSceneY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(rootElement, "--scene-y", {
                duration: 0.9,
                ease: "power3.out"
            });
            function handlePointerMove(event) {
                const bounds = rootElement.getBoundingClientRect();
                const x = event.clientX / bounds.width - 0.5;
                const y = event.clientY / bounds.height - 0.5;
                setSceneX(x * 22);
                setSceneY(y * 16);
            }
            rootElement.addEventListener("pointermove", handlePointerMove);
            return ({
                "WorkspaceStage.useEffect": ()=>{
                    rootElement.removeEventListener("pointermove", handlePointerMove);
                    context.revert();
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].getAll().forEach({
                        "WorkspaceStage.useEffect": (trigger)=>trigger.kill()
                    }["WorkspaceStage.useEffect"]);
                }
            })["WorkspaceStage.useEffect"];
        }
    }["WorkspaceStage.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        className: "portfolio-stage relative min-h-dvh overflow-x-hidden",
        style: {
            "--scene-x": 0,
            "--scene-y": 0
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$liquid$2d$glass$2d$distortion$2d$filters$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LiquidGlassDistortionFilters"], {}, void 0, false, {
                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                lineNumber: 326,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$editorial$2d$nav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialNav"], {
                activeSection: activeSection,
                onNavigate: handleNavigate
            }, void 0, false, {
                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                lineNumber: 327,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "home",
                        ref: heroRef,
                        className: "editorial-hero relative flex min-h-dvh items-center overflow-hidden px-5 py-28 text-stone-950 sm:px-8 lg:px-14",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "aria-hidden": "true",
                                className: "editorial-ghost-word stage-enter",
                                children: "consequence"
                            }, void 0, false, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 335,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative z-10 mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:items-end",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "stage-enter max-w-xs self-start pt-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-stone-950/46",
                                                children: "Portfolio introduction"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 338,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-4 text-sm leading-6 text-stone-950/54",
                                                children: "Dimas Setiaji / Full-Stack Developer / Digital Builder"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 341,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 337,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "editorial-hero-copy",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                className: "editorial-hero-title stage-enter font-serif text-[clamp(4rem,11vw,10.5rem)] leading-[0.82] tracking-tight",
                                                children: [
                                                    "I build for the internet's most",
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "editorial-keyword editorial-keyword-strong",
                                                        children: "online"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                        lineNumber: 349,
                                                        columnNumber: 17
                                                    }, this),
                                                    " ",
                                                    "corners."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 347,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-10 grid gap-7 lg:ml-auto lg:max-w-4xl",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "editorial-line max-w-4xl text-[clamp(2rem,4.8vw,5.4rem)] font-light leading-[0.98] tracking-tight text-stone-950/88",
                                                        children: [
                                                            "The places where",
                                                            " ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "editorial-keyword",
                                                                children: "software"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                                lineNumber: 356,
                                                                columnNumber: 19
                                                            }, this),
                                                            ",",
                                                            " ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "editorial-keyword editorial-keyword-faded",
                                                                children: "speculation"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                                lineNumber: 357,
                                                                columnNumber: 19
                                                            }, this),
                                                            ", and ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "editorial-keyword italic",
                                                                children: "culture"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                                lineNumber: 358,
                                                                columnNumber: 23
                                                            }, this),
                                                            " blur into one another."
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                        lineNumber: 354,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "editorial-line max-w-2xl text-[clamp(2rem,4.2vw,4.6rem)] font-medium leading-none tracking-tight text-stone-950",
                                                        children: [
                                                            "I like interfaces with",
                                                            " ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "editorial-keyword editorial-keyword-strong italic",
                                                                children: "consequence."
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                                lineNumber: 363,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                        lineNumber: 361,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 353,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 346,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 336,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                        lineNumber: 330,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "about",
                        className: "about-philosophy-section relative overflow-hidden bg-[#f5f1e8] px-5 py-28 text-stone-950 sm:px-8 lg:px-14",
                        style: {
                            background: "linear-gradient(180deg, #eee8dc 0%, #f7f3eb 15%, #f5f1e8 84%, #eee8dc 100%)"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "about-meta story-reveal",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "02 / About"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 381,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Personal Notes"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 382,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 380,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mx-auto flex min-h-[120svh] w-full max-w-7xl flex-col justify-center gap-20 py-12 sm:gap-24 lg:py-20",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialStatement"], {
                                        children: [
                                            "I build products that feel",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialEmphasis"], {
                                                note: "friction gets lower",
                                                children: "useful"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 387,
                                                columnNumber: 15
                                            }, this),
                                            ",",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialEmphasis"], {
                                                variant: "italic",
                                                note: "the interface responds back",
                                                children: "alive"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 388,
                                                columnNumber: 15
                                            }, this),
                                            ", and",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialEmphasis"], {
                                                variant: "underline",
                                                note: "every detail earns its place",
                                                children: "intentional"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 392,
                                                columnNumber: 15
                                            }, this),
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 385,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "philosophy-divider"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 398,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialStatement"], {
                                        className: "ml-auto max-w-6xl text-right",
                                        children: [
                                            "Not just interfaces that look good, but systems that solve",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialEmphasis"], {
                                                variant: "strong",
                                                note: "not decorative problems",
                                                children: "real problems"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 402,
                                                columnNumber: 15
                                            }, this),
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 400,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialStatement"], {
                                        className: "max-w-6xl",
                                        children: [
                                            "My work sits between",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialEmphasis"], {
                                                variant: "italic",
                                                note: "the structure",
                                                children: "code"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 410,
                                                columnNumber: 15
                                            }, this),
                                            ",",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialEmphasis"], {
                                                note: "the feeling",
                                                children: "design"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 411,
                                                columnNumber: 15
                                            }, this),
                                            ",",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialEmphasis"], {
                                                variant: "muted",
                                                note: "the leverage",
                                                children: "automation"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 412,
                                                columnNumber: 15
                                            }, this),
                                            ", and",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialEmphasis"], {
                                                variant: "underline",
                                                note: "the direction",
                                                children: "product thinking"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 416,
                                                columnNumber: 15
                                            }, this),
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 408,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid gap-8 lg:grid-cols-[0.68fr_1.32fr] lg:items-end",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "philosophy-location-label story-reveal",
                                                children: "Based in Bandung, Indonesia"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 423,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialStatement"], {
                                                className: "max-w-5xl text-[clamp(2rem,5vw,5.8rem)]",
                                                children: "Building from my room, reaching the world."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 426,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 422,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialStatement"], {
                                        className: "ml-auto max-w-5xl text-right text-[clamp(2rem,5vw,5.8rem)]",
                                        children: "I like turning small ideas into systems people can actually use."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 431,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 384,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                        lineNumber: 372,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "experience",
                        className: "experience-section relative overflow-hidden bg-[#f5f1e8] px-5 py-28 text-stone-950 sm:px-8 lg:px-14",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto grid w-full max-w-7xl gap-16 lg:grid-cols-[0.62fr_1.38fr]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "experience-heading story-reveal",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "03 / Experience"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 443,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            children: "Journey so far"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 444,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Things I've built along the way"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 445,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 442,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$timeline$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialTimeline"], {
                                    entries: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["experienceEntries"]
                                }, void 0, false, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 447,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                            lineNumber: 441,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                        lineNumber: 437,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "work",
                        ref: workSectionRef,
                        className: "work-showcase-section relative overflow-hidden bg-[#f5f1e8] text-stone-950",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "work-showcase-heading",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "04 / Work"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 457,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Selected case studies"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 458,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 456,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: workTrackRef,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$work$2d$showcase$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialWorkShowcase"], {
                                    cases: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$work$2d$cases$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["workCases"]
                                }, void 0, false, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 461,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 460,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                        lineNumber: 451,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "contact",
                        className: "contact-closing-section relative flex min-h-dvh items-center overflow-hidden bg-[#f7f3eb] px-5 py-28 text-stone-950 sm:px-8 lg:px-14",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "contact-closing-content mx-auto grid w-full max-w-7xl gap-16 lg:grid-cols-[0.56fr_1.44fr] lg:items-end",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "contact-closing-kicker",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "05 / Contact"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 471,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "Closing Notes"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 472,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 470,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "contact-closing-copy",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "contact-closing-title",
                                            children: "Let's build something meaningful."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 476,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "contact-closing-support",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    children: "I'm currently vibecoding and exploring new ideas while looking for the next role."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 478,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    children: "I enjoy working on systems, products, and experiments that feel alive."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 482,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 477,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "contact-closing-line",
                                            children: [
                                                "Reach out via",
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    className: "contact-closing-link",
                                                    href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$contact$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["contact"].email}`,
                                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$contact$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["contact"].email
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 489,
                                                    columnNumber: 17
                                                }, this),
                                                " ",
                                                "or",
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    className: "contact-closing-link",
                                                    href: "https://x.com/iamsetiaji",
                                                    rel: "noreferrer",
                                                    target: "_blank",
                                                    children: "X"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 493,
                                                    columnNumber: 17
                                                }, this),
                                                "."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 487,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            "aria-label": "Social links",
                                            className: "contact-closing-links",
                                            children: closingSocialLinks.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    className: "contact-closing-link",
                                                    href: link.href,
                                                    rel: "noreferrer",
                                                    target: "_blank",
                                                    children: link.label === "X / Twitter" ? "X" : link.label
                                                }, link.label, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 506,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 504,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "contact-closing-meta",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    children: "Based in Bandung, Indonesia"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 519,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    children: "© 2026 — Dimas Setiaji"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 520,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 518,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 475,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                            lineNumber: 469,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                        lineNumber: 465,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                lineNumber: 329,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/stage/workspace-stage.tsx",
        lineNumber: 316,
        columnNumber: 5
    }, this);
}
_s(WorkspaceStage, "WxLQA9fA+uX4W0zaoPyVOd1BOg0=");
_c = WorkspaceStage;
var _c;
__turbopack_context__.k.register(_c, "WorkspaceStage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_1-ss97r._.js.map