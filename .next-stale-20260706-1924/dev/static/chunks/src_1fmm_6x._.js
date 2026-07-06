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
    "About"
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
"[project]/src/lib/glass.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cursorGlassBackdropStyle",
    ()=>cursorGlassBackdropStyle,
    "glassBackdropStyle",
    ()=>glassBackdropStyle
]);
const glassBackdropStyle = {
    backdropFilter: 'url("#liquid-glass-bend") blur(8px) saturate(1.22) brightness(1.04) contrast(1.04)',
    WebkitBackdropFilter: 'url("#liquid-glass-bend") blur(8px) saturate(1.22) brightness(1.04) contrast(1.04)'
};
const cursorGlassBackdropStyle = {
    backdropFilter: 'url("#liquid-cursor-bend") blur(10px) saturate(1.3) brightness(1.06) contrast(1.06)',
    WebkitBackdropFilter: 'url("#liquid-cursor-bend") blur(10px) saturate(1.3) brightness(1.06) contrast(1.06)'
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/liquid-glass-chip.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LiquidGlassChip",
    ()=>LiquidGlassChip
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$glass$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/glass.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
function LiquidGlassChip({ children, className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("glass-surface glass-chip rounded-full px-4 py-2 text-xs font-medium tracking-[0.18em] text-white/82 uppercase", className),
        style: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$glass$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["glassBackdropStyle"],
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "relative z-10",
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/ui/liquid-glass-chip.tsx",
            lineNumber: 18,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/liquid-glass-chip.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = LiquidGlassChip;
var _c;
__turbopack_context__.k.register(_c, "LiquidGlassChip");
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
"[project]/src/data/projects.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "projects",
    ()=>projects
]);
const projects = [
    {
        title: "Coptera Career",
        description: "AI-powered career platform for HR & job seekers",
        status: "Live",
        stack: [
            "Next.js",
            "FastAPI",
            "Supabase"
        ],
        cta: "View Project"
    },
    {
        title: "Orbit",
        description: "Personal Life OS - productivity hub & ecosystem center",
        status: "In Dev",
        stack: [
            "Next.js",
            "Supabase",
            "Redis",
            "Laravel"
        ],
        cta: "Case Study"
    },
    {
        title: "Tinilink",
        description: "Bio link platform built for affiliators",
        status: "In Dev",
        stack: [
            "Next.js",
            "Laravel",
            "PostgreSQL",
            "Redis"
        ],
        cta: "Coming Soon"
    },
    {
        title: "Social Media Scheduler",
        description: "Schedule once, publish everywhere",
        status: "In Dev",
        stack: [
            "Next.js",
            "Node.js",
            "Redis",
            "Supabase"
        ],
        cta: "Coming Soon"
    },
    {
        title: "umotion",
        description: "Template-based video generator via Remotion",
        status: "In Dev",
        stack: [
            "Remotion",
            "Next.js",
            "FFmpeg"
        ],
        cta: "Coming Soon"
    },
    {
        title: "Roundtables",
        description: "Multi-AI group chat - one conversation, many minds",
        status: "Concept",
        stack: [
            "Next.js",
            "OpenRouter",
            "AI APIs"
        ],
        cta: "Concept Note"
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/skills.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "skillCategories",
    ()=>skillCategories
]);
const skillCategories = [
    {
        title: "Frontend",
        items: [
            "React",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "shadcn/ui"
        ]
    },
    {
        title: "Backend",
        items: [
            "Node.js",
            "Laravel",
            "FastAPI",
            "REST API"
        ]
    },
    {
        title: "Database",
        items: [
            "PostgreSQL",
            "MySQL",
            "Redis",
            "Supabase"
        ]
    },
    {
        title: "AI & Automation",
        items: [
            "OpenRouter",
            "Gemini API",
            "Claude API",
            "LangChain",
            "Whisper",
            "ComfyUI"
        ]
    },
    {
        title: "Tools",
        items: [
            "Git",
            "GitHub",
            "Docker",
            "Vercel",
            "Figma"
        ]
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/editorial/editorial-statement.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$editorial$2d$nav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/editorial-nav.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$liquid$2d$glass$2d$chip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/liquid-glass-chip.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$liquid$2d$glass$2d$distortion$2d$filters$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/liquid-glass-distortion-filters.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$contact$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/contact.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/projects.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$skills$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/skills.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$glass$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/glass.ts [app-client] (ecmascript)");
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
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
const storySections = [
    "home",
    "about",
    "work",
    "skills",
    "contact"
];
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
                    const workSection = workSectionRef.current;
                    const workTrack = workTrackRef.current;
                    if (workSection && workTrack) {
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].matchMedia({
                            "(min-width: 900px)": {
                                "WorkspaceStage.useEffect.context": ()=>{
                                    const getDistance = {
                                        "WorkspaceStage.useEffect.context.getDistance": ()=>workTrack.scrollWidth - window.innerWidth + 96
                                    }["WorkspaceStage.useEffect.context.getDistance"];
                                    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(workTrack, {
                                        x: {
                                            "WorkspaceStage.useEffect.context": ()=>-Math.max(0, getDistance())
                                        }["WorkspaceStage.useEffect.context"],
                                        ease: "none",
                                        scrollTrigger: {
                                            trigger: workSection,
                                            start: "top top",
                                            end: {
                                                "WorkspaceStage.useEffect.context": ()=>`+=${Math.max(900, getDistance())}`
                                            }["WorkspaceStage.useEffect.context"],
                                            scrub: 1,
                                            pin: true,
                                            anticipatePin: 1,
                                            invalidateOnRefresh: true
                                        }
                                    });
                                }
                            }["WorkspaceStage.useEffect.context"]
                        });
                    }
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
                lineNumber: 248,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$editorial$2d$nav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialNav"], {
                activeSection: activeSection,
                onNavigate: handleNavigate
            }, void 0, false, {
                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                lineNumber: 249,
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
                                lineNumber: 257,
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
                                                lineNumber: 260,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-4 text-sm leading-6 text-stone-950/54",
                                                children: "Dimas Setiaji / Full-Stack Developer / Digital Builder"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 263,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 259,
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
                                                        lineNumber: 271,
                                                        columnNumber: 17
                                                    }, this),
                                                    " ",
                                                    "corners."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 269,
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
                                                                lineNumber: 278,
                                                                columnNumber: 19
                                                            }, this),
                                                            ",",
                                                            " ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "editorial-keyword editorial-keyword-faded",
                                                                children: "speculation"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                                lineNumber: 279,
                                                                columnNumber: 19
                                                            }, this),
                                                            ", and ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "editorial-keyword italic",
                                                                children: "culture"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                                lineNumber: 280,
                                                                columnNumber: 23
                                                            }, this),
                                                            " blur into one another."
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                        lineNumber: 276,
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
                                                                lineNumber: 285,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                        lineNumber: 283,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 275,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 268,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 258,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                        lineNumber: 252,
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
                                        lineNumber: 303,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Personal Notes"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 304,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 302,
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
                                                lineNumber: 309,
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
                                                lineNumber: 310,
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
                                                lineNumber: 314,
                                                columnNumber: 15
                                            }, this),
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 307,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "philosophy-divider"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 320,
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
                                                lineNumber: 324,
                                                columnNumber: 15
                                            }, this),
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 322,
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
                                                lineNumber: 332,
                                                columnNumber: 15
                                            }, this),
                                            ",",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialEmphasis"], {
                                                note: "the feeling",
                                                children: "design"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 333,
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
                                                lineNumber: 334,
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
                                                lineNumber: 338,
                                                columnNumber: 15
                                            }, this),
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 330,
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
                                                lineNumber: 345,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialStatement"], {
                                                className: "max-w-5xl text-[clamp(2rem,5vw,5.8rem)]",
                                                children: "Building from my room, reaching the world."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 348,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 344,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialStatement"], {
                                        className: "ml-auto max-w-5xl text-right text-[clamp(2rem,5vw,5.8rem)]",
                                        children: "I like turning small ideas into systems people can actually use."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 353,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 306,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                        lineNumber: 294,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "work",
                        ref: workSectionRef,
                        className: "work-scroll-section relative min-h-dvh overflow-hidden px-5 py-24 sm:px-8 lg:px-14",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mx-auto max-w-7xl",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "story-kicker story-reveal max-w-3xl",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "03 / Work"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 366,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            children: "Selected products moving sideways through the room."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 367,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 365,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 364,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: workTrackRef,
                                className: "work-track story-reveal mt-12 flex w-max gap-5 pr-[12vw]",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$projects$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["projects"].map((project, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                        className: "glass-surface glass-card project-story-card relative flex h-[440px] w-[min(82vw,520px)] flex-col justify-between rounded-[2rem] p-6 text-white sm:p-8",
                                        style: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$glass$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["glassBackdropStyle"],
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center justify-between gap-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-xs font-semibold uppercase tracking-[0.22em] text-amber-100/66",
                                                                children: String(index + 1).padStart(2, "0")
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                                lineNumber: 379,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "rounded-full border border-white/14 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/62",
                                                                children: project.status
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                                lineNumber: 382,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                        lineNumber: 378,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "mt-8 font-serif text-5xl leading-none text-white sm:text-6xl",
                                                        children: project.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                        lineNumber: 386,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-5 max-w-md text-base leading-7 text-white/70",
                                                        children: project.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                        lineNumber: 389,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 377,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex flex-wrap gap-2",
                                                        children: project.stack.map((tech)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-white/66",
                                                                children: tech
                                                            }, tech, false, {
                                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                                lineNumber: 396,
                                                                columnNumber: 23
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                        lineNumber: 394,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        className: "mt-7 inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white/78 transition hover:bg-white/12 hover:text-white",
                                                        children: [
                                                            project.cta,
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                                "aria-hidden": "true",
                                                                className: "size-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                                lineNumber: 403,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                        lineNumber: 401,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 393,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, project.title, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 372,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 370,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                        lineNumber: 359,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "skills",
                        className: "story-section px-5 py-24 sm:px-8 lg:px-14",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "story-kicker story-reveal",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "04 / Skills"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 414,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            children: "A practical stack for building from idea to system."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 415,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 413,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "story-reveal grid gap-4 md:grid-cols-2",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$skills$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["skillCategories"].map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "glass-surface glass-card relative rounded-[1.5rem] p-5 text-white",
                                            style: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$glass$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["glassBackdropStyle"],
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-sm font-semibold uppercase tracking-[0.2em] text-white/70",
                                                    children: category.title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 424,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-4 flex flex-wrap gap-2",
                                                    children: category.items.map((skill)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$liquid$2d$glass$2d$chip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LiquidGlassChip"], {
                                                            children: skill
                                                        }, skill, false, {
                                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                            lineNumber: 429,
                                                            columnNumber: 23
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 427,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, category.title, true, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 419,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 417,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                            lineNumber: 412,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                        lineNumber: 411,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "contact",
                        className: "story-section contact-section px-5 py-24 sm:px-8 lg:px-14",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto flex min-h-[70vh] max-w-5xl items-center justify-center text-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "story-reveal glass-surface glass-card relative w-full rounded-[2.25rem] p-7 text-white sm:p-10",
                                style: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$glass$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["glassBackdropStyle"],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs font-semibold uppercase tracking-[0.28em] text-amber-100/72",
                                        children: "05 / Contact"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 444,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "mt-4 font-serif text-5xl leading-none text-white sm:text-7xl",
                                        children: "Let's build something useful."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 447,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mx-auto mt-6 max-w-2xl text-base leading-8 text-white/72",
                                        children: "Whether it's a product idea, collaboration, or opportunity, my inbox is open."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 450,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-8 flex flex-wrap justify-center gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                className: "inline-flex items-center rounded-full bg-white/14 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/22",
                                                href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$contact$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["contact"].email}`,
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$contact$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["contact"].email
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 454,
                                                columnNumber: 17
                                            }, this),
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$contact$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["contact"].socialLinks.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    className: "inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white/72 transition hover:bg-white/12 hover:text-white",
                                                    href: link.href,
                                                    rel: "noreferrer",
                                                    target: "_blank",
                                                    children: [
                                                        link.label,
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                            "aria-hidden": "true",
                                                            className: "size-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                            lineNumber: 469,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, link.label, true, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 461,
                                                    columnNumber: 19
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 453,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 440,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                            lineNumber: 439,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                        lineNumber: 438,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                lineNumber: 251,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/stage/workspace-stage.tsx",
        lineNumber: 238,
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

//# sourceMappingURL=src_1fmm_6x._.js.map