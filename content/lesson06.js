/* Lesson 6 – ትምህርት ስድስት. Source: PDF pages 15–17 unless stated. See docs/data-format.md. */
window.LESSONS = window.LESSONS || [];
(function () {
  let n = 0;
  function w(am, tr, en, pos, set, section, exAm, exEn, source, extra) {
    n++;
    return Object.assign({ id: "v-l06-" + String(n).padStart(3, "0"), am, tr, en, pos, set, section, example: exAm ? { am: exAm, en: exEn } : undefined, source: source || "PDF L6 p.15", accept: [], acceptTr: [], needsReview: false }, extra || {});
  }
  const V = [
    // ===== vocabulary deck: how often, and when =====
    w("ነገ", "nege", "tomorrow", "adv", "How often", "vocabulary", "ነገ ገበያ እሄዳለሁ።", "Tomorrow I will go to the market.", "PDF L6 p.15; ለ.1"),
    w("ከነገ ወዲያ", "kenege wediya", "the day after tomorrow", "expr", "How often", "vocabulary", "ከነገ ወዲያ ፒያሳ እንገናኛለን።", "The day after tomorrow we will meet at Piassa.", "PDF L6 p.15; ሠ.14"),
    w("ሁልጊዜ", "hulgizie", "always", "adv", "How often", "vocabulary", "ሁልጊዜ ከቁርስ በፊት እጸልያለሁ።", "I always pray before breakfast.", "PDF L6 p.15; ለ.16"),
    w("ብዙውን ጊዜ", "bizuwin gizie", "most of the time", "expr", "How often", "vocabulary", "ብዙውን ጊዜ ቁርስ ምን ትበላለህ?", "What do you usually eat for breakfast?", "PDF L6 p.15; መ.2"),
    w("አብዛኛውን ጊዜ", "abzagnawin gizie", "usually, for the most part", "expr", "How often", "vocabulary", "አብዛኛውን ጊዜ ከሰዓት በኋላ አማርኛ አጠናለሁ።", "I usually study Amharic in the afternoon.", "PDF L6 p.15; ለ.7"),
    w("አንዳንድ ጊዜ", "andand gizie", "sometimes", "expr", "How often", "vocabulary", "አንዳንድ ጊዜ ምሳ እቤት እበላለሁ።", "Sometimes I eat lunch at home.", "PDF L6 p.15; ረ.9"),
    w("አልፎ አልፎ", "alfo alfo", "now and then, occasionally", "expr", "How often", "vocabulary", "አልፎ አልፎ ሲኒማ ቤት እገባለሁ።", "Now and then I go to the cinema.", "PDF L6 p.15; ሠ.34"),
    w("በየቀኑ", "beyekenu", "every day", "expr", "How often", "vocabulary", "በየቀኑ አማርኛ እንማራለን።", "Every day we learn Amharic.", "PDF L6 p.15; ረ.10"),
    w("ጠዋት ጠዋት", "tewat tewat", "every morning", "expr", "How often", "vocabulary", "ጠዋት ጠዋት ስፖርት እሠራለሁ።", "Every morning I do sport.", "PDF L6 p.15; ለ.6"),
    w("ማታ ማታ", "mata mata", "every evening", "expr", "How often", "vocabulary", "ማታ ማታ ከእራት በኋላ ጸሎት አደርጋለሁ።", "Every evening after dinner I pray.", "PDF L6 ለ.8"),
    w("ከሰዓት በኋላ", "keseat behuala", "in the afternoon", "expr", "How often", "vocabulary", "ከሰዓት በኋላ አማርኛ አጠናለሁ።", "In the afternoon I study Amharic.", "PDF L6 p.15; ለ.7"),
    w("በሚቀጥለው ሳምንት", "bemiketilew samint", "next week", "expr", "How often", "vocabulary", "ጓደኞቼ በሚቀጥለው ሳምንት ይመጣሉ።", "My friends are coming next week.", "PDF L6 p.15; ሠ.5"),
    w("ዘንድሮ", "zendro", "this year", "adv", "How often", "vocabulary", "ዘንድሮ ወደ አገሬ እሄዳለሁ።", "This year I will go to my country.", "PDF L6 p.15; ለ.12"),
    w("አምና", "amna", "last year", "adv", "How often", "vocabulary", "አምና እዚህ አልነበርኩም።", "Last year I was not here.", "PDF L6 p.15"),
    w("ወደፊት", "wedefit", "in the future", "adv", "How often", "vocabulary", "ወደፊት እንደገና እንገናኛለን።", "In the future we will meet again.", "PDF L6 p.15; ሠ.7"),
    w("በማግስቱ", "bemagistu", "the next day", "adv", "How often", "vocabulary", "በማግስቱ ተመለስኩ።", "The next day I came back.", "PDF L6 p.15"),
    w("ከሁለት ወር በኋላ", "kehulet wer behuala", "in two months' time", "expr", "How often", "vocabulary", "ከሁለት ወር በኋላ ወደ አዲስ አበባ እመለሳለሁ።", "In two months I will come back to Addis Ababa.", "PDF L6 p.15; ሠ.16"),
    w("ትርፍ ጊዜ", "tirf gizie", "free time, spare time", "expr", "How often", "vocabulary", "በትርፍ ጊዜዬ መጽሐፍ አነባለሁ።", "In my free time I read books.", "PDF L6 p.15; ሠ.36"),
    w("እረፍት", "irift", "rest; a holiday from work", "noun", "How often", "vocabulary", "ቅዳሜና እሑድ እረፍት አደርጋለሁ።", "At the weekend I rest.", "PDF L6 ሠ.4; ለ.3"),
    w("መቼ", "mechie", "when?", "adv", "How often", "vocabulary", "መቼ ትደውላለህ?", "When will you call?", "PDF L5 p.10; PDF L6 መ.18"),
    w("ምን ያህል", "min yahil", "how much, how many", "expr", "How often", "vocabulary", "በቀን ምን ያህል ውኃ ትጠጣለህ?", "How much water do you drink a day?", "PDF L6 p.15; መ.6"),
    w("የትኛው", "yetignaw", "which one (m.)", "pron", "How often", "vocabulary", "የትኛውን መጽሐፍ ትፈልጋለህ?", "Which book do you want?", "PDF L6 p.15; መ.12", { forms: [{ am: "የቱ", tr: "yetu", en: "which one (the short form)" }, { am: "የትኛዋ", tr: "yetignawa", en: "which one (f.)" }, { am: "የቷ", tr: "yetwa", en: "which one (f., short)" }], accept: ["የቱ", "የትኛዋ", "የቷ"] }),

    // ===== story deck: the journey =====
    w("ጉዞ", "guzo", "journey, trip", "noun", "Travelling", "story", "ለጉዞው ብዙ ነገር አዘጋጃለሁ።", "I will prepare many things for the trip.", "PDF L6 p.15; ለ.14"),
    w("ተጓዘ", "teguazze", "to travel", "verb", "Travelling", "story", "ከጓደኛዬ ጋር ወደ ራስ ዳሸን እጓዛለሁ።", "I will travel to Ras Dashen with my friend.", "PDF L6 p.15; ሠ.13"),
    w("ላንጋኖ", "Langano", "Langano, a lake south of Addis Ababa", "name", "Travelling", "story", "በዚህ ወር ለእረፍት ወደ ላንጋኖ እሄዳለሁ።", "This month I will go to Langano for a holiday.", "PDF L6 ሠ.3"),
    w("ራስ ዳሸን", "Ras Dashen", "Ras Dashen, the highest mountain in Ethiopia", "name", "Travelling", "story", "ወደ ራስ ዳሸን እጓዛለሁ።", "I will travel to Ras Dashen.", "PDF L6 ሠ.13", { sourceOriginal: "ራስዳሸን", accept: ["ራስዳሸን"], note: "The PDF prints it as one word (corrections log C-54)." }),
    w("ድሬዳዋ", "Dire Dawa", "Dire Dawa, a city in eastern Ethiopia", "name", "Travelling", "story", "ወደ ድሬዳዋ በምን ትሄዳለህ?", "How will you go to Dire Dawa?", "PDF L6 መ.9"),
    w("እንግዳ", "ingida", "guest, visitor", "noun", "Travelling", "story", "ነገ ሦስት እንግዶች ይመጣሉ።", "Tomorrow three guests are coming.", "PDF L6 ሠ.26, ሠ.33"),
    w("ወሬ", "were", "news, talk", "noun", "Travelling", "story", "ትልቅ ወሬ አለ።", "There is big news.", "PDF L6 p.15"),
    w("ዜና", "ziena", "the news", "noun", "Travelling", "story", "ጠዋት ዜና በራዲዮ ሰማሁ።", "In the morning I heard the news on the radio.", "PDF L6 p.15; ሐ.5"),
    w("ራዲዮ", "radiyo", "radio", "noun", "Travelling", "story", "ራዲዮ እቤት አዳምጣለሁ።", "I listen to the radio at home.", "PDF L6 p.15; ሠ.25", { sourceOriginal: "ራዲዮን", accept: ["ሬዲዮ", "ራዲዮን"], note: "The PDF prints ራዲዮን, which is the object form, ራዲዮ + -ን (corrections log C-48)." }),
    w("አዳመጠ", "adammete", "to listen", "verb", "Travelling", "story", "ጠዋት ጠዋት ራዲዮ እናዳምጣለን።", "Every morning we listen to the radio.", "PDF L6 p.15; ረ.17"),
    w("ታሪክ", "tarik", "story; history", "noun", "Travelling", "story", "ታሪኩን ለማርታ እነግራለሁ።", "I will tell Martha the story.", "PDF L6 p.15; ለ.19"),
    w("ተረት", "teret", "folk tale", "noun", "Travelling", "story", "ተረት ለልጆቹ አወራለሁ።", "I tell the children folk tales.", "PDF L6 p.15; ለ.20"),
    w("አወራ", "awerra", "to talk, to tell", "verb", "Travelling", "story", "ለልጆቹ ተረት አወራለሁ።", "I tell the children folk tales.", "PDF L6 p.15; ሠ.27"),
    w("ነገረ", "neggere", "to tell (someone something)", "verb", "Travelling", "story", "ታሪኩን ለማርታ እነግራለሁ።", "I will tell Martha the story.", "PDF L6 p.15; ለ.19"),
    w("ጸሎት", "tselot", "prayer", "noun", "Travelling", "story", "ከቁርስ በፊት ጸሎት አደርጋለሁ።", "Before breakfast I pray.", "PDF L6 p.15; ረ.11", { accept: ["ፀሎት"] }),
    w("ሲኒማ ቤት", "sinima biet", "cinema", "noun", "Travelling", "story", "አልፎ አልፎ ሲኒማ ቤት እገባለሁ።", "Now and then I go to the cinema.", "PDF L6 ሠ.34"),
    w("እግር ኳስ", "igir kuas", "football", "noun", "Travelling", "story", "ተማሪዎቹ እግር ኳስ ይጫወታሉ።", "The students play football.", "PDF L6 ሠ.18"),
    w("ስፖርት", "sport", "sport, exercise", "noun", "Travelling", "story", "ጠዋት ጠዋት ስፖርት እሠራለሁ።", "Every morning I do sport.", "PDF L6 ለ.6"),
    w("ሱቅ", "suk", "shop", "noun", "Travelling", "story", "በዚህ ወር አዲስ ሱቅ እከፍታለሁ።", "This month I will open a new shop.", "PDF L6 ለ.13"),

    // ===== culture deck: the holidays =====
    w("በዓል", "beal", "holiday, feast day", "noun", "Holidays", "culture", "ጥምቀት ትልቅ በዓል ነው።", "Timket is a great feast.", "FSI Vol. 1 (not in the learner's files)"),
    w("አዲስ ዓመት", "addis amet", "New Year (Enkutatash, 11 September)", "expr", "Holidays", "culture", "አዲስ ዓመት መስከረም አንድ ነው።", "New Year is on the first of Meskerem.", "PDF L6 p.15"),
    w("መስቀል", "Meskel", "Meskel, the feast of the Finding of the True Cross (27 September)", "name", "Holidays", "culture", "መስቀል በመስከረም ነው።", "Meskel is in Meskerem.", "PDF L6 p.15"),
    w("ገና", "Gena", "Christmas (7 January); also “not yet”", "name", "Holidays", "culture", "ለገና ምን ትለብሳለህ?", "What will you wear for Christmas?", "PDF L6 p.15; መ.10"),
    w("ጥምቀት", "Timket", "Timket, Epiphany (19 January)", "name", "Holidays", "culture", "ለጥምቀት ሁላችንም ያበሻ ልብስ እንለብሳለን።", "For Timket we all wear traditional clothes.", "PDF L6 p.15; ረ.15"),
    w("ፋሲካ", "Fasika", "Easter", "name", "Holidays", "culture", "የፋሲካ ዕለት ምን ትበላለህ?", "What will you eat on Easter day?", "PDF L6 p.15; መ.11"),
    w("ቡሄ", "Buhe", "Buhe, the August festival of bread and bonfires", "name", "Holidays", "culture", "ቡሄ በነሐሴ ነው።", "Buhe is in Nehase.", "PDF L6 p.15"),
    w("ጾመ", "tsome", "to fast", "verb", "Holidays", "culture", "ትጾማለህ?", "Do you fast?", "PDF L5 p.9; PDF L6 መ.14", { accept: ["ጦመ"] }),
    w("ጾም", "tsom", "a fast, a fasting season", "noun", "Holidays", "culture", "ከፋሲካ በፊት ትልቅ ጾም አለ።", "There is a great fast before Easter.", "Built on ጾመ (PDF L5 p.9); FSI Vol. 1"),
    w("የአበሻ ልብስ", "ye-abesha libs", "traditional Ethiopian dress", "expr", "Holidays", "culture", "ለጥምቀት ያበሻ ልብስ እንለብሳለን።", "For Timket we wear traditional dress.", "PDF L6 ለ.2; ረ.15", { accept: ["ያበሻ ልብስ"] }),
    w("ታቦት", "tabot", "tabot, the replica of the Ark carried in procession at Timket", "noun", "Holidays", "culture", "ታቦቱ ወደ ውኃ ይሄዳል።", "The tabot goes to the water.", "FSI Vol. 1 (not in the learner's files); see the Sources"),
    w("ቤተክርስቲያን", "betekiristiyan", "church", "noun", "Holidays", "culture", "ለገና ወደ ቤተክርስቲያን እሄዳለሁ።", "For Christmas I go to church.", "PDF L4 p.7; PDF L5 ሐ.13", { accept: ["ቤተ ክርስቲያን"] }),
    w("እንጀራ", "injera", "injera, the flat sourdough bread", "noun", "Holidays", "culture", "ብዙውን ጊዜ እንጀራ እበላለሁ።", "Most of the time I eat injera.", "PDF L6 ለ.10"),
    w("ዕለት", "ilet", "day (of an event)", "noun", "Holidays", "culture", "የፋሲካ ዕለት።", "Easter day.", "PDF L6 መ.11; PDF L8 ሀ.6"),

    // ===== grammar deck: the verbs you will use =====
    w("ሄደ", "hiede", "to go", "verb", "Doing and going", "grammar", "ነገ ገበያ እሄዳለሁ።", "Tomorrow I will go to the market.", "VB line 71; PDF L6 ለ.1"),
    w("መጣ", "metta", "to come", "verb", "Doing and going", "grammar", "ነገ በስንት ሰዓት ትመጣለህ?", "What time will you come tomorrow?", "VB line 17; PDF L6 መ.7"),
    w("በላ", "bella", "to eat", "verb", "Doing and going", "grammar", "ብዙውን ጊዜ እንጀራ እበላለሁ።", "Most of the time I eat injera.", "VB line 15; PDF L6 ለ.10"),
    w("ጠጣ", "tetta", "to drink", "verb", "Doing and going", "grammar", "ከምሳ በኋላ ቡና እጠጣለሁ።", "After lunch I drink coffee.", "VB line 4; PDF L6 ለ.11"),
    w("ገዛ", "gezza", "to buy", "verb", "Doing and going", "grammar", "ከገበያ ምን ትገዛለህ?", "What will you buy at the market?", "VB line 56; PDF L6 መ.3"),
    w("አደረገ", "aderrege", "to do, to make", "verb", "Doing and going", "grammar", "ቅዳሜና እሑድ ምን ታደርጋለህ?", "What do you do at the weekend?", "VB line 145; PDF L6 መ.4"),
    w("ተመለሰ", "temellese", "to come back", "verb", "Doing and going", "grammar", "በስንት ሰዓት ትመለሳለህ?", "What time will you come back?", "VB line 139; PDF L6 መ.13"),
    w("ጀመረ", "jemmere", "to begin", "verb", "Doing and going", "grammar", "ትምህርት በሦስት ሰዓት ተኩል እጀምራለሁ።", "I start class at half past three.", "VB line 107; PDF L6 ለ.5"),
    w("ጨረሰ", "cherrese", "to finish", "verb", "Doing and going", "grammar", "ከባዱን ሥራዬን ዘንድሮ እጨርሳለሁ።", "I will finish my hard work this year.", "VB line 108; PDF L6 ለ.15"),
    w("ከፈተ", "keffete", "to open", "verb", "Doing and going", "grammar", "በዚህ ወር አዲስ ሱቅ እከፍታለሁ።", "This month I will open a new shop.", "PDF L5 p.9; PDF L6 ለ.13"),
    w("ለበሰ", "lebbese", "to wear, to put on", "verb", "Doing and going", "grammar", "ለፋሲካ አዲስ ልብስ እለብሳለሁ።", "For Easter I will wear new clothes.", "VB line 119; PDF L6 ሠ.38", { sourceOriginal: "ለበስ", note: "PDF Lesson 5 page 9 prints ለበስ once; the dictionary form is ለበሰ (corrections log C-40)." }),
    w("አጠና", "atenna", "to study", "verb", "Doing and going", "grammar", "አብዛኛውን ጊዜ አማርኛ አጠናለሁ።", "I usually study Amharic.", "VB line 26; PDF L6 ለ.7"),
    w("ተማረ", "temmare", "to learn", "verb", "Doing and going", "grammar", "በየቀኑ አማርኛ እንማራለን።", "Every day we learn Amharic.", "VB line 131; PDF L6 ረ.10"),
    w("ተናገረ", "tenaggere", "to speak", "verb", "Doing and going", "grammar", "አማርኛ ትንሽ ትንሽ እናገራለሁ።", "I speak a little Amharic.", "VB line 133; PDF L6 ለ.18"),
    w("ኖረ", "nore", "to live", "verb", "Doing and going", "grammar", "የት ትኖራለህ?", "Where do you live?", "VB line 85; PDF L6 መ.1"),
    w("ጸለየ", "tseleye", "to pray", "verb", "Doing and going", "grammar", "ሁልጊዜ ከቁርስ በፊት እጸልያለሁ።", "I always pray before breakfast.", "VB line 105; PDF L6 ለ.16"),
    w("ተጫወተ", "techawwete", "to play", "verb", "Doing and going", "grammar", "ተማሪዎቹ እግር ኳስ ይጫወታሉ።", "The students play football.", "VB line 132; PDF L6 ሠ.18"),
    w("ተገናኘ", "tegenagnne", "to meet each other", "verb", "Doing and going", "grammar", "ከነገ ወዲያ ፒያሳ እንገናኛለን።", "The day after tomorrow we will meet at Piassa.", "VB line 36; PDF L6 ሠ.14"),
    w("አዘጋጀ", "azegajje", "to prepare", "verb", "Doing and going", "grammar", "ለጉዞው ብዙ ነገር አዘጋጃለሁ።", "I will prepare many things for the trip.", "VB line 34; PDF L6 ለ.14"),
    w("ወሰደ", "wessede", "to take; to take time", "verb", "Doing and going", "grammar", "አዲሱ ሥራ ሦስት ቀን ይወስዳል።", "The new work takes three days.", "VB line 116; PDF L6 ሠ.8"),
    w("ሸጠ", "shete", "to sell", "verb", "Doing and going", "grammar", "ጫማውን በስንት ብር ትሸጣለህ?", "For how much will you sell the shoes?", "VB line 72; PDF L6 መ.19"),
    w("ደወለ", "dewwele", "to telephone", "verb", "Doing and going", "grammar", "መቼ ትደውላለህ?", "When will you call?", "VB line 113; PDF L6 መ.18"),
    w("አነበበ", "anebbebe", "to read", "verb", "Doing and going", "grammar", "በትርፍ ጊዜዬ መጽሐፍ አነባለሁ።", "In my free time I read books.", "VB line 142; PDF L6 ሠ.36"),
    w("ዘነበ", "zennebe", "to rain", "verb", "Doing and going", "grammar", "በጣም እየዘነበ ነው።", "It is raining hard.", "PDF L6 p.15; ረ.6"),
    w("ፈለገ", "fellege", "to want, to look for", "verb", "Doing and going", "grammar", "የትኛውን መጽሐፍ ትፈልጋለህ?", "Which book do you want?", "PDF L6 p.15; መ.12"),
    w("ሮጠ", "rote", "to run", "verb", "Doing and going", "grammar", "በየቀኑ እሮጣለሁ።", "I run every day.", "PDF L6 p.15"),
    w("አዘነ", "azzene", "to be sad", "verb", "Doing and going", "grammar", "አዘንኩ።", "I was sad.", "PDF L6 p.15"),
    w("ተቈጣ", "tekotta", "to be angry, to scold", "verb", "Doing and going", "grammar", "አባቴ ተቈጣ።", "My father was angry.", "PDF L6 p.15", { accept: ["ተቆጣ"] }),
    w("ሳመ", "same", "to kiss", "verb", "Doing and going", "grammar", "እናቴ ሳመችኝ።", "My mother kissed me.", "PDF L6 p.15"),
    w("ወደቀ", "weddeke", "to fall", "verb", "Doing and going", "grammar", "ልጁ ወደቀ።", "The child fell.", "VB line 122; PDF L6 p.15"),
    w("ዘፈነ", "zeffene", "to sing", "verb", "Doing and going", "grammar", "ልጆቹ ዘፈኑ።", "The children sang.", "VB line 118; PDF L6 p.15"),

    // ===== together deck: making plans =====
    w("ጅማ", "Jimma", "Jimma, a town in the coffee country", "name", "Making plans", "together", "ጅማ አየሩ ይሞቃል።", "In Jimma the weather is warm.", "PDF L4 ሠ.12"),
    w("አካባቢ", "akababi", "area, neighbourhood, around", "noun", "Making plans", "together", "አምስት ዓመት መርካቶ አካባቢ ኖርኩ።", "I lived around Merkato for five years.", "PDF L6 ሐ.3"),
    w("አቶ", "Ato", "Mr (before a man's given name)", "noun", "Making plans", "together", "ትልቁን መጽሐፍ ከአቶ አለሙ ገዛሁ።", "I bought the big book from Ato Alemu.", "PDF L6 ሐ.4"),
    w("ጃፓንኛ", "Japanigna", "Japanese (the language)", "name", "Making plans", "together", "ጃፓንኛ አልችልም።", "I cannot speak Japanese.", "PDF L6 ረ.19"),
    w("አማርኛ", "amarigna", "Amharic", "name", "Making plans", "together", "አማርኛ ትንሽ ትንሽ እናገራለሁ።", "I speak a little Amharic.", "PDF L6 ለ.18; ረ.12"),
    w("ሁላችንም", "hulachinim", "all of us", "pron", "Making plans", "together", "ለጥምቀት ሁላችንም ያበሻ ልብስ እንለብሳለን።", "For Timket all of us wear traditional dress.", "PDF L6 ረ.15"),
    w("እንደገና", "indegena", "again", "adv", "Making plans", "together", "ወደፊት እንደገና እንገናኛለን።", "In the future we will meet again.", "PDF L6 ሠ.7"),
    w("ቶሎ", "tolo", "quickly, soon", "adv", "Making plans", "together", "ዛሬ ቶሎ እንጨርሳለን።", "Today we will finish quickly.", "PDF L5 p.10; PDF L6 ሠ"),
    w("ብዙ", "bizu", "many, much", "adj", "Making plans", "together", "ዘንድሮ ሥራ ይበዛል።", "This year there is a lot of work.", "PDF L6 ሠ.35"),
    w("ግን", "gin", "but", "conj", "Making plans", "together", "እሄዳለሁ፤ ግን ቶሎ እመለሳለሁ።", "I will go, but I will come back soon.", "PDF L5 p.10; VB line 201"),
    w("ስለዚህ", "silezih", "therefore, so", "conj", "Making plans", "together", "ስብሰባው አለቀ፤ ስለዚህ ወደ ቤት እሄዳለሁ።", "The meeting is over, so I am going home.", "PDF L5 p.9; PDF L6 ረ.24"),
    w("ወጣ ገባ", "wetta gebba", "coming and going, comings and goings", "expr", "Making plans", "together", "በበዓሉ ብዙ ወጣ ገባ አለ።", "At the festival there is a lot of coming and going.", "PDF L6 p.15", { sourceOriginal: "ወጣገባ", accept: ["ወጣገባ"], note: "Printed as one word, ወጣገባ, in the PDF word list without a gloss. Built from ወጣ “went out” and ገባ “went in” (corrections log C-49)." })
  ];
  const id = am => { const v = V.find(x => x.am === am); if (!v) throw new Error("no vocab " + am); return v.id; };
  const ids = (...ams) => ams.map(id);
  const deckOf = s => V.filter(v => v.section === s).map(v => v.id);

  const L = {
    id: "lesson06", number: 6, titleAm: "ትምህርት ስድስት", titleEn: "Lesson 6", subtitleEn: "What I do and what I will do: the present and future",
    theme: { en: "Vacations and holidays", am: "እረፍት እና በዓል" },
    sectionThemes: {
      vocabulary: { en: "How often, and when", am: "ስንት ጊዜ እና መቼ" },
      story: { en: "Planning Timket and a trip to Langano", am: "የጥምቀት እና የላንጋኖ ዕቅድ" },
      culture: { en: "The holidays and the fasts", am: "በዓላት እና ጾም" },
      grammar: { en: "Saying what you do and will do", am: "የማደርገውን መናገር" },
      together: { en: "Making plans", am: "ዕቅድ ማውጣት" }
    },
    goals: [
      { am: "በየቀኑ የማደርገውን መናገር እችላለሁ።", en: "I can say what I do every day." },
      { am: "ነገ የማደርገውን መናገር እችላለሁ።", en: "I can say what I will do tomorrow." },
      { am: "የማላደርገውን መናገር እችላለሁ።", en: "I can say what I do not do and will not do." },
      { am: "ስለ በዓላት መናገር እችላለሁ።", en: "I can talk about the Ethiopian holidays and what people do at them." },
      { am: "ዕቅድ ማውጣት እችላለሁ።", en: "I can make a plan with someone: when, where and how." }
    ],
    warmup: [
      { am: "ብዙውን ጊዜ ቁርስ ምን ትበያለሽ?", en: "What do you usually eat for breakfast?" },
      { am: "ቅዳሜና እሑድ ምን ታደርጊያለሽ?", en: "What do you do at the weekend?" },
      { am: "ዘንድሮ ወዴት ትሄጃለሽ?", en: "Where will you go this year?" }
    ],
    vocab: V,
    // Words used in this lesson that are not Lesson 6 vocabulary. See the note in content/lesson01.js.
    // The imperfect forms below are all attested in the PDF exercises named in each grammar point.
    allowWords: [
      // imperfect forms drilled in this lesson, from PDF ለ, መ, ሠ and ረ
      "እሄዳለሁ", "ትሄዳለህ", "ትሄጃለሽ", "ትሄጂ", "ይሄዳል", "ትሄዳለች", "እንሄዳለን", "ትሄዳላችሁ", "ይሄዳሉ", "አንሄድም", "ትሄዳለሽ",
      "እመጣለሁ", "ትመጣለህ", "ይመጣል", "ትመጣለች", "እንመጣለን", "ይመጣሉ", "ትመጣላችሁ",
      "እበላለሁ", "ትበላለህ", "ትበያለሽ", "ይበላል", "እንበላለን", "እጠጣለሁ", "ትጠጣለህ", "ትጠጣለች", "እገዛለሁ", "ትገዛለህ", "ትገዣለሽ",
      "አደርጋለሁ", "ታደርጋለህ", "ታደርጊያለሽ", "ያደርጋሉ", "ታደርጋላችሁ", "እመለሳለሁ", "ትመለሳለህ", "እንመለሳለን", "ትመለሳለች",
      "እጀምራለሁ", "ትጀምራለህ", "እጨርሳለሁ", "እንጨርሳለን", "ትጨርሳለህ", "እከፍታለሁ", "እለብሳለሁ", "ትለብሳለህ", "እንለብሳለን",
      "አጠናለሁ", "እንማራለን", "ትማራለህ", "እናገራለሁ", "ትኖራለህ", "ትኖሪያለሽ", "እጸልያለሁ", "ይጫወታሉ", "ትጫወታላችሁ",
      "እንገናኛለን", "ይገናኛሉ", "አዘጋጃለሁ", "ታዘጋጃለች", "ይወስዳል", "ትወስዳለች", "ትሸጣለህ", "ትደውላለህ", "አነባለሁ", "ታነቢያለሽ",
      "አዳምጣለሁ", "እናዳምጣለን", "አወራለሁ", "እነግራለሁ", "እጓዛለሁ", "ይዘገያል", "ያድጋል", "ይበዛል", "እሠራለሁ", "እሮጣለሁ",
      "እገባለሁ", "አስቀምጣለሁ", "ታስቀምጣለህ", "ታመጣለህ", "ትፈልጋለህ", "ትጾማለህ", "ትበላለሽ", "እናገራለን", "ይመስላል",
      // negatives of the imperfect
      "አልሄድም", "አንሄድም", "አልችልም", "አልወድም", "አልፈልግም", "አልሰማሁም", "አላየሁም", "አላውቅም", "አልነበርኩም",
      // subordinate clauses from PDF ረ.20–32
      "እንዳለች", "እንዳልሽ", "እንዳለ", "እንዳልኩ", "ስለመጣችሁ", "ስላለቀ", "ስለጨረስኩ", "ከመጣሽ", "ከመጣችሁ", "ካልዘነበ",
      "ከደከመኝ", "ከጨረስኩ", "ደስ", "ይለኛል", "ብሎኛል", "እንደሚሄድ", "ነበር", "ይሄድ", "ይበላ", "ትሄድ",
      // progressive forms carried over from Lesson 5
      "እየዘነበ", "እየመጣሁ", "እየመጣሽ", "እየለመድን", "እያደረጋችሁ", "እየጠጣህ", "እየሄድኩ", "እየመጣን", "እየበሉ", "እያፈላሁ",
      // past forms carried over from Lesson 5, used in the ሐ exercise
      "ገዛሁ", "ሄድኩ", "ኖርኩ", "ሰማሁ", "ሠራሁ", "አመጣሁ", "አጸዳሁ", "አስቀመጥኩ", "አልሄድኩም", "መጣች", "ተገናኘን", "አየሁ", "ደወለች",
      // words that appear in an example or a quoted exercise
      "ስብሰባው", "ስብሰባ", "ጫማውን", "ጫማ", "ታሪኩን", "ሥራዬን", "ከባዱን", "ልብስ", "ልጆቹ", "ልጁ", "ሳመችኝ", "አዘንኩ",
      "መጽሐፉን", "ጠረጴዛው", "ጠረጴዛ", "የትኛውን", "እንግዶች", "ጓደኞቼ", "ጓደኛዬ", "እናቴ", "አባቴ", "ቤቴን", "አገሬ", "ወደ",
      "ሱቅ", "ውኃ", "ቡና", "ሻይ", "እቤት", "እገበያ", "መርካቶ", "አዲስ", "ራዲዮን", "በሬዲዮን", "ሬዲዮ", "ኳስ", "ሲኒማ", "ቀን", "ወር", "ሳምንት",
      "ጠዋት", "ማታ", "ምሳ", "ቁርስ", "እራት", "ትምህርት", "ተማሪዎቹ", "እነማርታ", "ሰብለ", "ማርታ", "አበበ", "አለሙ", "ላንጋኖ",
      // goal and section labels
      "የማደርገውን", "የማላደርገውን", "ዕቅድ", "ማውጣት", "በዓላት", "ጾም", "እረፍት", "ስንት",
      // the culture reading on holidays
      "መስከረም", "ጥር", "ነሐሴ", "የካቲት", "ሚያዝያ", "ዓመት", "ዕለት", "ሁለተኛ", "አሥራ", "ዘጠኝ", "ሰባት", "ሃያ", "ሰባት",
      "ኦርቶዶክስ", "ክርስቲያን", "ሙስሊም", "ረመዳን", "ዓረፋ", "ሥጋ", "ወተት", "እንስሳት", "ምግብ", "ጴንጤቆስጤ", "ሐምሌ",
      "ይጾማሉ", "ያከብራሉ", "ይሄዳሉ", "ይለብሳሉ", "ይዘፍናሉ", "ችቦ", "እሳት", "ዳቦ", "ውኃ", "ካህናት", "ሕዝብ", "ጎዳና",
      // bare endings and stems quoted inside the grammar explanations
      "እ", "ት", "ይ", "እን", "አ", "አለሁ", "አለህ", "ያለሽ", "አል", "አለች", "አለን", "አላችሁ", "አሉ", "ም", "ካል", "ስለ", "እንደ",
      // the full imperfect and negative tables shown in grammar points 1, 2 and 4
      "ያደርጋል", "ታደርጋለች", "እናደርጋለን", "ትበላለች", "ትበላላችሁ", "ትሠራለች", "ትሰራለች", "ይጠጣሉ", "ትገዛለሽ", "አገኛለሁ",
      "አይሄድም", "አትሄድም", "አትሄጅም", "አትሄዱም", "አይሄዱም", "አልጠጣም", "አይዘገይም", "አልመጣም", "አልሮጥም", "አልጫወትም",
      "ትሄጅ", "እንሄድ", "ትሄዱ", "ይሄዱ", "እኖር", "እሮጥ", "እጫወት", "እጠጣ", "ሳለሁ", "አልመጣሁም", "አርፋለሁ",
      // verbs named in an explanation in their dictionary form
      "አወቀ", "ቻለ", "ወደደ", "ማየት", "አለቀ", "ተመለስኩ", "ይጠጣል", "አመጣለሁ", "የለኝም",
      // grammar-point titles
      "አሉታዊ", "ንዑስ", "ዓረፍተ",
      // the culture reading on holidays
      "ያበራል", "ይጸልያል", "ይወስዳሉ", "በአውሮፓ", "ደመራ", "ከተራ", "ስምንት", "ሳምንታት", "ቅቤ", "ጾማሉ",
      // the extended episode
      "ደረሰ", "ጎዳና", "ሁሉም", "መጡ", "ሄዱ", "ተመለሱ", "እንደዚህ", "በየዓመቱ", "ጎንደርና", "ጎንደር", "ዩኔስኮ", "መዘገበው",
      "ቀዘቀዘ", "ደከማት", "ብሏት", "ለበሰች", "ይዘው", "ይጨፍራሉ", "ይዘፍናሉ", "ሌሊቱን", "ካህናቱ", "ታቦቱን", "ይከተላል",
      // more imperfect forms used in exercises, model answers and the tutor card
      "ትለብሻለሽ", "እነሣለሁ", "እናነሣለን", "እናድራለን", "እማራለሁ", "ትገዛለች", "ትዋኛለች", "ታፈላለች", "አልገዛም", "እንቆያለን",
      "ካሜራ", "በዚያ", "ንግግር",
      // ሲ- "when / while" and its negative ሳይ- (grammar point 5)
      "ስሄድ", "ስትሄድ", "ስትሄጂ", "ሲሄድ", "ስንሄድ", "ስትሄዱ", "ሲሄዱ",
      "ስመጣ", "ስትመጪ", "ሲመጣ", "ስንመጣ", "ሲመጡ", "ስጠጣ", "ሲጠጣ", "ስበላ", "ሲበላ",
      "ሲዘንብ", "ስሠራ", "ሲሠራ", "ሳለሁ", "ሳለ", "ሳለች", "ስንሆን",
      "ሳይሄድ", "ሳይመጣ", "ሳይበላ", "ሳይጠጣ", "ሳልሄድ", "ሳልበላ", "ሳትሄጂ", "ሳትመጪ",
      "አየሁ", "አየሁት", "አያለሁ", "ማርታን", "ልንገርሽ", "ጠጣን", "ወጣሁ", "ይለኛል", "ኳስ", "እግር ኳስ",
      "እቆያለሁ", "ነበርኩ", "ሳይ", "ስን", "ስ", "ሲ"
    ],
    sections: {}
  };

  // ================= VOCABULARY =================
  L.sections.vocabulary = {
    deck: deckOf("vocabulary"),
    practice: [
      { id: "l06-vocab-p1", type: "oddOneOut", prompt: "Three of these mean “often”. Which one does not?", options: ["ሁልጊዜ", "ብዙውን ጊዜ", "አልፎ አልፎ", "አብዛኛውን ጊዜ"], answer: 2, explanation: "አልፎ አልፎ means now and then, which is the rarest of the four.", source: "original" },
      { id: "l06-vocab-p2", type: "oddOneOut", prompt: "Which one is not in the future?", options: ["ነገ", "ከነገ ወዲያ", "አምና", "በሚቀጥለው ሳምንት"], answer: 2, explanation: "አምና is last year. The others are tomorrow, the day after, and next week.", source: "original" },
      { id: "l06-vocab-p3", type: "oddOneOut", prompt: "Three of these are religious feasts. Which one is not?", options: ["ጥምቀት", "መስቀል", "ፋሲካ", "እረፍት"], answer: 3, explanation: "እረፍት is rest or a holiday from work, not a feast day.", source: "original" },
      { id: "l06-vocab-p4", type: "matching", prompt: "Match each expression with how often it means.", pairs: [{ left: "ሁልጊዜ", right: "always" }, { left: "ብዙውን ጊዜ", right: "most of the time" }, { left: "አንዳንድ ጊዜ", right: "sometimes" }, { left: "አልፎ አልፎ", right: "now and then" }, { left: "በየቀኑ", right: "every day" }, { left: "ጠዋት ጠዋት", right: "every morning" }, { left: "ማታ ማታ", right: "every evening" }], explanation: "Doubling a word, as in ጠዋት ጠዋት, is how Amharic says “every”.", source: "PDF L6 p.15" },
      { id: "l06-vocab-p5", type: "matching", prompt: "Match each time expression with its meaning.", pairs: [{ left: "ነገ", right: "tomorrow" }, { left: "ከነገ ወዲያ", right: "the day after tomorrow" }, { left: "ዘንድሮ", right: "this year" }, { left: "አምና", right: "last year" }, { left: "ወደፊት", right: "in the future" }, { left: "በማግስቱ", right: "the next day" }, { left: "ከሁለት ወር በኋላ", right: "in two months" }], explanation: "ወዲያ in ከነገ ወዲያ is “beyond”: beyond tomorrow.", source: "PDF L6 p.15" },
      { id: "l06-vocab-p6", type: "fillDialogue", prompt: "Complete the conversation about the week ahead.", lines: [{ speaker: "ማርታ", text: "ሽፍን፣ ___ ምን ታደርጊያለሽ?" }, { speaker: "ሽፍን", text: "___ ወደ ገበያ እሄዳለሁ። አንቺስ?" }, { speaker: "ማርታ", text: "እኔ ___ እረፍት አደርጋለሁ።" }, { speaker: "ሽፍን", text: "___ ጥምቀት ነው! ምን ትለብሻለሽ?" }, { speaker: "ማርታ", text: "___ ያበሻ ልብስ እንለብሳለን።" }], bank: ["ነገ", "ነገ", "ቅዳሜና እሑድ", "ከነገ ወዲያ", "ሁላችንም"], answer: ["ነገ", "ነገ", "ቅዳሜና እሑድ", "ከነገ ወዲያ", "ሁላችንም"], explanation: "The verbs are all imperfect, which covers both “I do” and “I will do”.", source: "original (patterns from PDF L6 ለ, መ, ረ)" },
      { id: "l06-vocab-p7", type: "fillBlanks", prompt: "Fill in the frequency word that fits the English.", text: "___ አማርኛ እንማራለን። (every day) · ___ ሲኒማ ቤት እገባለሁ። (now and then) · ___ ከቁርስ በፊት እጸልያለሁ። (always)", answer: ["በየቀኑ", "አልፎ አልፎ", "ሁልጊዜ"], explanation: "The frequency word normally comes first in the sentence.", source: "PDF L6 ረ.10, ሠ.34, ለ.16" },
      { id: "l06-vocab-p8", type: "type", mode: "en", prompt: "What does በትርፍ ጊዜዬ mean?", answer: "in my free time", accept: ["in my free time", "in my spare time", "my free time"], explanation: "ትርፍ ጊዜ is free time; -ዬ makes it “my”.", source: "PDF L6 ሠ.36" },
      { id: "l06-vocab-p9", type: "type", prompt: "Write in Amharic: “the day after tomorrow”.", answer: "ከነገ ወዲያ", answerTr: "kenege wediya", explanation: "Literally “beyond tomorrow”.", source: "PDF L6 p.15" },
      { id: "l06-vocab-p10", type: "open", prompt: "Write five sentences about your own week, each beginning with a different frequency expression.", modelAnswer: "በየቀኑ አማርኛ አጠናለሁ።\nጠዋት ጠዋት ስፖርት እሠራለሁ።\nብዙውን ጊዜ ምሳ እቤት እበላለሁ።\nአልፎ አልፎ ሲኒማ ቤት እገባለሁ።\nቅዳሜና እሑድ እረፍት አደርጋለሁ።", modelAnswerEn: "Every day I study Amharic. Every morning I do sport. Most of the time I eat lunch at home. Now and then I go to the cinema. At the weekend I rest.", checklist: ["Five different frequency expressions", "Each one at the start of its sentence", "Imperfect verbs throughout"], source: "PDF L6 ለ, ሠ" }
    ],
    communication: [
      { id: "l06-vocab-c1", type: "rolePlay", prompt: "Role-play: ማርታ is planning the Timket holiday and a trip afterwards.", partnerName: "ማርታ", meName: "ሽፍን", start: "start",
        nodes: {
          start: { partner: "ሽፍን፣ ጥምቀት በሚቀጥለው ሳምንት ነው። ምን ታደርጊያለሽ?", partnerEn: "Shifin, Timket is next week. What will you do?", choices: [{ text: "አላውቅም። አንቺ ምን ታደርጊያለሽ?", en: "I don't know. What will you do?", next: "n1" }, { text: "ወደ ቤተክርስቲያን እሄዳለሁ።", en: "I will go to church.", next: "n1" }] },
          n1: { partner: "ሁላችንም ያበሻ ልብስ እንለብሳለን። ከዚያ ወደ ጎዳና እንሄዳለን።", partnerEn: "All of us wear traditional dress. Then we go out into the street.", choices: [{ text: "ያበሻ ልብስ የለኝም። የት እገዛለሁ?", en: "I don't have traditional dress. Where can I buy it?", next: "n2" }, { text: "በጣም ጥሩ! እኔም ያበሻ ልብስ እለብሳለሁ።", en: "Very good! I will wear traditional dress too.", next: "n2" }] },
          n2: { partner: "መርካቶ ትገዢያለሽ። ከጥምቀት በኋላ ወደ ላንጋኖ እንሄዳለን። ትመጫለሽ?", partnerEn: "You can buy it in Merkato. After Timket we are going to Langano. Will you come?", choices: [{ text: "አዎ! በምን እንሄዳለን?", en: "Yes! How will we go?", next: "n3" }, { text: "ላንጋኖ ሩቅ ነው? ስንት ቀን ይወስዳል?", en: "Is Langano far? How many days does it take?", next: "n3" }] },
          n3: { partner: "በመኪና እንሄዳለን። ሁለት ቀን ይወስዳል። ምን ታመጫለሽ?", partnerEn: "We will go by car. It takes two days. What will you bring?", typed: true, model: "መጽሐፍ እና ካሜራ አመጣለሁ።", next: "n4" },
          n4: { partner: "ጥሩ። በላንጋኖ ምን ማድረግ ትፈልጊያለሽ?", partnerEn: "Good. What do you want to do at Langano?", typed: true, model: "ፎቶ አነሣለሁ፤ መጽሐፍ አነባለሁ።", next: "end" },
          end: { partner: "በጣም ጥሩ! ከነገ ወዲያ እንገናኛለን።", partnerEn: "Very good! We will meet the day after tomorrow.", end: true, note: "Run it again and take the other branch." }
        }, source: "original (patterns from PDF L6 ለ, መ, ሠ)" },
      { id: "l06-vocab-c2", type: "open", prompt: "Write-it: describe an ordinary weekday of yours, from morning to evening, in six sentences, using the present tense.", modelAnswer: "ጠዋት ጠዋት በስድስት ሰዓት እነሣለሁ።\nከቁርስ በፊት እጸልያለሁ።\nከዚያ ወደ ሥራ እሄዳለሁ።\nብዙውን ጊዜ ምሳ እቤት እበላለሁ።\nከሰዓት በኋላ አማርኛ አጠናለሁ።\nማታ ማታ ራዲዮ አዳምጣለሁ።", modelAnswerEn: "Every morning I get up at six. Before breakfast I pray. Then I go to work. Most of the time I eat lunch at home. In the afternoon I study Amharic. Every evening I listen to the radio.", checklist: ["Six sentences in the imperfect", "At least three frequency or time expressions", "The verbs end in -አለሁ", "Each sentence ends with ።"], source: "PDF L6 ለ" },
      { id: "l06-vocab-c3", type: "tutorCard", title: "Plan a trip together", task: "Speaking preparation for a teacher or friend. Together, plan a four-day trip somewhere in Ethiopia. Decide when you will go, how you will travel, how long it takes, where you will stay, what you will do each day and what each of you will bring. Every sentence must be in the imperfect. Then each of you describes the plan back, from memory.", phrases: [{ am: "መቼ እንሄዳለን?", en: "When shall we go?" }, { am: "ወደ … እንሄዳለን።", en: "We will go to …" }, { am: "በምን እንሄዳለን? — በመኪና።", en: "How will we go? — By car." }, { am: "ስንት ቀን ይወስዳል?", en: "How many days does it take?" }, { am: "የት እናድራለን?", en: "Where will we spend the night?" }, { am: "ምን ታመጫለሽ? — … አመጣለሁ።", en: "What will you bring? — I will bring …" }, { am: "በዚያ ምን እናደርጋለን?", en: "What will we do there?" }, { am: "ከሁለት ቀን በኋላ እንመለሳለን።", en: "We will come back after two days." }], modelAnswers: [{ am: "በሚቀጥለው ሳምንት ወደ ላንጋኖ እንሄዳለን። በመኪና እንሄዳለን፤ ሁለት ቀን ይወስዳል። እኔ ምግብ አመጣለሁ፤ አንቺ ውኃ ታመጫለሽ። በዚያ ፎቶ እናነሣለን።", en: "Next week we will go to Langano. We will go by car; it takes two days. I will bring food; you will bring water. There we will take photographs." }], source: "original" }
    ],
    canDo: { id: "l06-vocab-cando", type: "canDo", source: "original", statement: { am: "በየቀኑ የማደርገውን መናገር እችላለሁ።", en: "I can say what I do every day." }, task: { type: "type", prompt: "Prove it: write “Every day I study Amharic” in Amharic.", answer: "በየቀኑ አማርኛ አጠናለሁ።", accept: ["በየቀኑ አማርኛ አጠናለሁ", "በየቀኑ አማርኛ እማራለሁ።"], answerTr: "beyekenu amarigna atenalehu", explanation: "በየቀኑ at the front, then the imperfect verb at the end.", source: "PDF L6 ለ.7; ረ.10" } }
  };

  // ================= STORY =================
  L.sections.story = {
    deck: deckOf("story"),
    episode: {
      title: { am: "የጥምቀት ዕቅድ", en: "Planning for Timket" },
      previously: "Shifin has been to Abebe and Seble's wedding and now understands its five stages. She has a house in Bole, classes with Martha on Mondays and Wednesdays, and a growing circle of friends in Addis Ababa.",
      cast: ["ሽፍን", "ማርታ", "አበበ"],
      lines: [
        { speaker: "", am: "ጥር ነው። ጥምቀት በሚቀጥለው ሳምንት ነው። ሽፍን እና ማርታ ቡና ቤት ናቸው።", en: "It is Tir. Timket is next week. Shifin and Martha are in a café." },
        { speaker: "ማርታ", am: "ሽፍን፣ ጥምቀት በሚቀጥለው ሳምንት ነው። ምን ታደርጊያለሽ?", en: "Shifin, Timket is next week. What will you do?" },
        { speaker: "ሽፍን", am: "አላውቅም። ጥምቀት ምንድን ነው?", en: "I don't know. What is Timket?" },
        { speaker: "ማርታ", am: "ትልቅ በዓል ነው። ጥር አሥራ አንድ ነው። ሁላችንም ወደ ውኃ እንሄዳለን።", en: "It is a great feast. It is on the eleventh of Tir. All of us go to the water." },
        { speaker: "ሽፍን", am: "ወደ ውኃ? ለምን?", en: "To the water? Why?" },
        { speaker: "ማርታ", am: "ካህናቱ ታቦቱን ይዘው ወደ ውኃ ይሄዳሉ። ሕዝቡ ይከተላል። ሌሊቱን ሁሉ ይጸልያሉ።", en: "The priests carry the tabot to the water. The people follow. They pray all night." },
        { speaker: "ሽፍን", am: "ሌሊቱን ሁሉ? ብዙ ሰው ይመጣል?", en: "All night? Do many people come?" },
        { speaker: "ማርታ", am: "አዎ፤ በጣም ብዙ። ሁላችንም ያበሻ ልብስ እንለብሳለን። ይዘፍናሉ፤ ይጨፍራሉ።", en: "Yes, very many. All of us wear traditional dress. They sing and they dance." },
        { speaker: "ሽፍን", am: "ያበሻ ልብስ የለኝም። የት እገዛለሁ?", en: "I don't have traditional dress. Where can I buy it?" },
        { speaker: "ማርታ", am: "መርካቶ ትገዢያለሽ። አልፎ አልፎ ፒያሳም አለ። ብዙ ብር አይወስድም።", en: "You can buy it in Merkato. Now and then there is some in Piassa too. It does not cost much." },
        { speaker: "ሽፍን", am: "ጥሩ። ነገ ወደ መርካቶ እሄዳለሁ። ከዚያ ልብስ እገዛለሁ።", en: "Good. Tomorrow I will go to Merkato. Then I will buy clothes." },
        { speaker: "", am: "አበበ መጣ። እሱም ቡና ይጠጣል።", en: "Abebe came. He drinks coffee too." },
        { speaker: "አበበ", am: "ስለ ጥምቀት እያወራችሁ ነው? እኔና ሰብለ ዘንድሮ ላሊበላ እንሄዳለን።", en: "Are you talking about Timket? Seble and I are going to Lalibela this year." },
        { speaker: "ሽፍን", am: "ላሊበላ! ምን ያህል ይወስዳል?", en: "Lalibela! How long does it take?" },
        { speaker: "አበበ", am: "በአውሮፕላን ሁለት ሰዓት ይወስዳል። በመኪና ግን ሁለት ቀን ይወስዳል።", en: "By plane it takes two hours. By car, though, it takes two days." },
        { speaker: "ማርታ", am: "ላሊበላ ጥምቀት በጣም ቆንጆ ነው። ብዙ እንግዳ ይመጣል።", en: "Timket in Lalibela is very beautiful. Many visitors come." },
        { speaker: "ሽፍን", am: "ዘንድሮ አልሄድም፤ ግን ወደፊት እሄዳለሁ።", en: "I will not go this year, but in the future I will go." },
        { speaker: "ማርታ", am: "ጥሩ። ከጥምቀት በኋላ ወደ ላንጋኖ እንሄዳለን። ትመጫለሽ?", en: "Good. After Timket we are going to Langano. Will you come?" },
        { speaker: "ሽፍን", am: "አዎ! በምን እንሄዳለን?", en: "Yes! How will we go?" },
        { speaker: "ማርታ", am: "በመኪና እንሄዳለን። ላንጋኖ ከአዲስ አበባ ሩቅ አይደለም። አየሩ ይሞቃል።", en: "We will go by car. Langano is not far from Addis Ababa. The weather is warm." },
        { speaker: "አበበ", am: "በላንጋኖ ምን ታደርጋላችሁ?", en: "What will you do at Langano?" },
        { speaker: "ሽፍን", am: "እዋኛለሁ! ብዙ ፎቶ አነሣለሁ። በትርፍ ጊዜዬ መጽሐፍ አነባለሁ።", en: "I will swim! I will take many photographs. In my free time I will read a book." },
        { speaker: "ማርታ", am: "እኔ አልዋኝም። ውኃው ይቀዘቅዛል!", en: "I will not swim. The water is cold!" },
        { speaker: "ሽፍን", am: "ካልቀዘቀዘ እዋኛለሁ። ከዘነበ ግን አልዋኝም።", en: "If it is not cold I will swim. But if it rains I will not swim." },
        { speaker: "አበበ", am: "ጥር ብዙ አይዘንብም። አየሩ ደረቅ ነው።", en: "It does not rain much in Tir. The weather is dry." },
        { speaker: "ማርታ", am: "ስለዚህ ትዋኛለሽ! ሽፍን፣ ምን ታመጫለሽ?", en: "So you will swim! Shifin, what will you bring?" },
        { speaker: "ሽፍን", am: "ውኃ፣ ምግብ እና መጽሐፍ አመጣለሁ። አንቺስ?", en: "I will bring water, food and a book. And you?" },
        { speaker: "ማርታ", am: "እኔ ቡና አመጣለሁ! ጀበናዬንም አመጣለሁ።", en: "I will bring coffee! I will bring my jebena too." },
        { speaker: "ሽፍን", am: "በጣም ደስ ብሎኛል። ጥምቀት እና ላንጋኖ — ትልቅ ሳምንት ነው።", en: "I am very glad. Timket and Langano: it is a big week." },
        { speaker: "ማርታ", am: "አዎ። ከሁለት ሳምንት በኋላ እንደገና እንገናኛለን።", en: "Yes. In two weeks we will meet again." },
        { speaker: "", am: "ጥምቀት ደረሰ። ሽፍን ያበሻ ልብስ ለበሰች። ከማርታ ጋር ወደ ጎዳና ሄዱ።", en: "Timket arrived. Shifin put on traditional dress. She went out into the street with Martha." },
        { speaker: "", am: "ብዙ ሕዝብ ነበር። ካህናቱ ታቦቱን ይዘው መጡ። ሁሉም ይዘፍናሉ፤ ይጨፍራሉ።", en: "There were many people. The priests came carrying the tabot. Everyone was singing and dancing." },
        { speaker: "ሽፍን", am: "ማርታ! በጣም ብዙ ሰው ነው! ሁልጊዜ እንደዚህ ነው?", en: "Martha! There are so many people! Is it always like this?" },
        { speaker: "ማርታ", am: "አዎ፤ በየዓመቱ እንደዚህ ነው። ጎንደርና ላሊበላ ግን ይበልጣል።", en: "Yes, it is like this every year. But in Gondar and Lalibela it is even bigger." },
        { speaker: "ሽፍን", am: "ውኃው ቀዘቀዘ! ግን ደስ ብሎኛል።", en: "The water is cold! But I am glad." },
        { speaker: "ማርታ", am: "ጥምቀት ትልቅ በዓል ነው። ዩኔስኮ ዘንድሮ መዘገበው።", en: "Timket is a great feast. UNESCO registered it." },
        { speaker: "", am: "ማታ ወደ ቤት ተመለሱ። ሽፍን ደከማት፤ ግን በጣም ደስ ብሏት ነበር።", en: "In the evening they went back home. Shifin was tired, but she was very glad." },
        { speaker: "ሽፍን", am: "ነገ ወደ መርካቶ አልሄድም። አርፋለሁ! ከዚያ ላንጋኖ እንሄዳለን።", en: "Tomorrow I will not go to Merkato. I will rest! Then we will go to Langano." },
        { speaker: "ማርታ", am: "በጣም ጥሩ። ከጥምቀት በኋላ ሁላችንም እናርፋለን።", en: "Very good. After Timket we all rest." },
        { speaker: "", am: "ከሁለት ቀን በኋላ ወደ ላንጋኖ ሄዱ። አየሩ ሞቀ። ሽፍን ዋኘች።", en: "Two days later they went to Langano. The weather was warm. Shifin swam." },
        { speaker: "ማርታ", am: "ሽፍን! ውኃው አይቀዘቅዝም! እኔም እዋኛለሁ።", en: "Shifin! The water is not cold! I will swim too." },
        { speaker: "ሽፍን", am: "አየሽ? ካልቀዘቀዘ ትዋኛለሽ አልኩሽ!", en: "You see? I told you that if it was not cold you would swim!" },
        { speaker: "ማርታ", am: "ልክ ነሽ! ቡና አፈላለሁ። ጀበናዬን አመጣሁ።", en: "You are right! I will make coffee. I brought my jebena." },
        { speaker: "", am: "ማታ ቡና ጠጡ። ጥሩ ሳምንት ነበር።", en: "In the evening they drank coffee. It was a good week." }
      ],
      glossary: { "ጥር": "Tir, the fifth month of the Ethiopian year (January)", "ካህናቱ": "the priests", "ታቦቱን": "the tabot (as object)", "ይዘው": "carrying (Lesson 10)", "ሕዝቡ": "the people, the crowd", "ይከተላል": "follows", "ሌሊቱን": "all night", "ሁሉ": "all", "ይጸልያሉ": "they pray", "ይጨፍራሉ": "they dance", "ይዘፍናሉ": "they sing", "አይወስድም": "it does not take, it does not cost", "ትገዢያለሽ": "you (f.) will buy", "ፒያሳም": "Piassa too", "እሱም": "he too", "እያወራችሁ": "you (pl.) are talking", "እኔና": "I and", "ላሊበላ": "Lalibela, the town of the rock-hewn churches", "በአውሮፕላን": "by plane", "በመኪና": "by car", "እዋኛለሁ": "I will swim", "አልዋኝም": "I will not swim", "ትዋኛለሽ": "you (f.) will swim", "ካልቀዘቀዘ": "if it is not cold", "ከዘነበ": "if it rains", "አይዘንብም": "it does not rain", "አነሣለሁ": "I will take (a photo)", "ጀበናዬንም": "my jebena too", "ታመጫለሽ": "will you (f.) bring", "ትመጫለሽ": "will you (f.) come", "አላውቅም": "I do not know", "ፎቶ": "photograph", "ውኃው": "the water", "ደረቅ": "dry", "ደረሰ": "arrived", "ጎዳና": "street", "ሕዝብ": "people, a crowd", "ሁሉም": "everyone", "መጡ": "they came", "ሄዱ": "they went", "ተመለሱ": "they went back", "እንደዚህ": "like this", "በየዓመቱ": "every year", "ጎንደርና": "Gondar and", "ጎንደር": "Gondar, a city in the north", "ይበልጣል": "it is bigger, it exceeds", "ዩኔስኮ": "UNESCO", "መዘገበው": "registered it", "ቀዘቀዘ": "was cold", "ደከማት": "she was tired", "ብሏት": "she was (glad)", "አርፋለሁ": "I will rest", "ለበሰች": "she put on", "ሕዝቡ": "the people", "እናርፋለን": "we will rest", "ሞቀ": "was warm", "ዋኘች": "she swam", "አይቀዘቅዝም": "it is not cold", "እኔም": "I too", "አየሽ": "you see? (literally: did you see?)", "አልኩሽ": "I told you", "ልክ": "right, correct", "አፈላለሁ": "I will make (coffee)", "ጀበናዬን": "my jebena", "ጠጡ": "they drank" },
      newWords: ids("በዓል", "ጥምቀት", "ታቦት", "ላንጋኖ", "የአበሻ ልብስ")
    },
    expressions: [
      { group: "Asking about plans", am: "ምን ታደርጊያለሽ?", en: "What will you do?" },
      { group: "Asking about plans", am: "መቼ እንሄዳለን?", en: "When shall we go?" },
      { group: "Asking about plans", am: "በምን እንሄዳለን? — በመኪና።", en: "How will we go? — By car." },
      { group: "Asking about plans", am: "ምን ያህል ይወስዳል?", en: "How long does it take?" },
      { group: "Saying what you will do", am: "ነገ ወደ መርካቶ እሄዳለሁ።", en: "Tomorrow I will go to Merkato." },
      { group: "Saying what you will not do", am: "ዘንድሮ አልሄድም።", en: "I will not go this year." },
      { group: "If", am: "ካልቀዘቀዘ እዋኛለሁ።", en: "If it is not cold I will swim." },
      { group: "Inviting", am: "ትመጫለሽ? — አዎ!", en: "Will you come? — Yes!" },
      { group: "Holidays", am: "ሁላችንም ያበሻ ልብስ እንለብሳለን።", en: "All of us wear traditional dress." },
      { group: "Closing", am: "ከሁለት ሳምንት በኋላ እንደገና እንገናኛለን።", en: "In two weeks we will meet again." }
    ],
    comprehension: [
      { id: "l06-story-q1", type: "whoSaid", prompt: "Who said it?", line: "እኔና ሰብለ ዘንድሮ ላሊበላ እንሄዳለን።", options: ["ማርታ", "ሽፍን", "አበበ"], answer: 2, explanation: "Abebe, who is now married to Seble.", source: "original" },
      { id: "l06-story-q2", type: "whoSaid", prompt: "Who said it?", line: "እኔ አልዋኝም። ውኃው ይቀዘቅዛል!", options: ["ሽፍን", "ማርታ", "አበበ"], answer: 1, explanation: "Martha, who does not fancy the cold lake.", source: "original" },
      { id: "l06-story-q3", type: "trueFalse", prompt: "True or false?", statement: "ጥምቀት ጥር አሥራ አንድ ነው።", answer: true, explanation: "Martha says so: ጥር አሥራ አንድ ነው።", source: "original" },
      { id: "l06-story-q4", type: "trueFalse", prompt: "True or false?", statement: "ሽፍን ዘንድሮ ወደ ላሊበላ ትሄዳለች።", answer: false, correction: "ዘንድሮ አትሄድም። ወደፊት ግን ትሄዳለች።", explanation: "She says ዘንድሮ አልሄድም፤ ግን ወደፊት እሄዳለሁ።", source: "original" },
      { id: "l06-story-q5", type: "trueFalse", prompt: "True or false?", statement: "ላንጋኖ ከአዲስ አበባ በጣም ሩቅ ነው።", answer: false, correction: "ላንጋኖ ከአዲስ አበባ ሩቅ አይደለም።", explanation: "Martha says it is not far, and the weather there is warm.", source: "original" },
      { id: "l06-story-q6", type: "mcq", prompt: "How long does it take to reach Lalibela by car?", options: ["ሁለት ሰዓት", "ሁለት ቀን", "ሁለት ሳምንት", "አንድ ቀን"], answer: 1, explanation: "By plane two hours; by car two days.", source: "original" },
      { id: "l06-story-q7", type: "mcq", prompt: "What will Martha bring to Langano?", options: ["ውኃ እና ምግብ", "ቡና እና ጀበና", "መጽሐፍ", "ያበሻ ልብስ"], answer: 1, explanation: "እኔ ቡና አመጣለሁ! ጀበናዬንም አመጣለሁ።", source: "original" },
      { id: "l06-story-q8", type: "mcq", prompt: "Under what condition will Shifin swim?", options: ["If it rains.", "If the water is not cold.", "If Martha swims.", "If it is Timket."], answer: 1, explanation: "ካልቀዘቀዘ እዋኛለሁ። ከዘነበ ግን አልዋኝም።", source: "original" },
      { id: "l06-story-q9", type: "order", prompt: "Put the plan in the order the episode gives it.", items: ["ሽፍን ወደ መርካቶ ትሄዳለች፤ ያበሻ ልብስ ትገዛለች።", "ጥምቀት ነው። ሁላችንም ወደ ውኃ እንሄዳለን።", "ከጥምቀት በኋላ ወደ ላንጋኖ እንሄዳለን።", "በላንጋኖ ሽፍን ትዋኛለች።", "ከሁለት ሳምንት በኋላ እንደገና እንገናኛለን።"], explanation: "Buy the clothes, celebrate Timket, travel to Langano, swim, meet again.", source: "original" }
    ],
    expansion: [
      { id: "l06-story-x1", type: "open", prompt: "Predict: write three sentences in the imperfect about what happens at Langano.", modelAnswer: "በላንጋኖ አየሩ ይሞቃል። ሽፍን ትዋኛለች። ማርታ ቡና ታፈላለች።", modelAnswerEn: "At Langano the weather is warm. Shifin swims. Martha makes coffee.", checklist: ["Three sentences in the imperfect", "Different subjects", "Verbs end in -አለች or -አል"], source: "original" },
      { id: "l06-story-x2", type: "open", prompt: "Your opinion: a festival that lasts all night, outdoors, in January. Would you go? One or two sentences with a reason.", modelAnswer: "አዎ፤ እሄዳለሁ። ትልቅ በዓል ነው። ግን ሌሊት ይቀዘቅዛል።", modelAnswerEn: "Yes, I would go. It is a great feast. But it is cold at night.", checklist: ["Gave an opinion", "Gave one reason", "Used the imperfect"], source: "original" },
      { id: "l06-story-x3", type: "info", prompt: "Cultural note", am: "በኢትዮጵያ በዓል የሁሉም ነው። ክርስቲያኑም ሙስሊሙም ያከብራሉ።", en: "Two things are worth noticing about the way Martha talks about Timket. The first is the ሁላችንም, “all of us”: Ethiopian festivals spill out of the churches and into the streets, and neighbours of every faith turn out for the procession, the food and the noise. The second is the calendar. Timket falls on ጥር 11 in the Ethiopian calendar, which is 19 January on a European one, and Ethiopian Christmas, ገና, falls on 7 January rather than 25 December. If you are invited to something in Ethiopia by its Ethiopian date, do the conversion before you buy the ticket. Sources: UNESCO, Ethiopian Epiphany, inscribed 2019; PDF Lesson 6 ረ.15, which has the ሁላችንም line.", source: "PDF L6 ረ.15; UNESCO ICH, see the Culture sources" }
    ],
    canDo: { id: "l06-story-cando", type: "canDo", source: "original", statement: { am: "ስለ ዕቅድ ንግግር መረዳት እችላለሁ።", en: "I can follow a conversation about plans." }, task: { type: "mcq", prompt: "Read: “ነገ ወደ መርካቶ እሄዳለሁ። ልብስ እገዛለሁ። ግን ጫማ አልገዛም።” Which is true?", options: ["She will buy shoes.", "She will buy clothes but not shoes.", "She went to Merkato yesterday.", "She will not go to Merkato."], answer: 1, explanation: "እገዛለሁ is “I will buy”; አልገዛም is “I will not buy”.", source: "original" } }
  };

  // ================= CULTURE =================
  L.sections.culture = {
    deck: deckOf("culture"),
    reading: {
      title: { am: "በዓላት እና ጾም", en: "The holidays and the fasts" },
      paragraphs: [
        { am: "በኢትዮጵያ ብዙ በዓል አለ። አዲስ ዓመት፣ መስቀል፣ ገና፣ ጥምቀት፣ ፋሲካ እና ቡሄ ትልቅ ናቸው።", en: "The six festivals in your Lesson 6 word list are the ones that shape the Ethiopian year. They run on the Ethiopian calendar, which is why their European dates look unfamiliar: **አዲስ ዓመት** (New Year) on 11 September, **መስቀል** on 27 September, **ገና** (Christmas) on 7 January, **ጥምቀት** (Epiphany) on 19 January, **ፋሲካ** (Easter) in April or May, and **ቡሄ** in August." },
        { am: "መስቀል በመስከረም ነው። ሕዝቡ ችቦ ያበራል። ትልቅ እሳት አለ።", en: "**መስቀል** marks the finding of the True Cross. A great bonfire, the ደመራ, is built and lit in the square, with people carrying bundled torches, ችቦ, around it. Like Timket it is on the UNESCO list of intangible cultural heritage, inscribed in 2013." },
        { am: "ጥምቀት ጥር አሥራ አንድ ነው። ካህናቱ ታቦቱን ወደ ውኃ ይወስዳሉ። ሕዝቡ ሌሊቱን ሁሉ ይጸልያል።", en: "**ጥምቀት** is the biggest of them. On the eve, called ከተራ, the priests of each parish carry their ታቦት, the replica of the Ark of the Covenant that sits in every Ethiopian church, in procession to water: a river, a pool or a reservoir. The crowd keeps vigil all night, and in the morning the water is blessed and sprinkled over everyone. UNESCO inscribed it as intangible cultural heritage of humanity in December 2019." },
        { am: "ጾም ብዙ ነው። ከፋሲካ በፊት ትልቅ ጾም አለ። በጾም ሥጋ፣ ወተት እና እንቁላል የለም።", en: "Fasting matters as much as feasting. An observant Orthodox Christian fasts on Wednesdays and Fridays and through several long seasons, the longest being the eight weeks before Easter. Fasting here does not mean going without food; it means eating no meat, no milk, no eggs and no butter, so the fasting menu is entirely vegetable. That is why Ethiopian restaurants everywhere can hand you a plate of vegetarian food without being asked twice." },
        { am: "ኢትዮጵያ የክርስቲያንና የሙስሊም አገር ነው። ረመዳን እና ዓረፋ ትልቅ በዓል ናቸው።", en: "Ethiopia is not only Orthodox. It has a very large Muslim population, and ረመዳን and the two Eids are public holidays observed across the country, just as the Christian feasts are. Neighbours of each faith traditionally visit each other's celebrations, which is the background to the ሁላችንም in Martha's Timket sentence." }
      ]
    },
    profile: {
      title: { am: "ጥምቀት", en: "Timket" },
      paragraphs: [
        { am: "ጥምቀት ጥር አሥራ አንድ ነው። በአውሮፓ ጥር አሥራ ዘጠኝ ነው።", en: "Timket commemorates the baptism of Jesus in the Jordan, and falls on ጥር 11, which is 19 January on the European calendar, or 20 January in the year before an Ethiopian leap year. Nothing else in the Ethiopian year draws crowds like it." },
        { am: "ሁላችንም ያበሻ ልብስ እንለብሳለን። ይዘፍናሉ፤ ይጨፍራሉ። ካህናቱ ይጸልያሉ።", en: "Everyone wears white traditional dress; the priests carry the tabot under embroidered umbrellas; there is singing, drumming and dancing along the whole route, and the vigil runs from the eve, ከተራ, through the night. Gondar and Lalibela draw the largest gatherings and a great many foreign visitors, but every parish in the country does its own. UNESCO added Ethiopian Epiphany to the Representative List of the Intangible Cultural Heritage of Humanity on 11 December 2019. It was the country's fourth inscription, after Meskel, the Gada system of the Oromo, and Fichee-Chambalaalla of the Sidama." }
      ]
    },
    checks: [
      { id: "l06-cult-1", type: "trueFalse", prompt: "True or false?", statement: "Ethiopian Christmas falls on 25 December.", answer: false, correction: "ገና falls on 7 January on the European calendar.", explanation: "The Ethiopian calendar puts it on a different day.", source: "reading" },
      { id: "l06-cult-2", type: "trueFalse", prompt: "True or false?", statement: "Fasting in the Ethiopian Orthodox tradition means eating no meat, milk or eggs.", answer: true, explanation: "It is a change of diet rather than going without food, which is why the fasting menu is vegetarian.", source: "reading" },
      { id: "l06-cult-3", type: "mcq", prompt: "What is a ታቦት?", options: ["a bonfire", "the replica of the Ark of the Covenant kept in every church", "a traditional dress", "a kind of bread"], answer: 1, explanation: "It is carried in procession to the water at Timket.", source: "reading" },
      { id: "l06-cult-4", type: "mcq", prompt: "Which festival involves a great bonfire and bundled torches?", options: ["ጥምቀት", "ገና", "መስቀል", "ቡሄ"], answer: 2, explanation: "The ደመራ bonfire and the ችቦ torches belong to Meskel.", source: "reading" },
      { id: "l06-cult-5", type: "fillBlanks", prompt: "Match each festival to its European date.", text: "አዲስ ዓመት: ___ September · መስቀል: ___ September · ገና: ___ January · ጥምቀት: ___ January", answer: ["11", "27", "7", "19"], explanation: "New Year 11 September, Meskel 27 September, Christmas 7 January, Timket 19 January.", source: "reading" },
      { id: "l06-cult-6", type: "type", mode: "en", prompt: "Short answer: when did UNESCO inscribe Timket as intangible cultural heritage?", answer: "December 2019", accept: ["2019", "December 2019", "11 December 2019", "in 2019"], explanation: "11 December 2019, Ethiopia's fourth inscription.", source: "profile" },
      { id: "l06-cult-7", type: "open", prompt: "Opinion: which of these festivals would you most want to see, and why? Answer in English or simple Amharic.", modelAnswer: "ጥምቀት ማየት እፈልጋለሁ። ሁላችንም ያበሻ ልብስ እንለብሳለን፤ በጣም ቆንጆ ነው።", modelAnswerEn: "Timket, because it happens outdoors with the whole city in white and goes on all night.", checklist: ["Named one festival", "Gave one reason"], source: "original" }
    ],
    sources: [
      "Ethiopian epiphany – UNESCO Intangible Cultural Heritage (inscribed 11 December 2019; the ከተራ eve, the tabot procession to water, the night vigil): https://ich.unesco.org/en/RL/ethiopian-epiphany-01491",
      "UNESCO message on Ethiopian Timkat: https://www.unesco.org/en/articles/unesco-message-ethiopian-timkat",
      "Embassy of Ethiopia, “Ethiopian Epiphany Inscribed On UNESCO Intangible Cultural Heritage Lists”, 12 December 2019 (fourth inscription, after Meskel, the Gada system and Fichee-Chambalaalla): https://ethiopianembassy.org/ethiopian-epiphany-inscribed-on-unesco-intangible-cultural-heritage-lists-december-12-2019/",
      "The festival names መስቀል, ገና, ጥምቀት, ፋሲካ, ቡሄ and አዲስ ዓመት are all from the learner's own PDF, Lesson 6 page 15; ለጥምቀት ሁላችንም ያበሻ ልብስ እንለብሳለን is PDF Lesson 6 ረ.15.",
      "በዓል, ጾም, ታቦት and ቡሄ carry a “check with teacher” marker: the festival names are in the learner's files but these supporting words are not.",
      "Calendar dates cross-checked against the Ethiopian calendar article used for Lesson 2: https://en.wikipedia.org/wiki/Ethiopian_calendar"
    ]
  };

  // ================= GRAMMAR =================
  L.sections.grammar = {
    deck: deckOf("grammar"),
    points: [
      {
        id: "l06-g1", title: { am: "የአሁን ጊዜ", en: "The present and future: one tense for both" },
        explanation: "Amharic uses **one** tense for “I go”, “I am going” and “I will go”. It is built with a **prefix** for the person and an ending built on **-አለሁ**:\n\nprefix **እ-** + stem **ሄድ** + ending **-አለሁ** → **እሄዳለሁ** I go, I will go\n\nThe prefixes are: **እ-** I · **ት-** you (m. and f., and she) · **ይ-** he and they · **እን-** we · **አ-** I, on verbs whose stem begins with a vowel (አደርጋለሁ, አጠናለሁ).\n\nThe endings are: **-አለሁ** I · **-አለህ** you (m.) · **-ያለሽ** you (f.) · **-አል** he · **-አለች** she · **-አለን** we · **-አላችሁ** you (pl.) · **-አሉ** they.\n\nThe full set for one verb is in the table below. Read it across, and notice that the prefix and the ending work as a pair: you need both.\n\nWhat decides between “I go” and “I will go” is the **time word**, not the verb: በየቀኑ እሄዳለሁ = I go every day; ነገ እሄዳለሁ = I will go tomorrow.\n\nWatch the “you (f.)” form: it usually gains a **ይ** before the ending, and the two often fuse, so you get **ትሄጃለሽ** rather than a plain ት- form, and **ትገዣለሽ** for “you will buy”.",
        table: { headers: ["Person", "ሄደ (go)", "በላ (eat)", "አደረገ (do)"], rows: [["እኔ", "እሄዳለሁ", "እበላለሁ", "አደርጋለሁ"], ["አንተ", "ትሄዳለህ", "ትበላለህ", "ታደርጋለህ"], ["አንቺ", "ትሄጃለሽ", "ትበያለሽ", "ታደርጊያለሽ"], ["እሱ", "ይሄዳል", "ይበላል", "ያደርጋል"], ["እሷ", "ትሄዳለች", "ትበላለች", "ታደርጋለች"], ["እኛ", "እንሄዳለን", "እንበላለን", "እናደርጋለን"], ["እናንተ", "ትሄዳላችሁ", "ትበላላችሁ", "ታደርጋላችሁ"], ["እነሱ", "ይሄዳሉ", "ይበላሉ", "ያደርጋሉ"]] },
        examples: [
          { am: "ነገ ገበያ እሄዳለሁ፡፡", en: "Tomorrow I will go to the market.", source: "PDF L6 ለ.1" },
          { am: "ብዙውን ጊዜ ኢትዮጵያ ውስጥ እንጀራ እበላለሁ፡፡", en: "Most of the time in Ethiopia I eat injera.", source: "PDF L6 ለ.10" },
          { am: "ጓደኞቼ በሚቀጥለው ሳምንት ይመጣሉ፡፡", en: "My friends are coming next week.", source: "PDF L6 ሠ.5" },
          { am: "ሰብለ በየቀኑ ወደ ትምህርት ቤት ትሄዳለች፡፡", en: "Seble goes to school every day.", source: "PDF L6 ሠ.19" }
        ],
        manualRef: true,
        practice: [
          { id: "l06-g1-1", type: "mcq", prompt: "Which one means “I will go”?", options: ["ሄድኩ", "እሄዳለሁ", "እየሄድኩ ነው", "አልሄድኩም"], answer: 1, explanation: "እ- prefix, -አለሁ ending.", source: "PDF L6 ለ.1" },
          { id: "l06-g1-2", type: "mcq", prompt: "ይመጣሉ means…", options: ["he comes", "they come", "we come", "she comes"], answer: 1, explanation: "ይ- prefix with the -አሉ ending is “they”.", source: "PDF L6 ሠ.5" },
          { id: "l06-g1-3", type: "conjugate", sentence: "ነገ ገበያ እሄዳለሁ፡፡", person: "አንተ", prompt: "Say the same sentence about አንተ (PDF exercise ለ.1).", answer: "ነገ ገበያ ትሄዳለህ።", accept: ["ነገ ገበያ ትሄዳለህ"], answerTr: "nege gebeya tihiedaleh", explanation: "እ- becomes ት-, -አለሁ becomes -አለህ.", source: "PDF L6 ለ.1" },
          { id: "l06-g1-4", type: "conjugate", sentence: "ነገ ገበያ እሄዳለሁ፡፡", person: "እኛ", prompt: "Say the same sentence about እኛ.", answer: "ነገ ገበያ እንሄዳለን።", accept: ["ነገ ገበያ እንሄዳለን"], answerTr: "nege gebeya inhiedalen", explanation: "እን- prefix, -አለን ending.", source: "PDF L6 ለ.1" },
          { id: "l06-g1-5", type: "conjugate", sentence: "ጠዋት ጠዋት ስፖርት እሠራለሁ፡፡", person: "እሷ", prompt: "Say the same sentence about እሷ (PDF exercise ለ.6).", answer: "ጠዋት ጠዋት ስፖርት ትሠራለች።", accept: ["ጠዋት ጠዋት ስፖርት ትሠራለች", "ጠዋት ጠዋት ስፖርት ትሰራለች።"], answerTr: "tewat tewat sport tiseralech", explanation: "ት- prefix, -አለች ending.", source: "PDF L6 ለ.6" },
          { id: "l06-g1-6", type: "conjugate", sentence: "ከምሳ በኋላ ቡና እጠጣለሁ፡፡", person: "እነሱ", prompt: "Say the same sentence about እነሱ (PDF exercise ለ.11).", answer: "ከምሳ በኋላ ቡና ይጠጣሉ።", accept: ["ከምሳ በኋላ ቡና ይጠጣሉ"], answerTr: "kemisa behuala buna yitetalu", explanation: "ይ- prefix, -አሉ ending.", source: "PDF L6 ለ.11" },
          { id: "l06-g1-7", type: "transform", prompt: "Change the past to the present (PDF exercise ሐ.2).", from: "ወደ ቤቴ በእግሬ ሄድኩ፡፡", instruction: "Say that you go home on foot.", answer: "ወደ ቤቴ በእግሬ እሄዳለሁ።", accept: ["ወደ ቤቴ በእግሬ እሄዳለሁ"], answerTr: "wede bietie beigrie ihiedalehu", explanation: "ሄድኩ → እሄዳለሁ.", source: "PDF L6 ሐ.2" },
          { id: "l06-g1-8", type: "transform", prompt: "Change the past to the present (PDF exercise ሐ.6).", from: "በዚህ ሳምንት ብዙ ሠራሁ፡፡", instruction: "Say that you work a lot this week.", answer: "በዚህ ሳምንት ብዙ እሠራለሁ።", accept: ["በዚህ ሳምንት ብዙ እሠራለሁ", "በዚህ ሳምንት ብዙ እሰራለሁ።"], answerTr: "bezih samint bizu iseralehu", explanation: "ሠራሁ → እሠራለሁ.", source: "PDF L6 ሐ.6" },
          { id: "l06-g1-9", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሠ.8).", from: "አዲሱ ሥራ ሦስት ቀን ይወስዳል፡፡", answer: "The new work takes three days.", accept: ["the new work takes three days", "The new job will take three days."], explanation: "ይወስዳል is “it takes”, third person masculine.", source: "PDF L6 ሠ.8" },
          { id: "l06-g1-10", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ሠ.32).", from: "We will meet next month.", answer: "በሚቀጥለው ወር እንገናኛለን።", accept: ["በሚቀጥለው ወር እንገናኛለን"], explanation: "እን- prefix, -አለን ending, on ተገናኘ.", source: "PDF L6 ሠ.32" },
          { id: "l06-g1-11", type: "open", prompt: "Write six sentences about what you will do next week. Use six different verbs.", modelAnswer: "በሚቀጥለው ሳምንት ወደ ገበያ እሄዳለሁ።\nአዲስ ልብስ እገዛለሁ።\nጓደኛዬን አገኛለሁ።\nብዙ መጽሐፍ አነባለሁ።\nአማርኛ አጠናለሁ።\nከሁለት ቀን በኋላ እመለሳለሁ።", modelAnswerEn: "Next week I will go to the market. I will buy new clothes. I will meet my friend. I will read many books. I will study Amharic. I will come back after two days.", checklist: ["Six different verbs in the imperfect", "All with the እ- prefix and -አለሁ ending", "At least two time expressions"], source: "PDF L6 ለ, ሠ" }
        ]
      },
      {
        id: "l06-g2", title: { am: "አሉታዊ", en: "The negative, and how often" },
        explanation: "The negative of the present and future is made with **አል-** in front and **-ም** at the end, and the long -አለሁ ending disappears:\n\nእሄዳለሁ → **አል**ሄድ**ም** I do not go, I will not go\nእንሄዳለን → **አን**ሄድ**ም** we do not go\nይሄዳል → **አይ**ሄድ**ም** he does not go\n\nNotice that the person prefix survives inside: አ**ል**ሄድም (I), አ**ን**ሄድም (we), አ**ይ**ሄድም (he), አ**ት**ሄድም (you). The pattern is: አ + person prefix + stem + ም.\n\nThese are the ones you will use every day:\n\n**አልችልም** I cannot · **አልወድም** I do not like · **አልፈልግም** I do not want · **አላውቅም** I do not know\n\n**Where the frequency word goes.** It comes at the **front** of the sentence, before everything else:\n\n**ሁልጊዜ** ከቁርስ በፊት እጸልያለሁ። · **አልፎ አልፎ** ሲኒማ ቤት እገባለሁ። · **በየቀኑ** አማርኛ እንማራለን።\n\nA doubled word means “every”: ጠዋት ጠዋት = every morning, ማታ ማታ = every evening, ትንሽ ትንሽ = little by little.",
        table: { headers: ["Person", "Positive", "Negative"], rows: [["እኔ", "እሄዳለሁ", "አልሄድም"], ["አንተ", "ትሄዳለህ", "አትሄድም"], ["አንቺ", "ትሄጃለሽ", "አትሄጅም"], ["እሱ", "ይሄዳል", "አይሄድም"], ["እሷ", "ትሄዳለች", "አትሄድም"], ["እኛ", "እንሄዳለን", "አንሄድም"], ["እናንተ", "ትሄዳላችሁ", "አትሄዱም"], ["እነሱ", "ይሄዳሉ", "አይሄዱም"]] },
        examples: [
          { am: "ነገ ወደ ትምህርት ቤት አንሄድም፡፡", en: "Tomorrow we will not go to school.", source: "PDF L6 ረ.18" },
          { am: "ጃፓንኛ አልችልም፡፡", en: "I cannot speak Japanese.", source: "PDF L6 ረ.19" },
          { am: "ሲኒማ ማየት አልወድም፡፡", en: "I do not like watching films.", source: "PDF L7 ለ.7" },
          { am: "ጠረጴዛው ላይ ስንት መጽሐፍ እንዳለ አላውቅም፡፡", en: "I do not know how many books are on the table.", source: "PDF L6 ረ.22" }
        ],
        practice: [
          { id: "l06-g2-1", type: "mcq", prompt: "Which one means “we will not go”?", options: ["አልሄድም", "አንሄድም", "አይሄድም", "አትሄድም"], answer: 1, explanation: "አ + ን (we) + ሄድ + ም.", source: "PDF L6 ረ.18" },
          { id: "l06-g2-2", type: "mcq", prompt: "አላውቅም means…", options: ["I do not want", "I do not know", "I cannot", "I do not like"], answer: 1, explanation: "From አወቀ, to know.", source: "PDF L6 ረ.22" },
          { id: "l06-g2-3", type: "transform", prompt: "Make it negative.", from: "ነገ ወደ ትምህርት ቤት እንሄዳለን።", instruction: "Use አ- … -ም.", answer: "ነገ ወደ ትምህርት ቤት አንሄድም።", accept: ["ነገ ወደ ትምህርት ቤት አንሄድም"], answerTr: "nege wede timhirt biet anhiedim", explanation: "This is PDF exercise ረ.18 exactly.", source: "PDF L6 ረ.18" },
          { id: "l06-g2-4", type: "transform", prompt: "Make it negative.", from: "ቡና እጠጣለሁ።", instruction: "Use አ- … -ም.", answer: "ቡና አልጠጣም።", accept: ["ቡና አልጠጣም"], answerTr: "buna altetam", explanation: "እጠጣለሁ → አልጠጣም.", source: "PDF L6 ለ.11" },
          { id: "l06-g2-5", type: "transform", prompt: "Make it negative.", from: "አበበ ሁልጊዜ ይዘገያል።", instruction: "Use አ- … -ም.", answer: "አበበ ሁልጊዜ አይዘገይም።", accept: ["አበበ ሁልጊዜ አይዘገይም"], answerTr: "Abebe hulgizie ayzegeyim", explanation: "ይዘገያል → አይዘገይም.", source: "PDF L6 ሠ.24" },
          { id: "l06-g2-6", type: "fillBlanks", prompt: "Fill in the frequency word so the English fits.", text: "___ አማርኛ አጠናለሁ። (every day) · ___ ሲኒማ እሄዳለሁ። (now and then) · ___ ቡና እጠጣለሁ። (always)", answer: ["በየቀኑ", "አልፎ አልፎ", "ሁልጊዜ"], explanation: "The frequency word opens the sentence.", source: "PDF L6 p.15; ለ, ሠ" },
          { id: "l06-g2-7", type: "fillBlanks", prompt: "Fill in the “every” form by doubling the word.", text: "ጠዋት → ___ (every morning) · ማታ → ___ (every evening)", answer: ["ጠዋት ጠዋት", "ማታ ማታ"], explanation: "Doubling is how Amharic says “every”.", source: "PDF L6 ለ.6, ለ.8" },
          { id: "l06-g2-8", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ረ.19).", from: "I cannot speak Japanese.", answer: "ጃፓንኛ አልችልም።", accept: ["ጃፓንኛ አልችልም"], explanation: "አልችልም, from ቻለ.", source: "PDF L6 ረ.19" },
          { id: "l06-g2-9", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሠ.35).", from: "ዘንድሮ ሥራ ይበዛል፡፡", answer: "This year there is a lot of work.", accept: ["this year there is a lot of work", "There will be a lot of work this year."], explanation: "ይበዛል, “it is much”.", source: "PDF L6 ሠ.35" },
          { id: "l06-g2-10", type: "open", prompt: "Write six sentences: three things you always or often do, and three you never or rarely do.", modelAnswer: "ሁልጊዜ ከቁርስ በፊት እጸልያለሁ።\nበየቀኑ አማርኛ አጠናለሁ።\nጠዋት ጠዋት ስፖርት እሠራለሁ።\nቡና አልጠጣም።\nሲኒማ አልሄድም።\nጃፓንኛ አልችልም።", modelAnswerEn: "I always pray before breakfast. Every day I study Amharic. Every morning I do sport. I do not drink coffee. I do not go to the cinema. I cannot speak Japanese.", checklist: ["Three positives with a frequency word", "Three negatives with አ- … -ም", "Different verbs each time"], source: "PDF L6 ለ, ሠ, ረ" }
        ]
      },
      {
        id: "l06-g3", title: { am: "ንዑስ ዓረፍተ ነገር", en: "If, because, and that: joining two ideas" },
        explanation: "Amharic joins a second idea to a sentence by putting a **prefix on its verb** rather than a separate word in front. Three of these matter now, and your PDF drills all three in exercise ረ.\n\n**ከ- = if.** ከመጣሽ እንገናኛለን። If you come, we will meet.\nThe negative “if not” is **ካል-**: ካልዘነበ እመጣለሁ። If it does not rain, I will come.\n\n**ስለ- = because.** ስብሰባው በጊዜ ስላለቀ ወደ ቤት እሄዳለሁ። Because the meeting finished on time, I am going home.\nYou met this one in Lesson 5 as “thank you for coming”: ስለመጣሽ አመሰግናለሁ።\n\n**እንደ- = that.** This one reports what someone knows, saw or said:\nማርታ የት **እንዳለች** አላየሁም። I did not see where Martha is.\nምን **እንዳልሽ** አልሰማሁም። I did not hear what you said.\nስንት መጽሐፍ **እንዳለ** አላውቅም። I do not know how many books there are.\n\nThe English word order flips; the Amharic keeps the verb at the end. Read the whole clause before translating it.\n\nThe two plain words do the same job more simply: **ምክንያቱም** because, **ስለዚህ** therefore.",
        table: { headers: ["Prefix", "Meaning", "Example"], rows: [["ከ-", "if", "ከመጣሽ እንገናኛለን።"], ["ካል-", "if not", "ካልዘነበ እመጣለሁ።"], ["ስለ-", "because", "ስለመጣችሁ ደስ ብሎኛል።"], ["እንደ-", "that (what, where, how)", "ማርታ የት እንዳለች አላየሁም።"], ["ምክንያቱም", "because (separate word)", "አልመጣሁም፤ ምክንያቱም ደከመኝ።"], ["ስለዚህ", "therefore (separate word)", "ደከመኝ፤ ስለዚህ አልሄድም።"]] },
        examples: [
          { am: "ማርታ የት እንዳለች አላየሁም፡፡", en: "I did not see where Martha was.", source: "PDF L6 ረ.20" },
          { am: "ይቅርታ፤ ምን እንዳልሽ አልሰማሁም፡፡", en: "Sorry, I did not hear what you said.", source: "PDF L6 ረ.21" },
          { am: "ስለመጣችሁ በጣም ደስ ብሎኛል፡፡", en: "I am very glad that you came.", source: "PDF L6 ረ.23" },
          { am: "ከመጣሽ እንገናኛለን፡፡", en: "If you come, we will meet.", source: "PDF L6 ረ.25" },
          { am: "ካልዘነበ እመጣለሁ፡፡", en: "If it does not rain, I will come.", source: "PDF L6 ረ.26" }
        ],
        practice: [
          { id: "l06-g3-1", type: "mcq", prompt: "Which prefix means “if”?", options: ["ስለ-", "ከ-", "እንደ-", "አል-"], answer: 1, explanation: "ከ- on the verb means “if”; ካል- is “if not”.", source: "PDF L6 ረ.25" },
          { id: "l06-g3-2", type: "mcq", prompt: "ስለመጣችሁ ደስ ብሎኛል means…", options: ["I am glad you will come.", "I am glad that you came.", "Come, so that I am glad.", "I was glad before you came."], answer: 1, explanation: "ስለ- + past = because you came.", source: "PDF L6 ረ.23" },
          { id: "l06-g3-3", type: "fillBlanks", prompt: "Fill in the right prefix.", text: "___መጣሽ እንገናኛለን። (if) · ___ዘነበ አልመጣም። (if not) · ___መጣችሁ ደስ ብሎኛል። (because)", answer: ["ከ", "ካል", "ስለ"], explanation: "ከ if, ካል if not, ስለ because.", source: "PDF L6 ረ.23, ረ.25, ረ.26" },
          { id: "l06-g3-4", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ረ.22).", from: "ጠረጴዛው ላይ ስንት መጽሐፍ እንዳለ አላውቅም፡፡", answer: "I do not know how many books are on the table.", accept: ["i do not know how many books are on the table", "I don't know how many books there are on the table."], explanation: "እንዳለ reports “that there is”; the English word order flips.", source: "PDF L6 ረ.22" },
          { id: "l06-g3-5", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ረ.24).", from: "ስብሰባው በጊዜ ስላለቀ ወደ ቤት አሁን እሄዳለሁ፡፡", answer: "Because the meeting finished on time, I am going home now.", accept: ["because the meeting finished on time i am going home now", "Since the meeting ended on time, I will go home now."], explanation: "ስላለቀ = because it finished.", source: "PDF L6 ረ.24" },
          { id: "l06-g3-6", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ረ.26).", from: "If it does not rain, I will come.", answer: "ካልዘነበ እመጣለሁ።", accept: ["ካልዘነበ እመጣለሁ"], explanation: "ካል- on ዘነበ, then the imperfect.", source: "PDF L6 ረ.26" },
          { id: "l06-g3-7", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ረ.27).", from: "If you (pl.) come, I will be glad.", answer: "ከመጣችሁ ደስ ይለኛል።", accept: ["ከመጣችሁ ደስ ይለኛል"], explanation: "ከ- + መጣችሁ, then the impersonal ደስ ይለኛል.", source: "PDF L6 ረ.27" },
          { id: "l06-g3-8", type: "transform", prompt: "Join the two sentences with ከ- (if).", from: "ዝናብ አይዘንብም። ወደ ላንጋኖ እንሄዳለን።", instruction: "Say “if it does not rain, we will go to Langano”.", answer: "ካልዘነበ ወደ ላንጋኖ እንሄዳለን።", accept: ["ካልዘነበ ወደ ላንጋኖ እንሄዳለን"], answerTr: "kalzenebe wede Langano inhiedalen", explanation: "The negative “if” is ካል-.", source: "PDF L6 ረ.26 pattern" },
          { id: "l06-g3-9", type: "type", prompt: "Write in Amharic: “I did not hear what you (f.) said” (PDF exercise ረ.21).", answer: "ምን እንዳልሽ አልሰማሁም።", accept: ["ምን እንዳልሽ አልሰማሁም", "ይቅርታ፤ ምን እንዳልሽ አልሰማሁም።"], answerTr: "min indalsh alsemahum", explanation: "እንደ- + አልሽ (you said) + the negative past of ሰማ.", source: "PDF L6 ረ.21" },
          { id: "l06-g3-10", type: "open", prompt: "Write four sentences: one with ከ-, one with ካል-, one with ስለ- and one with እንደ-.", modelAnswer: "ከመጣሽ እንገናኛለን።\nካልዘነበ ወደ ገበያ እሄዳለሁ።\nስለመጣሽ አመሰግናለሁ።\nማርታ የት እንዳለች አላውቅም።", modelAnswerEn: "If you come, we will meet. If it does not rain, I will go to the market. Thank you for coming. I do not know where Martha is.", checklist: ["All four prefixes used once", "The verb stays at the end of each clause", "Each sentence ends with ።"], source: "PDF L6 ረ.20–27" }
        ]
      },
      {
        id: "l06-g4", title: { am: "ይሄድ ነበር", en: "What I used to do" },
        explanation: "There is one more past you need, and your PDF does not teach it, so it comes here from the FSI course.\n\nThe past tense you learnt in Lesson 5 says something happened **once**: ትላንት ገበያ ሄድኩ። I went to the market yesterday.\n\nTo say you **used to** do something, or **kept** doing it, put the bare imperfect in front of **ነበር**:\n\nበየቀኑ ገበያ **እሄድ ነበር**። I used to go to the market every day.\nአምና አዲስ አበባ **እኖር ነበር**። Last year I used to live in Addis Ababa.\nልጅ ሳለሁ እግር ኳስ **እጫወት ነበር**። When I was a child I used to play football.\n\nThe verb in front is the imperfect **without** its long ending: እሄዳለሁ loses -አለሁ and becomes **እሄድ**. Then ነበር is added, and ነበር does not change for the person.\n\n| what you want to say | Amharic |\n|---|---|\n| I go / I will go | እሄዳለሁ |\n| I went (once) | ሄድኩ |\n| I used to go | እሄድ ነበር |\n| I was going | እየሄድኩ ነበር |\n\nThis pattern is not in your three files, so every item in it carries a “check with teacher” marker until your teacher confirms it.",
        table: { headers: ["Person", "I go", "I used to go"], rows: [["እኔ", "እሄዳለሁ", "እሄድ ነበር"], ["አንተ", "ትሄዳለህ", "ትሄድ ነበር"], ["አንቺ", "ትሄጃለሽ", "ትሄጅ ነበር"], ["እሱ", "ይሄዳል", "ይሄድ ነበር"], ["እሷ", "ትሄዳለች", "ትሄድ ነበር"], ["እኛ", "እንሄዳለን", "እንሄድ ነበር"], ["እናንተ", "ትሄዳላችሁ", "ትሄዱ ነበር"], ["እነሱ", "ይሄዳሉ", "ይሄዱ ነበር"]] },
        examples: [
          { am: "አምስት ዓመት መርካቶ አካባቢ ኖርኩ፡፡", en: "I lived around Merkato for five years. (the plain past, from your PDF)", source: "PDF L6 ሐ.3" },
          { am: "ባለፈው ሳምንት እዚህ አልነበርኩም፡፡", en: "Last week I was not here. (ነበር in its own right, from your PDF)", source: "PDF L6 ረ.1" }
        ],
        practice: [
          { id: "l06-g4-1", type: "mcq", prompt: "Which one means “I used to go”?", options: ["ሄድኩ", "እሄዳለሁ", "እሄድ ነበር", "እየሄድኩ ነው"], answer: 2, explanation: "Bare imperfect plus ነበር.", source: "FSI Vol. 1" },
          { id: "l06-g4-2", type: "mcq", prompt: "What happens to the imperfect before ነበር?", options: ["It takes -ም.", "It loses its long ending: እሄዳለሁ becomes እሄድ.", "It becomes the past.", "Nothing changes."], answer: 1, explanation: "እሄዳለሁ → እሄድ ነበር.", source: "FSI Vol. 1" },
          { id: "l06-g4-3", type: "transform", prompt: "Say you used to do it.", from: "በየቀኑ ገበያ እሄዳለሁ።", instruction: "Change to “I used to go to the market every day”.", answer: "በየቀኑ ገበያ እሄድ ነበር።", accept: ["በየቀኑ ገበያ እሄድ ነበር"], answerTr: "beyekenu gebeya ihied nebber", explanation: "Drop -አለሁ, add ነበር.", source: "FSI Vol. 1" },
          { id: "l06-g4-4", type: "transform", prompt: "Say she used to do it.", from: "ሰብለ በየቀኑ ወደ ትምህርት ቤት ትሄዳለች።", instruction: "Change to “Seble used to go to school every day”.", answer: "ሰብለ በየቀኑ ወደ ትምህርት ቤት ትሄድ ነበር።", accept: ["ሰብለ በየቀኑ ወደ ትምህርት ቤት ትሄድ ነበር"], answerTr: "Seble beyekenu wede timhirt biet tihied nebber", explanation: "ትሄዳለች → ትሄድ ነበር. ነበር never changes.", source: "PDF L6 ሠ.19 sentence; pattern from FSI Vol. 1" },
          { id: "l06-g4-5", type: "mcq", prompt: "Which is right for “I went to the market yesterday” (once, not a habit)?", options: ["ትላንት ገበያ እሄድ ነበር።", "ትላንት ገበያ ሄድኩ።", "ትላንት ገበያ እሄዳለሁ።", "ትላንት ገበያ እየሄድኩ ነው።"], answer: 1, explanation: "A single completed event takes the plain past from Lesson 5.", source: "PDF L5 ሐ.1" },
          { id: "l06-g4-6", type: "translate", direction: "en-am", prompt: "Translate into Amharic: “Last year I used to live in Addis Ababa.”", from: "Last year I used to live in Addis Ababa.", answer: "አምና አዲስ አበባ እኖር ነበር።", accept: ["አምና አዲስ አበባ እኖር ነበር", "አምና በአዲስ አበባ እኖር ነበር።"], explanation: "እኖራለሁ → እኖር ነበር.", source: "FSI Vol. 1" },
          { id: "l06-g4-7", type: "open", prompt: "Write three sentences about things you used to do but do not do now. Follow each with the negative present.", modelAnswer: "አምና በየቀኑ እሮጥ ነበር፤ አሁን አልሮጥም።\nልጅ ሳለሁ እግር ኳስ እጫወት ነበር፤ አሁን አልጫወትም።\nበድሮ ጊዜ ብዙ ቡና እጠጣ ነበር፤ አሁን አልጠጣም።", modelAnswerEn: "Last year I used to run every day; now I do not run. When I was a child I used to play football; now I do not play. In the old days I used to drink a lot of coffee; now I do not drink it.", checklist: ["Three sentences with the imperfect plus ነበር", "Each followed by a negative present with አ- … -ም", "ነበር never changes for the person"], source: "FSI Vol. 1" }
        ]
      },
      {
        id: "l06-g5", title: { am: "ሲሄድ", en: "ሲ-: when he goes, while he is going" },
        explanation: "Grammar point 3 gave you **ከ-** for “if” and **ስለ-** for “because”. There is one more joiner you will hear constantly, and it means **when** or **while**: **ሲ-**.\n\nIt goes on the front of the bare verb stem and carries the person itself:\n\n**ስ**ሄድ when I go · **ስት**ሄድ when you (m.) go · **ስት**ሄጂ when you (f.) go\n**ሲ**ሄድ when he goes · **ስት**ሄድ when she goes\n**ስን**ሄድ when we go · **ስት**ሄዱ when you (pl.) go · **ሲ**ሄዱ when they go\n\n**It has no tense of its own.** It takes its time from the main verb at the end of the sentence, so the same word can be “when I go” or “when I was going”:\n\nወደ ሥራ **ስሄድ** ማርታን አያለሁ። When I go to work I see Martha.\nወደ ሥራ **ስሄድ** ማርታን አየሁ። When I was going to work I saw Martha.\n\nThat is the whole trick. Only the last verb tells you the time.\n\n**ሲ- against ከ-.** They are not the same. **ከ**ዘነበ means *if* it rains, and it might not. **ሲ**ዘንብ means *when* it rains, every time it does.\n\n**ከ**ዘነበ እቤት እቆያለሁ። If it rains, I will stay at home.\n**ሲ**ዘንብ እቤት እቆያለሁ። When it rains, I stay at home.\n\n**The negative is ሳይ-**, and it is more useful than it looks. It means “without doing” or “before doing”:\n\nቁርስ **ሳይ**በላ ሄደ። He went **without** eating breakfast.\n**ሳል**ሄድ ልንገርሽ። Before I go, let me tell you.\n\nAnd one you have already met: **ሳለሁ** means “while I was”. Grammar point 4's model answer used it — ልጅ **ሳለሁ** እግር ኳስ እጫወት ነበር, when I was a child I used to play football.",
        table: { headers: ["Person", "ሲ- form", "English"], rows: [["እኔ", "ስሄድ", "when I go"], ["አንተ", "ስትሄድ", "when you (m.) go"], ["አንቺ", "ስትሄጂ", "when you (f.) go"], ["እሱ", "ሲሄድ", "when he goes"], ["እሷ", "ስትሄድ", "when she goes"], ["እኛ", "ስንሄድ", "when we go"], ["እናንተ", "ስትሄዱ", "when you (pl.) go"], ["እነሱ", "ሲሄዱ", "when they go"], ["negative", "ሳይሄድ", "without going, before he goes"]],
        notes: "**ከ- is “if”. ሲ- is “when”.** ከዘነበ means it might rain; ሲዘንብ means every time it does. And Lesson 5's በ…ጊዜ frame (ዝናብ በመጣ ጊዜ) does the same job as ሲ- in a heavier, more written way." },
        examples: [
          { am: "ዝናብ በመጣ ጊዜ ከዛፍ ሥር ነበርኩ።", en: "When the rain came I was under a tree. (the heavier በ…ጊዜ frame, from your PDF)", source: "PDF L5 ሐ.11" },
          { am: "ልጅ ሳለሁ እግር ኳስ እጫወት ነበር።", en: "When I was a child I used to play football.", source: "FSI Vol. 1" }
        ],
        manualRef: true,
        practice: [
          { id: "l06-g5-1", type: "mcq", prompt: "What does ሲ- mean?", options: ["if", "because", "when, while", "although"], answer: 2, explanation: "ከ- is “if”; ስለ- is “because”; ሲ- is “when”.", source: "FSI Vol. 1" },
          { id: "l06-g5-2", type: "mcq", prompt: "Which tense does a ሲ- verb carry?", options: ["always the past", "always the present", "none of its own; it takes it from the main verb", "always the future"], answer: 2, explanation: "ስሄድ is “when I go” or “when I was going” depending on the verb at the end.", source: "FSI Vol. 1" },
          { id: "l06-g5-3", type: "mcq", prompt: "ሲዘንብ እቤት እቆያለሁ። means…", options: ["If it rains I will stay home.", "When it rains I stay home.", "It rained so I stayed home.", "Although it rains I stay home."], answer: 1, explanation: "ሲ- is “when, every time”. ከዘነበ would be “if”.", source: "FSI Vol. 1" },
          { id: "l06-g5-4", type: "fillBlanks", prompt: "Fill in the ሲ- form.", text: "when I go: ___ · when he goes: ___ · when we go: ___", answer: ["ስሄድ", "ሲሄድ", "ስንሄድ"], explanation: "ስ- for I, ሲ- for he, ስን- for we.", source: "FSI Vol. 1" },
          { id: "l06-g5-5", type: "transform", prompt: "Change “if” into “when”.", from: "ከዘነበ እቤት እቆያለሁ።", instruction: "Say: when it rains, I stay at home.", answer: "ሲዘንብ እቤት እቆያለሁ።", accept: ["ሲዘንብ እቤት እቆያለሁ"], answerTr: "sizenib ibiet ikoyalehu", explanation: "ከ- plus the perfect becomes ሲ- plus the bare stem.", source: "FSI Vol. 1" },
          { id: "l06-g5-6", type: "type", prompt: "Write in Amharic: “When I was going to work I saw Martha.”", answer: "ወደ ሥራ ስሄድ ማርታን አየሁ።", accept: ["ወደ ሥራ ስሄድ ማርታን አየሁ"], answerTr: "wede sira sihied Martan ayehu", explanation: "ስሄድ is timeless; አየሁ at the end puts it in the past.", source: "FSI Vol. 1" },
          { id: "l06-g5-7", type: "translate", direction: "am-en", prompt: "Translate into English.", from: "ቁርስ ሳይበላ ሄደ።", answer: "He went without eating breakfast.", accept: ["he went without eating breakfast", "He left without having breakfast."], explanation: "ሳይ- is the negative of ሲ-: without doing, before doing.", source: "FSI Vol. 1" },
          { id: "l06-g5-8", type: "open", prompt: "Write four sentences with ሲ-: two about the present, two about the past. Then one more with ሳይ-.", modelAnswer: "ቡና ስጠጣ ደስ ይለኛል።\nዝናብ ሲዘንብ እቤት እቆያለሁ።\nወደ ሥራ ስሄድ ማርታን አየሁ።\nአበበ ሲመጣ ቡና ጠጣን።\nቁርስ ሳልበላ ወጣሁ።", modelAnswerEn: "When I drink coffee I am happy. When it rains I stay at home. When I was going to work I saw Martha. When Abebe came we drank coffee. I went out without eating breakfast.", checklist: ["Four sentences with a ሲ- form", "Two with a present main verb and two with a past one", "One with ሳይ- or ሳል-", "Each sentence ends with ።"], source: "FSI Vol. 1" }
        ]
      }
    ],
    synthesis: { id: "l06-synth", type: "open", prompt: "Synthesis: write a plan for the coming month, in 10 to 12 lines. Say what you do every week, what you will do on a particular day, what you will not do, what you used to do last year, and what will happen if it rains. Use at least four different frequency expressions and at least one ከ- or ካል- clause.", modelAnswer: "በየቀኑ አማርኛ አጠናለሁ።\nጠዋት ጠዋት ስፖርት እሠራለሁ።\nብዙውን ጊዜ ምሳ እቤት እበላለሁ።\nአልፎ አልፎ ሲኒማ ቤት እገባለሁ።\nበሚቀጥለው ሳምንት ጥምቀት ነው። ያበሻ ልብስ እለብሳለሁ።\nከጥምቀት በኋላ ወደ ላንጋኖ እንሄዳለን።\nበመኪና እንሄዳለን፤ ሁለት ቀን ይወስዳል።\nካልዘነበ እዋኛለሁ። ከዘነበ ግን መጽሐፍ አነባለሁ።\nዘንድሮ ወደ ላሊበላ አልሄድም፤ ወደፊት ግን እሄዳለሁ።\nአምና በየቀኑ እሮጥ ነበር፤ አሁን አልሮጥም።\nከሁለት ወር በኋላ ወደ አገሬ እመለሳለሁ።", modelAnswerEn: "Every day I study Amharic. Every morning I do sport. Most of the time I eat lunch at home. Now and then I go to the cinema. Next week is Timket. I will wear traditional dress. After Timket we will go to Langano. We will go by car; it takes two days. If it does not rain I will swim. But if it rains I will read a book. This year I will not go to Lalibela, but in the future I will. Last year I used to run every day; now I do not run. In two months I will go back to my country.", checklist: ["Four different frequency expressions", "At least six imperfect verbs", "At least two negatives with አ- … -ም", "At least one ከ- or ካል- clause", "At least one “used to” with ነበር", "Each sentence ends with ።"], source: "original" }
  };

  // ================= TOGETHER =================
  L.sections.together = {
    deck: deckOf("together"),
    writing: { id: "l06-together-w", type: "open", prompt: "Guided writing: a letter inviting a friend to come with you on a trip.\n\n**Plan:** 1. Greeting. 2. Where you will go and when. 3. How you will travel and how long it takes. 4. What you will do there, with two or three verbs. 5. What you will not do. 6. A condition with ከ- or ካል-. 7. Ask them to come. 8. Closing.", modelAnswer: "ሰላም ማርታ!\nበሚቀጥለው ወር ወደ ላንጋኖ እሄዳለሁ።\nበመኪና እሄዳለሁ። ሁለት ቀን ይወስዳል።\nበላንጋኖ እዋኛለሁ፤ ብዙ ፎቶ አነሣለሁ፤ መጽሐፍ አነባለሁ።\nወደ ላሊበላ ግን አልሄድም። በጣም ሩቅ ነው።\nካልዘነበ ሦስት ቀን እንቆያለን።\nአንቺም ትመጫለሽ? ከመጣሽ በጣም ደስ ይለኛል።\nይኸው ነው። አመሰግናለሁ።", modelAnswerEn: "Hello Martha! Next month I will go to Langano. I will go by car. It takes two days. At Langano I will swim, take many photographs and read a book. But I will not go to Lalibela. It is very far. If it does not rain we will stay three days. Will you come too? If you come I will be very glad. That is all. Thank you.", checklist: ["Opened with a greeting", "Said where and when, in the imperfect", "Said how you will travel and how long it takes", "Three things you will do there", "One negative with አ- … -ም", "One condition with ከ- or ካል-", "Closed with ይኸው ነው and አመሰግናለሁ"], source: "original" },
    speaking: { id: "l06-together-s", type: "tutorCard", title: "A year of festivals, and your own year", task: "Speaking preparation for a teacher or friend. Part 1: name the six Ethiopian festivals in calendar order and say one sentence in the imperfect about what people do at each. Part 2: describe your own ordinary week, using a different frequency expression in each sentence. Part 3: your partner asks you five questions beginning ምን ታደርጊያለሽ? about different times, and you answer.", phrases: [{ am: "አዲስ ዓመት በመስከረም ነው።", en: "New Year is in September." }, { am: "በመስቀል ትልቅ እሳት አለ።", en: "At Meskel there is a great bonfire." }, { am: "በጥምቀት ወደ ውኃ እንሄዳለን።", en: "At Timket we go to the water." }, { am: "ለፋሲካ አዲስ ልብስ እለብሳለሁ።", en: "For Easter I wear new clothes." }, { am: "ሁልጊዜ / ብዙውን ጊዜ / አልፎ አልፎ …", en: "Always / most of the time / now and then …" }, { am: "ምን ታደርጊያለሽ?", en: "What will you do?" }, { am: "ካልዘነበ …", en: "If it does not rain …" }, { am: "ዘንድሮ … አልሄድም።", en: "This year I will not go to …" }], modelAnswers: [{ am: "በጥምቀት ሁላችንም ያበሻ ልብስ እንለብሳለን። ካህናቱ ታቦቱን ወደ ውኃ ይወስዳሉ። ሕዝቡ ሌሊቱን ሁሉ ይጸልያል።", en: "At Timket all of us wear traditional dress. The priests take the tabot to the water. The people pray all night." }, { am: "በየቀኑ አማርኛ አጠናለሁ። ጠዋት ጠዋት ስፖርት እሠራለሁ። አልፎ አልፎ ሲኒማ ቤት እገባለሁ። ቅዳሜና እሑድ እረፍት አደርጋለሁ።", en: "Every day I study Amharic. Every morning I do sport. Now and then I go to the cinema. At the weekend I rest." }], source: "PDF L6 ለ, መ, ሠ, ረ" }
  };

  window.LESSONS.push(L);
})();
