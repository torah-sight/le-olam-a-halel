import {pluginReact} from '@rsbuild/plugin-react';
import {defineConfig} from '@rstest/core';

/**
 * Unit and DOM tests: the model, the content and its checks, the stores, routing, the player, the service
 * worker, the prerendered pages and the interactive page in jsdom. `pnpm test`, `pnpm test:coverage`.
 * A test file that needs the DOM starts with `/** @rstest-environment jsdom *\/`.
 */
export default defineConfig({
    plugins: [pluginReact()],
    include: ['tests/**/*.test.{ts,tsx}'],
    testEnvironment: 'node',
    resolve: {alias: {'@': './src'}},
    coverage: {
        provider: 'istanbul',
        include: ['src/**/*.{ts,tsx}'],
        exclude: ['src/**/I[A-Z]*.ts', 'src/**/T[A-Z]*.ts'],
        reporters: ['text', 'html'],
        thresholds: {statements: 98, branches: 94, functions: 98, lines: 98},
    },
});
