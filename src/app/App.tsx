import {AntiHookComponent} from '@react-carburetor/core';
import {SiteFooter} from '@/components/layout/SiteFooter';
import {SiteHeader} from '@/components/layout/SiteHeader';
import {CommandmentSection} from '@/components/piyut/commandment/CommandmentSection';
import {FactsSection} from '@/components/piyut/facts/FactsSection';
import {PiyutHero} from '@/components/piyut/hero/PiyutHero';
import {SongPlayer} from '@/components/piyut/player/SongPlayer';
import {PiyutTextSection} from '@/components/piyut/text/PiyutTextSection';
import {TriangleSection} from '@/components/piyut/triangle/TriangleSection';

/** Page layout: header, the piyut sections, footer. */
export class App extends AntiHookComponent {
    /** Renders the page. */
    public override render() {
        return (
            <div className="page-shell">
                <SiteHeader />
                <main className="page-main">
                    <PiyutHero />
                    <SongPlayer />
                    <PiyutTextSection />
                    <TriangleSection />
                    <CommandmentSection />
                    <FactsSection />
                </main>
                <SiteFooter />
            </div>
        );
    }
}
