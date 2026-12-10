import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {HeartVerses} from '@/components/piyut/heart/HeartVerses';
import {CHANNEL} from '@/content/channel/CHANNEL';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import type {IDictionary} from '@/i18n/dictionary/IDictionary';
import {fromSiteRoot} from '@/routing/fromSiteRoot';
import {localeToken} from '@/stores/locale/localeToken';

/** Telegram paper plane. */
const TELEGRAM_ICON = (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
        <path d="M21.4 4.6 2.9 11.7c-1.3.5-1.3 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.5Zm-3.3 3.6-8.8 8-.3 3.4-1.6-5 10.2-6.4c.5-.3.9 0 .5 0Z" />
    </svg>
);

/**
 * Renders the card with the channel picture, name, invitation and the link.
 *
 * @param labels - channel strings
 */
function renderCard(labels: IDictionary['channel']): JSX.Element {
    return (
        <div className="channel-card">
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
        </div>
    );
}

/**
 * Renders the caption under the heart the way a line of the piyut is glossed: how the letters sound, then
 * what they say; nothing when absent.
 *
 * @param caption - caption strings, or null
 */
function renderCaption(caption: IDictionary['channel']['heartCaption']): JSX.Element | null {
    if (caption === null) {
        return null;
    }
    return (
        <p className="heart-caption">
            <span className="heart-translit">{caption.translit}</span>
            <span className="heart-title">{caption.title}</span>
        </p>
    );
}

/** The heart picture with its caption above the invitation to the Telegram channel, at the bottom of the page. */
export class ChannelInvite extends ScopedAntiHookComponent {
    /** Renders the picture and the invitation. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const labels = DICTIONARIES[locale].channel;
        return (
            <section id="channel" className="channel-block">
                <img
                    className="channel-heart"
                    src={fromSiteRoot(CHANNEL.heart)}
                    alt={labels.heartAlt}
                    width={720}
                    height={960}
                    loading="lazy"
                    decoding="async"
                />
                {renderCaption(labels.heartCaption)}
                <HeartVerses />
                {renderCard(labels)}
            </section>
        );
    }
}
