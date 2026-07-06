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
    "EditorialFocusText",
    ()=>EditorialFocusText,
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
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_c = EditorialStatement;
function EditorialFocusText({ children, className, as = "p" }) {
    const Component = as;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Component, {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("story-focus editorial-focus-text", className),
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/editorial/editorial-statement.tsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
_c1 = EditorialFocusText;
function EditorialEmphasis({ children, note, variant = "strong" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("philosophy-emphasis editorial-keyword", variant === "strong" && "font-semibold", variant === "italic" && "font-serif italic", variant === "muted" && "text-stone-950/48", variant === "underline" && "font-medium"),
        "data-note": note,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/editorial/editorial-statement.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
_c2 = EditorialEmphasis;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "EditorialStatement");
__turbopack_context__.k.register(_c1, "EditorialFocusText");
__turbopack_context__.k.register(_c2, "EditorialEmphasis");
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
                "data-cursor-label": "VIEW",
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
                                        lineNumber: 24,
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
                                        lineNumber: 25,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                                lineNumber: 23,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "work-case-title",
                                children: workCase.title
                            }, void 0, false, {
                                fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                                lineNumber: 30,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "work-case-tagline",
                                children: workCase.tagline
                            }, void 0, false, {
                                fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                                lineNumber: 31,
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
                                lineNumber: 32,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "work-case-description",
                                children: workCase.description
                            }, void 0, false, {
                                fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                                lineNumber: 33,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                        lineNumber: 22,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "work-case-visual",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: workCase.visualLabel
                        }, void 0, false, {
                            fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                            lineNumber: 37,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/editorial/editorial-work-showcase.tsx",
                        lineNumber: 36,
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
"[project]/src/components/interactions/FloatingSketchCards.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FloatingSketchCards",
    ()=>FloatingSketchCards
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const sketches = [
    "M6 18c7-10 17-10 26 0",
    "M8 8h22M8 15h16M8 22h20",
    "M10 24c3-13 17-13 20 0",
    "M8 18l8-8 8 8 8-8"
];
function FloatingSketchCards({ active, onClose }) {
    _s();
    const panelRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FloatingSketchCards.useEffect": ()=>{
            if (!active) return;
            function handlePointerDown(event) {
                const panel = panelRef.current;
                if (panel && event.target instanceof Node && !panel.contains(event.target)) {
                    onClose();
                }
            }
            function handleKeyDown(event) {
                if (event.key === "Escape") onClose();
            }
            window.addEventListener("pointerdown", handlePointerDown);
            window.addEventListener("keydown", handleKeyDown);
            return ({
                "FloatingSketchCards.useEffect": ()=>{
                    window.removeEventListener("pointerdown", handlePointerDown);
                    window.removeEventListener("keydown", handleKeyDown);
                }
            })["FloatingSketchCards.useEffect"];
        }
    }["FloatingSketchCards.useEffect"], [
        active,
        onClose
    ]);
    if (!active) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "floating-sketch-layer",
        "aria-label": "People sketches",
        ref: panelRef,
        children: sketches.map((path, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "floating-sketch-card",
                style: {
                    "--sketch-index": index
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    "aria-hidden": "true",
                    fill: "none",
                    viewBox: "0 0 40 32",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: path,
                        stroke: "currentColor",
                        strokeLinecap: "round",
                        strokeWidth: "1.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/interactions/FloatingSketchCards.tsx",
                        lineNumber: 55,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/interactions/FloatingSketchCards.tsx",
                    lineNumber: 54,
                    columnNumber: 11
                }, this)
            }, path, false, {
                fileName: "[project]/src/components/interactions/FloatingSketchCards.tsx",
                lineNumber: 49,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/interactions/FloatingSketchCards.tsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
_s(FloatingSketchCards, "2Tru+9IeUxoEksoM8eA1LGy5uk8=");
_c = FloatingSketchCards;
var _c;
__turbopack_context__.k.register(_c, "FloatingSketchCards");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/interactions/GithubActivityPopover.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GithubActivityPopover",
    ()=>GithubActivityPopover
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const contributionBars = [
    2,
    5,
    4,
    7,
    3,
    8,
    6,
    4,
    7,
    5,
    9,
    3
];
function GithubActivityPopover({ active, anchor, onClose }) {
    _s();
    const panelRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GithubActivityPopover.useEffect": ()=>{
            if (!active) return;
            function handlePointerDown(event) {
                const panel = panelRef.current;
                if (panel && event.target instanceof Node && !panel.contains(event.target)) {
                    onClose();
                }
            }
            function handleKeyDown(event) {
                if (event.key === "Escape") onClose();
            }
            window.addEventListener("pointerdown", handlePointerDown);
            window.addEventListener("keydown", handleKeyDown);
            return ({
                "GithubActivityPopover.useEffect": ()=>{
                    window.removeEventListener("pointerdown", handlePointerDown);
                    window.removeEventListener("keydown", handleKeyDown);
                }
            })["GithubActivityPopover.useEffect"];
        }
    }["GithubActivityPopover.useEffect"], [
        active,
        onClose
    ]);
    if (!active || !anchor) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: panelRef,
        className: "github-activity-popover",
        style: {
            "--anchor-x": `${anchor.left + anchor.width / 2}px`,
            "--anchor-y": `${anchor.top + anchor.height}px`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Recent build rhythm"
            }, void 0, false, {
                fileName: "[project]/src/components/interactions/GithubActivityPopover.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "Shipping product work, AI experiments, and the kind of fixes that only appear after midnight."
            }, void 0, false, {
                fileName: "[project]/src/components/interactions/GithubActivityPopover.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "github-bars",
                "aria-hidden": "true",
                children: contributionBars.map((height, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        style: {
                            "--bar-height": `${height * 0.18}rem`,
                            "--bar-index": index
                        }
                    }, `${height}-${index}`, false, {
                        fileName: "[project]/src/components/interactions/GithubActivityPopover.tsx",
                        lineNumber: 63,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/interactions/GithubActivityPopover.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/interactions/GithubActivityPopover.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
}
_s(GithubActivityPopover, "2Tru+9IeUxoEksoM8eA1LGy5uk8=");
_c = GithubActivityPopover;
var _c;
__turbopack_context__.k.register(_c, "GithubActivityPopover");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/interactions/PokerCardsPopover.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MusicNotesPopover",
    ()=>MusicNotesPopover
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const notes = [
    "C",
    "E",
    "G",
    "B",
    "D"
];
function MusicNotesPopover({ active, anchor, onClose }) {
    _s();
    const panelRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MusicNotesPopover.useEffect": ()=>{
            if (!active) return;
            function handlePointerDown(event) {
                const panel = panelRef.current;
                if (panel && event.target instanceof Node && !panel.contains(event.target)) {
                    onClose();
                }
            }
            function handleKeyDown(event) {
                if (event.key === "Escape") onClose();
            }
            window.addEventListener("pointerdown", handlePointerDown);
            window.addEventListener("keydown", handleKeyDown);
            return ({
                "MusicNotesPopover.useEffect": ()=>{
                    window.removeEventListener("pointerdown", handlePointerDown);
                    window.removeEventListener("keydown", handleKeyDown);
                }
            })["MusicNotesPopover.useEffect"];
        }
    }["MusicNotesPopover.useEffect"], [
        active,
        onClose
    ]);
    if (!active || !anchor) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: panelRef,
        className: "poker-cards-popover",
        style: {
            "--anchor-x": `${anchor.left + anchor.width / 2}px`,
            "--anchor-y": `${anchor.top + anchor.height}px`
        },
        children: notes.map((note, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "poker-card",
                style: {
                    "--card-index": index
                },
                children: note
            }, note, false, {
                fileName: "[project]/src/components/interactions/PokerCardsPopover.tsx",
                lineNumber: 56,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/interactions/PokerCardsPopover.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
_s(MusicNotesPopover, "2Tru+9IeUxoEksoM8eA1LGy5uk8=");
_c = MusicNotesPopover;
var _c;
__turbopack_context__.k.register(_c, "MusicNotesPopover");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/interactions/ProductIconCluster.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductIconCluster",
    ()=>ProductIconCluster
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const productIcons = [
    {
        initial: "C",
        label: "Coptera"
    },
    {
        initial: "O",
        label: "Orbit"
    },
    {
        initial: "T",
        label: "Tinilink"
    },
    {
        initial: "S",
        label: "Scheduler"
    },
    {
        initial: "U",
        label: "umotion"
    },
    {
        initial: "R",
        label: "Roundtables"
    }
];
function ProductIconCluster({ active, anchor, onClose }) {
    _s();
    const panelRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductIconCluster.useEffect": ()=>{
            if (!active) return;
            function handlePointerDown(event) {
                const panel = panelRef.current;
                if (panel && event.target instanceof Node && !panel.contains(event.target)) {
                    onClose();
                }
            }
            function handleKeyDown(event) {
                if (event.key === "Escape") onClose();
            }
            window.addEventListener("pointerdown", handlePointerDown);
            window.addEventListener("keydown", handleKeyDown);
            return ({
                "ProductIconCluster.useEffect": ()=>{
                    window.removeEventListener("pointerdown", handlePointerDown);
                    window.removeEventListener("keydown", handleKeyDown);
                }
            })["ProductIconCluster.useEffect"];
        }
    }["ProductIconCluster.useEffect"], [
        active,
        onClose
    ]);
    if (!active || !anchor) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: panelRef,
        className: "product-icon-cluster",
        style: {
            "--anchor-x": `${anchor.left + anchor.width / 2}px`,
            "--anchor-y": `${anchor.top + anchor.height}px`
        },
        children: productIcons.map((icon, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "product-icon",
                "data-tooltip": icon.label,
                style: {
                    "--icon-index": index
                },
                children: icon.initial
            }, icon.label, false, {
                fileName: "[project]/src/components/interactions/ProductIconCluster.tsx",
                lineNumber: 68,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/interactions/ProductIconCluster.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
_s(ProductIconCluster, "2Tru+9IeUxoEksoM8eA1LGy5uk8=");
_c = ProductIconCluster;
var _c;
__turbopack_context__.k.register(_c, "ProductIconCluster");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/interactions/TeamLogoBubbles.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TeamLogoBubbles",
    ()=>TeamLogoBubbles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const teams = [
    {
        initial: "ST",
        label: "Sport Travel Technologies"
    },
    {
        initial: "CP",
        label: "Coptera Group"
    },
    {
        initial: "LG",
        label: "PT. Loopeer Graha Utama"
    },
    {
        initial: "IS",
        label: "Institut Seni Budaya Indonesia Bandung"
    }
];
function TeamLogoBubbles() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "team-logo-bubbles",
        "aria-label": "Teams",
        children: teams.map((team)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "team-logo-bubble",
                "data-tooltip": team.label,
                children: team.initial
            }, team.label, false, {
                fileName: "[project]/src/components/interactions/TeamLogoBubbles.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/interactions/TeamLogoBubbles.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_c = TeamLogoBubbles;
var _c;
__turbopack_context__.k.register(_c, "TeamLogoBubbles");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/typography/HighlightText.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HighlightText",
    ()=>HighlightText
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function HighlightText({ children, className, cursorLabel, note, onClick, type }) {
    _s();
    const [isNoteOpen, setIsNoteOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const isInteractive = Boolean(onClick || note || cursorLabel);
    const handleClick = (event)=>{
        if (note) setIsNoteOpen((current)=>!current);
        onClick?.(event);
    };
    const content = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "highlight-text-label",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/typography/HighlightText.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            type === "doodle" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                "aria-hidden": "true",
                className: "highlight-doodle",
                fill: "none",
                viewBox: "0 0 48 24",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M2 14C8 3 18 22 25 9c6-11 17-1 10 8-6 8-22 3-16-8 5-9 23-5 27 4",
                    stroke: "currentColor",
                    strokeLinecap: "round",
                    strokeWidth: "1.7"
                }, void 0, false, {
                    fileName: "[project]/src/components/typography/HighlightText.tsx",
                    lineNumber: 51,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/typography/HighlightText.tsx",
                lineNumber: 45,
                columnNumber: 9
            }, this) : null,
            type === "iconBadge" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "highlight-icon-badge-dot"
            }, void 0, false, {
                fileName: "[project]/src/components/typography/HighlightText.tsx",
                lineNumber: 59,
                columnNumber: 31
            }, this) : null,
            note && isNoteOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "highlight-note",
                children: note
            }, void 0, false, {
                fileName: "[project]/src/components/typography/HighlightText.tsx",
                lineNumber: 60,
                columnNumber: 29
            }, this) : null
        ]
    }, void 0, true);
    if (isInteractive) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("highlight-text", className),
            "data-cursor": cursorLabel,
            "data-cursor-label": cursorLabel,
            "data-highlight-type": type,
            type: "button",
            onClick: handleClick,
            children: content
        }, void 0, false, {
            fileName: "[project]/src/components/typography/HighlightText.tsx",
            lineNumber: 66,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("highlight-text", className),
        "data-highlight-type": type,
        children: content
    }, void 0, false, {
        fileName: "[project]/src/components/typography/HighlightText.tsx",
        lineNumber: 80,
        columnNumber: 5
    }, this);
}
_s(HighlightText, "IjmPXGPIy9YD4NtIB0LV+WqgpX0=");
_c = HighlightText;
var _c;
__turbopack_context__.k.register(_c, "HighlightText");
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
    role: "Full-Stack Developer / Digital Builder",
    tagline: "I build products, systems, and digital experiences that move from idea to something people can actually use.",
    location: "Bandung, Indonesia",
    locationLabel: "Based in Bandung, Indonesia",
    availability: "Available for collaboration",
    shortAvailability: "Open for thoughtful builds",
    focusAreas: [
        "Full-stack systems",
        "AI products",
        "Digital craft"
    ],
    bio: "Based in Bandung, Indonesia, I build digital products from small ideas into useful systems. I work across design, code, automation, and product thinking.",
    workingStyle: "I like useful software: systems that reduce friction, interfaces that feel considered, and products that can keep growing after the first launch.",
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
            value: "2",
            label: "Languages Spoken"
        }
    ]
};
const navigationItems = [
    "Home",
    "About",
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
        className: "editorial-nav stage-enter fixed z-30 flex items-center justify-between gap-4 text-stone-950",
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
"[project]/src/components/ui/liquid-glass-cursor.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LiquidGlassCursor",
    ()=>LiquidGlassCursor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function LiquidGlassCursor() {
    _s();
    const cursorRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const labelRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LiquidGlassCursor.useEffect": ()=>{
            const cursor = cursorRef.current;
            const label = labelRef.current;
            if (!cursor || !label) return;
            const cursorElement = cursor;
            const labelElement = label;
            const canUseCustomCursor = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
            if (!canUseCustomCursor.matches) return;
            const cursorX = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(cursorElement, "x", {
                duration: 0.18,
                ease: "power3.out"
            });
            const cursorY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(cursorElement, "y", {
                duration: 0.18,
                ease: "power3.out"
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(cursorElement, {
                autoAlpha: 0,
                xPercent: -50,
                yPercent: -50
            });
            function moveCursor(event) {
                cursorX(event.clientX);
                cursorY(event.clientY);
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(cursorElement, {
                    autoAlpha: 1,
                    duration: 0.25,
                    ease: "power2.out"
                });
            }
            function hideCursor() {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(cursorElement, {
                    autoAlpha: 0,
                    duration: 0.25,
                    ease: "power2.out"
                });
            }
            function pressCursor() {
                document.documentElement.dataset.cursorPressed = "true";
            }
            function releaseCursor() {
                delete document.documentElement.dataset.cursorPressed;
            }
            function syncInteractiveState(event) {
                const target = event.target;
                if (!(target instanceof Element)) return;
                const isInteractive = Boolean(target.closest("a, button, [role='button'], input, textarea, select, [data-cursor-label], [data-cursor]"));
                const labeledElement = target.closest("[data-cursor-label], [data-cursor]");
                const nextLabel = labeledElement?.dataset.cursorLabel ?? labeledElement?.dataset.cursor ?? "";
                document.documentElement.dataset.cursorInteractive = String(isInteractive);
                labelElement.textContent = nextLabel;
                document.documentElement.dataset.cursorLabel = nextLabel ? "true" : "false";
            }
            window.addEventListener("pointermove", moveCursor);
            window.addEventListener("pointermove", syncInteractiveState);
            window.addEventListener("pointerleave", hideCursor);
            window.addEventListener("pointerdown", pressCursor);
            window.addEventListener("pointerup", releaseCursor);
            return ({
                "LiquidGlassCursor.useEffect": ()=>{
                    window.removeEventListener("pointermove", moveCursor);
                    window.removeEventListener("pointermove", syncInteractiveState);
                    window.removeEventListener("pointerleave", hideCursor);
                    window.removeEventListener("pointerdown", pressCursor);
                    window.removeEventListener("pointerup", releaseCursor);
                    delete document.documentElement.dataset.cursorInteractive;
                    delete document.documentElement.dataset.cursorPressed;
                    delete document.documentElement.dataset.cursorLabel;
                }
            })["LiquidGlassCursor.useEffect"];
        }
    }["LiquidGlassCursor.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: "liquid-cursor-layer",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: cursorRef,
            className: "liquid-cursor-core",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "liquid-cursor-dot"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/liquid-glass-cursor.tsx",
                    lineNumber: 105,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    ref: labelRef,
                    className: "liquid-cursor-label"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/liquid-glass-cursor.tsx",
                    lineNumber: 106,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/liquid-glass-cursor.tsx",
            lineNumber: 104,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/liquid-glass-cursor.tsx",
        lineNumber: 103,
        columnNumber: 5
    }, this);
}
_s(LiquidGlassCursor, "MwXXY7sIxpL34QRhRgs0FabJOJc=");
_c = LiquidGlassCursor;
var _c;
__turbopack_context__.k.register(_c, "LiquidGlassCursor");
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
    fallbackEmail: "dimassetiaji30@gmail.com",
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
    cvHref: "/resume.pdf"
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
        company: "Sport Travel Technologies Pte Ltd.",
        role: "Software Engineer",
        year: "2023 - Present",
        description: "Shipping full-stack features for a Singapore-based team across web platforms, backend workflows, and product iterations."
    },
    {
        company: "Coptera Group",
        role: "Co-Founder",
        year: "2023 - Present",
        description: "Building Coptera Career, an AI-powered career platform with CV analysis, interview simulation, recommendation flows, and product infrastructure."
    },
    {
        company: "PT. Loopeer Graha Utama",
        role: "Web Developer",
        year: "2019 - 2021",
        description: "Developed and maintained cooperative systems and company products, adapting features to client requests and daily operational needs."
    },
    {
        company: "PT. Arwana Sakti Mandiri",
        role: "Web Developer",
        year: "2019",
        description: "Built office administration systems with PHP and MySQL to support internal business activities."
    },
    {
        company: "Institut Seni Budaya Indonesia Bandung",
        role: "Web Developer Intern",
        year: "2018",
        description: "Created a cooperative web system using PHP, CodeIgniter, and MySQL during internship practice."
    },
    {
        company: "Lithan Academy",
        role: "Software Engineering",
        year: "2021 - Present",
        description: "Continuing applied software engineering learning alongside professional product work."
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
        title: "Languages",
        items: [
            "JavaScript",
            "TypeScript",
            "Python",
            "PHP",
            "SQL",
            "HTML/CSS",
            "Java"
        ]
    },
    {
        title: "Frameworks",
        items: [
            "React.js",
            "Next.js",
            "Node.js",
            "Tailwind CSS",
            "Laravel",
            "Spring Boot"
        ]
    },
    {
        title: "Database",
        items: [
            "MySQL",
            "PostgreSQL",
            "MongoDB",
            "Supabase",
            "Redis"
        ]
    },
    {
        title: "DevOps & Tools",
        items: [
            "Git",
            "GitHub",
            "CI/CD",
            "GitHub Actions",
            "Jenkins",
            "AWS",
            "Vercel"
        ]
    },
    {
        title: "Design & Process",
        items: [
            "Figma",
            "Adobe XD",
            "REST API",
            "MVC",
            "System Architecture",
            "Agile",
            "Scrum"
        ]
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
        title: "Coptera Career",
        tagline: "AI-powered hiring workflows for job seekers and HR teams",
        role: "Co-Founder / Full-stack Engineer",
        description: "Building CV analysis, interview simulation, recommendation flows, and the product infrastructure around them.",
        visualLabel: "Career intelligence",
        tone: "warm"
    },
    {
        eyebrow: "Project 02",
        title: "Sport Travel Platform",
        tagline: "Remote full-stack shipping for a Singapore-based product team",
        role: "Software Engineer",
        description: "Working across web features, backend flows, integrations, and product iterations for day-to-day platform needs.",
        visualLabel: "Product operations",
        tone: "cool"
    },
    {
        eyebrow: "Project 03",
        title: "Orbit",
        tagline: "A personal productivity OS for planning, focus, and recovery",
        role: "Builder",
        description: "An evolving productivity hub that combines planning, adaptive scheduling, and personal operating-system ideas.",
        visualLabel: "Personal OS",
        tone: "neutral"
    },
    {
        eyebrow: "Project 04",
        title: "Tinilink",
        tagline: "Bio-link and social scheduler tools for creators and affiliators",
        role: "Builder",
        description: "A product experiment around creator links, social distribution, scheduling, and lightweight monetization workflows.",
        visualLabel: "Creator systems",
        tone: "warm"
    },
    {
        eyebrow: "Project 05",
        title: "umotion",
        tagline: "Template-based video generation with Remotion",
        role: "Builder",
        description: "A video automation experiment for generating reusable motion content from templates, data, and render pipelines.",
        visualLabel: "Video automation",
        tone: "cool"
    },
    {
        eyebrow: "Project 06",
        title: "Roundtables",
        tagline: "One conversation, many AI perspectives",
        role: "Builder",
        description: "A concept for multi-AI group chat where different models can debate, compare, and pressure-test ideas together.",
        visualLabel: "Multi-AI chat",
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/editorial/editorial-statement.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$work$2d$showcase$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/editorial/editorial-work-showcase.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$interactions$2f$FloatingSketchCards$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/interactions/FloatingSketchCards.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$interactions$2f$GithubActivityPopover$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/interactions/GithubActivityPopover.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$interactions$2f$PokerCardsPopover$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/interactions/PokerCardsPopover.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$interactions$2f$ProductIconCluster$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/interactions/ProductIconCluster.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$interactions$2f$TeamLogoBubbles$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/interactions/TeamLogoBubbles.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$typography$2f$HighlightText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/typography/HighlightText.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$editorial$2d$nav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/editorial-nav.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$liquid$2d$glass$2d$cursor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/liquid-glass-cursor.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$contact$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/contact.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/experience.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/profile.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$skills$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/skills.ts [app-client] (ecmascript)");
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
    "skills",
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
    const [emailState, setEmailState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("idle");
    const [activeInteraction, setActiveInteraction] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [interactionAnchor, setInteractionAnchor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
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
    const handleCopyEmail = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WorkspaceStage.useCallback[handleCopyEmail]": async ()=>{
            try {
                await navigator.clipboard.writeText(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$contact$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["contact"].email);
                setEmailState("copied");
                window.setTimeout({
                    "WorkspaceStage.useCallback[handleCopyEmail]": ()=>setEmailState("idle")
                }["WorkspaceStage.useCallback[handleCopyEmail]"], 1800);
            } catch  {
                window.location.href = `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$contact$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["contact"].email}`;
            }
        }
    }["WorkspaceStage.useCallback[handleCopyEmail]"], []);
    const handleOpenInteraction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WorkspaceStage.useCallback[handleOpenInteraction]": (interaction, event)=>{
            const bounds = event.currentTarget.getBoundingClientRect();
            setActiveInteraction(interaction);
            setInteractionAnchor({
                height: bounds.height,
                left: bounds.left,
                top: bounds.top,
                width: bounds.width
            });
        }
    }["WorkspaceStage.useCallback[handleOpenInteraction]"], []);
    const handleCloseInteraction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WorkspaceStage.useCallback[handleCloseInteraction]": ()=>{
            setActiveInteraction(null);
            setInteractionAnchor(null);
        }
    }["WorkspaceStage.useCallback[handleCloseInteraction]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WorkspaceStage.useEffect": ()=>{
            const root = rootRef.current;
            if (!root) return;
            const rootElement = root;
            const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
            if (mediaQuery.matches) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(root.querySelectorAll(".stage-enter, .story-focus, .contact-closing-content"), {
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
                        delay: 0.2
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(".hero-cover", {
                        y: -42,
                        autoAlpha: 0.28,
                        filter: "blur(8px)",
                        ease: "none",
                        scrollTrigger: {
                            trigger: heroRef.current,
                            start: "48% top",
                            end: "bottom top",
                            scrub: 1
                        }
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(".story-focus").forEach({
                        "WorkspaceStage.useEffect.context": (item)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                                scrollTrigger: {
                                    trigger: item,
                                    start: "top 88%",
                                    end: "center 72%",
                                    scrub: true
                                }
                            }).fromTo(item, {
                                autoAlpha: 0.16,
                                y: 30,
                                filter: "blur(12px)",
                                color: "rgba(28, 25, 23, 0.32)"
                            }, {
                                autoAlpha: 1,
                                y: 0,
                                filter: "blur(0px)",
                                color: "rgba(28, 25, 23, 1)",
                                ease: "none"
                            });
                        }
                    }["WorkspaceStage.useEffect.context"]);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(".story-soft-reveal").forEach({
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
                                    start: "top 86%",
                                    end: "top 62%",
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
                                            onUpdate: {
                                                "WorkspaceStage.useEffect.context.horizontalTween": (self)=>{
                                                    workSection.style.setProperty("--work-progress", String(self.progress));
                                                }
                                            }["WorkspaceStage.useEffect.context.horizontalTween"],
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
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                                                scrollTrigger: {
                                                    trigger: item,
                                                    containerAnimation: horizontalTween,
                                                    start: "left 88%",
                                                    end: "right 12%",
                                                    scrub: 0.85
                                                }
                                            }).fromTo(item, {
                                                autoAlpha: 0.34,
                                                scale: 0.965,
                                                filter: "blur(12px)"
                                            }, {
                                                autoAlpha: 1,
                                                scale: 1,
                                                filter: "blur(0px)",
                                                ease: "none",
                                                duration: 0.42
                                            }).to(item, {
                                                autoAlpha: 0.34,
                                                scale: 0.965,
                                                filter: "blur(12px)",
                                                ease: "none",
                                                duration: 0.32
                                            });
                                        }
                                    }["WorkspaceStage.useEffect.context"]);
                                    return horizontalTween;
                                }
                            }["WorkspaceStage.useEffect.context"]
                        });
                    }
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
                setSceneX(x * 16);
                setSceneY(y * 12);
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
        className: "portfolio-stage editorial-story relative min-h-dvh overflow-x-hidden",
        style: {
            "--scene-x": 0,
            "--scene-y": 0
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$liquid$2d$glass$2d$cursor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LiquidGlassCursor"], {}, void 0, false, {
                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                lineNumber: 318,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$editorial$2d$nav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialNav"], {
                activeSection: activeSection,
                onNavigate: handleNavigate
            }, void 0, false, {
                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                lineNumber: 319,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$interactions$2f$FloatingSketchCards$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FloatingSketchCards"], {
                active: activeInteraction === "people",
                onClose: handleCloseInteraction
            }, void 0, false, {
                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                lineNumber: 320,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$interactions$2f$ProductIconCluster$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductIconCluster"], {
                active: activeInteraction === "products",
                anchor: interactionAnchor,
                onClose: handleCloseInteraction
            }, void 0, false, {
                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                lineNumber: 324,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$interactions$2f$GithubActivityPopover$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GithubActivityPopover"], {
                active: activeInteraction === "vibecoding",
                anchor: interactionAnchor,
                onClose: handleCloseInteraction
            }, void 0, false, {
                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                lineNumber: 329,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$interactions$2f$PokerCardsPopover$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MusicNotesPopover"], {
                active: activeInteraction === "music",
                anchor: interactionAnchor,
                onClose: handleCloseInteraction
            }, void 0, false, {
                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                lineNumber: 334,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "home",
                        ref: heroRef,
                        className: "editorial-hero relative overflow-hidden px-5 py-28 text-stone-950 sm:px-8 lg:px-16",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hero-cover relative z-10 mx-auto flex min-h-[calc(100svh-14rem)] w-full max-w-7xl items-center justify-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "stage-enter hero-intro",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "avatar-placeholder",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                alt: "Dimas Setiaji avatar",
                                                className: "avatar-image",
                                                height: 320,
                                                priority: true,
                                                src: "/avatar/main.png",
                                                width: 320
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 349,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 348,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "mt-7 text-base font-semibold tracking-[-0.03em] text-stone-950",
                                            children: [
                                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].name,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "mx-2 text-stone-950/34",
                                                    children: "/"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 360,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-normal text-stone-950/54",
                                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].role
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 361,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 358,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mx-auto mt-2 max-w-sm text-sm leading-6 text-stone-950/50",
                                            children: "Full-stack engineer by contract, co-founder by choice, still debugging both."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 363,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "hero-actions mt-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: handleCopyEmail,
                                                    children: emailState === "copied" ? "Copied" : "Copy email"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 367,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$contact$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["contact"].cvHref,
                                                    children: "Resume"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 370,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 366,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 347,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 346,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hero-story centered-story mx-auto flex w-full max-w-5xl flex-col items-center pb-16 pt-32",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "editorial-hero-copy w-full",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "editorial-hero-title story-focus font-serif text-[clamp(4rem,11vw,10.5rem)] leading-[0.82] tracking-tight",
                                            children: [
                                                "I build for the",
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$typography$2f$HighlightText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HighlightText"], {
                                                    type: "italicShadow",
                                                    children: "corners"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 379,
                                                    columnNumber: 17
                                                }, this),
                                                "."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 377,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mx-auto mt-10 grid max-w-4xl gap-7",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialFocusText"], {
                                                    className: "editorial-line mx-auto max-w-4xl text-[clamp(2rem,4.8vw,5.4rem)] font-light leading-[1.02] tracking-tight text-stone-950/88",
                                                    children: "Of the internet that people actually open twice."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 383,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialFocusText"], {
                                                    className: "editorial-line mx-auto max-w-4xl text-[clamp(2rem,4.8vw,5.4rem)] font-light leading-[1.02] tracking-tight text-stone-950/88",
                                                    children: [
                                                        "The place where",
                                                        " ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "editorial-keyword",
                                                            children: "code"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                            lineNumber: 388,
                                                            columnNumber: 19
                                                        }, this),
                                                        ",",
                                                        " ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "editorial-keyword editorial-keyword-faded",
                                                            children: "design"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                            lineNumber: 389,
                                                            columnNumber: 19
                                                        }, this),
                                                        ", and ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "editorial-keyword italic",
                                                            children: "deadlines"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                            lineNumber: 390,
                                                            columnNumber: 23
                                                        }, this),
                                                        " ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$typography$2f$HighlightText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HighlightText"], {
                                                            type: "blurWord",
                                                            children: "blur"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                            lineNumber: 391,
                                                            columnNumber: 19
                                                        }, this),
                                                        " into something that ships anyway."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 386,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialFocusText"], {
                                                    className: "editorial-line mx-auto max-w-3xl text-[clamp(2rem,4.2vw,4.6rem)] font-medium leading-[1.04] tracking-tight text-stone-950",
                                                    children: [
                                                        "I like systems with",
                                                        " ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$typography$2f$HighlightText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HighlightText"], {
                                                            cursorLabel: "NOTE",
                                                            note: "Where a bad deploy actually breaks something, so you learn to care before you ship.",
                                                            type: "marker",
                                                            children: "consequence."
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                            lineNumber: 395,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 393,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialFocusText"], {
                                                    className: "editorial-line mx-auto max-w-4xl text-[clamp(1.6rem,3.1vw,3.5rem)] font-light leading-[1.14] tracking-tight text-stone-950",
                                                    children: [
                                                        "My work is about making",
                                                        " ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$typography$2f$HighlightText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HighlightText"], {
                                                            cursorLabel: "UNTANGLE",
                                                            type: "doodle",
                                                            children: "complexity"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                            lineNumber: 405,
                                                            columnNumber: 19
                                                        }, this),
                                                        " ",
                                                        "feel",
                                                        " ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$typography$2f$HighlightText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HighlightText"], {
                                                            cursorLabel: "NOTE",
                                                            note: "The parts users never see but always feel.",
                                                            type: "boxed",
                                                            children: "desirable"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                            lineNumber: 409,
                                                            columnNumber: 19
                                                        }, this),
                                                        ", without pretending it was ever simple."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 403,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialFocusText"], {
                                                    className: "editorial-line mx-auto max-w-4xl text-[clamp(1.6rem,3.1vw,3.5rem)] font-light leading-[1.14] tracking-tight text-stone-950",
                                                    children: [
                                                        "Usually for job seekers navigating a broken hiring process. Always for",
                                                        " ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$typography$2f$HighlightText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HighlightText"], {
                                                            cursorLabel: "EXPLORE",
                                                            type: "underline",
                                                            onClick: (event)=>handleOpenInteraction("people", event),
                                                            children: "people"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                            lineNumber: 420,
                                                            columnNumber: 19
                                                        }, this),
                                                        "."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 418,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 382,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 376,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 375,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                        lineNumber: 341,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "about",
                        className: "story-section about-philosophy-section relative overflow-hidden px-5 py-28 text-stone-950 sm:px-8 lg:px-16",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto flex min-h-[120svh] w-full max-w-5xl flex-col justify-center gap-20 py-12 sm:gap-24 lg:py-20",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "about-story-moment centered-story",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialStatement"], {
                                        className: "story-focus mx-auto",
                                        children: [
                                            "Right now, I'm co-running",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$typography$2f$HighlightText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HighlightText"], {
                                                cursorLabel: "PRODUCT",
                                                type: "iconBadge",
                                                onClick: (event)=>handleOpenInteraction("products", event),
                                                children: "Coptera Career"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 442,
                                                columnNumber: 17
                                            }, this),
                                            ", an AI-powered job platform - building the CV analyzer, interview simulator, recommendation engine, and occasionally the Supabase email config that decided to break on a Friday."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 440,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 439,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "about-story-moment centered-story",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialStatement"], {
                                        className: "story-focus mx-auto",
                                        children: "Alongside that, I work as a software engineer for a Singapore-based team, shipping full-stack across PHP/Laravel, Next.js, and Python - remote from Bandung, usually with more browser tabs open than is medically advisable."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 456,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 455,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "about-story-moment centered-story",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialStatement"], {
                                        className: "story-focus mx-auto",
                                        children: [
                                            "Before this, I spent the last few years building",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$typography$2f$HighlightText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HighlightText"], {
                                                cursorLabel: "PRODUCTS",
                                                type: "iconBadge",
                                                onClick: (event)=>handleOpenInteraction("products", event),
                                                children: "products"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 466,
                                                columnNumber: 17
                                            }, this),
                                            " ",
                                            "spanning job-tech, productivity tools, and AI experiments - mostly steering product, code, and shipping."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 464,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 463,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "about-story-moment centered-story",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialStatement"], {
                                        className: "story-focus mx-auto",
                                        children: [
                                            "Before that, I worked with ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$interactions$2f$TeamLogoBubbles$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TeamLogoBubbles"], {}, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 480,
                                                columnNumber: 44
                                            }, this),
                                            " cooperative and office-administration platforms - unglamorous software nobody outside those companies will ever see, but that ran every day without complaint."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 479,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 478,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                            lineNumber: 438,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                        lineNumber: 434,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "experience",
                        className: "experience-story-section story-section relative overflow-hidden px-5 py-28 text-stone-950 sm:px-8 lg:px-16",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto flex w-full max-w-5xl flex-col items-center gap-16",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "experience-story-copy",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$statement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialFocusText"], {
                                        className: "experience-story-line mx-auto max-w-4xl",
                                        children: "Ship it ugly, then make it worth keeping."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 494,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "story-soft-reveal mx-auto mt-8 max-w-2xl text-sm font-semibold uppercase tracking-[0.26em] text-stone-950/44",
                                        children: "My working principle"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 497,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "experience-stats story-soft-reveal",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].stats.map((stat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "experience-stat",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: stat.value
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                        lineNumber: 504,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: stat.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                        lineNumber: 505,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, stat.label, true, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 503,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 501,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "experience-log story-soft-reveal",
                                        "aria-label": "Short experience log",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$experience$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["experienceEntries"].slice(0, 4).map((entry)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: entry.year
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                        lineNumber: 513,
                                                        columnNumber: 21
                                                    }, this),
                                                    entry.company,
                                                    " ",
                                                    entry.role ? `/ ${entry.role}` : null
                                                ]
                                            }, `${entry.company}-${entry.year}`, true, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 512,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 510,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 493,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                            lineNumber: 492,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                        lineNumber: 488,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "work",
                        ref: workSectionRef,
                        className: "work-showcase-section relative overflow-hidden text-stone-950",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "work-progress",
                                "aria-hidden": "true",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 528,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 527,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: workTrackRef,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$editorial$2f$editorial$2d$work$2d$showcase$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorialWorkShowcase"], {
                                    cases: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$work$2d$cases$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["workCases"]
                                }, void 0, false, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 531,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 530,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                        lineNumber: 522,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "skills",
                        className: "skills-story-section story-section relative overflow-hidden px-5 py-28 text-stone-950 sm:px-8 lg:px-16",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto grid min-h-[100svh] w-full max-w-5xl gap-16 lg:items-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "story-soft-reveal",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "skills-story-title mx-auto",
                                        children: "The stack behind the work."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 541,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 540,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "skills-category-list",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$skills$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["skillCategories"].map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                            className: "skills-category story-focus",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    children: category.title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 547,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: category.items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: item
                                                        }, item, false, {
                                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                            lineNumber: 550,
                                                            columnNumber: 23
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                    lineNumber: 548,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, category.title, true, {
                                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                            lineNumber: 546,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                    lineNumber: 544,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                            lineNumber: 539,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                        lineNumber: 535,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "contact",
                        className: "contact-closing-section relative flex min-h-dvh items-center overflow-hidden px-5 py-28 text-stone-950 sm:px-8 lg:px-16",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "contact-closing-content mx-auto flex w-full max-w-5xl flex-col items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "contact-closing-copy",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "contact-closing-title",
                                        children: "Let's build something useful."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 565,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "contact-closing-support",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: [
                                                    "I'm currently",
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$typography$2f$HighlightText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HighlightText"], {
                                                        cursorLabel: "BUILD",
                                                        type: "underline",
                                                        onClick: (event)=>handleOpenInteraction("vibecoding", event),
                                                        children: "shipping code"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                        lineNumber: 569,
                                                        columnNumber: 19
                                                    }, this),
                                                    " ",
                                                    "and making",
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$typography$2f$HighlightText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HighlightText"], {
                                                        cursorLabel: "LISTEN",
                                                        type: "underline",
                                                        onClick: (event)=>handleOpenInteraction("music", event),
                                                        children: "music"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                        lineNumber: 577,
                                                        columnNumber: 19
                                                    }, this),
                                                    " ",
                                                    "while building Coptera Career on the side."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 567,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: "Looking to keep building things worth using, with people who sweat the details as much as I do."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 586,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: "Reach out via email, or find me somewhere on the internet testing the latest AI drop."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 590,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 566,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "contact-closing-line",
                                        children: [
                                            "Reach out via",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "contact-closing-link",
                                                "data-cursor-label": emailState === "copied" ? "COPIED" : "COPY",
                                                type: "button",
                                                onClick: handleCopyEmail,
                                                children: emailState === "copied" ? "Email copied" : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$contact$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["contact"].email
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 598,
                                                columnNumber: 17
                                            }, this),
                                            " ",
                                            "or",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                className: "contact-closing-link",
                                                "data-cursor-label": "VIEW",
                                                href: "https://x.com/iamsetiaji",
                                                rel: "noreferrer",
                                                target: "_blank",
                                                children: "X"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 607,
                                                columnNumber: 17
                                            }, this),
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 596,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "aria-label": "Social links",
                                        className: "contact-closing-links",
                                        children: closingSocialLinks.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                className: "contact-closing-link",
                                                "data-cursor-label": "VIEW",
                                                href: link.href,
                                                rel: "noreferrer",
                                                target: "_blank",
                                                children: link.label === "X / Twitter" ? "X" : link.label
                                            }, link.label, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 621,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 619,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "contact-closing-meta",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].locationLabel
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 635,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: "© 2026 — Dimas Setiaji"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                                lineNumber: 636,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                        lineNumber: 634,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                                lineNumber: 564,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/stage/workspace-stage.tsx",
                            lineNumber: 563,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/stage/workspace-stage.tsx",
                        lineNumber: 559,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/stage/workspace-stage.tsx",
                lineNumber: 340,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/stage/workspace-stage.tsx",
        lineNumber: 308,
        columnNumber: 5
    }, this);
}
_s(WorkspaceStage, "IUTfqdcQN0IKFfbR3CboTQSBK0w=");
_c = WorkspaceStage;
var _c;
__turbopack_context__.k.register(_c, "WorkspaceStage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_0a61_qr._.js.map