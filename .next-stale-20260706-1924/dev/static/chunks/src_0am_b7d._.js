(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/stage/stage-motion.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StageMotion",
    ()=>StageMotion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function StageMotion({ children }) {
    _s();
    const stageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StageMotion.useEffect": ()=>{
            const stage = stageRef.current;
            if (!stage) return;
            const stageElement = stage;
            const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
            if (mediaQuery.matches) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(stage.querySelectorAll(".stage-enter"), {
                    autoAlpha: 1,
                    y: 0
                });
                return;
            }
            const context = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "StageMotion.useEffect.context": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(".stage-enter", {
                        autoAlpha: 0,
                        y: 22,
                        filter: "blur(10px)"
                    }, {
                        autoAlpha: 1,
                        y: 0,
                        filter: "blur(0px)",
                        duration: 1.1,
                        ease: "power3.out",
                        stagger: 0.12
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(".ambient-float", {
                        y: -8,
                        duration: 4.8,
                        ease: "sine.inOut",
                        repeat: -1,
                        yoyo: true,
                        stagger: 0.35
                    });
                }
            }["StageMotion.useEffect.context"], stage);
            const setSceneX = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(stage, "--scene-x", {
                duration: 0.75,
                ease: "power3.out"
            });
            const setSceneY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(stage, "--scene-y", {
                duration: 0.75,
                ease: "power3.out"
            });
            function handlePointerMove(event) {
                const bounds = stageElement.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width - 0.5;
                const y = (event.clientY - bounds.top) / bounds.height - 0.5;
                setSceneX(x * 18);
                setSceneY(y * 14);
            }
            stageElement.addEventListener("pointermove", handlePointerMove);
            return ({
                "StageMotion.useEffect": ()=>{
                    stageElement.removeEventListener("pointermove", handlePointerMove);
                    context.revert();
                }
            })["StageMotion.useEffect"];
        }
    }["StageMotion.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: stageRef,
        className: "portfolio-stage relative min-h-dvh overflow-hidden",
        style: {
            "--scene-x": 0,
            "--scene-y": 0
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/stage/stage-motion.tsx",
        lineNumber: 80,
        columnNumber: 5
    }, this);
}
_s(StageMotion, "24PLs7IFk61HOxxhIINCeaOVyPA=");
_c = StageMotion;
var _c;
__turbopack_context__.k.register(_c, "StageMotion");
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
"[project]/src/components/ui/liquid-glass-cursor.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LiquidGlassCursor",
    ()=>LiquidGlassCursor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$glass$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/glass.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function LiquidGlassCursor() {
    _s();
    const cursorRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const trailRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LiquidGlassCursor.useEffect": ()=>{
            const cursor = cursorRef.current;
            const trail = trailRef.current;
            if (!cursor || !trail) return;
            const canUseCustomCursor = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
            if (!canUseCustomCursor.matches) return;
            const cursorX = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(cursor, "x", {
                duration: 0.18,
                ease: "power3.out"
            });
            const cursorY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(cursor, "y", {
                duration: 0.18,
                ease: "power3.out"
            });
            const trailX = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(trail, "x", {
                duration: 0.55,
                ease: "power3.out"
            });
            const trailY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(trail, "y", {
                duration: 0.55,
                ease: "power3.out"
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set([
                cursor,
                trail
            ], {
                autoAlpha: 0,
                xPercent: -50,
                yPercent: -50
            });
            function moveCursor(event) {
                cursorX(event.clientX);
                cursorY(event.clientY);
                trailX(event.clientX);
                trailY(event.clientY);
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to([
                    cursor,
                    trail
                ], {
                    autoAlpha: 1,
                    duration: 0.25,
                    ease: "power2.out"
                });
            }
            function hideCursor() {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to([
                    cursor,
                    trail
                ], {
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
                const isInteractive = Boolean(target.closest("a, button, [role='button'], input, textarea, select"));
                document.documentElement.dataset.cursorInteractive = String(isInteractive);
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
                }
            })["LiquidGlassCursor.useEffect"];
        }
    }["LiquidGlassCursor.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: "liquid-cursor-layer",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: trailRef,
                className: "liquid-cursor-trail",
                style: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$glass$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cursorGlassBackdropStyle"]
            }, void 0, false, {
                fileName: "[project]/src/components/ui/liquid-glass-cursor.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: cursorRef,
                className: "liquid-cursor-core",
                style: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$glass$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cursorGlassBackdropStyle"],
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "liquid-cursor-dot"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/liquid-glass-cursor.tsx",
                    lineNumber: 116,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/liquid-glass-cursor.tsx",
                lineNumber: 111,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/liquid-glass-cursor.tsx",
        lineNumber: 105,
        columnNumber: 5
    }, this);
}
_s(LiquidGlassCursor, "Rco6kZIHQ8Xtnr2zPpGsKmYP+l4=");
_c = LiquidGlassCursor;
var _c;
__turbopack_context__.k.register(_c, "LiquidGlassCursor");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_0am_b7d._.js.map