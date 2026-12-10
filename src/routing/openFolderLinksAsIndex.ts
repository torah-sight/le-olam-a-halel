/**
 * Follows a click on a folder link (`../ru/`) to its `index.html`, which a browser
 * does not do by itself for file:// pages. Modified and non-primary clicks are left alone.
 *
 * @param event - document click
 */
function followFolderLink(event: MouseEvent): void {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) {
        return;
    }
    const link = event.target instanceof Element ? event.target.closest('a') : null;
    if (link === null || !link.href.endsWith('/')) {
        return;
    }
    event.preventDefault();
    window.location.href = `${link.href}index.html`;
}

/** On file:// pages, makes folder links open their `index.html`; does nothing over http(s). */
export function openFolderLinksAsIndex(): void {
    if (window.location.protocol === 'file:') {
        document.addEventListener('click', followFolderLink);
    }
}
