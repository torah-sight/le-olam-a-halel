import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {CHANNEL} from '@/content/channel/CHANNEL';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {fromSiteRoot} from '@/routing/fromSiteRoot';
import {localeToken} from '@/stores/locale/localeToken';

/** Telegram paper plane. */
const TELEGRAM_ICON = (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
        <path d="M21.4 4.6 2.9 11.7c-1.3.5-1.3 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.5Zm-3.3 3.6-8.8 8-.3 3.4-1.6-5 10.2-6.4c.5-.3.9 0 .5 0Z" />
    </svg>
);

/** Invitation to the Telegram channel with the music, at the bottom of the page. */
export class ChannelInvite extends ScopedAntiHookComponent {
    /** Renders the invitation. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const labels = DICTIONARIES[locale].channel;
        return (
            <section id="channel" className="channel-card">
                <img className="channel-image" src={fromSiteRoot(CHANNEL.image)} alt="" width={160} height={160} />
                <div className="channel-body">
                    <p className="channel-kicker">{labels.kicker}</p>
                    <h2 className="channel-name" dir="ltr">{CHANNEL.name}</h2>
                    <p className="channel-text">{labels.text}</p>
                    <a className="channel-link" href={CHANNEL.url} target="_blank" rel="noopener noreferrer">
                        {TELEGRAM_ICON}
                        {labels.open}
                    </a>
                </div>
            </section>
        );
    }
}
