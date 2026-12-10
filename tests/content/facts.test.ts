import {describe, expect, it} from '@rstest/core';
import {FACTS} from '@/content/facts/FACTS';
import type {IFact} from '@/content/facts/IFactGroup';
import type {TFactText} from '@/content/facts/TFactText';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {LOCALES} from '@/i18n/locale/LOCALES';
import type {TLocale} from '@/i18n/locale/TLocale';

/**
 * All facts of a language, in display order.
 *
 * @param locale - language
 */
function facts(locale: TLocale): readonly IFact[] {
    return FACTS[locale].groups.flatMap((group) => group.facts);
}

/**
 * The paragraphs and list lines of a fact text, flattened.
 *
 * @param text - the text of a fact
 */
function strings(text: TFactText): string[] {
    return typeof text === 'string' ? [text] : text.flatMap((block) => (typeof block === 'string' ? [block] : [...block]));
}

/**
 * The shape of a fact text: a paragraph is `p`, a list is the number of its lines.
 *
 * @param text - the text of a fact
 */
function shape(text: TFactText): (string | number)[] {
    if (typeof text === 'string') {
        return ['p'];
    }
    return text.map((block) => (typeof block === 'string' ? 'p' : block.length));
}

describe('facts', () => {
    it('are numbered 1 to 32 without gaps, in order, in every language', () => {
        for (const locale of LOCALES) {
            expect(facts(locale).map((fact) => fact.id)).toEqual(Array.from({length: 32}, (_, i) => i + 1));
        }
    });

    it('say the same things in every language: same strength, same source, same shape of text', () => {
        const base = facts('ru');
        for (const locale of LOCALES) {
            facts(locale).forEach((fact, index) => {
                expect(fact.strength).toBe(base[index]?.strength);
                expect(fact.source === undefined).toBe(base[index]?.source === undefined);
                expect(shape(fact.text)).toEqual(shape(base[index]?.text ?? ''));
            });
        }
    });

    it('have groups with titles, and none of them empty', () => {
        for (const locale of LOCALES) {
            expect(FACTS[locale].groups).toHaveLength(FACTS.ru.groups.length);
            for (const group of FACTS[locale].groups) {
                expect(group.title.trim()).not.toBe('');
                expect(group.facts.length).toBeGreaterThan(0);
            }
        }
    });

    it('have titles, text and sources without empty strings or stray spaces', () => {
        for (const locale of LOCALES) {
            for (const fact of facts(locale)) {
                const texts = [fact.title, ...strings(fact.text), ...(fact.source === undefined ? [] : [fact.source])];
                for (const text of texts) {
                    expect(text).toBe(text.trim());
                    expect(text.length).toBeGreaterThan(0);
                }
            }
        }
    });

    it('use a strength that the page has a label for', () => {
        for (const locale of LOCALES) {
            const labels = DICTIONARIES[locale].facts.strength;
            for (const fact of facts(locale)) {
                expect(labels[fact.strength].length).toBeGreaterThan(0);
            }
        }
    });

    it('refer only to facts that exist', () => {
        const mention = /(?:факт|fact|סעיף)\s+(\d+)/giu;
        for (const locale of LOCALES) {
            for (const fact of facts(locale)) {
                for (const text of strings(fact.text)) {
                    for (const match of text.matchAll(mention)) {
                        const id = Number(match[1]);
                        expect(id).toBeGreaterThanOrEqual(1);
                        expect(id).toBeLessThanOrEqual(32);
                        expect(id).not.toBe(fact.id);
                    }
                }
            }
        }
    });

    it('do not end with a hedge that takes the finding back', () => {
        const hedge = /^(?:но|but|אבל)\s/iu;
        for (const locale of LOCALES) {
            for (const fact of facts(locale)) {
                for (const text of strings(fact.text)) {
                    expect(hedge.test(text)).toBe(false);
                }
            }
        }
    });

    it('keep the strongest findings in the strong group of every language', () => {
        const strong = (locale: TLocale): number[] => facts(locale).filter((f) => f.strength === 'strong').map((f) => f.id);
        expect(strong('ru').length).toBeGreaterThan(0);
        expect(strong('en')).toEqual(strong('ru'));
        expect(strong('he')).toEqual(strong('ru'));
    });
});
