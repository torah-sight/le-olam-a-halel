// Builds README.md / README.ru.md / README.he.md from root-docs/README with polydoc; `--check` verifies them.
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildRootDocs, checkRootDocs, configure, writeRootDocs} from '@ktav-lang/polydoc';

/** Project root. */
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Generates the root documents, or checks them when `--check` is passed. */
function main() {
    configure({langs: ['en', 'ru', 'he'], rootDocuments: ['README']});
    const docs = buildRootDocs(ROOT);
    if (!process.argv.includes('--check')) {
        writeRootDocs(ROOT, docs);
        console.log('README.md, README.ru.md, README.he.md written');
        return;
    }
    const problems = checkRootDocs(ROOT, docs);
    if (problems.length > 0) {
        console.error(problems.join('\n'));
        process.exitCode = 1;
    }
}

main();
