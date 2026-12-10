import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {LEGAL} from '@/content/legal/LEGAL';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';

/** The copyright line, the same on every page. */
const COPYRIGHT = `© ${LEGAL.year} ${LEGAL.holder}`;

/**
 * Renders a link to a licence, kept left-to-right on the Hebrew page.
 *
 * @param license - its name and address
 * @param license.name - short name, e.g. `CC BY 4.0`
 * @param license.url - address of the licence
 */
function renderLicense(license: {readonly name: string; readonly url: string}): JSX.Element {
    return (
        <a className="footer-link" href={license.url} dir="ltr">
            {license.name}
        </a>
    );
}

/**
 * The licence line: who holds the rights, that the text may be published with a link to the site
 * (CC BY 4.0), the licence of the code, and the full terms.
 */
export class LegalNotice extends ScopedAntiHookComponent {
    /** Renders the line. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const labels = DICTIONARIES[locale].legal;
        return (
            <p className="footer-legal">
                <bdi>{COPYRIGHT}</bdi>
                {' · '}
                {labels.text} ({renderLicense(LEGAL.textLicense)})
                {' · '}
                {labels.code}: {renderLicense(LEGAL.codeLicense)}
                {' · '}
                <a className="footer-link" href={LEGAL.terms}>
                    {labels.terms}
                </a>
            </p>
        );
    }
}
