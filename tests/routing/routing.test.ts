import {afterEach, describe, expect, it, rs} from '@rstest/core';
import {addressLocale} from '@/routing/addressLocale';
import {isPlainClick} from '@/routing/isPlainClick';
import {openFolderLinksAsIndex} from '@/routing/openFolderLinksAsIndex';
import {pushLocaleAddress} from '@/routing/pushLocaleAddress';

/** What a test page address looks like to the code. */
interface IFakeLocation {
    /** Scheme with the colon. */
    protocol: string;
    /** Fragment with `#`, or empty. */
    hash: string;
    /** Path. */
    pathname: string;
    /** Whole address; set by link following. */
    href?: string;
}

/**
 * Makes `window.location` the given address.
 *
 * @param location - the fake address
 */
function stubAddress(location: IFakeLocation): void {
    rs.stubGlobal('window', {location});
}

afterEach(() => {
    rs.unstubAllGlobals();
});

describe('isPlainClick', () => {
    const plain = {defaultPrevented: false, button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false};

    it('accepts a primary click without keys', () => {
        expect(isPlainClick(plain)).toBe(true);
    });

    it('leaves clicks with a modifier key, another button, or already handled, to the browser', () => {
        expect(isPlainClick({...plain, metaKey: true})).toBe(false);
        expect(isPlainClick({...plain, ctrlKey: true})).toBe(false);
        expect(isPlainClick({...plain, shiftKey: true})).toBe(false);
        expect(isPlainClick({...plain, altKey: true})).toBe(false);
        expect(isPlainClick({...plain, button: 1})).toBe(false);
        expect(isPlainClick({...plain, defaultPrevented: true})).toBe(false);
    });
});

describe('addressLocale', () => {
    it('reads the folder over http', () => {
        stubAddress({protocol: 'https:', hash: '#he', pathname: '/le-olam-a-halel/ru/'});
        expect(addressLocale()).toBe('ru');
    });

    it('reads the fragment over file:// when it names a language', () => {
        stubAddress({protocol: 'file:', hash: '#he', pathname: '/site/en/index.html'});
        expect(addressLocale()).toBe('he');
    });

    it('falls back to the folder over file:// without a language fragment', () => {
        stubAddress({protocol: 'file:', hash: '#section', pathname: '/site/ru/index.html'});
        expect(addressLocale()).toBe('ru');
        stubAddress({protocol: 'file:', hash: '', pathname: '/site/he/index.html'});
        expect(addressLocale()).toBe('he');
    });
});

describe('pushLocaleAddress', () => {
    it('pushes the folder of the language over http, through the History API', () => {
        const pushState = rs.fn();
        rs.stubGlobal('window', {location: {protocol: 'https:'}, history: {pushState}});
        pushLocaleAddress('ru');
        expect(pushState).toHaveBeenCalledWith(null, '', '../ru/');
    });

    it('pushes only a fragment over file://, where the path cannot change', () => {
        const pushState = rs.fn();
        rs.stubGlobal('window', {location: {protocol: 'file:'}, history: {pushState}});
        pushLocaleAddress('he');
        expect(pushState).toHaveBeenCalledWith(null, '', '#he');
    });
});

describe('openFolderLinksAsIndex', () => {
    /** The click handler the helper installed, or null. */
    let handler: ((event: unknown) => void) | null = null;

    /** A stand-in for DOM elements, so `instanceof Element` works. */
    class FakeElement {
        /** The link the element sits in. */
        public readonly link: {href: string} | null;

        /**
         * @param link - the link around the element
         */
        public constructor(link: {href: string} | null) {
            this.link = link;
        }

        /** The nearest link. */
        public closest(): {href: string} | null {
            return this.link;
        }
    }

    /**
     * Installs the helper on a page of the given scheme and remembers the click handler.
     *
     * @param location - the page address
     */
    function install(location: IFakeLocation): void {
        handler = null;
        rs.stubGlobal('Element', FakeElement);
        rs.stubGlobal('window', {location});
        rs.stubGlobal('document', {
            addEventListener: (_type: string, listener: (event: unknown) => void) => {
                handler = listener;
            },
        });
        openFolderLinksAsIndex();
    }

    /**
     * A click on a link with the given address.
     *
     * @param href - link address
     * @param extra - changes to the event
     */
    function click(href: string | null, extra: object = {}): {preventDefault: () => void; prevented: boolean} {
        const event = {
            defaultPrevented: false,
            button: 0,
            metaKey: false,
            ctrlKey: false,
            shiftKey: false,
            altKey: false,
            target: new FakeElement(href === null ? null : {href}),
            prevented: false,
            preventDefault(): void {
                event.prevented = true;
            },
            ...extra,
        };
        handler?.(event);
        return event;
    }

    it('does nothing over http', () => {
        install({protocol: 'https:', hash: '', pathname: '/'});
        expect(handler).toBeNull();
    });

    it('sends a click on a folder link to its index.html over file://', () => {
        const location: IFakeLocation = {protocol: 'file:', hash: '', pathname: '/site/en/index.html'};
        install(location);
        const event = click('file:///site/ru/');
        expect(event.prevented).toBe(true);
        expect(location.href).toBe('file:///site/ru/index.html');
    });

    it('leaves file links, other targets and modified clicks alone', () => {
        const location: IFakeLocation = {protocol: 'file:', hash: '', pathname: '/site/en/index.html'};
        install(location);
        expect(click('file:///site/flags/us.svg').prevented).toBe(false);
        expect(click(null).prevented).toBe(false);
        expect(click('file:///site/ru/', {ctrlKey: true}).prevented).toBe(false);
        expect(click('file:///site/ru/', {target: {}}).prevented).toBe(false);
        expect(location.href).toBeUndefined();
    });
});
