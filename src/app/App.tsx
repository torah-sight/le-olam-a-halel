import {AntiHookComponent} from '@react-carburetor/core';
import {SiteFooter} from '@/components/layout/SiteFooter';
import {SiteHeader} from '@/components/layout/SiteHeader';
import {ChannelInvite} from '@/components/piyut/channel/ChannelInvite';
import {CommandmentSection} from '@/components/piyut/commandment/CommandmentSection';
import {EchoesSection} from '@/components/piyut/echoes/EchoesSection';
import {LegalNotice} from '@/components/piyut/legal/LegalNotice';
import {FactsSection} from '@/components/piyut/facts/FactsSection';
import {PiyutHero} from '@/components/piyut/hero/PiyutHero';
import {SongPlayer} from '@/components/piyut/player/SongPlayer';
import {PiyutTextSection} from '@/components/piyut/text/PiyutTextSection';
import {TriangleSection} from '@/components/piyut/triangle/TriangleSection';

/** Page layout: header with the song player, the piyut sections, footer, room for the player dock. */
export class App extends AntiHookComponent {
    /** Renders the page. */
    public override render() {
        return (
            <div className="page-shell">
                <SiteHeader>
                    <SongPlayer />
                </SiteHeader>
                <main className="page-main">
                    <PiyutHero />
                    <PiyutTextSection />
                    <TriangleSection />
                    <CommandmentSection />
                    <EchoesSection />
                    <FactsSection />
                    <ChannelInvite />
                </main>
                <SiteFooter>
                    <LegalNotice />
                </SiteFooter>
                <div className="player-dock-space" aria-hidden="true" />
            </div>
        );
    }
}
