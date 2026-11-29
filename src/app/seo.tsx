import "./App.css";
import type {Metadata, Viewport} from "next";
import photo from "./zdenek.jpg";
import {LANG_PATH, Lang} from "./i18n";
import {experience, profile, projects} from "./data/profile";
import {CV_PATH, CV_PDF} from "./cvLinks";

export {CV_PATH, CV_PDF};

/*
 * SEO pro obě jazykové verze: / (cs) a /en/ (en) jsou dvě staticky
 * vyrenderované stránky, každá s vlastním <html lang>, titulkem, popisem,
 * canonical a hreflang. Texty drž v souladu s hero/about v i18n.ts.
 */

export const SITE_URL = "https://killov.github.io";
const OG_IMAGE = "/og.png";
const PHOTO_URL = `${SITE_URL}${photo.src}`;
const PERSON_ID = `${SITE_URL}/#person`;

type Copy = {title: string; description: string; locale: string; jobTitle: string};

const copy: Record<Lang, Copy> = {
    cs: {
        title: "Zdeněk Mazurák · Senior backend / full-stack vývojář (PHP, .NET, AI)",
        description:
            "Senior backend a full-stack vývojář z Olomouce, programuje skoro 20 let. Head of Backend ve Worldee (PHP, C#/.NET, React), AI-native vývoj a WorkMux.",
        locale: "cs_CZ",
        jobTitle: "Senior full-stack / backend vývojář",
    },
    en: {
        title: "Zdeněk Mazurák · Senior Backend / Full-stack Engineer (PHP, .NET, AI)",
        description:
            "Senior backend & full-stack engineer from Czechia, coding for almost 20 years. Head of Backend at Worldee (PHP, C#/.NET, React), AI-native, builds WorkMux.",
        locale: "en_US",
        jobTitle: "Senior Full-stack / Backend Engineer",
    },
};

const cvCopy: Record<Lang, Pick<Copy, "title" | "description">> = {
    cs: {
        title: "Životopis — Zdeněk Mazurák, senior backend / full-stack vývojář",
        description:
            "Životopis Zdeňka Mazuráka: Head of Backend ve Worldee, Quadient, skoro 20 let programování. PHP, C#/.NET, React, platby, letenky, AI agenti. PDF ke stažení.",
    },
    en: {
        title: "CV — Zdeněk Mazurák, Senior Backend / Full-stack Engineer",
        description:
            "CV of Zdeněk Mazurák: Head of Backend at Worldee, Quadient, almost 20 years of coding. PHP, C#/.NET, React, payments, flights, AI agents. Download as PDF.",
    },
};

export type PageKind = "home" | "cv";


const pathOf = (page: PageKind, lang: Lang) => (page === "cv" ? CV_PATH[lang] : LANG_PATH[lang]);

function pageCopy(page: PageKind, lang: Lang) {
    return page === "cv" ? cvCopy[lang] : copy[lang];
}

export function buildMetadata(lang: Lang, page: PageKind = "home"): Metadata {
    const c = {...copy[lang], ...pageCopy(page, lang)};
    const other: Lang = lang === "cs" ? "en" : "cs";
    const path = pathOf(page, lang);
    return {
        metadataBase: new URL(SITE_URL),
        title: {
            absolute: c.title,
            template: "%s · Zdeněk Mazurák",
        },
        description: c.description,
        applicationName: "Zdeněk Mazurák",
        authors: [{name: "Zdeněk Mazurák", url: SITE_URL}],
        creator: "Zdeněk Mazurák",
        keywords: [
            "Zdeněk Mazurák",
            "Zdenek Mazurak",
            "killov",
            "životopis",
            "CV",
            "resume",
            "senior backend developer",
            "senior full-stack developer",
            "PHP developer",
            "Nette",
            "C# .NET developer",
            "React TypeScript",
            "Next.js",
            "AI-assisted development",
            "Claude Code",
            "AI agents",
            "WorkMux",
            "Worldee",
            "Ironbean",
            "design patterns",
            "dependency injection",
            "Olomouc",
            "remote",
        ],
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                "max-image-preview": "large",
                "max-snippet": -1,
                "max-video-preview": -1,
            },
        },
        alternates: {
            canonical: path,
            languages: {
                cs: pathOf(page, "cs"),
                en: pathOf(page, "en"),
                "x-default": pathOf(page, "cs"),
            },
        },
        openGraph: {
            type: "profile",
            siteName: "Zdeněk Mazurák",
            title: c.title,
            description: c.description,
            url: path,
            locale: c.locale,
            alternateLocale: [copy[other].locale],
            firstName: "Zdeněk",
            lastName: "Mazurák",
            username: "killov",
            images: [{url: OG_IMAGE, width: 1200, height: 630, alt: c.title}],
        },
        twitter: {
            card: "summary_large_image",
            title: c.title,
            description: c.description,
            images: [OG_IMAGE],
        },
        icons: {
            icon: [{url: "/favicon.svg", type: "image/svg+xml"}],
        },
        category: "technology",
    };
}

