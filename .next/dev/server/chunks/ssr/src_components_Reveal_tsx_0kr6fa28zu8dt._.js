module.exports=["[project]/src/components/Reveal.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Reveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
function Reveal() {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const els = Array.from(document.querySelectorAll(".reveal"));
        // Anything already on screen shows immediately — no flash.
        const vh = window.innerHeight;
        for (const el of els){
            if (el.getBoundingClientRect().top < vh) el.classList.add("is-in");
        }
        document.documentElement.dataset.reveal = "on";
        const io = new IntersectionObserver((entries)=>{
            for (const entry of entries){
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-in");
                    io.unobserve(entry.target);
                }
            }
        }, {
            rootMargin: "0px 0px -8% 0px"
        });
        els.filter((el)=>!el.classList.contains("is-in")).forEach((el)=>io.observe(el));
        return ()=>io.disconnect();
    }, []);
    return null;
}
})];

//# sourceMappingURL=src_components_Reveal_tsx_0kr6fa28zu8dt._.js.map