/* Lesson 5 – ትምህርት አምስት. Source: PDF pages 9–14 unless stated. See docs/data-format.md.
   The full verb lists of this lesson live in content/verbs.js and are browsable in the Grammar Manual;
   only the verbs this lesson actually drills are vocabulary items here. */
window.LESSONS = window.LESSONS || [];
(function () {
  let n = 0;
  function w(am, tr, en, pos, set, section, exAm, exEn, source, extra) {
    n++;
    return Object.assign({ id: "v-l05-" + String(n).padStart(3, "0"), am, tr, en, pos, set, section, example: exAm ? { am: exAm, en: exEn } : undefined, source: source || "PDF L5 p.9", accept: [], acceptTr: [], needsReview: false }, extra || {});
  }
  const V = [
    // ===== vocabulary deck: things you communicate with =====
    w("ስልክ", "silk", "telephone", "noun", "Talking and writing", "vocabulary", "እናቴ ስልክ ደወለችልኝ።", "My mother telephoned me.", "PDF L5 ሰ.3; PDF L3 p.5"),
    w("ተንቀሳቃሽ ስልክ", "tenkesakash silk", "mobile phone", "noun", "Talking and writing", "vocabulary", "ተንቀሳቃሽ ስልኬ አዲስ ነው።", "My mobile phone is new.", "PDF L5 p.10; VB line 200", { forms: [{ am: "ሞባይል", tr: "mobayl", en: "mobile (the everyday word)" }, { am: "የእጅ ስልክ", tr: "ye-ij silk", en: "hand phone" }], accept: ["ሞባይል", "የእጅ ስልክ"] }),
    w("ኢሜል", "imel", "email", "noun", "Talking and writing", "vocabulary", "ዛሬ ብዙ ኢሜል ጻፍኩ።", "Today I wrote many emails.", "PDF L5 p.10; ሐ.5"),
    w("ደብዳቤ", "debdabie", "letter", "noun", "Talking and writing", "vocabulary", "ለወንድሜ ደብዳቤ ጻፍኩ።", "I wrote a letter to my brother.", "PDF L5 p.10; VB line 178"),
    w("ኮምፒውተር", "kompiuter", "computer", "noun", "Talking and writing", "vocabulary", "ኮምፒውተሩ ጠረጴዛ ላይ አለ።", "The computer is on the table.", "PDF L5 p.10; VB line 185"),
    w("ላፕቶፕ", "laptop", "laptop", "noun", "Talking and writing", "vocabulary", "ላፕቶፑ ትንሽ ነው።", "The laptop is small.", "PDF L5 p.10; VB line 166"),
    w("ቴሌቪዥን", "tielievizhin", "television", "noun", "Talking and writing", "vocabulary", "ቴሌቪዥን አየሁ።", "I watched television.", "PDF L5 p.10; VB line 187"),
    w("ጋዜጣ", "gazieta", "newspaper", "noun", "Talking and writing", "vocabulary", "ጋዜጣ አነበብኩ።", "I read the newspaper.", "VB line 244; VB line 219"),
    w("መጽሔት", "metshiet", "magazine", "noun", "Talking and writing", "vocabulary", "መጽሔቱን ወሰድኩት።", "I took the magazine.", "VB line 245", { accept: ["መፅሔት"] }),
    w("ቁልፍ", "kulf", "key", "noun", "Talking and writing", "vocabulary", "ቁልፉን ረሳሁት።", "I forgot the key.", "PDF L5 p.10; VB line 202"),
    w("ሰዓት", "seat", "watch, clock; hour", "noun", "Talking and writing", "vocabulary", "ሰዓቴን ረሳሁት።", "I forgot my watch.", "PDF L5 p.10; VB line 196"),
    w("ነገር", "neger", "thing, matter", "noun", "Talking and writing", "vocabulary", "ከቤቴ ብዙ ነገር አመጣሁ።", "I brought many things from my house.", "PDF L5 p.10; VB line 184"),
    w("የቤት ዕቃ", "yebiet ika", "furniture", "noun", "Talking and writing", "vocabulary", "የቤት ዕቃ ገዛሁ።", "I bought furniture.", "PDF L5 p.10; VB line 183"),
    w("ስብሰባ", "sibseba", "meeting", "noun", "Talking and writing", "vocabulary", "የስብሰባው ሰዓት ደረሰ?", "Is it time for the meeting?", "PDF L5 p.10; ሠ.6"),
    w("ታካሚ", "takami", "patient", "noun", "Talking and writing", "vocabulary", "ሐኪሙ ታካሚውን አዳነ።", "The doctor saved the patient.", "PDF L5 p.10; ለ.14"),
    w("መድኃኒት", "medhanit", "medicine", "noun", "Talking and writing", "vocabulary", "መድኃኒቱን ወሰድሽ?", "Did you take the medicine?", "PDF L5 p.9; ረ.18", { accept: ["መድሃኒት"] }),
    w("አትክልት", "atkilt", "vegetable", "noun", "Talking and writing", "vocabulary", "አትክልት ከገበያ ገዛሁ።", "I bought vegetables at the market.", "PDF L5 p.10; ለ.8", { sourceOriginal: "አትክል", note: "Verbs.docx line 181 prints አትክል without the final ት (corrections log C-08)." }),
    w("ፍራፍሬ", "firafirie", "fruit", "noun", "Talking and writing", "vocabulary", "አትክልትና ፍራፍሬ ገዛሁ።", "I bought vegetables and fruit.", "PDF L5 p.10; ሐ.8"),
    w("ሙዝ", "muz", "banana", "noun", "Talking and writing", "vocabulary", "ወንድሜ ሁለት ኪሎ ሙዝ ገዛልኝ።", "My brother bought me two kilos of bananas.", "PDF L5 ሰ.6"),
    w("ኪሎ", "kilo", "kilo", "noun", "Talking and writing", "vocabulary", "ሁለት ኪሎ ሙዝ።", "Two kilos of bananas.", "PDF L5 ሰ.6"),
    w("ሌባ", "lieba", "thief", "noun", "Talking and writing", "vocabulary", "ሌባው ቁልፌን ሰረቀ።", "The thief stole my key.", "PDF L5 p.10; VB line 180"),
    w("አስቤዛ", "asbieza", "groceries, household shopping", "noun", "Talking and writing", "vocabulary", "አስቤዛ ገዛሁ።", "I bought the groceries.", "VB line 242"),
    w("ተክል", "tekil", "plant", "noun", "Talking and writing", "vocabulary", "ተክሉ አረንጓዴ ነው።", "The plant is green.", "VB line 243"),
    w("ብክለት", "biklet", "pollution", "noun", "Talking and writing", "vocabulary", "በከተማው ብክለት አለ።", "There is pollution in the city.", "VB line 247"),
    w("ማደያ", "madeya", "petrol station", "noun", "Talking and writing", "vocabulary", "ማደያው ከዚህ ቅርብ ነው።", "The petrol station is near here.", "VB line 248"),
    w("ጦርነት", "tornet", "war", "noun", "Talking and writing", "vocabulary", "ስለ ጦርነት አነበብኩ።", "I read about the war.", "VB line 249"),

    // ===== story deck: the wedding invitation =====
    w("ሠርግ", "serg", "wedding", "noun", "The wedding", "story", "ሠርጉ ቅዳሜ ነው።", "The wedding is on Saturday.", "VB line 160", { accept: ["ሰርግ"] }),
    w("ሽምግልና", "shimgilina", "shimgilina, the visit of the elders to ask for the bride", "noun", "The wedding", "story", "ሽምግልና ከሠርግ በፊት ነው።", "The shimgilina comes before the wedding.", "VB line 158"),
    w("ጥሎሽ", "tilosh", "telosh, the engagement gifts given to the bride", "noun", "The wedding", "story", "ጥሎሽ ወርቅ እና ልብስ ነው።", "The telosh is gold and clothes.", "VB line 159"),
    w("መልስ", "mels", "mels, the celebration after the wedding; also change (money); answer", "noun", "The wedding", "story", "መልስ ከሠርግ በኋላ ነው።", "The mels comes after the wedding.", "VB line 156; PDF L5 p.9"),
    w("ቅልቅል", "kilkil", "kelkel, the gathering that “mixes” the two families a few days later", "noun", "The wedding", "story", "ቅልቅል ከመልስ በኋላ ነው።", "The kelkel comes after the mels.", "VB line 157"),
    w("ቀለበት", "kelebet", "ring", "noun", "The wedding", "story", "ቀለበቷ ወርቅ ነው።", "Her ring is gold.", "PDF L5 p.9; VB line 194"),
    w("ወርቅ", "werk", "gold", "noun", "The wedding", "story", "ቀለበቱ ከወርቅ ነው።", "The ring is made of gold.", "PDF L5 p.9; VB line 188"),
    w("ብር", "birr", "birr (the money); silver", "noun", "The wedding", "story", "ለመጽሐፉ ስንት ብር ከፈልሽ?", "How many birr did you pay for the book?", "PDF L5 p.9; ሠ.25; VB line 193"),
    w("ሀብል", "habil", "necklace", "noun", "The wedding", "story", "ሀብሏ ወርቅ ነው።", "Her necklace is gold.", "PDF L5 p.9; VB line 195", { accept: ["ሐብል", "ሃብል"], note: "Dictionaries list both ሀብል and ሐብል; the two sound the same (corrections log C-13)." }),
    w("ቀበቶ", "kebeto", "belt", "noun", "The wedding", "story", "ቀበቶው ጥቁር ነው።", "The belt is black.", "VB line 194"),
    w("ጫማ", "chama", "shoes", "noun", "The wedding", "story", "አዲስ ጫማ ገዛሁ።", "I bought new shoes.", "PDF L5 p.9; VB line 204"),
    w("ባሕላዊ", "bahilawi", "traditional, cultural", "adj", "The wedding", "story", "ባሕላዊ ልብስ ለበስኩ።", "I wore traditional clothes.", "PDF L5 p.9; VB line 205", { accept: ["ባህላዊ"] }),
    w("ዘመናዊ", "zemenawi", "modern", "adj", "The wedding", "story", "ዘመናዊ ሠርግ ነበር።", "It was a modern wedding.", "PDF L5 p.9; VB line 206"),
    w("ጥንታዊ", "tintawi", "ancient, very old", "adj", "The wedding", "story", "ጥንታዊ ወግ ነው።", "It is an ancient custom.", "PDF L5 p.10; VB line 163"),
    w("ዝግጁ", "zigiju", "ready", "adj", "The wedding", "story", "ተዘጋጀሽ? አዎ፤ ዝግጁ ነኝ።", "Are you ready? Yes, I am ready.", "PDF L5 p.10; ሠ.16"),
    w("ጉዞ", "guzo", "journey, trip", "noun", "The wedding", "story", "ለጉዞው ብዙ ነገር አዘጋጀሁ።", "I prepared many things for the trip.", "PDF L5 መ.19; PDF L6 p.15"),
    w("ፒያሳ", "Piassa", "Piassa, the old shopping quarter of Addis Ababa", "name", "The wedding", "story", "ወደ ፒያሳ ሄድኩ።", "I went to Piassa.", "PDF L5 ሐ.8"),
    w("ሐዋሳ", "Hawassa", "Hawassa, a lakeside city south of Addis Ababa", "name", "The wedding", "story", "ሐዋሳ በሄድኩ ጊዜ ምን አየሁ?", "What did I see when I went to Hawassa?", "PDF L5 መ.24"),
    w("ድሬዳዋ", "Dire Dawa", "Dire Dawa, a city in eastern Ethiopia", "name", "The wedding", "story", "ድሬዳዋ ማንን አገኘሽ?", "Whom did you meet in Dire Dawa?", "PDF L5 መ.25"),
    w("ከመሶቡ አይጡ", "kemesobu ayitu", "a blessing at a wedding: “may they never lack from the mesob”, the basket the food is served from", "expr", "The wedding", "story", "ከመሶቡ አይጡ!", "May they never go without!", "VB line 189", { note: "Printed in Verbs.docx without a translation. A teacher confirmed this reading." }),

    // ===== culture deck: the wedding, step by step =====
    w("ሙሽራ", "mushira", "bride; bridegroom", "noun", "Wedding customs", "culture", "ሙሽራዋ ባሕላዊ ልብስ ለበሰች።", "The bride wore traditional clothes.", "FSI Vol. 1 (not in the learner's files)"),
    w("ሽማግሌ", "shimagle", "elder; one of the elders who go to ask for the bride", "noun", "Wedding customs", "culture", "ሽማግሌዎቹ ወደ ቤቷ ሄዱ።", "The elders went to her house.", "Built on ሽምግልና (VB line 158); FSI Vol. 1"),
    w("ጋብቻ", "gabicha", "marriage", "noun", "Wedding customs", "culture", "ጋብቻ ትልቅ ነገር ነው።", "Marriage is a big thing.", "FSI Vol. 1 (not in the learner's files)"),
    w("እንኳን ደስ አለሽ", "inkuan des alesh", "congratulations! (to a woman)", "expr", "Wedding customs", "culture", "እንኳን ደስ አለሽ!", "Congratulations!", "PDF L5 ሸ.6 (እንኳን ደስ አለህ)", { forms: [{ am: "እንኳን ደስ አለህ", tr: "inkuan des aleh", en: "congratulations! (to a man)" }], accept: ["እንኳን ደስ አለህ"] }),
    w("ስጦታ", "sitota", "gift", "noun", "Wedding customs", "culture", "ስጦታ ሰጠኋት።", "I gave her a gift.", "FSI Vol. 1 (not in the learner's files)"),
    w("ቤተሰብ", "bieteseb", "family", "noun", "Wedding customs", "culture", "ሁለቱ ቤተሰቦች ተገናኙ።", "The two families met.", "PDF L2 p.1; PDF L3 ለ"),
    w("ወግ", "weg", "custom, tradition", "noun", "Wedding customs", "culture", "ጥንታዊ ወግ ነው።", "It is an ancient custom.", "FSI Vol. 1 (not in the learner's files)"),
    w("ገና", "gena", "not yet, still; also Christmas", "adv", "Wedding customs", "culture", "ሰዓት ገና ነው።", "It is not time yet.", "PDF L5 p.10; ሠ.7"),
    w("ግን", "gin", "but", "conj", "Wedding customs", "culture", "ዛሬ አለሁ፤ ነገ ግን የለሁም።", "I am here today, but not tomorrow.", "PDF L5 p.10; ሐ.15; VB line 201"),

    // ===== grammar deck: when it happened =====
    w("ዛሬ", "zarie", "today", "adv", "When it happened", "grammar", "ዛሬ ብዙ ኢሜል ጻፍኩ።", "Today I wrote many emails.", "PDF L5 p.9; VB line 154"),
    w("ትላንት", "tilant", "yesterday", "adv", "When it happened", "grammar", "ትላንት ገበያ ሄድኩ።", "Yesterday I went to the market.", "PDF L5 p.10; VB line 179", { accept: ["ትናንት"] }),
    w("ከትላንት ወዲያ", "ketilant wedeya", "the day before yesterday", "expr", "When it happened", "grammar", "ከትላንት ወዲያ መጣሁ።", "I came the day before yesterday.", "PDF L5 p.9; VB line 161"),
    w("ባለፈው ሳምንት", "balefew samint", "last week", "expr", "When it happened", "grammar", "ባለፈው ሳምንት ሁለት መጽሐፍ ገዛሁ።", "Last week I bought two books.", "PDF L5 p.9; ሐ.2; VB line 162"),
    w("ወር", "wer", "month", "noun", "When it happened", "grammar", "ባለፈው ወር ሁለት መኪና ገዙ።", "Last month they bought two cars.", "PDF L5 ለ.3"),
    w("በዚህ ሳምንት", "bezih samint", "this week", "expr", "When it happened", "grammar", "በዚህ ሳምንት ብዙ ሠራሁ።", "I worked a lot this week.", "PDF L5 p.10; VB line 209"),
    w("በጥንት ጊዜ", "betint gizie", "in ancient times", "expr", "When it happened", "grammar", "በጥንት ጊዜ ጦርነት ነበር።", "In ancient times there was war.", "PDF L5 p.10; VB line 164"),
    w("በድሮ ጊዜ", "bedro gizie", "in the old days", "expr", "When it happened", "grammar", "በድሮ ጊዜ ስልክ የለም ነበር።", "In the old days there was no telephone.", "PDF L5 p.10; VB line 165"),
    w("መቼ", "mechie", "when?", "adv", "When it happened", "grammar", "መቼ ተመለስሽ?", "When did you come back?", "PDF L5 p.10; መ.18; VB line 210"),
    w("ቶሎ", "tolo", "quickly, soon", "adv", "When it happened", "grammar", "ቶሎ እንገናኛለን።", "We will meet soon.", "PDF L5 p.10; ሐ.17; VB line 167"),
    w("ከዚያ", "kezia", "then, after that", "conj", "When it happened", "grammar", "ገበያ ሄድኩ፤ ከዚያ ወደ ቤት ተመለስኩ።", "I went to the market; then I came back home.", "PDF L5 p.9; VB line 171"),
    w("ከዚያም", "keziam", "and then", "conj", "When it happened", "grammar", "ከዚያም ቡና ጠጣሁ።", "And then I drank coffee.", "PDF L5 p.9; VB line 172"),
    w("ከዚያ በኋላ", "kezia behuala", "afterwards", "expr", "When it happened", "grammar", "ከዚያ በኋላ ተኛሁ።", "Afterwards I slept.", "PDF L5 p.10; VB line 174"),
    w("ስለዚህ", "silezih", "therefore, so", "conj", "When it happened", "grammar", "ዝናብ መጣ፤ ስለዚህ እቤት ቀረሁ።", "It rained, so I stayed at home.", "PDF L5 p.9; VB line 170"),
    w("ምክንያቱም", "miknyatum", "because", "conj", "When it happened", "grammar", "አልመጣሁም፤ ምክንያቱም ደከመኝ።", "I did not come, because I was tired.", "PDF L5 p.9; VB line 169"),
    w("ዝናብ", "zinab", "rain", "noun", "When it happened", "grammar", "ዝናብ በመጣ ጊዜ ከዛፍ ሥር ነበርኩ።", "When the rain came I was under a tree.", "PDF L5 ሐ.11"),
    w("ጊዜ", "gizie", "time", "noun", "When it happened", "grammar", "ዝናብ በመጣ ጊዜ።", "At the time the rain came.", "PDF L5 ሐ.11; VB line 218"),

    // ===== together deck: the verbs of the day, and how the body feels =====
    w("ሄደ", "hiede", "to go", "verb", "What I did today", "together", "ትላንት ገበያ ሄድኩ።", "Yesterday I went to the market.", "VB line 71; PDF L5 ሐ.1", { sourceOriginal: "በርኩ", note: "PDF Lesson 5 ሐ.1 prints ትላንት ገበያ በርኩ, which is not a word. Corrected to ሄድኩ, as the learner chose (corrections log C-42)." }),
    w("መጣ", "metta", "to come", "verb", "What I did today", "together", "ከቤት እየመጣሁ ነው።", "I am coming from home.", "VB line 17; PDF L5 ሐ.19", { note: "Written the same as መታ “to hit” in this transliteration system (corrections log C-06)." }),
    w("በላ", "bella", "to eat", "verb", "What I did today", "together", "ምሳዬን እየበላሁ ነው።", "I am eating my lunch.", "VB line 15; PDF L5 ሐ.18"),
    w("ጠጣ", "tetta", "to drink", "verb", "What I did today", "together", "ከምሳ በኋላ ቡና አልጠጣሁም።", "After lunch I did not drink coffee.", "VB line 4; PDF L5 ሐ.6"),
    w("ሰጠ", "sette", "to give", "verb", "What I did today", "together", "መጽሐፍ ለማርታ ሰጠሁ።", "I gave a book to Martha.", "VB line 41; PDF L5 ለ.15"),
    w("ገዛ", "gezza", "to buy", "verb", "What I did today", "together", "አዲስ ልብስ ገዛሁ።", "I bought new clothes.", "VB line 56; PDF L5 ለ.12"),
    w("አየ", "ayye", "to see", "verb", "What I did today", "together", "አዲስ ቤት አየሁ።", "I saw a new house.", "PDF L5 p.9; ለ.16"),
    w("ሰማ", "semma", "to hear", "verb", "What I did today", "together", "ጠዋት ዜና ሰማሁ።", "In the morning I heard the news.", "VB line 14; PDF L6 ሐ.5"),
    w("ጻፈ", "tsafe", "to write", "verb", "What I did today", "together", "ዛሬ ብዙ ኢሜል ጻፍኩ።", "Today I wrote many emails.", "VB line 75; PDF L5 ሐ.5"),
    w("ከፈተ", "keffete", "to open", "verb", "What I did today", "together", "በሩን ከፈትኩና ገባሁ።", "I opened the door and went in.", "PDF L5 p.9; ሐ.4"),
    w("ረሳ", "ressa", "to forget", "verb", "What I did today", "together", "መጽሐፉን ጠረጴዛ ላይ ረሳሁት።", "I forgot the book on the table.", "VB line 9; PDF L5 ሰ.1"),
    w("ወሰደ", "wessede", "to take away", "verb", "What I did today", "together", "መጽሐፉን ወሰድኩት።", "I took the book.", "VB line 116; PDF L5 ሰ.10"),
    w("ጠየቀ", "teyyeke", "to ask; to visit a sick person", "verb", "What I did today", "together", "ሐኪም ጠየቀች።", "She asked the doctor.", "VB line 117; PDF L5 ለ.20"),
    w("ደወለ", "dewwele", "to telephone", "verb", "What I did today", "together", "እናቴ ስልክ ደወለችልኝ።", "My mother telephoned me.", "VB line 113; PDF L5 ሰ.3"),
    w("አጠና", "atenna", "to study", "verb", "What I did today", "together", "አማርኛ እያጠናሁ ነው።", "I am studying Amharic.", "VB line 26; PDF L5 መ.23"),
    w("አጸዳ", "atsedda", "to clean", "verb", "What I did today", "together", "ቤቱን አጸዳሁ።", "I cleaned the house.", "VB line 25; PDF L5 ሐ.9", { accept: ["አፀዳ"] }),
    w("ጠረገ", "terrege", "to sweep", "verb", "What I did today", "together", "እኛ ቤት ጠረግን።", "We swept the house.", "PDF L5 p.9; ለ.11"),
    w("አመጣ", "ametta", "to bring", "verb", "What I did today", "together", "ከቤቴ ብዙ ነገር አመጣሁ።", "I brought many things from my house.", "VB line 20; PDF L6 ሐ.7"),
    w("አስቀመጠ", "askemmete", "to put, to place", "verb", "What I did today", "together", "መጽሐፉን ከጠረጴዛ ሥር አስቀመጥኩ።", "I put the book under the table.", "VB line 149; PDF L6 ሐ.9", { sourceOriginal: "አስቀመጠኩ", note: "PDF Lesson 6 ሐ.9 prints አስቀመጠኩ; the regular form is አስቀመጥኩ (corrections log C-52)." }),
    w("ተመለሰ", "temellese", "to come back, to return", "verb", "What I did today", "together", "መቼ ተመለስሽ?", "When did you come back?", "VB line 139; PDF L5 መ.18"),
    w("አገኘ", "agegnne", "to find, to meet", "verb", "What I did today", "together", "ከቢሮ እየመጣሁ ጓደኞቼን አገኘሁ።", "Coming from the office I met my friends.", "VB line 32; PDF L5 ሐ.30"),
    w("ነበረ", "nebbere", "was, were; there was", "verb", "What I did today", "together", "ዝናብ በመጣ ጊዜ ከዛፍ ሥር ነበርኩ።", "When the rain came I was under a tree.", "VB line 88; PDF L5 ሐ.11"),
    w("ገባ", "gebba", "to go in, to enter; to be understood", "verb", "What I did today", "together", "በሩን ከፈትኩና ገባሁ።", "I opened the door and went in.", "VB line 10; PDF L5 ሐ.4"),
    w("ተማረ", "temmare", "to learn", "verb", "What I did today", "together", "አማርኛ እየተማርኩ ነው።", "I am learning Amharic.", "VB line 131; PDF L5 ሐ.21"),
    w("ረዳ", "redda", "to help", "verb", "What I did today", "together", "እናትና አባቴን እየረዳሁ ነው።", "I am helping my mother and father.", "VB line 16; PDF L5 ሐ.20"),
    w("ደከመ", "dekkeme", "to be tired (said with an object ending: ደከመኝ = I am tired)", "verb", "How the body feels", "together", "ደከማችሁ?", "Are you tired?", "PDF L5 p.14; ሸ.3"),
    w("ራበ", "rabe", "to be hungry (ራበኝ = I am hungry)", "verb", "How the body feels", "together", "ራበኝ።", "I am hungry.", "PDF L5 p.14"),
    w("ጠማ", "temma", "to be thirsty (ጠማኝ = I am thirsty)", "verb", "How the body feels", "together", "ውኃ ጠማሽ?", "Are you thirsty?", "PDF L5 p.14; ሸ.5"),
    w("በረደ", "berrede", "to be cold (በረደኝ = I am cold)", "verb", "How the body feels", "together", "በረደሽ?", "Are you cold?", "PDF L5 p.14; ሸ.4"),
    w("አመመ", "ammeme", "to be ill (አመመኝ = I am ill)", "verb", "How the body feels", "together", "ምንሽን አመመሽ?", "What hurts?", "PDF L5 p.14; ሸ.7"),
    w("ተሻለ", "teshale", "to be better (ተሻለኝ = I feel better)", "verb", "How the body feels", "together", "ትንሽ ተሻለሽ?", "Do you feel a little better?", "PDF L5 p.14; ሸ.2"),
    w("ተመቸ", "temechhe", "to be comfortable, to suit (ተመቸኝ = it suits me)", "verb", "How the body feels", "together", "አልተመቸሽም?", "Is it not comfortable for you?", "PDF L5 p.14; ሸ.10"),
    w("ደስ አለ", "des ale", "to be glad (ደስ አለኝ = I am glad)", "verb", "How the body feels", "together", "ወደዚህ አገር ስለመጣሁ ደስ ብሎኛል።", "I am glad that I came to this country.", "PDF L5 p.14; ሐ.16"),
    w("እጅ", "ij", "hand", "noun", "How the body feels", "together", "እጅሽን ታጠብሽ?", "Did you wash your hands?", "PDF L5 p.10; መ.13; VB line 197"),
    w("እግር", "igir", "foot, leg", "noun", "How the body feels", "together", "በእግሬ ወደ ቤቴ ሄድኩ።", "I went home on foot.", "PDF L5 p.10; ሐ.14; VB line 198"),
    w("ገላ", "gela", "body", "noun", "How the body feels", "together", "ገላህን ታጠብክ?", "Did you take a bath?", "PDF L5 p.10; መ.14; VB line 199", { forms: [{ am: "ሰውነት", tr: "sewnet", en: "body" }, { am: "አካል", tr: "akal", en: "body" }], accept: ["ሰውነት", "አካል", "ዓካል"], note: "Verbs.docx writes ዓካል; dictionaries give አካል. The two sound the same (corrections log C-10)." })
  ];
  const id = am => { const v = V.find(x => x.am === am); if (!v) throw new Error("no vocab " + am); return v.id; };
  const ids = (...ams) => ams.map(id);
  const deckOf = s => V.filter(v => v.section === s).map(v => v.id);

  const L = {
    id: "lesson05", number: 5, titleAm: "ትምህርት አምስት", titleEn: "Lesson 5", subtitleEn: "What happened: the past tense, and saying it to whom",
    theme: { en: "Technology, communication and celebrations", am: "መገናኛ እና በዓል" },
    sectionThemes: {
      vocabulary: { en: "Things you communicate with", am: "የመገናኛ ነገሮች" },
      story: { en: "A wedding invitation by telephone", am: "የሠርግ ጥሪ" },
      culture: { en: "An Ethiopian wedding, step by step", am: "የኢትዮጵያ ሠርግ" },
      grammar: { en: "Saying when it happened", am: "መቼ እንደሆነ" },
      together: { en: "Telling the story of your day", am: "የቀኔ ታሪክ" }
    },
    goals: [
      { am: "ትላንት ያደረግሁትን መናገር እችላለሁ።", en: "I can say what I did yesterday, using the past tense." },
      { am: "አሉታዊ ያለፈ ጊዜ መጠቀም እችላለሁ።", en: "I can say what I did not do." },
      { am: "አሁን የማደርገውን መናገር እችላለሁ።", en: "I can say what I am doing right now." },
      { am: "ለማን እንዳደረግሁት መናገር እችላለሁ።", en: "I can say who I did it to or for, using the object endings." },
      { am: "ስለ ስሜቴ መናገር እችላለሁ።", en: "I can say that I am tired, hungry, cold or glad." }
    ],
    warmup: [
      { am: "ትላንት የት ሄድሽ?", en: "Where did you go yesterday?" },
      { am: "ዛሬ ቁርስ ምን በላሽ?", en: "What did you eat for breakfast today?" },
      { am: "አሁን ምን እያደረግሽ ነው?", en: "What are you doing now?" }
    ],
    vocab: V,
    // Words used in this lesson that are not Lesson 5 vocabulary. See the note in content/lesson01.js.
    // The conjugated verb forms below are the ones this lesson teaches; they are attested in the PDF
    // exercises named in each grammar point.
    allowWords: ["ብሎኝ", 
      // perfect forms drilled in this lesson, all from the PDF exercises
      "ሄድኩ", "ሄድሽ", "ሄድክ", "ሄደች", "ሄድን", "ሄዳችሁ", "ሄዱ", "ሄደ", "አልሄድኩም",
      "መጣሁ", "መጣሽ", "መጣህ", "መጣች", "መጡ", "ገዛሁ", "ገዛሽ", "ገዛች", "ገዙ", "ገዛልኝ", "ገዛልህ",
      "በላሁ", "በላሽ", "በላህ", "በላች", "ጠጣሁ", "ጠጣህ", "አልጠጣሁም", "ሰጠሁ", "ሰጠኋት", "ሰጠች",
      "አየሁ", "አየሽ", "አየህ", "አየኋት", "ሰማሁ", "ሰሙ", "ጻፍኩ", "ከፈትኩ", "ከከፈትኩ", "ከፈተች",
      "ረሳሁ", "ረሳሁት", "ወሰድኩ", "ወሰድኩት", "ወሰደ", "ጠየቀች", "ደወለች", "ደወለችልኝ",
      "አጠናሁ", "አጸዳሁ", "ጠረግኩ", "ጠረግን", "አመጣሁ", "አመጣህ", "አስቀመጥኩ", "አስቀመጥክ", "አስቀመጠ",
      "ተመለስኩ", "ተመለስክ", "ተመለሳችሁ", "አገኘሁ", "አገኛችሁ", "አገኘች", "ነበርኩ", "ነበርሽ", "ነበርክ", "ነበር",
      "ገባሁ", "ገባህ", "ተማርኩ", "ረዳሁ", "ረዳሽ", "ሰበሩ", "ሰበረች", "ቀመሰች", "አዳነ", "አገባ", "አስገባ", "ቈረጠ", "ወደድኩ",
      "ጨረስኩ", "ጨረስሽ", "ጨረስክ", "ከፈልኩ", "ከፈልሽ", "ከፈልክ", "ለበስኩ", "ለበስሽ", "ለበስክ", "ታጠብሽ", "ታጠብክ",
      "ቀረሁ", "ተኛሁ", "አነበብኩ", "አነበብክ", "ዘገየሁ", "ዘገየህ", "አመሸህ", "ዋልክ", "አደርክ", "ደረሰ", "ደረስክ", "አልደረስክም",
      "ተዘጋጀህ", "ተዘጋጀሽ", "ሰረቀ", "አልኩ", "አልሽ", "አሉ", "ሰጠሁት",
      // progressive forms, from PDF ሐ.18–30 and መ
      "እየበላሁ", "እየመጣሁ", "እየረዳሁ", "እየተማርኩ", "እየጻፍኩ", "እየጨረስኩ", "እያፈላሁ", "እያነበብኩ", "እየሄድኩ", "እያጠናሁ",
      "እያደረግሽ", "እያደረግክ", "እየመጣሽ", "እያጠናህ", "እየመጣን", "እያፈላሽ", "እየተመለሳችሁ", "እየቆረጡ", "እየሄዳችሁ", "እየሄድሽ",
      "እየበላህ", "እየበሉ", "እየጠጣህ", "እየዘነበ", "እየለመድን", "እያደረጋችሁ", "እየጻፍክ",
      // object endings, from PDF ሰ
      "ረዳሽ", "ረዳኸኝ", "ከረዳኸኝ", "ማርታን", "ታካሚውን", "መጽሐፉን", "መጽሔቱን", "ቁልፉን", "ቁልፌን", "ሰዓቴን", "ምሳዬን",
      "በሩን", "መስኮቱን", "ቤቱን", "ዛፉን", "ልብሱን", "ሥራውን", "ሥራዬን", "ወጡን", "ጫማውን", "ጠረጴዛውን", "ማንን", "እጅሽን", "ገላህን",
      "አባትህን", "አባቴን", "ጓደኞቼን", "እናትና", "እኅቴ", "ለእኅቴ", "ለማርታ", "ለወንድሜ", "ለልጆቹ",
      // impersonal verbs with their object endings
      "ደከመኝ", "ደከማችሁ", "ራበኝ", "ጠማኝ", "ጠማሽ", "በረደኝ", "በረደሽ", "አመመኝ", "አመመህ", "አመመሽ", "ምንሽን", "ምንህን",
      "ተሻለኝ", "ተሻለህ", "ተሻለሽ", "ተመቸኝ", "አልተመቸሽም", "አልተመቸህም", "ገባኝ", "ገባህ", "ገባሽ", "ካመመህ",
      "አለኝ", "ብሎኛል", "ስለመጣሁ", "ስለጨረስኩ", "ስለዘገየሁ", "ስለመጣህ", "ስለመጣችሁ",
      // time-connector frames
      "ከበላሁ", "ከምሳ", "ከቁርስ", "ከቢሮ", "ከፒያሳ", "ከገበያ", "ከቤት", "ከዛፍ", "በመጣ", "በሄድኩ", "በሄድክ", "ከዚያስ", "ከዚያ በኋላም", "ከዚያ በኋላስ",
      "ከዚያም", "ወዲያ", "ባለፈው", "ሳምንት", "ጠዋት", "ማታ", "እቤት", "እገበያ", "እክፍል", "እቢሮ", "ወደዚህ", "አገር",
      // words from other lessons that appear in an example or a quoted exercise
      "ዜና", "ከተማው", "ሙሽራዋ", "ሽማግሌዎቹ", "ቤተሰቦች", "ተገናኙ", "ሄዱ", "ለበሰች", "ሰጠኋት", "ስልኬ", "ላፕቶፑ",
      "ኮምፒውተሩ", "መጽሐፉ", "ማደያው", "ተክሉ", "ሌባው", "ሠርጉ", "ቀለበቷ", "ቀለበቱ", "ሀብሏ", "ቀበቶው", "መጽሐፎች", "ጓደኛዬ",
      "እንገናኛለን", "ይጣፍጣል", "አዘጋጀሁ", "ለጉዞው", "ማንኪያ", "ኪሎ", "ቡና", "ሻይ", "እንጀራ", "ወጥ", "ልብስ", "ጫማ", "ገበያ",
      // goal and section labels
      "ያደረግሁትን", "አሉታዊ", "ያለፈ", "የማደርገውን", "እንዳደረግሁት", "ስሜቴ", "እንደሆነ", "መገናኛ", "በዓል", "ነገሮች", "ጥሪ", "ቀኔ", "ታሪክ",
      // bare endings and stems quoted inside the grammar explanations
      "ኩ", "ሽ", "ክ", "ች", "ን", "አችሁ", "ኝ", "ህ", "ው", "አት", "አቸው", "ዎት", "አል", "እየ", "ሁ", "ት",
      "ሰጥ", "ሄድ", "በል", "ጠጣ", "ገዛ", "ጻፍ", "ከፈት", "አልሰጠሁም", "አልገዛሁም", "አልሄድኩም", "አላየሁም", "አልሰማሁም",
      // the complete negative past tables shown in grammar point 1
      "አልሄድክም", "አልሄድሽም", "አልሄደም", "አልሄደችም", "አልሄድንም", "አልሄዳችሁም", "አልሄዱም", "አልሰጠም",
      "አልገዛህም", "አልገዛሽም", "አልገዛም", "አልገዛችም", "አልገዛንም", "አልገዛችሁም", "አልገዙም",
      "አልመጣሁም", "አልጠጣሁም", "አልገዛሁም", "አልሠራሁም", "አልቆየሁም", "አልደረስክም", "አልተመቸኝም", "የለሁም", "የለኝም",
      // the ነገረች object-ending table from Verbs.docx
      "ነገረች", "ነገረችኝ", "ነገረችህ", "ነገረችሽ", "ነገረችው", "ነገረቻት", "ነገረችን", "ነገረቻችሁ", "ነገረቻቸው", "ነገረችዎት",
      "ቻት", "ቻቸው", "ኋት", "ኋቸው", "ገዛል", "ደወለችላት", "ወደድኩት", "ወደድሽው", "ላኩልሽ", "አየኋቸው", "ሠርጉን",
      // progressive forms shown in the grammar table and answers
      "እየበላ", "እየበላህ", "እየበላሽ", "እየበላች", "እየበላን", "እየበላችሁ", "እየተማረች", "እያየሁ", "እየሠራሁ", "እየዘነበ",
      // grammar-point titles, and verbs quoted in an explanation
      "የተወሰነ", "ተሳቢ", "የተሳቢ", "ቅጥያ", "ግሶች", "የስሜት", "ማያያዣ", "አፈላ", "እመጣለሁ", "እንገናኛለን", "ትመጫለሽ",
      "አደረግሽ", "አደረግክ", "ሠራሁ", "ተነሣሁ", "አነሣሁ", "ቀረሁ", "ተኛሁ", "ነበረኝ", "አብረን", "ጠጣን", "ደከማት", "ብሏት",
      "በማግስቱ", "ተመለሰች", "እስከ", "መጨረሻው", "ሙሽራዋን", "ስጦታውን", "ጓደኛዬን", "አንቺስ", "ከዚህ",
      // the culture reading on weddings and the mesob
      "ደረጃ", "መጀመሪያ", "ይልካል", "ግብዣ", "ይገናኛሉ", "ከሣር", "የተሠራ", "ይቀመጣል", "ይላሉ", "ሽማግሌዎችን", "የወንዱ", "ሴቷ",
      "ሁለቱ", "ሦስት", "አምስት", "ሐሙስ", "ቅዳሜ", "ወንዱ", "መሶቡ", "አይጡ", "በረከት", "መቀላቀል", "ማለት",
      // the full impersonal-verb list from PDF Lesson 5 page 14, quoted in grammar point 5
      "ሞቀ", "ገረመ", "መሰለ", "ሰለቸ", "ቅር", "በቃ", "ሞቀኝ", "ሰለቸኝ", "በቃኝ", "ገረመኝ", "መሰለኝ", "ቅር አለኝ",
      // other words quoted inside an explanation or a deliberately wrong option
      "እራበኛለሁ", "አልበላሁም", "ጸሎት", "አደርጋለሁ", "ብቻ", "ንግግር", "አጣ", "ደግመው", "ተናገሩ", "ጠጡ", "ገባሽ", "ስጦታው"
    ],
    sections: {}
  };

  // ================= VOCABULARY =================
  L.sections.vocabulary = {
    deck: deckOf("vocabulary"),
    practice: [
      { id: "l05-vocab-p1", type: "oddOneOut", prompt: "Three of these you read. Which one do you not?", options: ["ጋዜጣ", "መጽሔት", "ደብዳቤ", "ቁልፍ"], answer: 3, explanation: "ቁልፍ is a key. Newspaper, magazine and letter are all read.", source: "original" },
      { id: "l05-vocab-p2", type: "oddOneOut", prompt: "Which one is not something you buy at the market?", options: ["አትክልት", "ፍራፍሬ", "ሙዝ", "ብክለት"], answer: 3, explanation: "ብክለት is pollution. The other three are food.", source: "original" },
      { id: "l05-vocab-p3", type: "oddOneOut", prompt: "Three of these belong to a wedding. Which one does not?", options: ["ሽምግልና", "ጥሎሽ", "ቅልቅል", "ማደያ"], answer: 3, explanation: "ማደያ is a petrol station. The other three are stages of a wedding.", source: "original" },
      { id: "l05-vocab-p4", type: "matching", prompt: "Match the Amharic word with its English meaning.", pairs: [{ left: "ኢሜል", right: "email" }, { left: "ደብዳቤ", right: "letter" }, { left: "ኮምፒውተር", right: "computer" }, { left: "ስልክ", right: "telephone" }, { left: "ጋዜጣ", right: "newspaper" }, { left: "መጽሔት", right: "magazine" }, { left: "ስብሰባ", right: "meeting" }, { left: "ታካሚ", right: "patient" }], explanation: "Several of these are borrowed words, which makes them easy to recognise in the fidel.", source: "PDF L5 pp. 9–10" },
      { id: "l05-vocab-p5", type: "matching", prompt: "Match each stage of a wedding with what happens.", pairs: [{ left: "ሽምግልና", right: "the elders go to ask for the bride" }, { left: "ጥሎሽ", right: "the gifts are brought to the bride" }, { left: "ሠርግ", right: "the wedding day itself" }, { left: "መልስ", right: "the celebration that follows" }, { left: "ቅልቅል", right: "the two families gather a few days later" }, { left: "ከመሶቡ አይጡ", right: "a blessing spoken over the couple" }], explanation: "This is the order they come in, and it is the order your Verbs.docx lists them in.", source: "VB lines 156–160" },
      { id: "l05-vocab-p6", type: "fillDialogue", prompt: "Complete the telephone call.", lines: [{ speaker: "ማርታ", text: "ሽፍን! ___ ደወልኩልሽ፤ ግን አልነበርሽም።" }, { speaker: "ሽፍን", text: "ይቅርታ! ___ ገበያ ሄድኩ።" }, { speaker: "ማርታ", text: "ምንም አይደለም። የወንድሜ ___ ቅዳሜ ነው!" }, { speaker: "ሽፍን", text: "እንኳን ደስ አለሽ! ___ ገዛሁ።" }, { speaker: "ማርታ", text: "አመሰግናለሁ! ___ በጣም ቆንጆ ነው።" }], bank: ["ትላንት", "ትላንት", "ሠርግ", "ስጦታ", "ስጦታው"], answer: ["ትላንት", "ትላንት", "ሠርግ", "ስጦታ", "ስጦታው"], explanation: "ትላንት is yesterday, ሠርግ is the wedding, ስጦታ is a gift. The last one is definite, ስጦታው, because both speakers now know which gift is meant.", source: "original (patterns from PDF L5 ሰ, ሸ)" },
      { id: "l05-vocab-p7", type: "type", mode: "en", prompt: "What is ጥሎሽ?", answer: "the engagement gifts given to the bride", accept: ["dowry", "the gifts given to the bride", "engagement gifts", "gifts for the bride", "the telosh, gifts to the bride"], explanation: "Verbs.docx glosses it as dowry. In practice it is the gifts, usually gold and clothes, brought to the bride's family before the wedding.", source: "VB line 159" },
      { id: "l05-vocab-p8", type: "type", prompt: "Write in Amharic: “mobile phone”.", answer: "ተንቀሳቃሽ ስልክ", accept: ["ሞባይል", "የእጅ ስልክ"], answerTr: "tenkesakash silk", explanation: "All three are in your Verbs.docx; ሞባይል is what most people say.", source: "VB line 200" },
      { id: "l05-vocab-p9", type: "type", prompt: "Write in Amharic: “I bought vegetables and fruit” (PDF exercise ሐ.8).", answer: "አትክልትና ፍራፍሬ ገዛሁ።", accept: ["አትክልትና ፍራፍሬ ገዛሁ", "አትክልት እና ፍራፍሬ ገዛሁ።"], answerTr: "atkiltina firafirie gezzahu", explanation: "-ና on the end of the first word is the short way to say “and”.", source: "PDF L5 ሐ.8" },
      { id: "l05-vocab-p10", type: "open", prompt: "List six things you used or read today, in Amharic, and say one thing about each.", modelAnswer: "ስልኬ አዲስ ነው።\nላፕቶፑ ጠረጴዛ ላይ አለ።\nጋዜጣ አነበብኩ።\nብዙ ኢሜል ጻፍኩ።\nደብዳቤ ለወንድሜ ጻፍኩ።\nቁልፌን ረሳሁት።", modelAnswerEn: "My phone is new. The laptop is on the table. I read a newspaper. I wrote many emails. I wrote a letter to my brother. I forgot my key.", checklist: ["Six different words from this section", "At least two past-tense verbs", "Each sentence ends with ።"], source: "original" }
    ],
    communication: [
      { id: "l05-vocab-c1", type: "rolePlay", prompt: "Role-play: ማርታ telephones you with news about a wedding.", partnerName: "ማርታ", meName: "ሽፍን", start: "start",
        nodes: {
          start: { partner: "ሽፍን! ትላንት ደወልኩልሽ። የት ነበርሽ?", partnerEn: "Shifin! I called you yesterday. Where were you?", choices: [{ text: "ትላንት ገበያ ነበርኩ። ይቅርታ!", en: "I was at the market yesterday. Sorry!", next: "n1" }, { text: "እቤት ነበርኩ፤ ግን ተኛሁ።", en: "I was at home, but I was asleep.", next: "n1" }] },
          n1: { partner: "ምንም አይደለም። ትልቅ ወሬ አለ! የወንድሜ ሠርግ ቅዳሜ ነው።", partnerEn: "It is nothing. There is big news! My brother's wedding is on Saturday.", choices: [{ text: "እንኳን ደስ አለሽ! የአበበ ሠርግ?", en: "Congratulations! Abebe's wedding?", next: "n2" }, { text: "በጣም ጥሩ! መቼ ነው?", en: "Very good! When is it?", next: "n2" }] },
          n2: { partner: "አዎ። ሽምግልና ባለፈው ወር ነበር። ጥሎሽ ሐሙስ ነው።", partnerEn: "Yes. The shimgilina was last month. The telosh is on Thursday.", choices: [{ text: "ጥሎሽ ምንድን ነው?", en: "What is the telosh?", next: "n3" }, { text: "ገባኝ። ባሕላዊ ሠርግ ነው?", en: "I understand. Is it a traditional wedding?", next: "n3" }] },
          n3: { partner: "ወርቅ፣ ቀለበት፣ ሀብል እና ልብስ ለሙሽራዋ ነው። ባሕላዊ ሠርግ ነው።", partnerEn: "Gold, a ring, a necklace and clothes for the bride. It is a traditional wedding.", choices: [{ text: "በጣም ቆንጆ! ባሕላዊ ሠርግ ነው?", en: "Very lovely! Is it a traditional wedding?", next: "n4" }, { text: "ገባኝ። ብዙ ስጦታ ነው!", en: "I see. That is a lot of gifts!", next: "n4" }] },
          n4: { partner: "ባሕላዊ ልብስ! ሽፍን፣ ትላንት ምን አደረግሽ?", partnerEn: "Traditional clothes! Shifin, what did you do yesterday?", typed: true, model: "ትላንት ገበያ ሄድኩ፤ ከዚያ ቤቴን አጸዳሁ።", next: "end" },
          end: { partner: "ጥሩ! ቅዳሜ እንገናኛለን። ደህና ሁኚ!", partnerEn: "Good! We will meet on Saturday. Goodbye!", end: true, note: "Run it again and take the other branch." }
        }, source: "original (patterns from PDF L5 ሰ, ሠ; wedding words from VB lines 156–160)" },
      { id: "l05-vocab-c2", type: "open", prompt: "Write-it: an email to a friend telling them three things you did yesterday and one thing you did not do.", modelAnswer: "ሰላም ማርታ!\nትላንት ወደ ፒያሳ ሄድኩ። አትክልትና ፍራፍሬ ገዛሁ።\nከዚያ ወደ ቤት ተመለስኩ። ቤቴን አጸዳሁ።\nማታ ብዙ ኢሜል ጻፍኩ።\nግን ቡና አልጠጣሁም። ደከመኝ።\nደህና ሁኚ!", modelAnswerEn: "Hello Martha! Yesterday I went to Piassa. I bought vegetables and fruit. Then I came back home. I cleaned my house. In the evening I wrote many emails. But I did not drink coffee. I was tired.", checklist: ["Three things done, in the past tense", "One thing not done, with አል- … -ም", "At least one time connector such as ከዚያ or ማታ", "Each sentence ends with ።"], source: "PDF L5 ሐ" },
      { id: "l05-vocab-c3", type: "tutorCard", title: "What did you do yesterday?", task: "Speaking preparation for a teacher or friend. Part 1: tell the story of your yesterday in six sentences, in order, using a time connector between each pair. Part 2: your partner asks you ten questions about it in the past tense, and you answer. Part 3: swap, and ask them the same ten.", phrases: [{ am: "ትላንት ምን አደረግሽ?", en: "What did you do yesterday?" }, { am: "ትላንት ወደ … ሄድኩ።", en: "Yesterday I went to …" }, { am: "ከዚያ …", en: "Then …" }, { am: "ከምሳ በኋላ …", en: "After lunch …" }, { am: "ማታ …", en: "In the evening …" }, { am: "… አልጠጣሁም። / አልሄድኩም።", en: "I did not drink. / I did not go." }, { am: "የት ነበርሽ?", en: "Where were you?" }, { am: "ማንን አገኘሽ?", en: "Whom did you meet?" }, { am: "በስንት ሰዓት ተመለስሽ?", en: "What time did you come back?" }], modelAnswers: [{ am: "ትላንት ጠዋት ተነሣሁ። ቁርስ በላሁ። ከዚያ ወደ ሥራ ሄድኩ። ከምሳ በኋላ ጓደኛዬን አገኘሁ። ማታ ወደ ቤት ተመለስኩ። ብዙ አልሠራሁም።", en: "Yesterday morning I got up. I ate breakfast. Then I went to work. After lunch I met my friend. In the evening I came back home. I did not do much." }], source: "PDF L5 ሐ, ሠ" }
    ],
    canDo: { id: "l05-vocab-cando", type: "canDo", source: "original", statement: { am: "ትላንት ያደረግሁትን መናገር እችላለሁ።", en: "I can say what I did yesterday." }, task: { type: "type", prompt: "Prove it: write “Yesterday I went to the market and bought fruit” in Amharic.", answer: "ትላንት ገበያ ሄድኩና ፍራፍሬ ገዛሁ።", accept: ["ትላንት ገበያ ሄድኩ፤ ፍራፍሬ ገዛሁ።", "ትላንት ገበያ ሄድኩና ፍራፍሬ ገዛሁ", "ትላንት ወደ ገበያ ሄድኩና ፍራፍሬ ገዛሁ።"], answerTr: "tilant gebeya hiedkuna firafirie gezzahu", explanation: "ሄድኩ and ገዛሁ are both first-person past; -ና joins the two halves.", source: "PDF L5 ሐ.1, ሐ.8" } }
  };

  // ================= STORY =================
  L.sections.story = {
    deck: deckOf("story"),
    episode: {
      title: { am: "የሠርግ ጥሪ", en: "A wedding invitation" },
      previously: "Shifin has moved into her own house in Bole. Martha teaches her Amharic, and Martha's brother Abebe has become her friend. Their father, Ato Getachew, is a doctor.",
      cast: ["ሽፍን", "ማርታ", "አበበ", "ሰብለ"],
      lines: [
        { speaker: "", am: "ትላንት ማታ ነበር። ሽፍን እቤት ነበረች። ስልክ ደወለ።", en: "It was yesterday evening. Shifin was at home. The telephone rang." },
        { speaker: "ሽፍን", am: "ሀሎ? ሽፍን ነኝ።", en: "Hello? This is Shifin." },
        { speaker: "ማርታ", am: "ሽፍን! ማርታ ነኝ። ዛሬ ጠዋት ደወልኩልሽ፤ ግን አልነበርሽም። የት ነበርሽ?", en: "Shifin! It's Martha. I called you this morning, but you weren't there. Where were you?" },
        { speaker: "ሽፍን", am: "ይቅርታ! ጠዋት ወደ ፒያሳ ሄድኩ። አትክልትና ፍራፍሬ ገዛሁ።", en: "Sorry! In the morning I went to Piassa. I bought vegetables and fruit." },
        { speaker: "ማርታ", am: "ምንም አይደለም። ትልቅ ወሬ አለ! የአበበ ሠርግ በዚህ ሳምንት ነው!", en: "It's nothing. There is big news! Abebe's wedding is this week!" },
        { speaker: "ሽፍን", am: "እንኳን ደስ አለሽ! የአበበ ሠርግ? መቼ ነው?", en: "Congratulations! Abebe's wedding? When is it?" },
        { speaker: "ማርታ", am: "ቅዳሜ ነው። ሙሽራዋ ሰብለ ናት።", en: "It is on Saturday. The bride is Seble." },
        { speaker: "ሽፍን", am: "ሰብለ? ሐኪሟ? በጣም ደስ ብሎኛል!", en: "Seble? The doctor? I am very glad!" },
        { speaker: "ማርታ", am: "አዎ። ሽምግልና ባለፈው ወር ነበር። ሽማግሌዎቹ ወደ ሰብለ ቤት ሄዱ።", en: "Yes. The shimgilina was last month. The elders went to Seble's house." },
        { speaker: "ሽፍን", am: "ሽምግልና? ገባኝ። ከዚያ ምን ነበር?", en: "The shimgilina? I understand. What came after that?" },
        { speaker: "ማርታ", am: "ከዚያ በኋላ ጥሎሽ ነው። ጥሎሽ ሐሙስ ነበር። ወርቅ፣ ቀለበት፣ ሀብል እና ልብስ ለሰብለ ሰጡ።", en: "After that comes the telosh. The telosh was on Thursday. They gave Seble gold, a ring, a necklace and clothes." },
        { speaker: "ሽፍን", am: "ቆንጆ ነው! እኔ ምን ስጦታ ልስጥ?", en: "That's lovely! What gift should I give?" },
        { speaker: "ማርታ", am: "ምንም! መምጣትሽ በቂ ነው። ባሕላዊ ልብስ ግን ልበሺ።", en: "Nothing! Your coming is enough. But do wear traditional clothes." },
        { speaker: "", am: "አሁን ቅዳሜ ነው። ሽፍን ባሕላዊ ልብስ ለበሰች። ወደ ሠርጉ ሄደች።", en: "Now it is Saturday. Shifin put on traditional clothes. She went to the wedding." },
        { speaker: "አበበ", am: "ሽፍን! እንኳን ደህና መጣሽ! ልብስሽ በጣም ያምራል።", en: "Shifin! Welcome! Your clothes are very beautiful." },
        { speaker: "ሽፍን", am: "እንኳን ደስ አለህ አበበ! ሰብለ የት ናት?", en: "Congratulations, Abebe! Where is Seble?" },
        { speaker: "አበበ", am: "ሰብለ ገና አልመጣችም። እየመጣች ነው።", en: "Seble has not come yet. She is on her way." },
        { speaker: "", am: "ብዙ ሰው ነበር። ቤተሰቦቹ ተገናኙ። እንጀራ በወጥ በላን። ቡና ጠጣን።", en: "There were many people. The families met. We ate injera with wot. We drank coffee." },
        { speaker: "ማርታ", am: "ሽፍን፣ ምን እያደረግሽ ነው?", en: "Shifin, what are you doing?" },
        { speaker: "ሽፍን", am: "ፎቶ እያነሣሁ ነው! ሠርጉ በጣም ቆንጆ ነው።", en: "I am taking photographs! The wedding is very beautiful." },
        { speaker: "ማርታ", am: "ጥሩ። ደከመሽ?", en: "Good. Are you tired?" },
        { speaker: "ሽፍን", am: "ትንሽ ደከመኝ፤ ግን ደስ ብሎኛል። ውኃ ጠማኝ።", en: "I am a little tired, but I am glad. I am thirsty." },
        { speaker: "ማርታ", am: "ውኃ አመጣሁልሽ። ይኸው።", en: "I have brought you water. Here it is." },
        { speaker: "ሽፍን", am: "አመሰግናለሁ! ማርታ፣ ከሠርግ በኋላ ምን አለ?", en: "Thank you! Martha, what comes after the wedding?" },
        { speaker: "ማርታ", am: "ከሠርግ በኋላ መልስ አለ። ከመልስ በኋላ ደግሞ ቅልቅል አለ።", en: "After the wedding there is the mels. After the mels there is the kelkel." },
        { speaker: "ሽፍን", am: "ቅልቅል? ምንድን ነው?", en: "Kelkel? What is that?" },
        { speaker: "ማርታ", am: "ሁለቱ ቤተሰቦች የሚገናኙበት ነው። “ቅልቅል” ማለት መቀላቀል ነው።", en: "It is when the two families come together. “Kelkel” means mixing." },
        { speaker: "", am: "ማታ ሽማግሌዎቹ ተናገሩ። “ከመሶቡ አይጡ!” አሉ።", en: "In the evening the elders spoke. “May they never lack from the mesob!” they said." },
        { speaker: "ሽፍን", am: "ምን አሉ? አልሰማሁም።", en: "What did they say? I did not hear." },
        { speaker: "ማርታ", am: "“ከመሶቡ አይጡ” አሉ። በረከት ነው።", en: "They said “may they never lack from the mesob”. It is a blessing." },
        { speaker: "ሽፍን", am: "በጣም ቆንጆ ነው። ዛሬ ትልቅ ቀን ነበር።", en: "That is very beautiful. Today was a big day." },
        { speaker: "", am: "ማታ ሽፍን ወደ ቤት ተመለሰች። ደከማት፤ ግን ደስ ብሏት ነበር።", en: "In the evening Shifin went back home. She was tired, but she was glad." },
        { speaker: "", am: "በማግስቱ ማርታ ስልክ ደወለችላት።", en: "The next day Martha telephoned her." },
        { speaker: "ማርታ", am: "ሽፍን! ትላንት ሠርጉን ወደድሽው?", en: "Shifin! Did you like the wedding yesterday?" },
        { speaker: "ሽፍን", am: "በጣም ወደድኩት! ብዙ ፎቶ አነሣሁ። ለአንቺ ላኩልሽ።", en: "I liked it very much! I took many photographs. I sent them to you." },
        { speaker: "ማርታ", am: "አየኋቸው። በጣም ቆንጆ ናቸው። አመሰግናለሁ!", en: "I saw them. They are very beautiful. Thank you!" },
        { speaker: "ሽፍን", am: "ምንም አይደለም። ማርታ፣ መልስ መቼ ነው?", en: "It is nothing. Martha, when is the mels?" },
        { speaker: "ማርታ", am: "መልስ ትላንት ነበር። ቅልቅል ሐሙስ ነው። ትመጫለሽ?", en: "The mels was yesterday. The kelkel is on Thursday. Will you come?" },
        { speaker: "ሽፍን", am: "አዎ! ሐሙስ ሥራ የለኝም። እመጣለሁ።", en: "Yes! I have no work on Thursday. I will come." },
        { speaker: "ማርታ", am: "በጣም ጥሩ። ሐሙስ እንገናኛለን። ደህና ሁኚ!", en: "Very good. We will meet on Thursday. Goodbye!" },
        { speaker: "", am: "ሐሙስ ቅልቅል ነበር። ሁለቱ ቤተሰቦች ተገናኙ። ሽፍን ከማርታ ጋር ሄደች።", en: "On Thursday there was the kelkel. The two families met. Shifin went with Martha." },
        { speaker: "", am: "ቡና ጠጡ። እንጀራ በላ። ሽማግሌዎቹ ደግመው ተናገሩ።", en: "They drank coffee. They ate injera. The elders spoke again." },
        { speaker: "ሽፍን", am: "አሁን ገባኝ! ሽምግልና፣ ጥሎሽ፣ ሠርግ፣ መልስ እና ቅልቅል — አምስት ናቸው።", en: "Now I understand! Shimgilina, telosh, serg, mels and kelkel: they are five." },
        { speaker: "ማርታ", am: "አዎ! አምስት ደረጃ ነው። አሁን የኢትዮጵያ ሠርግ ገባሽ።", en: "Yes! There are five stages. Now you understand an Ethiopian wedding." },
        { speaker: "ሽፍን", am: "ገባኝ! ትልቅ ወግ ነው። በጣም ደስ ብሎኛል።", en: "I understand! It is a great custom. I am very glad." }
      ],
      glossary: { "ሀሎ": "hello (on the telephone)", "ደወልኩልሽ": "I telephoned you (f.)", "አልነበርሽም": "you were not there", "ነበረች": "she was", "ወሬ": "news, talk", "ሙሽራዋ": "the bride", "ሽማግሌዎቹ": "the elders", "ሄዱ": "they went", "ሰጡ": "they gave", "ልስጥ": "should I give", "ልበሺ": "wear! (to a woman)", "መምጣትሽ": "your coming", "ለበሰች": "she put on", "ሄደች": "she went", "አልመጣችም": "she has not come", "እየመጣች": "she is coming", "ተገናኙ": "they met each other", "በላን": "we ate", "ጠጣን": "we drank", "ፎቶ": "photograph", "እያነሣሁ": "I am taking (a photo)", "አመጣሁልሽ": "I have brought you (f.)", "ይኸው": "here it is", "ደግሞ": "also, again", "የሚገናኙበት": "the time when they meet", "ማለት": "means, to say", "መቀላቀል": "mixing", "ተናገሩ": "they spoke", "አሉ": "they said", "በረከት": "a blessing", "መሶብ": "mesob, the woven basket-table the food is served from", "ደስ ብሎኛል": "I am glad", "ደከመኝ": "I am tired", "ጠማኝ": "I am thirsty", "ገባኝ": "I understand", "ሠርጉ": "the wedding", "ሐኪሟ": "the doctor (f.)", "ደከማት": "she was tired", "ብሏት": "she was (glad)", "በማግስቱ": "the next day", "ደወለችላት": "she telephoned her", "ሠርጉን": "the wedding (as object)", "ወደድሽው": "did you like it", "ወደድኩት": "I liked it", "ላኩልሽ": "I sent them to you", "አየኋቸው": "I saw them", "ትመጫለሽ": "will you come? (Lesson 6)", "እመጣለሁ": "I will come (Lesson 6)", "የለኝም": "I have none (Lesson 8)", "ተመለሰች": "she went back" },
      newWords: ids("ሠርግ", "ሽምግልና", "ጥሎሽ", "ቅልቅል", "መልስ")
    },
    expressions: [
      { group: "On the telephone", am: "ሀሎ? … ነኝ።", en: "Hello? This is …" },
      { group: "On the telephone", am: "ደወልኩልሽ፤ ግን አልነበርሽም።", en: "I called you, but you weren't there." },
      { group: "Congratulating", am: "እንኳን ደስ አለሽ! / እንኳን ደስ አለህ!", en: "Congratulations! (to a woman / to a man)" },
      { group: "Asking what happened", am: "የት ነበርሽ?", en: "Where were you?" },
      { group: "Asking what happened", am: "ትላንት ምን አደረግሽ?", en: "What did you do yesterday?" },
      { group: "Saying what happened", am: "ወደ ፒያሳ ሄድኩ። ከዚያ ተመለስኩ።", en: "I went to Piassa. Then I came back." },
      { group: "Saying what did not happen", am: "አልሰማሁም። / አልጠጣሁም።", en: "I did not hear. / I did not drink." },
      { group: "Saying what is happening now", am: "ምን እያደረግሽ ነው? — ፎቶ እያነሣሁ ነው።", en: "What are you doing? — I am taking photographs." },
      { group: "How you feel", am: "ደከመኝ። ጠማኝ። ደስ ብሎኛል።", en: "I am tired. I am thirsty. I am glad." },
      { group: "Blessing", am: "ከመሶቡ አይጡ!", en: "May they never lack from the mesob!" }
    ],
    comprehension: [
      { id: "l05-story-q1", type: "whoSaid", prompt: "Who said it?", line: "ሰብለ ገና አልመጣችም። እየመጣች ነው።", options: ["ማርታ", "አበበ", "ሽፍን", "ሰብለ"], answer: 1, explanation: "Abebe, the bridegroom, at the wedding.", source: "original" },
      { id: "l05-story-q2", type: "whoSaid", prompt: "Who said it?", line: "ትንሽ ደከመኝ፤ ግን ደስ ብሎኛል። ውኃ ጠማኝ።", options: ["ማርታ", "ሽፍን", "አበበ"], answer: 1, explanation: "Shifin, late in the evening at the wedding.", source: "original" },
      { id: "l05-story-q3", type: "trueFalse", prompt: "True or false?", statement: "ሽፍን ጠዋት ወደ ፒያሳ ሄደች።", answer: true, explanation: "She says so on the telephone: ጠዋት ወደ ፒያሳ ሄድኩ።", source: "original" },
      { id: "l05-story-q4", type: "trueFalse", prompt: "True or false?", statement: "ሙሽራዋ ማርታ ናት።", answer: false, correction: "ሙሽራዋ ሰብለ ናት። ማርታ የአበበ እኅት ናት።", explanation: "Seble the doctor is the bride; Martha is the groom's sister.", source: "original" },
      { id: "l05-story-q5", type: "trueFalse", prompt: "True or false?", statement: "ሽምግልና ከጥሎሽ በኋላ ነበር።", answer: false, correction: "ሽምግልና ከጥሎሽ በፊት ነበር። ሽምግልና ባለፈው ወር ነበር፤ ጥሎሽ ሐሙስ ነበር።", explanation: "The elders come first, then the gifts.", source: "original" },
      { id: "l05-story-q6", type: "mcq", prompt: "What did they give Seble at the telosh?", options: ["ቡና እና እንጀራ", "ወርቅ፣ ቀለበት፣ ሀብል እና ልብስ", "ስልክ እና ኮምፒውተር", "ጫማ እና ቀበቶ"], answer: 1, explanation: "ወርቅ፣ ቀለበት፣ ሀብል እና ልብስ ለሰብለ ሰጡ።", source: "original" },
      { id: "l05-story-q7", type: "mcq", prompt: "What does ቅልቅል mean, according to Martha?", options: ["the wedding day", "the elders' visit", "mixing: the two families coming together", "the gifts"], answer: 2, explanation: "“ቅልቅል” ማለት መቀላቀል ነው።", source: "original" },
      { id: "l05-story-q8", type: "mcq", prompt: "Why did Shifin not hear the elders' blessing?", options: ["She had gone home.", "There were many people and she missed it.", "They said it in English.", "She was asleep."], answer: 1, explanation: "She asks ምን አሉ? አልሰማሁም። and Martha repeats it.", source: "original" },
      { id: "l05-story-q9", type: "order", prompt: "Put the stages of the wedding in the order the episode gives them.", items: ["ሽምግልና", "ጥሎሽ", "ሠርግ", "መልስ", "ቅልቅል"], explanation: "The elders ask, the gifts come, the wedding day, the celebration after it, then the mixing of the families.", source: "original; VB lines 156–160" }
    ],
    expansion: [
      { id: "l05-story-x1", type: "open", prompt: "Predict: write three sentences about the ቅልቅል a few days later, in the past tense.", modelAnswer: "ቅልቅል ሐሙስ ነበር። ሁለቱ ቤተሰቦች ተገናኙ። ብዙ ቡና ጠጣን።", modelAnswerEn: "The kelkel was on Thursday. The two families met. We drank a lot of coffee.", checklist: ["Three sentences in the past tense", "Named the day", "Used at least one verb from this lesson"], source: "original" },
      { id: "l05-story-x2", type: "open", prompt: "Your opinion: a wedding with five separate stages spread over weeks. Better or worse than one day? One or two sentences, with a reason.", modelAnswer: "ጥሩ ነው። ሁለቱ ቤተሰቦች ብዙ ጊዜ ተገናኙ። ግን ከባድ ነው።", modelAnswerEn: "It is good. The two families meet many times. But it is hard work.", checklist: ["Gave an opinion", "Gave one reason"], source: "original" },
      { id: "l05-story-x3", type: "info", prompt: "Cultural note", am: "በኢትዮጵያ ሠርግ የሁለት ቤተሰብ ነው። የሁለት ሰው ብቻ አይደለም።", en: "The thing to notice in this episode is who is doing the arranging. The elders, not the couple, open the negotiation; the gifts pass between families, not between two people; and the last stage, ቅልቅል, exists purely to bring the two families into one group. An Ethiopian wedding is a treaty between households as much as a promise between two people, which is why it takes weeks and why refusing an invitation is a serious matter. The blessing the elders speak, ከመሶቡ አይጡ, wishes not romance but sufficiency: may the food basket never be empty. Sources: Verbs.docx lines 156–160, which list the stages in order; Harusi Hub and Remitly on Ethiopian wedding traditions; Addis Fortune on the shimgilina custom.", source: "VB lines 156–160; see the Culture sources" }
    ],
    canDo: { id: "l05-story-cando", type: "canDo", source: "original", statement: { am: "ስለ ያለፈ ነገር ንግግር መረዳት እችላለሁ።", en: "I can follow a conversation about something that happened." }, task: { type: "mcq", prompt: "Read: “ትላንት ወደ ገበያ ሄድኩ። ፍራፍሬ ገዛሁ። ግን ቡና አልገዛሁም።” Which is true?", options: ["She bought coffee.", "She went to the market and bought fruit, but no coffee.", "She did not go to the market.", "She bought coffee and fruit."], answer: 1, explanation: "ሄድኩ and ገዛሁ are past; አልገዛሁም is the negative past.", source: "original" } }
  };

  // ================= CULTURE =================
  L.sections.culture = {
    deck: deckOf("culture"),
    reading: {
      title: { am: "የኢትዮጵያ ሠርግ", en: "An Ethiopian wedding, step by step" },
      paragraphs: [
        { am: "የኢትዮጵያ ሠርግ አንድ ቀን አይደለም። አምስት ደረጃ አለ፦ ሽምግልና፣ ጥሎሽ፣ ሠርግ፣ መልስ እና ቅልቅል።", en: "An Ethiopian wedding is not one day but a sequence, and your own Verbs.docx lists its stages in order. There are five: ሽምግልና, ጥሎሽ, ሠርግ, መልስ and ቅልቅል. Between the first and the last, several weeks usually pass." },
        { am: "ሽምግልና መጀመሪያ ነው። የወንዱ ቤተሰብ ሽማግሌዎችን ወደ ሴቷ ቤት ይልካል።", en: "It opens with **ሽምግልና**. The groom's family sends senior relatives, the ሽማግሌዎች, to the bride's parents to ask for her hand. The elders set out the young man's family, his upbringing and his prospects, and argue the case that he can look after their daughter. The couple themselves are not in the room. The word is built on the same root as ሽማግሌ, an elder." },
        { am: "ጥሎሽ ከሠርግ ሁለት ቀን በፊት ነው። ወርቅ፣ ቀለበት፣ ሀብል እና ልብስ ለሙሽራዋ ነው።", en: "Next comes **ጥሎሽ**, usually a couple of days before the wedding and held at the bride's family home. The groom's side arrives with gifts for her: gold, a ring, a necklace, clothes. Verbs.docx glosses the word as “dowry”, which is close but not exact. It is not a payment for a bride. It is a public demonstration that the groom's family can provide, and it binds the two households to each other." },
        { am: "ሠርግ ትልቁ ቀን ነው። ከሠርግ በኋላ መልስ አለ። መልስ ትልቅ ግብዣ ነው።", en: "**ሠርግ** is the wedding day itself, with the religious ceremony followed by **መልስ**, the great reception: food, drink, music and dancing that can run from the afternoon well past midnight. The same word መልስ also means “change” and “answer” in ordinary speech, which is a useful reminder that Amharic words often work hard." },
        { am: "ቅልቅል ከሦስት ቀን በኋላ ነው። “ቅልቅል” ማለት መቀላቀል ነው። ሁለቱ ቤተሰቦች ይገናኛሉ።", en: "The last stage is **ቅልቅል**, “mixing”, held a few days later for the relatives who could not be at the wedding itself. Its purpose is exactly what its name says: the two families, until now two groups, become one. Your Verbs.docx notes that it falls on the Thursday after the mels. That is the point at which the marriage is socially complete." }
      ]
    },
    profile: {
      title: { am: "መሶብ", en: "The mesob and the blessing" },
      paragraphs: [
        { am: "መሶብ ከሣር የተሠራ ነው። እንጀራ በመሶብ ላይ ነው። ቤተሰብ በመሶቡ ዙሪያ ይቀመጣል።", en: "A መሶብ is the woven, hourglass-shaped basket-table that Ethiopian food is served on. The injera is spread across its top and everyone sits around it and eats from the same surface with their hands. It is not furniture so much as the physical shape of a shared meal, which is why it turns up in blessings." },
        { am: "“ከመሶቡ አይጡ!” ሽማግሌዎቹ ይላሉ። በረከት ነው።", en: "That is the sense of the blessing in your Verbs.docx, **ከመሶቡ አይጡ**, spoken over a newly married couple. Word for word it is “may they not lack from the mesob”. What it wishes them is not happiness or romance but sufficiency: a table that is never empty, and enough to set before a guest. The verb in it, አጣ, means to lack or to fail to find, and it appears in your verb list. The phrase is printed in your materials without a translation, so it carries a “check with teacher” marker in this app." }
      ]
    },
    checks: [
      { id: "l05-cult-1", type: "trueFalse", prompt: "True or false?", statement: "The bride and groom negotiate the marriage themselves at the ሽምግልና.", answer: false, correction: "The groom's senior relatives go and speak to the bride's parents. The couple are not in the room.", explanation: "ሽምግልና is built on ሽማግሌ, an elder.", source: "reading" },
      { id: "l05-cult-2", type: "trueFalse", prompt: "True or false?", statement: "ቅልቅል is held so that relatives who missed the wedding can meet the other family.", answer: true, explanation: "The word means “mixing”, and that is its purpose.", source: "reading" },
      { id: "l05-cult-3", type: "mcq", prompt: "What is given at the ጥሎሽ?", options: ["money to the elders", "gold, a ring, a necklace and clothes for the bride", "a mesob", "coffee for the guests"], answer: 1, explanation: "The gifts go to the bride, at her family's house.", source: "reading" },
      { id: "l05-cult-4", type: "fillBlanks", prompt: "Put the five stages in order.", text: "___ · ___ · ___ · ___ · ___", answer: ["ሽምግልና", "ጥሎሽ", "ሠርግ", "መልስ", "ቅልቅል"], explanation: "Elders, gifts, wedding, reception, mixing.", source: "reading; VB lines 156–160" },
      { id: "l05-cult-5", type: "type", mode: "en", prompt: "Short answer: what is a መሶብ?", answer: "the woven basket-table food is served on", accept: ["a basket table", "woven basket table", "the table injera is served on", "a food basket", "basket for serving food"], explanation: "The injera goes on top and everyone eats from it together.", source: "profile" },
      { id: "l05-cult-6", type: "type", mode: "en", prompt: "Short answer: what does the blessing ከመሶቡ አይጡ wish the couple?", answer: "that they never lack food, that their table is never empty", accept: ["that they never go without", "enough food always", "that they never lack", "sufficiency", "a full table", "that the food basket is never empty"], explanation: "Not romance but sufficiency. The verb አጣ means to lack.", source: "profile" },
      { id: "l05-cult-7", type: "open", prompt: "Opinion: the wedding is described as a treaty between two families rather than a promise between two people. Does anything in your own culture work that way? Answer in English or simple Amharic.", modelAnswer: "አዎ። ሠርግ የሁለት ቤተሰብ ነው። ቤተሰቤም ተገናኙ።", modelAnswerEn: "Yes, in a smaller way: both families meet at the wedding and often not before, so the day does a lot of introducing.", checklist: ["Answered the question", "Gave one example or reason"], source: "original" }
    ],
    sources: [
      "The five stages and their names come from the learner's own Verbs.docx, lines 156–160 (ሽምግልና, ጥሎሽ, ሠርግ, መልስ, ቅልቅል, with the note that ቅልቅል falls on the Thursday after the mels).",
      "Harusi Hub, “Ethiopian Wedding Traditions: Telosh, Mels & Orthodox Ceremonies” (telosh two days before at the bride's home; mels as the reception): https://blog.harusihub.com/post/ethiopian-wedding-traditions/",
      "Remitly, “Wedding Traditions in Ethiopia: Culture and Customs” (the elders' role; the dowry as a demonstration rather than a payment): https://www.remitly.com/blog/lifestyle-culture/wedding-traditions-in-ethiopia/",
      "Addis Fortune, “The Wedding Before the Wedding Erodes Shimgilina Tradition” (what the elders say and why they go): https://addisfortune.news/the-wedding-before-the-wedding-erodes-shimgilina-tradition",
      "Typical Ethiopian, “Ethiopian Wedding: A Know-It-All Guide” (kelkel on the third day, for relatives who missed the wedding): https://typicalethiopian.com/ethiopian-wedding-a-know-it-all-guide-to-11-steps/",
      "ሙሽራ, ሽማግሌ, ጋብቻ, ስጦታ and ወግ are tagged “check with teacher”: they are standard words but do not appear in the learner's three files. ከመሶቡ አይጡ is printed in Verbs.docx without a translation."
    ]
  };

  // ================= GRAMMAR =================
  L.sections.grammar = {
    deck: deckOf("grammar"),
    points: [
      {
        id: "l05-g1", title: { am: "ያለፈ ጊዜ", en: "The past tense: what I did" },
        explanation: "To say what happened, Amharic changes the **end** of the verb. The dictionary form of a verb is already the “he” past: **ሄደ** = he went, **ገዛ** = he bought, **ሰጠ** = he gave.\n\nThe endings for the other persons are the same for almost every verb:\n\n**-ኩ / -ሁ** I · **-ክ** you (m.) · **-ሽ** you (f.) · **—** he · **-ች** she · **-ን** we · **-አችሁ** you (pl.) · **-ኡ** they\n\nWhether you get **-ኩ** or **-ሁ** for “I” depends on the verb. Verbs whose stem ends in a consonant take **-ኩ** (ሄድ**ኩ**, ጻፍ**ኩ**, ተመለስ**ኩ**); verbs whose stem ends in a vowel take **-ሁ** (ገዛ**ሁ**, በላ**ሁ**, ጠጣ**ሁ**). Your PDF groups the verbs in exercise ሀ.1 precisely so you can learn which is which.\n\n**The negative** wraps the verb in **አል- … -ም**:\n\nሄድኩ → **አል**ሄድኩ**ም** I did not go · ጠጣሁ → **አል**ጠጣሁ**ም** I did not drink · ሰጠ → **አል**ሰጠ**ም** he did not give\n\nThe Grammar Manual's Verb browser has the complete past tables for the eight verbs your Verbs.docx conjugates in full: ሰጠ, ገዛ, ሄደ, ነበረ, አለ, በላ, አገኘ and ተመለሰ.",
        tables: [
          { title: "ሄደ (to go) — stem ends in a consonant", headers: ["Person", "Past", "Negative"], rows: [["እኔ", "ሄድኩ", "አልሄድኩም"], ["አንተ", "ሄድክ", "አልሄድክም"], ["አንቺ", "ሄድሽ", "አልሄድሽም"], ["እሱ", "ሄደ", "አልሄደም"], ["እሷ", "ሄደች", "አልሄደችም"], ["እኛ", "ሄድን", "አልሄድንም"], ["እናንተ", "ሄዳችሁ", "አልሄዳችሁም"], ["እነሱ", "ሄዱ", "አልሄዱም"]] },
          { title: "ገዛ (to buy) — stem ends in a vowel", headers: ["Person", "Past", "Negative"], rows: [["እኔ", "ገዛሁ", "አልገዛሁም"], ["አንተ", "ገዛህ", "አልገዛህም"], ["አንቺ", "ገዛሽ", "አልገዛሽም"], ["እሱ", "ገዛ", "አልገዛም"], ["እሷ", "ገዛች", "አልገዛችም"], ["እኛ", "ገዛን", "አልገዛንም"], ["እናንተ", "ገዛችሁ", "አልገዛችሁም"], ["እነሱ", "ገዙ", "አልገዙም"]] }
        ],
        examples: [
          { am: "ትላንት ገበያ ሄድኩ፡፡", en: "Yesterday I went to the market.", source: "PDF L5 ሐ.1 (with ሄድኩ for በርኩ, corrections log C-42)" },
          { am: "ባለፈው ሳምንት ሁለት ቆንጆ መጽሐፍ ገዛሁ፡፡", en: "Last week I bought two nice books.", source: "PDF L5 ሐ.2" },
          { am: "በዚህ ወር ወደ እናቴ ቤት አልሄድኩም፡፡", en: "This month I did not go to my mother's house.", source: "PDF L5 ሐ.3" },
          { am: "ከምሳ በኋላ ቡና አልጠጣሁም፡፡", en: "After lunch I did not drink coffee.", source: "PDF L5 ሐ.6" }
        ],
        manualRef: true,
        practice: [
          { id: "l05-g1-1", type: "mcq", prompt: "Which one means “I went”?", options: ["ሄደ", "ሄድኩ", "ሄድሽ", "ሄዱ"], answer: 1, explanation: "-ኩ is the “I” ending on a consonant stem.", source: "VB line 89" },
          { id: "l05-g1-2", type: "mcq", prompt: "ገዛች means…", options: ["I bought", "she bought", "they bought", "we bought"], answer: 1, explanation: "-ች is the “she” ending.", source: "VB line 62" },
          { id: "l05-g1-3", type: "conjugate", sentence: "ትላንት ገበያ ሄድኩ፡፡", person: "አንቺ", prompt: "Say the same sentence about አንቺ (PDF exercise ሐ.1).", answer: "ትላንት ገበያ ሄድሽ።", accept: ["ትላንት ገበያ ሄድሽ"], answerTr: "tilant gebeya hiedsh", explanation: "-ኩ becomes -ሽ for a woman.", source: "PDF L5 ሐ.1" },
          { id: "l05-g1-4", type: "conjugate", sentence: "ትላንት ገበያ ሄድኩ፡፡", person: "እሷ", prompt: "Say the same sentence about እሷ.", answer: "ትላንት ገበያ ሄደች።", accept: ["ትላንት ገበያ ሄደች"], answerTr: "tilant gebeya hiedech", explanation: "-ኩ becomes -ች for “she”.", source: "PDF L5 ሐ.1" },
          { id: "l05-g1-5", type: "conjugate", sentence: "ባለፈው ሳምንት ሁለት መጽሐፍ ገዛሁ፡፡", person: "እኛ", prompt: "Say the same sentence about እኛ (PDF exercise ሐ.2).", answer: "ባለፈው ሳምንት ሁለት መጽሐፍ ገዛን።", accept: ["ባለፈው ሳምንት ሁለት መጽሐፍ ገዛን"], answerTr: "balefew samint hulet metshaf gezzan", explanation: "-ሁ becomes -ን for “we”.", source: "PDF L5 ሐ.2" },
          { id: "l05-g1-6", type: "conjugate", sentence: "ዛሬ ብዙ ኢሜል ጻፍኩ፡፡", person: "እነሱ", prompt: "Say the same sentence about እነሱ (PDF exercise ሐ.5).", answer: "ዛሬ ብዙ ኢሜል ጻፉ።", accept: ["ዛሬ ብዙ ኢሜል ጻፉ"], answerTr: "zarie bizu imel tsafu", explanation: "-ኩ becomes -ኡ for “they”.", source: "PDF L5 ሐ.5" },
          { id: "l05-g1-7", type: "transform", prompt: "Make it negative.", from: "ትላንት ገበያ ሄድኩ።", instruction: "Wrap the verb in አል- … -ም.", answer: "ትላንት ገበያ አልሄድኩም።", accept: ["ትላንት ገበያ አልሄድኩም"], answerTr: "tilant gebeya alhiedkum", explanation: "አል + ሄድኩ + ም.", source: "PDF L5 ሐ.3" },
          { id: "l05-g1-8", type: "transform", prompt: "Make it negative.", from: "ከምሳ በኋላ ቡና ጠጣሁ።", instruction: "Wrap the verb in አል- … -ም.", answer: "ከምሳ በኋላ ቡና አልጠጣሁም።", accept: ["ከምሳ በኋላ ቡና አልጠጣሁም"], answerTr: "kemisa behuala buna altetahum", explanation: "This is PDF exercise ሐ.6 exactly.", source: "PDF L5 ሐ.6" },
          { id: "l05-g1-9", type: "fillBlanks", prompt: "Fill in the past-tense form of the verb in brackets.", text: "ትላንት ወደ ፒያሳ ___ (ሄደ, I) · አትክልት ___ (ገዛ, I) · ቤቴን ___ (አጸዳ, I)", answer: ["ሄድኩ", "ገዛሁ", "አጸዳሁ"], acceptEach: [[], [], ["አፀዳሁ"]], explanation: "Consonant stem takes -ኩ; vowel stem takes -ሁ.", source: "PDF L5 ሐ.8, ሐ.9" },
          { id: "l05-g1-10", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ሐ.7).", from: "After I ate lunch I drank tea.", answer: "ምሳ ከበላሁ በኋላ ሻይ ጠጣሁ።", accept: ["ምሳ ከበላሁ በኋላ ሻይ ጠጣሁ"], explanation: "ከ + past + በኋላ frames “after I …”. You meet that pattern again in grammar point 6.", source: "PDF L5 ሐ.7" },
          { id: "l05-g1-11", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሠ.22).", from: "ቅዳሜና እሑድ የት ነበርክ?", answer: "Where were you on Saturday and Sunday?", accept: ["where were you on saturday and sunday", "Where were you at the weekend?"], explanation: "ነበርክ is the past of “to be” for አንተ.", source: "PDF L5 ሠ.22" },
          { id: "l05-g1-12", type: "open", prompt: "Write six sentences about yesterday: four things you did and two you did not do.", modelAnswer: "ትላንት ጠዋት ቁርስ በላሁ።\nወደ ሥራ ሄድኩ።\nብዙ ኢሜል ጻፍኩ።\nማታ ቤቴን አጸዳሁ።\nቡና አልጠጣሁም።\nቴሌቪዥን አላየሁም።", modelAnswerEn: "Yesterday morning I ate breakfast. I went to work. I wrote many emails. In the evening I cleaned my house. I did not drink coffee. I did not watch television.", checklist: ["Four positive past verbs", "Two negatives with አል- … -ም", "At least one time word such as ትላንት, ጠዋት or ማታ"], source: "PDF L5 ሐ" }
        ]
      },
      {
        id: "l05-g2", title: { am: "የተወሰነ ተሳቢ", en: "Marking the object with -ን" },
        explanation: "When the thing a verb acts on is a **definite** thing, one both speakers already know about, Amharic marks it with **-ን** on the end:\n\nመጽሐፍ ገዛሁ። I bought a book. → መጽሐፉ**ን** ገዛሁ። I bought **the** book.\n\nSo the object usually carries two things at once: the definite ending **-ው / -ኡ** and then **-ን**:\n\nበር → በሩ → **በሩን** ከፈትኩ። I opened the door.\nመስኮት → መስኮቱ → **መስኮቱን** ሰበሩ። They broke the window.\n\nIt goes on a **name** too, with no article: ማርታ**ን** መንገድ ላይ አየኋት። I saw Martha on the road.\n\nAnd when an adjective comes first, the whole phrase is marked once, on the adjective: **ትልቁን** መጽሐፍ ገዛሁ። I bought the big book.\n\nAn indefinite object takes nothing: አዲስ ቤት አየሁ። I saw a new house.\n\nExercise ለ in your PDF is twenty sentences that do exactly this conversion.",
        table: { headers: ["Indefinite", "Definite object", "English"], rows: [["መስኮት ከፈተች።", "መስኮቱን ከፈተች።", "She opened the window."], ["ጠረጴዛዎች አመጣች።", "ጠረጴዛዎቹን አመጣች።", "She brought the tables."], ["አዲስ ጫማ ገዛ።", "አዲሱን ጫማ ገዛ።", "He bought the new shoes."], ["ወጥ ቀመሰች።", "ወጡን ቀመሰች።", "She tasted the stew."], ["ቤት ጠረግን።", "ቤቱን ጠረግን።", "We swept the house."], ["ታካሚ አዳነ።", "ታካሚውን አዳነ።", "He saved the patient."], ["ዛፍ ቈረጠ።", "ዛፉን ቈረጠ።", "He cut down the tree."], ["ማርታ አየሁ።", "ማርታን አየሁ።", "I saw Martha."]] },
        examples: [
          { am: "ሐኪሟ መስኮት ከፈተች፡፡", en: "The doctor opened a window. (indefinite, exercise ለ.1)", source: "PDF L5 ለ.1" },
          { am: "መጽሐፉን ጠረጴዛ ላይ ረሳሁት፡፡", en: "I forgot the book on the table.", source: "PDF L5 ሰ.1" },
          { am: "በሩን ከፈትኩና ገባሁ፡፡", en: "I opened the door and went in.", source: "PDF L5 ሐ.4" },
          { am: "ትልቁን መጽሐፍ ከአቶ አለሙ ገዛሁ፡፡", en: "I bought the big book from Ato Alemu.", source: "PDF L6 ሐ.4" }
        ],
        practice: [
          { id: "l05-g2-1", type: "mcq", prompt: "Which one means “I bought **the** book”?", options: ["መጽሐፍ ገዛሁ።", "መጽሐፉን ገዛሁ።", "መጽሐፉ ገዛሁ።", "መጽሐፎች ገዛሁ።"], answer: 1, explanation: "Definite ending -ኡ, then the object marker -ን.", source: "PDF L5 ለ" },
          { id: "l05-g2-2", type: "mcq", prompt: "Why does ማርታን end in -ን?", options: ["It is plural.", "It is the definite object of the verb.", "It is possessive.", "It is a question."], answer: 1, explanation: "A name is already definite, so it just takes -ን when it is the object.", source: "PDF L5 ሰ.9" },
          { id: "l05-g2-3", type: "transform", prompt: "Make the object definite (PDF exercise ለ.1).", from: "ሐኪሟ መስኮት ከፈተች፡፡", instruction: "Change መስኮት to “the window”, marked as the object.", answer: "ሐኪሟ መስኮቱን ከፈተች።", accept: ["ሐኪሟ መስኮቱን ከፈተች"], answerTr: "hakimwa meskotun keffetech", explanation: "መስኮት → መስኮቱ → መስኮቱን.", source: "PDF L5 ለ.1" },
          { id: "l05-g2-4", type: "transform", prompt: "Make the object definite (PDF exercise ለ.10).", from: "ሠራተኛዋ ወጥ ቀመሰች፡፡", instruction: "Change ወጥ to “the stew”, marked as the object.", answer: "ሠራተኛዋ ወጡን ቀመሰች።", accept: ["ሠራተኛዋ ወጡን ቀመሰች", "ሰራተኛዋ ወጡን ቀመሰች።"], answerTr: "serategnawa wetun kemmesech", explanation: "ወጥ → ወጡ → ወጡን.", source: "PDF L5 ለ.10" },
          { id: "l05-g2-5", type: "transform", prompt: "Make the object definite (PDF exercise ለ.11).", from: "እኛ ቤት ጠረግን፡፡", instruction: "Change ቤት to “the house”, marked as the object.", answer: "እኛ ቤቱን ጠረግን።", accept: ["እኛ ቤቱን ጠረግን", "ቤቱን ጠረግን።"], answerTr: "igna bietun tereggin", explanation: "ቤት → ቤቱ → ቤቱን.", source: "PDF L5 ለ.11" },
          { id: "l05-g2-6", type: "transform", prompt: "Make the object definite (PDF exercise ለ.14).", from: "ሐኪሙ ታካሚ አዳነ፡፡", instruction: "Change ታካሚ to “the patient”, marked as the object.", answer: "ሐኪሙ ታካሚውን አዳነ።", accept: ["ሐኪሙ ታካሚውን አዳነ", "ሀኪሙ ታካሚውን አዳነ።"], answerTr: "hakimu takamiwun adane", explanation: "ታካሚ ends in a vowel, so the definite is ታካሚው, then -ን.", source: "PDF L5 ለ.14" },
          { id: "l05-g2-7", type: "transform", prompt: "Make the object definite (PDF exercise ለ.5). Careful: there is an adjective.", from: "አጎቴ አዲስ ጫማ ገዛ፡፡", instruction: "Mark the whole phrase as a definite object.", answer: "አጎቴ አዲሱን ጫማ ገዛ።", accept: ["አጎቴ አዲሱን ጫማ ገዛ"], answerTr: "agotie addisun chama gezza", explanation: "With an adjective in front, both endings go on the **adjective**: አዲሱን ጫማ.", source: "PDF L5 ለ.5" },
          { id: "l05-g2-8", type: "transform", prompt: "Make the object definite (PDF exercise ለ.20).", from: "ሐኪም ጠየቀች፡፡", instruction: "Change ሐኪም to “the doctor”, marked as the object.", answer: "ሐኪሙን ጠየቀች።", accept: ["ሐኪሙን ጠየቀች", "ሀኪሙን ጠየቀች።"], answerTr: "hakimun teyyekech", explanation: "ሐኪም → ሐኪሙ → ሐኪሙን.", source: "PDF L5 ለ.20" },
          { id: "l05-g2-9", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ረ.2 and ረ.3).", from: "I saw the book. I saw the good book.", answer: "መጽሐፉን አየሁ። ጥሩውን መጽሐፍ አየሁ።", accept: ["መጽሐፉን አየሁ። ጥሩውን መጽሐፍ አየሁ", "መጽሐፉን አየሁ፤ ጥሩውን መጽሐፍ አየሁ።"], explanation: "Without an adjective the marker goes on the noun; with one it goes on the adjective.", source: "PDF L5 ረ.2, ረ.3" },
          { id: "l05-g2-10", type: "open", prompt: "Write four sentences in the past, each with a definite object. Use four different verbs.", modelAnswer: "በሩን ከፈትኩ።\nመጽሐፉን አነበብኩ።\nቤቱን አጸዳሁ።\nማርታን ገበያ አየሁ።", modelAnswerEn: "I opened the door. I read the book. I cleaned the house. I saw Martha at the market.", checklist: ["Four different verbs in the past", "Every object marked with -ን", "The name also takes -ን"], source: "PDF L5 ለ, ረ" }
        ]
      },
      {
        id: "l05-g3", title: { am: "የተሳቢ ቅጥያ", en: "Object endings: to me, to her, for you" },
        explanation: "Instead of a separate word for “me” or “her”, Amharic hangs an ending on the **verb**:\n\n**-ኝ** me · **-ህ** you (m.) · **-ሽ** you (f.) · **-ው / -ት** him · **-አት** her · **-ን** us · **-አችሁ** you (pl.) · **-አቸው** them · **-ዎት** you (polite)\n\nረሳሁ I forgot → ረሳሁ**ት** I forgot **it**\nአየሁ I saw → አየ**ኋት** I saw **her**\nሰጠሁ I gave → ሰጠ**ኋት** I gave **her**\n\nThese are the same endings you already met on ነው: ነኝ, ነህ, ነሽ, ናት. That is not a coincidence; Verbs.docx sets the two side by side.\n\n**The -ል- for “for me”.** To say you did something *for* or *to* someone, put **-ል-** in before the ending:\n\nገዛ he bought → ገዛ**ልኝ** he bought **for me**\nደወለች she phoned → ደወለች**ልኝ** she phoned **me**\n\nOne spelling rule from your Verbs.docx: the “him” ending is **-ው**, but it becomes **-ት** after a 2nd-order (u) ending, after the -ል-, and after a 7th-order (o) ending. That is why it is ረሳሁ**ት** and not ረሳሁው.",
        tables: [
          { title: "The object endings", headers: ["Ending", "Meaning", "Example with ነገረች (she told)"], rows: [["-ኝ", "me", "ነገረችኝ"], ["-ህ", "you (m.)", "ነገረችህ"], ["-ሽ", "you (f.)", "ነገረችሽ"], ["-ው / -ት", "him, it", "ነገረችው"], ["-አት", "her", "ነገረቻት"], ["-ን", "us", "ነገረችን"], ["-አችሁ", "you (pl.)", "ነገረቻችሁ"], ["-አቸው", "them", "ነገረቻቸው"], ["-ዎት", "you (polite)", "ነገረችዎት"]] }
        ],
        examples: [
          { am: "መጽሐፉን ጠረጴዛ ላይ ረሳሁት፡፡", en: "I forgot the book on the table.", source: "PDF L5 ሰ.1" },
          { am: "እናቴ ስልክ ደወለችልኝ፡፡", en: "My mother telephoned me.", source: "PDF L5 ሰ.3" },
          { am: "ወንድሜ ሁለት ኪሎ ሙዝ ገዛልኝ፡፡", en: "My brother bought me two kilos of bananas.", source: "PDF L5 ሰ.6" },
          { am: "ለእኅቴ መጽሐፍ ሰጠኋት፡፡", en: "I gave my sister a book.", source: "PDF L5 ሰ.7" },
          { am: "ማርታን መንገድ ላይ አየኋት፡፡", en: "I saw Martha on the road.", source: "PDF L5 ሰ.9" }
        ],
        manualRef: true,
        practice: [
          { id: "l05-g3-1", type: "mcq", prompt: "ደወለችልኝ means…", options: ["I telephoned her", "she telephoned me", "she telephoned him", "they telephoned me"], answer: 1, explanation: "ደወለች (she phoned) + ል + ኝ (for me).", source: "PDF L5 ሰ.3" },
          { id: "l05-g3-2", type: "mcq", prompt: "Which ending means “her”?", options: ["-ኝ", "-ት", "-አት", "-አቸው"], answer: 2, explanation: "-አት, as in ነገረቻት and ሰጠኋት.", source: "VB lines 267–279" },
          { id: "l05-g3-3", type: "fillBlanks", prompt: "Add the ending for “me” to each verb.", text: "ነገረች → ነገረች___ · ረዳ → ረዳ___ · ገዛ → ገዛል___", answer: ["ኝ", "ኝ", "ኝ"], explanation: "-ኝ is “me”; with ገዛ you need the -ል- first: ገዛልኝ.", source: "VB lines 253, 267; PDF L5 ሰ.6" },
          { id: "l05-g3-4", type: "fillBlanks", prompt: "Complete the ነገረች table (from Verbs.docx).", text: "She told him: ነገረች___ · She told her: ነገረ___ · She told them: ነገረ___", answer: ["ው", "ቻት", "ቻቸው"], explanation: "ነገረችው, ነገረቻት, ነገረቻቸው.", source: "VB lines 271–276" },
          { id: "l05-g3-5", type: "transform", prompt: "Add “it” to the verb.", from: "መጽሐፉን ረሳሁ።", instruction: "Say “I forgot it” with the object ending.", answer: "መጽሐፉን ረሳሁት።", accept: ["ረሳሁት።", "መጽሐፉን ረሳሁት"], answerTr: "metshafun ressahut", explanation: "ረሳሁ + ት. The ending is -ት, not -ው, after the 2nd-order ሁ.", source: "PDF L5 ሰ.1" },
          { id: "l05-g3-6", type: "transform", prompt: "Add “her” to the verb.", from: "ማርታን መንገድ ላይ አየሁ።", instruction: "Say “I saw her” with the object ending.", answer: "ማርታን መንገድ ላይ አየኋት።", accept: ["ማርታን መንገድ ላይ አየኋት"], answerTr: "Martan menged lay ayyehuat", explanation: "This is PDF exercise ሰ.9 exactly.", source: "PDF L5 ሰ.9" },
          { id: "l05-g3-7", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሰ.5).", from: "መጽሐፍ ማን ገዛልህ?", answer: "Who bought you a book?", accept: ["who bought you a book", "Who bought a book for you?"], explanation: "ገዛ + ል + ህ = bought for you (m.).", source: "PDF L5 ሰ.5" },
          { id: "l05-g3-8", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሰ.8).", from: "ከረዳኸኝ እቤት እመጣለሁ፡፡", answer: "If you help me I will come home.", accept: ["if you help me i will come home", "If you help me, I'll come to the house."], explanation: "ረዳ + ኸ (you) + ኝ (me), inside the ከ- “if” frame you meet in Lesson 6.", source: "PDF L5 ሰ.8" },
          { id: "l05-g3-9", type: "type", prompt: "Write in Amharic: “I gave my sister a book” (PDF exercise ሰ.7).", answer: "ለእኅቴ መጽሐፍ ሰጠኋት።", accept: ["ለእህቴ መጽሐፍ ሰጠኋት።", "ለእኅቴ መጽሐፍ ሰጠኋት"], answerTr: "le-ihitie metshaf settehuat", explanation: "ለ marks who it was for, and -ኋት repeats “her” on the verb.", source: "PDF L5 ሰ.7" },
          { id: "l05-g3-10", type: "open", prompt: "Write four sentences about things people did for you or you did for them, using an object ending each time.", modelAnswer: "እናቴ ስልክ ደወለችልኝ።\nወንድሜ ሙዝ ገዛልኝ።\nለማርታ መጽሐፍ ሰጠኋት።\nጓደኛዬ ረዳኝ።", modelAnswerEn: "My mother telephoned me. My brother bought me bananas. I gave Martha a book. My friend helped me.", checklist: ["Four different verbs", "An object ending on each verb", "At least one with the -ል- for “for me”"], source: "PDF L5 ሰ" }
        ]
      },
      {
        id: "l05-g4", title: { am: "እየ … ነው", en: "What is happening right now" },
        explanation: "To say something is going on **at this moment**, Amharic puts **እየ-** in front of the verb stem and **ነው** at the end:\n\n**እየ**በላሁ **ነው**። I am eating.\n**እየ**መጣሁ **ነው**። I am coming.\n**እየ**ተማርኩ **ነው**። I am learning.\n\nThe middle part carries the same person endings you learnt for the past: እየበላ**ሁ** I, እየበላ**ህ** you (m.), እየበላ**ሽ** you (f.), እየበላ**ች** she, and so on. The ነው at the end never changes.\n\n**The negative** replaces ነው with **አይደለም**:\n\nእየመጣሁ **አይደለም**፤ ገና እቤት ነኝ። I am not coming; I am still at home.\n\n**A second use.** The same እየ- form, without ነው, means “while”:\n\nምሳ **እየበላሁ** ጓደኛዬ መጣ። While I was eating lunch, my friend came.\nወደ ቢሮ **እየሄድኩ** እናቴ መጣች። While I was going to the office, my mother came.\n\nYour PDF drills both uses side by side in exercise ሐ, items 18 to 30.",
        table: { headers: ["Person", "Progressive", "English"], rows: [["እኔ", "እየበላሁ ነው", "I am eating"], ["አንተ", "እየበላህ ነው", "you (m.) are eating"], ["አንቺ", "እየበላሽ ነው", "you (f.) are eating"], ["እሱ", "እየበላ ነው", "he is eating"], ["እሷ", "እየበላች ነው", "she is eating"], ["እኛ", "እየበላን ነው", "we are eating"], ["እናንተ", "እየበላችሁ ነው", "you (pl.) are eating"], ["እነሱ", "እየበሉ ነው", "they are eating"], ["negative", "እየበላሁ አይደለም", "I am not eating"]] },
        examples: [
          { am: "ምሳዬን እየበላሁ ነው፡፡", en: "I am eating my lunch.", source: "PDF L5 ሐ.18" },
          { am: "አማርኛ እየተማርኩ ነው፡፡", en: "I am learning Amharic.", source: "PDF L5 ሐ.21" },
          { am: "እየመጣሁ አይደለም፤ ገና እቤት ነኝ፡፡", en: "I am not coming; I am still at home.", source: "PDF L5 ሐ.23" },
          { am: "ምሳ እየበላሁ ጓደኛዬ መጣ፡፡", en: "While I was eating lunch, my friend came.", source: "PDF L5 ሐ.28" },
          { am: "ምን እያደረግክ ነው?", en: "What are you doing?", source: "PDF L5 መ.1" }
        ],
        practice: [
          { id: "l05-g4-1", type: "mcq", prompt: "Which one means “I am coming”?", options: ["መጣሁ", "እየመጣሁ ነው", "አልመጣሁም", "እመጣለሁ"], answer: 1, explanation: "እየ- in front, ነው at the end.", source: "PDF L5 ሐ.19" },
          { id: "l05-g4-2", type: "mcq", prompt: "How do you make it negative?", options: ["add አል- to the verb", "replace ነው with አይደለም", "add -ም to the end", "put ገና in front"], answer: 1, explanation: "እየመጣሁ አይደለም።", source: "PDF L5 ሐ.23" },
          { id: "l05-g4-3", type: "conjugate", sentence: "ምሳዬን እየበላሁ ነው፡፡", person: "አንቺ", prompt: "Say the same sentence about አንቺ (PDF exercise ሐ.18).", answer: "ምሳሽን እየበላሽ ነው።", accept: ["ምሳሽን እየበላሽ ነው", "ምሳዬን እየበላሽ ነው።"], answerTr: "misashin iyebelash new", explanation: "Both the possessive and the verb ending change for አንቺ.", source: "PDF L5 ሐ.18" },
          { id: "l05-g4-4", type: "conjugate", sentence: "አማርኛ እየተማርኩ ነው፡፡", person: "እሷ", prompt: "Say the same sentence about እሷ (PDF exercise ሐ.21).", answer: "አማርኛ እየተማረች ነው።", accept: ["አማርኛ እየተማረች ነው"], answerTr: "amarigna iyetemarech new", explanation: "-ኩ becomes -ች for “she”.", source: "PDF L5 ሐ.21" },
          { id: "l05-g4-5", type: "conjugate", sentence: "ከቤት እየመጣሁ ነው፡፡", person: "እኛ", prompt: "Say the same sentence about እኛ (PDF exercise ሐ.19).", answer: "ከቤት እየመጣን ነው።", accept: ["ከቤት እየመጣን ነው"], answerTr: "kebiet iyemettan new", explanation: "-ሁ becomes -ን for “we”.", source: "PDF L5 ሐ.19" },
          { id: "l05-g4-6", type: "transform", prompt: "Make it negative (PDF exercise ሐ.23).", from: "እየመጣሁ ነው።", instruction: "Replace ነው with the negative.", answer: "እየመጣሁ አይደለም።", accept: ["እየመጣሁ አይደለም"], answerTr: "iyemettahu aydellem", explanation: "ነው → አይደለም.", source: "PDF L5 ሐ.23" },
          { id: "l05-g4-7", type: "transform", prompt: "Change the past to the progressive.", from: "ምሳዬን በላሁ።", instruction: "Say that you are eating it right now.", answer: "ምሳዬን እየበላሁ ነው።", accept: ["ምሳዬን እየበላሁ ነው"], answerTr: "misayen iyebelahu new", explanation: "በላሁ → እየበላሁ ነው.", source: "PDF L5 ሐ.18" },
          { id: "l05-g4-8", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሐ.28).", from: "ምሳ እየበላሁ ጓደኛዬ መጣ፡፡", answer: "While I was eating lunch, my friend came.", accept: ["while i was eating lunch my friend came", "My friend came while I was eating lunch."], explanation: "Without ነው, the እየ- form means “while”.", source: "PDF L5 ሐ.28" },
          { id: "l05-g4-9", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ሐ.25).", from: "I am making coffee.", answer: "ቡና እያፈላሁ ነው።", accept: ["ቡና እያፈላሁ ነው"], explanation: "አፈላ (to boil, to brew) → እያፈላሁ ነው።", source: "PDF L5 ሐ.25" },
          { id: "l05-g4-10", type: "open", prompt: "Write four sentences about what is happening around you right now, and one about what is not.", modelAnswer: "አማርኛ እየተማርኩ ነው።\nቡና እየጠጣሁ ነው።\nጓደኛዬ እየመጣ ነው።\nዝናብ እየዘነበ ነው።\nቴሌቪዥን እያየሁ አይደለም።", modelAnswerEn: "I am learning Amharic. I am drinking coffee. My friend is coming. It is raining. I am not watching television.", checklist: ["Four positive progressives with እየ- … ነው", "One negative with አይደለም", "Different verbs each time"], source: "PDF L5 ሐ.18–30" }
        ]
      },
      {
        id: "l05-g5", title: { am: "የስሜት ግሶች", en: "Feeling verbs: “it tires me”" },
        explanation: "For being tired, hungry, cold, ill or glad, Amharic does not say “I am tired”. It says **“it tired me”**, and the person goes on the verb as an **object ending**, the ones you learnt in point 3:\n\n**ደከመኝ** I am tired · **ራበኝ** I am hungry · **ጠማኝ** I am thirsty · **በረደኝ** I am cold · **አመመኝ** I am ill · **ተሻለኝ** I feel better · **ተመቸኝ** it suits me · **ገባኝ** I understand\n\nChange the ending to change the person, not the verb:\n\nደከመ**ኝ** I am tired · ደከመ**ህ** you (m.) are tired · ደከመ**ሽ** you (f.) are tired · ደከመ**ው** he is tired · ደከማ**ት** she is tired · ደከመ**ን** we are tired · ደከማ**ችሁ** you (pl.) are tired\n\nThe negative is the ordinary one, wrapped round the whole thing: **አልተመቸኝም** it does not suit me.\n\n**ደስ አለ** works the same way and is the normal way to say you are pleased: **ደስ አለኝ** or, very commonly, **ደስ ብሎኛል** I am glad.\n\nThe full list from your PDF: ደከመ, ተመቸ, ሞቀ, ገረመ, ገባ, አመመ, ተሻለ, ራበ, ደስ አለ, መሰለ, በረደ, ሰለቸ, ጠማ, ቅር አለ, በቃ.",
        table: { headers: ["Amharic", "Literally", "English"], rows: [["ደከመኝ", "it tired me", "I am tired"], ["ራበኝ", "it hungered me", "I am hungry"], ["ጠማኝ", "it thirsted me", "I am thirsty"], ["በረደኝ", "it chilled me", "I am cold"], ["ሞቀኝ", "it warmed me", "I am warm"], ["አመመኝ", "it pained me", "I am ill"], ["ተሻለኝ", "it improved for me", "I feel better"], ["ገባኝ", "it entered me", "I understand"], ["ደስ አለኝ", "pleasure said to me", "I am glad"], ["ሰለቸኝ", "it bored me", "I am bored"], ["በቃኝ", "it sufficed me", "I have had enough"]] },
        examples: [
          { am: "ገባህ?", en: "Do you understand?", source: "PDF L5 ሸ.1" },
          { am: "ትንሽ ተሻለህ?", en: "Do you feel a little better?", source: "PDF L5 ሸ.2" },
          { am: "ደከማችሁ?", en: "Are you (pl.) tired?", source: "PDF L5 ሸ.3" },
          { am: "ውኃ ጠማሽ?", en: "Are you thirsty?", source: "PDF L5 ሸ.5" },
          { am: "ምንህን አመመህ?", en: "What is hurting you?", source: "PDF L5 ሸ.7" },
          { am: "ወደዚህ አገር ስለመጣሁ ደስ ብሎኛል፡፡", en: "I am glad that I came to this country.", source: "PDF L5 ሐ.16" }
        ],
        practice: [
          { id: "l05-g5-1", type: "mcq", prompt: "How do you say “I am hungry”?", options: ["ራበ ነኝ", "ራበኝ", "እራበኛለሁ", "ራብ ነኝ"], answer: 1, explanation: "The person is an object ending on the verb: ራበኝ.", source: "PDF L5 p.14" },
          { id: "l05-g5-2", type: "mcq", prompt: "ገባህ? means…", options: ["Did you go in?", "Do you understand?", "Are you tired?", "Both “did you go in” and “do you understand”"], answer: 3, explanation: "ገባ is both “to enter” and, with an object ending, “to be understood”. Context decides.", source: "PDF L5 ሸ.1" },
          { id: "l05-g5-3", type: "fillBlanks", prompt: "Change the person on each feeling verb.", text: "I am tired: ደከመ___ · you (f.) are tired: ደከመ___ · we are tired: ደከመ___", answer: ["ኝ", "ሽ", "ን"], explanation: "The verb stays the same; only the ending changes.", source: "PDF L5 p.14; ሸ.3" },
          { id: "l05-g5-4", type: "fillBlanks", prompt: "Fill in the feeling verb that fits.", text: "ውኃ እፈልጋለሁ። ___። · አልበላሁም። ___። · ኮቴ የለም። ___።", bank: ["ጠማኝ", "ራበኝ", "በረደኝ"], answer: ["ጠማኝ", "ራበኝ", "በረደኝ"], explanation: "Thirsty, hungry, cold.", source: "PDF L5 p.14" },
          { id: "l05-g5-5", type: "transform", prompt: "Ask the same question of a woman.", from: "ገባህ?", instruction: "Change the ending to the one for አንቺ.", answer: "ገባሽ?", accept: ["ገባሽ"], answerTr: "gebash", explanation: "-ህ becomes -ሽ.", source: "PDF L5 ሸ.1" },
          { id: "l05-g5-6", type: "transform", prompt: "Ask the same question of one man.", from: "ደከማችሁ?", instruction: "Change the ending to the one for አንተ.", answer: "ደከመህ?", accept: ["ደከመህ"], answerTr: "dekkemeh", explanation: "-አችሁ becomes -ህ.", source: "PDF L5 ሸ.3" },
          { id: "l05-g5-7", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሸ.10).", from: "አልተመቸህም?", answer: "Is it not comfortable for you?", accept: ["is it not comfortable for you", "Isn't it comfortable?", "Doesn't it suit you?"], explanation: "The negative wraps the whole thing: አል- ተመቸ -ህ -ም.", source: "PDF L5 ሸ.10" },
          { id: "l05-g5-8", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሸ.9).", from: "ካመመህ ና!", answer: "If you are ill, come!", accept: ["if you are ill come", "If it hurts, come!", "If you're sick, come."], explanation: "ካ- is the “if” prefix you meet properly in Lesson 6; ና is “come!”, which is Lesson 9.", source: "PDF L5 ሸ.9" },
          { id: "l05-g5-9", type: "type", prompt: "Write in Amharic: “I am tired, but I am glad.”", answer: "ደከመኝ፤ ግን ደስ ብሎኛል።", accept: ["ደከመኝ ግን ደስ ብሎኛል።", "ደከመኝ፤ ግን ደስ አለኝ።", "ደከመኝ፤ ግን ደስ ብሎኛል"], answerTr: "dekkemegn, gin des bilognal", explanation: "Both feelings take an object ending; ግን joins them.", source: "PDF L5 p.14; ሐ.16" },
          { id: "l05-g5-10", type: "open", prompt: "Write four sentences about how you feel right now, using four different feeling verbs.", modelAnswer: "ደከመኝ።\nራበኝ።\nበረደኝ።\nግን ደስ ብሎኛል።", modelAnswerEn: "I am tired. I am hungry. I am cold. But I am glad.", checklist: ["Four different feeling verbs", "The -ኝ ending on each", "No ነኝ: these verbs do not take it"], source: "PDF L5 p.14, ሸ" }
        ]
      },
      {
        id: "l05-g6", title: { am: "የጊዜ ማያያዣ", en: "Joining events in time: and then, after, because" },
        explanation: "Once you can say what happened, you need to string events together. Your PDF uses these, and exercise ሐ drills them:\n\n**-ና on the verb** = and then. በሩን ከፈትኩ**ና** ገባሁ። I opened the door and went in.\n\n**ከ … በኋላ** = after. ምሳ **ከ**በላሁ **በኋላ** ሻይ ጠጣሁ። After I ate lunch I drank tea.\n\n**ከ … በፊት** = before. **ከ**ቁርስ **በፊት** ጸሎት አደርጋለሁ። Before breakfast I pray.\n\n**በ … ጊዜ** = at the time when. ዝናብ **በ**መጣ **ጊዜ** ከዛፍ ሥር ነበርኩ። When the rain came I was under a tree.\n\n**ስለ-** on the verb = because. **ስለ**መጣሽ አመሰግናለሁ። Thank you for coming. ወደዚህ አገር **ስለ**መጣሁ ደስ ብሎኛል። I am glad because I came here.\n\nAnd the plain linking words from your word list: **ከዚያ** then · **ከዚያም** and then · **ከዚያ በኋላ** afterwards · **ስለዚህ** so, therefore · **ምክንያቱም** because · **ግን** but.\n\nNotice that ከ … በኋላ and ከ … በፊት use the same ከ you learnt for places in Lesson 4. Amharic reuses its prepositions for time without changing them.",
        table: { headers: ["Pattern", "Amharic", "English"], rows: [["verb + -ና", "ከፈትኩና ገባሁ", "I opened it and went in"], ["ከ … በኋላ", "ምሳ ከበላሁ በኋላ", "after I ate lunch"], ["ከ … በፊት", "ከቁርስ በፊት", "before breakfast"], ["በ … ጊዜ", "ዝናብ በመጣ ጊዜ", "when the rain came"], ["ስለ + verb", "ስለመጣሽ", "because you came"], ["ከዚያ", "ከዚያ ወደ ቤት ሄድኩ", "then I went home"], ["ስለዚህ", "ስለዚህ እቤት ቀረሁ", "so I stayed at home"], ["ምክንያቱም", "ምክንያቱም ደከመኝ", "because I was tired"], ["ግን", "ግን አልጠጣሁም", "but I did not drink"]] },
        examples: [
          { am: "በሩን ከፈትኩና ገባሁ፡፡", en: "I opened the door and went in.", source: "PDF L5 ሐ.4" },
          { am: "ምሳ ከበላሁ በኋላ ሻይ ጠጣሁ፡፡", en: "After I ate lunch I drank tea.", source: "PDF L5 ሐ.7" },
          { am: "መስኮቱንና በሩን ከከፈትኩ በኋላ ቤቱን አጸዳሁ፡፡", en: "After I opened the window and the door I cleaned the house.", source: "PDF L5 ሐ.9" },
          { am: "ዝናብ በመጣ ጊዜ ከዛፍ ሥር ነበርኩ፡፡", en: "When the rain came I was under a tree.", source: "PDF L5 ሐ.11" },
          { am: "ሥራዬን ስለጨረስኩ ቶሎ እንገናኛለን፡፡", en: "Since I have finished my work we will meet soon.", source: "PDF L5 ሐ.17" }
        ],
        practice: [
          { id: "l05-g6-1", type: "mcq", prompt: "Which one means “after I ate”?", options: ["ከበላሁ በፊት", "ከበላሁ በኋላ", "በበላሁ ጊዜ", "ስለበላሁ"], answer: 1, explanation: "በኋላ = after; በፊት = before.", source: "PDF L5 ሐ.7" },
          { id: "l05-g6-2", type: "mcq", prompt: "ስለመጣሽ አመሰግናለሁ means…", options: ["Thank you for coming.", "Come and thank me.", "I came and thanked you.", "Thank you before you come."], answer: 0, explanation: "ስለ- on the verb gives “because you came”, which English turns into “for coming”.", source: "PDF L5 ሠ.9" },
          { id: "l05-g6-3", type: "fillBlanks", prompt: "Fill in the connector.", text: "ገበያ ሄድኩ፤ ___ ወደ ቤት ተመለስኩ። · ደከመኝ፤ ___ አልመጣሁም። · ሄድኩ፤ ___ አልገዛሁም።", bank: ["ከዚያ", "ስለዚህ", "ግን"], answer: ["ከዚያ", "ስለዚህ", "ግን"], explanation: "Then, therefore, but.", source: "PDF L5 p.9–10" },
          { id: "l05-g6-4", type: "transform", prompt: "Join the two sentences with -ና (PDF exercise ሐ.4).", from: "በሩን ከፈትኩ። ገባሁ።", instruction: "Put -ና on the first verb.", answer: "በሩን ከፈትኩና ገባሁ።", accept: ["በሩን ከፈትኩና ገባሁ"], answerTr: "berun keffetkuna gebbahu", explanation: "-ና on the verb means “and then”.", source: "PDF L5 ሐ.4" },
          { id: "l05-g6-5", type: "transform", prompt: "Join the two sentences with ከ … በኋላ.", from: "ምሳ በላሁ። ሻይ ጠጣሁ።", instruction: "Say “after I ate lunch, I drank tea”.", answer: "ምሳ ከበላሁ በኋላ ሻይ ጠጣሁ።", accept: ["ምሳ ከበላሁ በኋላ ሻይ ጠጣሁ"], answerTr: "misa kebellahu behuala shay tettahu", explanation: "ከ goes on the front of the verb, በኋላ after it.", source: "PDF L5 ሐ.7" },
          { id: "l05-g6-6", type: "conjugate", sentence: "ምሳ ከበላሁ በኋላ ሻይ ጠጣሁ፡፡", person: "አንተ", prompt: "Say the same sentence about አንተ (PDF exercise ሐ.7).", answer: "ምሳ ከበላህ በኋላ ሻይ ጠጣህ።", accept: ["ምሳ ከበላህ በኋላ ሻይ ጠጣህ"], answerTr: "misa kebellah behuala shay tettah", explanation: "Both verbs change ending, inside the frame and outside it.", source: "PDF L5 ሐ.7; መ.8" },
          { id: "l05-g6-7", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሐ.16).", from: "ወደዚህ አገር ስለመጣሁ ደስ ብሎኛል፡፡", answer: "I am glad that I came to this country.", accept: ["i am glad that i came to this country", "I am glad because I came to this country."], explanation: "ስለ + past = because I …", source: "PDF L5 ሐ.16" },
          { id: "l05-g6-8", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ሐ.8).", from: "I went to Piassa and bought vegetables and fruit.", answer: "ወደ ፒያሳ ሄድኩና አትክልትና ፍራፍሬ ገዛሁ።", accept: ["ወደ ፒያሳ ሄድኩና አትክልትና ፍራፍሬ ገዛሁ"], explanation: "-ና on ሄድኩ joins the two halves.", source: "PDF L5 ሐ.8" },
          { id: "l05-g6-9", type: "type", prompt: "Write in Amharic: “When the rain came I was under a tree” (PDF exercise ሐ.11).", answer: "ዝናብ በመጣ ጊዜ ከዛፍ ሥር ነበርኩ።", accept: ["ዝናብ በመጣ ጊዜ ከዛፍ ሥር ነበርኩ", "ዝናብ በመጣ ጊዜ ከዛፍ ስር ነበርኩ።"], answerTr: "zinab bemetta gizie kezaf sir nebberku", explanation: "በ + past + ጊዜ = at the time when.", source: "PDF L5 ሐ.11" },
          { id: "l05-g6-10", type: "open", prompt: "Tell the story of your yesterday in six sentences, using a different connector between each pair.", modelAnswer: "ትላንት ጠዋት ተነሣሁና ቁርስ በላሁ።\nከቁርስ በኋላ ወደ ሥራ ሄድኩ።\nከዚያ ብዙ ኢሜል ጻፍኩ።\nምሳ ከበላሁ በኋላ ጓደኛዬን አገኘሁ።\nደከመኝ፤ ስለዚህ ቶሎ ወደ ቤት ተመለስኩ።\nማታ ቴሌቪዥን አየሁ፤ ግን ቡና አልጠጣሁም።", modelAnswerEn: "Yesterday morning I got up and ate breakfast. After breakfast I went to work. Then I wrote many emails. After I ate lunch I met my friend. I was tired, so I went home quickly. In the evening I watched television, but I did not drink coffee.", checklist: ["Six sentences in the past", "At least four different connectors", "At least one negative", "Each sentence ends with ።"], source: "PDF L5 ሐ" }
        ]
      }
    ],
    synthesis: { id: "l05-synth", type: "open", prompt: "Synthesis: write the story of a day when something happened, in 10 to 12 lines. Use the past tense throughout, at least two negatives, at least three time connectors, at least two definite objects marked with -ን, at least one object ending such as -ኝ or -ት, one progressive with እየ … ነው, and one feeling verb such as ደከመኝ.", modelAnswer: "ትላንት ቅዳሜ ነበር። የአበበ ሠርግ ነበር።\nጠዋት ተነሣሁና ባሕላዊ ልብስ ለበስኩ።\nከዚያ ወደ ሠርጉ ሄድኩ።\nበሩን ከፈትኩና ገባሁ። ብዙ ሰው ነበር።\nማርታን አየኋት። ስጦታውን ሰጠኋት።\nእንጀራ በወጥ በላሁ፤ ቡና ጠጣሁ።\nምሳ ከበላሁ በኋላ ፎቶ አነሣሁ።\nማርታ፦ “ምን እያደረግሽ ነው?” አለች።\nማታ ደከመኝ፤ ስለዚህ ወደ ቤት ተመለስኩ።\nቴሌቪዥን አላየሁም። ቡና አልጠጣሁም።\nግን ደስ ብሎኛል። ትልቅ ቀን ነበር።", modelAnswerEn: "Yesterday was Saturday. It was Abebe's wedding. In the morning I got up and put on traditional clothes. Then I went to the wedding. I opened the door and went in. There were many people. I saw Martha. I gave her the gift. I ate injera with wot and drank coffee. After I ate lunch I took photographs. Martha said, “What are you doing?” In the evening I was tired, so I went back home. I did not watch television. I did not drink coffee. But I am glad. It was a big day.", checklist: ["Past tense throughout", "Two negatives with አል- … -ም", "Three different time connectors", "Two definite objects marked with -ን", "One object ending such as -ኋት or -ኝ", "One progressive with እየ … ነው", "One feeling verb such as ደከመኝ or ደስ ብሎኛል", "Each sentence ends with ።"], source: "original" }
  };

  // ================= TOGETHER =================
  L.sections.together = {
    deck: deckOf("together"),
    writing: { id: "l05-together-w", type: "open", prompt: "Guided writing: an email to your Amharic teacher telling them about a celebration you went to.\n\n**Plan:** 1. Greeting. 2. What the event was and when (past tense). 3. Three things you did there, joined with connectors. 4. One thing you did not do. 5. How you felt (a feeling verb). 6. Closing.", modelAnswer: "ሰላም ወይዘሮ ማርታ!\nባለፈው ሳምንት የጓደኛዬ ሠርግ ነበር።\nቅዳሜ ጠዋት ባሕላዊ ልብስ ለበስኩና ወደ ሠርጉ ሄድኩ።\nከዚያ እንጀራ በወጥ በላሁ፤ ቡና ጠጣሁ።\nምሳ ከበላሁ በኋላ ብዙ ፎቶ አነሣሁ።\nሙሽራዋን አየኋት። ስጦታ ሰጠኋት።\nግን እስከ መጨረሻው አልቆየሁም። ደከመኝ።\nበጣም ደስ ብሎኝ ነበር።\nይኸው ነው። አመሰግናለሁ።", modelAnswerEn: "Hello Weyzero Martha! Last week it was my friend's wedding. On Saturday morning I put on traditional clothes and went to the wedding. Then I ate injera with wot and drank coffee. After lunch I took many photographs. I saw the bride. I gave her a gift. But I did not stay to the end. I was tired. I was very glad. That is all. Thank you.", checklist: ["Opened with a greeting and a title", "Said what the event was and when", "Three things done, in the past, with connectors", "One negative with አል- … -ም", "One feeling verb", "Closed with ይኸው ነው and አመሰግናለሁ"], source: "original" },
    speaking: { id: "l05-together-s", type: "tutorCard", title: "Tell the story of your week", task: "Speaking preparation for a teacher or friend. Part 1: tell the story of your last seven days in ten sentences, in order, in the past tense, with a connector between each pair. Part 2: your partner interrupts four times with “ምን እያደረግሽ ነበር?” and you answer with an እየ … form. Part 3: your partner asks how you felt at three points and you answer with a feeling verb.", phrases: [{ am: "ትላንት / ባለፈው ሳምንት …", en: "Yesterday / last week …" }, { am: "ጠዋት ተነሣሁና …", en: "In the morning I got up and …" }, { am: "ከዚያ … / ከዚያ በኋላ …", en: "Then … / Afterwards …" }, { am: "… ከበላሁ በኋላ …", en: "After I ate …" }, { am: "… አልሄድኩም። / አልጠጣሁም።", en: "I did not go. / I did not drink." }, { am: "ምን እያደረግሽ ነበር?", en: "What were you doing?" }, { am: "… እየሠራሁ ነበር።", en: "I was working …" }, { am: "ደከመኝ። ራበኝ። ደስ ብሎኛል።", en: "I was tired. I was hungry. I am glad." }], modelAnswers: [{ am: "ሰኞ ጠዋት ተነሣሁና ወደ ሥራ ሄድኩ። ከዚያ ብዙ ኢሜል ጻፍኩ። ምሳ ከበላሁ በኋላ ስብሰባ ነበረኝ። ማታ ደከመኝ፤ ስለዚህ ቶሎ ተኛሁ።", en: "On Monday morning I got up and went to work. Then I wrote many emails. After lunch I had a meeting. In the evening I was tired, so I went to bed early." }, { am: "ማርታን ገበያ አየኋት። ስልክ ደወለችልኝ። አብረን ቡና ጠጣን።", en: "I saw Martha at the market. She telephoned me. We drank coffee together." }], source: "PDF L5 ሐ, ሠ, ሸ" }
  };

  window.LESSONS.push(L);
})();
