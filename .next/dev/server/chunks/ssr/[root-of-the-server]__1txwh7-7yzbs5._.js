module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/app/apple-icon.png (static in ecmascript, tag client)", ((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/apple-icon.39i3oqda8krf5.png" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),
"[project]/src/app/apple-icon.png.mjs { IMAGE => \"[project]/src/app/apple-icon.png (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$apple$2d$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/app/apple-icon.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$apple$2d$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 180,
    height: 180
};
}),
"[project]/src/app/favicon.ico (static in ecmascript, tag client)", ((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/favicon.2mea26wyapb4_.ico" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),
"[project]/src/app/favicon.ico.mjs { IMAGE => \"[project]/src/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)", ((__turbopack_context__) => {
"use strict";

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
}),
"[project]/src/app/icon.png (static in ecmascript, tag client)", ((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/icon.3so1s1rr_ozbe.png" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),
"[project]/src/app/icon.png.mjs { IMAGE => \"[project]/src/app/icon.png (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/app/icon.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 256,
    height: 256
};
}),
"[project]/src/app/projects/[slug]/page.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProjectDetailPage,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Navbar$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Navbar.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Footer.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$article$2f$ArticleDetailView$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/article/ArticleDetailView.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$articles$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/articles.js [app-rsc] (ecmascript)");
;
;
;
;
;
async function generateStaticParams() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$articles$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["articles"].map((article)=>({
            slug: article.slug
        }));
}
async function generateMetadata({ params }) {
    const { slug } = await params;
    const article = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$articles$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getArticleBySlug"])(slug);
    return {
        title: `${article.cardTitle} — People × Spaces`,
        description: article.heroSubtitle || article.cardDescription
    };
}
async function ProjectDetailPage({ params }) {
    const { slug } = await params;
    const article = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$articles$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getArticleBySlug"])(slug);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex flex-col bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Navbar$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/app/projects/[slug]/page.js",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1 flex flex-col",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$article$2f$ArticleDetailView$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    article: article,
                    backHref: "/projects",
                    backLabel: "BACK TO PROJECTS"
                }, void 0, false, {
                    fileName: "[project]/src/app/projects/[slug]/page.js",
                    lineNumber: 33,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/projects/[slug]/page.js",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/app/projects/[slug]/page.js",
                lineNumber: 41,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/projects/[slug]/page.js",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/projects/[slug]/page.js [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/projects/[slug]/page.js [app-rsc] (ecmascript)"));
}),
"[project]/src/components/Footer.js [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/components/Footer.js from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/Footer.js", "default");
}),
"[project]/src/components/Footer.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/Footer.js [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/components/Navbar.js [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/components/Navbar.js from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/Navbar.js", "default");
}),
"[project]/src/components/Navbar.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Navbar$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/Navbar.js [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Navbar$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/components/article/ArticleDetailView.js [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/components/article/ArticleDetailView.js from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/article/ArticleDetailView.js", "default");
}),
"[project]/src/components/article/ArticleDetailView.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$article$2f$ArticleDetailView$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/article/ArticleDetailView.js [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$article$2f$ArticleDetailView$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/data/articles.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "articles",
    ()=>articles,
    "getArticleBySlug",
    ()=>getArticleBySlug
]);
const articles = [
    {
        id: "mycomuseum",
        slug: "mycomuseum",
        cardTitle: "Can fungi find their way into architecture?",
        cardDescription: "A little fungi, a lot of possibilities. Anomalia Studio takes mycelium from the forest floor to the architectural stage with two installations in Venice and Seoul.",
        cardDate: "2025",
        cardAuthor: "ANOMALIA STUDIO LLP",
        cardImage: "/images/projects/mycomuseum/mycomuseum-card.jpg",
        // Detail Hero Section
        heroTitle: "Can fungi find their way into architecture?",
        heroSubtitle: "A little fungi, a lot of possibilities. Anomalia Studio takes mycelium from the forest floor to the architectural stage with two installations in Venice and Seoul.",
        heroImage: "/images/projects/mycomuseum/venice-hero.jpg",
        heroAlt: "MycoMuseum three-metre-tall mycelium column installation at Arsenale, Venice",
        heroImages: [
            {
                src: "/images/projects/mycomuseum/venice-hero.jpg",
                alt: "MycoMuseum three-metre-tall mycelium column installation at Arsenale, Venice"
            },
            {
                src: "/images/projects/mycomuseum/seoul-plaza-wide.jpg",
                alt: "What if Walls Were Grown, Not Built? installation at Songhyeon Green Plaza, Seoul"
            },
            {
                src: "/images/projects/mycomuseum/venice-visitors-wide.jpg",
                alt: "Visitors moving past the MycoMuseum column inside the Arsenale in Venice"
            }
        ],
        overviewText: "What if architecture could be grown rather than built? As the appetite for construction continues to grow, driven by commercial imperatives, we often overlook the resources needed to build, the environmental impact of buildings and, ultimately, their effect on the people who use them. Mycelium, the root-like network of fine threads that forms the vegetative part of fungi, is beginning to find its way into architectural exploration. Growing mushroom mycelium on agricultural by-products, transforming organic waste into lightweight architectural components — Anomalia Studio questions how the built environment might become more responsive, expressive and human.",
        // Project Metadata
        metadata: [
            {
                label: "PROJECT NAME",
                value: "Mycomuseum | What if walls were grown, not built?"
            },
            {
                label: "LOCATION",
                value: "Arsenale, Venice, Italy | Songhyeon Green Plaza, Seoul, South Korea"
            },
            {
                label: "YEAR OF COMPLETION",
                value: "2025"
            },
            {
                label: "PROJECT AREA",
                value: "Venice: 3-metre-tall architectural installation | Seoul: Approximately 20 sq. m"
            },
            {
                label: "PROJECT TYPOLOGY",
                value: "Public Space"
            },
            {
                label: "ARCHITECTURE FIRM / STUDIO",
                parts: [
                    {
                        text: "Anomalia Studio LLP",
                        href: "https://www.instagram.com/anomalia.in/?hl=en"
                    }
                ]
            },
            {
                label: "LEAD ARCHITECT(S)",
                parts: [
                    {
                        text: "Bhakti V Loonawat",
                        href: "https://www.instagram.com/bha_lu/?hl=en"
                    },
                    {
                        text: " and "
                    },
                    {
                        text: "Suyash Sawant",
                        href: "https://www.instagram.com/suyash_ar.des/?hl=en"
                    }
                ]
            },
            {
                label: "PROJECT TEAM / TEAM OF ARCHITECTS",
                parts: [
                    {
                        text: "Bhakti V Loonawat",
                        href: "https://www.instagram.com/bha_lu/?hl=en"
                    },
                    {
                        text: ", "
                    },
                    {
                        text: "Suyash Sawant",
                        href: "https://www.instagram.com/suyash_ar.des/?hl=en"
                    },
                    {
                        text: " and "
                    },
                    {
                        text: "Harsh Parab",
                        href: "https://www.instagram.com/harshparab_/?hl=en"
                    }
                ]
            },
            {
                label: "PHOTOGRAPHY COURTESY",
                parts: [
                    {
                        text: "Silvia Miralles Pérez",
                        href: "https://www.instagram.com/silvia.miralles/"
                    },
                    {
                        text: " | "
                    },
                    {
                        text: "Keon Kang",
                        href: "https://www.instagram.com/depth_s_"
                    }
                ]
            }
        ],
        // Editorial Pull Quote
        quote: "We believe architecture must be environmentally responsible while remaining deeply connected to human experience. Our work explores how biomaterials can reshape not only the way we build, but also how people perceive and engage with their surroundings.",
        quoteAuthor: "Anomalia Studio",
        // Feature Story Sections (Alternating Horizontal Banners + Vertical Feature Frames)
        sections: [
            {
                bannerImage: "/images/projects/mycomuseum/seoul-plaza-wide.jpg",
                bannerAlt: "What if Walls Were Grown, Not Built? at Songhyeon Green Plaza during the Seoul Biennale of Architecture and Urbanism",
                title: "From Venice to Seoul",
                paragraphs: [
                    "At the 19th International Architecture Exhibition of La Biennale di Venezia in 2025, Anomalia Studio presented MycoMuseum, a three-metre-tall column assembled from individual mycelium-grown components using its patented MycoBlox system. Later that year, the studio took its research to the 5th Seoul Biennale of Architecture and Urbanism with What if Walls Were Grown, Not Built?, a 4.8-metre-wide façade fragment developed for Walls of Public Life. While the Venice installation brings smaller, individually grown components together to form a vertical structure, the Seoul installation explores how mycelium-based blocks and panels can create a larger architectural surface. The shift from a column to a façade is significant: rather than treating mycelium as an experimental object, the studio begins to investigate how it might be assembled into architectural elements. Yet, presented within biennales, these installations also raise a larger question: how might materials developed in experimental settings find a place in everyday construction?",
                    "While the Venice installation brings individually grown components together to form a column, the Seoul project explores how modular blocks and panels can come together as a larger architectural surface. Beyond the installations, the studio is also exploring decentralised production systems, collaborating with local mushroom farmers and material companies across different regions. This brings another dimension to the research: could the future of building materials lie in closer collaborations between those who grow them and those who design with them?"
                ],
                image: "/images/projects/mycomuseum/venice-assembly.jpg",
                imageAlt: "Assembling modular mycelium-grown MycoBlox units onto the MycoMuseum column in Venice",
                imageCaption: "Assembling individual mycelium-grown MycoBlox components into the three-metre-tall vertical structure at La Biennale di Venezia."
            },
            {
                bannerImage: "/images/projects/mycomuseum/venice-visitors-wide.jpg",
                bannerAlt: "Visitors walking past the MycoMuseum installation inside the Arsenale exhibition space in Venice",
                title: "Is mycelium the answer?",
                paragraphs: [
                    "Working with a living material brings its own set of considerations. Variations in growing conditions, the possibility of contamination and the need for consistent material properties all influence how mycelium performs. To better understand these variables, the studio uses computational design and digital modelling and simulation analysis to optimise geometries in response to the material’s growth and fabrication constraints. Rather than treating mycelium as a direct substitute for conventional materials, the research explores how its particular characteristics might inform new ways of designing and making.",
                    "There is also the question of how these experiments might translate beyond the biennale. Growing mycelium into architectural components involves specialised environments, material research and technical knowledge. How might these processes become accessible to smaller practices, local builders and communities? Biennales offer designers the freedom to test ideas that may not yet have a place in everyday construction. But their possibilities extend beyond the exhibition itself. Through MycoMuseum in Venice and What if Walls Were Grown, Not Built? in Seoul, Anomalia Studio brings biological fabrication into an architectural setting. The next step is to explore how such research might inform the materials, methods and collaborations that shape the spaces we inhabit every day."
                ],
                image: "/images/projects/mycomuseum/seoul-interior.jpg",
                imageAlt: "Interior passage of the Seoul installation showcasing timber framing and mycelium panels",
                imageCaption: "Inside the Seoul installation, modular mycelium blocks and panels sit within a precision timber framework."
            }
        ],
        // Vertical Architecture Gallery (3-Column 4:5)
        gallery: [
            {
                image: "/images/projects/mycomuseum/seoul-visitors-observing.jpg",
                caption: "Visitors pause to observe the mushroom-based walls, exploring how the material grows and takes shape as part of the installation."
            },
            {
                image: "/images/projects/mycomuseum/seoul-landscape-sunset.jpg",
                caption: "Set within an open public landscape, the installation becomes part of the visitors' movement through the site, inviting them to pause and look closer."
            },
            {
                image: "/images/projects/mycomuseum/seoul-timber-detail.jpg",
                caption: "A closer look at the individual pieces reveals their varied surfaces, textures and the way they are held together by a timber framework."
            }
        ]
    },
    {
        id: "shivananda-pause-park",
        slug: "shivananda-pause-park",
        cardTitle: "Is there life beneath a flyover?",
        cardDescription: "Beneath Bengaluru’s Shivananda Flyover, Compartment S4 reclaims 350 metres of urban infrastructure as Pause Park, a purpose for an overlooked stretch of the city.",
        cardDate: "2025",
        cardAuthor: "COMPARTMENT S4",
        cardImage: "/images/projects/pause-park/pause-park-card.jpg",
        // Detail Hero Section
        heroTitle: "Is there life beneath a flyover?",
        heroSubtitle: "Beneath Bengaluru’s Shivananda Flyover, Compartment S4 reclaims 350 metres of urban infrastructure as Pause Park, a purpose for an overlooked stretch of the city.",
        heroImage: "/images/projects/pause-park/hero-swings-walkway.jpg",
        heroAlt: "Shivananda Pause Park reclaimed beneath Bengaluru's Shivananda Flyover by Compartment S4",
        heroImages: [
            {
                src: "/images/projects/pause-park/hero-swings-walkway.jpg",
                alt: "Swings and patterned flyover piers along Shivananda Pause Park in Bengaluru"
            },
            {
                src: "/images/projects/pause-park/swings-canopy-wide.jpg",
                alt: "Swings beneath the steel canopy inviting pedestrians to pause and gather"
            },
            {
                src: "/images/projects/pause-park/walkway-portraits-wide.jpg",
                alt: "Red metal frames with mosaic portraits along the pedestrian walkway"
            },
            {
                src: "/images/projects/pause-park/perforated-screens-wide.jpg",
                alt: "Red perforated metal screens and circular stone stools in the public walkway"
            }
        ],
        overviewText: "Have you ever looked beneath a flyover and wondered what that space could be used for? Across Indian cities, the answer is often predictable: makeshift parking lots, construction debris, discarded materials or informal settlements. It is an odd contradiction of urban development: while cities continue to invest in infrastructure designed to move people and vehicles faster, the spaces left behind rarely receive the same attention. Despite occupying some of the most visible parts of our cities, under-flyover spaces often remain disconnected from public life. But are they inherently unusable, or have we simply stopped imagining what they could become? At Shivananda Flyover in Bengaluru, Compartment S4 explores this possibility through Pause Park.",
        // Project Metadata
        metadata: [
            {
                label: "PROJECT NAME",
                value: "Shivananda Pause Park"
            },
            {
                label: "LOCATION",
                value: "Bengaluru, Karnataka, India"
            },
            {
                label: "YEAR OF COMPLETION",
                value: "2025"
            },
            {
                label: "PROJECT AREA",
                value: "350 m long"
            },
            {
                label: "PROJECT TYPOLOGY",
                value: "Public Space, Urban Design, etc."
            },
            {
                label: "ARCHITECTURE FIRM / STUDIO",
                parts: [
                    {
                        text: "Compartment S4",
                        href: "https://www.instagram.com/compartment_s4?evlk=djdsMDE4azR2anBs"
                    }
                ]
            },
            {
                label: "LEAD ARCHITECT(S)",
                parts: [
                    {
                        text: "Nishita Parmar",
                        href: "https://www.instagram.com/nishita2311?cnvx=dXAxN3M0eHF6dTFw"
                    },
                    {
                        text: ", "
                    },
                    {
                        text: "Kishan Shah",
                        href: "https://www.instagram.com/mellow.mumblings?dmpr=MWlta251d2s0cXc2eQ%3D%3D"
                    },
                    {
                        text: ", "
                    },
                    {
                        text: "Vedanti Agarwal",
                        href: "https://www.instagram.com/vedanti.agarwal?avpt=MXF4cDk5cWpjd2thYg%3D%3D"
                    },
                    {
                        text: ", "
                    },
                    {
                        text: "Monik Shah",
                        href: "https://www.instagram.com/monik.shah93/"
                    },
                    {
                        text: ", "
                    },
                    {
                        text: "Aman Amin",
                        href: "https://www.instagram.com/betweentwodoors/"
                    },
                    {
                        text: ", "
                    },
                    {
                        text: "Prashik Choudhry",
                        href: "https://www.instagram.com/prashikc/"
                    },
                    {
                        text: ", "
                    },
                    {
                        text: "Manuni Patel",
                        href: "https://www.instagram.com/man_uni/"
                    },
                    {
                        text: ", "
                    },
                    {
                        text: "Krishna Parikh",
                        href: "https://www.instagram.com/krishnaparikh23/"
                    }
                ]
            },
            {
                label: "PROJECT TEAM / TEAM OF ARCHITECTS",
                value: "Priyanka, Yash Mevada, Ananya"
            },
            {
                label: "PHOTOGRAPHY COURTESY",
                parts: [
                    {
                        text: "Archana Venson",
                        href: "https://www.instagram.com/archanavenson?knvt=MXdpOW9mcTd2OGRiOQ%3D%3D"
                    }
                ]
            }
        ],
        // Editorial Pull Quote
        quote: "The project emerged from a simple but fundamental question: how can we reclaim the residual spaces beneath urban infrastructure and make them meaningful to the city?",
        quoteAuthor: "Compartment S4",
        // Feature Story Sections (Alternating Horizontal Banners + Vertical Feature Frames)
        sections: [
            {
                bannerImage: "/images/projects/pause-park/walkway-portraits-wide.jpg",
                bannerAlt: "Red metal frames bringing mosaic portraiture into the pedestrian walkway beneath Shivananda Flyover",
                bannerCaption: "Red metal frames bring portraiture into the pedestrian walkway, while the steel canopy and patterned panels provide a distinct identity to the streetscape.",
                title: "From passage to place",
                paragraphs: [
                    "Stretching 350 metres along Harekrishna Road in Bengaluru, beneath Shivananda Flyover, the site sits amid a mix of educational campuses, government offices and commercial establishments. It connects the Race Course precinct to Nehru Circle, with local landmarks such as Sangam Stores and Richie Rich marking its immediate context. Despite being part of a well-used pedestrian network, the space beneath the flyover had largely become an informal parking area. The architects began by observing how locals and other pedestrians moved through the site and navigated the flyover columns. An initial proposal for a skating park and sports facility was reconsidered following consultations with local stakeholders and an assessment of the site's constraints.",
                    "The park is organised around the flyover’s varying widths and heights, with three zones for rest, pedestrian movement and recreation. Swings, seating and interactive installations make it an inviting place to unwind and socialise. Durable materials such as concrete IPS, red oxide, Sadarahalli granite and Stonecrete were chosen for ease in upkeep. Red accents draw attention to an otherwise overlooked stretch of the city as planting was limited to the edges. The initial proposal for board-game tables also took a different turn, eventually evolving into mosaic portraits of notable women from Karnataka’s literature, arts and freedom movement. Can the success of public spaces be measured not by the novelty of their design, but by how readily people adopt them as part of everyday life?"
                ],
                image: "/images/projects/pause-park/terracotta-seating.jpg",
                imageAlt: "Terracotta-toned seating units with polished stone tops under Shivananda Flyover",
                imageCaption: "Terracotta-toned seating units with polished stone tops create informal places to sit and interact, allowing everyday conversations to become part of the public space."
            },
            {
                bannerImage: "/images/projects/pause-park/swings-canopy-wide.jpg",
                bannerAlt: "Visitors enjoying red steel swings installed beneath the flyover canopy at Pause Park",
                bannerCaption: "Swings introduce a playful element beneath the steel canopy, offering pedestrians a reason to pause, sit together and experience the walkway beyond its function as a passage.",
                title: "Who gets to claim public space?",
                paragraphs: [
                    "Shopkeepers, security guards and domestic workers use the seating for lunch breaks; students gather informally, children use the swings and interactive wall, and women visit the swings in the evenings. The public toilet serves local workers and people in transit, while the plazas accommodate social gatherings and graduation photographs. The mosaic portraits also invite passers-by to stop and look. The front plaza is used largely for shorter breaks, while the rear sees more recreational activity. The absence of entry barriers or access restrictions allows different groups to use the park throughout the day.",
                    "Building the park meant reclaiming the site from informal parking and negotiating competing expectations from government bodies, residents, shopkeepers, auto drivers and political representatives, particularly given the road’s significant VIP movement. Concerns about vehicular pollution also raised questions about placing public space beside a busy traffic corridor. The architects argued that poor air quality should not deny people access to open space, especially when nearby institutions have landscaped grounds. An operations and maintenance agreement between the municipal body and an adjacent private establishment supports the park’s upkeep. Looking back, the architects say they would have accounted for multiple design iterations and on-site changes from the outset, allowing greater flexibility when working with existing infrastructure and stakeholders."
                ],
                image: "/images/projects/pause-park/public-facility-screens.jpg",
                imageAlt: "Red perforated metal screens introducing privacy and visual permeability in the public walkway",
                imageCaption: "Red perforated metal screens introduce layers of privacy and visual permeability within the public walkway."
            }
        ],
        // Vertical Architecture Gallery (3-Column 4:5)
        gallery: [
            {
                image: "/images/projects/pause-park/portrait-display-frame.jpg",
                caption: "Portraits set within red metal display frames bring a human presence to the otherwise infrastructural setting. The artwork transforms a stretch of pedestrian movement into an opportunity to pause and engage."
            },
            {
                image: "/images/projects/pause-park/pause-park-card.jpg",
                caption: "A pedestrian crosses into the reclaimed under-flyover plaza, where mosaic portraits and patterned piers establish a continuous civic presence along Harekrishna Road."
            },
            {
                image: "/images/projects/pause-park/terrazzo-planters-tables.jpg",
                caption: "Terrazzo planters double as seating, while circular concrete tables offer people a place to pause and gather."
            }
        ]
    },
    {
        id: "she-block",
        slug: "she-block",
        cardTitle: "Where Does Caregiving Belong in the City?",
        cardDescription: "Through four breastfeeding centres across Surat, Aangan Collaborative reconsiders how public infrastructure can make space for caregiving without asking women to withdraw from public life.",
        cardDate: "2024",
        cardAuthor: "AANGAN COLLABORATIVE LLP",
        cardImage: "/images/projects/she-block/she-block-card.jpg",
        // Detail Hero Section
        heroTitle: "Where Does Caregiving Belong in the City?",
        heroSubtitle: "Through four breastfeeding centres across Surat, Aangan Collaborative reconsiders how public infrastructure can make space for caregiving without asking women to withdraw from public life.",
        heroImage: "/images/projects/she-block/she-block-hero.jpg",
        heroAlt: "SHE Block by Aangan Collaborative set along the street beneath existing trees in Surat",
        heroImages: [
            {
                src: "/images/projects/she-block/she-block-hero.jpg",
                alt: "SHE Block by Aangan Collaborative set along the street beneath existing trees in Surat"
            },
            {
                src: "/images/projects/she-block/she-block-court-wide.jpg",
                alt: "Open-air courtyard and accessible ramp around the brick SHE Block pavilion"
            },
            {
                src: "/images/projects/she-block/she-block-interior-wide.jpg",
                alt: "Interior view showing curved brick walls, washbasins, and diffused daylight under the roof slab"
            }
        ],
        overviewText: [
            "A city is experienced through its spaces and the needs it fails to address. For many women, breastfeeding is part of navigating a busy day. Yet when public spaces are planned around movement, commerce and productivity, where does caregiving fit? Privacy, comfort and dignity are essential to women's participation in public life.",
            "Initiated as a CSR-supported project with the Surat Municipal Corporation, SHE Block by Aangan Collaborative introduces four breastfeeding centres across the city. Conceived as breastfeeding courts rather than enclosed feeding rooms, it asks how infrastructure can accommodate caregiving without pushing women out of the city. The brief raises a larger question: why is beauty and architectural attention often reserved for museums, monuments and commercial centres? At the same time, mothers are left to manage in corners or makeshift spaces. It asks: who do we imagine when we design a city?"
        ],
        // Project Metadata
        metadata: [
            {
                label: "PROJECT NAME",
                value: "She Block"
            },
            {
                label: "LOCATION",
                value: "Surat, Gujarat, India"
            },
            {
                label: "YEAR OF COMPLETION",
                value: "2024"
            },
            {
                label: "PROJECT AREA",
                value: "74.3 Sq.m"
            },
            {
                label: "PROJECT TYPOLOGY",
                value: "Public Space"
            },
            {
                label: "ARCHITECTURE FIRM / STUDIO",
                parts: [
                    {
                        text: "Aangan Collaborative LLP",
                        href: "https://www.instagram.com/aangan_architects/?hl=en"
                    }
                ]
            },
            {
                label: "LEAD ARCHITECT(S)",
                parts: [
                    {
                        text: "Vishal Shah",
                        href: "https://www.instagram.com/vishal_aangan/?hl=en"
                    },
                    {
                        text: ", "
                    },
                    {
                        text: "Vishal Desai",
                        href: "https://www.instagram.com/vishaldesai11/?hl=en"
                    }
                ]
            },
            {
                label: "PROJECT LEAD",
                parts: [
                    {
                        text: "Prakruti Desai",
                        href: "https://www.instagram.com/prakruti_ramchandra/?hl=en"
                    }
                ]
            },
            {
                label: "PROJECT TEAM",
                value: "Aesha Shah, Harry Icecreamwala"
            },
            {
                label: "PHOTOGRAPHY COURTESY",
                parts: [
                    {
                        text: "Tarun Hirapara",
                        href: "https://www.instagram.com/neesaar.tarun/"
                    },
                    {
                        text: ", "
                    },
                    {
                        text: "Shivam Vasava",
                        href: "https://www.instagram.com/studio.vvas/"
                    }
                ]
            }
        ],
        // Editorial Pull Quote
        quote: "At its core, SHE Block began with a simple proposition: caregiving should not require withdrawal from public life.",
        quoteAuthor: "Aangan Collaborative",
        // Feature Story Sections (Alternating Horizontal Banners + Vertical Feature Frames)
        sections: [
            {
                bannerImage: "/images/projects/she-block/she-block-court-wide.jpg",
                bannerAlt: "Children playing beside the curved jali screen and accessible ramp at SHE Block in Surat",
                bannerCaption: "Set along the street and beneath the shade of existing trees, SHE Block by Aangan Collaborative forms part of the everyday public landscape, with its entrance facing the movement of the city.",
                title: "From a room to a court",
                paragraphs: [
                    "Must feeding an infant be private, or can a woman do so while remaining part of the city? Aangan Collaborative approaches this through a replicable 800 sq ft module, set within sites of around 1,000 sq ft. Rather than a singular object, repetition establishes a recognisable civic presence. The programme includes breastfeeding areas, seating and provisions for breast pumps, alongside a small play area for toddlers, child-friendly toilets and diaper-changing platforms. It recognises that a mother may feed an infant while keeping an older child occupied; caregiving is rarely a single activity.",
                    "Privacy does not mean complete withdrawal. The soft, curvilinear brick enclosure rejects the institutional appearance of public facilities, offering protection without disconnecting the interior from its surroundings. A gradual transition from public exterior to private interior minimises barriers. Brick, the primary material, also shapes the environmental strategy. Articulated openings and a pin-jointed roof-slab support leave a continuous gap above the enclosing walls, admitting fresh air and diffused daylight while maintaining visual privacy. Skylights bring additional daylight indoors. In Surat’s climate, these details support ventilation and comfort without complex technology. Familiar materials and straightforward construction aid adaptation and maintenance."
                ],
                image: "/images/projects/she-block/she-block-curved-wall.jpg",
                imageAlt: "Curved brick walls and metal railings along the street edge of SHE Block",
                imageCaption: "As people move along the street, the centre's curved brick walls and metal railings define its presence without completely closing it off from its surroundings."
            },
            {
                bannerImage: "/images/projects/she-block/she-block-interior-wide.jpg",
                bannerAlt: "Interior of SHE Block showing curved brick enclosure, washbasins, and natural daylight",
                bannerCaption: "Articulated brick walls and a raised roof slab admit fresh air and diffused daylight while preserving privacy inside the breastfeeding court.",
                title: "Can a City Make Room for Mothers?",
                paragraphs: [
                    "The centres were deliberately designed not to resemble public toilets or health kiosks, but to establish a distinct, welcoming civic presence. The module’s adaptability informed the selection of four sites across Surat: Ghod Dod Road, a mela ground, the city zoo and SMIMER Hospital. Together, they span commercial, recreational, institutional and community settings. Located where women already visit, the centres fit into everyday movement without a separate journey. The brick structures retain a recognisable identity while responding to their individual settings. The brief frames this as a recognition of rights: the right to access public space without setting aside the realities of caregiving.",
                    "The challenge extends beyond construction. The architects note that women and families first need to know these facilities exist. Infrastructure is only the first step; public awareness, civic communication and word of mouth determine whether the centres reach their intended users. The studio also identifies maintenance and user feedback as essential to their long-term relevance, alongside the possibility of extending facilities to parks, public institutions and transit precincts. The larger question, then, is not simply how many centres a city builds, but whether it can make caregiving a standard consideration in public planning. If cities are planned around the people who inhabit them, why should spaces for breastfeeding remain exceptional?"
                ],
                image: "/images/projects/she-block/she-block-ramp.jpg",
                imageAlt: "Accessible brick-and-railing entrance ramp leading into SHE Block from the footpath",
                imageCaption: "The ramp leading to the entrance makes accessibility part of the design, allowing the centre to be approached from the adjoining footpath."
            }
        ],
        // Vertical Architecture Gallery (3-Column 4:5)
        gallery: [
            {
                image: "/images/projects/she-block/she-block-ramp.jpg",
                caption: "The ramp leading to the entrance makes accessibility part of the design, allowing the centre to be approached from the adjoining footpath."
            },
            {
                image: "/images/projects/she-block/she-block-curved-wall.jpg",
                caption: "As people move along the street, the centre's curved brick walls and metal railings define its presence without completely closing it off from its surroundings."
            },
            {
                image: "/images/projects/she-block/she-block-gallery-3.jpg",
                caption: "Set along the street and beneath the shade of existing trees, SHE Block by Aangan Collaborative forms part of the everyday public landscape, with its entrance facing the movement of the city."
            }
        ]
    }
];
function getArticleBySlug(slug) {
    if (!slug) return articles[0];
    const normalized = slug.toLowerCase();
    if (normalized === "1" || normalized === "mycomuseum") {
        return articles[0];
    }
    if (normalized === "2" || normalized === "pause-park" || normalized === "shivananda-pause-park") {
        return articles[1];
    }
    if (normalized === "3" || normalized === "she-block") {
        return articles[2];
    }
    return articles.find((a)=>a.slug === normalized || a.id === normalized) || articles[0];
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1txwh7-7yzbs5._.js.map