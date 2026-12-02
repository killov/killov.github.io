/**
 * Obsah životopisu — /cv/, /en/cv/ a PDF ke stažení (scripts/build-cv-pdf.mjs).
 * Fakta drž v souladu s profile.ts a i18n.ts; po změně přegeneruj PDF.
 * V textech je povolené jednoduché HTML (<strong>), nic víc.
 */
import type {Lang} from "../i18n";
import {CV_PDF} from "../cvLinks";

export interface CvJob {
    title: string;
    company: string;
    url?: string;
    where?: string;
    /** YYYY nebo YYYY-MM */
    from: string;
    to: string | null;
    intro?: string;
    groups: {title?: string; items: string[]}[];
    stack?: string[];
}

export interface CvProject {
    name: string;
    url?: string;
    role: string;
    period?: string;
    desc: string;
    stack: string[];
}

export interface Cv {
    headline: string;
    subline: string;
    location: string;
    summary: string[];
    stats: {value: string; label: string}[];
    experience: CvJob[];
    projects: CvProject[];
    skills: {title: string; items: string[]}[];
    strengths: string[];
    education: {title: string; school: string; period: string}[];
    languages: string[];
    beyond: string;
    labels: {
        toolbar: string;
        back: string;
        otherLang: string;
        downloads: {label: string; href: string; primary?: boolean}[];
        summary: string;
        experience: string;
        projects: string;
        skills: string;
        strengths: string;
        education: string;
        languages: string;
        beyond: string;
        present: string;
        footer: string;
        pdfNote: string;
    };
}

