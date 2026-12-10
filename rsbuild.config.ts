import {defineConfig} from '@rsbuild/core';
import {pluginReact} from '@rsbuild/plugin-react';

/**
 * Normalizes the BASE_PATH env to "/" or "/<path>/".
 *
 * @param value - raw BASE_PATH, e.g. "/carb-starter" from GitHub Pages
 */
function normalizeBase(value: string | undefined): string {
    const trimmed = (value ?? '').replace(/^\/+|\/+$/gu, '');
    return trimmed === '' ? '/' : `/${trimmed}/`;
}

/**
 * Two builds: a browser bundle with the HTML template, and a Node bundle
 * that `scripts/prerender.mjs` uses to render /en/, /ru/ and /he/.
 * BASE_PATH sets the site prefix (GitHub project pages: "/<repo>/").
 */
export default defineConfig({
    plugins: [pluginReact()],
    html: {
        template: './src/document/template.html',
    },
    server: {
        base: normalizeBase(process.env['BASE_PATH']),
        historyApiFallback: true,
    },
    environments: {
        web: {
            source: {
                entry: {index: './src/entry/client.tsx'},
            },
            output: {
                target: 'web',
                distPath: {root: 'dist/site'},
            },
        },
        node: {
            source: {
                entry: {index: './src/entry/server.tsx'},
            },
            output: {
                target: 'node',
                distPath: {root: 'dist/server'},
                emitAssets: false,
            },
            tools: {
                htmlPlugin: false,
            },
        },
    },
});
