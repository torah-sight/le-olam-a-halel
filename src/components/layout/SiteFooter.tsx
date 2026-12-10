import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {ReactNode} from 'react';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';

/** Props of {@link SiteFooter}. */
export interface ISiteFooterProps {
    /** Page-specific lines under the note, e.g. the licence. */
    readonly children?: ReactNode;
}

/** Bottom bar with a short note and an optional page slot. */
export class SiteFooter extends ScopedAntiHookComponent<ISiteFooterProps> {
    /** Renders the footer. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        return (
            <footer className="site-footer">
                <p>{DICTIONARIES[locale].footer}</p>
                {this.props.children}
            </footer>
        );
    }
}