const en: Cv = {
    headline: "Senior Full-stack / Backend Engineer",
    subline: "PHP · TypeScript · C#/.NET · Head of Backend Development at Worldee",
    location: "Olomouc, Czechia · remote",
    summary: [
        "I've worked on Worldee since 2019. I built the mobile API and the booking system customers use to order and pay for tours. Most of my backend work is in PHP and Nette. I also contribute to the flight service in C#.",
        "I work with the product team to decide what to build, estimate the work and support it in production. I develop WorkMux and use it in my day-to-day work to assign tasks to AI agents and review the code they propose.",
    ],
    stats: [
        {value: "~20", label: "years of programming"},
        {value: "7", label: "years at Worldee"},
        {value: "86/130", label: "Worldee backend services I built"},
    ],
    experience: [
        {
            title: "Head of Backend Development",
            company: "Worldee.com",
            url: "https://www.worldee.com",
            where: "Olomouc / remote · travel platform for planning and selling trips",
            from: "2019",
            to: null,
            intro: "My work spans API design, implementation, deployment and production support.",
            groups: [
                {
                    title: "Ownership & leadership",
                    items: [
                        "I wrote 86 of the 130 service modules in the backend monolith and 562 of its 946 database migrations.",
                        "I review backend changes and introduced PHPStan, server-side tests, a Docker development environment and a database migration tool.",
                        "I investigate memory exhaustion and timeouts in production and roll back releases when needed.",
                    ],
                },
                {
                    title: "Product & commerce (2019 – 2023)",
                    items: [
                        "Built the <strong>REST API for the mobile app from scratch</strong>: token auth, Google/Facebook/Apple sign-in, JSON-schema validation, auto-generated docs and typed client models.",
                        "Built the <strong>tour sales & ordering system</strong>: order lifecycle on a state machine, <strong>Stripe</strong> payment links, webhooks, deposits and QR payments, trip pricing and auto-generated tour dates.",
                        "Travel supply: flights (Kiwi/Tequila, Skyscanner) with price alerts and history, hotels (TravelFusion, RateHawk, Booking via Apify), car rentals (DiscoverCars), insurance.",
                        "Growth features: in-app subscriptions (Google Play, App Store), Firebase push with deep links, group chat, reviews, mailing, partner admin with statistics and a Public API.",
                    ],
                },
                {
                    title: "Architecture & platform",
                    items: [
                        "Introduced <strong>event-driven processing</strong>: a Pub/Sub layer over RabbitMQ and AWS SQS, background workers and AWS Lambda jobs; Redis for cache and sessions.",
                        "Drove platform upgrades <strong>PHP 7 → 7.4 → 8.2 → 8.4</strong> incl. Docker images; SQL and index optimisation of trip search.",
                        "Frontend foundations in React/MobX/TypeScript (router, DI container — my Ironbean — Storybook), Flutter trip editor for the mobile app, Photoshow video generator (Next.js + ffmpeg).",
                        "Infrastructure: Docker, Kubernetes/Helm, Terraform, AWS (S3, SQS, IAM, Lambda), GitHub Actions, Grafana, Sentry.",
                    ],
                },
                {
                    title: "AI in production (2024 –)",
                    items: [
                        "LLM features: OpenAI/Gemini content generation, translations and audio guides, AI extraction of PDF vouchers and e-mails.",
                        "Built an <strong>OAuth2 MCP server</strong> and an AI agent that edits customers' trips; set up Claude Code devcontainers and skills for the team.",
                        "Contributor to the C#/.NET <strong>FlightService</strong> microservice (ScyllaDB, PostgreSQL, Wolverine/SQS); bank payment matching via KB OAuth.",
                    ],
                },
            ],
            stack: ["PHP 8.4", "Nette", "React", "TypeScript", "MobX", "C#/.NET", "MySQL", "PostgreSQL", "ScyllaDB", "Redis", "RabbitMQ", "SQS", "Stripe", "AWS", "Kubernetes"],
        },
        {
            title: "Software Developer",
            company: "Quadient",
            url: "https://www.quadient.com",
            where: "Olomouc · international customer-communication software company",
            from: "2018",
            to: "2020",
            groups: [
                {
                    items: [
                        "I worked on the backend in Java with Spring and on the web application in JavaScript and TypeScript as part of an international product team.",
                        "First big-company experience — agile process, code reviews, a large shared codebase — in parallel with my start at Worldee.",
                    ],
                },
            ],
        },
    ],
    projects: [
        {
            name: "WorkMux",
            url: "https://www.workmux.com",
            role: "founder & sole developer",
            period: "2025 –",
            desc: "WorkMux runs coding agents in separate Docker Compose environments. Developers can review changes in a browser and send feedback directly to the agent. Teams can link tasks to company goals.",
            stack: ["TypeScript", "Next.js", "Bun", "Docker", "PostgreSQL", "Redis", "Electron", "MCP"],
        },
        {
            name: "Ironbean",
            url: "https://github.com/killov/ironbean",
            role: "author, open source",
            period: "2020 –",
            desc: "Dependency-injection / IoC container for TypeScript: constructor, property and method injection, singleton/prototype lifecycles, factories, typed tokens, hierarchical scopes, Proxy-based lazy injection, multi-binding, plugins and a testing container with automocks. 6-package monorepo (React, React Router, Jest, Jasmine), 26 releases. Worldee uses Ironbean in its production frontend.",
            stack: ["TypeScript", "DI / IoC", "React", "Jest"],
        },
        {
            name: "Nowity · Nowity Space",
            role: "author",
            period: "2025 –",
            desc: "Realtime data framework on npm over PostgreSQL logical replication: query-level subscriptions with in-query permissions, per-transaction patches into a MobX identity map, Ironbean classes as typed RPC contracts. On top: a multi-tenant CMS and Next.js hosting with a database per tenant.",
            stack: ["TypeScript", "PostgreSQL", "MobX", "Next.js", "WebSocket"],
        },
        {
            name: "SecondBrain",
            role: "author",
            period: "2026",
            desc: "Notion-style knowledge base with a self-implemented OAuth 2.1 server (PKCE, dynamic client registration, token rotation) protecting a 74-tool MCP server, so AI clients can search and edit my notes.",
            stack: ["TypeScript", "OAuth 2.1", "MCP"],
        },
        {
            name: "Drive · OverCup",
            url: "https://drive.in.workmux.com/",
            role: "games",
            desc: "Drive: multiplayer 3D open world of the whole Czech Republic (~5M buildings from OpenStreetMap and terrain data, tile streaming). OverCup: realtime portal with 35 two-player games on my Nowity framework (PostgreSQL), Elo ratings and tournaments.",
            stack: ["Three.js", "WebGL", "Next.js", "Nowity", "PostgreSQL"],
        },
        {
            name: "PHP open source",
            url: "https://packagist.org/packages/killov/",
            role: "author",
            desc: "Sign in with Apple for PHP and a PHPStan extension banning loose comparisons.",
            stack: ["PHP", "PHPStan"],
        },
    ],
    skills: [
        {title: "Backend", items: ["PHP 8.4", "Nette", "Latte", "C#/.NET", "Java", "Spring", "Node.js", "Bun", "REST & OpenAPI"]},
        {title: "Frontend & mobile", items: ["TypeScript", "React", "Next.js", "MobX", "Three.js", "Flutter/Dart"]},
        {title: "Data & messaging", items: ["MySQL", "PostgreSQL", "ScyllaDB", "Redis", "RabbitMQ", "SQS"]},
        {title: "Cloud & DevOps", items: ["Docker", "Kubernetes/Helm", "Terraform", "AWS", "GitHub Actions", "Grafana", "Sentry"]},
        {title: "Architecture", items: ["Design patterns", "DI / IoC", "State machines", "Event-driven", "Microservices", "Realtime"]},
        {title: "AI", items: ["Claude Code", "AI agents", "MCP servers", "OpenAI & Gemini APIs", "LLM features"]},
        {title: "Integrations", items: ["Stripe", "Flight & hotel APIs", "OAuth 2", "App Store / Google Play", "Firebase"]},
        {title: "Quality", items: ["Code review", "PHPStan", "Playwright", "Unit tests", "CI/CD"]},
    ],
    strengths: [
        "I discuss scope, priorities and estimates with product and management.",
        "I review changes from colleagues and coding agents before deployment.",
    ],
    education: [
        {title: "Bc., Computer Science", school: "Palacký University Olomouc", period: "2015 – 2019"},
        {title: "Electrical engineering", school: "VOŠ a SPŠE Olomouc (technical high school)", period: "2011 – 2015"},
    ],
    languages: ["Czech — native", "English — professional technical (documentation, code, reviews)"],
    beyond: "I've built games since school — my first browser strategy game is older than my GitHub account — and I still build 3D multiplayer worlds for fun. And I run.",
    labels: {
        toolbar: "CV actions",
        back: "Back to the 3D site",
        otherLang: "Česky",
        downloads: [{label: "⤓ Download PDF", href: CV_PDF.en, primary: true}],
        summary: "Profile",
        experience: "Experience",
        projects: "Selected projects",
        skills: "Skills",
        strengths: "How I work",
        education: "Education",
        languages: "Languages",
        beyond: "Beyond work",
        present: "present",
        footer: "Zdeněk Mazurák · CV",
        pdfNote: "Download this CV as PDF",
    },
};

