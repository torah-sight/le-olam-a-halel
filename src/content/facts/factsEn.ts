import type {IFactsContent} from '@/content/facts/IFactGroup';

/** Findings in English. */
export const factsEn: IFactsContent = {
    groups: [
        {
            title: 'Structure',
            facts: [
                {id: 1, strength: 'fact', title: 'An acrostic of the commandment', text: 'The first letters of all the words, in order, spell the tenth commandment, “You shall not covet” — twice: first in its wording in Shemot 20:14, then in Devarim 5:18. Checked letter by letter, with no gaps.'},
                {id: 2, strength: 'fact', title: '114 words = 114 letters', text: 'The two verses of the commandment hold 114 letters together (54 + 60), and the piyut has exactly 114 words (54 + 60).'},
                {id: 3, strength: 'fact', title: '22 lines', text: 'As many as the letters of the alphabet. They divide into 10 and 12: ten lines carry the verse from Shemot, twelve the verse from Devarim.'},
                {id: 4, strength: 'fact', title: 'A ring', text: 'The piyut opens and closes with the same word, “le-olam” (forever): both the first and the last line begin with it.'},
            ],
        },
        {
            title: 'Meaning over the frame',
            facts: [
                {id: 5, strength: 'fact', title: 'Desire turned, not quenched', text: 'On the letters of “lo tachmod” stands “chemdati” (my longing); on the letters of “lo tit’ave” stands “ta’avati” (my desire). The prohibition stays in the letters, and the desire is turned toward Him.'},
                {id: 6, strength: 'fact', title: 'Servant and handmaid', text: 'Where the commandment lists the neighbor’s manservant and maidservant, the same letters in the piyut say “I am Your servant, the son of Your handmaid” — an echo of Tehillim 116:16. What one may not desire of a neighbor becomes what one is before Him.'},
                {id: 7, strength: 'fact', title: 'The ox became a gaze', text: 'The letters of “shoro” (his ox) open with the word “shuru” (behold). The same spelling, a different meaning.'},
            ],
        },
        {
            title: 'Numbers',
            facts: [
                {id: 8, strength: 'fact', title: '465 letters — a triangular number', text: '465 = 1 + 2 + … + 30, so the piyut fills a triangle of 30 rows with nothing left over.'},
                {id: 9, strength: 'strong', title: '465 = 15 · 31', text: 'The Shemot verse has 15 words, both verses together 31. Also, 31 is the gematria of “El” (G-d), and 15 of “od” (majesty).'},
                {id: 10, strength: 'fact', title: 'Apex and base', text: 'At the top of the triangle stands a single lamed, the tallest letter of the alphabet. The last letter of the bottom row is a final mem.'},
                {id: 11, strength: 'match', title: 'Part one: 224 letters', text: '224 is the gematria of “derekh” (way). 224 = 32 · 7, and 32 is “lev” (heart).'},
                {id: 12, strength: 'match', title: 'Part two: 241 letters', text: 'A prime, and the gematria of the root “amar” (said). It is in this part that “my desire is Your word” stands.'},
                {id: 13, strength: 'weak', title: 'Gematria of the whole piyut: 31348', text: 'Divisible by 17 (“tov”, good) and by 68 (“chaim”, life).'},
                {id: 14, strength: 'weak', title: 'Gematria of part two: 16590', text: 'Divisible by 395 (“neshama”, soul), 474 (“da’at”, knowledge) and 21 (“hoda’a”, thanks).'},
            ],
        },
        {
            title: 'Numbers of the commandment itself',
            facts: [
                {id: 15, strength: 'strong', title: '114 = 2 · 57', text: '57 is the gematria of “chemda” (longing). Two verses — twice “chemda”.'},
                {id: 16, strength: 'strong', title: 'Devarim: 5536 = 32 · 173', text: '32 is “lev” (heart); 173 is the gematria of “Anokhi A-donai E-lohekha” (I am the L-rd your G-d), the opening of the first commandment. The last commandment equals “heart” times the beginning of the first.'},
                {id: 17, strength: 'weak', title: 'Shemot: 54 letters = 3 · 18', text: '18 is “chai” (living).'},
            ],
        },
        {
            title: 'Circumstances',
            facts: [
                {id: 18, strength: 'context', title: 'Chanukah', text: 'The piyut came on Chanukah and has already become a song.'},
            ],
        },
    ],
    reliability: 'Items 1–8 and 10 are facts about the text and do not depend on interpretation. The strong numeric coincidences are 9, 15 and 16: few factors, all of them meaningful. Items 13, 14 and 17 are weaker: large numbers have many divisors, so some matches with a word list are unavoidable. All numbers hold for the present spelling; changing full spelling to defective in even one word shifts the count. Standard gematria; final letters count as regular ones; nikud is ignored.',
};
