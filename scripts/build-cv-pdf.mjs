/*
 * Vytiskne životopis do PDF ke stažení: public/cv/Zdenek-Mazurak-CV.pdf (EN)
 * a public/cv/Zdenek-Mazurak-CV-cs.pdf (CZ). Zdrojem je stejná HTML stránka
 * jako /en/cv/ a /cv/ — PDF tak nikdy neutíká od webu.
 *
 *   npx next build && node scripts/build-cv-pdf.mjs
 *
 * Potřebuje Chromium: CHROME=/cesta/k/chrome, jinak zkusí Playwright cache
 * (~/.cache/ms-playwright) a chromium v PATH. PDF se commitují do repa
 * (GitHub Pages build je jen `next build`), takže po změně CV skript pusť znovu.
 */
import {createServer} from "node:http";
import {readFile, readdir, mkdir, stat} from "node:fs/promises";
import {existsSync} from "node:fs";
import {execFile, execFileSync} from "node:child_process";
import {promisify} from "node:util";
import {dirname, extname, join, normalize} from "node:path";
import {fileURLToPath} from "node:url";
import {homedir} from "node:os";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "out");
const DEST = join(ROOT, "public/cv");

const TARGETS = [
    {path: "/en/cv/", file: "Zdenek-Mazurak-CV.pdf"},
    {path: "/cv/", file: "Zdenek-Mazurak-CV-cs.pdf"},
];

async function findChrome() {
    if (process.env.CHROME) return process.env.CHROME;
    const cache = join(homedir(), ".cache/ms-playwright");
    if (existsSync(cache)) {
        for (const dir of (await readdir(cache)).filter((d) => d.startsWith("chromium-")).sort().reverse()) {
            for (const sub of ["chrome-linux64/chrome", "chrome-linux/chrome", "chrome-mac/Chromium.app/Contents/MacOS/Chromium"]) {
                const p = join(cache, dir, sub);
                if (existsSync(p)) return p;
            }
        }
    }
    for (const bin of ["chromium", "chromium-browser", "google-chrome"]) {
        try {
            return execFileSync("which", [bin]).toString().trim();
        } catch {
            // další kandidát
        }
    }
    throw new Error("Chromium nenalezen — nastav CHROME=/cesta/k/chrome");
}

const MIME = {".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2"};

if (!existsSync(join(OUT, "en/cv/index.html"))) {
    console.error("Chybí out/en/cv/index.html — nejdřív `npx next build`");
    process.exit(1);
}

const server = createServer(async (req, res) => {
    let p = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
    let file = join(OUT, p);
    try {
        if ((await stat(file)).isDirectory()) file = join(file, "index.html");
        res.writeHead(200, {"Content-Type": MIME[extname(file)] ?? "application/octet-stream"});
        res.end(await readFile(file));
    } catch {
        res.writeHead(404).end();
    }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;
const chrome = await findChrome();
await mkdir(DEST, {recursive: true});

try {
    for (const t of TARGETS) {
        const pdf = join(DEST, t.file);
        // asynchronně — server výše běží ve stejném procesu a musí stíhat odpovídat
        await promisify(execFile)(chrome, [
            "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
            "--no-pdf-header-footer", "--run-all-compositor-stages-before-draw",
            "--virtual-time-budget=8000",
            `--print-to-pdf=${pdf}`,
            `${base}${t.path}`,
        ], {timeout: 90_000});
        console.log(`✓ ${t.path} → public/cv/${t.file} (${Math.round((await stat(pdf)).size / 1024)} kB)`);
    }
} finally {
    server.close();
}
