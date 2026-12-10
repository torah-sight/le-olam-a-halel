/**
 * Removes the base path from a URL path; a path outside the base is returned as is.
 *
 * @param pathname - URL path, e.g. `/<repo>/ru/`
 */
export function stripBase(pathname: string): string {
    const base = import.meta.env.BASE_URL;
    return pathname.startsWith(base) ? `/${pathname.slice(base.length)}` : pathname;
}
