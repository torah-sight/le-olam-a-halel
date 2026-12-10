/** How a page reaches the site root: every page lives one folder down (`/en/`, `/ru/`, `/he/`). */
const SITE_ROOT = '../';

/**
 * A relative URL to a file or folder at the site root. Relative URLs keep the build working
 * from disk (file://), from a domain root and from a sub-path such as GitHub project pages.
 *
 * @param path - path from the site root without a leading slash, e.g. `ru/` or `flags/us.svg`
 */
export function fromSiteRoot(path: string): string {
    return `${SITE_ROOT}${path}`;
}
