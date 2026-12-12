// Renders every .md under DOCS_DIR to PDF, as close to GitHub's rendering as possible:
//  1. Mermaid blocks are pre-rendered to SVG with mermaid-cli (same engine GitHub uses).
//  2. The Markdown is rendered to HTML by GitHub's own API (POST /markdown, mode=gfm),
//     so tables, task lists, alerts, emoji shortcodes and syntax highlighting match github.com.
//  3. The HTML is wrapped in github-markdown-css and printed to PDF by headless Chrome.
//
// Usage: node .github/pdf-render/render-pdfs.mjs <docsDir> <outDir>   (run from repo root)
// Env:   GITHUB_TOKEN (required), GITHUB_REPOSITORY (owner/repo, for #123 / @user links)

import { readFile, writeFile, mkdir, readdir, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

const [docsDir = 'docs', outDir = 'out'] = process.argv.slice(2);
const token = process.env.GITHUB_TOKEN;
const repo = process.env.GITHUB_REPOSITORY;
if (!token) throw new Error('GITHUB_TOKEN is not set');

const nodeModules = path.join(path.dirname(fileURLToPath(import.meta.url)), 'node_modules');
const mmdc = path.join(nodeModules, '@mermaid-js', 'mermaid-cli', 'src', 'cli.js');
const cssPath = path.join(nodeModules, 'github-markdown-css', 'github-markdown-light.css');
const puppeteerCfg = path.resolve('.puppeteer.json');
const chromeArgs = ['--no-sandbox', '--disable-setuid-sandbox']; // Ubuntu 24.04 AppArmor blocks the sandbox
await writeFile(puppeteerCfg, JSON.stringify({ args: chromeArgs }));

// Print typography. github-markdown-css is a screen stylesheet (16px = 12pt body, px-based gaps);
// printed 1:1 it fits little on a page. These knobs set the print scale; everything else is relative.
const BODY_PT = 10;         // body text; headings, lists and spacing scale with it (em)
const TABLE_PT = 9;         // tables are the densest content, one step below body
const DIAGRAM_SCALE = 0.8;  // Mermaid text is 16px (12pt) at natural size; 0.8 brings it to ~body size
const PAGE_MARGIN = { top: '12mm', bottom: '14mm', left: '12mm', right: '12mm' }; // bottom leaves room for the page number

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.isFile() && e.name.toLowerCase().endsWith('.md') && !e.name.startsWith('.__render')) yield p;
  }
}

async function githubMarkdown(text) {
  const res = await fetch('https://api.github.com/markdown', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
    body: JSON.stringify({ text, mode: 'gfm', ...(repo && { context: repo }) }),
  });
  if (!res.ok) throw new Error(`GitHub markdown API ${res.status}: ${await res.text()}`);
  return res.text();
}

const browser = await puppeteer.launch({ args: chromeArgs });
const temps = [];
let count = 0;

