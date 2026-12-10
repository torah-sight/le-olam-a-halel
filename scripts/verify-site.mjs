// Checks the built site: every language page is prerendered and the root redirect exists.
import {readFile, readdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

/** Project root. */
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Deployable site. */
const SITE_DIR = path.join(ROOT, 'dist', 'site');

/** Node build with `renderPages()`. */
const SERVER_DIR = path.join(ROOT, 'dist', 'server');

/** Matches the Node bundle entry file name. */
const SERVER_ENTRY_RE = /^index\.m?js$/u;

/** Matches a `#root` that holds prerendered markup. */
const FILLED_ROOT_RE = /<div id="root"><[^/]/u;

/**
 * Reads a text file, or null when it cannot be read.
 *
 * @param file - absolute path
 */
async function readText(file) {
    try {
        return await readFile(file, 'utf8');
    } catch {
        return null;
    }
}

/**
 * The URL path of a page.
 *
 * @param page - rendered page
 */
function pagePath(page) {
    return page.path;
}

/**
 * Tells whether a file name is the Node bundle entry.
 *
 * @param name - file name
 */
function isServerEntry(name) {
    return SERVER_ENTRY_RE.test(name);
}

/**
 * Lists what is wrong with one language page.
 *
 * @param page - page the server bundle renders
 */
async function pageProblems(page) {
    const file = path.join(SITE_DIR, page.locale, 'index.html');
    const html = await readText(file);
    if (html === null) {
        return [`${file} is missing`];
    }
    const problems = [];
    if (!html.includes(`<html lang="${page.locale}" dir="${page.dir}">`)) {
        problems.push(`${file}: wrong or missing <html lang/dir>`);
    }
    if (!FILLED_ROOT_RE.test(html)) {
        problems.push(`${file}: #root is empty, the page was not prerendered`);
    }
    return problems;
}

/** Runs every check and fails the process on any problem. */
async function verify() {
    const entry = (await readdir(SERVER_DIR)).find(isServerEntry);
    if (entry === undefined) {
        throw new Error(`no server bundle in ${SERVER_DIR}; run "pnpm build" first`);
    }
    const {renderPages} = await import(pathToFileURL(path.join(SERVER_DIR, entry)).href);
    const pages = renderPages();
    const problems = (await Promise.all(pages.map(pageProblems))).flat();
    const redirect = await readText(path.join(SITE_DIR, 'index.html'));
    if (redirect === null || !redirect.includes('location.replace')) {
        problems.push('dist/site/index.html is not the language redirect');
    }
    if (problems.length > 0) {
        console.error(problems.join('\n'));
        process.exitCode = 1;
        return;
    }
    console.log(`site ok: ${pages.map(pagePath).join(', ')} and the root redirect`);
}

await verify();
