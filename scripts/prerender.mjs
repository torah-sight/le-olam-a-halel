// Turns the Rsbuild output into a static site: dist/site/{en,ru,he}/index.html plus a root redirect.
import {mkdir, readFile, readdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

/** Project root. */
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Browser build: the deployable site. */
const SITE_DIR = path.join(ROOT, 'dist', 'site');

/** Node build with `renderPages()`. */
const SERVER_DIR = path.join(ROOT, 'dist', 'server');

/** Characters escaped in HTML text and attributes. */
const HTML_ESCAPES = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'};

/** Matches one character that needs escaping. */
const HTML_ESCAPE_RE = /[&<>"']/gu;

/**
 * Replaces one character with its HTML entity.
 *
 * @param char - character to escape
 */
function escapeChar(char) {
    return HTML_ESCAPES[char];
}

/**
 * Escapes text for HTML content and attribute values.
 *
 * @param text - raw text
 */
function escapeHtml(text) {
    return text.replace(HTML_ESCAPE_RE, escapeChar);
}

/**
 * Builds one hreflang alternate link.
 *
 * @param page - rendered page
 */
function alternateLink(page) {
    return `<link rel="alternate" hreflang="${page.locale}" href="${page.path}" />`;
}

/**
 * Head tags shared by every page: description and language alternates.
 *
 * @param page - page being written
 * @param pages - every language version
 */
function headTags(page, pages) {
    const defaultPath = pages[0].path;
    return [
        `<meta name="description" content="${escapeHtml(page.description)}" />`,
        ...pages.map(alternateLink),
        `<link rel="alternate" hreflang="x-default" href="${defaultPath}" />`,
    ].join('');
}

/**
 * Fills the HTML template with one rendered page.
 *
 * @param template - dist/site/index.html produced by Rsbuild
 * @param page - rendered page
 * @param pages - every language version
 */
function fillTemplate(template, page, pages) {
    const title = `<title>${escapeHtml(page.title)}</title>`;
    const withTitle = /<title>[^<]*<\/title>/u.test(template)
        ? template.replace(/<title>[^<]*<\/title>/u, title)
        : template.replace('</head>', `${title}</head>`);
    return withTitle
        .replace(/<html[^>]*>/u, `<html lang="${page.locale}" dir="${page.dir}">`)
        .replace('</head>', `${headTags(page, pages)}</head>`)
        .replace(/<div id="?root"?><\/div>/u, `<div id="root">${page.html}</div>`);
}

/**
 * A `[locale, path]` pair of a page.
 *
 * @param page - rendered page
 */
function pageEntry(page) {
    return [page.locale, page.path];
}

/**
 * One entry of the fallback language list.
 *
 * @param page - rendered page
 */
function languageItem(page) {
    return `<li><a href="${page.path}" hreflang="${page.locale}">${escapeHtml(page.title)}</a></li>`;
}

/**
 * A root page that sends the visitor to the best matching language.
 *
 * @param pages - every language version; the first one is the fallback
 */
function redirectPage(pages) {
    const paths = JSON.stringify(Object.fromEntries(pages.map(pageEntry)));
    const fallback = pages[0].path;
    const links = pages.map(languageItem);
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="robots" content="noindex" />
<title>${escapeHtml(pages[0].title)}</title>
<script>
(function () {
  var paths = ${paths};
  var wanted = navigator.languages || [navigator.language];
  for (var i = 0; i < wanted.length; i++) {
    var code = String(wanted[i]).slice(0, 2).toLowerCase();
    if (code === 'iw') code = 'he';
    if (Object.prototype.hasOwnProperty.call(paths, code)) return location.replace(paths[code]);
  }
  location.replace(${JSON.stringify(fallback)});
})();
</script>
<noscript><meta http-equiv="refresh" content="0; url=${fallback}" /></noscript>
</head>
<body><ul>${links.join('')}</ul></body>
</html>
`;
}

/** Matches the Node bundle entry file name. */
const SERVER_ENTRY_RE = /^index\.m?js$/u;

/**
 * Tells whether a file name is the Node bundle entry.
 *
 * @param name - file name
 */
function isServerEntry(name) {
    return SERVER_ENTRY_RE.test(name);
}

/** Finds the Node bundle entry Rsbuild wrote. */
async function serverEntry() {
    const files = await readdir(SERVER_DIR);
    const entry = files.find(isServerEntry);
    if (entry === undefined) {
        throw new Error(`no index.js in ${SERVER_DIR}; run "rsbuild build" first`);
    }
    return pathToFileURL(path.join(SERVER_DIR, entry)).href;
}

/** Writes every language page and the root redirect. */
async function prerender() {
    const {renderPages} = await import(await serverEntry());
    const template = await readFile(path.join(SITE_DIR, 'index.html'), 'utf8');
    const pages = renderPages();
    for (const page of pages) {
        const dir = path.join(SITE_DIR, page.locale);
        await mkdir(dir, {recursive: true});
        await writeFile(path.join(dir, 'index.html'), fillTemplate(template, page, pages));
        console.log(`prerendered ${page.path}`);
    }
    await writeFile(path.join(SITE_DIR, 'index.html'), redirectPage(pages));
    console.log('wrote / redirect');
}

await prerender();