const cs: Cv = {
    headline: "Senior full-stack / backend vývojář",
    subline: "PHP · TypeScript · C#/.NET · Head of Backend Development ve Worldee",
    location: "Olomouc · remote",
    summary: [
        "Od roku 2019 vyvíjím cestovní platformu Worldee. Napsal jsem API pro mobilní aplikaci a systém, přes který si zákazníci objednávají a platí zájezdy. Backend vyvíjím hlavně v PHP a Nette, v C# přispívám do služby pro letenky.",
        "S produktovým týmem vybírám, co má smysl vyvinout, odhaduji pracnost a po nasazení se starám o provoz. Při běžné práci mi pomáhá WorkMux, který sám vyvíjím. Zadávám v něm úkoly AI agentům a kontroluji změny, které navrhnou.",
    ],
    stats: [
        {value: "~20", label: "let programování"},
        {value: "7", label: "let ve Worldee"},
        {value: "86/130", label: "backendových služeb Worldee jsem postavil"},
    ],
    experience: [
        {
            title: "Head of Backend Development",
            company: "Worldee.com",
            url: "https://www.worldee.com",
            where: "Olomouc / remote · travel platforma pro plánování a prodej cest",
            from: "2019",
            to: null,
            intro: "Navrhuji API, píšu a kontroluji kód a řeším provozní incidenty.",
            groups: [
                {
                    title: "Odpovědnost a vedení",
                    items: [
                        "V backendovém monolitu jsem napsal 86 ze 130 modulů služeb a 562 z 946 databázových migrací.",
                        "Kontroluji změny v backendu. Zavedl jsem PHPStan, serverové testy, vývojové prostředí v Dockeru a nástroj pro databázové migrace.",
                        "V produkci řeším nedostatek paměti a překročení časových limitů. Podle potřeby vracím nasazení na předchozí verzi.",
                    ],
                },
                {
                    title: "Produkt a obchod (2019 – 2023)",
                    items: [
                        "Od nuly jsem postavil <strong>REST API pro mobilní aplikaci</strong>: tokenová autentizace, přihlášení přes Google/Facebook/Apple, validace JSON schématy, generovaná dokumentace a typované klientské modely.",
                        "Postavil jsem <strong>prodejní systém zájezdů</strong>: životní cyklus objednávky na stavovém automatu, <strong>Stripe</strong> platební odkazy, webhooky, zálohy a QR platby, nacenění tripů a automatické generování termínů.",
                        "Napojení dodavatelů: letenky (Kiwi/Tequila, Skyscanner) s hlídáním a historií cen, hotely (TravelFusion, RateHawk, Booking přes Apify), půjčovny aut (DiscoverCars), pojištění.",
                        "Růstové funkce: předplatné v aplikacích (Google Play, App Store), Firebase push s deeplinky, skupinový chat, recenze, mailing, partnerská administrace se statistikami a Public API.",
                    ],
                },
                {
                    title: "Architektura a platforma",
                    items: [
                        "Zavedl jsem <strong>event-driven zpracování</strong>: Pub/Sub vrstva nad RabbitMQ a AWS SQS, workery na pozadí a AWS Lambda joby; Redis pro cache a session.",
                        "Táhl jsem upgrady platformy <strong>PHP 7 → 7.4 → 8.2 → 8.4</strong> vč. Docker image; optimalizace SQL a indexů ve vyhledávání tripů.",
                        "Základy frontendu v React/MobX/TypeScriptu (router, DI kontejner — můj Ironbean — Storybook), editor tripů ve Flutteru pro mobilní aplikaci, generátor videí Photoshow (Next.js + ffmpeg).",
                        "Infrastruktura: Docker, Kubernetes/Helm, Terraform, AWS (S3, SQS, IAM, Lambda), GitHub Actions, Grafana, Sentry.",
                    ],
                },
                {
                    title: "AI v produkci (2024 –)",
                    items: [
                        "LLM funkce: generování obsahu, překlady a audio průvodci přes OpenAI/Gemini, AI vytěžování PDF voucherů a e-mailů.",
                        "Postavil jsem <strong>OAuth2 MCP server</strong> a AI agenta, který upravuje zákazníkům tripy; pro tým nastavil Claude Code devcontainery a skilly.",
                        "Přispívám do C#/.NET mikroservisy <strong>FlightService</strong> (ScyllaDB, PostgreSQL, Wolverine/SQS); párování bankovních plateb přes KB OAuth.",
                    ],
                },
            ],
            stack: ["PHP 8.4", "Nette", "React", "TypeScript", "MobX", "C#/.NET", "MySQL", "PostgreSQL", "ScyllaDB", "Redis", "RabbitMQ", "SQS", "Stripe", "AWS", "Kubernetes"],
        },
        {
            title: "Software Developer",
            company: "Quadient",
            url: "https://www.quadient.com",
            where: "Olomouc · mezinárodní firma, software pro zákaznickou komunikaci",
            from: "2018",
            to: "2020",
            groups: [
                {
                    items: [
                        "V mezinárodním produktovém týmu jsem vyvíjel backend v Javě se Springem a webovou aplikaci v JavaScriptu a TypeScriptu.",
                        "První velká firma — agilní proces, code review, velká sdílená codebase — souběžně s nástupem do Worldee.",
                    ],
                },
            ],
        },
    ],
    projects: [
        {
            name: "WorkMux",
            url: "https://www.workmux.com",
            role: "zakladatel a jediný vývojář",
            period: "2025 –",
            desc: "WorkMux spouští vývojové agenty v oddělených prostředích Docker Compose. Vývojář si v prohlížeči projde změny a připomínky pošle přímo agentovi. Tým může úkoly propojit s firemními cíli.",
            stack: ["TypeScript", "Next.js", "Bun", "Docker", "PostgreSQL", "Redis", "Electron", "MCP"],
        },
        {
            name: "Ironbean",
            url: "https://github.com/killov/ironbean",
            role: "autor, open source",
            period: "2020 –",
            desc: "Dependency injection / IoC kontejner pro TypeScript: injekce konstruktorem, property i metodou, singleton/prototype životní cykly, factory, typované tokeny, hierarchické scopes, lazy injekce přes Proxy, multi-binding, pluginy a testovací kontejner s automocky. Monorepo 6 balíčků (React, React Router, Jest, Jasmine), 26 vydání. Worldee používá Ironbean v produkčním frontendu.",
            stack: ["TypeScript", "DI / IoC", "React", "Jest"],
        },
        {
            name: "Nowity · Nowity Space",
            role: "autor",
            period: "2025 –",
            desc: "Realtime datový framework na npm nad logickou replikací PostgreSQL: odběry celých dotazů s oprávněními přímo v dotazu, patche po transakcích do MobX identity mapy, Ironbean třídy jako typované RPC kontrakty. Nad tím multi-tenant CMS a hosting Next.js webů s databází pro každého tenanta.",
            stack: ["TypeScript", "PostgreSQL", "MobX", "Next.js", "WebSocket"],
        },
        {
            name: "SecondBrain",
            role: "autor",
            period: "2026",
            desc: "Znalostní báze à la Notion s vlastním OAuth 2.1 serverem (PKCE, dynamická registrace klientů, rotace tokenů), který chrání MCP server se 74 nástroji — do poznámek tak čtou a píšou i AI klienti.",
            stack: ["TypeScript", "OAuth 2.1", "MCP"],
        },
        {
            name: "Drive · OverCup",
            url: "https://drive.in.workmux.com/",
            role: "hry",
            desc: "Drive: multiplayer 3D open world celého Česka (~5 milionů budov z OpenStreetMap a výškových dat, streamování po dlaždicích). OverCup: realtime portál s 35 hrami pro dva na mém frameworku Nowity (PostgreSQL), Elo žebříček a turnaje, vyrostl z prototypu z roku 2018.",
            stack: ["Three.js", "WebGL", "Next.js", "Nowity", "PostgreSQL"],
        },
        {
            name: "PHP open source",
            url: "https://packagist.org/packages/killov/",
            role: "autor",
            desc: "Sign in with Apple pro PHP a PHPStan rozšíření zakazující volné porovnání.",
            stack: ["PHP", "PHPStan"],
        },
    ],
    skills: [
        {title: "Backend", items: ["PHP 8.4", "Nette", "Latte", "C#/.NET", "Java", "Spring", "Node.js", "Bun", "REST a OpenAPI"]},
        {title: "Frontend a mobil", items: ["TypeScript", "React", "Next.js", "MobX", "Three.js", "Flutter/Dart"]},
        {title: "Data a fronty", items: ["MySQL", "PostgreSQL", "ScyllaDB", "Redis", "RabbitMQ", "SQS"]},
        {title: "Cloud a DevOps", items: ["Docker", "Kubernetes/Helm", "Terraform", "AWS", "GitHub Actions", "Grafana", "Sentry"]},
        {title: "Architektura", items: ["Návrhové vzory", "DI / IoC", "Stavové automaty", "Event-driven", "Mikroservices", "Realtime"]},
        {title: "AI", items: ["Claude Code", "AI agenti", "MCP servery", "OpenAI a Gemini API", "LLM funkce"]},
        {title: "Integrace", items: ["Stripe", "API letenek a hotelů", "OAuth 2", "App Store / Google Play", "Firebase"]},
        {title: "Kvalita", items: ["Code review", "PHPStan", "Playwright", "Unit testy", "CI/CD"]},
    ],
    strengths: [
        "S produktovým týmem a vedením domlouvám rozsah práce, priority a odhady.",
        "Před nasazením kontroluji změny od kolegů i kód vytvořený s pomocí AI.",
    ],
    education: [
        {title: "Bc., Informatika", school: "Univerzita Palackého v Olomouci", period: "2015 – 2019"},
        {title: "Elektrotechnika", school: "VOŠ a SPŠE Olomouc", period: "2011 – 2015"},
    ],
    languages: ["Čeština — rodilý mluvčí", "Angličtina — technická (dokumentace, kód, review)"],
    beyond: "Hry stavím od školy — moje první prohlížečová strategie je starší než můj GitHub účet — a 3D multiplayer světy stavím pro radost dodnes. A běhám.",
    labels: {
        toolbar: "Akce životopisu",
        back: "Zpět na 3D web",
        otherLang: "English",
        downloads: [
            {label: "⤓ PDF česky", href: CV_PDF.cs, primary: true},
            {label: "⤓ PDF English", href: CV_PDF.en},
        ],
        summary: "Profil",
        experience: "Praxe",
        projects: "Vybrané projekty",
        skills: "Dovednosti",
        strengths: "Jak pracuji",
        education: "Vzdělání",
        languages: "Jazyky",
        beyond: "Mimo práci",
        present: "dosud",
        footer: "Zdeněk Mazurák · životopis",
        pdfNote: "Anglický životopis ke stažení (PDF)",
    },
};

export const cv: Record<Lang, Cv> = {cs, en};
