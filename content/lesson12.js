/* Lesson 12 – ትምህርት አሥራ ሁለት. Like Lesson 11, this lesson is not in the learner's three files,
   which stop at Lesson 10. It covers "popular culture, literature and art" from the learner's own
   theme list and gives a home to the counterfactual conditional and to comparatives in use.
   Its fourth grammar point answers the learner's request for diminutives and augmentatives
   honestly: Amharic has no productive system of either, and this lesson does not invent one.
   Nearly everything here is FSI-plus-original and carries needsReview. See docs/data-format.md. */
window.LESSONS = window.LESSONS || [];
(function () {
  let n = 0;
  function w(am, tr, en, pos, set, section, exAm, exEn, source, extra) {
    n++;
    return Object.assign({ id: "v-l12-" + String(n).padStart(3, "0"), am, tr, en, pos, set, section, example: exAm ? { am: exAm, en: exEn } : undefined, source: source || "FSI Vol. 1 (not in the learner's files)", accept: [], acceptTr: [], needsReview: false }, extra || {});
  }
  const V = [
    // ===== vocabulary deck: music, books and film =====
    w("ሙዚቃ", "muzika", "music", "noun", "Music", "vocabulary", "ሙዚቃ እወዳለሁ።", "I love music.", "FSI Vol. 1"),
    w("ዘፈን", "zefen", "a song", "noun", "Music", "vocabulary", "ይህ ዘፈን ደስ ይለኛል።", "I like this song.", "FSI Vol. 1"),
    w("ዘፈነ", "zeffene", "to sing", "verb", "Music", "vocabulary", "ጥሩ ዘፈነች።", "She sang well.", "FSI Vol. 1"),
    w("ዘፋኝ", "zefagn", "singer", "noun", "Music", "vocabulary", "ዝነኛ ዘፋኝ ናት።", "She is a famous singer.", "Built on ዘፈነ; FSI Vol. 1"),
    w("ድምፅ", "dims", "voice, sound", "noun", "Music", "vocabulary", "ድምጿ ጥሩ ነው።", "Her voice is good.", "FSI Vol. 1", { accept: ["ድምጽ"] }),
    w("ዜማ", "zema", "melody; the chant of the Ethiopian church", "noun", "Music", "vocabulary", "የቅዱስ ያሬድ ዜማ።", "The chant of Saint Yared.", "FSI Vol. 1; Britannica, Ethiopian chant"),
    w("ክራር", "krar", "krar, the six-string lyre", "noun", "Music", "vocabulary", "ክራር ተጫወተ።", "He played the krar.", "Music In Africa; Wikipedia, Krar"),
    w("መሲንቆ", "mesinko", "masenqo, the one-string fiddle", "noun", "Music", "vocabulary", "አዝማሪው መሲንቆ ይዞ መጣ።", "The azmari came carrying a masenqo.", "Music In Africa; Wikipedia, Masenqo", { accept: ["ማሲንቆ", "መሰንቆ"] }),
    w("ዋሽንት", "washint", "washint, the wooden flute", "noun", "Music", "vocabulary", "ዋሽንት ድምፁ ለስላሳ ነው።", "The sound of the washint is soft.", "Music In Africa; Wikipedia, Washint"),
    w("በገና", "begena", "begena, the large harp", "noun", "Music", "vocabulary", "በገና በጾም ይደመጣል።", "The begena is heard during the fast.", "Music In Africa"),
    w("ከበሮ", "kebero", "kebero, the drum", "noun", "Music", "vocabulary", "ከበሮ ይመታሉ።", "They beat the drum.", "VB line 225 (fidel reading row)"),
    w("አዝማሪ", "azmari", "azmari, a travelling singer who improvises verses", "noun", "Music", "vocabulary", "አዝማሪው ስለ እንግዶቹ ዘፈነ።", "The azmari sang about the guests.", "Music In Africa; Wikipedia, Masenqo"),
    w("ጨፈረ", "cheffere", "to dance", "verb", "Music", "vocabulary", "ሁሉም ጨፈሩ።", "Everyone danced.", "FSI Vol. 1"),
    w("ተጫወተ", "techawwete", "to play (music, a game)", "verb", "Music", "vocabulary", "ክራር ተጫወተ።", "He played the krar.", "PDF L5 p.10 (ተ- group)"),
    w("ደራሲ", "derasi", "author, writer", "noun", "Books and film", "vocabulary", "ታዋቂ ደራሲ ነው።", "He is a well-known author.", "FSI Vol. 1"),
    w("ታሪክ", "tarik", "story; history", "noun", "Books and film", "vocabulary", "ታሪኩ አሳዛኝ ነው።", "The story is sad.", "PDF L10 p.20"),
    w("ልብ ወለድ", "lib weled", "a novel, fiction", "noun", "Books and film", "vocabulary", "ልብ ወለድ አነበብኩ።", "I read a novel.", "FSI Vol. 1"),
    w("ግጥም", "gitim", "a poem", "noun", "Books and film", "vocabulary", "ግጥም ጻፈች።", "She wrote a poem.", "FSI Vol. 1"),
    w("ገጣሚ", "getami", "poet", "noun", "Books and film", "vocabulary", "ታዋቂ ገጣሚ ናት።", "She is a well-known poet.", "Built on ግጥም; FSI Vol. 1"),
    w("ፊልም", "film", "film, movie", "noun", "Books and film", "vocabulary", "ፊልም አየን።", "We watched a film.", "FSI Vol. 1"),
    w("ተዋናይ", "tewanay", "actor", "noun", "Books and film", "vocabulary", "ተዋናዩ ጥሩ ነበር።", "The actor was good.", "Built on ተጫወተ; FSI Vol. 1"),
    w("ሲኒማ", "sinima", "cinema", "noun", "Books and film", "vocabulary", "ወደ ሲኒማ ሄድን።", "We went to the cinema.", "FSI Vol. 1"),
    w("ቲያትር", "tiyatir", "theatre; a play", "noun", "Books and film", "vocabulary", "ቲያትር ቤት ትልቅ ነው።", "The theatre is large.", "FSI Vol. 1"),

    // ===== story deck: a night at the azmari bet =====
    w("ኮንሰርት", "konsert", "concert", "noun", "An evening out", "story", "ኮንሰርት ነበር።", "There was a concert.", "FSI Vol. 1"),
    w("ቲኬት", "tiket", "ticket", "noun", "An evening out", "story", "ቲኬት ገዛን።", "We bought tickets.", "FSI Vol. 1"),
    w("መድረክ", "medrek", "stage", "noun", "An evening out", "story", "መድረኩ ትንሽ ነው።", "The stage is small.", "FSI Vol. 1"),
    w("ታዳሚ", "tadami", "audience", "noun", "An evening out", "story", "ታዳሚው ብዙ ነበር።", "The audience was large.", "Built on አዳመጠ (VB line 137); FSI Vol. 1"),
    w("አጨበጨበ", "achebechebe", "to applaud, to clap", "verb", "An evening out", "story", "ሁሉም አጨበጨቡ።", "Everyone applauded.", "FSI Vol. 1"),
    w("ተደሰተ", "tedessete", "to enjoy oneself, to be pleased", "verb", "An evening out", "story", "በጣም ተደሰትን።", "We enjoyed it very much.", "PDF L5 p.10 (ተ- group); FSI Vol. 1"),
    w("ሳቀ", "sake", "to laugh", "verb", "An evening out", "story", "ሁሉም ሳቁ።", "Everyone laughed.", "FSI Vol. 1"),
    w("አስቂኝ", "askign", "funny", "adj", "An evening out", "story", "አስቂኝ ዘፈን ነበር።", "It was a funny song.", "Built on ሳቀ; FSI Vol. 1"),
    w("ዝነኛ", "zinegna", "famous", "adj", "An evening out", "story", "ዝነኛ ዘፋኝ ናት።", "She is a famous singer.", "FSI Vol. 1", { accept: ["ታዋቂ"] }),
    w("ፒያሳ", "Piyasa", "Piazza, the old quarter of Addis Ababa", "name", "An evening out", "story", "ፒያሳ ሄድን።", "We went to Piazza.", "PDF L6 p.16"),

    // ===== culture deck: the instruments and the writers =====
    w("ያሬድ", "Yared", "Saint Yared, who created the Ethiopian chant", "name", "Art and its makers", "culture", "ቅዱስ ያሬድ ዜማውን ፈጠረ።", "Saint Yared created the chant.", "VB line 224 (fidel reading row)"),
    w("ፈጠረ", "fettere", "to create", "verb", "Art and its makers", "culture", "አዲስ ዜማ ፈጠረ።", "He created a new melody.", "FSI Vol. 1"),
    w("መሣሪያ", "mesariya", "instrument; tool", "noun", "Art and its makers", "culture", "ሦስት መሣሪያዎች አሉ።", "There are three instruments.", "FSI Vol. 1", { accept: ["መሳሪያ"] }),
    w("ባህል", "bahil", "culture", "noun", "Art and its makers", "culture", "ባህላችን ጥንታዊ ነው።", "Our culture is ancient.", "PDF L5 p.9 (ባሕላዊ)", { accept: ["ባሕል"] }),
    w("ጥበብ", "tibeb", "art; wisdom, skill", "noun", "Art and its makers", "culture", "ጥበብ ያስፈልጋል።", "Art is needed.", "FSI Vol. 1"),
    w("ሥዕል", "siil", "a picture, a painting", "noun", "Art and its makers", "culture", "ሥዕሉ ቆንጆ ነው።", "The painting is beautiful.", "FSI Vol. 1", { accept: ["ስዕል"] }),
    w("ሠዓሊ", "seali", "painter, artist", "noun", "Art and its makers", "culture", "ታዋቂ ሠዓሊ ነው።", "He is a well-known painter.", "Built on ሥዕል; FSI Vol. 1", { accept: ["ሰዓሊ"] }),
    w("ግዕዝ", "Giiz", "Geʼez, the old liturgical language", "name", "Art and its makers", "culture", "ግዕዝ የቤተክርስቲያን ቋንቋ ነው።", "Geʼez is the language of the church.", "PDF L1 (the first order of the fidel is called ግዕዝ)"),
    w("ቋንቋ", "kuankua", "language", "noun", "Art and its makers", "culture", "ስንት ቋንቋ ትናገሪያለሽ?", "How many languages do you speak?", "PDF L10 p.20"),
    w("ትውፊት", "tiwfit", "tradition, what is handed down", "noun", "Art and its makers", "culture", "ትውፊት ይጠበቃል።", "The tradition is kept.", "FSI Vol. 1"),

    // ===== grammar deck: what would have happened =====
    w("ኖሮ", "noro", "had it been — the marker of an unreal condition", "particle", "If things were otherwise", "grammar", "ቢመጣ ኖሮ ደስ ይለኝ ነበር።", "If he had come, I would have been glad.", "FSI Vol. 1"),
    w("ይሻላል", "yishalal", "it is better", "verb", "If things were otherwise", "grammar", "ውኃ ይሻላል።", "Water is better.", "Built on ተሻለ (PDF L5 p.14)"),
    w("የበለጠ", "yebelete", "more, better; the most", "adj", "If things were otherwise", "grammar", "ከሁሉ የበለጠ ነው።", "It is the best of all.", "Built on ይበልጣል (PDF L4)"),
    w("ሁሉ", "hulu", "all, every, everything", "pron", "If things were otherwise", "grammar", "ከሁሉም ይበልጣል።", "It is better than all of them.", "PDF L4 p.8"),
    w("መረጠ", "merrete", "to choose, to prefer", "verb", "If things were otherwise", "grammar", "ይህን እመርጣለሁ።", "I prefer this one.", "FSI Vol. 1"),
    w("ደስ አለ", "des ale", "to be pleasing (ደስ ይለኛል = I like it)", "verb", "If things were otherwise", "grammar", "ይህ ዘፈን ደስ ይለኛል።", "I like this song.", "PDF L5 p.14 (impersonal verbs)"),
    w("ትንሽ", "tinish", "small; a little", "adj", "If things were otherwise", "grammar", "ትንሽ ልጅ።", "A small child.", "PDF L3 p.5"),
    w("ልጅ", "lij", "child; boy or girl; also used affectionately", "noun", "If things were otherwise", "grammar", "ልጄ! እንዴት ነሽ?", "My child! How are you?", "PDF L2 p.1"),

    // ===== together deck: recommending something =====
    w("አስደሳች", "asdesach", "enjoyable, delightful", "adj", "Recommending", "together", "አስደሳች ምሽት ነበር።", "It was a delightful evening.", "Built on ደስ አለ; FSI Vol. 1"),
    w("አሳዛኝ", "asazagn", "sad, moving", "adj", "Recommending", "together", "አሳዛኝ ታሪክ ነው።", "It is a sad story.", "FSI Vol. 1"),
    w("አሰልቺ", "aselchi", "boring", "adj", "Recommending", "together", "ፊልሙ አሰልቺ ነበር።", "The film was boring.", "FSI Vol. 1"),
    w("ድንቅ", "dink", "wonderful, remarkable", "adj", "Recommending", "together", "ድንቅ ነው!", "It is wonderful!", "FSI Vol. 1"),
    w("ቆንጆ", "konjo", "beautiful, lovely", "adj", "Recommending", "together", "ቆንጆ ሥዕል ነው።", "It is a beautiful painting.", "FSI Vol. 1"),
    w("አስተያየት", "asteyayet", "comment, review, opinion", "noun", "Recommending", "together", "አስተያየትሽ ምንድን ነው?", "What is your opinion?", "FSI Vol. 1"),
    w("መከረ", "mekkere", "to advise, to recommend", "verb", "Recommending", "together", "ይህን መጽሐፍ እመክርሻለሁ።", "I recommend this book to you.", "Built on ምክር; FSI Vol. 1"),
    w("ምሽት", "mishit", "evening, a night out", "noun", "Recommending", "together", "አስደሳች ምሽት ነበር።", "It was a delightful evening.", "FSI Vol. 1")
  ];
  const id = am => { const v = V.find(x => x.am === am); if (!v) throw new Error("no vocab " + am); return v.id; };
  const ids = (...ams) => ams.map(id);
  const deckOf = s => V.filter(v => v.section === s).map(v => v.id);

  const L = {
    id: "lesson12", number: 12, titleAm: "ትምህርት አሥራ ሁለት", titleEn: "Lesson 12", subtitleEn: "What would have happened: unreal conditions, comparisons, and an honest answer about diminutives",
    theme: { en: "Popular culture, literature and art", am: "ባህል፣ ሥነ ጽሑፍ እና ጥበብ" },
    sectionThemes: {
      vocabulary: { en: "Music, books and film", am: "ሙዚቃ፣ መጽሐፍ እና ፊልም" },
      story: { en: "A night at the azmari bet", am: "በአዝማሪ ቤት" },
      culture: { en: "The instruments and their makers", am: "መሣሪያዎች እና ሠሪዎቻቸው" },
      grammar: { en: "If things had been otherwise", am: "ቢሆን ኖሮ" },
      together: { en: "Recommending something", am: "ማስተዋወቅ" }
    },
    goals: [
      { am: "ስለ ሙዚቃ፣ መጽሐፍ እና ፊልም መናገር እችላለሁ።", en: "I can talk about music, books and film." },
      { am: "ቢሆን ኖሮ ምን እንደሚሆን መናገር እችላለሁ።", en: "I can say what would have happened if things had been different." },
      { am: "ሁለት ነገሮችን ማወዳደር እችላለሁ።", en: "I can compare two things and pick the best of many." },
      { am: "የወደድኩትን ነገር ማስተዋወቅ እችላለሁ።", en: "I can recommend something I enjoyed and say why." },
      { am: "ስለ አንድ ምሽት ተረት መንገር እችላለሁ።", en: "I can tell the story of an evening out." }
    ],
    warmup: [
      { am: "የኢትዮጵያ ሙዚቃ ሰምተሽ ታውቂያለሽ?", en: "Have you ever heard Ethiopian music?" },
      { am: "የትኛውን ትመርጫለሽ፦ ሙዚቃ ወይስ ፊልም?", en: "Which do you prefer: music or film?" },
      { am: "የመጨረሻው ያነበብሽው መጽሐፍ ምንድን ነው?", en: "What is the last book you read?" }
    ],
    vocab: V,
    // Words used in this lesson that are not Lesson 12 vocabulary. See the note in content/lesson01.js.
    // This lesson has no PDF behind it, so almost every form here is FSI-based and tagged needsReview.
    allowWords: [
      // the ብ- conditional and the counterfactual
      "ብሄድ", "ብትሄጂ", "ብትሄድ", "ቢሄድ", "ብንሄድ", "ብትሄዱ", "ቢሄዱ", "ብመጣ", "ብትመጪ", "ቢመጣ", "ብትመጣ",
      "ብንመጣ", "ቢመጡ", "ባውቅ", "ብታውቅ", "ቢያውቅ", "ባገኝ", "ቢያገኝ", "ብሆን", "ቢሆን", "ብትሆኚ", "ቢሆኑ",
      "ብዘፍን", "ቢዘፍን", "ብታነብቢ", "ቢያነብ", "ብገዛ", "ቢገዛ", "ብታይ", "ቢያይ", "ብትጠይቂ", "ቢጠይቅ",
      "ይመጣ", "ይሄድ", "ይነግረኝ", "ትነግረኝ", "እነግረው", "እነግራት", "እሄድ", "እመጣ", "አይ", "አልሄድም",
      "ይለኝ", "ይለኛል", "ይላታል", "ይለዋል", "ደስ", "ነበር", "ኖሮ",
      // comparatives and superlatives
      "ይበልጣል", "ትበልጣለች", "ይበልጣሉ", "ከሁሉም", "ከሁሉ", "የተሻለ", "የተሻለው", "የበለጠው", "ትልቁ", "ትንሹ",
      "ጥሩው", "ቆንጆው", "ትልቋ", "እንደ", "እንደሚያምር", "ያምራል", "ይመስላል", "እኩል",
      // preference
      "እመርጣለሁ", "ትመርጫለሽ", "ይመርጣል", "መረጥኩ", "እወዳለሁ", "ትወጃለሽ", "ወደድኩ", "ወደደች", "አልወድም",
      "እመክርሻለሁ", "መከረችኝ", "አልመክርም",
      // the diminutive and augmentative note
      "ትልልቅ", "ትንንሽ", "ረጃጅም", "አባዬ", "እማዬ", "ልጄ", "ልጅዬ", "ማርታዬ", "እናቴ", "አባቴ", "ውዴ",
      // ordinary verbs and forms in the story and the exercises
      "ሰምተሽ", "ታውቂያለሽ", "ታውቃለሽ", "ሰማሁ", "ሰማች", "ሰሙ", "ሰማን", "አየን", "አየሁ", "አየች", "ሄድን",
      "ገዛን", "ገዛሁ", "ገዛች", "አነበብኩ", "አነበበች", "ያነበብሽው", "አነበብን", "ጻፈች", "ጻፈ", "ዘፈነች", "ዘፈኑ",
      "ጨፈሩ", "ጨፈርን", "ሳቁ", "ሳቅን", "ሳቀች", "አጨበጨቡ", "አጨበጨብን", "ተደሰትን", "ተደሰተች", "ተጫወቱ",
      "ተጫወተች", "ይመታሉ", "ይደመጣል", "ይጠበቃል", "ትናገሪያለሽ", "ፈጠረ", "ፈጠረች", "መጣ", "መጣች", "መጡ",
      "ሄደ", "ሄደች", "ሄዱ", "ቆየን", "ተመለስን", "ደከመኝ", "ደከመን", "ገባን", "ወጣን", "ጀመረ", "አለቀ", "ቀጠለ",
      "ይዞ", "ይዛ", "ተነሣ", "ተነሡ", "ጠየቀ", "ጠየቀች", "ነገረኝ", "ነገረችኝ", "አለች", "አለ", "አሉ", "አልኩ",
      // nouns and modifiers from earlier lessons
      "ሽፍን", "ማርታ", "ጌታቸው", "አበበ", "ሰብለ", "አቶ", "ወይዘሮ", "አዲስ አበባ", "ኢትዮጵያ", "ቦሌ", "ላሊበላ",
      "አክሱም", "ቤት", "እቤት", "ሥራ", "ትምህርት", "ቡና", "ሻይ", "ጠጅ", "እንጀራ", "ምግብ", "ጠረጴዛ", "ወንበር",
      "ዛሬ", "ነገ", "ትላንት", "ጠዋት", "ማታ", "ሌሊት", "ሰዓት", "ሰኞ", "ቅዳሜ", "እሑድ", "ቀን", "ሳምንት", "ወር",
      "ዓመት", "አንድ", "ሁለት", "ሦስት", "አራት", "አምስት", "ብዙ", "ጥሩ", "መጥፎ", "ትልቅ", "ረጅም", "አጭር",
      "ውድ", "ርካሽ", "አዲስ", "አሮጌ", "ጥንታዊ", "ለስላሳ", "ዝናብ", "ሰው", "ሰዎች", "ሴት", "ወንድ", "ጓደኛ",
      "ጓደኛዬ", "ቤተሰብ", "እንግዳ", "እንግዶቹ", "መጽሐፍ", "መጽሐፉ", "ገጽ", "ወደ", "ከ", "እዚህ", "እዚያ", "ላይ",
      "ውስጥ", "ጋር", "ስለ", "ግን", "ነገር", "ስለዚህ", "በጣም", "ትንሽ", "አዎ", "እሺ", "ሰላም", "አመሰግናለሁ",
      "እባክሽ", "ይቅርታ", "ሁሉም", "ሁላችንም", "ምንም", "ማንም", "ወይስ", "ወይም", "የትኛው", "የትኛውን", "ምን",
      "ማን", "የት", "መቼ", "ለምን", "ስንት", "እንዴት",
      // the culture reading and the profile
      "ሥነ", "ጽሑፍ", "ደራሲዎች", "ሠሪዎቻቸው", "ሕብረ", "ዘመናዊ", "ባህላዊ", "ባሕላዊ", "ጥንት", "ክፍለ", "ዘመን",
      "አምስተኛው", "ስድስተኛው", "ሃያኛው", "ዓለም", "ምዕራባዊ", "ተዋሕዶ", "ቤተክርስቲያን", "ቅዱስ", "መነኰስ",
      "አክሱማዊ", "ማስታወሻ", "ምልክቶች", "ድጓ", "ዘመሪ", "ጸሎት", "ጾም", "አምስት", "አውሮፓ", "አሜሪካ",
      "ጃዝ", "ኤሌክትሪክ", "ጊታር", "ዘመናዊነት", "ብሔር", "ብሔረሰቦች", "ኦሮምኛ", "ትግርኛ", "ጉራጌኛ",
      "ተወዳጅ", "ሽያጭ", "ተተርጉሟል", "ተተረጐመ", "ትርጉም", "ገጣሚዎች", "ሠዓሊዎች", "ሙዚቀኞች", "ሙዚቀኛ",
      // goal and section labels
      "ማወዳደር", "የወደድኩትን", "ማስተዋወቅ", "ተረት", "መንገር", "ነገሮችን", "እንደሚሆን", "የመጨረሻው",
      // bare prefixes and stems quoted inside the explanations
      "ብ", "ቢ", "ካ", "ከ", "ም", "ኤ", "ዬ", "ካል", "ሰም", "ወርቅ",
      // more ብ- conditional and counterfactual forms used in the tables and answers
      "ብትመጡ", "ቢዘንብ", "ባይዘንብ", "ብትጠሪኝ", "ብታገኝ", "ብነሣ", "ባጠና", "ብንወጣ", "ባልገዛ", "ብለን",
      "ብሰማ", "ብታዳምጪው", "ባትረጂም", "ባትጠራኝ", "ካልሄድኩ", "ካልሄደች", "ከሆነ", "ሲዘፍንልሽ",
      // result clauses and other ordinary verb forms
      "እነግርሻለሁ", "እነግረዋለሁ", "አልዘገይም", "እሠራ", "እንወጣ", "እንደሰት", "እደሰት", "ተደሰትኩ", "ባልሄድ", "አላጣም",
      "አልመርጥም", "ይከፋል", "ቀጣይ", "ቆየ", "ደውዪ", "አትፍሪ", "ትናገራለች", "ታደርጊያለሽ", "እንዘዝ",
      "ትመጫለሽ", "ትዘፍናለች", "አነብባለሁ", "አዳምጣለሁ", "አላይም", "እቆያለሁ", "ሰምቼ", "ይዘፍናል", "ይገባኛል",
      "ትደሰቻለሽ", "ይስቃል", "ደክሞኛል", "እመጣለሁ", "ልግዛ", "አያስፈልግም", "ይከፈላል", "ይልሻል", "በተለይ",
      "ይመስለኛል", "የምትወጂ", "የምትፈልጊ", "አልጨፈረችም", "ይናደዳሉ", "ማፈር", "መጠበቅ", "ሄድኩ", "ጸጥታ",
      "ያስፈልጋል", "ዋና", "እያንዳንዱ", "ክብር", "ይዘመራል", "ስድስተኛ", "ገንዘቤን", "እኖራለሁ", "አልፈልግም",
      "አብረን", "እንሂድ", "ዘፈነው", "ጻፈው", "ተዋናዩ", "ድምጿ", "እህቷ", "ቀድሞ"
    ],
    sections: {}
  };

  // ================= VOCABULARY =================
  L.sections.vocabulary = {
    deck: deckOf("vocabulary"),
    practice: [
      { id: "l12-vocab-p1", type: "oddOneOut", prompt: "Three of these are instruments. Which one is not?", options: ["ክራር", "መሲንቆ", "ዋሽንት", "ዘፋኝ"], answer: 3, explanation: "ዘፋኝ is a singer. The other three are instruments.", source: "original" },
      { id: "l12-vocab-p2", type: "oddOneOut", prompt: "Which one is not a kind of writing?", options: ["ግጥም", "ልብ ወለድ", "ታሪክ", "ከበሮ"], answer: 3, explanation: "ከበሮ is a drum.", source: "original" },
      { id: "l12-vocab-p3", type: "oddOneOut", prompt: "Which one is a person, not a thing?", options: ["ሥዕል", "ዜማ", "ደራሲ", "ዘፈን"], answer: 2, explanation: "ደራሲ is an author.", source: "original" },
      { id: "l12-vocab-p4", type: "matching", prompt: "Match each instrument with what it is.", pairs: [{ left: "ክራር", right: "a lyre with strings you pluck" }, { left: "መሲንቆ", right: "a one-string fiddle played with a bow" }, { left: "ዋሽንት", right: "a wooden flute" }, { left: "በገና", right: "a large harp, used for prayer" }, { left: "ከበሮ", right: "a drum" }], explanation: "ከበሮ is on your own fidel reading sheet in Verbs.docx.", source: "VB line 225; Music In Africa" },
      { id: "l12-vocab-p5", type: "matching", prompt: "Match the maker with what they make.", pairs: [{ left: "ደራሲ", right: "መጽሐፍ" }, { left: "ገጣሚ", right: "ግጥም" }, { left: "ዘፋኝ", right: "ዘፈን" }, { left: "ሠዓሊ", right: "ሥዕል" }, { left: "ተዋናይ", right: "ፊልም" }, { left: "አዝማሪ", right: "መሲንቆ" }], explanation: "Most of these words are built from the thing they make.", source: "FSI Vol. 1" },
      { id: "l12-vocab-p6", type: "fillDialogue", prompt: "Complete the conversation about Saturday night.", lines: [{ speaker: "ማርታ", text: "ቅዳሜ ማታ ___ አለ። ትመጫለሽ?" }, { speaker: "ሽፍን", text: "ምን ዓይነት ___ ነው?" }, { speaker: "ማርታ", text: "አንድ ዝነኛ ___ ትዘፍናለች።" }, { speaker: "ሽፍን", text: "___ ስንት ነው?" }, { speaker: "ማርታ", text: "ርካሽ ነው። ___ ቤት እንሂድ።" }], bank: ["ኮንሰርት", "ሙዚቃ", "ዘፋኝ", "ቲኬት", "አዝማሪ"], answer: ["ኮንሰርት", "ሙዚቃ", "ዘፋኝ", "ቲኬት", "አዝማሪ"], explanation: "Concert, music, singer, ticket, azmari house.", source: "original" },
      { id: "l12-vocab-p7", type: "fillBlanks", prompt: "Fill in the word.", text: "I read a novel: ___ አነበብኩ። · We watched a film: ___ አየን። · She wrote a poem: ___ ጻፈች።", answer: ["ልብ ወለድ", "ፊልም", "ግጥም"], explanation: "Novel, film, poem.", source: "FSI Vol. 1" },
      { id: "l12-vocab-p8", type: "type", prompt: "Write in Amharic: “I like this song.”", answer: "ይህ ዘፈን ደስ ይለኛል።", accept: ["ይህ ዘፈን ደስ ይለኛል", "ይህን ዘፈን እወዳለሁ።"], answerTr: "yih zefen des yilegnal", explanation: "ደስ ይለኛል is the impersonal “it pleases me”, from the Lesson 5 list.", source: "PDF L5 p.14" },
      { id: "l12-vocab-p9", type: "type", mode: "en", prompt: "What is an አዝማሪ?", answer: "a travelling singer who makes up verses about the people in the room", accept: ["a travelling singer", "a minstrel who improvises verses", "a singer who improvises about the guests"], explanation: "They play the መሲንቆ and improvise, often teasing the audience.", source: "Music In Africa" },
      { id: "l12-vocab-p10", type: "open", prompt: "Write five sentences about the music, books or films you like.", modelAnswer: "የኢትዮጵያ ሙዚቃ እወዳለሁ።\nክራር ደስ ይለኛል።\nብዙ ልብ ወለድ አነብባለሁ።\nፊልም ግን ብዙ አላይም።\nከሁሉም ግጥም እመርጣለሁ።", modelAnswerEn: "I love Ethiopian music. I like the krar. I read a lot of novels. But I do not watch many films. Of all of them I prefer poetry.", checklist: ["Five sentences", "At least three of this section's words", "At least one thing you do not like"], source: "original" }
    ],
    communication: [
      { id: "l12-vocab-c1", type: "rolePlay", prompt: "Role-play: Martha is trying to get you out of the house on Saturday night.", partnerName: "ማርታ", meName: "ሽፍን", start: "start",
        nodes: {
          start: { partner: "ሽፍን! ቅዳሜ ማታ ምን ታደርጊያለሽ?", partnerEn: "Shifin! What are you doing on Saturday night?", choices: [{ text: "ምንም። እቤት እቆያለሁ።", en: "Nothing. I am staying home.", next: "n1" }, { text: "አላውቅም። ምን አለ?", en: "I do not know. What is happening?", next: "n1" }] },
          n1: { partner: "ፒያሳ አዝማሪ ቤት አለ። ሙዚቃው ድንቅ ነው።", partnerEn: "There is an azmari house in Piazza. The music is wonderful.", choices: [{ text: "አዝማሪ ምንድን ነው?", en: "What is an azmari?", next: "n2" }, { text: "ሰምቼ አላውቅም። ውድ ነው?", en: "I have never heard of it. Is it expensive?", next: "n2" }] },
          n2: { partner: "መሲንቆ ይዞ ስለ ታዳሚው ይዘፍናል። አስቂኝ ነው።", partnerEn: "He holds a masenqo and sings about the audience. It is funny.", choices: [{ text: "ስለ እኔም ይዘፍናል?", en: "Will he sing about me too?", next: "n3" }, { text: "አማርኛው ይገባኛል?", en: "Will I understand the Amharic?", next: "n3" }] },
          n3: { partner: "ሁሉንም ባትረጂም ትደሰቻለሽ። ሁሉም ይስቃል።", partnerEn: "Even if you do not understand all of it you will enjoy it. Everyone laughs.", choices: [{ text: "እሺ! ስንት ሰዓት?", en: "All right! What time?", next: "n4" }, { text: "ብመጣ ኖሮ ጥሩ ነበር፤ ግን ደክሞኛል።", en: "It would have been nice if I came, but I am tired.", next: "n4" }] },
          n4: { partner: "ሦስት ሰዓት። ብትመጪ በጣም ደስ ይለኛል።", partnerEn: "At nine o'clock. If you come I will be very glad.", typed: true, model: "እሺ እመጣለሁ። ቲኬት ልግዛ?", next: "end" },
          end: { partner: "አያስፈልግም። እዚያ ይከፈላል። ቀስ ብለሽ ነይ።", partnerEn: "It is not needed. You pay there. Come at your own pace.", end: true, note: "Run it again and take the other branch." }
        }, source: "original; FSI Vol. 1" },
      { id: "l12-vocab-c2", type: "open", prompt: "Write-it: recommend one song, one book and one film to an Ethiopian friend, one sentence each, saying why.", modelAnswer: "ይህን ዘፈን እመክርሻለሁ፤ ድምፁ ድንቅ ነው።\nይህ ልብ ወለድ አሳዛኝ ነው፤ ግን ቆንጆ ነው።\nፊልሙ አስቂኝ ነው፤ ሁላችንም ሳቅን።", modelAnswerEn: "I recommend this song to you; the voice is wonderful. This novel is sad, but it is beautiful. The film is funny; we all laughed.", checklist: ["Three recommendations", "A reason for each", "At least two adjectives from this lesson"], source: "original" },
      { id: "l12-vocab-c3", type: "tutorCard", title: "What you listen to and what you read", task: "Speaking preparation for a teacher or friend. Part 1: describe your taste in music, books and film in six sentences, including one thing you dislike. Part 2: your partner names three things and you say which you prefer and why, using እመርጣለሁ and ይሻላል. Part 3: recommend one thing to them properly, with a reason and one sentence about who would like it.", phrases: [{ am: "የትኛውን ትመርጫለሽ?", en: "Which do you prefer?" }, { am: "ሙዚቃን እመርጣለሁ።", en: "I prefer music." }, { am: "ይህ ዘፈን ደስ ይለኛል።", en: "I like this song." }, { am: "ከሁሉም ይህ ይሻላል።", en: "Of all of them this is the best." }, { am: "አሰልቺ ነበር።", en: "It was boring." }, { am: "ድንቅ ነው! በጣም ተደሰትኩ።", en: "It is wonderful! I enjoyed it very much." }, { am: "ይህን መጽሐፍ እመክርሻለሁ።", en: "I recommend this book to you." }, { am: "ብታዳምጪው ደስ ይልሻል።", en: "If you listen to it you will like it." }], modelAnswers: [{ am: "የኢትዮጵያ ሙዚቃ እወዳለሁ። በተለይ ክራር ደስ ይለኛል። ብዙ ልብ ወለድ አነብባለሁ። ፊልም ግን ብዙ አላይም። አሰልቺ ይመስለኛል። ከሁሉም ግጥም እመርጣለሁ።", en: "I love Ethiopian music. I especially like the krar. I read a lot of novels. But I do not watch many films. They seem boring to me. Of all of them I prefer poetry." }, { am: "ይህን መጽሐፍ እመክርሻለሁ። ታሪኩ አሳዛኝ ነው ግን ቆንጆ ነው። ግጥም የምትወጂ ከሆነ ደስ ይልሻል።", en: "I recommend this book to you. The story is sad but beautiful. If you are someone who likes poetry, you will enjoy it." }], source: "original" }
    ],
    canDo: { id: "l12-vocab-cando", type: "canDo", source: "original", statement: { am: "ስለ ሙዚቃ፣ መጽሐፍ እና ፊልም መናገር እችላለሁ።", en: "I can talk about music, books and film." }, task: { type: "type", prompt: "Prove it: write “I read a novel and watched a film.”", answer: "ልብ ወለድ አነበብኩ፤ ፊልምም አየሁ።", accept: ["ልብ ወለድ አነበብኩ ፊልምም አየሁ።", "ልብ ወለድ አነበብኩና ፊልም አየሁ።", "ልብ ወለድ አነበብኩ። ፊልም አየሁ።"], answerTr: "lib weled anebbebku, filmim ayehu", explanation: "Two perfects joined with -ና or -ም.", source: "FSI Vol. 1" } }
  };

  // ================= STORY =================
  L.sections.story = {
    deck: deckOf("story"),
    episode: {
      title: { am: "በአዝማሪ ቤት", en: "A night at the azmari bet" },
      previously: "Shifin has now been in Addis Ababa long enough to argue about the news. Martha has decided that her Amharic will never be finished until she has been teased in it by a professional.",
      cast: ["ሽፍን", "ማርታ", "አዝማሪው"],
      lines: [
        { speaker: "", am: "ቅዳሜ ማታ ነው። ሽፍን እና ማርታ ወደ ፒያሳ ሄዱ።", en: "It is Saturday night. Shifin and Martha went to Piazza." },
        { speaker: "ማርታ", am: "እዚህ ነው። ትንሽ ቤት ነው፤ ግን ከሁሉም ይሻላል።", en: "Here it is. It is a small place, but it is better than all the others." },
        { speaker: "ሽፍን", am: "ጨለማ ነው። ታዳሚው ብዙ ነው።", en: "It is dark. The audience is large." },
        { speaker: "", am: "ገቡ። አንድ ትንሽ ጠረጴዛ አገኙ። ጠጅ አዘዙ።", en: "They went in. They found a small table. They ordered tej." },
        { speaker: "ማርታ", am: "አየሽ? መድረኩ የለም። አዝማሪው በመካከል ይቆማል።", en: "You see? There is no stage. The azmari stands in the middle." },
        { speaker: "ሽፍን", am: "ምን ይዟል?", en: "What is he holding?" },
        { speaker: "ማርታ", am: "መሲንቆ ነው። አንድ ሕብረ ብቻ አለው።", en: "It is a masenqo. It has only one string." },
        { speaker: "", am: "አዝማሪው ተነሣ። መሲንቆውን መታ። ሁሉም ዝም አሉ።", en: "The azmari stood up. He struck the masenqo. Everyone went quiet." },
        { speaker: "አዝማሪው", am: "እንኳን ደህና መጣችሁ! ዛሬ ስለ እናንተ እዘፍናለሁ።", en: "Welcome! Tonight I will sing about you." },
        { speaker: "", am: "ስለ አንድ ሽማግሌ ዘፈነ። ሽማግሌው ሳቀ። ሁሉም አጨበጨቡ።", en: "He sang about an old man. The old man laughed. Everyone applauded." },
        { speaker: "", am: "ስለ አንዲት ሙሽራ ዘፈነ። ሙሽራዋ ፊቷን ሸፈነች።", en: "He sang about a bride. The bride covered her face." },
        { speaker: "ሽፍን", am: "ማርታ! ወደዚህ እየመጣ ነው።", en: "Martha! He is coming this way." },
        { speaker: "ማርታ", am: "አትፍሪ። ፈገግ በዪ።", en: "Do not be afraid. Smile." },
        { speaker: "አዝማሪው", am: "ይህች እንግዳ ከየት መጣች? አማርኛ ትናገራለች?", en: "Where has this guest come from? Does she speak Amharic?" },
        { speaker: "ታዳሚ", am: "ጠይቃት!", en: "Ask her!" },
        { speaker: "ሽፍን", am: "ትንሽ እናገራለሁ።", en: "I speak a little." },
        { speaker: "", am: "ታዳሚው ሳቀ። አዝማሪው መሲንቆውን መታ።", en: "The audience laughed. The azmari struck the masenqo." },
        { speaker: "አዝማሪው", am: "“ትንሽ” አለች፤ ግን በአማርኛ አለች! ትንሽ የሚል ብዙ ያውቃል!", en: "“A little,” she said; but she said it in Amharic! One who says “a little” knows a lot!" },
        { speaker: "", am: "ሁሉም ሳቁ። ሽፍን ቀላች፤ ግን ተደሰተች።", en: "Everyone laughed. Shifin blushed, but she was delighted." },
        { speaker: "ማርታ", am: "አየሽ? ብትፈሪ ኖሮ ይህን ሁሉ ታጪ ነበር።", en: "You see? If you had been afraid, you would have missed all this." },
        { speaker: "ሽፍን", am: "እውነት ነው። ቤት ብቆይ ኖሮ ምንም አላውቅም ነበር።", en: "It is true. If I had stayed home I would have known none of it." },
        { speaker: "", am: "አዝማሪው ወደ ሌላ ጠረጴዛ ሄደ። ስለ አንድ ወጣት ዘፈነ።", en: "The azmari moved to another table. He sang about a young man." },
        { speaker: "ሽፍን", am: "ስለ ምን ይዘፍናል?", en: "What is he singing about?" },
        { speaker: "ማርታ", am: "ልጁ አዲስ ጫማ ገዝቷል። አዝማሪው አየው።", en: "The young man has bought new shoes. The azmari noticed." },
        { speaker: "ሽፍን", am: "ስለ ጫማ ዘፈን?", en: "A song about shoes?" },
        { speaker: "ማርታ", am: "አዎ። ስለ ማንኛውም ነገር ይዘፍናል። ይህ ሥራው ነው።", en: "Yes. He sings about anything at all. This is his craft." },
        { speaker: "ሽፍን", am: "ቃላቱን ቀድሞ ያውቃል?", en: "Does he know the words beforehand?" },
        { speaker: "ማርታ", am: "አያውቅም። አሁን ይፈጥራቸዋል። ስለዚህ ድንቅ ነው።", en: "He does not. He is making them up now. That is what makes it wonderful." },
        { speaker: "", am: "ሙዚቃው ቀጠለ። ክራር እና ከበሮ ተጨመሩ።", en: "The music went on. A krar and a drum were added." },
        { speaker: "ሽፍን", am: "ይህ ድምፅ ምንድን ነው? ለስላሳ ነው።", en: "What is this sound? It is soft." },
        { speaker: "ማርታ", am: "ዋሽንት ነው። ከሁሉም መሣሪያ የበለጠ እወዳለሁ።", en: "It is a washint. I love it more than any other instrument." },
        { speaker: "ሽፍን", am: "እኔም። ብዙ ሰው ተነሣ። ይጨፍራሉ።", en: "Me too. Many people have got up. They are dancing." },
        { speaker: "ማርታ", am: "ነይ እንጨፍር!", en: "Come, let's dance!" },
        { speaker: "ሽፍን", am: "አላውቅም! እግሬ አይሠራም።", en: "I do not know how! My feet do not work." },
        { speaker: "ማርታ", am: "ማንም አያይሽም። ጨለማ ነው።", en: "Nobody is looking at you. It is dark." },
        { speaker: "", am: "ሽፍን ተነሣች። ብዙ ሳቁ። ሁለት ሰዓት ጨፈሩ።", en: "Shifin got up. They laughed a lot. They danced for two hours." },
        { speaker: "ማርታ", am: "አየሽ? እግርሽ ይሠራል።", en: "You see? Your feet do work." },
        { speaker: "ሽፍን", am: "ደከመኝ! ውኃ ልጠጣ።", en: "I am tired! Let me drink some water." },
        { speaker: "", am: "አዝማሪው ዘፈኑን ጨረሰ። ታዳሚው ብዙ አጨበጨበ።", en: "The azmari finished his song. The audience applauded loudly." },
        { speaker: "ማርታ", am: "ገንዘብ ስጪው። ይህ ልማዱ ነው።", en: "Give him money. That is the custom." },
        { speaker: "ሽፍን", am: "ስንት ልስጠው?", en: "How much should I give him?" },
        { speaker: "ማርታ", am: "የፈለግሽውን። ትንሽም ብትሆን ደስ ይለዋል።", en: "Whatever you like. Even a little pleases him." },
        { speaker: "", am: "ሽፍን ገንዘብ ሰጠችው። አዝማሪው ፈገግ አለ። እኩለ ሌሊት ላይ ወጡ።", en: "Shifin gave him money. The azmari smiled. They left at midnight." },
        { speaker: "ሽፍን", am: "ማርታ፣ ይህ ከሁሉም ምሽት ይበልጣል።", en: "Martha, this is the best evening of all." },
        { speaker: "ማርታ", am: "አየሽ? ቀደም ብዬ ብነግርሽ ኖሮ ትመጪ ነበር።", en: "You see? If I had told you sooner you would have come." },
        { speaker: "ሽፍን", am: "ምናልባት። ግን አሁን አውቃለሁ።", en: "Perhaps. But now I know." },
        { speaker: "", am: "ወደ ቤት እየሄዱ ነው። መንገዱ ጸጥ ብሏል።", en: "They are walking home. The street has gone quiet." },
        { speaker: "ሽፍን", am: "ማርታ፣ አዝማሪው ስለ እኔ ምን አለ? ሁሉንም አልገባኝም።", en: "Martha, what did the azmari say about me? I did not understand all of it." },
        { speaker: "ማርታ", am: "ሁለት ነገር አለ። አንዱ ላይ ሌላው ተደብቋል።", en: "There were two things. One was hidden under the other." },
        { speaker: "ሽፍን", am: "እንዴት?", en: "How?" },
        { speaker: "ማርታ", am: "ሰም እና ወርቅ ይባላል። ቃሉ ሰም ነው፤ ትርጉሙ ወርቅ ነው።", en: "It is called wax and gold. The word is the wax; the meaning is the gold." },
        { speaker: "ሽፍን", am: "ስለዚህ ግጥሙ ሁለት ትርጉም አለው?", en: "So the verse has two meanings?" },
        { speaker: "ማርታ", am: "አዎ። ግጥማችን ሁሉ እንደዚያ ነው። ደራሲዎችም ይጠቀሙበታል።", en: "Yes. All our poetry is like that. Writers use it too." },
        { speaker: "ሽፍን", am: "ድንቅ ነው። መጽሐፍ ብታመጪልኝ በደስታ አነብባለሁ።", en: "That is wonderful. If you brought me a book I would read it gladly." },
        { speaker: "ማርታ", am: "ነገ አመጣልሻለሁ። ግን ቀላል አይደለም።", en: "I will bring you one tomorrow. But it is not easy." },
        { speaker: "ሽፍን", am: "ቀላል ቢሆን ኖሮ አልፈልገውም ነበር።", en: "If it were easy I would not want it." },
        { speaker: "ማርታ", am: "አሁን እንደ ኢትዮጵያዊ ተናገርሽ!", en: "Now you have spoken like an Ethiopian!" }
      ],
      glossary: { "ጨለማ": "dark, darkness", "ገቡ": "they went in", "አገኙ": "they found", "ጠጅ": "tej, honey wine", "አዘዙ": "they ordered", "በመካከል": "in the middle", "ይቆማል": "he stands", "ይዟል": "he is holding", "ሕብረ": "string (of an instrument)", "መታ": "he struck, he beat", "መሲንቆውን": "the masenqo (as object)", "ዝም": "silent", "እንኳን ደህና መጣችሁ": "welcome! (to more than one)", "እዘፍናለሁ": "I will sing", "ሽማግሌ": "an old man; an elder", "ሙሽራ": "a bride", "ፊቷን": "her face", "ሸፈነች": "she covered", "ወደዚህ": "this way", "እየመጣ": "coming", "ፈገግ በዪ": "smile! (to a woman)", "ይህች": "this (feminine)", "እንግዳ": "guest, stranger", "ጠይቃት": "ask her!", "እናገራለሁ": "I speak", "የሚል": "who says", "ያውቃል": "he or she knows", "ቀላች": "she blushed", "ተደሰተች": "she was delighted", "ብትፈሪ": "if you (f.) had been afraid", "ታጪ": "you would have missed", "ብቆይ": "if I had stayed", "አላውቅም": "I do not know", "ተጨመሩ": "they were added", "ለስላሳ": "soft, smooth", "ይጨፍራሉ": "they are dancing", "እንጨፍር": "let us dance", "አይሠራም": "it does not work", "ማንም": "nobody, anybody", "አያይሽም": "nobody sees you", "ተነሣች": "she got up", "እኩለ ሌሊት": "midnight", "ወጡ": "they went out, they left", "ቀደም ብዬ": "earlier, sooner", "ብነግርሽ": "if I had told you (f.)", "ትመጪ": "you (f.) would come; with ኖሮ … ነበር, you would have come", "ምናልባት": "perhaps", "አውቃለሁ": "I know", "ወጣት": "a young man, a youth", "ልጁ": "the young man, the boy", "ጫማ": "shoe, shoes", "ገዝቷል": "he has bought", "አየው": "he noticed it, he saw it", "ማንኛውም": "any at all", "ሥራው": "his work, his craft", "ቃላቱን": "the words (as object)", "ቀድሞ": "beforehand, in advance", "አያውቅም": "he does not know", "ይፈጥራቸዋል": "he creates them", "እግርሽ": "your (f.) feet", "ይሠራል": "it works", "ልጠጣ": "let me drink", "ዘፈኑን": "his song (as object)", "ጨረሰ": "he finished", "ገንዘብ": "money", "ስጪው": "give him! (to a woman)", "ልማዱ": "the custom", "ልስጠው": "should I give him", "የፈለግሽውን": "whatever you (f.) like", "ትንሽም": "even a little", "ብትሆን": "if it were", "ይለዋል": "it pleases him", "ሰጠችው": "she gave him", "ፈገግ አለ": "he smiled", "እየሄዱ": "walking, while going", "መንገዱ": "the street, the road", "ጸጥ ብሏል": "it has gone quiet", "ሁሉንም": "all of it", "አልገባኝም": "I did not understand", "አንዱ": "one of them", "ሌላው": "the other", "ተደብቋል": "it is hidden", "ሰም": "wax", "ወርቅ": "gold", "ይባላል": "it is called", "ቃሉ": "the word", "ትርጉሙ": "its meaning", "ትርጉም": "meaning, translation", "ግጥሙ": "the poem", "ግጥማችን": "our poetry", "እንደዚያ": "like that", "ደራሲዎችም": "writers too", "ይጠቀሙበታል": "they use it", "ብታመጪልኝ": "if you (f.) brought me", "በደስታ": "gladly, with pleasure", "አመጣልሻለሁ": "I will bring you (f.)", "ቀላል": "easy, simple", "አልፈልገውም": "I would not want it", "ተናገርሽ": "you (f.) spoke", "ኢትዮጵያዊ": "an Ethiopian" },
      newWords: ids("አዝማሪ", "መሲንቆ", "ዋሽንት", "ታዳሚ", "አጨበጨበ")
    },
    expressions: [
      { group: "Getting someone out", am: "ቅዳሜ ማታ ምን ታደርጊያለሽ?", en: "What are you doing on Saturday night?" },
      { group: "Getting someone out", am: "ብትመጪ በጣም ደስ ይለኛል።", en: "If you come I will be very glad." },
      { group: "At the table", am: "ጠረጴዛ አለ? ጠጅ እንዘዝ።", en: "Is there a table? Let's order tej." },
      { group: "Being teased", am: "አትፍሪ። ፈገግ በዪ።", en: "Do not be afraid. Smile." },
      { group: "Being teased", am: "ትንሽ እናገራለሁ።", en: "I speak a little." },
      { group: "Enjoying it", am: "በጣም ተደሰትኩ። ድንቅ ነው!", en: "I enjoyed it very much. It is wonderful!" },
      { group: "Comparing", am: "ከሁሉም መሣሪያ ዋሽንት የበለጠ እወዳለሁ።", en: "I love the washint more than any other instrument." },
      { group: "Comparing", am: "ይህ ከሁሉም ምሽት ይበልጣል።", en: "This is the best evening of all." },
      { group: "What would have been", am: "ቤት ብቆይ ኖሮ ምንም አላውቅም ነበር።", en: "If I had stayed home I would have known none of it." },
      { group: "What would have been", am: "ቀደም ብዬ ብነግርሽ ኖሮ ትመጪ ነበር።", en: "If I had told you sooner you would have come." }
    ],
    comprehension: [
      { id: "l12-story-q1", type: "whoSaid", prompt: "Who said it?", line: "“ትንሽ” አለች፤ ግን በአማርኛ አለች! ትንሽ የሚል ብዙ ያውቃል!", options: ["ማርታ", "አዝማሪው", "ሽፍን"], answer: 1, explanation: "The azmari, turning her answer into a verse.", source: "original" },
      { id: "l12-story-q2", type: "whoSaid", prompt: "Who said it?", line: "ቤት ብቆይ ኖሮ ምንም አላውቅም ነበር።", options: ["ማርታ", "አዝማሪው", "ሽፍን"], answer: 2, explanation: "Shifin, once she has stopped blushing.", source: "original" },
      { id: "l12-story-q3", type: "trueFalse", prompt: "True or false?", statement: "አዝማሪ ቤት ውስጥ ትልቅ መድረክ አለ።", answer: false, correction: "መድረክ የለም። አዝማሪው በመካከል ይቆማል።", explanation: "There is no stage; he stands among the tables.", source: "original" },
      { id: "l12-story-q4", type: "trueFalse", prompt: "True or false?", statement: "መሲንቆ አንድ ሕብረ ብቻ አለው።", answer: true, explanation: "One string, played with a bow.", source: "original; Wikipedia, Masenqo" },
      { id: "l12-story-q5", type: "trueFalse", prompt: "True or false?", statement: "ሽፍን አልጨፈረችም።", answer: false, correction: "ተነሣች እና ጨፈረች።", explanation: "Martha pointed out that it was dark.", source: "original" },
      { id: "l12-story-q6", type: "mcq", prompt: "What does the azmari sing about?", options: ["old songs everyone knows", "the people in the room", "the news", "the government"], answer: 1, explanation: "He improvises about the guests: an old man, a bride, then Shifin.", source: "original; Music In Africa" },
      { id: "l12-story-q7", type: "mcq", prompt: "Which instrument does Martha love most?", options: ["ክራር", "መሲንቆ", "ዋሽንት", "ከበሮ"], answer: 2, explanation: "ከሁሉም መሣሪያ ዋሽንት የበለጠ እወዳለሁ።", source: "original" },
      { id: "l12-story-q8", type: "mcq", prompt: "What is Martha's point in ብትፈሪ ኖሮ ይህን ሁሉ ታጪ ነበር?", options: ["that Shifin should be more careful", "that being afraid would have cost her the evening", "that the azmari was frightening", "that they should leave"], answer: 1, explanation: "An unreal condition about the evening that did not happen.", source: "original" },
      { id: "l12-story-q9", type: "order", prompt: "Put the evening in order.", items: ["ወደ ፒያሳ ሄዱ።", "ጠጅ አዘዙ።", "አዝማሪው ስለ ሽማግሌው ዘፈነ።", "ስለ ሽፍን ዘፈነ።", "ክራር እና ከበሮ ተጨመሩ።", "እኩለ ሌሊት ላይ ወጡ።"], explanation: "Piazza, tej, the old man, Shifin, more instruments, midnight.", source: "original" }
    ],
    expansion: [
      { id: "l12-story-x1", type: "open", prompt: "Predict: Shifin tells Ato Getachew about the evening the next day. Write three sentences, one of them an unreal condition.", modelAnswer: "ትላንት ማታ አዝማሪ ቤት ሄድን። አዝማሪው ስለ እኔ ዘፈነ። ማርታ ባትጠራኝ ኖሮ አልሄድም ነበር።", modelAnswerEn: "Last night we went to an azmari house. The azmari sang about me. If Martha had not called me, I would not have gone.", checklist: ["Three sentences", "One with ኖሮ and ነበር", "At least one word from this section"], source: "original" },
      { id: "l12-story-x2", type: "open", prompt: "Your opinion: the azmari teases paying guests to their faces and they love it. Would that work where you are from? One or two sentences.", modelAnswer: "እኔ ሀገር አይሠራም። ሰዎች ይናደዳሉ።", modelAnswerEn: "It would not work in my country; people would take offence. Which probably says more about us than about the azmari.", checklist: ["Gave an opinion", "Gave one reason"], source: "original" },
      { id: "l12-story-x3", type: "info", prompt: "A note on being sung about", am: "አዝማሪ ሲዘፍንልሽ ማፈር አያስፈልግም። ክብር ነው።", en: "If an azmari turns to you, you have not been singled out for humiliation; you have been included. The form is old and the rules are understood by everyone in the room: the verses are improvised, they are meant to be sharp, and the sharper they are about a person the more that person is expected to enjoy it. The one thing you should not do is look wounded. Laugh, and if you can, put a note of money in the singer's hand or on the masenqo, which is how the trade has always been paid. Sources: original, written for this course from the description of the azmari tradition in Music In Africa, “Traditional music in Ethiopia”.", source: "Music In Africa" }
    ],
    canDo: { id: "l12-story-cando", type: "canDo", source: "original", statement: { am: "ስለ አንድ ምሽት ተረት መንገር እችላለሁ።", en: "I can tell the story of an evening out." }, task: { type: "type", prompt: "Prove it: write “We went to Piazza and enjoyed it very much.”", answer: "ወደ ፒያሳ ሄድን፤ በጣም ተደሰትን።", accept: ["ወደ ፒያሳ ሄድን በጣም ተደሰትን።", "ፒያሳ ሄድን፤ በጣም ተደሰትን።"], answerTr: "wede Piyasa hiedin, betam tedessetin", explanation: "Two perfects, the second impersonal.", source: "FSI Vol. 1" } }
  };

  // ================= CULTURE =================
  L.sections.culture = {
    deck: deckOf("culture"),
    reading: {
      title: { am: "መሣሪያዎች እና ደራሲዎች", en: "The instruments and their makers" },
      paragraphs: [
        { am: "የኢትዮጵያ ሙዚቃ ሦስት ዋና መሣሪያዎች አሉት፦ ክራር፣ መሲንቆ እና ዋሽንት።", en: "Three instruments carry most of Ethiopia's secular music. The **ክራር** is a lyre whose strings are plucked or strummed, tuned to a five-note scale. The **መሲንቆ** is a single-string fiddle played with a bow, and it is the instrument of the azmari, the travelling singer who improvises verses about whoever is in the room. The **ዋሽንት** is an end-blown wooden flute. A fourth, the **በገና**, is a large harp reserved almost entirely for prayer and for the fasting season, and a fifth, the **ከበሮ**, is the drum that carries almost everything else." },
        { am: "ብዙ ብሔረሰቦች አሉ። እያንዳንዱ የራሱ ሙዚቃ አለው።", en: "None of this is one tradition. Ethiopia has many peoples and many musics, and a song in Oromo, in Tigrinya or in Guragigna does not sound like a song in Amharic. What is shared is the five-note scale, which is one reason Ethiopian music is recognisable abroad after a few bars, and which is also why the Ethio-jazz of the 1960s and 1970s worked as well as it did: horns and an electric guitar dropped onto a scale that had been there for centuries." },
        { am: "ዘመናዊ ሥነ ጽሑፍም አለ። ብዙ ደራሲዎች እና ገጣሚዎች ጻፉ።", en: "Written literature in Amharic is younger than the music but not young. Novels, plays and poetry have been published since the early twentieth century, and theatre in particular has a large and serious audience in Addis Ababa. Poetry carries unusual weight: the classical form known as **ሰም እና ወርቅ**, wax and gold, builds a poem with an obvious surface meaning and a second meaning underneath it, and readers expect to have to dig." },
        { am: "ስለዚህ ግጥም በኢትዮጵያ ትልቅ ክብር አለው።", en: "For a learner this matters in a practical way. If you are told that a lyric or a proverb means something other than what the words say, that is not someone being difficult. That is the form working as designed." }
      ]
    },
    profile: {
      title: { am: "ቅዱስ ያሬድ", en: "Saint Yared" },
      paragraphs: [
        { am: "ቅዱስ ያሬድ በስድስተኛው ክፍለ ዘመን በአክሱም ኖረ። የቤተክርስቲያኑን ዜማ ፈጠረ።", en: "Yared lived in Aksum in the sixth century, traditionally dated 505 to 571, and he is credited with creating **ዜማ**, the chant of the Ethiopian Orthodox Tewahedo Church. He organised it into three modes, ግዕዝ, ዕዝል and አራራይ, and he devised a written notation of dots, dashes and curves, called melekket, to record melody and rhythm. That makes his system one of the earliest indigenous musical notations anywhere." },
        { am: "ዜማው ከአንድ ሺህ አምስት መቶ ዓመት በላይ ይዘመራል።", en: "His antiphonary, the ድጓ, preserved the melodies, and the chant has been sung continuously for around fifteen hundred years. His name is not an obscure one: it appears in the fidel reading practice in your own Verbs.docx, on the line with ሕዝብ and ከበሮ, which is a reasonable summary of what Ethiopian music is made of. He is remembered as a saint, and the school of church music is named for him." }
      ]
    },
    checks: [
      { id: "l12-cult-1", type: "matching", prompt: "Match each instrument with its description.", pairs: [{ left: "ክራር", right: "a plucked lyre on a five-note scale" }, { left: "መሲንቆ", right: "a one-string fiddle played with a bow" }, { left: "ዋሽንት", right: "an end-blown wooden flute" }, { left: "በገና", right: "a large harp used for prayer and fasting" }, { left: "ከበሮ", right: "the drum" }], explanation: "The first three are the most widespread.", source: "reading" },
      { id: "l12-cult-2", type: "mcq", prompt: "Which instrument does the azmari play?", options: ["ክራር", "መሲንቆ", "ዋሽንት", "በገና"], answer: 1, explanation: "The masenqo, while improvising verses about the audience.", source: "reading" },
      { id: "l12-cult-3", type: "trueFalse", prompt: "True or false?", statement: "Ethiopia has one national musical tradition shared by everyone.", answer: false, correction: "It has many, one for each people and language, sharing a five-note scale.", explanation: "Oromo, Tigrinya and Guragigna music all sound different.", source: "reading" },
      { id: "l12-cult-4", type: "mcq", prompt: "What is ሰም እና ወርቅ, wax and gold?", options: ["a kind of drum", "a poetic form with a surface meaning and a hidden one", "a church festival", "a musical scale"], answer: 1, explanation: "Readers are expected to dig for the second meaning.", source: "reading" },
      { id: "l12-cult-5", type: "mcq", prompt: "What is Saint Yared credited with?", options: ["translating the Bible into Geʼez", "creating the chant of the Ethiopian church and its notation", "building the churches of Lalibela", "founding the city of Aksum"], answer: 1, explanation: "ዜማ, its three modes, and the melekket notation.", source: "profile" },
      { id: "l12-cult-6", type: "fillBlanks", prompt: "Complete the facts about Saint Yared.", text: "ቅዱስ ያሬድ በ___ ኖረ። · ___ ክፍለ ዘመን ነበር። · ዜማው ከ___ ዓመት በላይ ይዘመራል።", answer: ["አክሱም", "ስድስተኛው", "1500"], acceptEach: [[], ["ስድስተኛው ክፍለ ዘመን"], ["1500", "1,500"]], explanation: "Aksum, the sixth century, about fifteen hundred years.", source: "profile" },
      { id: "l12-cult-7", type: "type", mode: "en", prompt: "Short answer: why did Ethio-jazz work so well with Western horns?", answer: "the five-note Ethiopian scale fitted the jazz instrumentation", accept: ["the pentatonic scale worked with jazz instruments", "the five note scale was already there and the horns dropped onto it", "because of the five-note scale"], explanation: "Horns and electric guitar over a scale that had been there for centuries.", source: "reading" },
      { id: "l12-cult-8", type: "open", prompt: "Opinion: a chant sung the same way for fifteen hundred years. Is that preservation or a cage? Answer in English or simple Amharic.", modelAnswer: "ትውፊት ነው። መጠበቅ ጥሩ ነው።", modelAnswerEn: "Preservation, mostly. Very little music anywhere has survived long enough for the question to even arise.", checklist: ["Gave an opinion", "Gave one reason"], source: "original" }
    ],
    sources: [
      "Traditional music in Ethiopia – Music In Africa (krar, masinko, washint, begena, kebero; the azmari tradition): https://musicinafrica.net/magazine/traditional-music-ethiopia/",
      "Krar – Wikipedia (the lyre, tuned to a pentatonic scale): https://en.wikipedia.org/wiki/Krar",
      "Masenqo – Wikipedia (the single-string bowed lute of the azmari): https://en.wikipedia.org/wiki/Masenqo",
      "Washint – Wikipedia (the end-blown wooden flute): https://en.wikipedia.org/wiki/Washint",
      "Yared – Wikipedia (about 505–571, Aksumite composer, credited with the Ethiopian liturgical chant): https://en.wikipedia.org/wiki/Yared",
      "Ethiopian chant – Britannica (zema, the three modes, the melekket notation, the Deggua): https://www.britannica.com/art/Ethiopian-chant",
      "Saint Yared (505–571) – BlackPast: https://blackpast.org/global-african-history/saint-yared-505-571/",
      "This lesson is not in the learner's three files, which stop at Lesson 10. It covers “popular culture, literature and art” from the learner's own theme list. Apart from ከበሮ and ያሬድ (both on the fidel reading sheet, Verbs.docx lines 224–225), ተጫወተ (PDF L5), ታሪክ, ቋንቋ, ፒያሳ, መጽሐፍ, ሁሉ, ትንሽ, ልጅ and ደስ አለ, every Amharic word and every grammatical form in it is FSI-plus-original and tagged for checking with a teacher.",
      "On diminutives and augmentatives: the learner's theme list asked for these. Grammar point 4 explains, with sources, that Amharic has no productive system of either, and describes what it uses instead. Nothing was invented to fill the gap."
    ]
  };

  // ================= GRAMMAR =================
  L.sections.grammar = {
    deck: deckOf("grammar"),
    points: [
      {
        id: "l12-g1", title: { am: "ቢመጣ", en: "The ብ- conditional: if he were to come" },
        explanation: "You already have one “if”. Lesson 6 and Lesson 7 gave you **ከ-** and **ካል-** for a **real** condition, something that may well happen:\n\n**ከ**መጣሽ እነግርሻለሁ። If you come, I will tell you. (you may well come)\n**ካል**ተሻለሽ ደውዪ። If you are not better, telephone.\n\nAmharic has a second “if”, **ብ-**, for a condition that is **hypothetical**: something you are imagining rather than expecting.\n\n**ብ**መጣ if I were to come\n**ብት**መጪ if you (f.) were to come\n**ቢ**መጣ if he were to come\n**ብት**መጣ if she were to come\n**ብን**መጣ if we were to come\n**ብት**መጡ if you (pl.) were to come\n**ቢ**መጡ if they were to come\n\nThe prefix carries the person, using the same endings as the jussive you learned in Lesson 9, and the verb after it is the same bare stem.\n\nThe main clause usually goes in the **imperfect**:\n\n**ብትመጪ** በጣም ደስ ይለኛል። If you came, I would be very glad.\n**ቢዘንብ** አልሄድም። If it rained, I would not go.\n\nUse ከ- when you expect it; use ብ- when you are supposing.",
        table: { headers: ["Person", "ብ- form", "English"], rows: [["እኔ", "ብመጣ", "if I were to come"], ["አንተ", "ብትመጣ", "if you (m.) were to come"], ["አንቺ", "ብትመጪ", "if you (f.) were to come"], ["እሱ", "ቢመጣ", "if he were to come"], ["እሷ", "ብትመጣ", "if she were to come"], ["እኛ", "ብንመጣ", "if we were to come"], ["እናንተ", "ብትመጡ", "if you (pl.) were to come"], ["እነሱ", "ቢመጡ", "if they were to come"]],
        notes: "Compare: **ከ**መጣሽ (real: if you come, and you might) against **ብት**መጪ (hypothetical: if you were to come)." },
        examples: [
          { am: "ብትመጪ በጣም ደስ ይለኛል።", en: "If you came, I would be very glad.", source: "original (from the episode)" }
        ],
        manualRef: true,
        practice: [
          { id: "l12-g1-1", type: "mcq", prompt: "Which prefix marks a hypothetical condition?", options: ["ከ-", "ካል-", "ብ-", "ተ-"], answer: 2, explanation: "ከ- is the real one; ብ- is the supposed one.", source: "FSI Vol. 1" },
          { id: "l12-g1-2", type: "mcq", prompt: "ቢመጣ means…", options: ["he came", "if he were to come", "he will come", "let him come"], answer: 1, explanation: "ቢ- is the third person masculine of the ብ- conditional.", source: "FSI Vol. 1" },
          { id: "l12-g1-3", type: "fillBlanks", prompt: "Fill in the ብ- form.", text: "if I were to come: ___ · if you (f.) were to come: ___ · if they were to come: ___", answer: ["ብመጣ", "ብትመጪ", "ቢመጡ"], explanation: "The jussive endings inside the ብ- frame.", source: "FSI Vol. 1" },
          { id: "l12-g1-4", type: "transform", prompt: "Change the real condition into a hypothetical one.", from: "ከመጣሽ እነግርሻለሁ።", instruction: "Say: if you were to come, I would tell you.", answer: "ብትመጪ እነግርሻለሁ።", accept: ["ብትመጪ እነግርሻለሁ"], answerTr: "bitmechi inegirshalehu", explanation: "ከ- becomes ብ-, and the verb takes the bare stem.", source: "FSI Vol. 1" },
          { id: "l12-g1-5", type: "type", prompt: "Write in Amharic: “If it rained, I would not go.”", answer: "ቢዘንብ አልሄድም።", accept: ["ቢዘንብ አልሄድም", "ዝናብ ቢዘንብ አልሄድም።"], answerTr: "bizenib alhiedim", explanation: "ብ- on the condition, the negative imperfect on the result.", source: "FSI Vol. 1" },
          { id: "l12-g1-6", type: "open", prompt: "Write four hypothetical sentences beginning with ብ-.", modelAnswer: "ብትመጪ በጣም ደስ ይለኛል።\nቢዘንብ አልሄድም።\nብንሄድ ጥሩ ነው።\nቢጠይቅ እነግረዋለሁ።", modelAnswerEn: "If you came, I would be very glad. If it rained, I would not go. If we went, it would be good. If he asked, I would tell him.", checklist: ["Four sentences", "Each beginning with a ብ- form", "Four different persons"], source: "FSI Vol. 1" }
        ]
      },
      {
        id: "l12-g2", title: { am: "ቢመጣ ኖሮ", en: "ኖሮ: if he had come, I would have told him" },
        explanation: "Add **ኖሮ** after the ብ- condition and put **ነበር** at the end of the result, and the whole thing moves into the past and becomes **counterfactual**: it did not happen, and you are saying what would have followed if it had.\n\n**ቢመጣ ኖሮ** እነግረው **ነበር**። If he had come, I would have told him.\n**ብትፈሪ ኖሮ** ይህን ሁሉ ታጪ **ነበር**። If you had been afraid, you would have missed all this.\n**ቤት ብቆይ ኖሮ** ምንም አላውቅም **ነበር**። If I had stayed home, I would have known none of it.\n\nThe pattern is fixed and worth memorising as a shape:\n\n**ብ- + stem + ኖሮ** … **imperfect + ነበር**\n\n**One thing to watch.** Lesson 6 taught you that **imperfect + ነበር** on its own means a **habit in the past**: እሄድ ነበር, I used to go. The same two words mean “I would have gone” when there is a ኖሮ clause in front. The ኖሮ is what tells them apart:\n\nእሄድ **ነበር**። I used to go. (Lesson 6)\nብትጠሪኝ **ኖሮ** እሄድ **ነበር**። If you had called me, I would have gone.\n\nSo when you meet imperfect + ነበር, look left. If there is a ኖሮ, it is a regret. If there is not, it is a habit.",
        table: { headers: ["Amharic", "English", "Which"], rows: [["እሄድ ነበር።", "I used to go.", "past habit (Lesson 6)"], ["ብትጠሪኝ ኖሮ እሄድ ነበር።", "If you had called me, I would have gone.", "counterfactual"], ["ቢመጣ ኖሮ እነግረው ነበር።", "If he had come, I would have told him.", "counterfactual"], ["ብታውቅ ኖሮ ትነግረኝ ነበር።", "If she had known, she would have told me.", "counterfactual"], ["ቲኬት ባገኝ ኖሮ እሄድ ነበር።", "If I had got a ticket, I would have gone.", "counterfactual"], ["ብትፈሪ ኖሮ ታጪ ነበር።", "If you had been afraid, you would have missed it.", "counterfactual"], ["ቀደም ብዬ ብነግርሽ ኖሮ ትመጪ ነበር።", "If I had told you sooner, you would have come.", "counterfactual"]] },
        examples: [
          { am: "ቤት ብቆይ ኖሮ ምንም አላውቅም ነበር።", en: "If I had stayed home, I would have known none of it.", source: "original (from the episode)" },
          { am: "ብትፈሪ ኖሮ ይህን ሁሉ ታጪ ነበር።", en: "If you had been afraid, you would have missed all this.", source: "original (from the episode)" }
        ],
        manualRef: true,
        practice: [
          { id: "l12-g2-1", type: "mcq", prompt: "What does ኖሮ add to a ብ- condition?", options: ["politeness", "a question", "that it did not actually happen", "the future"], answer: 2, explanation: "It makes the condition counterfactual.", source: "FSI Vol. 1" },
          { id: "l12-g2-2", type: "mcq", prompt: "What goes at the end of the result clause?", options: ["ኖሮ", "ነበር", "ነው", "ግን"], answer: 1, explanation: "imperfect + ነበር.", source: "FSI Vol. 1" },
          { id: "l12-g2-3", type: "mcq", prompt: "እሄድ ነበር with no ኖሮ in front of it means…", options: ["I would have gone", "I used to go", "I will go", "let me go"], answer: 1, explanation: "That is the Lesson 6 past habit. The ኖሮ is what changes it.", source: "PDF L6; FSI Vol. 1" },
          { id: "l12-g2-4", type: "fillBlanks", prompt: "Complete the counterfactual.", text: "ቢመጣ ___ እነግረው ___። · ብታውቅ ___ ትነግረኝ ___።", answer: ["ኖሮ", "ነበር", "ኖሮ", "ነበር"], explanation: "ኖሮ after the condition, ነበር at the end.", source: "FSI Vol. 1" },
          { id: "l12-g2-5", type: "transform", prompt: "Make it a regret about the past.", from: "ብትመጪ ደስ ይለኛል።", instruction: "Say: if you had come, I would have been glad.", answer: "ብትመጪ ኖሮ ደስ ይለኝ ነበር።", accept: ["ብትመጪ ኖሮ ደስ ይለኝ ነበር"], answerTr: "bitmechi noro des yilegn neber", explanation: "Add ኖሮ and put ነበር at the end.", source: "FSI Vol. 1" },
          { id: "l12-g2-6", type: "type", prompt: "Write in Amharic: “If I had got a ticket, I would have gone.”", answer: "ቲኬት ባገኝ ኖሮ እሄድ ነበር።", accept: ["ቲኬት ባገኝ ኖሮ እሄድ ነበር"], answerTr: "tiket bagegn noro ihied neber", explanation: "ብ- contracts to ባ- before a stem beginning with አ.", source: "FSI Vol. 1" },
          { id: "l12-g2-7", type: "translate", direction: "am-en", prompt: "Translate into English.", from: "ቀደም ብዬ ብነግርሽ ኖሮ ትመጪ ነበር።", answer: "If I had told you sooner, you would have come.", accept: ["if i had told you sooner you would have come", "Had I told you earlier, you would have come."], explanation: "Martha's last word in the episode.", source: "original" },
          { id: "l12-g2-8", type: "open", prompt: "Write five regrets about your own week, each with ኖሮ and ነበር.", modelAnswer: "ቀደም ብዬ ብነሣ ኖሮ አልዘገይም ነበር።\nብትጠሪኝ ኖሮ እመጣ ነበር።\nቲኬት ባገኝ ኖሮ ኮንሰርት እሄድ ነበር።\nብዙ ባጠና ኖሮ ጥሩ እሠራ ነበር።\nዝናብ ባይዘንብ ኖሮ እንወጣ ነበር።", modelAnswerEn: "If I had got up earlier, I would not have been late. If you had called me, I would have come. If I had got a ticket, I would have gone to the concert. If I had studied a lot, I would have done well. If it had not rained, we would have gone out.", checklist: ["Five sentences", "Every one has ኖሮ", "Every one ends with ነበር", "At least one negative"], source: "FSI Vol. 1" }
        ]
      },
      {
        id: "l12-g3", title: { am: "ከሁሉም ይበልጣል", en: "Comparing: better than, best of all" },
        explanation: "Lesson 4 gave you the comparison: **ከ… ይበልጣል**, it exceeds, and **እንደ…**, like.\n\nይህ መጽሐፍ **ከ**ዚያ **ይበልጣል**። This book is better than that one.\n**እንደ** እህቷ ቆንጆ ናት። She is as beautiful as her sister.\n\nTo make a **superlative**, compare it with **all of them**. There is no separate ending; you simply widen the comparison:\n\n**ከሁሉም ይበልጣል**። It is the best of all.\n**ከሁሉ የተሻለ** ነው። It is the best of all. (literally: the better than all)\n**ከሁሉም መሣሪያ ዋሽንት የበለጠ** እወዳለሁ። I love the washint more than any other instrument.\n\n**የበለጠ** on its own means “more”, and **የተሻለ** means “better”; put ከሁሉ in front of either and you have the top of the list.\n\nTwo more useful pieces:\n\n**ይሻላል** — it is better. A whole comparison in one word, and the doctor used it in Lesson 9: ውኃ **ይሻላል**።\n**እመርጣለሁ** — I prefer. From መረጠ, to choose.\n\nAnd for equality, **እንደ** with **እኩል**: እንደ አንተ **እኩል** ነኝ። I am equal to you.\n\nWhen you want the superlative as a **noun** rather than an adjective, the definite ending does the work: **ትልቁ** the big one, the biggest; **ጥሩው** the good one, the best; **ትልቋ** the big one (feminine).",
        table: { headers: ["Amharic", "English", "What it does"], rows: [["ከዚያ ይበልጣል", "it is better than that", "comparative (Lesson 4)"], ["እንደ እህቷ ቆንጆ ናት", "she is as beautiful as her sister", "equal comparison"], ["ከሁሉም ይበልጣል", "it is the best of all", "superlative"], ["ከሁሉ የተሻለ", "the best of all", "superlative"], ["ከሁሉም የበለጠ እወዳለሁ", "I love it more than any", "superlative with a verb"], ["ይሻላል", "it is better", "one-word comparison"], ["እመርጣለሁ", "I prefer", "preference"], ["ትልቁ", "the big one, the biggest", "definite as superlative"], ["ጥሩው", "the good one, the best", "definite as superlative"]] },
        manualRef: true,
        practice: [
          { id: "l12-g3-1", type: "mcq", prompt: "How does Amharic make a superlative?", options: ["with a special ending", "by comparing with all of them", "by repeating the adjective", "by adding ነበር"], answer: 1, explanation: "ከሁሉም ይበልጣል: better than all of them.", source: "FSI Vol. 1" },
          { id: "l12-g3-2", type: "mcq", prompt: "የበለጠ means…", options: ["less", "more", "equal", "the same"], answer: 1, explanation: "More. ከሁሉ የበለጠ is the most.", source: "FSI Vol. 1" },
          { id: "l12-g3-3", type: "fillBlanks", prompt: "Fill in the comparison.", text: "better than that: ከዚያ ___ · the best of all: ከሁሉም ___ · it is better: ___", answer: ["ይበልጣል", "ይበልጣል", "ይሻላል"], explanation: "The same verb; only the scope of the comparison changes.", source: "PDF L4; FSI Vol. 1" },
          { id: "l12-g3-4", type: "transform", prompt: "Make it a superlative.", from: "ይህ ዘፈን ከዚያ ይበልጣል።", instruction: "Say: this song is the best of all.", answer: "ይህ ዘፈን ከሁሉም ይበልጣል።", accept: ["ይህ ዘፈን ከሁሉም ይበልጣል"], answerTr: "yih zefen kehulum yibeltal", explanation: "ከዚያ becomes ከሁሉም.", source: "FSI Vol. 1" },
          { id: "l12-g3-5", type: "type", prompt: "Write in Amharic: “I love the washint more than any other instrument.”", answer: "ከሁሉም መሣሪያ ዋሽንት የበለጠ እወዳለሁ።", accept: ["ከሁሉም መሣሪያ ዋሽንት የበለጠ እወዳለሁ", "ዋሽንትን ከሁሉም መሣሪያ የበለጠ እወዳለሁ።"], answerTr: "kehulum mesariya washint yebelete iwedalehu", explanation: "Martha's line in the episode.", source: "original" },
          { id: "l12-g3-6", type: "type", prompt: "Write in Amharic: “I prefer this one.”", answer: "ይህን እመርጣለሁ።", accept: ["ይህን እመርጣለሁ", "እኔ ይህን እመርጣለሁ።"], answerTr: "yihin imertalehu", explanation: "መረጠ, to choose, in the first person imperfect.", source: "FSI Vol. 1" },
          { id: "l12-g3-7", type: "open", prompt: "Write five comparisons about music, books or films: two comparatives, two superlatives, one preference.", modelAnswer: "ይህ ዘፈን ከዚያ ይበልጣል።\nመሲንቆ እንደ ክራር ቆንጆ ነው።\nይህ ልብ ወለድ ከሁሉም ይበልጣል።\nከሁሉ የተሻለው ደራሲ ነው።\nከፊልም ግጥም እመርጣለሁ።", modelAnswerEn: "This song is better than that one. The masenqo is as beautiful as the krar. This novel is the best of all. He is the best author of all. I prefer poetry to film.", checklist: ["Five sentences", "Two comparatives with ከ… ይበልጣል or እንደ", "Two superlatives with ከሁሉም", "One with እመርጣለሁ"], source: "FSI Vol. 1" }
        ]
      },
      {
        id: "l12-g4", title: { am: "ትንሽ ልጅ", en: "Diminutives and augmentatives: the honest answer" },
        explanation: "Your theme list asked for diminutives and augmentatives, and this lesson owes you a straight answer rather than an invented one.\n\n**Amharic has no productive diminutive or augmentative suffix.** There is nothing corresponding to Spanish *-ito* and *-ón*, or Italian *-ino* and *-one*, that you can attach to any noun to make it smaller or bigger. If a course teaches you one, be careful: this course is not going to invent a pattern to fill a hole in a syllabus. The honest position is that the category the question comes from does not map onto this language.\n\nWhat Amharic does instead:\n\n**1. Say it with a word.** **ትንሽ** before the noun, **ትልቅ** for the opposite. ትንሽ ቤት, a little house. ትልቅ ቤት, a big house. This is the ordinary way and it is not a poor substitute; it is simply how the language does it.\n\n**2. Reduplicate the adjective for plurality and intensity.** A syllable doubles in the middle:\n\nትልቅ big → **ትልልቅ** big ones, several big ones\nትንሽ small → **ትንንሽ** small ones\nረጅም long → **ረጃጅም** long ones\n\nThis is about there being several of them, and often about the quality being marked, rather than about size as such. It is real and common. It is not a diminutive.\n\n**3. Use -ዬ for affection.** The first person possessive **-ዬ** (“my”) is the nearest thing Amharic has to the warmth an Italian *-ino* carries, and it goes on people, not things:\n\n**አባዬ** Dad · **እማዬ** Mum · **ልጄ** my child · **ማርታዬ** dear Martha · **ውዴ** my dear\n\nGetachew's daughter calls him አባዬ throughout Lesson 11. That is the diminutive of Amharic, and it lives on relationships rather than on nouns.\n\n**4. Use ልጅ.** ልጅ means child, and it is used affectionately to and about adults in a way that English cannot copy without sounding condescending.\n\nEverything above except ትንሽ, ትልቅ and ልጅ is tagged for checking with a teacher. If your teacher knows a diminutive pattern that this lesson has missed, that is exactly the kind of thing to bring back and add.",
        table: { headers: ["Amharic", "English", "What it really is"], rows: [["ትንሽ ቤት", "a little house", "an adjective, not a suffix"], ["ትልቅ ቤት", "a big house", "an adjective, not a suffix"], ["ትልልቅ", "big ones", "reduplication: plural and intensity"], ["ትንንሽ", "small ones", "reduplication"], ["ረጃጅም", "long ones", "reduplication"], ["አባዬ", "Dad", "-ዬ, affectionate possessive"], ["እማዬ", "Mum", "-ዬ"], ["ልጄ", "my child", "-ዬ on ልጅ"], ["ውዴ", "my dear", "-ዬ on ውድ"]],
        notes: "**There is no ትንሽ-suffix.** Do not try to build one by analogy. If you need something to sound small or dear, use a word for it, or use -ዬ on a person." },
        practice: [
          { id: "l12-g4-1", type: "mcq", prompt: "Does Amharic have a productive diminutive suffix like Spanish -ito?", options: ["Yes, -ዬ on any noun", "Yes, reduplication", "No; it uses a separate word instead", "Yes, but only in poetry"], answer: 2, explanation: "ትንሽ before the noun. There is no suffix to attach.", source: "FSI Vol. 1; this lesson's honest note" },
          { id: "l12-g4-2", type: "mcq", prompt: "What does ትልልቅ actually mean?", options: ["extremely big", "big ones, several big ones", "a little big", "the biggest"], answer: 1, explanation: "Reduplication marks plurality and intensity, not size as such.", source: "FSI Vol. 1" },
          { id: "l12-g4-3", type: "mcq", prompt: "What does -ዬ in አባዬ do?", options: ["makes it smaller", "makes it plural", "marks affection, through “my”", "makes it a question"], answer: 2, explanation: "The first person possessive, used warmly, on people.", source: "FSI Vol. 1" },
          { id: "l12-g4-4", type: "fillBlanks", prompt: "Fill in the reduplicated form.", text: "ትልቅ → ___ · ትንሽ → ___ · ረጅም → ___", answer: ["ትልልቅ", "ትንንሽ", "ረጃጅም"], explanation: "A syllable doubles in the middle.", source: "FSI Vol. 1" },
          { id: "l12-g4-5", type: "type", prompt: "Write in Amharic: “a little house”.", answer: "ትንሽ ቤት", accept: ["ትንሽ ቤት።", "ትንሽ ቤት ነው።"], answerTr: "tinish biet", explanation: "An adjective in front. There is no suffix for this.", source: "PDF L3 p.5" },
          { id: "l12-g4-6", type: "open", prompt: "Write four sentences using ትንሽ, ትልቅ, one reduplicated adjective and one -ዬ form.", modelAnswer: "ትንሽ ቤት ውስጥ እኖራለሁ።\nትልቅ ቤት አልፈልግም።\nትልልቅ ሰዎች መጡ።\nአባዬ! እንዴት ነህ?", modelAnswerEn: "I live in a little house. I do not want a big house. Some big people came. Dad! How are you?", checklist: ["Four sentences", "One with ትንሽ, one with ትልቅ", "One reduplicated adjective", "One -ዬ form addressed to a person"], source: "FSI Vol. 1" }
        ]
      }
    ],
    synthesis: { id: "l12-synth", type: "open", prompt: "Synthesis: write ten to twelve lines about an evening out that went wrong. Describe what happened, then give three regrets with ኖሮ and ነበር, one comparison with ከሁሉም, and one recommendation for next time.", modelAnswer: "ቅዳሜ ማታ ወደ ሲኒማ ሄድን።\nቲኬት ውድ ነበር።\nፊልሙ ሦስት ሰዓት ቆየ።\nበጣም አሰልቺ ነበር።\nማርታ ተኛች። እኔም ደከመኝ።\nቀደም ብለን ብንወጣ ኖሮ ጥሩ ነበር።\nቲኬቱን ባልገዛ ኖሮ ገንዘቤን አላጣም ነበር።\nአዝማሪ ቤት ብንሄድ ኖሮ በጣም እንደሰት ነበር።\nከሁሉም ምሽት ይህ ይከፋል።\nቀጣይ ጊዜ ፊልም አልመርጥም።\nሙዚቃ ከፊልም ይበልጣል።\nአዝማሪ ቤት እመክርሻለሁ።", modelAnswerEn: "On Saturday night we went to the cinema. The tickets were expensive. The film lasted three hours. It was very boring. Martha fell asleep, and I got tired too. If we had left earlier it would have been better. If I had not bought the ticket I would not have lost my money. If we had gone to an azmari house we would have enjoyed it very much. Of all evenings this is the worst. Next time I will not choose a film. Music is better than film. I recommend an azmari house to you.", checklist: ["Ten to twelve lines", "Three regrets with ኖሮ and ነበር", "One comparison with ከሁሉም", "One recommendation", "At least four words from this lesson", "Every sentence ends with ። or ?"], source: "original" }
  };

  // ================= TOGETHER =================
  L.sections.together = {
    deck: deckOf("together"),
    writing: { id: "l12-together-w", type: "open", prompt: "Guided writing: a review of something you have seen, heard or read.\n\n**Plan:** 1. Say what it was and where. 2. Describe it in two sentences with adjectives from this lesson. 3. Compare it to something else with ከ… ይበልጣል or ከሁሉም. 4. Give one regret with ኖሮ and ነበር. 5. Recommend it, or do not, and say who would like it. 6. Close.", modelAnswer: "ባለፈው ሳምንት ፒያሳ አዝማሪ ቤት ሄድኩ።\nሙዚቃው ድንቅ ነበር። አዝማሪው አስቂኝ ነው።\nከሁሉም ምሽት ይበልጣል።\nቀደም ብዬ ብሄድ ኖሮ ብዙ ጊዜ እደሰት ነበር።\nሙዚቃ የምትወጂ ከሆነ እመክርሻለሁ።\nግን ጸጥታ የምትፈልጊ ከሆነ አትሂጂ።\nበጣም አስደሳች ምሽት ነበር።", modelAnswerEn: "Last week I went to an azmari house in Piazza. The music was wonderful. The azmari is funny. It is the best evening of all. If I had gone sooner I would have enjoyed myself many times over. If you are someone who likes music, I recommend it to you. But if you want quiet, do not go. It was a very delightful evening.", checklist: ["Says what it was and where", "Two adjectives from this lesson", "One comparison", "One regret with ኖሮ and ነበር", "A recommendation, with who it is for", "A closing line"], source: "original" },
    speaking: { id: "l12-together-s", type: "tutorCard", title: "Two minutes on something you love", task: "Speaking preparation for a teacher or friend. Part 1: talk for two minutes about one song, book or film you love, without notes. Part 2: your partner names something they love and you ask three questions about it. Part 3: each of you says one thing you would have done differently, using ኖሮ and ነበር, and then you agree on one thing to go and do together. Finish by asking your teacher the diminutive question from grammar point four: does Amharic have anything you have missed?", phrases: [{ am: "ስለ ምን ነው?", en: "What is it about?" }, { am: "ማን ጻፈው? ማን ዘፈነው?", en: "Who wrote it? Who sang it?" }, { am: "ለምን ደስ ይልሻል?", en: "Why do you like it?" }, { am: "ከሁሉም ይበልጣል።", en: "It is the best of all." }, { am: "ድንቅ ነው! በጣም ተደሰትኩ።", en: "It is wonderful! I enjoyed it very much." }, { am: "አሰልቺ ነበር።", en: "It was boring." }, { am: "ቀደም ብዬ ብሰማ ኖሮ ጥሩ ነበር።", en: "If I had heard it sooner it would have been good." }, { am: "ነይ አብረን እንሂድ።", en: "Come, let's go together." }], modelAnswers: [{ am: "ከሁሉም ዘፈን ይህን እወዳለሁ። ዝነኛ ዘፋኝ ዘፈነው። ድምጿ ድንቅ ነው። ስለ ሀገር ነው። ሁልጊዜ አዳምጣለሁ። ቀደም ብዬ ብሰማ ኖሮ ብዙ ጊዜ እደሰት ነበር።", en: "Of all songs I love this one. A famous singer sang it. Her voice is wonderful. It is about the country. I listen to it all the time. If I had heard it sooner I would have enjoyed it many times over." }, { am: "ፊልሙ አሰልቺ ነበር። ግን ተዋናዩ ጥሩ ነው። ባልሄድ ኖሮ አላውቅም ነበር። ቀጣይ ጊዜ አዝማሪ ቤት እንሂድ።", en: "The film was boring. But the actor is good. If I had not gone I would not have known. Next time let's go to an azmari house." }], source: "original" }
  };

  window.LESSONS.push(L);
})();
