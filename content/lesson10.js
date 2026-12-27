/* Lesson 10 – ትምህርት አስር. Source: PDF pages 19–21 unless stated. See docs/data-format.md.
   Gerund forms that the PDF actually prints are used as the teaching examples; forms for persons
   the PDF does not print carry needsReview and are marked in the tables. */
window.LESSONS = window.LESSONS || [];
(function () {
  let n = 0;
  function w(am, tr, en, pos, set, section, exAm, exEn, source, extra) {
    n++;
    return Object.assign({ id: "v-l10-" + String(n).padStart(3, "0"), am, tr, en, pos, set, section, example: exAm ? { am: exAm, en: exEn } : undefined, source: source || "PDF L10 p.19", accept: [], acceptTr: [], needsReview: false }, extra || {});
  }
  const V = [
    // ===== vocabulary deck: then and now =====
    w("ጥንታዊ", "tintawi", "ancient", "adj", "Then and now", "vocabulary", "ላሊበላ ጥንታዊ ነው።", "Lalibela is ancient.", "PDF L5 p.10; VB line 163"),
    w("ዘመናዊ", "zemenawi", "modern", "adj", "Then and now", "vocabulary", "አዲስ አበባ ዘመናዊ ከተማ ናት።", "Addis Ababa is a modern city.", "PDF L5 p.9; VB line 206"),
    w("በጥንት ጊዜ", "betint gizie", "in ancient times", "expr", "Then and now", "vocabulary", "በጥንት ጊዜ ግዕዝ ይነገር ነበር።", "In ancient times Ge'ez was spoken.", "PDF L5 p.10; VB line 164"),
    w("በድሮ ጊዜ", "bedro gizie", "in the old days", "expr", "Then and now", "vocabulary", "በድሮ ጊዜ ስልክ አልነበረም።", "In the old days there was no telephone.", "PDF L5 p.10; VB line 165"),
    w("ታሪክ", "tarik", "history; a story", "noun", "Then and now", "vocabulary", "የኢትዮጵያ ታሪክ ረጅም ነው።", "Ethiopia's history is long.", "PDF L6 p.15"),
    w("ትውልድ", "tiwlid", "generation", "noun", "Then and now", "vocabulary", "ሦስት ትውልድ።", "Three generations.", "FSI Vol. 1 (not in the learner's files)"),
    w("ዘመን", "zemen", "era, age, time", "noun", "Then and now", "vocabulary", "በዚያ ዘመን።", "In that era.", "Built on ዘመናዊ (VB line 206)"),
    w("ቋንቋ", "kuankua", "language", "noun", "Then and now", "vocabulary", "በኢትዮጵያ ብዙ ቋንቋ አለ።", "There are many languages in Ethiopia.", "FSI Vol. 1 (not in the learner's files)"),
    w("ግዕዝ", "gi'iz", "Ge'ez, the old church language", "name", "Then and now", "vocabulary", "ግዕዝ ጥንታዊ ቋንቋ ነው።", "Ge'ez is an ancient language.", "Standard; FSI Vol. 1 Unit 51"),
    w("አማርኛ", "amarigna", "Amharic", "name", "Then and now", "vocabulary", "አማርኛ ተምሬያለሁ።", "I have learned Amharic.", "PDF L5 ሐ.21; PDF L6 ረ.10"),
    w("ትግርኛ", "tigrigna", "Tigrinya", "name", "Then and now", "vocabulary", "ትግርኛም በፊደል ነው።", "Tigrinya too is written in the fidel.", "FSI Vol. 1 (not in the learner's files)"),
    w("ኦሮምኛ", "Oromigna", "Oromo (the language)", "name", "Then and now", "vocabulary", "ኦሮምኛ ብዙ ሰው ይናገራል።", "Many people speak Oromo.", "FSI Vol. 1 (not in the learner's files)"),
    w("ክልል", "kilil", "region, state", "noun", "Then and now", "vocabulary", "ኢትዮጵያ ብዙ ክልል አላት።", "Ethiopia has many regions.", "FSI Vol. 1 (not in the learner's files)"),
    w("አገር", "ager", "country", "noun", "Then and now", "vocabulary", "አገሬን አውቄያለሁ።", "I have come to know my country.", "PDF L2 ቀ.11; PDF L3 p.5"),
    w("ሕዝብ", "hizb", "people, a population", "noun", "Then and now", "vocabulary", "የኢትዮጵያ ሕዝብ ብዙ ነው።", "The people of Ethiopia are many.", "VB line 225"),
    w("ዓመት", "amet", "year", "noun", "Then and now", "vocabulary", "አንድ ዓመት ሆኖኛል።", "It has been a year for me.", "PDF L3 p.5", { accept: ["አመት"] }),

    // ===== story deck: a year in Addis =====
    w("ጀምሮ", "jemiro", "since, starting from", "expr", "A year in Addis", "story", "ከትላንት ጀምሮ ቡና አልጠጣሁም።", "Since yesterday I have not drunk coffee.", "PDF L10 ሠ.4, ሠ.5"),
    w("አብረን", "abren", "together (we)", "adv", "A year in Addis", "story", "ነገ አብረን እንሄዳለን።", "Tomorrow we will go together.", "PDF L10 ሠ.6"),
    w("ደግመን", "degmen", "again (we)", "adv", "A year in Addis", "story", "ነገ ደግመን እንመጣለን።", "Tomorrow we will come again.", "PDF L10 ሠ.11"),
    w("ቀድሞ", "kedmo", "early, beforehand", "adv", "A year in Addis", "story", "ቀድመህ መምጣት ትችላለህ?", "Can you come early?", "PDF L10 ሠ.7"),
    w("ዘግይቶ", "zegyito", "late", "adv", "A year in Addis", "story", "ለምን ዘግይተህ መጣህ?", "Why did you come late?", "PDF L10 ሠ.8"),
    w("ቀስ ብሎ", "kes bilo", "slowly, gently", "expr", "A year in Addis", "story", "ቀስ ብለህ ና።", "Come slowly.", "PDF L10 ሠ.13"),
    w("ቶሎ", "tolo", "quickly, soon", "adv", "A year in Addis", "story", "ዛሬ ቶሎ እንጨርሳለን።", "Today we will finish quickly.", "PDF L10 ሠ.12; PDF L5 p.10"),
    w("ዕቃ", "ika", "goods, thing, luggage", "noun", "A year in Addis", "story", "ዕቃውን አምጥቻለሁ።", "I have brought the goods.", "PDF L10 ረ.11"),
    w("ስልክ", "silk", "telephone", "noun", "A year in Addis", "story", "ስልኩ ተበላሽቷል።", "The telephone is broken.", "PDF L10 ረ.9; PDF L5 ሰ.3"),
    w("ተበላሸ", "tebelashe", "to break down, to be spoiled", "verb", "A year in Addis", "story", "ስልኩ ተበላሽቷል።", "The telephone has broken down.", "PDF L10 ረ.9"),
    w("ዝናብ", "zinab", "rain", "noun", "A year in Addis", "story", "ዝናብ መጥቷል።", "The rain has come.", "PDF L10 ረ.7"),
    w("እንግዳ", "ingida", "guest", "noun", "A year in Addis", "story", "እንግዶች መጥተዋል።", "The guests have arrived.", "PDF L10 ረ.8"),
    w("ስኳር", "sukuar", "sugar", "noun", "A year in Addis", "story", "ስኳር አልቋል።", "The sugar has run out.", "PDF L10 ረ.5"),
    w("ጥሬ ሥጋ", "tirie siga", "raw meat", "expr", "A year in Addis", "story", "ጥሬ ሥጋ በልተህ ታውቃለህ?", "Have you ever eaten raw meat?", "PDF L10 ሠ.3"),
    w("መርካቶ", "Merkato", "Merkato, the great market", "name", "A year in Addis", "story", "ከመርካቶ ልብስ ገዝቼ ወደ ቤት ሄድኩ።", "I bought clothes at Merkato and went home.", "PDF L10 ለ.3"),
    w("ቤተክርስቲያን", "betekiristiyan", "church", "noun", "A year in Addis", "story", "ቤት አጽድቼ ወደ ቤተክርስቲያን ሄድኩ።", "I cleaned the house and went to church.", "PDF L10 ለ.9", { accept: ["ቤተ ክርስቲያን", "ቤተከርስቲያን"], sourceOriginal: "ቤተከርስቲያን", note: "PDF Lesson 10 ለ.9 prints ቤተከርስቲያን; spelled ቤተክርስቲያን in Lessons 4 and 5 (corrections log C-63)." }),

    // ===== culture deck: the languages and regions =====
    w("ኢትዮጵያ", "Ityopiya", "Ethiopia", "name", "Languages and regions", "culture", "ኢትዮጵያ ብዙ ቋንቋ አላት።", "Ethiopia has many languages.", "PDF L4 መ.16"),
    w("ኦሮሚያ", "Oromiya", "Oromia, the largest region", "name", "Languages and regions", "culture", "ኦሮሚያ ትልቅ ክልል ነው።", "Oromia is a large region.", "FSI Vol. 1 (not in the learner's files)"),
    w("ትግራይ", "Tigray", "Tigray, the northern region", "name", "Languages and regions", "culture", "ትግራይ በሰሜን ነው።", "Tigray is in the north.", "FSI Vol. 1 (not in the learner's files)"),
    w("አማራ", "Amara", "Amhara, the region where Amharic is the first language of most people", "name", "Languages and regions", "culture", "አማራ ክልል ነው።", "Amhara is a region.", "FSI Vol. 1 (not in the learner's files)"),
    w("ሰሜን", "semien", "north", "noun", "Languages and regions", "culture", "ትግራይ በሰሜን ነው።", "Tigray is in the north.", "FSI Vol. 1 (not in the learner's files)"),
    w("ደቡብ", "debub", "south", "noun", "Languages and regions", "culture", "ሐዋሳ በደቡብ ነው።", "Hawassa is in the south.", "FSI Vol. 1 (not in the learner's files)"),
    w("ምሥራቅ", "misrak", "east", "noun", "Languages and regions", "culture", "ድሬዳዋ በምሥራቅ ነው።", "Dire Dawa is in the east.", "FSI Vol. 1 (not in the learner's files)", { accept: ["ምስራቅ"] }),
    w("ምዕራብ", "mirab", "west", "noun", "Languages and regions", "culture", "ጅማ በምዕራብ ነው።", "Jimma is in the west.", "FSI Vol. 1 (not in the learner's files)", { accept: ["ምእራብ"] }),
    w("ላሊበላ", "Lalibela", "Lalibela, the town of the rock-hewn churches", "name", "Languages and regions", "culture", "ላሊበላ ሄጄ አላውቅም።", "I have never been to Lalibela.", "VB line 223"),
    w("ዐድዋ", "Adwa", "Adwa, the town in Tigray where the battle was fought in 1896", "name", "Languages and regions", "culture", "ዐድዋ በትግራይ ነው።", "Adwa is in Tigray.", "FSI Vol. 1 (not in the learner's files); see the Sources", { accept: ["አድዋ"] }),
    w("ጦርነት", "tornet", "war, battle", "noun", "Languages and regions", "culture", "የዐድዋ ጦርነት በ1896 ነበር።", "The battle of Adwa was in 1896.", "VB line 249"),
    w("ድል", "dil", "victory", "noun", "Languages and regions", "culture", "የዐድዋ ድል ትልቅ ነው።", "The victory of Adwa is a great one.", "FSI Vol. 1 (not in the learner's files)"),
    w("ንጉሥ", "nigus", "king", "noun", "Languages and regions", "culture", "ዳግማዊ ምኒልክ ንጉሥ ነበሩ።", "Menelik II was a king.", "FSI Vol. 1 (not in the learner's files)", { accept: ["ንጉስ"] }),

    // ===== grammar deck: the verbs this lesson conjugates =====
    w("ፈለገ", "fellege", "to want, to look for", "verb", "Doing and having done", "grammar", "ፈልጌ አላገኘሁትም።", "I looked for it and did not find it.", "PDF L10 ሀ.1"),
    w("ከፈተ", "keffete", "to open", "verb", "Doing and having done", "grammar", "በሩን ከፍቼ ገባሁ።", "I opened the door and went in.", "PDF L10 ሀ.2"),
    w("ወሰደ", "wessede", "to take", "verb", "Doing and having done", "grammar", "መጽሐፉን ወስጄ ሄድኩ።", "I took the book and went.", "PDF L10 ሀ.3"),
    w("ሄደ", "hiede", "to go", "verb", "Doing and having done", "grammar", "ወደ ቤት ሄጄ እመጣለሁ።", "I will go home and come back.", "PDF L10 ሀ.4; ለ.1"),
    w("ጻፈ", "tsafe", "to write", "verb", "Doing and having done", "grammar", "ደብዳቤ ጽፌ ላክሁ።", "I wrote a letter and sent it.", "PDF L10 ሀ.5"),
    w("ሮጠ", "rote", "to run", "verb", "Doing and having done", "grammar", "ሮጬ መጣሁ።", "I ran and came.", "PDF L10 ሀ.6"),
    w("አለ", "ale", "to say", "verb", "Doing and having done", "grammar", "ብዬ ሄድኩ።", "I said so and went.", "PDF L10 ሀ.7"),
    w("አየ", "ayye", "to see", "verb", "Doing and having done", "grammar", "አዲሱን ቤት አይቼ እሄዳለሁ።", "I will see the new house and then go.", "PDF L10 ሀ.8; ለ.10"),
    w("አወቀ", "awweke", "to know", "verb", "Doing and having done", "grammar", "ጥሬ ሥጋ በልቼ አላውቅም።", "I have never eaten raw meat.", "PDF L10 ሀ.9; ሠ.3"),
    w("አደረገ", "aderrege", "to do", "verb", "Doing and having done", "grammar", "ሥራዬን አድርጌ መጣሁ።", "I did my work and came.", "PDF L10 ሀ.10"),
    w("አነበበ", "anebbebe", "to read", "verb", "Doing and having done", "grammar", "ቤት ገብቼ አነበብኩ።", "I went into the house and read.", "PDF L10 ሀ.11; ለ.4"),
    w("አገኘ", "agegnne", "to find, to meet", "verb", "Doing and having done", "grammar", "ጓደኛዬን አግኝቼ ተመለስኩ።", "I met my friend and came back.", "PDF L10 ሀ.12"),
    w("ተማረ", "temmare", "to learn", "verb", "Doing and having done", "grammar", "አማርኛ ተምሬ ተመለስኩ።", "I learned Amharic and came back.", "PDF L10 ሀ.13"),
    w("ተጫወተ", "techawwete", "to play", "verb", "Doing and having done", "grammar", "ተጫውቼ መጣሁ።", "I played and came.", "PDF L10 ሀ.14"),
    w("ተናገረ", "tenaggere", "to speak", "verb", "Doing and having done", "grammar", "ተናግሬ ሄድኩ።", "I spoke and went.", "PDF L10 ሀ.15"),
    w("ተመለሰ", "temellese", "to come back", "verb", "Doing and having done", "grammar", "ተመልሼ እመጣለሁ።", "I will come back.", "PDF L10 ሀ.16; ለ.8"),
    w("አጠና", "atenna", "to study", "verb", "Doing and having done", "grammar", "ትንሽ አጥንቼ ወደ ገበያ ሄድኩ።", "I studied a little and went to the market.", "PDF L10 ሀ.17; ሐ.4"),
    w("አዘጋጀ", "azegajje", "to prepare", "verb", "Doing and having done", "grammar", "ምግብ አዘጋጅቼ ጠበቅኩ።", "I prepared food and waited.", "PDF L10 ሀ.18"),
    w("ተዘጋጀ", "tezegajje", "to get ready", "verb", "Doing and having done", "grammar", "ተዘጋጅቻለሁ።", "I am ready.", "PDF L10 ሀ.19; ረ.3"),
    w("ተቀመጠ", "tekemmete", "to sit down", "verb", "Doing and having done", "grammar", "ቁጭ ብያለሁ።", "I am sitting down.", "PDF L10 ሀ.20; ረ.14"),
    w("ጨረሰ", "cherrese", "to finish", "verb", "Doing and having done", "grammar", "ጨርሻለሁ።", "I have finished.", "PDF L10 ረ.1; ለ.5, ለ.7"),
    w("በላ", "bella", "to eat", "verb", "Doing and having done", "grammar", "ምሳ በልቻለሁ።", "I have eaten lunch.", "PDF L10 ረ.2; ለ.2"),
    w("ደረሰ", "derrese", "to arrive; to be ready", "verb", "Doing and having done", "grammar", "እቤት ደርሻለሁ።", "I have arrived home.", "PDF L10 ረ.4, ረ.12"),
    w("አለቀ", "alleke", "to run out, to be finished", "verb", "Doing and having done", "grammar", "ስኳር አልቋል።", "The sugar has run out.", "PDF L10 ረ.5"),
    w("ገባ", "gebba", "to go in", "verb", "Doing and having done", "grammar", "ቤት ገብቼ አነበብኩ።", "I went into the house and read.", "PDF L10 ለ.4"),
    w("ገዛ", "gezza", "to buy", "verb", "Doing and having done", "grammar", "ከመርካቶ ልብስ ገዝቼ ወደ ቤት ሄድኩ።", "I bought clothes at Merkato and went home.", "PDF L10 ለ.3"),
    w("አጸዳ", "atsedda", "to clean", "verb", "Doing and having done", "grammar", "ቤት አጽድቼ ወደ ቤተክርስቲያን ሄድኩ።", "I cleaned the house and went to church.", "PDF L10 ለ.9", { accept: ["አፀዳ"] }),
    w("ያዘ", "yaze", "to hold, to carry", "verb", "Doing and having done", "grammar", "ሁለት መጽሐፍ ይዤ እሄዳለሁ።", "I will go carrying two books.", "PDF L10 ሠ.9, ሠ.10", { forms: [{ am: "ይዞ", tr: "yizo", en: "carrying (he)" }, { am: "ይዤ", tr: "yijie", en: "carrying (I)" }, { am: "ይዘህ", tr: "yizeh", en: "carrying (you, m.)" }], accept: ["ይዞ", "ይዤ", "ይዘህ"], note: "ይዞ is the gerund for “he”, and is the form the word lists print." }),
    w("ቆመ", "kome", "to stand, to stop", "verb", "Doing and having done", "grammar", "በር ላይ ቆሜያለሁ።", "I am standing at the door.", "PDF L10 ረ.15"),
    w("አመጣ", "ametta", "to bring", "verb", "Doing and having done", "grammar", "ዕቃውን አምጥቻለሁ።", "I have brought the goods.", "PDF L10 ረ.11"),

    // ===== together deck: telling your own story =====
    w("ቁጭ አለ", "kuch ale", "to sit down", "verb", "Telling your story", "together", "ቁጭ ብያለሁ።", "I am sitting down.", "VB line 74; PDF L10 ረ.14"),
    w("ጠበቀ", "tebbeke", "to wait", "verb", "Telling your story", "together", "ጠብቄ ሄድኩ።", "I waited and went.", "VB line 104"),
    w("ተነሣ", "tenessa", "to get up", "verb", "Telling your story", "together", "ተነሥቼ ወደ ሥራ ሄድኩ።", "I got up and went to work.", "VB line 37", { accept: ["ተነሳ"] }),
    w("ጓደኛ", "guadegna", "friend", "noun", "Telling your story", "together", "ጓደኞቼን አግኝቼ ተመለስኩ።", "I met my friends and came back.", "VB line 177"),
    w("ልብስ", "libs", "clothes", "noun", "Telling your story", "together", "ከመርካቶ ልብስ ገዝቼ ተመለስኩ።", "I bought clothes at Merkato and came back.", "PDF L10 ለ.3"),
    w("ምግብ", "migib", "food", "noun", "Telling your story", "together", "ሥራዬን ጨርሼ ምግብ ሠራሁ።", "I finished my work and made food.", "PDF L10 ለ.5"),
    w("ሥራ", "sira", "work", "noun", "Telling your story", "together", "ሥራዬን ጨርሼ እንገናኛለን።", "I will finish my work and we will meet.", "PDF L10 ለ.5, ለ.7", { accept: ["ስራ"] }),
    w("ቁርስ", "kurs", "breakfast", "noun", "Telling your story", "together", "ቁርስ በልቼ ልሂድ።", "Let me eat breakfast and go.", "PDF L10 ለ.6"),
    w("ምሳ", "misa", "lunch", "noun", "Telling your story", "together", "ፒያሳ ሄጄ ምሳ በልቼ እመጣለሁ።", "I will go to Piassa, have lunch and come back.", "PDF L10 ለ.2"),
    w("ፒያሳ", "Piassa", "Piassa", "name", "Telling your story", "together", "ፒያሳ ሄጄ እመጣለሁ።", "I will go to Piassa and come back.", "PDF L10 ለ.2"),
    w("ትላንት", "tilant", "yesterday", "adv", "Telling your story", "together", "ከትላንት ጀምሮ ቡና አልጠጣሁም።", "Since yesterday I have not drunk coffee.", "PDF L10 ሠ.4", { accept: ["ትናንት"] }),
    w("ዛሬ", "zarie", "today", "adv", "Telling your story", "together", "ዛሬ ቶሎ እንጨርሳለን።", "Today we will finish quickly.", "PDF L10 ሠ.12"),
    w("ነገ", "nege", "tomorrow", "adv", "Telling your story", "together", "ነገ ደግመን እንመጣለን።", "Tomorrow we will come again.", "PDF L10 ሠ.11")
  ];
  const id = am => { const v = V.find(x => x.am === am); if (!v) throw new Error("no vocab " + am); return v.id; };
  const ids = (...ams) => ams.map(id);
  const deckOf = s => V.filter(v => v.section === s).map(v => v.id);

  const L = {
    id: "lesson10", number: 10, titleAm: "ትምህርት አስር", titleEn: "Lesson 10", subtitleEn: "Having done one thing, then another: the gerund and the present perfect",
    theme: { en: "History and traditions", am: "ታሪክ እና ወግ" },
    sectionThemes: {
      vocabulary: { en: "Then and now", am: "ጥንት እና ዛሬ" },
      story: { en: "A year in Addis Ababa", am: "በአዲስ አበባ አንድ ዓመት" },
      culture: { en: "The languages and regions of Ethiopia", am: "የኢትዮጵያ ቋንቋዎች እና ክልሎች" },
      grammar: { en: "Doing one thing and then another", am: "አድርጌ ከዚያ" },
      together: { en: "Telling your own story", am: "የራስሽን ታሪክ መናገር" }
    },
    goals: [
      { am: "ሁለት ነገር በተከታታይ መናገር እችላለሁ።", en: "I can chain two actions: having done one thing, I did the next." },
      { am: "አሁን የጨረስኩትን መናገር እችላለሁ።", en: "I can say what I have just done, with the present perfect." },
      { am: "አድርጌ አላውቅም ማለት እችላለሁ።", en: "I can say whether I have ever done something." },
      { am: "ከ … ጀምሮ መጠቀም እችላለሁ።", en: "I can say how long something has been going on, using “since”." },
      { am: "የራሴን ታሪክ መናገር እችላለሁ።", en: "I can tell the story of my own year." }
    ],
    warmup: [
      { am: "ዛሬ ምን ጨርሰሻል?", en: "What have you finished today?" },
      { am: "ጥሬ ሥጋ በልተሽ ታውቂያለሽ?", en: "Have you ever eaten raw meat?" },
      { am: "ከመቼ ጀምሮ አማርኛ ትማሪያለሽ?", en: "Since when have you been learning Amharic?" }
    ],
    vocab: V,
    // Words used in this lesson that are not Lesson 10 vocabulary. See the note in content/lesson01.js.
    // The gerund forms below are the ones this lesson teaches; those the PDF prints are marked in the
    // grammar tables, and the ones it does not print carry needsReview on their exercise items.
    allowWords: [
      // simple gerund forms
      "ሄጄ", "ሄደህ", "ሄደሽ", "ሄዶ", "ሄዳ", "ሄደን", "ሄዳችሁ", "ሄደው", "በልቼ", "በልተህ", "በልተሽ", "በልቶ", "በልታ", "በልተን",
      "ገዝቼ", "ገብቼ", "ጨርሼ", "ተመልሼ", "አጽድቼ", "አይቼ", "ይዤ", "ይዘህ", "ይዛ", "ጽፌ", "ሮጬ", "ብዬ", "አድርጌ",
      "አግኝቼ", "ተምሬ", "ተጫውቼ", "ተናግሬ", "አጥንቼ", "አዘጋጅቼ", "ተዘጋጅቼ", "ቁጭ", "ብዬ", "ከፍቼ", "ወስጄ", "ፈልጌ",
      "ጠብቄ", "ተነሥቼ", "አምጥቼ", "ደርሼ", "ቆሜ", "ቀድመህ", "ዘግይተህ", "ቀስ", "ብለህ", "ብላ", "ብለሽ",
      // compound gerund (present perfect) forms
      "ጨርሻለሁ", "ጨርሰሃል", "ጨርሰሻል", "ጨርሷል", "ጨርሳለች", "ጨርሰናል", "ጨርሳችኋል", "ጨርሰዋል",
      "በልቻለሁ", "በልተሃል", "በልተሻል", "በልቷል", "በልታለች", "ተዘጋጅቻለሁ", "ተዘጋጅተሃል", "ተዘጋጅተሻል",
      "ተመልሻለሁ", "ተመልሰሃል", "ሄጃለሁ", "ሄደሃል", "ሄዳለች", "አምጥቻለሁ", "ደርሻለሁ", "ደርሷል", "አልቋል",
      "መጥቷል", "መጥተዋል", "ተበላሽቷል", "ብያለሁ", "ቆሜያለሁ", "ተምሬያለሁ", "አውቄያለሁ", "ሆኖኛል", "አግኝቻለሁ",
      "አይቻለሁ", "ጽፌያለሁ", "ገዝቻለሁ", "አንብቤያለሁ", "ኖሬያለሁ",
      // gerund + አወቀ, for “have you ever”
      "ታውቃለህ", "ታውቂያለሽ", "አላውቅም", "ያውቃል", "ታውቅ", "አላወቅሁም",
      // past perfect with ነበር
      "ነበር", "ነበረ", "ሄዶ", "በልቶ", "ጨርሶ", "ደርሶ", "መጥቶ",
      // forms from earlier lessons used in examples and answers
      "አላገኘሁትም", "ላክሁ", "መጣሁ", "ሄድኩ", "አነበብኩ", "ሠራሁ", "ተመለስኩ", "ጠበቅኩ", "እመጣለሁ", "እሄዳለሁ", "እንገናኛለን",
      "እንመጣለን", "እንጨርሳለን", "ልሂድ", "ና", "ብላ", "ሂድ", "ትሄጂና", "ትገዣለሽ", "እሄድና", "እበላለሁ", "ምሳህን",
      "ዘመሩ", "ተማሩ", "ከተማሩ", "ከአጠናሁ", "አጠናሁ", "ልጆቹ", "ትምህርት", "መጽሐፉን", "ሥራዬን", "ቤቴን", "አገሬን",
      "ጓደኞቼን", "አዲሱን", "ዕቃውን", "ስልኩ", "እንግዶች", "ስኳር", "ዝናብ", "ሰዓት", "በር", "ቤት", "እቤት", "ወደ", "ከ",
      "ማርታ", "አበበ", "ሰብለ", "ጌታቸው", "ሽፍን", "አማርኛ", "ቡና", "ልብስ", "ምግብ", "ብዙ", "ትንሽ", "ጥሩ", "አዲስ", "ግን",
      "ዓመት", "ሳምንት", "ወር", "ቀን", "ጠዋት", "ማታ", "ገና", "አሁን", "ሁልጊዜ", "ዛሬ", "ትላንት", "ነገ", "አዎ", "አይ",
      // the culture reading
      "ቋንቋዎች", "ክልሎች", "ዘጠና", "መቶ", "ዘጠኝ", "አምስት", "ሚሊዮን", "ሚሊዮኖች", "ይናገራሉ", "ይነገራል", "ይነገር",
      "የፌዴራል", "ፌዴራል", "መንግሥት", "ሥራ", "ቋንቋ", "ሶማልኛ", "አፋርኛ", "ሶማሌ", "አፋር", "ሲዳማ", "ጉራጌ", "ወላይታ",
      "ሴማዊ", "ኩሻዊ", "ቤተሰቦች", "ዳግማዊ", "ምኒልክ", "ጣልያን", "ኢጣልያ", "ሠራዊት", "ድል", "አደረገ", "አደረጉ",
      "ነጻነት", "ነጻ", "አፍሪካ", "ዓለም", "መጋቢት", "ተዋጉ", "ተከበረ", "ይከበራል", "በዓል", "ሺህ", "ሺ", "ሰሜናዊ",
      // goal and section labels
      "በተከታታይ", "የጨረስኩትን", "ማለት", "የራሴን", "የራስሽን", "ጥንት", "ወግ", "አድርጌ", "ንግግር",
      // bare endings quoted inside the explanations
      "ኤ", "ህ", "ሽ", "ኦ", "ኣ", "ን", "አችሁ", "ው", "አለሁ", "አል", "ኣለሁ", "ቻለሁ", "ያለሁ",
      "ሃል", "ሻል", "ኧል", "ዋል", "ናል", "አችኋል", "ዘርፍ", "ውሁድ", "ቀላል",
      // the full gerund and perfect tables
      "በልተው", "በልታችሁ", "ገብተን", "ተዘጋጅቷል", "ተመልሷል", "ሄዷል", "አምጥቷል", "አልቄ", "አልቻለሁ", "መጥቼ", "መጥቻለሁ",
      "ቁጭ", "ብሏል", "ቆሟል", "ቆሜ", "ደርሼ", "ጨርሷል", "በልቷል", "ጨርሳለች", "ጨርሰናል", "ጨርሳችኋል", "ጨርሰዋል",
      "ጨርሰሻል", "በልተሻል", "ተዘጋጅተሻል", "ተመልሰሃል", "ሄደሻል", "ሄዳለች",
      // forms from earlier lessons used in examples, answers and model answers
      "አልነበረም", "በዚያ", "ይናገራል", "አልጠጣሁም", "እንሄዳለን", "ገባሁ", "መጡ", "እማራለሁ", "ታደርጊያለሽ", "ብሎኛል",
      "አነብባለሁ", "በላሁ", "ትመጣለህ", "እመለሳለሁ", "ገዛሁ", "አነበብን", "ሠራሁ", "ሄድን", "ሄድኩ", "አነበብኩ", "ተመለስኩ",
      "ጠበቅኩ", "ላክሁ", "አላገኘሁትም", "ስደርስ", "ስገባ", "ስደውል", "ሲመጡ", "ስመጣ", "ተኝተው", "አዘጋጅቼ", "ሄዳ",
      "ጀመርኩ", "አገኘሁ", "ደረስኩ", "ደረሰች", "ረዳች", "ሆነ", "አታውቅም", "ትፈልጋለች", "ትሄዳለች", "ትማራለች", "አትበላም",
      "ትመለሳለች", "ደግማ", "አገሯ", "ጨርሳለች", "ካለ", "ሆኗል", "ትናገሪያለሽ",
      // the culture reading
      "ይላሉ", "ሌሎችም", "ሆና", "ቀረች", "ይማራል", "ትምህርት", "እንግሊዝኛ", "ሁለተኛ", "አፍ", "እናት",
      "አውቃለሁ", "ያለፈው", "ያለፈ", "ገብተህ", "አይተህ", "ተናግረህ", "ተናግሬያለሁ", "አልነበርኩም", "ነበርኩ", "ይሄዳል",
      "ኦሮሞ", "ጃፓን", "ተናጋሪ", "ታውቃለች", "ይዘው", "አጠናለሁ", "ወደዚህ", "እናገራለሁ"
    ],
    sections: {}
  };

  // ================= VOCABULARY =================
  L.sections.vocabulary = {
    deck: deckOf("vocabulary"),
    practice: [
      { id: "l10-vocab-p1", type: "oddOneOut", prompt: "Three of these are about the past. Which one is not?", options: ["ጥንታዊ", "በድሮ ጊዜ", "ዘመናዊ", "በጥንት ጊዜ"], answer: 2, explanation: "ዘመናዊ means modern.", source: "original" },
      { id: "l10-vocab-p2", type: "oddOneOut", prompt: "Which one is not a language?", options: ["አማርኛ", "ትግርኛ", "ኦሮምኛ", "ኦሮሚያ"], answer: 3, explanation: "ኦሮሚያ is the region; ኦሮምኛ is the language. The -ኛ ending makes a language name.", source: "original" },
      { id: "l10-vocab-p3", type: "oddOneOut", prompt: "Which one is not a direction?", options: ["ሰሜን", "ደቡብ", "ምዕራብ", "ክልል"], answer: 3, explanation: "ክልል is a region. North, south and west are directions.", source: "original" },
      { id: "l10-vocab-p4", type: "matching", prompt: "Match each word with its meaning.", pairs: [{ left: "ጥንታዊ", right: "ancient" }, { left: "ዘመናዊ", right: "modern" }, { left: "ታሪክ", right: "history" }, { left: "ትውልድ", right: "generation" }, { left: "ቋንቋ", right: "language" }, { left: "ክልል", right: "region" }, { left: "ሕዝብ", right: "people" }, { left: "ድል", right: "victory" }], explanation: "ታሪክ does double duty: history and a story.", source: "PDF L5 p.10; PDF L6 p.15; FSI Vol. 1" },
      { id: "l10-vocab-p5", type: "matching", prompt: "Match the place with where it is.", pairs: [{ left: "ትግራይ", right: "በሰሜን" }, { left: "ሐዋሳ", right: "በደቡብ" }, { left: "ድሬዳዋ", right: "በምሥራቅ" }, { left: "ጅማ", right: "በምዕራብ" }, { left: "አዲስ አበባ", right: "በመካከል" }, { left: "ላሊበላ", right: "በሰሜን" }], explanation: "All six places have already appeared in earlier lessons.", source: "original; places from PDF L4, L5, L6" },
      { id: "l10-vocab-p6", type: "fillDialogue", prompt: "Complete the conversation about the year that has passed.", lines: [{ speaker: "ማርታ", text: "ሽፍን፣ ከመቼ ___ እዚህ ነሽ?" }, { speaker: "ሽፍን", text: "አንድ ___ ሆኖኛል።" }, { speaker: "ማርታ", text: "አማርኛ ___?" }, { speaker: "ሽፍን", text: "አዎ፤ ብዙ ___። ግን ገና እማራለሁ።" }, { speaker: "ማርታ", text: "ላሊበላ ሄደሽ ___?" }], bank: ["ጀምሮ", "ዓመት", "ተምረሻል", "ተምሬያለሁ", "ታውቂያለሽ"], answer: ["ጀምሮ", "ዓመት", "ተምረሻል", "ተምሬያለሁ", "ታውቂያለሽ"], explanation: "ከመቼ ጀምሮ = since when; ተምሬያለሁ = I have learned; ሄደሽ ታውቂያለሽ = have you ever been.", source: "original (patterns from PDF L10 ሠ.3–5, ረ)" },
      { id: "l10-vocab-p7", type: "fillBlanks", prompt: "Fill in the word that fits.", text: "ላሊበላ ___ ነው። (ancient) · አዲስ አበባ ___ ናት። (modern) · የኢትዮጵያ ___ ረጅም ነው። (history)", answer: ["ጥንታዊ", "ዘመናዊ", "ታሪክ"], explanation: "Ancient, modern, history.", source: "PDF L5 p.10; PDF L6 p.15" },
      { id: "l10-vocab-p8", type: "type", mode: "en", prompt: "What does the ending -ኛ do, as in አማርኛ and ትግርኛ?", answer: "it makes the name of a language", accept: ["makes a language name", "it means the language", "turns a people or place into its language", "language ending"], explanation: "አማራ → አማርኛ, ትግራይ → ትግርኛ, ኦሮሞ → ኦሮምኛ, ጃፓን → ጃፓንኛ.", source: "PDF L6 ረ.19 (ጃፓንኛ); original observation" },
      { id: "l10-vocab-p9", type: "type", prompt: "Write in Amharic: “Since yesterday I have not drunk coffee” (PDF exercise ሠ.4).", answer: "ከትላንት ጀምሮ ቡና አልጠጣሁም።", accept: ["ከትላንት ጀምሮ ቡና አልጠጣሁም"], answerTr: "ketilant jemiro buna altetahum", explanation: "ከ … ጀምሮ frames “since”.", source: "PDF L10 ሠ.4" },
      { id: "l10-vocab-p10", type: "open", prompt: "Write five sentences comparing then and now in a place you know.", modelAnswer: "በድሮ ጊዜ ቤታችን ትንሽ ነበር።\nአሁን ትልቅ ነው።\nበጥንት ጊዜ መኪና አልነበረም።\nአሁን ብዙ መኪና አለ።\nከተማው ዘመናዊ ሆኗል።", modelAnswerEn: "In the old days our house was small. Now it is big. In ancient times there were no cars. Now there are many cars. The city has become modern.", checklist: ["At least two time expressions from this lesson", "At least one ነበር and one አለ", "One sentence about now"], source: "original" }
    ],
    communication: [
      { id: "l10-vocab-c1", type: "rolePlay", prompt: "Role-play: ማርታ asks you what you have done in your year in Ethiopia.", partnerName: "ማርታ", meName: "ሽፍን", start: "start",
        nodes: {
          start: { partner: "ሽፍን፣ አንድ ዓመት ሆኖሻል! ምን ተምረሻል?", partnerEn: "Shifin, it has been a year for you! What have you learned?", choices: [{ text: "አማርኛ ተምሬያለሁ። ግን ገና ብዙ አላውቅም።", en: "I have learned Amharic. But I still do not know a lot.", next: "n1" }, { text: "ብዙ ተምሬያለሁ! ፊደል አውቄያለሁ።", en: "I have learned a lot! I know the fidel.", next: "n1" }] },
          n1: { partner: "ጥሩ! የት የት ሄደሽ ታውቂያለሽ?", partnerEn: "Good! Where have you been?", choices: [{ text: "ላንጋኖ ሄጄ አውቃለሁ። ላሊበላ ግን ሄጄ አላውቅም።", en: "I have been to Langano. But I have never been to Lalibela.", next: "n2" }, { text: "መርካቶ እና ፒያሳ ሄጄ አውቃለሁ።", en: "I have been to Merkato and Piassa.", next: "n2" }] },
          n2: { partner: "ጥሬ ሥጋ በልተሽ ታውቂያለሽ?", partnerEn: "Have you ever eaten raw meat?", choices: [{ text: "አይ፤ ጥሬ ሥጋ በልቼ አላውቅም።", en: "No, I have never eaten raw meat.", next: "n3" }, { text: "አዎ፤ አንድ ጊዜ በልቻለሁ።", en: "Yes, I have eaten it once.", next: "n3" }] },
          n3: { partner: "ከመቼ ጀምሮ አማርኛ ትማሪያለሽ?", partnerEn: "Since when have you been learning Amharic?", typed: true, model: "ካለፈው ዓመት ጀምሮ እማራለሁ።", next: "n4" },
          n4: { partner: "በዚህ ዓመት ምን ጨርሰሻል?", partnerEn: "What have you finished this year?", typed: true, model: "አሥር ትምህርት ጨርሻለሁ።", next: "end" },
          end: { partner: "በጣም ጥሩ! አሁን አማርኛ ተናጋሪ ነሽ።", partnerEn: "Very good! Now you are an Amharic speaker.", end: true, note: "Run it again and take the other branch." }
        }, source: "original (patterns from PDF L10 ሠ, ረ)" },
      { id: "l10-vocab-c2", type: "open", prompt: "Write-it: six sentences about things you have done this year and one thing you have never done.", modelAnswer: "በዚህ ዓመት አማርኛ ተምሬያለሁ።\nፊደል አውቄያለሁ።\nብዙ መጽሐፍ አንብቤያለሁ።\nወደ ላንጋኖ ሄጃለሁ።\nብዙ ጓደኛ አግኝቻለሁ።\nየኢትዮጵያ ምግብ በልቻለሁ።\nግን ላሊበላ ሄጄ አላውቅም።", modelAnswerEn: "This year I have learned Amharic. I have got to know the fidel. I have read many books. I have been to Langano. I have made many friends. I have eaten Ethiopian food. But I have never been to Lalibela.", checklist: ["Six present-perfect verbs ending in -አለሁ", "One “never” with ጌrund plus አላውቅም", "Each sentence ends with ።"], source: "PDF L10 ረ, ሠ.3" },
      { id: "l10-vocab-c3", type: "tutorCard", title: "Your year, and “have you ever?”", task: "Speaking preparation for a teacher or friend. Part 1: tell the story of your last year in ten sentences, chaining them with gerunds where you can. Part 2: your partner asks you ten “have you ever …?” questions using the gerund plus ታውቂያለሽ, and you answer. Part 3: swap, and ask them the same ten.", phrases: [{ am: "… ተምሬያለሁ። / አንብቤያለሁ። / ሄጃለሁ።", en: "I have learned / read / been." }, { am: "… በልተሽ ታውቂያለሽ?", en: "Have you ever eaten …?" }, { am: "አዎ፤ በልቻለሁ። / አይ፤ በልቼ አላውቅም።", en: "Yes, I have. / No, I never have." }, { am: "ከ … ጀምሮ …", en: "Since …" }, { am: "… ሄጄ … በልቼ እመጣለሁ።", en: "I will go …, eat … and come back." }, { am: "ጨርሰሻል? — አዎ፤ ጨርሻለሁ።", en: "Have you finished? — Yes, I have." }, { am: "ተዘጋጅተሻል? — አዎ፤ ተዘጋጅቻለሁ።", en: "Are you ready? — Yes, I am." }, { am: "ሰዓት ደርሷል?", en: "Is it time yet?" }], modelAnswers: [{ am: "ባለፈው ዓመት ወደ ኢትዮጵያ መጥቼ አማርኛ መማር ጀመርኩ። ብዙ ጓደኛ አግኝቻለሁ። ላንጋኖ ሄጃለሁ። ግን ላሊበላ ሄጄ አላውቅም።", en: "Last year I came to Ethiopia and started learning Amharic. I have made many friends. I have been to Langano. But I have never been to Lalibela." }], source: "PDF L10 ሠ, ረ" }
    ],
    canDo: { id: "l10-vocab-cando", type: "canDo", source: "original", statement: { am: "አሁን የጨረስኩትን መናገር እችላለሁ።", en: "I can say what I have just done." }, task: { type: "type", prompt: "Prove it: answer “ጨርሰሻል?” with “Yes, I have finished” in Amharic (PDF exercise ረ.1).", answer: "አዎ፤ ጨርሻለሁ።", accept: ["አዎ፤ ጨርሻለሁ", "ጨርሻለሁ።", "አዎ ጨርሻለሁ።"], answerTr: "awo, cherishalehu", explanation: "The compound gerund: ጨርሼ + አለሁ becomes ጨርሻለሁ.", source: "PDF L10 ረ.1" } }
  };

  // ================= STORY =================
  L.sections.story = {
    deck: deckOf("story"),
    episode: {
      title: { am: "በአዲስ አበባ አንድ ዓመት", en: "A year in Addis Ababa" },
      previously: "A year has passed. Shifin arrived at Bole airport knowing almost no Amharic, was met by Martha, learned the fidel, went to Abebe and Seble's wedding, saw Timket, swam at Langano and spent a day in Merkato helping Ato Getachew.",
      cast: ["ሽፍን", "ማርታ", "አበበ", "ሰብለ", "ጌታቸው"],
      lines: [
        { speaker: "", am: "ዛሬ ሰኞ ነው። አንድ ዓመት ሆኗል። ሽፍን በማርታ ቤት ናት።", en: "Today is Monday. A year has passed. Shifin is at Martha's house." },
        { speaker: "ማርታ", am: "ሽፍን! ዛሬ አንድ ዓመት ሆኖሻል! ታስታውሻለሽ?", en: "Shifin! Today it is a year for you! Do you remember?" },
        { speaker: "ሽፍን", am: "አዎ፤ አስታውሳለሁ። ባለፈው ዓመት ዛሬ ቦሌ ደረስኩ።", en: "Yes, I remember. Last year today I arrived at Bole." },
        { speaker: "ማርታ", am: "አውሮፕላኑ ጠዋት መጣ። እኔ አየር ማረፊያ ሄጄ ጠበቅኩሽ።", en: "The plane came in the morning. I went to the airport and waited for you." },
        { speaker: "ሽፍን", am: "አስታውሳለሁ! ሻንጣዬ በጣም ትልቅ ነበር።", en: "I remember! My suitcase was very big." },
        { speaker: "ማርታ", am: "አዎ! መጽሐፍ ብቻ ነበር። ከዚያ ታክሲ ይዘን ወደ ፒያሳ ሄድን።", en: "Yes! It was only books. Then we took a taxi and went to Piassa." },
        { speaker: "ሽፍን", am: "እዚያ ቡና ጠጥተን ፊደል ተማርኩ። ለ፣ ሉ፣ ሊ፣ ላ።", en: "There we drank coffee and I learned the fidel. Le, lu, li, la." },
        { speaker: "ማርታ", am: "አሁን ፊደል ሁሉ አውቀሻል! ብዙ ተምረሻል።", en: "Now you know the whole fidel! You have learned a lot." },
        { speaker: "ሽፍን", am: "አዎ። አሥር ትምህርት ጨርሻለሁ። ግን ገና ብዙ አላውቅም።", en: "Yes. I have finished ten lessons. But I still do not know a lot." },
        { speaker: "", am: "አበበና ሰብለ መጡ። ጌታቸውም መጣ።", en: "Abebe and Seble came. Getachew came too." },
        { speaker: "አበበ", am: "እንኳን ደስ አለሽ ሽፍን! አንድ ዓመት!", en: "Congratulations, Shifin! One year!" },
        { speaker: "ሽፍን", am: "አመሰግናለሁ አበበ። የሠርግሽን ቀን አስታውሳለሁ።", en: "Thank you, Abebe. I remember your wedding day." },
        { speaker: "ሰብለ", am: "እኛም! ባሕላዊ ልብስ ለብሰሽ መጣሽ። በጣም አምረሽ ነበር።", en: "We do too! You came wearing traditional dress. You looked beautiful." },
        { speaker: "ጌታቸው", am: "ሽፍን፣ መርካቶ ሄደሽ ረድተሽኛል። አልረሳሁም።", en: "Shifin, you went to Merkato and helped me. I have not forgotten." },
        { speaker: "ሽፍን", am: "ምንም አይደለም አቶ ጌታቸው! ብዙ ተምሬያለሁ።", en: "It is nothing, Ato Getachew! I learned a lot." },
        { speaker: "ማርታ", am: "ሽፍን፣ ላሊበላ ሄደሽ ታውቂያለሽ?", en: "Shifin, have you ever been to Lalibela?" },
        { speaker: "ሽፍን", am: "አይ፤ ላሊበላ ሄጄ አላውቅም። ግን መሄድ እፈልጋለሁ።", en: "No, I have never been to Lalibela. But I want to go." },
        { speaker: "አበበ", am: "ጥሬ ሥጋ በልተሽ ታውቂያለሽ?", en: "Have you ever eaten raw meat?" },
        { speaker: "ሽፍን", am: "አይ! ጥሬ ሥጋ በልቼ አላውቅም። አልበላም!", en: "No! I have never eaten raw meat. I will not eat it!" },
        { speaker: "", am: "ሁሉም ሳቁ። ማርታ ቡና አፈላች።", en: "Everyone laughed. Martha made coffee." },
        { speaker: "ማርታ", am: "ቡናው ደርሷል! ቁጭ በሉ።", en: "The coffee is ready! Sit down." },
        { speaker: "ሽፍን", am: "ቁጭ ብያለሁ። ስኳር አለ?", en: "I am sitting. Is there sugar?" },
        { speaker: "ማርታ", am: "አይ፤ ስኳር አልቋል። ይቅርታ!", en: "No, the sugar has run out. Sorry!" },
        { speaker: "ሽፍን", am: "ምንም አይደለም። ከትላንት ጀምሮ ስኳር አልጠጣሁም።", en: "It is nothing. Since yesterday I have not taken sugar." },
        { speaker: "ጌታቸው", am: "ሽፍን፣ ከመቼ ጀምሮ አማርኛ ትማሪያለሽ?", en: "Shifin, since when have you been learning Amharic?" },
        { speaker: "ሽፍን", am: "ካለፈው ዓመት ጀምሮ እማራለሁ። ግን ከመጣሁ ጀምሮ ብዙ ተምሬያለሁ።", en: "I have been learning since last year. But since I came I have learned a lot." },
        { speaker: "ሰብለ", am: "ልክ ነሽ። አሁን ጥሩ ትናገሪያለሽ።", en: "You are right. Now you speak well." },
        { speaker: "ማርታ", am: "ሽፍን፣ ወደፊት ምን ታደርጊያለሽ? ትመለሺያለሽ?", en: "Shifin, what will you do in the future? Will you go back?" },
        { speaker: "ሽፍን", am: "አላውቅም። ግን አንድ ዓመት ደግሜ መቆየት እፈልጋለሁ።", en: "I do not know. But I want to stay another year." },
        { speaker: "ማርታ", am: "በጣም ደስ ብሎኛል! ከመጣሽ ጀምሮ ጓደኛዬ ነሽ።", en: "I am very glad! Since you came you have been my friend." },
        { speaker: "ሽፍን", am: "አንቺም ጓደኛዬ ነሽ። አመሰግናለሁ ማርታ።", en: "You are my friend too. Thank you, Martha." },
        { speaker: "", am: "ቡና ጠጥተው ብዙ አወሩ። ማታ ሆኖ ወደ ቤት ሄዱ። ጥሩ ዓመት ነበር።", en: "They drank coffee and talked a long time. When evening came they went home. It had been a good year." },
        { speaker: "", am: "በማግስቱ ሽፍን ተነሥታ መጽሐፏን ከፈተች። አሥራ አንደኛው ትምህርት ነበር።", en: "The next day Shifin got up and opened her book. It was the eleventh lesson." },
        { speaker: "ሽፍን", am: "አሥር ትምህርት ጨርሻለሁ። ግን ገና ብዙ አለ።", en: "I have finished ten lessons. But there is still a lot." },
        { speaker: "", am: "ስልክ ደወለ። ማርታ ነበረች።", en: "The telephone rang. It was Martha." },
        { speaker: "ማርታ", am: "ሽፍን! ተነሥተሻል? ዛሬ ትምህርት አለን።", en: "Shifin! Are you up? We have class today." },
        { speaker: "ሽፍን", am: "ተነሥቻለሁ! ቁርስ በልቼ እመጣለሁ።", en: "I am up! I will eat breakfast and come." },
        { speaker: "ማርታ", am: "ቶሎ ና! ዛሬ አዲስ ነገር እንማራለን።", en: "Come quickly! Today we will learn something new." },
        { speaker: "ሽፍን", am: "ምንድን ነው?", en: "What is it?" },
        { speaker: "ማርታ", am: "ትእዛዝ! “ና”፣ “ብላ”፣ “ሂድ” — እነዚህ ናቸው።", en: "The imperative! “Come”, “eat”, “go”: those are the ones." },
        { speaker: "ሽፍን", am: "እነሱን አውቃለሁ! ሁልጊዜ ትይኛለሽ!", en: "I know those! You say them to me all the time!" },
        { speaker: "", am: "ሁለቱም ሳቁ። ሽፍን ቁርስ በልታ ወደ ትምህርት ሄደች።", en: "They both laughed. Shifin ate breakfast and went to class." },
        { speaker: "", am: "ወደዚህ ስትመጣ ምንም አታውቅም ነበር። አሁን ግን አማርኛ ትናገራለች።", en: "When she came here she knew nothing. But now she speaks Amharic." },
        { speaker: "", am: "አንድ ዓመት ሆኗል። ሽፍን በአዲስ አበባ ቤት አላት፤ ጓደኞችም አሏት።", en: "A year has passed. Shifin has a home in Addis Ababa, and she has friends." },
        { speaker: "ሽፍን", am: "ብዙ ተምሬያለሁ። ግን ገና ብዙ አለ። ደግሜ እማራለሁ።", en: "I have learned a lot. But there is still a lot. I will go on learning." },
        { speaker: "ማርታ", am: "ልክ ነሽ! ትንሽ ትንሽ — እንቁላል ቀስ በቀስ በግሯ ትሄዳለች።", en: "You are right! Little by little: the egg walks on its own legs." },
        { speaker: "ሽፍን", am: "ያንን ተረት አውቃለሁ! በትምህርት ሦስት ተምሬያለሁ።", en: "I know that proverb! I learned it in Lesson 3." }
      ],
      glossary: { "ሆኗል": "it has become, it has been", "ሆኖሻል": "it has been (for you, f.)", "ታስታውሻለሽ": "do you remember?", "አስታውሳለሁ": "I remember", "ደረስኩ": "I arrived", "አውሮፕላኑ": "the plane", "ጠበቅኩሽ": "I waited for you", "ሻንጣዬ": "my suitcase", "ይዘን": "having taken, with (Lesson 10 gerund)", "ሄድን": "we went", "ጠጥተን": "having drunk (gerund)", "ተማርኩ": "I learned", "አውቀሻል": "you have come to know", "ተምረሻል": "you have learned", "ጨርሻለሁ": "I have finished", "አበበና": "Abebe and", "ጌታቸውም": "Getachew too", "የሠርግሽን": "your wedding (as object)", "እኛም": "we too", "ለብሰሽ": "wearing (gerund)", "አምረሽ": "you looked lovely", "ረድተሽኛል": "you have helped me", "አልረሳሁም": "I have not forgotten", "ታውቂያለሽ": "have you ever?", "አላውቅም": "I never have, I do not know", "አልበላም": "I will not eat", "ሳቁ": "they laughed", "አፈላች": "she made (coffee)", "ቡናው": "the coffee", "ደርሷል": "it is ready, it has arrived", "በሉ": "sit! (plural)", "ብያለሁ": "I have said, I am (sitting)", "አልቋል": "it has run out", "ትማሪያለሽ": "you (f.) learn", "ካለፈው": "since last", "ከመጣሁ": "since I came", "ተምሬያለሁ": "I have learned", "ልክ": "right, correct", "ትናገሪያለሽ": "you (f.) speak", "ትመለሺያለሽ": "will you (f.) go back?", "ደግሜ": "again (having repeated)", "መቆየት": "to stay", "ከመጣሽ": "since you came", "አንቺም": "you too", "ጠጥተው": "having drunk (they)", "አወሩ": "they talked", "ሆኖ": "having become", "ሄዱ": "they went", "ሁሉም": "everyone", "ሁሉ": "all", "በማግስቱ": "the next day", "ተነሥታ": "having got up (she)", "መጽሐፏን": "her book", "ከፈተች": "she opened", "አሥራ": "eleven (as part of a number)", "አንደኛው": "the first, the -th", "ነበረች": "it was (she)", "ተነሥተሻል": "are you up?", "ተነሥቻለሁ": "I am up", "እንማራለን": "we will learn", "ትእዛዝ": "the imperative (Lesson 9)", "ና": "come! (m.)", "ብላ": "eat! (m.)", "ሂድ": "go! (m.)", "እነዚህ": "these", "እነሱን": "those (as object)", "ትይኛለሽ": "you say to me", "ሁለቱም": "both of them", "በልታ": "having eaten (she)", "ሄደች": "she went", "ደወለ": "it rang", "ስትመጣ": "when she came", "አታውቅም": "she did not know", "ትናገራለች": "she speaks", "ሆኗል": "it has become", "ጓደኞችም": "friends too", "አሏት": "she has", "አላት": "she has", "ደግሜ": "again", "እማራለሁ": "I will learn", "ልክ": "right, correct", "እንቁላል": "egg", "ቀስ": "slowly", "በግሯ": "on her own legs", "ትሄዳለች": "she walks", "ብዙ": "a lot", "ያንን": "that one (as object)", "ተረት": "proverb, folk tale" },
      newWords: ids("ጀምሮ", "ተበላሸ", "ቀድሞ", "ዘግይቶ", "ቀስ ብሎ")
    },
    expressions: [
      { group: "Have you ever", am: "ላሊበላ ሄደሽ ታውቂያለሽ?", en: "Have you ever been to Lalibela?" },
      { group: "Have you ever", am: "አይ፤ ሄጄ አላውቅም።", en: "No, I have never been." },
      { group: "What I have done", am: "አሥር ትምህርት ጨርሻለሁ።", en: "I have finished ten lessons." },
      { group: "What I have done", am: "ብዙ ተምሬያለሁ።", en: "I have learned a lot." },
      { group: "Since", am: "ከትላንት ጀምሮ ቡና አልጠጣሁም።", en: "Since yesterday I have not drunk coffee." },
      { group: "Since", am: "ከመጣሽ ጀምሮ ጓደኛዬ ነሽ።", en: "Since you came you have been my friend." },
      { group: "Ready and finished", am: "ቡናው ደርሷል።", en: "The coffee is ready." },
      { group: "Ready and finished", am: "ስኳር አልቋል።", en: "The sugar has run out." },
      { group: "Chaining actions", am: "ታክሲ ይዘን ወደ ፒያሳ ሄድን።", en: "We took a taxi and went to Piassa." },
      { group: "Chaining actions", am: "ቡና ጠጥተን ፊደል ተማርኩ።", en: "We drank coffee and I learned the fidel." }
    ],
    comprehension: [
      { id: "l10-story-q1", type: "whoSaid", prompt: "Who said it?", line: "ሽፍን፣ መርካቶ ሄደሽ ረድተሽኛል። አልረሳሁም።", options: ["ማርታ", "አበበ", "ጌታቸው", "ሰብለ"], answer: 2, explanation: "Ato Getachew, remembering the day at Merkato in Lesson 8.", source: "original" },
      { id: "l10-story-q2", type: "whoSaid", prompt: "Who said it?", line: "አይ! ጥሬ ሥጋ በልቼ አላውቅም። አልበላም!", options: ["ሽፍን", "ማርታ", "አበበ"], answer: 0, explanation: "Shifin, who said the same thing in Lesson 7.", source: "original" },
      { id: "l10-story-q3", type: "trueFalse", prompt: "True or false?", statement: "ሽፍን አሥር ትምህርት ጨርሳለች።", answer: true, explanation: "አሥር ትምህርት ጨርሻለሁ።", source: "original" },
      { id: "l10-story-q4", type: "trueFalse", prompt: "True or false?", statement: "ሽፍን ላሊበላ ሄዳ ታውቃለች።", answer: false, correction: "ላሊበላ ሄዳ አታውቅም። ግን መሄድ ትፈልጋለች።", explanation: "She says ላሊበላ ሄጄ አላውቅም።", source: "original" },
      { id: "l10-story-q5", type: "trueFalse", prompt: "True or false?", statement: "ሽፍን ወደ አገሯ ትመለሳለች።", answer: false, correction: "አላውቅም አለች። አንድ ዓመት ደግማ መቆየት ትፈልጋለች።", explanation: "She does not know, but she wants to stay another year.", source: "original" },
      { id: "l10-story-q6", type: "mcq", prompt: "What was in Shifin's big suitcase a year ago?", options: ["ልብስ", "መጽሐፍ", "ቡና", "ስኳር"], answer: 1, explanation: "መጽሐፍ ብቻ ነበር።", source: "original" },
      { id: "l10-story-q7", type: "mcq", prompt: "Why is there no sugar in the coffee?", options: ["Shifin does not like it.", "It has run out.", "Martha forgot it.", "It is a fast day."], answer: 1, explanation: "ስኳር አልቋል።", source: "original" },
      { id: "l10-story-q8", type: "mcq", prompt: "What does Shifin say she wants to do next?", options: ["go home", "stay another year", "go to Lalibela immediately", "eat raw meat"], answer: 1, explanation: "አንድ ዓመት ደግሜ መቆየት እፈልጋለሁ።", source: "original" },
      { id: "l10-story-q9", type: "order", prompt: "Put the year in order, as the episode remembers it.", items: ["ሽፍን ቦሌ ደረሰች።", "ታክሲ ይዘው ወደ ፒያሳ ሄዱ።", "ቡና ጠጥተው ፊደል ተማረች።", "የአበበ ሠርግ ነበር።", "መርካቶ ሄዳ ጌታቸውን ረዳች።", "አንድ ዓመት ሆነ።"], explanation: "Arrival, taxi, the fidel, the wedding, Merkato, the anniversary.", source: "original" }
    ],
    expansion: [
      { id: "l10-story-x1", type: "open", prompt: "Predict: write three sentences about Shifin's second year, using the present perfect or the future.", modelAnswer: "በሚቀጥለው ዓመት ላሊበላ ትሄዳለች። ብዙ ትማራለች። ጥሬ ሥጋ ግን አትበላም።", modelAnswerEn: "Next year she will go to Lalibela. She will learn a lot. But she will not eat raw meat.", checklist: ["Three sentences", "At least two different verbs", "Each sentence ends with ።"], source: "original" },
      { id: "l10-story-x2", type: "open", prompt: "Your opinion: what is the hardest part of a first year in a new country? Answer in English or in simple Amharic.", modelAnswer: "ቋንቋ ከባድ ነው። ግን ጓደኛ ካለ ቀላል ነው።", modelAnswerEn: "The language is the hard part. But it gets easier if you have friends.", checklist: ["Gave an opinion", "Gave one reason"], source: "original" },
      { id: "l10-story-x3", type: "info", prompt: "Cultural note", am: "በኢትዮጵያ ታሪክ ረጅም ነው። ሦስት ሺህ ዓመት ይላሉ።", en: "Ethiopians tend to reckon their history in thousands of years rather than hundreds, and two facts sit behind that habit. The first is the script you learned in Lesson 1, which has been in continuous use for something like fifteen centuries. The second is Adwa, in the culture reading below: the only case in the nineteenth century of an African state defeating a European army and keeping its independence. Ethiopia was never colonised, which is why there is no European language of administration here, and why the calendar, the clock and the alphabet are all still the country's own. When someone tells you proudly that Ethiopia is ጥንታዊ, that is the argument being made. Sources: see the Culture sources below.", source: "see the Culture sources" }
    ],
    canDo: { id: "l10-story-cando", type: "canDo", source: "original", statement: { am: "ስለ ያለፈ ዓመት ንግግር መረዳት እችላለሁ።", en: "I can follow a conversation about what has happened over a period." }, task: { type: "mcq", prompt: "Read: “ብዙ ተምሬያለሁ። ግን ላሊበላ ሄጄ አላውቅም።” Which is true?", options: ["She has been to Lalibela.", "She has learned a lot but has never been to Lalibela.", "She has learned nothing.", "She is going to Lalibela."], answer: 1, explanation: "ተምሬያለሁ is the present perfect; ሄጄ አላውቅም is “I have never been”.", source: "original" } }
  };

  // ================= CULTURE =================
  L.sections.culture = {
    deck: deckOf("culture"),
    reading: {
      title: { am: "የኢትዮጵያ ቋንቋዎች እና ክልሎች", en: "The languages and regions of Ethiopia" },
      paragraphs: [
        { am: "በኢትዮጵያ ብዙ ቋንቋ አለ። ዘጠና ወይም መቶ ዘጠኝ ይላሉ።", en: "Amharic is not “the Ethiopian language”; it is one of a great many. Counts vary with how you draw the line between a language and a dialect, but the usual figures are about 90 by one reckoning and 109 by another. Most belong to two families: the Semitic one, which Amharic, Tigrinya and Ge'ez belong to, and the Cushitic one, which includes Oromo, Somali and Afar." },
        { am: "አምስት የፌዴራል ሥራ ቋንቋ አለ፦ አማርኛ፣ ኦሮምኛ፣ ሶማልኛ፣ አፋርኛ እና ትግርኛ።", en: "Since 2020 the federal government has had five working languages: **አማርኛ** Amharic, **ኦሮምኛ** Oromo, **ሶማልኛ** Somali, **አፋርኛ** Afar and **ትግርኛ** Tigrinya. Amharic remains the language of the federal administration and the one most widely used as a second language between speakers of different first languages, which is why it is the one foreigners usually learn. By first-language speakers, though, Oromo is the largest, with more than 36 million, ahead of Amharic's roughly 32 million." },
        { am: "ኢትዮጵያ ክልሎች አሏት። ኦሮሚያ፣ አማራ፣ ትግራይ፣ ሶማሌ እና ሌሎችም።", en: "The country is organised into regions, most of which are named after the people who predominate in them: Oromia, Amhara, Tigray, Afar, Somali, Sidama and several others. Each runs its own schools and administration in its own language, so a child in Oromia learns in Oromo and a child in Tigray in Tigrinya, with Amharic and English added as subjects." },
        { am: "ስለዚህ አማርኛ ማወቅ ጥሩ ነው። ግን ሌላ ቋንቋም አለ።", en: "For a learner this has a practical consequence. Amharic will get you understood almost anywhere in the country, in a market, a clinic or an office. But it is not everyone's mother tongue, and in parts of Oromia, the Somali region or rural Tigray you will meet people who speak little of it. Knowing that, and saying so, tends to be appreciated." }
      ]
    },
    profile: {
      title: { am: "የዐድዋ ድል", en: "The victory of Adwa" },
      paragraphs: [
        { am: "የዐድዋ ጦርነት በ1896 ነበር። ዳግማዊ ምኒልክ ጣልያንን ድል አደረጉ።", en: "On 1 and 2 March 1896, near the town of Adwa in what is now Tigray, an Ethiopian army of roughly 100,000 under Emperor Menelik II met an Italian invading force of about 17,000 and destroyed it. Italy had claimed a protectorate over Ethiopia on the strength of a disputed clause in a treaty; the battle settled the question." },
        { am: "ዐድዋ ለአፍሪካ ትልቅ ነው። ኢትዮጵያ ነጻ ሆና ቀረች።", en: "Adwa is the reason Ethiopia was never colonised, and it made the country a standing argument for people resisting colonial rule elsewhere in Africa and beyond. Its anniversary, መጋቢት 23 in the Ethiopian calendar, is a public holiday, and it is one of the first things many Ethiopians will tell a foreigner about their country. The town itself is also where the Garima Gospels are kept, in the monastery east of it that you met in Lesson 1." }
      ]
    },
    checks: [
      { id: "l10-cult-1", type: "trueFalse", prompt: "True or false?", statement: "Amharic is the first language of most Ethiopians.", answer: false, correction: "Oromo has more first-language speakers. Amharic is the most widely used second language and the federal administrative language.", explanation: "Roughly 36 million for Oromo against about 32 million for Amharic.", source: "reading" },
      { id: "l10-cult-2", type: "trueFalse", prompt: "True or false?", statement: "Ethiopia has five federal working languages.", answer: true, explanation: "Amharic, Oromo, Somali, Afar and Tigrinya.", source: "reading" },
      { id: "l10-cult-3", type: "mcq", prompt: "Which of these is in the same language family as Amharic?", options: ["ኦሮምኛ", "ትግርኛ", "ሶማልኛ", "አፋርኛ"], answer: 1, explanation: "Tigrinya, like Amharic and Ge'ez, is Semitic. Oromo, Somali and Afar are Cushitic.", source: "reading" },
      { id: "l10-cult-4", type: "mcq", prompt: "In what year was the battle of Adwa?", options: ["1868", "1896", "1935", "1941"], answer: 1, explanation: "1 and 2 March 1896.", source: "profile" },
      { id: "l10-cult-5", type: "fillBlanks", prompt: "Complete the facts about Adwa.", text: "የዐድዋ ጦርነት በ___ ነበር። · ___ ምኒልክ ንጉሥ ነበሩ። · ዐድዋ በ___ ነው።", answer: ["1896", "ዳግማዊ", "ትግራይ"], acceptEach: [[], [], ["ሰሜን"]], explanation: "1896, Menelik II, and the town lies in Tigray in the north.", source: "profile" },
      { id: "l10-cult-6", type: "type", mode: "en", prompt: "Short answer: why does Adwa matter beyond Ethiopia?", answer: "an African state defeated a European army and kept its independence", accept: ["Ethiopia was never colonised", "an African country beat a European colonial power", "it stopped colonisation", "it inspired anti-colonial movements", "Ethiopia stayed independent"], explanation: "It became a reference point for anti-colonial movements across Africa and beyond.", source: "profile" },
      { id: "l10-cult-7", type: "open", prompt: "Opinion: you have learned Amharic, which is one of about a hundred languages in the country. Does that change how you think about what you have learned? Answer in English or simple Amharic.", modelAnswer: "አማርኛ ጥሩ ነው። ግን ሌላ ቋንቋም አለ። ሁሉንም ማወቅ አልችልም።", modelAnswerEn: "It makes it feel less like “the” language and more like a door into one part of a much bigger place, which is a useful thing to remember.", checklist: ["Answered the question", "Gave one reason"], source: "original" }
    ],
    sources: [
      "Languages of Ethiopia – Wikipedia (about 90 languages by Ethnologue and 109 by Glottolog; the five federal working languages; Oromo over 36 million and Amharic about 31.8 million first-language speakers): https://en.wikipedia.org/wiki/Languages_of_Ethiopia",
      "Amharic – Wikipedia (its role as a lingua franca and the federal administrative language): https://en.wikipedia.org/wiki/Amharic",
      "Battle of Adwa – Wikipedia (1–2 March 1896; Menelik II; roughly 100,000 Ethiopian against about 17,000 Italian troops; the decisive result): https://en.wikipedia.org/wiki/Battle_of_Adwa",
      "Battle of Adwa – Britannica (cause, outcome and consequences): https://www.britannica.com/event/Battle-of-Adwa",
      "Adwa Victory Day – Wikipedia (the public holiday on መጋቢት 23): https://en.wikipedia.org/wiki/Adwa_Victory_Day",
      "ኦሮምኛ, ክልል, ኦሮሚያ, ትግራይ, አማራ, the four compass words, ዐድዋ, ድል, ንጉሥ, ትውልድ and ዘመን carry a “check with teacher” marker: they are standard words but do not appear in the learner's three files."
    ]
  };

  // ================= GRAMMAR =================
  L.sections.grammar = {
    deck: deckOf("grammar"),
    points: [
      {
        id: "l10-g1", title: { am: "ቀላል ዘርፍ", en: "The simple gerund: having done one thing, then another" },
        explanation: "When two things happen one after the other and the **same person** does both, Amharic does not repeat the full verb. It puts the first one in the **gerund**, which carries the person but not the tense, and lets the last verb of the sentence carry the tense for both:\n\nወደ ቤት **ሄጄ** እመጣለሁ። = home having-gone-I I-will-come. I will go home and come back.\n\nYou can chain three or more:\n\nፒያሳ **ሄጄ** ምሳ **በልቼ** እመጣለሁ። I will go to Piassa, eat lunch and come back.\n\nThe endings, with ሄደ and በላ as your models:\n\n**-ኤ** I (ሄጄ, በልቼ) · **-ህ** you m. (ሄደህ, በልተህ) · **-ሽ** you f. (ሄደሽ, በልተሽ) · **-ኦ** he (ሄዶ, በልቶ) · **-ኣ** she (ሄዳ, በልታ) · **-ን** we (ሄደን, በልተን) · **-አችሁ** you pl. · **-ው** they\n\nThe tense of the whole sentence is decided by the **last** verb only:\n\nቤት **ገብቼ** አነበብኩ። I went into the house and read. (past)\nቤት **ገብቼ** አነብባለሁ። I will go in and read. (future)\nቁርስ **በልቼ** ልሂድ። Let me eat breakfast and go. (a wish)\n\nExercise ሐ in your PDF asks you to rewrite -ና and ከ … በኋላ sentences this way. It is the same idea said more smoothly.",
        table: { headers: ["Person", "ሄደ → gerund", "በላ → gerund", "Attested in the PDF?"], rows: [["እኔ", "ሄጄ", "በልቼ", "yes, ለ.1 and ለ.2"], ["አንተ", "ሄደህ", "በልተህ", "yes, ሠ.2 and ሠ.3"], ["አንቺ", "ሄደሽ", "በልተሽ", "not printed"], ["እሱ", "ሄዶ", "በልቶ", "not printed"], ["እሷ", "ሄዳ", "በልታ", "not printed"], ["እኛ", "ሄደን", "በልተን", "not printed"], ["እናንተ", "ሄዳችሁ", "በልታችሁ", "not printed"], ["እነሱ", "ሄደው", "በልተው", "not printed"]] },
        examples: [
          { am: "ወደ ቤት ሄጄ እመጣለሁ፡፡", en: "I will go home and come back.", source: "PDF L10 ለ.1" },
          { am: "ፒያሳ ሄጄ ምሳ በልቼ እመጣለሁ፡፡", en: "I will go to Piassa, eat lunch and come back.", source: "PDF L10 ለ.2" },
          { am: "ከመርካቶ ልብስ ገዝቼ ወደ ቤት ሄድኩ፡፡", en: "I bought clothes at Merkato and went home.", source: "PDF L10 ለ.3" },
          { am: "ቤት ገብቼ አነበብኩ፡፡", en: "I went into the house and read.", source: "PDF L10 ለ.4" },
          { am: "ሥራዬን ጨርሼ ምግብ ሠራሁ፡፡", en: "I finished my work and made food.", source: "PDF L10 ለ.5" },
          { am: "ትላንት የት ሄደህ መጣህ?", en: "Where did you go yesterday?", source: "PDF L10 ሠ.2" }
        ],
        manualRef: true,
        practice: [
          { id: "l10-g1-1", type: "mcq", prompt: "In “ወደ ቤት ሄጄ እመጣለሁ”, which verb carries the tense?", options: ["ሄጄ", "እመጣለሁ", "both", "neither"], answer: 1, explanation: "The gerund has no tense of its own; the last verb decides for the whole sentence.", source: "PDF L10 ለ.1" },
          { id: "l10-g1-2", type: "mcq", prompt: "Which is the gerund of በላ for “I”?", options: ["በላሁ", "በልቼ", "በልቻለሁ", "በልተህ"], answer: 1, explanation: "በልቼ. በላሁ is the past and በልቻለሁ the present perfect.", source: "PDF L10 ለ.2" },
          { id: "l10-g1-3", type: "type", prompt: "Give the gerund of ሄደ for “I” (PDF exercise ሀ.4).", answer: "ሄጄ", answerTr: "hiejie", explanation: "The -ኤ ending on the gerund stem.", source: "PDF L10 ሀ.4; ለ.1" },
          { id: "l10-g1-4", type: "type", prompt: "Give the gerund of ተመለሰ for “I” (PDF exercise ሀ.16).", answer: "ተመልሼ", answerTr: "temelshie", explanation: "ተመልሼ እመጣለሁ። I will come back.", source: "PDF L10 ሀ.16; ለ.8" },
          { id: "l10-g1-5", type: "type", prompt: "Give the gerund of አየ for “I” (PDF exercise ሀ.8).", answer: "አይቼ", answerTr: "ayichie", explanation: "አዲሱን ቤት አይቼ እሄዳለሁ።", source: "PDF L10 ሀ.8; ለ.10" },
          { id: "l10-g1-6", type: "conjugate", sentence: "ወደ ቤት ሄጄ እመጣለሁ፡፡", person: "አንተ", prompt: "Say the same sentence about አንተ (PDF exercise ለ.1).", answer: "ወደ ቤት ሄደህ ትመጣለህ።", accept: ["ወደ ቤት ሄደህ ትመጣለህ"], answerTr: "wede biet hiedeh timetaleh", explanation: "Both verbs change: the gerund takes -ህ and the last verb its own ending.", source: "PDF L10 ለ.1" },
          { id: "l10-g1-7", type: "conjugate", sentence: "ቤት ገብቼ አነበብኩ፡፡", person: "እኛ", prompt: "Say the same sentence about እኛ (PDF exercise ለ.4).", answer: "ቤት ገብተን አነበብን።", accept: ["ቤት ገብተን አነበብን"], answerTr: "biet gebten anebben", explanation: "ገብቼ → ገብተን, አነበብኩ → አነበብን.", source: "PDF L10 ለ.4" },
          { id: "l10-g1-8", type: "transform", prompt: "Rewrite with a gerund instead of -ና (PDF exercise ሐ.1).", from: "ወደ ቤት እሄድና ምሳ እበላለሁ፡፡", instruction: "Put the first verb in the gerund.", answer: "ወደ ቤት ሄጄ ምሳ እበላለሁ።", accept: ["ወደ ቤት ሄጄ ምሳ እበላለሁ"], answerTr: "wede biet hiejie misa ibelalehu", explanation: "እሄድና becomes ሄጄ; the last verb keeps the tense.", source: "PDF L10 ሐ.1" },
          { id: "l10-g1-9", type: "transform", prompt: "Rewrite with a gerund instead of ከ … በኋላ (PDF exercise ሐ.4).", from: "ትንሽ ከአጠናሁ በኋላ ወደ ገበያ ሄድኩ፡፡", instruction: "Put the first verb in the gerund.", answer: "ትንሽ አጥንቼ ወደ ገበያ ሄድኩ።", accept: ["ትንሽ አጥንቼ ወደ ገበያ ሄድኩ"], answerTr: "tinish atinchie wede gebeya hiedku", explanation: "ከአጠናሁ በኋላ becomes አጥንቼ.", source: "PDF L10 ሐ.4" },
          { id: "l10-g1-10", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሠ.1).", from: "መርካቶ ሄጄ እመጣለሁ፡፡", answer: "I will go to Merkato and come back.", accept: ["i will go to merkato and come back", "I'll go to Merkato and be back."], explanation: "The two verbs are one movement, out and back.", source: "PDF L10 ሠ.1" },
          { id: "l10-g1-11", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሠ.10).", from: "ሁለት መጽሐፍ ይዤ እሄዳለሁ፡፡", answer: "I will go carrying two books.", accept: ["i will go carrying two books", "I will take two books with me."], explanation: "ይዤ, the gerund of ያዘ, is how Amharic says “with” for something you carry.", source: "PDF L10 ሠ.10 (with ሁለት for ሁለተ, corrections log C-67)" },
          { id: "l10-g1-12", type: "open", prompt: "Write four sentences, each chaining two actions with a gerund.", modelAnswer: "ቁርስ በልቼ ወደ ሥራ እሄዳለሁ።\nሥራዬን ጨርሼ ወደ ቤት እመለሳለሁ።\nወደ ገበያ ሄጄ ልብስ ገዛሁ።\nቤት ገብቼ መጽሐፍ አነበብኩ።", modelAnswerEn: "I eat breakfast and go to work. I finish my work and come back home. I went to the market and bought clothes. I went into the house and read a book.", checklist: ["Four gerunds, all for “I”", "The last verb carries the tense", "Two in the past and two in the future"], source: "PDF L10 ለ" }
        ]
      },
      {
        id: "l10-g2", title: { am: "ውሁድ ዘርፍ", en: "The present perfect: what has just happened" },
        explanation: "Add **-አል** to the gerund and you get the **present perfect**: something has happened, and it still matters now.\n\nጨርሼ + አለሁ → **ጨርሻለሁ**። I have finished.\nበልቼ + አለሁ → **በልቻለሁ**። I have eaten.\n\nThis is the form for answering “are you ready?”, “has it arrived?”, “have you eaten?”. The English present perfect matches it almost exactly.\n\n**The endings:** -አለሁ I · -ሃል you (m.) · -ሻል you (f.) · **-ኧል / -ዋል** he · -አለች she · -ናል we · -አችኋል you (pl.) · -ዋል they\n\nLook at the pairs your PDF prints in exercise ረ, question and answer together:\n\nጨርሰ**ሃል**? — አዎ፤ ጨር**ሻለሁ**። Have you finished? — Yes, I have.\nምሳ በልተ**ሃል**? — አዎ፤ በል**ቻለሁ**። Have you eaten lunch? — Yes, I have.\nተዘጋጅተ**ሃል**? — አዎ፤ ተዘጋጅ**ቻለሁ**። Are you ready? — Yes, I am.\nሰዓት ደር**ሷል**? — አዎ፤ ደር**ሷል**። Is it time? — Yes, it is.\nስኳር አል**ቋል**? — አዎ፤ አል**ቋል**። Has the sugar run out? — Yes, it has.\n\nAnd for things rather than people:\n\nዝናብ **መጥቷል**። The rain has come. · እንግዶች **መጥተዋል**። The guests have arrived. · ስልኩ **ተበላሽቷል**። The telephone has broken down.\n\nTwo useful oddities from the same exercise: **ቁጭ ብያለሁ** = I am sitting down, and **ቆሜያለሁ** = I am standing. Amharic treats sitting and standing as things you have done and are still in.",
        table: { headers: ["Verb", "Simple gerund (I)", "Present perfect (I)", "Present perfect (he)"], rows: [["ጨረሰ", "ጨርሼ", "ጨርሻለሁ", "ጨርሷል"], ["በላ", "በልቼ", "በልቻለሁ", "በልቷል"], ["ተዘጋጀ", "ተዘጋጅቼ", "ተዘጋጅቻለሁ", "ተዘጋጅቷል"], ["ተመለሰ", "ተመልሼ", "ተመልሻለሁ", "ተመልሷል"], ["ሄደ", "ሄጄ", "ሄጃለሁ", "ሄዷል"], ["አመጣ", "አምጥቼ", "አምጥቻለሁ", "አምጥቷል"], ["ደረሰ", "ደርሼ", "ደርሻለሁ", "ደርሷል"], ["አለቀ", "አልቄ", "አልቻለሁ", "አልቋል"], ["መጣ", "መጥቼ", "መጥቻለሁ", "መጥቷል"], ["ቁጭ አለ", "ቁጭ ብዬ", "ቁጭ ብያለሁ", "ቁጭ ብሏል"], ["ቆመ", "ቆሜ", "ቆሜያለሁ", "ቆሟል"]] },
        examples: [
          { am: "ጨርሰሃል? አዎ፤ ጨርሻለሁ፡፡", en: "Have you finished? Yes, I have.", source: "PDF L10 ረ.1" },
          { am: "ምሳ በልተሃል? አዎ፤ በልቻለሁ፡፡", en: "Have you had lunch? Yes, I have.", source: "PDF L10 ረ.2" },
          { am: "ሰዓት ደርሷል? አዎ፤ ሰዓት ደርሷል፡፡", en: "Is it time? Yes, it is.", source: "PDF L10 ረ.4" },
          { am: "ስኳር አልቋል? አዎ፤ አልቋል፡፡", en: "Has the sugar run out? Yes, it has.", source: "PDF L10 ረ.5" },
          { am: "እንግዶች መጥተዋል፡፡", en: "The guests have arrived.", source: "PDF L10 ረ.8" },
          { am: "ስልኩ ተበላሽቷል፡፡", en: "The telephone has broken down.", source: "PDF L10 ረ.9" },
          { am: "በር ላይ ቆሜያለሁ፡፡", en: "I am standing at the door.", source: "PDF L10 ረ.15" }
        ],
        manualRef: true,
        practice: [
          { id: "l10-g2-1", type: "mcq", prompt: "What is added to the gerund to make the present perfect?", options: ["-ም", "-አል", "-ነበር", "-ና"], answer: 1, explanation: "ጨርሼ + አለሁ = ጨርሻለሁ.", source: "PDF L10 ረ.1" },
          { id: "l10-g2-2", type: "mcq", prompt: "ደርሷል means…", options: ["it will arrive", "it arrived", "it has arrived, it is ready", "it did not arrive"], answer: 2, explanation: "Present perfect: the arriving is done and it matters now.", source: "PDF L10 ረ.4" },
          { id: "l10-g2-3", type: "type", prompt: "Answer “ጨርሰሻል?” with “Yes, I have finished” (PDF exercise ረ.1).", answer: "አዎ፤ ጨርሻለሁ።", accept: ["አዎ፤ ጨርሻለሁ", "ጨርሻለሁ።"], answerTr: "awo, cherishalehu", explanation: "The -አለሁ ending for “I”.", source: "PDF L10 ረ.1" },
          { id: "l10-g2-4", type: "type", prompt: "Answer “ተዘጋጅተሻል?” with “Yes, I am ready” (PDF exercise ረ.3).", answer: "አዎ፤ ተዘጋጅቻለሁ።", accept: ["አዎ፤ ተዘጋጅቻለሁ", "ተዘጋጅቻለሁ።"], answerTr: "awo, tezegajichalehu", explanation: "Amharic treats being ready as something you have done.", source: "PDF L10 ረ.3" },
          { id: "l10-g2-5", type: "type", prompt: "Answer “ሄደሻል?” with “Yes, I have gone” (PDF exercise ረ.10).", answer: "አዎ፤ ሄጃለሁ።", accept: ["አዎ፤ ሄጃለሁ", "ሄጃለሁ።"], answerTr: "awo, hiejalehu", explanation: "ሄጄ + አለሁ = ሄጃለሁ.", source: "PDF L10 ረ.10" },
          { id: "l10-g2-6", type: "fillBlanks", prompt: "Fill in the present perfect (PDF exercise ረ).", text: "ዝናብ ___። (has come) · ስኳር ___። (has run out) · ስልኩ ___። (has broken down)", answer: ["መጥቷል", "አልቋል", "ተበላሽቷል"], explanation: "All three are third person, so all three end in -ዋል.", source: "PDF L10 ረ.5, ረ.7, ረ.9" },
          { id: "l10-g2-7", type: "fillBlanks", prompt: "Fill in the present perfect for “I” (PDF exercise ረ).", text: "ዕቃውን ___። (have brought) · እቤት ___። (have arrived) · ቁጭ ___። (am sitting)", answer: ["አምጥቻለሁ", "ደርሻለሁ", "ብያለሁ"], explanation: "ረ.11, ረ.12 and ረ.14 exactly.", source: "PDF L10 ረ.11, ረ.12, ረ.14" },
          { id: "l10-g2-8", type: "transform", prompt: "Change the past to the present perfect.", from: "ምሳ በላሁ።", instruction: "Say that you have eaten lunch.", answer: "ምሳ በልቻለሁ።", accept: ["ምሳ በልቻለሁ", "በልቻለሁ።"], answerTr: "misa belichalehu", explanation: "በላሁ (I ate) → በልቻለሁ (I have eaten).", source: "PDF L10 ረ.2" },
          { id: "l10-g2-9", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ረ.8).", from: "እንግዶች መጥተዋል፡፡", answer: "The guests have arrived.", accept: ["the guests have arrived", "The guests have come."], explanation: "-ዋል on a plural subject.", source: "PDF L10 ረ.8" },
          { id: "l10-g2-10", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ረ.13).", from: "Is lunch ready? Yes, it is.", answer: "ምሳ ደርሷል? አዎ፤ ደርሷል።", accept: ["ምሳ ደርሷል? አዎ፤ ደርሷል", "ምሳ ደርሷል? አዎ ደርሷል።"], explanation: "The same verb does “has arrived” and “is ready”.", source: "PDF L10 ረ.13" },
          { id: "l10-g2-11", type: "open", prompt: "Write six sentences about what has already happened today, using the present perfect.", modelAnswer: "ቁርስ በልቻለሁ።\nሥራዬን ጨርሻለሁ።\nወደ ገበያ ሄጃለሁ።\nዕቃውን አምጥቻለሁ።\nእቤት ደርሻለሁ።\nአሁን ቁጭ ብያለሁ።", modelAnswerEn: "I have eaten breakfast. I have finished my work. I have been to the market. I have brought the goods. I have arrived home. Now I am sitting down.", checklist: ["Six present-perfect verbs", "All ending in -አለሁ", "Each sentence ends with ።"], source: "PDF L10 ረ" }
        ]
      },
      {
        id: "l10-g3", title: { am: "ጀምሮ እና ታውቃለህ", en: "Since, and “have you ever?”" },
        explanation: "Two things the gerund and the perfect let you say.\n\n**“Since”, with ከ … ጀምሮ.** Put ከ- on the front and **ጀምሮ** after:\n\n**ከ**ትላንት **ጀምሮ** ቡና አልጠጣሁም። Since yesterday I have not drunk coffee.\n**ከ**መጣችሁ **ጀምሮ** በጣም ደስ ብሎኛል። Since you came I have been very glad.\n\nIt works with a time word (ከትላንት, ካለፈው ዓመት) or with a whole verb (ከመጣሽ, ከጀመርኩ). Notice that the Amharic verb after it stays in the past even though English switches to “have been”.\n\n**“Have you ever?”, with the gerund plus አወቀ.** Amharic asks about a lifetime's experience by putting the gerund in front of “know”:\n\nጥሬ ሥጋ **በልተህ ታውቃለህ**? Have you ever eaten raw meat?\nአይ፤ ጥሬ ሥጋ **በልቼ አላውቅም**። No, I have never eaten raw meat.\n\nWord for word it is “having eaten, do you know it?”. The gerund changes for the person, and so does አወቀ:\n\nሄደ**ህ ታውቃለህ**? (to a man) · ሄደ**ሽ ታውቂያለሽ**? (to a woman) · ሄጄ **አላውቅም**። (my answer)\n\nThat one pattern answers a great many questions a visitor gets asked.",
        table: { headers: ["Pattern", "Amharic", "English"], rows: [["since + a time", "ከትላንት ጀምሮ", "since yesterday"], ["since + a verb", "ከመጣሽ ጀምሮ", "since you came"], ["since + a year", "ካለፈው ዓመት ጀምሮ", "since last year"], ["have you ever (m.)", "በልተህ ታውቃለህ?", "have you ever eaten?"], ["have you ever (f.)", "ሄደሽ ታውቂያለሽ?", "have you ever been?"], ["I never have", "ሄጄ አላውቅም።", "I have never been."], ["I have, once", "አንድ ጊዜ በልቻለሁ።", "I have eaten it once."]] },
        examples: [
          { am: "ጥሬ ሥጋ በልተህ ታውቃለህ? አይ፤ ጥሬ ሥጋ በልቼ አላውቅም፡፡", en: "Have you ever eaten raw meat? No, I never have.", source: "PDF L10 ሠ.3" },
          { am: "ከትላንት ጀምሮ ቡና አልጠጣሁም፡፡", en: "Since yesterday I have not drunk coffee.", source: "PDF L10 ሠ.4" },
          { am: "ከመጣችሁ ጀምሮ በጣም ደስ ብሎኛል፡፡", en: "Since you came I have been very glad.", source: "PDF L10 ሠ.5" }
        ],
        practice: [
          { id: "l10-g3-1", type: "mcq", prompt: "ከትላንት ጀምሮ means…", options: ["until yesterday", "since yesterday", "yesterday morning", "the day before yesterday"], answer: 1, explanation: "ከ … ጀምሮ frames “since”.", source: "PDF L10 ሠ.4" },
          { id: "l10-g3-2", type: "mcq", prompt: "How does Amharic ask “have you ever …?”", options: ["with the past and መቼም", "with the gerund plus አወቀ", "with the present perfect alone", "with ጀምሮ"], answer: 1, explanation: "በልተህ ታውቃለህ? = having eaten, do you know it?", source: "PDF L10 ሠ.3" },
          { id: "l10-g3-3", type: "fillBlanks", prompt: "Fill in the frame for “since”.", text: "___ትላንት ___ ቡና አልጠጣሁም። · ___መጣሽ ___ ደስ ብሎኛል።", answer: ["ከ", "ጀምሮ", "ከ", "ጀምሮ"], explanation: "ከ on the front, ጀምሮ after.", source: "PDF L10 ሠ.4, ሠ.5" },
          { id: "l10-g3-4", type: "type", prompt: "Ask a woman: “Have you ever been to Lalibela?”", answer: "ላሊበላ ሄደሽ ታውቂያለሽ?", accept: ["ላሊበላ ሄደሽ ታውቂያለሽ"], answerTr: "Lalibela hiedesh tawkiyalesh", explanation: "Gerund for አንቺ, then አወቀ for አንቺ.", source: "PDF L10 ሠ.3 pattern" },
          { id: "l10-g3-5", type: "type", prompt: "Answer: “No, I have never been.”", answer: "አይ፤ ሄጄ አላውቅም።", accept: ["አይ፤ ሄጄ አላውቅም", "ሄጄ አላውቅም።"], answerTr: "ay, hiejie alawkim", explanation: "The gerund for “I”, then the negative of አወቀ.", source: "PDF L10 ሠ.3" },
          { id: "l10-g3-6", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሠ.5).", from: "ከመጣችሁ ጀምሮ በጣም ደስ ብሎኛል፡፡", answer: "Since you came I have been very glad.", accept: ["since you came i have been very glad", "I have been very happy since you came."], explanation: "The Amharic verb after ጀምሮ stays in the past.", source: "PDF L10 ሠ.5" },
          { id: "l10-g3-7", type: "translate", direction: "en-am", prompt: "Translate into Amharic: “Since last year I have been learning Amharic.”", from: "Since last year I have been learning Amharic.", answer: "ካለፈው ዓመት ጀምሮ አማርኛ እማራለሁ።", accept: ["ካለፈው ዓመት ጀምሮ አማርኛ እማራለሁ", "ካለፈው ዓመት ጀምሮ አማርኛ እየተማርኩ ነው።"], explanation: "ካለፈው = ከ + ያለፈው, “since the one that passed”.", source: "PDF L10 ሠ.4 pattern" },
          { id: "l10-g3-8", type: "open", prompt: "Write six “have you ever?” questions and answer each one for yourself.", modelAnswer: "ጥሬ ሥጋ በልተህ ታውቃለህ? — አይ፤ በልቼ አላውቅም።\nላሊበላ ሄደህ ታውቃለህ? — አይ፤ ሄጄ አላውቅም።\nቡና ቤት ገብተህ ታውቃለህ? — አዎ፤ ብዙ ጊዜ።\nእንጀራ በልተህ ታውቃለህ? — አዎ፤ በልቻለሁ።\nጥምቀት አይተህ ታውቃለህ? — አዎ፤ አይቻለሁ።\nአማርኛ ተናግረህ ታውቃለህ? — አዎ፤ ተናግሬያለሁ።", modelAnswerEn: "Have you ever eaten raw meat? No, never. Have you ever been to Lalibela? No, never. Have you ever been to a café? Yes, many times. Have you ever eaten injera? Yes, I have. Have you ever seen Timket? Yes, I have. Have you ever spoken Amharic? Yes, I have.", checklist: ["Six questions with the gerund plus ታውቃለህ", "Answers with አላውቅም or the present perfect", "Each sentence ends with ። or ?"], source: "PDF L10 ሠ.3" }
        ]
      },
      {
        id: "l10-g4", title: { am: "ሄዶ ነበር", en: "The past perfect: what had happened before" },
        explanation: "One last tense, and it is built from pieces you already have. This point is not in your PDF; it comes from the FSI course, so its practice items carry a “check with teacher” marker.\n\nPut the **third-person gerund** in front of **ነበር** and you get the **past perfect**: something had already happened before something else did.\n\nእኔ ስደርስ **ሄዶ ነበር**። By the time I arrived, he had already gone.\nምሳ **በልቼ ነበር**። I had eaten lunch.\n\nCompare the whole family, all built on the same verb:\n\n| | |\n|---|---|\n| ሄድኩ | I went |\n| ሄጃለሁ | I have gone |\n| **ሄጄ ነበር** | **I had gone** |\n| እሄዳለሁ | I go, I will go |\n| እሄድ ነበር | I used to go (Lesson 6) |\n\nSo **ነበር** is the word that pushes any of these back into the past: with the imperfect it gives “used to”, with the gerund it gives “had done”. It never changes for the person; the gerund in front of it does that.\n\nYou already met ነበር on its own for “was”: ባለፈው ሳምንት እዚህ **አልነበርኩም**። Last week I was not here.",
        table: { headers: ["Amharic", "English", "How it is built"], rows: [["ሄድኩ", "I went", "plain past (Lesson 5)"], ["ሄጃለሁ", "I have gone", "gerund + አለሁ (this lesson)"], ["ሄጄ ነበር", "I had gone", "gerund + ነበር (this point)"], ["እሄዳለሁ", "I go, I will go", "imperfect (Lesson 6)"], ["እሄድ ነበር", "I used to go", "bare imperfect + ነበር (Lesson 6)"], ["እየሄድኩ ነበር", "I was going", "progressive + ነበር"], ["ነበርኩ", "I was", "ነበረ on its own (Lesson 5)"]] },
        examples: [
          { am: "ባለፈው ሳምንት እዚህ አልነበርኩም፡፡", en: "Last week I was not here. (ነበረ on its own, from your PDF)", source: "PDF L6 ረ.1" },
          { am: "ዝናብ በመጣ ጊዜ ከዛፍ ሥር ነበርኩ፡፡", en: "When the rain came I was under a tree. (also from your PDF)", source: "PDF L5 ሐ.11" }
        ],
        practice: [
          { id: "l10-g4-1", type: "mcq", prompt: "Which one means “I had gone”?", options: ["ሄድኩ", "ሄጃለሁ", "ሄጄ ነበር", "እሄድ ነበር"], answer: 2, explanation: "Gerund plus ነበር.", source: "FSI Vol. 1" },
          { id: "l10-g4-2", type: "mcq", prompt: "እሄድ ነበር means…", options: ["I had gone", "I used to go", "I have gone", "I will go"], answer: 1, explanation: "The bare imperfect plus ነበር gives the habit, which you met in Lesson 6.", source: "FSI Vol. 1; PDF L6" },
          { id: "l10-g4-3", type: "mcq", prompt: "Does ነበር change for the person?", options: ["yes, like ነው", "no, the gerund in front of it does that", "only in the plural", "only for women"], answer: 1, explanation: "ነበር stays put; ሄጄ, ሄደህ, ሄዶ carry the person.", source: "FSI Vol. 1" },
          { id: "l10-g4-4", type: "transform", prompt: "Change the present perfect to the past perfect.", from: "ምሳ በልቻለሁ።", instruction: "Say that you had eaten lunch.", answer: "ምሳ በልቼ ነበር።", accept: ["ምሳ በልቼ ነበር"], answerTr: "misa belichie nebber", explanation: "Replace the -አለሁ with ነበር.", source: "FSI Vol. 1" },
          { id: "l10-g4-5", type: "transform", prompt: "Change the present perfect to the past perfect.", from: "ሥራዬን ጨርሻለሁ።", instruction: "Say that you had finished your work.", answer: "ሥራዬን ጨርሼ ነበር።", accept: ["ሥራዬን ጨርሼ ነበር", "ስራዬን ጨርሼ ነበር።"], answerTr: "sirayen cherishie nebber", explanation: "ጨርሻለሁ → ጨርሼ ነበር.", source: "FSI Vol. 1" },
          { id: "l10-g4-6", type: "mcq", prompt: "Which is right for “When I arrived, he had already gone”?", options: ["እኔ ስደርስ ሄደ።", "እኔ ስደርስ ሄዶ ነበር።", "እኔ ስደርስ ይሄዳል።", "እኔ ስደርስ ሄዷል።"], answer: 1, explanation: "The going happened first, so it takes the past perfect.", source: "FSI Vol. 1" },
          { id: "l10-g4-7", type: "open", prompt: "Write four sentences pairing two past events, where one had already happened before the other.", modelAnswer: "እኔ ስደርስ ማርታ ሄዳ ነበር።\nቤት ስገባ ምሳ በልተው ነበር።\nስልክ ስደውል ተኝተው ነበር።\nእንግዶች ሲመጡ ምግብ አዘጋጅቼ ነበር።", modelAnswerEn: "When I arrived, Martha had gone. When I got home, they had eaten lunch. When I telephoned, they had gone to bed. When the guests came, I had prepared the food.", checklist: ["Four sentences", "Each has a gerund plus ነበር", "ነበር never changes"], source: "FSI Vol. 1" }
        ]
      }
    ],
    synthesis: { id: "l10-synth", type: "open", prompt: "Synthesis: tell the story of your year in 10 to 12 lines. Chain at least four pairs of actions with gerunds, use at least four present perfects, one ከ … ጀምሮ, one “have you ever” with አላውቅም, and one past perfect with ነበር.", modelAnswer: "ባለፈው ዓመት ወደ ኢትዮጵያ መጥቼ አማርኛ መማር ጀመርኩ።\nቦሌ ደርሼ ማርታን አገኘሁ።\nታክሲ ይዘን ወደ ፒያሳ ሄድን።\nቡና ጠጥተን ፊደል ተማርኩ።\nካለፈው ዓመት ጀምሮ በየቀኑ አጠናለሁ።\nአሁን አሥር ትምህርት ጨርሻለሁ።\nብዙ መጽሐፍ አንብቤያለሁ።\nብዙ ጓደኛ አግኝቻለሁ።\nወደ ላንጋኖ ሄጃለሁ።\nግን ላሊበላ ሄጄ አላውቅም።\nወደዚህ ስመጣ ምንም አላውቅም ነበር።\nአሁን ግን አማርኛ ትንሽ ትንሽ እናገራለሁ።", modelAnswerEn: "Last year I came to Ethiopia and started learning Amharic. I arrived at Bole and met Martha. We took a taxi and went to Piassa. We drank coffee and I learned the fidel. Since last year I study every day. Now I have finished ten lessons. I have read many books. I have made many friends. I have been to Langano. But I have never been to Lalibela. When I came here I knew nothing. But now I speak a little Amharic.", checklist: ["Four pairs of actions chained with gerunds", "Four present perfects ending in -አለሁ", "One ከ … ጀምሮ", "One “never” with the gerund plus አላውቅም", "One past perfect with ነበር", "Each sentence ends with ።"], source: "PDF L10 ለ, ሠ, ረ" }
  };

  // ================= TOGETHER =================
  L.sections.together = {
    deck: deckOf("together"),
    writing: { id: "l10-together-w", type: "open", prompt: "Guided writing: a letter home at the end of a year abroad.\n\n**Plan:** 1. Greeting. 2. How long you have been there (ከ … ጀምሮ). 3. Four things you have done, in the present perfect. 4. Two pairs of actions chained with gerunds. 5. One thing you have never done. 6. What you will do next. 7. Closing.", modelAnswer: "ሰላም!\nካለፈው ዓመት ጀምሮ በአዲስ አበባ ነኝ።\nአማርኛ ተምሬያለሁ። ፊደል አውቄያለሁ።\nብዙ ጓደኛ አግኝቻለሁ። ወደ ላንጋኖ ሄጃለሁ።\nባለፈው ወር መርካቶ ሄጄ ልብስ ገዛሁ።\nየአበበን ሠርግ አይቼ በጣም ደስ ብሎኛል።\nግን ላሊበላ ሄጄ አላውቅም።\nበሚቀጥለው ዓመት ላሊበላ እሄዳለሁ።\nይኸው ነው። አመሰግናለሁ።", modelAnswerEn: "Hello! Since last year I have been in Addis Ababa. I have learned Amharic. I have got to know the fidel. I have made many friends. I have been to Langano. Last month I went to Merkato and bought clothes. I saw Abebe's wedding and was very glad. But I have never been to Lalibela. Next year I will go to Lalibela. That is all. Thank you.", checklist: ["Opened with a greeting", "One ከ … ጀምሮ", "Four present perfects", "Two gerund chains", "One “never” with አላውቅም", "One future plan", "Closed with ይኸው ነው and አመሰግናለሁ"], source: "PDF L10 ለ, ሠ, ረ" },
    speaking: { id: "l10-together-s", type: "tutorCard", title: "Your story, start to finish", task: "Speaking preparation for a teacher or friend. This is the last tutor card in the course, so make it a long one. Part 1: tell the story of your whole year of learning Amharic, from the first lesson to this one, in at least fifteen sentences, chaining actions with gerunds. Part 2: your partner asks you fifteen “have you ever …?” questions and you answer each with a present perfect or with አላውቅም. Part 3: say what you will do next, and what you had thought at the start that turned out to be wrong.", phrases: [{ am: "ካለፈው ዓመት ጀምሮ …", en: "Since last year …" }, { am: "… ሄጄ … በልቼ …", en: "I went …, ate … " }, { am: "… ጨርሻለሁ። / ተምሬያለሁ። / አግኝቻለሁ።", en: "I have finished / learned / found." }, { am: "… ሄደሽ ታውቂያለሽ?", en: "Have you ever been to …?" }, { am: "አይ፤ … አላውቅም።", en: "No, I never have." }, { am: "ወደዚህ ስመጣ … ነበር።", en: "When I came here, … had been the case." }, { am: "በሚቀጥለው ዓመት …", en: "Next year …" }, { am: "ብዙ ተምሬያለሁ፤ ግን ገና ብዙ አላውቅም።", en: "I have learned a lot, but I still do not know much." }], modelAnswers: [{ am: "ባለፈው ዓመት ቦሌ ደርሼ ማርታን አገኘሁ። ታክሲ ይዘን ወደ ፒያሳ ሄድን። ቡና ጠጥተን ፊደል ተማርኩ። ካለፈው ዓመት ጀምሮ በየቀኑ አጠናለሁ።", en: "Last year I arrived at Bole and met Martha. We took a taxi and went to Piassa. We drank coffee and I learned the fidel. Since last year I study every day." }, { am: "አሥር ትምህርት ጨርሻለሁ። ብዙ ጓደኛ አግኝቻለሁ። ግን ላሊበላ ሄጄ አላውቅም። በሚቀጥለው ዓመት እሄዳለሁ።", en: "I have finished ten lessons. I have made many friends. But I have never been to Lalibela. Next year I will go." }], source: "PDF L10 ለ, ሠ, ረ" }
  };

  window.LESSONS.push(L);
})();
