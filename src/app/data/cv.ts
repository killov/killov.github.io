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
    subline: "PHP · TypeScript · C#/.NET · AI-native development — Head of Backend Development at Worldee",
    location: "Olomouc, Czechia · remote",
    summary: [
        "Hands-on senior engineer with <strong>almost 20 years of programming</strong> and <strong>7 years building a production travel platform</strong>. At Worldee I'm the <strong>#1 backend contributor</strong> of the core monolith — 8,162 commits, 700+ pull requests, 86 of its 130 backend services — across PHP/Nette, React/TypeScript, C#/.NET and AWS.",
        "Having run the project, not just coded it, I think in business terms: I turn product goals into priorities and estimates, discuss trade-offs with product and management and ship what moves the business — tour sales, payments, flights, upsells — without breaking production.",
        "For the last two years I've been all-in on <strong>AI-native development</strong>: I work with Claude Code, MCP servers and parallel agents every day and build my own agent orchestrator, <strong>WorkMux</strong>. That's 5,500+ commits to my own projects in the last 12 months — more than in the decade before — and I still review and verify everything that ships.",
    ],
    stats: [
        {value: "~20", label: "years of programming"},
        {value: "7", label: "years at Worldee, #1 backend author"},
        {value: "8,162", label: "commits to the Worldee monolith"},
        {value: "5,500+", label: "commits in 12 months with AI agents"},
    ],
    experience: [
        {
            title: "Head of Backend Development",
            company: "Worldee.com",
            url: "https://www.worldee.com",
            where: "Olomouc / remote · travel platform for planning and selling trips",
            from: "2019",
            to: null,
            intro: "Core backend engineer of the production monolith (PHP/Nette, React/TypeScript, C#/.NET) since its first API commit in 2019 — from requirements and estimates to deployment and production support.",
            groups: [
                {
                    title: "Ownership & leadership",
                    items: [
                        "<strong>#1 backend contributor</strong>: 43% of all backend commits (57% through 2023), 86 of 130 backend service modules and 562 of 946 database migrations.",
                        "Technical authority for the backend and its main reviewer (160+ reviewed PRs): introduced PHPStan, server-side test suites, the Docker dev environment and the in-house DB migration tool.",
                        "Work directly with product and management — business goals into tickets, estimates and priorities (ClickUp/Jira → Linear) — and keep production healthy: fast incident diagnosis, GC/OOM and timeout tuning, quick rollbacks.",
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
                        "Contributor to the C#/.NET <strong>FlightService</strong> microservice (ScyllaDB, PostgreSQL, Wolverine/SQS) — 286 commits; bank payment matching via KB OAuth.",
                        "Agentic workflow nearly doubled my throughput: ~98 → ~185 commits per month.",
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
                        "Web development (JavaScript/TypeScript) in an international product team.",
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
            desc: "AI agent orchestrator for developers: every agent (Claude Code, Codex) gets its own isolated Docker Compose stack, web terminal and diff review that loops back to the agent — on your machine, driven from a browser or phone. Remote host agent over multiplexed mTLS WebSockets, multi-tenant cloud, OAuth-secured MCP API with 600+ tools, Electron app. <strong>3,600+ commits in 6.5 months</strong> backed by ~4,700 automated test files. This CV was built with it.",
            stack: ["TypeScript", "Next.js", "Bun", "Docker", "PostgreSQL", "Redis", "Electron", "MCP"],
        },
        {
            name: "Ironbean",
            url: "https://github.com/killov/ironbean",
            role: "author, open source",
            period: "2020 –",
            desc: "Dependency-injection / IoC container for TypeScript: constructor, property and method injection, singleton/prototype lifecycles, factories, typed tokens, hierarchical scopes, Proxy-based lazy injection, multi-binding, plugins and a testing container with automocks. 6-package monorepo (React, React Router, Jest, Jasmine), 26 releases, <strong>~15k npm downloads a year</strong>; used in Worldee's production frontend.",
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
            desc: "Drive: multiplayer 3D open world of the whole Czech Republic (~5M buildings from OpenStreetMap and terrain data, tile streaming). OverCup: realtime portal with 35 two-player games, Elo ratings and tournaments, evolved from a 2018 prototype.",
            stack: ["Three.js", "WebGL", "Next.js", "socket.io", "Redis"],
        },
        {
            name: "PHP open source",
            url: "https://packagist.org/packages/killov/",
            role: "author",
            desc: "Sign in with Apple for PHP (~52k Packagist downloads) and a PHPStan extension banning loose comparisons (~48k downloads).",
            stack: ["PHP", "PHPStan"],
        },
    ],
    skills: [
        {title: "Backend", items: ["PHP 8.4", "Nette", "Latte", "C#/.NET", "Node.js", "Bun", "REST & OpenAPI"]},
        {title: "Frontend & mobile", items: ["TypeScript", "React", "Next.js", "MobX", "Three.js", "Flutter/Dart"]},
        {title: "Data & messaging", items: ["MySQL", "PostgreSQL", "ScyllaDB", "Redis", "RabbitMQ", "SQS"]},
        {title: "Cloud & DevOps", items: ["Docker", "Kubernetes/Helm", "Terraform", "AWS", "GitHub Actions", "Grafana", "Sentry"]},
        {title: "Architecture", items: ["Design patterns", "DI / IoC", "State machines", "Event-driven", "Microservices", "Realtime"]},
        {title: "AI", items: ["Claude Code", "AI agents", "MCP servers", "OpenAI & Gemini APIs", "LLM features"]},
        {title: "Integrations", items: ["Stripe", "Flight & hotel APIs", "OAuth 2", "App Store / Google Play", "Firebase"]},
        {title: "Quality", items: ["Code review", "PHPStan", "Playwright", "Unit tests", "CI/CD"]},
    ],
    strengths: [
        "<strong>Hands-on senior who can lead</strong> — owns the code, reviews the team",
        "<strong>Business thinking</strong> — priorities, estimates, trade-offs with product",
        "<strong>AI-native speed</strong> — parallel agents, verified output",
        "<strong>Design patterns</strong> — IoC, factory, proxy, strategy, state machine, observer, plugins; learned deep by building Ironbean",
        "<strong>Production reliability</strong> — calm, fast incident fixes",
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
        strengths: "Strengths",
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
    subline: "PHP · TypeScript · C#/.NET · AI-native vývoj — Head of Backend Development ve Worldee",
    location: "Olomouc · remote",
    summary: [
        "Senior vývojář, který kód píše, ne jen řídí: <strong>programuju skoro 20 let</strong> a <strong>7 let stavím produkční travel platformu</strong>. Ve Worldee jsem <strong>hlavní autor backendu</strong> — 8 162 commitů, 700+ pull requestů, 86 ze 130 backendových služeb — napříč PHP/Nette, React/TypeScriptem, C#/.NET a AWS.",
        "Projekt jsem i řídil, takže myslím byznysově: z cílů produktu dělám priority a odhady, s produktem a vedením řeším kompromisy a dodávám to, co firmě vydělává — prodej zájezdů, platby, letenky, upsely — bez rozbití produkce.",
        "Poslední dva roky jedu naplno v <strong>AI-native vývoji</strong>: s Claude Code, MCP servery a paralelními agenty pracuju denně a stavím vlastní orchestrátor agentů <strong>WorkMux</strong>. Za posledních 12 měsíců přes 5 500 commitů ve vlastních projektech — víc než za celých 10 let předtím — a všechno, co jde ven, si pořád ověřím.",
    ],
    stats: [
        {value: "~20", label: "let programování"},
        {value: "7", label: "let ve Worldee, hlavní autor backendu"},
        {value: "8 162", label: "commitů v monolitu Worldee"},
        {value: "5 500+", label: "commitů za rok s AI agenty"},
    ],
    experience: [
        {
            title: "Head of Backend Development",
            company: "Worldee.com",
            url: "https://www.worldee.com",
            where: "Olomouc / remote · travel platforma pro plánování a prodej cest",
            from: "2019",
            to: null,
            intro: "Hlavní backendový vývojář produkčního monolitu (PHP/Nette, React/TypeScript, C#/.NET) od prvního API commitu v roce 2019 — od zadání a odhadů po nasazení a provoz.",
            groups: [
                {
                    title: "Odpovědnost a vedení",
                    items: [
                        "<strong>Hlavní autor backendu</strong>: 43 % všech backendových commitů (do 2023 57 %), 86 ze 130 backendových služeb a 562 z 946 databázových migrací.",
                        "Technická autorita backendu a jeho hlavní reviewer (160+ zrecenzovaných PR): zavedl jsem PHPStan, serverové testy, Docker dev prostředí a vlastní nástroj na DB migrace.",
                        "Pracuju přímo s produktem a vedením — z byznysových cílů tickety, odhady a priority (ClickUp/Jira → Linear) — a držím produkci zdravou: rychlá diagnostika incidentů, ladění GC/OOM a timeoutů, rychlé revert-y.",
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
                        "Přispívám do C#/.NET mikroservisy <strong>FlightService</strong> (ScyllaDB, PostgreSQL, Wolverine/SQS) — 286 commitů; párování bankovních plateb přes KB OAuth.",
                        "Práce s agenty mi skoro zdvojnásobila tempo: z ~98 na ~185 commitů měsíčně.",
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
                        "Webový vývoj (JavaScript/TypeScript) v mezinárodním produktovém týmu.",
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
            desc: "Orchestrátor AI agentů pro vývojáře: každý agent (Claude Code, Codex) má vlastní izolovaný Docker Compose stack, webový terminál a review diffů, které se vrací agentovi — na tvém stroji, ovládané z prohlížeče i mobilu. Vzdálený agent přes multiplexované mTLS WebSockety, multi-tenant cloud, MCP API za OAuth s 600+ nástroji, Electron. <strong>3 600+ commitů za 6,5 měsíce</strong> a ~4 700 souborů automatických testů. Tenhle životopis vznikl v něm.",
            stack: ["TypeScript", "Next.js", "Bun", "Docker", "PostgreSQL", "Redis", "Electron", "MCP"],
        },
        {
            name: "Ironbean",
            url: "https://github.com/killov/ironbean",
            role: "autor, open source",
            period: "2020 –",
            desc: "Dependency injection / IoC kontejner pro TypeScript: injekce konstruktorem, property i metodou, singleton/prototype životní cykly, factory, typované tokeny, hierarchické scopes, lazy injekce přes Proxy, multi-binding, pluginy a testovací kontejner s automocky. Monorepo 6 balíčků (React, React Router, Jest, Jasmine), 26 vydání, <strong>~15 tisíc stažení z npm ročně</strong>; běží v produkčním frontendu Worldee.",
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
            desc: "Drive: multiplayer 3D open world celého Česka (~5 milionů budov z OpenStreetMap a výškových dat, streamování po dlaždicích). OverCup: realtime portál s 35 hrami pro dva, Elo žebříčkem a turnaji, vyrostl z prototypu z roku 2018.",
            stack: ["Three.js", "WebGL", "Next.js", "socket.io", "Redis"],
        },
        {
            name: "PHP open source",
            url: "https://packagist.org/packages/killov/",
            role: "autor",
            desc: "Sign in with Apple pro PHP (~52 tisíc stažení z Packagistu) a PHPStan rozšíření zakazující volné porovnání (~48 tisíc stažení).",
            stack: ["PHP", "PHPStan"],
        },
    ],
    skills: [
        {title: "Backend", items: ["PHP 8.4", "Nette", "Latte", "C#/.NET", "Node.js", "Bun", "REST a OpenAPI"]},
        {title: "Frontend a mobil", items: ["TypeScript", "React", "Next.js", "MobX", "Three.js", "Flutter/Dart"]},
        {title: "Data a fronty", items: ["MySQL", "PostgreSQL", "ScyllaDB", "Redis", "RabbitMQ", "SQS"]},
        {title: "Cloud a DevOps", items: ["Docker", "Kubernetes/Helm", "Terraform", "AWS", "GitHub Actions", "Grafana", "Sentry"]},
        {title: "Architektura", items: ["Návrhové vzory", "DI / IoC", "Stavové automaty", "Event-driven", "Mikroservices", "Realtime"]},
        {title: "AI", items: ["Claude Code", "AI agenti", "MCP servery", "OpenAI a Gemini API", "LLM funkce"]},
        {title: "Integrace", items: ["Stripe", "API letenek a hotelů", "OAuth 2", "App Store / Google Play", "Firebase"]},
        {title: "Kvalita", items: ["Code review", "PHPStan", "Playwright", "Unit testy", "CI/CD"]},
    ],
    strengths: [
        "<strong>Hands-on senior, který umí vést</strong> — vlastní kód, review týmu",
        "<strong>Byznysové myšlení</strong> — priority, odhady, kompromisy s produktem",
        "<strong>Rychlost s AI</strong> — paralelní agenti, ověřený výsledek",
        "<strong>Návrhové vzory</strong> — IoC, factory, proxy, strategy, stavový automat, observer, pluginy; do hloubky díky Ironbeanu",
        "<strong>Spolehlivá produkce</strong> — klidné a rychlé opravy incidentů",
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
        strengths: "Silné stránky",
        education: "Vzdělání",
        languages: "Jazyky",
        beyond: "Mimo práci",
        present: "dosud",
        footer: "Zdeněk Mazurák · životopis",
        pdfNote: "Anglický životopis ke stažení (PDF)",
    },
};

export const cv: Record<Lang, Cv> = {cs, en};