export const viewport: Viewport = {
    // web je vždy tmavý — i ve světlém režimu systému má lišta prohlížeče barvu pozadí
    themeColor: "#050b18",
    colorScheme: "dark",
    width: "device-width",
    initialScale: 1,
};


/**
 * JSON-LD — Person (na každé stránce), ProfilePage (úvod i CV) a projekty.
 * Google ho používá pro profilové stránky, AI agenti (WebFetch, crawlery…)
 * z něj čtou strukturovaný profil.
 *
 * @see https://developers.google.com/search/docs/appearance/structured-data/profile-page
 */
function personLd(lang: Lang) {
    const c = copy[lang];
    const current = experience.find((e) => e.to === null);
    return [
        {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: "Zdeněk Mazurák",
            inLanguage: ["cs", "en"],
            publisher: {"@id": PERSON_ID},
        },
        {
            "@type": "Person",
            "@id": PERSON_ID,
            name: "Zdeněk Mazurák",
            givenName: "Zdeněk",
            familyName: "Mazurák",
            honorificPrefix: "Bc.",
            alternateName: "killov",
            url: `${SITE_URL}/`,
            image: PHOTO_URL,
            jobTitle: c.jobTitle,
            description: c.description,
            email: `mailto:${profile.emails[0]}`,
            address: {
                "@type": "PostalAddress",
                addressLocality: "Olomouc",
                addressRegion: "Olomoucký kraj",
                addressCountry: "CZ",
            },
            worksFor: current && {
                "@type": "Organization",
                name: current.company,
                url: "https://www.worldee.com",
            },
            hasOccupation: {
                "@type": "Occupation",
                name: c.jobTitle,
                occupationLocation: {"@type": "Country", name: "Czech Republic"},
                skills: SKILLS.join(", "),
            },
            alumniOf: [
                {"@type": "CollegeOrUniversity", name: "Univerzita Palackého v Olomouci", sameAs: "https://www.upol.cz"},
                {"@type": "EducationalOrganization", name: "VOŠ a SPŠE Olomouc", sameAs: "https://www.spseol.cz"},
            ],
            hasCredential: {
                "@type": "EducationalOccupationalCredential",
                credentialCategory: "degree",
                name: "Bachelor of Science (Bc.) in Computer Science",
                recognizedBy: {"@type": "CollegeOrUniversity", name: "Univerzita Palackého v Olomouci"},
            },
            knowsLanguage: [
                {"@type": "Language", name: "Czech", alternateName: "cs"},
                {"@type": "Language", name: "English", alternateName: "en"},
            ],
            knowsAbout: SKILLS,
            sameAs: [profile.github, profile.linkedin, "https://www.npmjs.com/~killov"],
            subjectOf: [
                {"@type": "DigitalDocument", name: "Zdeněk Mazurák — CV (English, PDF)", url: `${SITE_URL}${CV_PDF.en}`, encodingFormat: "application/pdf", inLanguage: "en"},
                {"@type": "DigitalDocument", name: "Zdeněk Mazurák — životopis (česky, PDF)", url: `${SITE_URL}${CV_PDF.cs}`, encodingFormat: "application/pdf", inLanguage: "cs"},
            ],
        },
    ];
}

