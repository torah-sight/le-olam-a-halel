import {CarburetorScope} from '@react-carburetor/core';
import {afterEach, describe, expect, it, rs} from '@rstest/core';
import {createPageScope} from '@/app/createPageScope';
import {LocaleCarburetor} from '@/stores/locale/LocaleCarburetor';
import {localeToken} from '@/stores/locale/localeToken';
import {selectLocale} from '@/stores/locale/selectLocale';
import {PlayerCarburetor} from '@/stores/player/PlayerCarburetor';
import {playerToken} from '@/stores/player/playerToken';
import {applyTheme} from '@/stores/theme/applyTheme';
import {readDocumentTheme} from '@/stores/theme/readDocumentTheme';
import {selectTheme} from '@/stores/theme/selectTheme';
import {ThemeCarburetor} from '@/stores/theme/ThemeCarburetor';
import {themeToken} from '@/stores/theme/themeToken';
import {PiyutViewCarburetor} from '@/stores/view/PiyutViewCarburetor';
import {piyutViewToken} from '@/stores/view/piyutViewToken';
import {dataOf} from '../helpers/dataOf';

afterEach(() => {
    rs.unstubAllGlobals();
});

describe('LocaleCarburetor', () => {
    it('starts on the language of the page scope and switches in place', () => {
        const scope = createPageScope('ru');
        const store = scope.get(localeToken);
        expect(store).toBeInstanceOf(LocaleCarburetor);
        expect(dataOf(store).locale).toBe('ru');
        store.setLocale('he');
        expect(dataOf(store).locale).toBe('he');
        expect(selectLocale(dataOf(store))).toBe('he');
        scope.dispose();
    });

    it('gives each page render its own store', () => {
        const first = createPageScope('en');
        const second = createPageScope('he');
        expect(dataOf(first.get(localeToken)).locale).toBe('en');
        expect(dataOf(second.get(localeToken)).locale).toBe('he');
        first.dispose();
        second.dispose();
    });

    it('falls back to English for a scope that was not given a language', () => {
        const scope = new CarburetorScope();
        expect(dataOf(scope.get(localeToken)).locale).toBe('en');
        scope.dispose();
    });
});

describe('PlayerCarburetor', () => {
    it('starts stopped, with nothing loaded and the volume at full', () => {
        const scope = new CarburetorScope();
        expect(dataOf(scope.get(playerToken))).toEqual({
            playing: false,
            loading: false,
            current: 0,
            duration: 0,
            buffered: 0,
            downloading: false,
            volume: 1,
            fileShare: 0,
            fileKnown: false,
        });
        scope.dispose();
    });

    it('records flags and numbers', () => {
        const store = new CarburetorScope().get(playerToken);
        expect(store).toBeInstanceOf(PlayerCarburetor);
        store.setPlaying(true);
        store.setLoading(true);
        store.setDownloading(true);
        store.setCurrent(12.5);
        store.setDuration(188);
        store.setBuffered(60);
        store.setVolume(0.4);
        expect(dataOf(store)).toMatchObject({
            playing: true,
            loading: true,
            downloading: true,
            current: 12.5,
            duration: 188,
            buffered: 60,
            volume: 0.4,
        });
    });

    it('turns numbers that are not finite into 0', () => {
        const store = new CarburetorScope().get(playerToken);
        store.setDuration(Number.NaN);
        store.setCurrent(Number.POSITIVE_INFINITY);
        store.setBuffered(Number.NEGATIVE_INFINITY);
        expect(dataOf(store)).toMatchObject({duration: 0, current: 0, buffered: 0});
    });

    it('keeps the downloaded share between 0 and 1, and forgets it on null', () => {
        const store = new CarburetorScope().get(playerToken);
        store.setFileShare(0.5);
        expect(dataOf(store)).toMatchObject({fileShare: 0.5, fileKnown: true});
        store.setFileShare(7);
        expect(dataOf(store).fileShare).toBe(1);
        store.setFileShare(-3);
        expect(dataOf(store).fileShare).toBe(0);
        store.setFileShare(Number.NaN);
        expect(dataOf(store)).toMatchObject({fileShare: 0, fileKnown: true});
        store.setFileShare(null);
        expect(dataOf(store)).toMatchObject({fileShare: 0, fileKnown: false});
    });
});

describe('ThemeCarburetor', () => {
    it('starts undetected, sets and flips', () => {
        const store = new CarburetorScope().get(themeToken);
        expect(store).toBeInstanceOf(ThemeCarburetor);
        expect(selectTheme(dataOf(store))).toBeNull();
        store.toggle();
        expect(dataOf(store).theme).toBe('dark');
        store.toggle();
        expect(dataOf(store).theme).toBe('light');
        store.setTheme('dark');
        expect(dataOf(store).theme).toBe('dark');
    });
});

describe('PiyutViewCarburetor', () => {
    it('starts with part colours on and nothing picked', () => {
        const store = new CarburetorScope().get(piyutViewToken);
        expect(store).toBeInstanceOf(PiyutViewCarburetor);
        expect(dataOf(store)).toEqual({acrostic: false, parts: true, nikud: false, flipped: false, selectedWord: null});
    });

    it('flips each switch on its own', () => {
        const store = new CarburetorScope().get(piyutViewToken);
        store.toggleAcrostic();
        store.toggleNikud();
        store.toggleFlipped();
        store.toggleParts();
        expect(dataOf(store)).toMatchObject({acrostic: true, nikud: true, flipped: true, parts: false});
        store.toggleAcrostic();
        expect(dataOf(store).acrostic).toBe(false);
    });

    it('picks a word, drops the pick on the same word, and clears it', () => {
        const store = new CarburetorScope().get(piyutViewToken);
        store.selectWord(7);
        expect(dataOf(store).selectedWord).toBe(7);
        store.selectWord(9);
        expect(dataOf(store).selectedWord).toBe(9);
        store.selectWord(9);
        expect(dataOf(store).selectedWord).toBeNull();
        store.selectWord(2);
        store.clearSelection();
        expect(dataOf(store).selectedWord).toBeNull();
    });
});

describe('theme on the document', () => {
    /**
     * A fake document with `<html data-theme>` and a storage.
     *
     * @param theme - theme already on the page
     */
    function stubPage(theme?: string): {dataset: Record<string, string>; storage: Map<string, string>} {
        const dataset: Record<string, string> = theme === undefined ? {} : {theme};
        const storage = new Map<string, string>();
        rs.stubGlobal('document', {documentElement: {dataset}});
        rs.stubGlobal('localStorage', {setItem: (key: string, value: string) => storage.set(key, value)});
        return {dataset, storage};
    }

    it('reads dark only when the head script said so', () => {
        stubPage('dark');
        expect(readDocumentTheme()).toBe('dark');
        stubPage('light');
        expect(readDocumentTheme()).toBe('light');
        stubPage();
        expect(readDocumentTheme()).toBe('light');
    });

    it('mirrors the theme onto the page but does not remember the first detection', () => {
        const {dataset, storage} = stubPage();
        applyTheme('dark', undefined);
        expect(dataset['theme']).toBe('dark');
        applyTheme('dark', null);
        expect(storage.size).toBe(0);
    });

    it('remembers a change made by the reader', () => {
        const {dataset, storage} = stubPage('light');
        applyTheme('dark', 'light');
        expect(dataset['theme']).toBe('dark');
        expect(storage.get('theme')).toBe('dark');
    });

    it('ignores an undetected theme', () => {
        const {dataset} = stubPage();
        applyTheme(null, undefined);
        expect(dataset['theme']).toBeUndefined();
    });
});