try {
  for await (const src of walk(docsDir)) {
    const dir = path.dirname(src);
    const rel = path.relative(docsDir, src);
    const pdf = path.join(outDir, rel.replace(/\.md$/i, '.pdf'));
    await mkdir(path.dirname(pdf), { recursive: true });
    console.log(`Rendering ${src} -> ${pdf}`);

    let md = await readFile(src, 'utf8');
    // Temp names come from a counter, not the source name: mmdc writes ![diagram](./<tmp>-N.svg),
    // and a path with spaces or commas is not a valid Markdown image link.
    const tag = `.__render_${count}`;

    // 1. Mermaid -> SVG files next to the source, so relative paths keep working.
    if (/^\s*(```|~~~)\s*mermaid/m.test(md)) {
      const tmpMd = path.join(dir, `${tag}.md`);
      temps.push(tmpMd);
      execFileSync(process.execPath, [mmdc, '-i', src, '-o', tmpMd, '-e', 'svg', '-b', 'white', '-p', puppeteerCfg, '-q'], { stdio: 'inherit' });
      md = await readFile(tmpMd, 'utf8');
      for (const f of await readdir(dir)) {
        if (!f.startsWith(`${tag}-`)) continue;
        const svgPath = path.join(dir, f);
        temps.push(svgPath);
        // mmdc emits width="100%" + style="max-width:Npx"; pin the natural size like github.com shows it.
        let svg = await readFile(svgPath, 'utf8');
        const m = svg.match(/max-width:\s*([\d.]+)px/);
        // DIAGRAM_SCALE shrinks the whole diagram (the viewBox keeps proportions), so its text matches the body.
        if (m) svg = svg.replace(/<svg([^>]*?)\swidth="100%"/, `<svg$1 width="${(m[1] * DIAGRAM_SCALE).toFixed(1)}"`);
        await writeFile(svgPath, svg);
      }
    }

    // 2. GitHub's renderer.
    const body = await githubMarkdown(md);

    // 3. Wrap and print. The HTML file sits next to the source so relative images resolve.
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="${pathToFileURL(cssPath)}">
<style>
  body { margin: 0; }
  .markdown-body { box-sizing: border-box; max-width: 980px; margin: 0 auto; padding: 0; }

  /* Type scale (overrides github-markdown-css; same specificity, later wins). */
  .markdown-body { font-size: ${BODY_PT}pt; line-height: 1.4; }
  .markdown-body h1, .markdown-body h2, .markdown-body h3,
  .markdown-body h4, .markdown-body h5, .markdown-body h6 { margin-top: 1.1em; margin-bottom: .4em; line-height: 1.25; }
  .markdown-body h1 { font-size: 1.6em; }   /* 16pt */
  .markdown-body h2 { font-size: 1.35em; }  /* 13.5pt: tétel title, Irodalom */
  .markdown-body h3 { font-size: 1.15em; }  /* 11.5pt: sections */
  .markdown-body h4 { font-size: 1.05em; }  /* 10.5pt: subsections */
  .markdown-body h1, .markdown-body h2 { padding-bottom: .2em; }
  .markdown-body > :first-child { margin-top: 0 !important; }
  .markdown-body p, .markdown-body blockquote, .markdown-body ul, .markdown-body ol, .markdown-body dl,
  .markdown-body table, .markdown-body pre, .markdown-body details,
  .markdown-body .markdown-alert { margin-bottom: .6em; }
  .markdown-body li + li { margin-top: .15em; }
  .markdown-body hr { height: 2px; margin: 1em 0; }
  .markdown-body blockquote, .markdown-body .markdown-alert { padding: .1em .8em; }
  .markdown-body table { font-size: ${TABLE_PT}pt; line-height: 1.3; }
  .markdown-body table th, .markdown-body table td { padding: 3px 7px; }

  /* Page breaks. Tables may break between rows (the header repeats); a whole table jumping
     to the next page left half-empty pages. Short blocks and images stay together. */
  .markdown-body pre, .markdown-body img, .markdown-body blockquote,
  .markdown-body .markdown-alert, .markdown-body tr { break-inside: avoid; }
  .markdown-body thead { display: table-header-group; }
  .markdown-body h1, .markdown-body h2, .markdown-body h3, .markdown-body h4 { break-after: avoid; }
  .markdown-body p, .markdown-body li { orphans: 3; widows: 3; }

  .markdown-body pre { white-space: pre-wrap; word-break: break-word; }
  /* github-markdown-css makes tables scrollable blocks; in print the overflow is clipped, so fit them to the page. */
  .markdown-body table { display: table; width: 100%; max-width: 100%; overflow: visible; }
  .markdown-body table th, .markdown-body table td { overflow-wrap: break-word; }
  .markdown-body img { max-width: 100%; max-height: 250mm; object-fit: contain; }
  .markdown-body p:has(img[src*=".__render_"]) { text-align: center; } /* github.com centers mermaid */
  .markdown-body .anchor, .markdown-body .octicon-link { display: none; }
</style></head>
<body><article class="markdown-body">${body}</article></body></html>`;
    const htmlFile = path.join(dir, `${tag}.html`);
    temps.push(htmlFile);
    await writeFile(htmlFile, html);

    const page = await browser.newPage();
    await page.goto(pathToFileURL(path.resolve(htmlFile)).href, { waitUntil: 'networkidle0', timeout: 120000 });
    await page.pdf({
      path: pdf, format: 'A4', printBackground: true,
      margin: PAGE_MARGIN,
      displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate: '<div style="font-size:8px;width:100%;text-align:center;color:#666"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
    });
    await page.close();
    count++;
  }
} finally {
  await browser.close();
  await Promise.all([...temps, puppeteerCfg].map(f => rm(f, { force: true })));
}

if (count === 0) throw new Error(`No .md files found under ${docsDir}`);
console.log(`Rendered ${count} PDF(s).`);
