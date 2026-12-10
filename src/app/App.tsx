import {AntiHookComponent} from '@react-carburetor/core';
import {HeroSection} from '@/components/HeroSection/HeroSection';
import {SiteFooter} from '@/components/SiteFooter/SiteFooter';
import {SiteHeader} from '@/components/SiteHeader/SiteHeader';

/** Page layout: header, main content, footer. */
export class App extends AntiHookComponent {
    /** Renders the page. */
    public override render() {
        return (
            <div className="page-shell">
                <SiteHeader />
                <main className="page-main">
                    <HeroSection />
                </main>
                <SiteFooter />
            </div>
        );
    }
}
