import {defineConfig} from '@rsbuild/core';
import {pluginReact} from '@rsbuild/plugin-react';

/**
 * Two builds: a browser bundle with the HTML template, and a Node bundle
 * that `scripts/prerender.mjs` uses to render /en/, /ru/ and /he/.
 * Every URL is relative, so the same build works from disk (file://),
 * from a domain root and from a sub-path such as GitHub project pages.
 */
export default defineConfig({
    plugins: [pluginReact()],
    html: {
        template: './src/document/template.html',
    },
    server: {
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
                assetPrefix: 'auto',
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
