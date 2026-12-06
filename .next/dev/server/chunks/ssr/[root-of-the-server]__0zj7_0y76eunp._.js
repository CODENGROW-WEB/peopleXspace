module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/app/favicon.ico (static in ecmascript, tag client)", ((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/favicon.117ezoe8m31dk.ico" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),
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
"[project]/src/app/projects/[slug]/page.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProjectDetailPage,
    "generateStaticParams",
    ()=>generateStaticParams,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Navbar$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Navbar.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Footer.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$article$2f$ArticleContent$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/article/ArticleContent.js [app-rsc] (ecmascript)");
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
const metadata = {
    title: "Luxurious Space — Brøk Architecture & Design",
    description: "A dialogue between tropical design traditions: Ahmedabad retreat by R+R Architects."
};
function ProjectDetailPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex flex-col bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Navbar$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/app/projects/[slug]/page.js",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1 flex flex-col",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$article$2f$ArticleContent$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/src/app/projects/[slug]/page.js",
                    lineNumber: 26,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/projects/[slug]/page.js",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/app/projects/[slug]/page.js",
                lineNumber: 30,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/projects/[slug]/page.js",
        lineNumber: 20,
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
"[project]/src/components/article/ArticleContent.js [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/components/article/ArticleContent.js from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/article/ArticleContent.js", "default");
}),
"[project]/src/components/article/ArticleContent.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$article$2f$ArticleContent$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/article/ArticleContent.js [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$article$2f$ArticleContent$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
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
                label: "ARCHITECTURE FIRM",
                value: "Anomalia Studio LLP"
            },
            {
                label: "LEAD ARCHITECT(S)",
                value: "Bhakti V Loonawat and Suyash Sawant"
            },
            {
                label: "PROJECT TEAM",
                value: "Bhakti V Loonawat, Suyash Sawant and Harsh Parab"
            },
            {
                label: "PHOTOGRAPHY COURTESY",
                value: "Silvia Miralles Pérez | Keon Kang"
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
        id: "bandhavgarh-wild",
        slug: "bandhavgarh-wild",
        cardTitle: "Check-in amidst the wild in Bandhavgarh",
        cardDescription: "Studio Lotus gives nineteen tents an address among trees, boulders and the ...",
        cardDate: "11 NOV 2026",
        cardAuthor: "MELISSA FERNANDES",
        cardImage: "/images/projects/project-2.jpg",
        // Detail Hero Section
        heroTitle: "WILD TRANQUILITY",
        heroSubtitle: "An eco-sensitive sanctuary in Bandhavgarh National Park",
        heroImage: "/images/projects/project-2.jpg",
        heroAlt: "Check-in amidst the wild in Bandhavgarh - Studio Lotus Pavilion",
        overviewText: "Studio Lotus has masterminded nineteen luxury tented pavilions nestled harmoniously among giant granite boulders, native sal forests, and wild streams. Each structure minimizes ecological footprint while celebrating barefoot luxury and regional craft traditions. The architecture blends seamlessly with the untamed landscape, dissolving boundaries between living spaces and the surrounding forest.",
        // Project Metadata
        metadata: [
            {
                label: "ARCHITECT",
                value: "Studio Lotus"
            },
            {
                label: "CLIENT",
                value: "Taj Safaris & Wildlife Trust"
            },
            {
                label: "LOCATION",
                value: "Bandhavgarh, Madhya Pradesh"
            },
            {
                label: "DATE",
                value: "November 11, 2026"
            },
            {
                label: "CATEGORY",
                value: "Hospitality / Safari Retreat"
            }
        ],
        // Editorial Pull Quote
        quote: "Integrating raw luxury with wild terrain, creating an eco-sensitive sanctuary that breathes with the forest",
        quoteAuthor: "Ambrish Arora, Studio Lotus",
        // Feature Story
        storyTitle: "AMIDST THE WILD IN BANDHAVGARH",
        storyParagraphs: [
            "Set across forty acres of untouched wilderness on the edge of Bandhavgarh National Park, the retreat is designed around existing topographical contours and ancient trees without disturbing a single rock. Hand-quarried sandstone, reclaimed timber, and locally woven canvas form the tactile foundation of each tented suite.",
            "The central pavilion sits elevated over a natural waterbody where wild deer and migratory birds gather at twilight. Shaded verandahs, private plunge pools cut into the boulder face, and outdoor rain showers offer intimate encounters with nature, blending high architectural sophistication with the untamed spirit of central India."
        ],
        storyImage: "/images/projects/project-2.jpg",
        storyImageCaption: "The stone pavilion overlooks the reflective pool nestled among ancient boulders; Photography by Studio Lotus",
        // Horizontal Gallery Carousel
        gallery: [
            {
                image: "/images/projects/project-2.jpg",
                caption: "Central pavilion courtyard opening out towards the forest canopy; Photography by Studio Lotus"
            },
            {
                image: "/images/port-1.jpg",
                caption: "Earthy textures and timber rafters in the main dining hall; Photography by Brøk Studio"
            },
            {
                image: "/images/port-2.jpg",
                caption: "Sunset terrace framing uninterrupted vistas across the sal forest; Photography by Brøk Studio"
            }
        ]
    },
    {
        id: "what-makes-a-home-indian",
        slug: "what-makes-a-home-indian",
        cardTitle: "What makes a home Indian?",
        cardDescription: "ZERO9 gives this Mumbai residence a vivid personality through murals, craft...",
        cardDate: "05 NOV 2026",
        cardAuthor: "MELISSA FERNANDES",
        cardImage: "/images/projects/project-3.jpg",
        // Detail Hero Section
        heroTitle: "CRAFTED IDENTITY",
        heroSubtitle: "Reinterpreting Indian domestic warmth through contemporary minimalism",
        heroImage: "/images/projects/project-3.jpg",
        heroAlt: "What makes a home Indian? - Mumbai Residence by ZERO9",
        overviewText: "ZERO9 delivers a vibrant contemporary home in the heart of Mumbai, bridging heritage artisanal craft traditions with modern geometric clarity, warm terrazzo surfaces, and custom botanical tapestries. Every room tells a distinct story of Indian materiality through tactile brass, carved wood, and bespoke textile art.",
        // Project Metadata
        metadata: [
            {
                label: "ARCHITECT",
                value: "ZERO9 Design Studio"
            },
            {
                label: "CLIENT",
                value: "Private Residence"
            },
            {
                label: "LOCATION",
                value: "Mumbai, Maharashtra"
            },
            {
                label: "DATE",
                value: "November 05, 2026"
            },
            {
                label: "CATEGORY",
                value: "Interior / Residential"
            }
        ],
        // Editorial Pull Quote
        quote: "Rooted in tradition yet speaking the global language of minimalism, every corner celebrates handmade Indian craftsmanship",
        quoteAuthor: "Prashant Chauhan, ZERO9",
        // Feature Story
        storyTitle: "WHAT MAKES A HOME INDIAN?",
        storyParagraphs: [
            "In this 4,500 sq ft sea-facing apartment in Mumbai, the designers explored cultural identity without resorting to clichés. The living area features custom floral upholstery, cane weave cabinetry, and hand-beaten brass screens that filter tropical sunlight across customized terrazzo tile floors.",
            "Local master craftsmen were commissioned to create bespoke wall relief murals and hand-carved stone consoles. The dialogue between sleek minimalist lines and tactile handmade warmth establishes a distinctly contemporary Indian home that feels welcoming, refined, and deeply soulful."
        ],
        storyImage: "/images/projects/project-3.jpg",
        storyImageCaption: "The living space pairs botanical upholstery with brass lighting and curated artifacts; Photography by ZERO9",
        // Horizontal Gallery Carousel
        gallery: [
            {
                image: "/images/projects/project-3.jpg",
                caption: "Living room setup highlighting handcrafted seating and artisanal coffee tables; Photography by ZERO9"
            },
            {
                image: "/images/port-3.jpg",
                caption: "Warm timber paneling and sculpted architectural openings; Photography by Brøk Studio"
            },
            {
                image: "/images/port-4.jpg",
                caption: "Minimalist home study featuring custom metalwork and fluted partitions; Photography by Brøk Studio"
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
    if (normalized === "2" || normalized === "bandhavgarh" || normalized === "bandhavgarh-wild") {
        return articles[1];
    }
    if (normalized === "3" || normalized === "indian-home" || normalized === "what-makes-a-home-indian") {
        return articles[2];
    }
    return articles.find((a)=>a.slug === normalized || a.id === normalized) || articles[0];
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0zj7_0y76eunp._.js.map