const SKILLS = [
    "PHP", "Nette Framework", "C#", ".NET", "TypeScript", "JavaScript", "Node.js",
    "React", "MobX", "Next.js", "Flutter", "Three.js",
    "Software architecture", "Design patterns", "Dependency injection", "Microservices", "Event-driven architecture",
    "Docker", "Kubernetes", "AWS", "GitHub Actions", "CI/CD",
    "MySQL", "PostgreSQL", "Redis", "ScyllaDB",
    "Payments (Stripe)", "Travel tech",
    "AI-assisted software development", "Claude Code", "AI agents", "Model Context Protocol (MCP)", "LLM integration",
    "Code review", "Technical leadership",
];

function profilePageLd(lang: Lang, page: PageKind) {
    const c = {...copy[lang], ...pageCopy(page, lang)};
    const pageUrl = `${SITE_URL}${pathOf(page, lang)}`;
    return {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#page`,
        url: pageUrl,
        name: c.title,
        description: c.description,
        inLanguage: lang,
        dateModified: SITE_UPDATED,
        isPartOf: {"@id": `${SITE_URL}/#website`},
        mainEntity: {"@id": PERSON_ID},
        about: {"@id": PERSON_ID},
        primaryImageOfPage: `${SITE_URL}${OG_IMAGE}`,
    };
}

/** datum poslední větší změny obsahu (sitemap, dateModified) */
export const SITE_UPDATED = "2026-11-29";

function homeJsonLd(lang: Lang) {
    const live = projects.filter((p) => p.href && p.kind !== "work");
    return {
        "@context": "https://schema.org",
        "@graph": [
            profilePageLd(lang, "home"),
            ...live.map((p) => ({
                "@type": p.kind === "game" ? "VideoGame" : p.kind === "oss" ? "SoftwareSourceCode" : "WebApplication",
                name: p.title,
                url: p.href,
                ...(p.kind === "game"
                    ? {gamePlatform: "Web browser", playMode: "MultiPlayer"}
                    : p.kind === "oss"
                        ? {programmingLanguage: "TypeScript", codeRepository: `${profile.github}/ironbean`}
                        : {applicationCategory: "DeveloperApplication", operatingSystem: "Web"}),
                author: {"@id": PERSON_ID},
            })),
        ],
    };
}

export function cvJsonLd(lang: Lang) {
    return {
        "@context": "https://schema.org",
        "@graph": [
            profilePageLd(lang, "cv"),
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    {"@type": "ListItem", position: 1, name: "Zdeněk Mazurák", item: `${SITE_URL}${LANG_PATH[lang]}`},
                    {"@type": "ListItem", position: 2, name: lang === "cs" ? "Životopis" : "CV", item: `${SITE_URL}${CV_PATH[lang]}`},
                ],
            },
        ],
    };
}

export function JsonLd({id, data}: {id: string; data: object}) {
    return <script id={id} type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(data)}}/>;
}

/** úvodní 3D stránka: preload textury Země + ProfilePage s projekty */
export function HomeHead({lang}: {lang: Lang}) {
    return (
        <>
            {/* textura Země se stáhne souběžně s JS (three.js ji načítá s crossOrigin=anonymous); React ji přesune do <head> */}
            <link rel="preload" href="/textures/earth-1024.webp" as="image" type="image/webp" crossOrigin="anonymous" fetchPriority="high"/>
            <JsonLd id="ld-home" data={homeJsonLd(lang)}/>
        </>
    );
}

export function RootDocument({lang, children}: {lang: Lang; children: React.ReactNode}) {
    return (
        <html lang={lang} dir="ltr">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com"/>
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
                <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt"/>
                <link rel="alternate" type="application/pdf" href={CV_PDF.en} hrefLang="en" title="CV (PDF, English)"/>
                <link rel="alternate" type="application/pdf" href={CV_PDF.cs} hrefLang="cs" title="Životopis (PDF, česky)"/>
            </head>
            <body>
                <div className="root">
                    {children}
                </div>
                <JsonLd id="ld-profile" data={{"@context": "https://schema.org", "@graph": personLd(lang)}}/>
            </body>
        </html>
    );
}
