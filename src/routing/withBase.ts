/**
 * Prefixes a site-relative path with the base path (`/` or `/<repo>/` on GitHub project pages).
 *
 * @param path - path without a leading slash, e.g. `ru/` or `flags/us.svg`
 */
export function withBase(path: string): string {
    return `${import.meta.env.BASE_URL}${path}`;
}
