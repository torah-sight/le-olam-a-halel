import type {IEcho} from '@/content/echoes/IEcho';

/**
 * Lines of the piyut next to the verses of Tehillim whose words they share. Piyut fragments are cut from
 * the text by word positions; verses come from Sefaria with cantillation removed and the Name as ה׳.
 */
export const ECHO_DATA: readonly IEcho[] = [
    {
        line: 1,
        piyut: "לְעוֹלָם אֲהַלֵּל",
        verse: "בְּכׇל־יוֹם אֲבָרְכֶךָּ וַאֲהַלְלָה שִׁמְךָ לְעוֹלָם וָעֶד",
        reference: {en: "Tehillim 145:2", ru: "Теилим 145:2", he: "תהלים קמה, ב"},
        gloss: {
            en: {piyut: "Forever I will praise", verse: "Every day I will bless You, and praise Your Name forever and ever."},
            ru: {piyut: "Вечно буду славить", verse: "Каждый день буду благословлять Тебя и восхвалять имя Твоё во веки веков."},
            he: null,
        },
    },
    {
        line: 1,
        piyut: "אֲהַלֵּל תּוֹרָתְךָ חַיַּי מָתוֹק דְּבָרְךָ",
        verse: "בֵּאלֹהִים אֲהַלֵּל דָּבָר בַּה׳ אֲהַלֵּל דָּבָר",
        reference: {en: "Tehillim 56:11", ru: "Теилим 56:11", he: "תהלים נו, יא"},
        gloss: {
            en: {piyut: "praise: Your Torah is my life, sweet is Your word", verse: "In G-d I will praise the word; in the L-rd I will praise the word."},
            ru: {piyut: "славить: Тора Твоя — жизнь моя, сладко слово Твоё", verse: "В Б-ге восхвалю слово, в Г-споде восхвалю слово."},
            he: null,
        },
    },
    {
        line: 1,
        piyut: "מָתוֹק דְּבָרְךָ",
        verse: "מַה־נִּמְלְצוּ לְחִכִּי אִמְרָתֶךָ מִדְּבַשׁ לְפִי",
        reference: {en: "Tehillim 119:103", ru: "Теилим 119:103", he: "תהלים קיט, קג"},
        gloss: {
            en: {piyut: "sweet is Your word", verse: "How sweet are Your words to my palate — sweeter than honey to my mouth!"},
            ru: {piyut: "сладко слово Твоё", verse: "Как сладки нёбу моему слова Твои — слаще мёда устам моим!"},
            he: null,
        },
    },
    {
        line: 4,
        piyut: "אִמְרָתְךָ שַׁעֲשׁוּעַי תּוֹרָתְךָ",
        verse: "תָּאַבְתִּי לִישׁוּעָתְךָ ה׳ וְתוֹרָתְךָ שַׁעֲשֻׁעָי",
        reference: {en: "Tehillim 119:174", ru: "Теилим 119:174", he: "תהלים קיט, קעד"},
        gloss: {
            en: {piyut: "Your word is my delight, Your Torah", verse: "I long for Your salvation, L-rd, and Your Torah is my delight."},
            ru: {piyut: "Слово Твоё — отрада моя, Тора Твоя", verse: "Жажду спасения Твоего, Г-споди, и Тора Твоя — отрада моя."},
            he: null,
        },
    },
    {
        line: 11,
        piyut: "וּלְעוֹלָם לֹא אֶשְׁכַּח תּוֹרָתְךָ חַיַּי",
        verse: "לְעוֹלָם לֹא־אֶשְׁכַּח פִּקּוּדֶיךָ כִּי בָם חִיִּיתָנִי",
        reference: {en: "Tehillim 119:93", ru: "Теилим 119:93", he: "תהלים קיט, צג"},
        gloss: {
            en: {piyut: "And never will I forget Your Torah — my life", verse: "I will never forget Your precepts, for with them You have given me life."},
            ru: {piyut: "И вовек не забуду Тору Твою — жизнь мою", verse: "Вовек не забуду повелений Твоих, ибо ими Ты оживил меня."},
            he: null,
        },
    },
    {
        line: 14,
        piyut: "וְתוֹרָתְךָ הַתְּמִימָה",
        verse: "תּוֹרַת ה׳ תְּמִימָה מְשִׁיבַת נָפֶשׁ עֵדוּת ה׳ נֶאֱמָנָה מַחְכִּימַת פֶּתִי",
        reference: {en: "Tehillim 19:8", ru: "Теилим 19:8", he: "תהלים יט, ח"},
        gloss: {
            en: {piyut: "and Your perfect Torah", verse: "The Torah of the L-rd is perfect, restoring the soul; the testimony of the L-rd is sure, making the simple wise."},
            ru: {piyut: "и Тора Твоя совершенная", verse: "Тора Г-сподня совершенна, возвращает душу; свидетельство Г-сподне верно, умудряет простого."},
            he: null,
        },
    },
    {
        line: 16,
        piyut: "שִׁמְךָ דְּבַשׁ הַנֶּפֶשׁ",
        verse: "הַנֶּחֱמָדִים מִזָּהָב וּמִפַּז רָב וּמְתוּקִים מִדְּבַשׁ וְנֹפֶת צוּפִים",
        reference: {en: "Tehillim 19:11", ru: "Теилим 19:11", he: "תהלים יט, יא"},
        gloss: {
            en: {piyut: "Your Name is honey to the soul", verse: "More desirable than gold, than much fine gold; sweeter than honey and the honeycomb."},
            ru: {piyut: "Имя Твоё — мёд души", verse: "Они желаннее золота и множества чистого золота, слаще мёда и сотового мёда."},
            he: null,
        },
    },
    {
        line: 17,
        piyut: "וַאֲנִי עַבְדְּךָ",
        verse: "גַּם־עַבְדְּךָ נִזְהָר בָּהֶם בְּשׇׁמְרָם עֵקֶב רָב",
        reference: {en: "Tehillim 19:12", ru: "Теилим 19:12", he: "תהלים יט, יב"},
        gloss: {
            en: {piyut: "And I am Your servant", verse: "Your servant, too, is careful with them; in keeping them there is great reward."},
            ru: {piyut: "А я — раб Твой", verse: "И раб Твой остерегается их; в соблюдении их — великая награда."},
            he: null,
        },
    },
    {
        line: 18,
        piyut: "וּבֶן אֲמָתְךָ",
        verse: "אָנָּה ה׳ כִּי־אֲנִי עַבְדֶּךָ אֲנִי־עַבְדְּךָ בֶּן־אֲמָתֶךָ פִּתַּחְתָּ לְמוֹסֵרָי",
        reference: {en: "Tehillim 116:16", ru: "Теилим 116:16", he: "תהלים קטז, טז"},
        gloss: {
            en: {piyut: "and the son of Your handmaid", verse: "Please, L-rd, for I am Your servant; I am Your servant, the son of Your handmaid — You have loosed my bonds."},
            ru: {piyut: "и сын рабы Твоей", verse: "Молю, Г-споди, ведь я раб Твой; я раб Твой, сын рабы Твоей — Ты развязал узы мои."},
            he: null,
        },
    },
];
