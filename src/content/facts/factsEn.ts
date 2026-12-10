import type {IFactsContent} from '@/content/facts/IFactGroup';

/** Findings in English. */
export const factsEn: IFactsContent = {
    groups: [
        {
            title: 'Structure',
            facts: [
                {
                    id: 1,
                    strength: 'fact',
                    title: 'An acrostic of the commandment',
                    text: [
                        'The first letters of all 114 words, in order, spell the tenth commandment, “You shall not covet” — and not once but twice:',
                        ['lines 1–10 — in its wording in Shemot 20:14', 'lines 11–22 — in Devarim 5:18, including “sadehu”, which Shemot does not have'],
                        'Checked letter by letter; the site checks it again on every build.',
                    ],
                },
                {id: 2, strength: 'fact', title: '114 words = 114 letters', text: 'The two verses of the commandment hold 114 letters together (54 + 60), and the piyut has exactly 114 words (54 + 60).'},
                {
                    id: 3,
                    strength: 'fact',
                    title: '22 lines',
                    text: [
                        'As many as the letters of the alphabet. They divide into 10 and 12:',
                        [
                            'ten lines carry the verse from Shemot',
                            'twelve — the verse from Devarim',
                        ],
                    ],
                },
                {
                    id: 4,
                    strength: 'fact',
                    title: 'Lines cut the commandment at its words',
                    text: [
                        'Every line carries whole words of the verse:',
                        ['line 1 — “לא תחמד”', 'line 2 — “בית רעך”', 'lines 5–8 — “ועבדו”, “ואמתו”, “ושורו”, “וחמרו”'],
                        'The only break is “תתאוה”: line 13 carries “ולא ת”, line 14 exactly “תאוה”.',
                    ],
                },
                {id: 5, strength: 'fact', title: 'A ring', text: 'The piyut opens and closes with the same word, “le-olam” (forever): both the first and the last line begin with it.'},
                {
                    id: 6,
                    strength: 'fact',
                    title: 'End on the end',
                    text: [
                        'The Ten Commandments end with the letter kaf of “לרעך”.',
                        'On that letter stands the last word of the piyut, “כֻּלָּם”.',
                    ],
                    source: 'Kitzur Ba’al HaTurim, Shemot 20:13: “עשרת הדברות מתחילין באל״ף ומסיימין בכ״ף”',
                },
            ],
        },
        {
            title: 'Meaning over the frame',
            facts: [
                {
                    id: 7,
                    strength: 'fact',
                    title: 'Desire turned, not quenched',
                    text: [
                        'Line 3 carries “לא תחמד”, and on its chet stands “חֶמְדָּתִי” (my longing).',
                        'Line 14 carries exactly the letters “תאוה” (desire) and opens with the word “תַּאֲוָתִי” (my desire), followed by “אִמְרָתְךָ” (Your word).',
                        'The prohibition stays in the letters, and the desire is turned toward Him.',
                    ],
                },
                {
                    id: 8,
                    strength: 'fact',
                    title: '“His” became “Yours”',
                    text: [
                        'Lines 17–18 carry “ועבדו ואמתו” (his manservant, his maidservant) and say “וַאֲנִי עַבְדְּךָ… וּבֶן אֲמָתְךָ” (I am Your servant… the son of Your handmaid):',
                        ['“עַבְדְּךָ” stands on the ayin of “ועבדו”', '“אֲמָתְךָ” — on the alef of “ואמתו”'],
                        'What one may not desire of a neighbor becomes what one is before Him.',
                    ],
                    source: 'Tehillim 116:16: “אֲנִי עַבְדְּךָ בֶּן אֲמָתֶךָ”',
                },
                {
                    id: 9,
                    strength: 'fact',
                    title: 'The ox became a gaze',
                    text: [
                        'Line 19 carries exactly the letters “שורו” (his ox) and opens with the word “שׁוּרוּ” (behold).',
                        'The same spelling, a different meaning.',
                    ],
                },
            ],
        },
        {
            title: 'Numbers of the text',
            facts: [
                {id: 10, strength: 'fact', title: '465 letters — a triangular number', text: '465 = 1 + 2 + … + 30, so the piyut fills a triangle of 30 rows with nothing left over.'},
                {
                    id: 11,
                    strength: 'strong',
                    title: '465 = “תְּהַלֵּל”',
                    text: [
                        'The number of letters is the gematria of “tehalel” (shall praise) from the last verse of Tehillim: “כֹּל הַנְּשָׁמָה תְּהַלֵּל יָהּ”.',
                        'It shares its root with the piyut’s second word, “ahalel”, and in the verse it is followed by the Name Yud-Kei.',
                        'The piyut does not stand beside the book of David — it points to it.',
                    ],
                    source: 'Bereshit Rabbah 14:9: “על כל נשימה ונשימה שאדם נושם צריך לקלס לבורא — כל הנשמה תהלל יה”',
                },
                {
                    id: 12,
                    strength: 'strong',
                    title: '465 = 15 · 31',
                    text: [
                        'The Shemot verse has 15 words, both verses together 31.',
                        [
                            '15 is the gematria of the Name Yud-Kei (יה) and of “od” (majesty)',
                            '31 is that of “El”',
                        ],
                    ],
                },
                {
                    id: 13,
                    strength: 'fact',
                    title: 'Apex = 30 = the number of rows',
                    text: [
                        'The piyut begins with the letter lamed, and it stands alone at the top of the triangle.',
                        'Lamed is 30 — and the triangle has exactly 30 rows.',
                        'Lamed is the tallest letter of the alphabet; the bottom row ends in a final mem.',
                    ],
                },
                {id: 14, strength: 'match', title: 'Part one: 224 letters', text: '224 is the gematria of “derekh” (way). 224 = 32 · 7, and 32 is “lev” (heart).'},
                {
                    id: 15,
                    strength: 'match',
                    title: 'Part two: 241 letters',
                    text: [
                        'A prime, and the gematria of the root “amar” (said).',
                        'It is in this part that “ta’avati — imratkha”, “my desire is Your word”, stands.',
                    ],
                },
                {
                    id: 16,
                    strength: 'strong',
                    title: 'Gematria of the last line = “מַמְתַקִּים”',
                    text: [
                        'The gematria of the last line, “לְעוֹלָם רַחֲמָיו עַל כֻּלָּם”, is 630 — as is the word “mamtakim” (sweetness): “חִכּוֹ מַמְתַקִּים וְכֻלּוֹ מַחֲמַדִּים זֶה דוֹדִי” (Shir HaShirim 5:16).',
                        'The same verse holds:',
                        ['sweetness — line 1: “מָתוֹק דְּבָרְךָ”', 'the root “chemed” — the commandment itself', '“דודי” — line 3'],
                        'The piyut opens with sweetness and closes with a line equal to “sweetness”.',
                    ],
                    source: 'Bamidbar Rabbah 10:1: “חכו ממתקים — זה הקדוש ברוך הוא… דרשוני וחיו… ובשוב רשע… אין לך חך מתוק מזה”',
                },
                {
                    id: 17,
                    strength: 'match',
                    title: 'Gematria of line 10 = “הָאֱמֶת”',
                    text: [
                        'The gematria of line 10, “לְבַדְּךָ רָם עַל כֹּל”, is 446. So are:',
                        [
                            '“ha-emet” (the truth)',
                            '“וּתְהִלָּה” (and praise)',
                            '“בַּמִּקְדָּשׁ” (in the Temple)',
                        ],
                    ],
                },
                {
                    id: 18,
                    strength: 'match',
                    title: 'Gematria of the title = “וּמֶלֶךְ עוֹלָם”',
                    text: [
                        'The gematria of the title, “לְעוֹלָם אֲהַלֵּל”, is 242 — as is “וּמֶלֶךְ עוֹלָם”.',
                        'It comes from Yirmeyahu 10:10, the same verse as “E-lohim emet… E-lohim chaim” (fact 20).',
                    ],
                },
                {
                    id: 19,
                    strength: 'match',
                    title: 'Gematria of the title = “זְכַרְיָה”',
                    text: [
                        'The gematria of the title, “לְעוֹלָם אֲהַלֵּל”, is 242 — as is the name “Zechariah”.',
                        'On Shabbat Chanukah the haftarah of the lamp from the prophet Zechariah is read.',
                    ],
                    source: 'Megillah 31a: “בחנוכה — בנשיאים, ומפטירין בנרות דזכריה”',
                },
            ],
        },
        {
            title: 'Gematria of the whole piyut: 31348',
            facts: [
                {
                    id: 20,
                    strength: 'strong',
                    title: '31348 = 68 · 461: “chaim · amitkha”',
                    text: [
                        '“חַיִּים · אֲמִתְּךָ” — life · Your truth.',
                        ['“אֱלֹהִים אֱמֶת הוּא אֱלֹהִים חַיִּים” (Yirmeyahu 10:10)', 'the same pair is in the blessing over the Torah: “תּוֹרַת אֱמֶת וְחַיֵּי עוֹלָם”'],
                        'And it is the theme of the piyut: “Your Torah is my life”.',
                    ],
                },
                {
                    id: 21,
                    strength: 'match',
                    title: '461 — “from You” and “Eitan”',
                    text: [
                        '461 reads in two ways:',
                        [
                            '“מֵאִתְּךָ” — “from You”: “מֵאִתְּךָ תְּהִלָּתִי”, “from You is my praise” (Tehillim 22:26)',
                            '“אֵיתָן” — Avraham',
                        ],
                    ],
                    source: 'Bava Batra 15a: “איתן האזרחי זה הוא אברהם”',
                },
                {
                    id: 22,
                    strength: 'strong',
                    title: '31348 = 42² + 172²: “my heart” and the Ten Commandments',
                    text: [
                        'The gematria of the piyut is a sum of two squares: 42² + 172².',
                        ['42 = “לִבִּי” — “my heart”', '172 — exactly the number of words in the Ten Commandments (fact 27)'],
                        'A piyut built on a commandment is, in number, “my heart” and the Ten Commandments.',
                    ],
                    source: 'Kitzur Ba’al HaTurim, Shemot 20:13: “עשרת הדברות שיש בהם קע״ב תיבות”',
                },
                {
                    id: 23,
                    strength: 'match',
                    title: 'The second way: 118² + 132²',
                    text: [
                        '31348 is a sum of two squares in only one other way: 118² + 132².',
                        ['118 = “הַסְּלִיחָה” — “כִּי עִמְּךָ הַסְּלִיחָה”, “for with You is forgiveness” (Tehillim 130:4)', 'in line 2: “בְּחַסְדְּךָ יָחִיד תִּסְלַח”'],
                    ],
                },
                {
                    id: 24,
                    strength: 'match',
                    title: 'Halves: “ahalel” and “ahalelkha”',
                    text: [
                        '31348 = 4 · 7837, and the pairs halve:',
                        [
                            '66 = “אֲהַלֵּל”, the piyut’s second word',
                            '86 = “אֲהַלְלֶךָּ”, “I will praise You” (Tehillim 22:23)',
                        ],
                    ],
                },
                {id: 25, strength: 'weak', title: 'Sums of the bases', text: '42 + 172 = 214 = “רוּחַ” (spirit); 118 + 132 = 250 = “נֵר” (lamp). The piyut came on Chanukah.'},
                {
                    id: 26,
                    strength: 'weak',
                    title: 'Gematria of part two: 16590',
                    text: [
                        '16590 is divisible by:',
                        [
                            '395 (“neshama”, soul)',
                            '474 (“da’at”, knowledge)',
                            '21 (“hoda’a”, thanks)',
                        ],
                        'But 16590 has 32 divisors, so some matches with a word list are unavoidable.',
                    ],
                },
            ],
        },
        {
            title: 'Numbers of the commandment itself',
            facts: [
                {
                    id: 27,
                    strength: 'fact',
                    title: 'The Ten Commandments: 172 words = “עֵקֶב”',
                    text: [
                        'The Ten Commandments (Shemot 20:2–14) have 172 words — the gematria of “עֵקֶב” (“because”): “עֵקֶב אֲשֶׁר שָׁמַע אַבְרָהָם בְּקֹלִי”.',
                        'Tradition reads this number through three arrangements of the same letters:',
                        ['“עֵקֶב” — “because”', '“קֶבַע” — “עֲשֵׂה תוֹרָתְךָ קֶבַע”, make your Torah fixed', '“בֶּקַע” — the weight of the ring Eliezer gave Rivka, a hint of the commandments'],
                    ],
                    source: 'Kitzur Ba’al HaTurim, Shemot 20:13 and Bereshit 26:5; Rabbeinu Bahya, Bereshit 24:22; Ben Ish Chai, Berakhot 35b',
                },
                {id: 28, strength: 'strong', title: '114 = 2 · 57', text: '57 is the gematria of “chemda” (longing). Two verses — twice “chemda”.'},
                {
                    id: 29,
                    strength: 'strong',
                    title: 'Devarim: 5536 = 32 · 173',
                    text: [
                        [
                            '32 is “lev” (heart)',
                            '173 is the gematria of “Anokhi A-donai E-lohekha” (I am the L-rd your G-d), the opening of the first commandment',
                        ],
                        'The last commandment equals “heart” times the beginning of the first.',
                    ],
                },
                {
                    id: 30,
                    strength: 'match',
                    title: 'Shemot: 54 letters = “לְדוֹדִי”',
                    text: [
                        'The “You shall not covet” verse in Shemot has 54 letters, and “le-dodi” (to my Beloved) = 54.',
                        '“אֲנִי לְדוֹדִי וְעָלַי תְּשׁוּקָתוֹ” (Shir HaShirim 7:11) — a verse of desire turned to the Beloved.',
                    ],
                },
                {
                    id: 31,
                    strength: 'match',
                    title: '54 — the Torah portions',
                    text: [
                        'The Torah has 54 weekly portions — as many as the letters of the “You shall not covet” verse in Shemot.',
                        'And 54 = 3 · 18, “chai” (living).',
                    ],
                    source: 'Kitzur Ba’al HaTurim, Devarim 34:12: “נ״ד פרשיות שבתורה”',
                },
            ],
        },
        {
            title: 'Circumstances',
            facts: [
                {
                    id: 32,
                    strength: 'context',
                    title: 'The third day of Chanukah',
                    text: [
                        'The piyut came on Sunday, December 6, 2026, after sunset.',
                        '27 Kislev 5787 — the third day of Chanukah, the evening of the third candle.',
                        'It has already become a song.',
                    ],
                },
            ],
        },
    ],
};
