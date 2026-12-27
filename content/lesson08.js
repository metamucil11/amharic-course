/* Lesson 8 – ትምህርት ስምንት. Source: PDF pages 18–19 unless stated. See docs/data-format.md.
   The PDF gives this lesson only two translation exercises, so most of the practice here is
   original, built on the twenty sentences those two exercises contain. */
window.LESSONS = window.LESSONS || [];
(function () {
  let n = 0;
  function w(am, tr, en, pos, set, section, exAm, exEn, source, extra) {
    n++;
    return Object.assign({ id: "v-l08-" + String(n).padStart(3, "0"), am, tr, en, pos, set, section, example: exAm ? { am: exAm, en: exEn } : undefined, source: source || "PDF L8 p.18", accept: [], acceptTr: [], needsReview: false }, extra || {});
  }
  const V = [
    // ===== vocabulary deck: money and work =====
    w("ገንዘብ", "genzeb", "money", "noun", "Money and work", "vocabulary", "ምን ያህል ገንዘብ ነበረህ?", "How much money did you have?", "PDF L8 ሀ.8"),
    w("ብር", "birr", "birr, the Ethiopian currency", "noun", "Money and work", "vocabulary", "መቶ ብር አለኝ።", "I have a hundred birr.", "PDF L5 p.9; ሠ.25"),
    w("ሥራ", "sira", "work, a job", "noun", "Money and work", "vocabulary", "ነገ ሥራ አለብህ?", "Do you have work tomorrow?", "PDF L8 ሀ.4", { accept: ["ስራ"], sourceOriginal: "ሥር", note: "PDF Lesson 8 ሀ.4 prints ሥር, which means “root”; ሥራ fits the sentence and matches ሀ.10 (corrections log C-61)." }),
    w("ሠራተኛ", "serategna", "worker, employee", "noun", "Money and work", "vocabulary", "ሠራተኞቹ ብዙ ናቸው።", "The workers are many.", "PDF L2 p.1; PDF L5 ለ.10", { accept: ["ሰራተኛ"] }),
    w("ስብሰባ", "sibseba", "meeting", "noun", "Money and work", "vocabulary", "ሰኞ ዕለት ስብሰባ ነበረብሽ?", "Did you have a meeting on Monday?", "PDF L8 ሀ.6; PDF L5 p.10"),
    w("ቀጠሮ", "ketero", "appointment", "noun", "Money and work", "vocabulary", "ከነገ ወዲያ ሐኪም ቤት ቀጠሮ አለብኝ።", "The day after tomorrow I have an appointment at the clinic.", "PDF L8 ሀ.7; PDF L3 p.5"),
    w("ጊዜ", "gizie", "time", "noun", "Money and work", "vocabulary", "ትላንት ጊዜ ነበረህ?", "Did you have time yesterday?", "PDF L8 ሀ.5; VB line 218"),
    w("በቂ", "beki", "enough, sufficient", "adj", "Money and work", "vocabulary", "ነገ በቂ ጊዜ አለህ?", "Do you have enough time tomorrow?", "PDF L8 ሀ.9; PDF L4 p.7"),
    w("ምን ያህል", "min yahil", "how much, how many", "expr", "Money and work", "vocabulary", "ምን ያህል ገንዘብ ነበረህ?", "How much money did you have?", "PDF L8 ሀ.8; PDF L6 p.15"),
    w("ስንት", "sint", "how many", "pron", "Money and work", "vocabulary", "ስንት መኪና አለሽ?", "How many cars do you have?", "PDF L8 ሀ.2"),
    w("ዕለት", "ilet", "day (of a named day)", "noun", "Money and work", "vocabulary", "ሰኞ ዕለት ስብሰባ ነበረብሽ?", "Did you have a meeting on Monday?", "PDF L8 ሀ.6"),
    w("ቅዳሜና እሑድ", "kidamiena ihud", "the weekend", "expr", "Money and work", "vocabulary", "ቅዳሜና እሑድ ሥራ አለብኝ።", "I have work at the weekend.", "PDF L8 ለ.6; PDF L4 ሠ.5", { accept: ["ቅዳሜና እሁድ"] }),
    w("ማታ", "mata", "evening", "noun", "Money and work", "vocabulary", "ማታ ስብሰባ ነበረብኝ።", "I had a meeting in the evening.", "PDF L8 ለ.7; PDF L6 ለ.8"),
    w("ሮብ", "rob", "Wednesday", "noun", "Money and work", "vocabulary", "ሮብ ቀጠሮ ነበረን።", "We had an appointment on Wednesday.", "PDF L8 ለ.9; SI line 13", { accept: ["ረቡዕ"] }),
    w("ሐኪም ቤት", "hakim biet", "clinic, hospital", "noun", "Money and work", "vocabulary", "ሐኪም ቤት ቀጠሮ አለብኝ።", "I have an appointment at the clinic.", "PDF L8 ሀ.7; PDF L2 በ.5", { accept: ["ሀኪም ቤት"] }),
    w("መኪና", "mekina", "car", "noun", "Money and work", "vocabulary", "ስንት መኪና አለሽ?", "How many cars do you have?", "PDF L8 ሀ.2"),
    w("ወንበር", "wenber", "chair", "noun", "Money and work", "vocabulary", "ስንት ወንበርና ጠረጴዛ አለህ?", "How many chairs and tables do you have?", "PDF L8 ለ.3"),
    w("ጠረጴዛ", "terepieza", "table", "noun", "Money and work", "vocabulary", "ስንት ጠረጴዛ አለህ?", "How many tables do you have?", "PDF L8 ለ.3"),
    w("ልጅ", "lij", "child", "noun", "Money and work", "vocabulary", "ሁለት ልጅ አለኝ።", "I have two children.", "PDF L8 ሀ.1"),
    w("ወንድም", "wendim", "brother", "noun", "Money and work", "vocabulary", "ስንት ወንድም እና እኅት አለዎት?", "How many brothers and sisters do you have?", "PDF L8 ሀ.3"),
    w("እኅት", "ihit", "sister", "noun", "Money and work", "vocabulary", "ወንድም እና እኅት የለኝም።", "I have no brothers or sisters.", "PDF L8 ሀ.3; ለ.4", { accept: ["እህት"] }),
    w("ጓደኛ", "guadegna", "friend", "noun", "Money and work", "vocabulary", "ጥሩ ጓደኞች አላችሁ።", "You have good friends.", "PDF L8 ለ.10; VB line 177"),

    // ===== story deck: a busy week =====
    w("ሳምንት", "samint", "week", "noun", "A busy week", "story", "በዚህ ሳምንት ብዙ ሥራ አለብኝ።", "This week I have a lot of work.", "PDF L5 p.9; PDF L6 p.15"),
    w("ቢሮ", "biro", "office", "noun", "A busy week", "story", "ጌታቸው ቢሮ አለው።", "Getachew has an office.", "PDF L4 ሠ.6, ሠ.15"),
    w("ሱቅ", "suk", "shop", "noun", "A busy week", "story", "አዲስ ሱቅ አለው።", "He has a new shop.", "PDF L6 ለ.13"),
    w("ገበያ", "gebeya", "market", "noun", "A busy week", "story", "መርካቶ ትልቅ ገበያ ነው።", "Merkato is a big market.", "PDF L3 p.5"),
    w("መርካቶ", "Merkato", "Merkato, the great market of Addis Ababa", "name", "A busy week", "story", "መርካቶ ገበያ አለ።", "There is a market at Merkato.", "PDF L3 ሠ.9"),
    w("ዕቃ", "ika", "goods, things, an item", "noun", "A busy week", "story", "ብዙ ዕቃ አለው።", "He has a lot of goods.", "PDF L10 ረ.11"),
    w("ዋጋ", "waga", "price", "noun", "A busy week", "story", "ዋጋው ስንት ነው?", "What is the price?", "FSI Vol. 1 (not in the learner's files)"),
    w("ደንበኛ", "denbegna", "customer", "noun", "A busy week", "story", "ብዙ ደንበኛ አለው።", "He has many customers.", "FSI Vol. 1 (not in the learner's files)"),
    w("ገበሬ", "geberie", "farmer", "noun", "A busy week", "story", "ገበሬው መሬት አለው።", "The farmer has land.", "PDF L2 ቀ.10"),
    w("ነጋዴ", "negadie", "trader, merchant", "noun", "A busy week", "story", "ነጋዴው ብዙ ዕቃ አለው።", "The trader has a lot of goods.", "FSI Vol. 1 (not in the learner's files)"),
    w("ሥራ ፈላጊ", "sira felagi", "job-seeker", "expr", "A busy week", "story", "ሥራ ፈላጊ ነኝ።", "I am looking for work.", "Built on ሥራ + ፈለገ (PDF L6 p.15)"),
    w("ትርፍ", "tirf", "profit; spare, extra", "noun", "A busy week", "story", "ትርፍ ጊዜ አለኝ።", "I have spare time.", "PDF L6 p.15 (ትርፍ ጊዜ)"),
    w("ወር", "wer", "month", "noun", "A busy week", "story", "በዚህ ወር ብዙ ሥራ አለብን።", "This month we have a lot of work.", "PDF L5 ለ.3"),

    // ===== culture deck: Merkato and the working day =====
    w("ብዙ", "bizu", "many, much", "adj", "Merkato", "culture", "መርካቶ ብዙ ሰው አለ።", "There are many people in Merkato.", "PDF L4 ሐ.12"),
    w("ሰው", "sew", "person", "noun", "Merkato", "culture", "ብዙ ሰው አለ።", "There are many people.", "PDF L2 p.1"),
    w("ሁሉ", "hulu", "all, every", "pron", "Merkato", "culture", "ሁሉ ነገር በመርካቶ አለ።", "Everything is in Merkato.", "FSI Vol. 1 (not in the learner's files)"),
    w("ማንም", "manim", "anyone; no one (with a negative)", "pron", "Merkato", "culture", "ማንም የለም።", "There is no one.", "FSI Vol. 1 (not in the learner's files)"),
    w("ምንም", "minim", "anything; nothing (with a negative)", "pron", "Merkato", "culture", "ምንም የለም።", "There is nothing.", "PDF L5 (ምንም አይደለም); FSI Vol. 1"),
    w("ሌላ", "liela", "other, another", "adj", "Merkato", "culture", "ሌላ ነገር አለ?", "Is there anything else?", "VB line 218 (ሌላ)"),
    w("አፍሪካ", "Afrika", "Africa", "name", "Merkato", "culture", "መርካቶ በአፍሪካ ትልቅ ገበያ ነው።", "Merkato is a big market in Africa.", "FSI Vol. 1 (not in the learner's files)"),
    w("ከተማ", "ketema", "town, city", "noun", "Merkato", "culture", "አዲስ አበባ ትልቅ ከተማ ናት።", "Addis Ababa is a big city.", "FSI Vol. 1 (not in the learner's files)"),
    w("ቡና", "buna", "coffee", "noun", "Merkato", "culture", "ቡና ከኢትዮጵያ ይላካል።", "Coffee is exported from Ethiopia.", "PDF L4 ሠ.8"),
    w("እህል", "ihil", "grain", "noun", "Merkato", "culture", "እህል በመርካቶ ይሸጣል።", "Grain is sold at Merkato.", "FSI Vol. 1 (not in the learner's files)"),

    // ===== grammar deck: having and owing =====
    w("አለኝ", "alegn", "I have", "verb", "Having and owing", "grammar", "ሁለት ልጅ አለኝ።", "I have two children.", "PDF L8 ሀ.1"),
    w("አለሽ", "alesh", "you (f.) have", "verb", "Having and owing", "grammar", "ስንት መኪና አለሽ?", "How many cars do you have?", "PDF L8 ሀ.2"),
    w("አለህ", "aleh", "you (m.) have", "verb", "Having and owing", "grammar", "ነገ በቂ ጊዜ አለህ?", "Do you have enough time tomorrow?", "PDF L8 ሀ.9"),
    w("አለው", "alew", "he has", "verb", "Having and owing", "grammar", "አበበ መኪና አለው።", "Abebe has a car.", "Built on the pattern of PDF L8 ሀ"),
    w("አላት", "alat", "she has", "verb", "Having and owing", "grammar", "ሰብለ ሁለት መኪና ነበራት።", "Seble had two cars.", "PDF L8 ለ.5 (English prompt “She had two cars”)"),
    w("አለን", "alen", "we have", "verb", "Having and owing", "grammar", "ብዙ ጊዜ አለን።", "We have plenty of time.", "Built on the pattern of PDF L8 ሀ"),
    w("አለዎት", "alewot", "you (polite) have", "verb", "Having and owing", "grammar", "ስንት ወንድም እና እኅት አለዎት?", "How many brothers and sisters do you have?", "PDF L8 ሀ.3"),
    w("የለኝም", "yelegnim", "I do not have", "verb", "Having and owing", "grammar", "ወንድም እና እኅት የለኝም።", "I have no brothers or sisters.", "PDF L8 ለ.4"),
    w("ነበረኝ", "nebberegn", "I had", "verb", "Having and owing", "grammar", "ትላንት ጊዜ ነበረኝ።", "I had time yesterday.", "PDF L8 ሀ.5"),
    w("ነበረህ", "nebbereh", "you (m.) had", "verb", "Having and owing", "grammar", "ትላንት ጊዜ ነበረህ?", "Did you have time yesterday?", "PDF L8 ሀ.5"),
    w("አለብኝ", "alebign", "I must; I have on me", "verb", "Having and owing", "grammar", "ከነገ ወዲያ ቀጠሮ አለብኝ።", "The day after tomorrow I have an appointment.", "PDF L8 ሀ.7"),
    w("አለብህ", "alebih", "you (m.) must", "verb", "Having and owing", "grammar", "ነገ ሥራ አለብህ?", "Do you have work tomorrow?", "PDF L8 ሀ.4"),
    w("ነበረብኝ", "nebberebign", "I had to; I had on me", "verb", "Having and owing", "grammar", "ማታ ስብሰባ ነበረብኝ።", "I had a meeting in the evening.", "PDF L8 ለ.7"),
    w("ነበረብሽ", "nebberebish", "you (f.) had to", "verb", "Having and owing", "grammar", "ሰኞ ዕለት ስብሰባ ነበረብሽ?", "Did you have a meeting on Monday?", "PDF L8 ሀ.6"),
    w("የለብኝም", "yelebignim", "I do not have to", "verb", "Having and owing", "grammar", "ነገ መሥራት የለብኝም።", "I do not have to work tomorrow.", "PDF L7 ለ.10 (የለብህም)"),

    // ===== together deck: talking about your week =====
    w("ነገ", "nege", "tomorrow", "adv", "Your week", "together", "ነገ ሥራ አለብኝ።", "Tomorrow I have work.", "PDF L8 ለ.1; PDF L6 p.15"),
    w("ትላንት", "tilant", "yesterday", "adv", "Your week", "together", "ትላንት ጊዜ ነበረህ?", "Did you have time yesterday?", "PDF L8 ሀ.5", { accept: ["ትናንት"] }),
    w("ከነገ ወዲያ", "kenege wediya", "the day after tomorrow", "expr", "Your week", "together", "ከነገ ወዲያ ቀጠሮ አለብኝ።", "The day after tomorrow I have an appointment.", "PDF L8 ሀ.7"),
    w("ሰኞ", "segno", "Monday", "noun", "Your week", "together", "ሰኞ ዕለት ስብሰባ ነበረብሽ?", "Did you have a meeting on Monday?", "PDF L8 ሀ.6; SI line 11"),
    w("ሁልጊዜ", "hulgizie", "always", "adv", "Your week", "together", "ሁልጊዜ ሥራ አለብኝ።", "I always have work.", "PDF L6 p.15"),
    w("ቶሎ", "tolo", "quickly, soon", "adv", "Your week", "together", "ቶሎ መጨረስ አለብኝ።", "I have to finish quickly.", "PDF L5 p.10"),
    w("ጠዋት", "tewat", "morning", "noun", "Your week", "together", "ጠዋት ስብሰባ አለብኝ።", "I have a meeting in the morning.", "PDF L6 p.15"),
    w("ከሰዓት በኋላ", "keseat behuala", "in the afternoon", "expr", "Your week", "together", "ከሰዓት በኋላ ቀጠሮ አለኝ።", "In the afternoon I have an appointment.", "PDF L6 p.15"),
    w("ብቻ", "bicha", "only", "adv", "Your week", "together", "አንድ ቀን ብቻ አለኝ።", "I have only one day.", "FSI Vol. 1 (not in the learner's files)"),
    w("እረፍት", "irift", "rest, a break", "noun", "Your week", "together", "ቅዳሜና እሑድ እረፍት አለኝ።", "At the weekend I have a break.", "PDF L6 ሠ.4")
  ];
  const id = am => { const v = V.find(x => x.am === am); if (!v) throw new Error("no vocab " + am); return v.id; };
  const ids = (...ams) => ams.map(id);
  const deckOf = s => V.filter(v => v.section === s).map(v => v.id);

  const L = {
    id: "lesson08", number: 8, titleAm: "ትምህርት ስምንት", titleEn: "Lesson 8", subtitleEn: "What I have and what I have to do",
    theme: { en: "Economy and work", am: "ኢኮኖሚ እና ሥራ" },
    sectionThemes: {
      vocabulary: { en: "Money, work and the diary", am: "ገንዘብ፣ ሥራ እና ቀጠሮ" },
      story: { en: "Getachew's busy week", am: "የጌታቸው ሥራ የበዛበት ሳምንት" },
      culture: { en: "Merkato and the working day", am: "መርካቶ እና የሥራ ቀን" },
      grammar: { en: "Having and having to", am: "አለኝ እና አለብኝ" },
      together: { en: "Talking about your week", am: "ስለ ሳምንትሽ መናገር" }
    },
    goals: [
      { am: "ያለኝን መናገር እችላለሁ።", en: "I can say what I have and what I do not have." },
      { am: "የነበረኝን መናገር እችላለሁ።", en: "I can say what I had." },
      { am: "ማድረግ ያለብኝን መናገር እችላለሁ።", en: "I can say what I have to do, and what I had to do." },
      { am: "ስለ መጠን መጠየቅ እችላለሁ።", en: "I can ask how many and how much." },
      { am: "ስለ ሳምንቴ ዕቅድ መናገር እችላለሁ።", en: "I can talk through my week: meetings, appointments and time off." }
    ],
    warmup: [
      { am: "ስንት ወንድም እና እኅት አለሽ?", en: "How many brothers and sisters do you have?" },
      { am: "ነገ ሥራ አለብሽ?", en: "Do you have work tomorrow?" },
      { am: "በዚህ ሳምንት በቂ ጊዜ አለሽ?", en: "Do you have enough time this week?" }
    ],
    vocab: V,
    // Words used in this lesson that are not Lesson 8 vocabulary. See the note in content/lesson01.js.
    allowWords: [
      // the full አለኝ and አለብኝ tables
      "አለሁ", "አለብሽ", "አለበት", "አለባት", "አለብን", "አለባችሁ", "አለባቸው", "አለብዎት", "አላችሁ", "አላቸው",
      "የለህም", "የለሽም", "የለውም", "የላትም", "የለንም", "የላችሁም", "የላቸውም", "የለብህም", "የለብሽም", "የለበትም",
      "የለባትም", "የለብንም", "የለባችሁም", "የለባቸውም", "ነበረሽ", "ነበረው", "ነበራት", "ነበረን", "ነበራችሁ", "ነበራቸው",
      "ነበረብህ", "ነበረበት", "ነበረባት", "ነበረብን", "ነበረባችሁ", "ነበረባቸው", "ነበረኝም", "አልነበረኝም", "አልነበረብኝም",
      // negative and indefinite expressions
      "ማንም", "ምንም", "አንድም", "ሁሉም", "ሁሉ", "ሌላ", "ሌላም", "የትም", "መቼም", "ማንንም", "ምንንም",
      // words from other lessons used in examples, answers and the story
      "ሥራዬን", "ሥራውን", "ቤቱን", "ዕቃውን", "ዋጋው", "ገበሬው", "ነጋዴው", "ሠራተኞቹ", "ደንበኞች", "ጓደኞች", "ልጆች",
      "መኪኖች", "ወንበሮች", "ጠረጴዛዎች", "መጽሐፎች", "ቀጠሮዬ", "ስብሰባው", "ስብሰባዎች", "ሱቁ", "ቢሮው", "ሱቃችን",
      "አዲስ", "ትልቅ", "ትንሽ", "ጥሩ", "ብዙ", "በጣም", "ግን", "ስለዚህ", "ዛሬ", "ማታ", "ቀን", "ሰዓት", "ቀጠሮ",
      "እሄዳለሁ", "እሠራለሁ", "እንሠራለን", "ይሠራል", "ትሠራለች", "መሥራት", "መሄድ", "መጨረስ", "መግዛት", "መሸጥ",
      "እችላለሁ", "አልችልም", "እፈልጋለሁ", "እወዳለሁ", "ደከመኝ", "ደክሞኛል", "ገባኝ", "ሄድኩ", "መጣ", "ሄደ", "ሠራ",
      "ማርታ", "አበበ", "ሰብለ", "ጌታቸው", "ሽፍን", "አቶ", "ወይዘሮ", "ቦሌ", "ፒያሳ", "አራት", "ኪሎ", "ሐሙስ", "ዓርብ",
      "ቅዳሜ", "እሑድ", "ማክሰኞ", "ሮብ", "ጥምቀት", "እንጀራ", "ቡና", "ሻይ", "ውኃ", "ምሳ", "ቁርስ", "እራት", "ሕዝብ",
      // the culture reading on Merkato
      "ይሸጣል", "ይላካል", "ይገዛል", "ይሠራል", "ይመጣል", "ይኖራሉ", "ይሸጣሉ", "ይገዛሉ", "ሺህ", "ሺ", "መቶ", "ሰዎች",
      "ክፍሎች", "ክፍል", "ዘርፍ", "ቅመማ", "ቅመም", "ጨርቅ", "ብረት", "ቆዳ", "የተለያዩ", "ማግኘት", "ይቻላል",
      "የማይገኝ", "የለም", "ስም", "ጣልያንኛ", "ኢጣልያ", "ኤሌክትሮኒክስ", "ሁሉንም",
      // goal and section labels
      "ያለኝን", "የነበረኝን", "ያለብኝን", "መጠን", "ሳምንቴ", "ሳምንትሽ", "ዕቅድ", "ኢኮኖሚ", "የበዛበት",
      // bare endings quoted inside the explanations
      "ኝ", "ህ", "ሽ", "ው", "አት", "ን", "አችሁ", "አቸው", "ዎት", "ብ", "አለ", "ነበረ", "የለ", "ም",
      "መሬት", "የኔ", "ትሸጣላችሁ", "እንሸጣለን", "ማለት", "እስከ", "ቻለ", "የላባችሁም", "ትጠጣለህ", "በቃኝ", "ትገዛለህ",
      "እጠጣለሁ", "ይችላል", "ያውቃል", "ነጻ", "እንገናኛለን", "እንገናኝ", "ቀድሞ", "ታውቅ", "ለመጀመሪያ", "ንግግር", "አሉኝ", "አሉሽ"
    ],
    sections: {}
  };

  // ================= VOCABULARY =================
  L.sections.vocabulary = {
    deck: deckOf("vocabulary"),
    practice: [
      { id: "l08-vocab-p1", type: "oddOneOut", prompt: "Three of these go in a diary. Which one does not?", options: ["ስብሰባ", "ቀጠሮ", "ገንዘብ", "እረፍት"], answer: 2, explanation: "ገንዘብ is money. A meeting, an appointment and a day off all go in a diary.", source: "original" },
      { id: "l08-vocab-p2", type: "oddOneOut", prompt: "Which one is not a person?", options: ["ሠራተኛ", "ገበሬ", "ነጋዴ", "ዋጋ"], answer: 3, explanation: "ዋጋ is a price. The other three are people who work.", source: "original" },
      { id: "l08-vocab-p3", type: "oddOneOut", prompt: "Three of these ask about quantity. Which one does not?", options: ["ስንት", "ምን ያህል", "በቂ", "መቼ"], answer: 3, explanation: "መቼ asks when. The others are all about how much.", source: "original" },
      { id: "l08-vocab-p4", type: "matching", prompt: "Match the Amharic with its English meaning.", pairs: [{ left: "ገንዘብ", right: "money" }, { left: "ሥራ", right: "work" }, { left: "ስብሰባ", right: "meeting" }, { left: "ቀጠሮ", right: "appointment" }, { left: "በቂ", right: "enough" }, { left: "ምን ያህል", right: "how much" }, { left: "እረፍት", right: "a break" }, { left: "ዕቃ", right: "goods" }], explanation: "ስብሰባ and ቀጠሮ are the two that will fill your week.", source: "PDF L8 ሀ, ለ" },
      { id: "l08-vocab-p5", type: "matching", prompt: "Match each question with an answer that fits.", pairs: [{ left: "ስንት ልጅ አለሽ?", right: "ሁለት ልጅ አለኝ።" }, { left: "ነገ ሥራ አለብህ?", right: "አዎ፤ ብዙ ሥራ አለብኝ።" }, { left: "ትላንት ጊዜ ነበረህ?", right: "አይ፤ ጊዜ አልነበረኝም።" }, { left: "ስንት ወንድም አለህ?", right: "ወንድም የለኝም።" }, { left: "ምን ያህል ገንዘብ ነበረህ?", right: "መቶ ብር ነበረኝ።" }, { left: "ሰኞ ስብሰባ ነበረብሽ?", right: "አዎ፤ ማታ ነበረብኝ።" }], explanation: "Notice how the answer flips the ending from “you” to “I”: አለብህ becomes አለብኝ.", source: "PDF L8 ሀ, ለ" },
      { id: "l08-vocab-p6", type: "fillDialogue", prompt: "Complete the conversation about the week ahead.", lines: [{ speaker: "ማርታ", text: "ሽፍን፣ ነገ ___ አለብሽ?" }, { speaker: "ሽፍን", text: "አዎ፤ ብዙ ሥራ ___። ማታ ስብሰባ አለብኝ።" }, { speaker: "ማርታ", text: "ቅዳሜስ? ___ አለሽ?" }, { speaker: "ሽፍን", text: "ቅዳሜ ሥራ ___። እረፍት አለኝ።" }, { speaker: "ማርታ", text: "በጣም ጥሩ! ___ ጊዜ አለሽ።" }], bank: ["ሥራ", "አለብኝ", "ጊዜ", "የለብኝም", "በቂ"], answer: ["ሥራ", "አለብኝ", "ጊዜ", "የለብኝም", "በቂ"], explanation: "አለብኝ is “I have to”; የለብኝም is “I do not have to”.", source: "original (patterns from PDF L8 ሀ, ለ)" },
      { id: "l08-vocab-p7", type: "fillBlanks", prompt: "Fill in the word that fits.", text: "___ ገንዘብ ነበረህ? (how much) · ነገ ___ ጊዜ አለህ? (enough) · ___ መኪና አለሽ? (how many)", answer: ["ምን ያህል", "በቂ", "ስንት"], explanation: "ምን ያህል for uncountable amounts, ስንት for countable things, በቂ for “enough”.", source: "PDF L8 ሀ.8, ሀ.9, ሀ.2" },
      { id: "l08-vocab-p8", type: "type", mode: "en", prompt: "What is the difference between አለኝ and አለብኝ?", answer: "አለኝ means I have; አለብኝ means I have to", accept: ["aleny is I have, alebign is I must", "one is “I have”, the other is “I have to”", "I have vs I must", "having something vs having to do something"], explanation: "The -ብ- in the middle turns “I have” into “it is on me”, that is, “I must”.", source: "PDF L8 ሀ.1, ሀ.7" },
      { id: "l08-vocab-p9", type: "type", prompt: "Write in Amharic: “I have two children” (PDF exercise ሀ.1).", answer: "ሁለት ልጅ አለኝ።", accept: ["ሁለት ልጅ አለኝ", "ሁለት ልጆች አሉኝ።"], answerTr: "hulet lij alegn", explanation: "After a number the singular ልጅ is normal.", source: "PDF L8 ሀ.1" },
      { id: "l08-vocab-p10", type: "open", prompt: "Write five sentences about what you have: family, things, and time.", modelAnswer: "ሁለት ወንድም አለኝ።\nእኅት የለኝም።\nመኪና አለኝ።\nበዚህ ሳምንት በቂ ጊዜ የለኝም።\nቅዳሜና እሑድ እረፍት አለኝ።", modelAnswerEn: "I have two brothers. I have no sisters. I have a car. This week I do not have enough time. At the weekend I have a break.", checklist: ["Five sentences", "At least one with አለኝ and one with የለኝም", "A number or a quantity word somewhere"], source: "PDF L8 ሀ, ለ" }
    ],
    communication: [
      { id: "l08-vocab-c1", type: "rolePlay", prompt: "Role-play: ማርታ is trying to find a time when you are both free.", partnerName: "ማርታ", meName: "ሽፍን", start: "start",
        nodes: {
          start: { partner: "ሽፍን፣ በዚህ ሳምንት ጊዜ አለሽ? መገናኘት እፈልጋለሁ።", partnerEn: "Shifin, do you have time this week? I want to meet.", choices: [{ text: "አዎ፤ ትንሽ ጊዜ አለኝ።", en: "Yes, I have a little time.", next: "n1" }, { text: "በዚህ ሳምንት በቂ ጊዜ የለኝም።", en: "I do not have enough time this week.", next: "n1" }] },
          n1: { partner: "ሰኞ ምን አለብሽ?", partnerEn: "What do you have on Monday?", choices: [{ text: "ሰኞ ስብሰባ አለብኝ።", en: "On Monday I have a meeting.", next: "n2" }, { text: "ሰኞ ምንም የለብኝም።", en: "On Monday I have nothing.", next: "n2" }] },
          n2: { partner: "ማክሰኞስ? ቀጠሮ አለሽ?", partnerEn: "And Tuesday? Do you have an appointment?", choices: [{ text: "አዎ፤ ማክሰኞ ሐኪም ቤት ቀጠሮ አለብኝ።", en: "Yes, on Tuesday I have an appointment at the clinic.", next: "n3" }, { text: "አይ፤ ማክሰኞ ነጻ ነኝ።", en: "No, on Tuesday I am free.", next: "n3" }] },
          n3: { partner: "እሺ። ቅዳሜስ? ቅዳሜ ሥራ አለብሽ?", partnerEn: "All right. And Saturday? Do you have work on Saturday?", typed: true, model: "አይ፤ ቅዳሜ ሥራ የለብኝም።", next: "n4" },
          n4: { partner: "በጣም ጥሩ! ቅዳሜ ስንት ሰዓት ጊዜ አለሽ?", partnerEn: "Very good! What time are you free on Saturday?", typed: true, model: "ከሰዓት በኋላ በስምንት ሰዓት ጊዜ አለኝ።", next: "end" },
          end: { partner: "እሺ። ቅዳሜ ከሰዓት በኋላ እንገናኛለን!", partnerEn: "All right. We will meet on Saturday afternoon!", end: true, note: "Run it again and take the other branch." }
        }, source: "original (patterns from PDF L8 ሀ, ለ)" },
      { id: "l08-vocab-c2", type: "open", prompt: "Write-it: your diary for the coming week. For each of five days say what you have or have to do.", modelAnswer: "ሰኞ ስብሰባ አለብኝ።\nማክሰኞ ሐኪም ቤት ቀጠሮ አለብኝ።\nሮብ ትምህርት አለብኝ።\nሐሙስ ብዙ ሥራ አለብኝ።\nዓርብ ምንም የለብኝም፤ እረፍት አለኝ።", modelAnswerEn: "On Monday I have a meeting. On Tuesday I have an appointment at the clinic. On Wednesday I have class. On Thursday I have a lot of work. On Friday I have nothing; I have a break.", checklist: ["Five days named", "አለብኝ used at least three times", "At least one የለብኝም or ምንም", "Each sentence ends with ።"], source: "PDF L8 ሀ, ለ" },
      { id: "l08-vocab-c3", type: "tutorCard", title: "Find a time to meet", task: "Speaking preparation for a teacher or friend. Part 1: each of you invents a diary for the week, without showing the other. Then negotiate out loud until you find a day and a time when you are both free. Part 2: your partner asks you ten questions beginning ስንት or ምን ያህል about things you own, and you answer. Part 3: tell them three things you had to do last week.", phrases: [{ am: "በዚህ ሳምንት ጊዜ አለሽ?", en: "Do you have time this week?" }, { am: "ሰኞ ምን አለብሽ?", en: "What do you have on Monday?" }, { am: "… ስብሰባ አለብኝ።", en: "I have a meeting on …" }, { am: "ምንም የለብኝም።", en: "I have nothing on." }, { am: "በቂ ጊዜ የለኝም።", en: "I do not have enough time." }, { am: "ስንት … አለሽ?", en: "How many … do you have?" }, { am: "ምን ያህል ገንዘብ ነበረህ?", en: "How much money did you have?" }, { am: "ትላንት ስብሰባ ነበረብኝ።", en: "Yesterday I had a meeting." }], modelAnswers: [{ am: "ሰኞ ስብሰባ አለብኝ። ማክሰኞ ቀጠሮ አለብኝ። ሮብ ግን ምንም የለብኝም። ሮብ እንገናኝ?", en: "On Monday I have a meeting. On Tuesday I have an appointment. But on Wednesday I have nothing. Shall we meet on Wednesday?" }, { am: "ሁለት ወንድም አለኝ፤ እኅት ግን የለኝም። አንድ መኪና አለኝ።", en: "I have two brothers, but no sisters. I have one car." }], source: "PDF L8 ሀ, ለ" }
    ],
    canDo: { id: "l08-vocab-cando", type: "canDo", source: "original", statement: { am: "ያለኝን መናገር እችላለሁ።", en: "I can say what I have and what I do not have." }, task: { type: "type", prompt: "Prove it: write “I have two children, but I have no brothers or sisters” in Amharic.", answer: "ሁለት ልጅ አለኝ፤ ግን ወንድም እና እኅት የለኝም።", accept: ["ሁለት ልጅ አለኝ ግን ወንድም እና እኅት የለኝም።", "ሁለት ልጅ አለኝ፤ ግን ወንድም እና እህት የለኝም።", "ሁለት ልጅ አለኝ፤ ወንድም እና እኅት ግን የለኝም።"], answerTr: "hulet lij alegn, gin wendim ina ihit yelegnim", explanation: "አለኝ for what you have, የለኝም for what you do not.", source: "PDF L8 ሀ.1; ለ.4" } }
  };

  // ================= STORY =================
  L.sections.story = {
    deck: deckOf("story"),
    episode: {
      title: { am: "የጌታቸው ሳምንት", en: "Getachew's week" },
      previously: "Shifin has settled into life in Addis Ababa. Martha teaches her, Abebe and Seble are married, and Martha's father, Ato Getachew, is a doctor with a clinic in Bole. He also, it turns out, has a shop.",
      cast: ["ሽፍን", "ጌታቸው", "ማርታ"],
      lines: [
        { speaker: "", am: "ሰኞ ጠዋት ነው። ሽፍን በአቶ ጌታቸው ቢሮ ናት። ጌታቸው ደክሞታል።", en: "It is Monday morning. Shifin is in Ato Getachew's office. Getachew is tired." },
        { speaker: "ሽፍን", am: "ጤና ይስጥልኝ አቶ ጌታቸው። ደክሞዎታል?", en: "Hello, Ato Getachew. Are you tired?" },
        { speaker: "ጌታቸው", am: "አዎ። በዚህ ሳምንት ብዙ ሥራ አለብኝ። በቂ ጊዜ የለኝም።", en: "Yes. This week I have a lot of work. I do not have enough time." },
        { speaker: "ሽፍን", am: "ምን አለብዎት?", en: "What do you have on?" },
        { speaker: "ጌታቸው", am: "ዛሬ ሃያ ታካሚ አለኝ። ማታ ስብሰባ አለብኝ።", en: "Today I have twenty patients. In the evening I have a meeting." },
        { speaker: "ሽፍን", am: "ነገስ?", en: "And tomorrow?" },
        { speaker: "ጌታቸው", am: "ነገ ሁለት ቀጠሮ አለብኝ። ከነገ ወዲያ ደግሞ ወደ መርካቶ መሄድ አለብኝ።", en: "Tomorrow I have two appointments. And the day after tomorrow I have to go to Merkato." },
        { speaker: "ሽፍን", am: "ወደ መርካቶ? ለምን? ሐኪም ነዎት!", en: "To Merkato? Why? You are a doctor!" },
        { speaker: "ጌታቸው", am: "አዎ፤ ግን ሱቅም አለኝ። የወንድሜ ሱቅ ነበር። አሁን የኔ ነው።", en: "Yes, but I also have a shop. It was my brother's shop. Now it is mine." },
        { speaker: "ሽፍን", am: "ምን ትሸጣላችሁ?", en: "What do you sell?" },
        { speaker: "ጌታቸው", am: "መድኃኒት እንሸጣለን። ብዙ ደንበኛ አለን።", en: "We sell medicine. We have many customers." },
        { speaker: "ሽፍን", am: "ስንት ሠራተኛ አለዎት?", en: "How many workers do you have?" },
        { speaker: "ጌታቸው", am: "አራት ሠራተኛ አለኝ። ግን በዚህ ወር አንዱ የለም። ስለዚህ እኔ መሄድ አለብኝ።", en: "I have four workers. But this month one of them is away. So I have to go myself." },
        { speaker: "", am: "ማርታ ገባች። እሷም ደክሟታል።", en: "Martha came in. She is tired too." },
        { speaker: "ማርታ", am: "ሰላም! አባዬ፣ ትላንት ስንት ታካሚ ነበረዎት?", en: "Hello! Dad, how many patients did you have yesterday?" },
        { speaker: "ጌታቸው", am: "ሠላሳ ነበረኝ። ጊዜ አልነበረኝም። ምሳ እንኳን አልበላሁም።", en: "I had thirty. I had no time. I did not even eat lunch." },
        { speaker: "ማርታ", am: "አባዬ! ማረፍ አለብህ።", en: "Dad! You have to rest." },
        { speaker: "ጌታቸው", am: "አውቃለሁ። ግን አሁን ጊዜ የለኝም። ከጥምቀት በኋላ እረፍት አለኝ።", en: "I know. But right now I have no time. After Timket I have a break." },
        { speaker: "ሽፍን", am: "እኔ መርዳት እችላለሁ! ከነገ ወዲያ ምንም የለብኝም።", en: "I can help! The day after tomorrow I have nothing on." },
        { speaker: "ጌታቸው", am: "እውነት? መርካቶ ሄደሽ ታውቂያለሽ?", en: "Really? Have you ever been to Merkato?" },
        { speaker: "ሽፍን", am: "አይ፤ ገና አላውቅም። ግን መማር እፈልጋለሁ።", en: "No, I do not know it yet. But I want to learn." },
        { speaker: "ማርታ", am: "እኔ አብሬሽ እሄዳለሁ። ከነገ ወዲያ ትምህርት የለብኝም።", en: "I will go with you. The day after tomorrow I have no class." },
        { speaker: "", am: "ከነገ ወዲያ ወደ መርካቶ ሄዱ። መርካቶ በጣም ትልቅ ነው። ብዙ ሰው አለ።", en: "The day after tomorrow they went to Merkato. Merkato is very big. There are many people." },
        { speaker: "ሽፍን", am: "ማርታ! ይህ ገበያ ስንት ክፍል አለው?", en: "Martha! How many sections does this market have?" },
        { speaker: "ማርታ", am: "ብዙ! እህል፣ ቅመም፣ ልብስ፣ ብረት፣ ቆዳ — ሁሉም ክፍል አለው።", en: "Many! Grain, spices, clothes, metal, leather: each has its own section." },
        { speaker: "ሽፍን", am: "እዚህ ምንም የማይገኝ ነገር የለም!", en: "There is nothing you cannot find here!" },
        { speaker: "ማርታ", am: "ልክ ነሽ። “መርካቶ የሌለ ነገር የለም” ይላሉ።", en: "You are right. “There is nothing Merkato does not have,” people say." },
        { speaker: "", am: "ማታ ወደ ቤት ተመለሱ። ደከማቸው፤ ግን ሥራው አለቀ።", en: "In the evening they went back home. They were tired, but the work was done." },
        { speaker: "ጌታቸው", am: "አመሰግናለሁ ሽፍን። ትልቅ እርዳታ ነበር።", en: "Thank you, Shifin. That was a great help." },
        { speaker: "ሽፍን", am: "ምንም አይደለም። አሁን መርካቶ አውቃለሁ!", en: "It is nothing. Now I know Merkato!" },
        { speaker: "ማርታ", am: "አባዬ፣ አሁን እረፍት አለብህ። ነገ ምን አለብህ?", en: "Dad, now you must rest. What do you have on tomorrow?" },
        { speaker: "ጌታቸው", am: "ነገ ዓርብ ነው። አሥር ታካሚ አለኝ፤ ግን ስብሰባ የለብኝም።", en: "Tomorrow is Friday. I have ten patients, but I have no meeting." },
        { speaker: "ሽፍን", am: "ቅዳሜስ? ቅዳሜ ሥራ አለብዎት?", en: "And Saturday? Do you have work on Saturday?" },
        { speaker: "ጌታቸው", am: "ቅዳሜ ሱቁ ይሠራል፤ ግን እኔ መሄድ የለብኝም። ሠራተኞቹ አሉ።", en: "On Saturday the shop works, but I do not have to go. The workers are there." },
        { speaker: "ማርታ", am: "በጣም ጥሩ! ስለዚህ ቅዳሜ እረፍት አለህ።", en: "Very good! So on Saturday you have a break." },
        { speaker: "ጌታቸው", am: "አዎ። ቅዳሜ ምንም የለብኝም። ቡና ብቻ እጠጣለሁ!", en: "Yes. On Saturday I have nothing on. I will only drink coffee!" },
        { speaker: "ሽፍን", am: "እኔም ቅዳሜ ምንም የለብኝም። አብረን ቡና እንጠጣለን።", en: "I have nothing on Saturday either. We will drink coffee together." },
        { speaker: "ማርታ", am: "እኔ ግን ቅዳሜ ትምህርት አለብኝ። ጊዜ የለኝም!", en: "But I have class on Saturday. I have no time!" },
        { speaker: "", am: "ሁሉም ሳቁ። ሥራ የበዛበት ሳምንት ነበር፤ ግን ጥሩ ሳምንት ነበር።", en: "Everyone laughed. It had been a busy week, but a good one." },
        { speaker: "ጌታቸው", am: "ሽፍን፣ አንቺ ስንት ቀጠሮ አለሽ? ብዙ ሥራ አለብሽ?", en: "Shifin, how many appointments do you have? Do you have a lot of work?" },
        { speaker: "ሽፍን", am: "ሦስት ቀጠሮ አለኝ። ግን በቂ ጊዜ አለኝ። ብዙ ሥራ የለብኝም።", en: "I have three appointments. But I have enough time. I do not have a lot of work." },
        { speaker: "ጌታቸው", am: "እድለኛ ነሽ! ትላንት እኔ ጊዜ አልነበረኝም።", en: "You are lucky! Yesterday I had no time." },
        { speaker: "ማርታ", am: "አባዬ፣ ሁልጊዜ ጊዜ የለህም!", en: "Dad, you never have time!" },
        { speaker: "ጌታቸው", am: "ልክ ነሽ ማርታ። ከጥምቀት በኋላ ግን ብዙ እረፍት አለኝ።", en: "You are right, Martha. But after Timket I have plenty of rest." },
        { speaker: "ሽፍን", am: "ጥሩ ነው። ሁላችንም እረፍት አለብን!", en: "That is good. All of us need a rest!" }
      ],
      glossary: { "ደክሞታል": "he is tired", "ደክሞዎታል": "are you (polite) tired?", "አለብዎት": "do you (polite) have to", "ነበረዎት": "did you (polite) have", "ነገስ": "and tomorrow?", "ደግሞ": "and also, again", "ሱቅም": "a shop too", "እሷም": "she too", "ደክሟታል": "she is tired", "አባዬ": "Dad (my father)", "እንኳን": "even", "አልበላሁም": "I did not eat", "ማረፍ": "to rest", "አውቃለሁ": "I know", "መርዳት": "to help", "እውነት": "really, true", "ሄደሽ": "having gone (Lesson 10)", "ታውቂያለሽ": "do you know, have you ever (Lesson 10)", "አላውቅም": "I do not know", "አብሬሽ": "together with you", "ገባች": "she came in", "ሄዱ": "they went", "ተመለሱ": "they went back", "ደከማቸው": "they were tired", "አለቀ": "was finished", "እርዳታ": "help", "ልክ": "right, correct", "የማይገኝ": "that cannot be found", "የሌለ": "that does not exist", "ይላሉ": "they say", "ክፍል": "section, part", "አንዱ": "one of them", "ሠላሳ": "thirty", "ሃያ": "twenty", "አሥር": "ten", "ቅዳሜስ": "and Saturday?", "ሱቁ": "the shop", "ይሠራል": "works, is open", "ሠራተኞቹ": "the workers", "አሉ": "they are there", "እኔም": "I too", "አብረን": "together", "እንጠጣለን": "we will drink", "እጠጣለሁ": "I will drink", "ብቻ": "only", "ሳቁ": "they laughed", "ሁሉም": "everyone", "የበዛበት": "busy, full of", "አውቃለሁ": "I know", "እድለኛ": "lucky", "ልክ": "right, correct", "ሁላችንም": "all of us", "አልነበረኝም": "I had none" },
      newWords: ids("ደንበኛ", "ዕቃ", "ነጋዴ", "ዋጋ", "ትርፍ")
    },
    expressions: [
      { group: "Asking about the diary", am: "ነገ ሥራ አለብሽ?", en: "Do you have work tomorrow?" },
      { group: "Asking about the diary", am: "ምን አለብዎት?", en: "What do you have on? (polite)" },
      { group: "Saying what you have on", am: "ማታ ስብሰባ አለብኝ።", en: "In the evening I have a meeting." },
      { group: "Saying you are free", am: "ከነገ ወዲያ ምንም የለብኝም።", en: "The day after tomorrow I have nothing on." },
      { group: "Saying you are short of time", am: "በቂ ጊዜ የለኝም።", en: "I do not have enough time." },
      { group: "Talking about the past", am: "ትላንት ስንት ታካሚ ነበረዎት?", en: "How many patients did you have yesterday?" },
      { group: "Talking about the past", am: "ጊዜ አልነበረኝም።", en: "I had no time." },
      { group: "Quantities", am: "ስንት ሠራተኛ አለዎት?", en: "How many workers do you have?" },
      { group: "Offering help", am: "መርዳት እችላለሁ።", en: "I can help." },
      { group: "Nothing and no one", am: "እዚህ የማይገኝ ነገር የለም።", en: "There is nothing you cannot find here." }
    ],
    comprehension: [
      { id: "l08-story-q1", type: "whoSaid", prompt: "Who said it?", line: "አባዬ! ማረፍ አለብህ።", options: ["ሽፍን", "ማርታ", "ጌታቸው"], answer: 1, explanation: "Martha, telling her father to rest.", source: "original" },
      { id: "l08-story-q2", type: "whoSaid", prompt: "Who said it?", line: "እኔ መርዳት እችላለሁ! ከነገ ወዲያ ምንም የለብኝም።", options: ["ማርታ", "ጌታቸው", "ሽፍን"], answer: 2, explanation: "Shifin, offering to go to Merkato.", source: "original" },
      { id: "l08-story-q3", type: "trueFalse", prompt: "True or false?", statement: "ጌታቸው ሐኪም ብቻ ነው።", answer: false, correction: "ሐኪም ነው፤ ግን ሱቅም አለው። መድኃኒት ይሸጣል።", explanation: "He has a shop as well, which used to be his brother's.", source: "original" },
      { id: "l08-story-q4", type: "trueFalse", prompt: "True or false?", statement: "ትላንት ጌታቸው ሠላሳ ታካሚ ነበረው።", answer: true, explanation: "ሠላሳ ነበረኝ። ጊዜ አልነበረኝም።", source: "original" },
      { id: "l08-story-q5", type: "trueFalse", prompt: "True or false?", statement: "ሽፍን ቀድሞ መርካቶን ታውቅ ነበር።", answer: false, correction: "አላውቅም አለች። ለመጀመሪያ ጊዜ ሄደች።", explanation: "She says አይ፤ ገና አላውቅም።", source: "original" },
      { id: "l08-story-q6", type: "mcq", prompt: "Why must Getachew go to Merkato himself?", options: ["He likes the market.", "One of his four workers is away this month.", "He has no shop.", "He has a meeting there."], answer: 1, explanation: "በዚህ ወር አንዱ የለም። ስለዚህ እኔ መሄድ አለብኝ።", source: "original" },
      { id: "l08-story-q7", type: "mcq", prompt: "What does the shop sell?", options: ["ቡና", "መድኃኒት", "ልብስ", "እህል"], answer: 1, explanation: "መድኃኒት እንሸጣለን።", source: "original" },
      { id: "l08-story-q8", type: "mcq", prompt: "What does Martha say people say about Merkato?", options: ["It is too big.", "There is nothing it does not have.", "It is far from Bole.", "It is only for traders."], answer: 1, explanation: "“መርካቶ የሌለ ነገር የለም” ይላሉ።", source: "original" },
      { id: "l08-story-q9", type: "order", prompt: "Put the week in order.", items: ["ሰኞ፦ ጌታቸው ሃያ ታካሚ አለው።", "ሰኞ ማታ፦ ስብሰባ አለበት።", "ማክሰኞ፦ ሁለት ቀጠሮ አለበት።", "ሮብ፦ ወደ መርካቶ ሄዱ።", "ሮብ ማታ፦ ወደ ቤት ተመለሱ።"], explanation: "Monday's patients and meeting, Tuesday's appointments, Wednesday at Merkato.", source: "original" }
    ],
    expansion: [
      { id: "l08-story-x1", type: "open", prompt: "Predict: write three sentences about what Getachew has to do next week, after his break.", modelAnswer: "ከእረፍት በኋላ ጌታቸው ብዙ ሥራ አለበት። ሰኞ ስብሰባ አለበት። ወደ ሱቁ መሄድ አለበት።", modelAnswerEn: "After the break Getachew has a lot of work. On Monday he has a meeting. He has to go to his shop.", checklist: ["Three sentences", "አለበት used at least twice", "A day or a time expression"], source: "original" },
      { id: "l08-story-x2", type: "open", prompt: "Your opinion: Getachew is a doctor who also runs a shop. Is having two jobs a good idea? One or two sentences with a reason.", modelAnswer: "ጥሩ አይደለም። ጊዜ የለውም፤ ሁልጊዜ ደክሞታል። ግን ገንዘብ አለው።", modelAnswerEn: "It is not good. He has no time and he is always tired. But he has money.", checklist: ["Gave an opinion", "Gave one reason", "Used አለ or የለ at least once"], source: "original" },
      { id: "l08-story-x3", type: "info", prompt: "Cultural note", am: "በኢትዮጵያ ብዙ ሰው ሁለት ሥራ አለው። አንድ ሥራ በቂ አይደለም።", en: "Getachew having two jobs is not unusual. Many salaried people in Addis Ababa run something on the side, often a small shop or a rented room, and the family's income is treated as one pot rather than several. It is also normal for a business to pass sideways within a family, as Getachew's shop came from his brother, rather than being sold to a stranger. That is worth knowing before you ask an Ethiopian colleague the apparently simple question “what do you do?”: the honest answer may be two or three things. Sources: the sentences of PDF Lesson 8 exercises ሀ and ለ, which are all about what people have and have to do; Cultural Atlas, Ethiopian culture, on family and business.", source: "PDF L8 ሀ, ለ; Cultural Atlas (SBS)" }
    ],
    canDo: { id: "l08-story-cando", type: "canDo", source: "original", statement: { am: "ስለ ሥራ ንግግር መረዳት እችላለሁ።", en: "I can follow a conversation about work and commitments." }, task: { type: "mcq", prompt: "Read: “ነገ ሁለት ቀጠሮ አለብኝ። ቅዳሜ ግን ምንም የለብኝም።” Which is true?", options: ["He is busy on Saturday.", "He has two appointments tomorrow and is free on Saturday.", "He has nothing tomorrow.", "He has two appointments on Saturday."], answer: 1, explanation: "አለብኝ tomorrow, የለብኝም on Saturday.", source: "original" } }
  };

  // ================= CULTURE =================
  L.sections.culture = {
    deck: deckOf("culture"),
    reading: {
      title: { am: "መርካቶ", en: "Merkato" },
      paragraphs: [
        { am: "መርካቶ በአዲስ አበባ ትልቅ ገበያ ነው። በአፍሪካ ትልቁ ገበያ ነው ይላሉ።", en: "Merkato, in the west of Addis Ababa, is routinely described as the largest open-air market in Africa. Nobody can give you a reliable figure for how many traders work in it, which tells you most of what you need to know: it is a district rather than a marketplace, several square kilometres of lanes and sheds and warehouses that shade into the city around them." },
        { am: "ስሙ ከጣልያንኛ ነው። “መርካቶ” ማለት ገበያ ነው።", en: "The name is Italian. *Mercato* simply means “market”, and it dates from the occupation of the late 1930s, when the Italian administration moved the city's main African market here, away from the area around Piassa. Like ፒያሳ in Lesson 2, the word stuck long after the occupiers left." },
        { am: "መርካቶ ብዙ ክፍል አለው፦ የእህል ክፍል፣ የቅመም ክፍል፣ የልብስ ክፍል፣ የብረት ክፍል እና የቆዳ ክፍል።", en: "It is organised by trade rather than by street. There is a grain section, a spice section where the berbere is blended in front of you, a section for clothes and one for shoes, a recycling quarter where oil drums become stoves and coffee pots, and separate quarters for leather, livestock, timber and electronics. Ask for what you want and someone will walk you to it, often through three other people's stalls." },
        { am: "“መርካቶ የሌለ ነገር የለም” ይላሉ። ሁሉም ነገር አለ።", en: "The saying Martha quotes in the episode, “there is nothing Merkato does not have”, is what everyone tells a newcomer, and it is close enough to true. It is also where a great deal of the country's coffee is traded on its way out. Go with someone who knows it, keep your bag in front of you, and expect to be offered coffee by whoever you end up buying from." }
      ]
    },
    profile: {
      title: { am: "የሥራ ቀን", en: "The working day" },
      paragraphs: [
        { am: "በኢትዮጵያ የሥራ ቀን ከሁለት ሰዓት እስከ አሥራ አንድ ሰዓት ነው።", en: "An office day in Addis Ababa typically runs from what an Ethiopian clock calls two o'clock to eleven, which is 8 a.m. to 5 p.m. on a European one, with a long break in the middle. Government offices and banks often keep Saturday morning hours. Remember from Lesson 2 that when a colleague says “we start at two”, you need to subtract six." },
        { am: "ቅዳሜና እሑድ እረፍት ነው። ግን ብዙ ሱቅ ቅዳሜ ይሠራል።", en: "Sunday is the day that genuinely stops, for church; Saturday is a working day for most shops and for Merkato, and it is the busiest day of the week there. On the many Orthodox saints' days scattered through the calendar, a good number of people will simply not be at work, which is a thing worth checking before you schedule anything important. And if a meeting is set for a time and nobody has said which calendar or which clock, ask. Everybody asks." }
      ]
    },
    checks: [
      { id: "l08-cult-1", type: "trueFalse", prompt: "True or false?", statement: "The name መርካቶ comes from Amharic.", answer: false, correction: "It is the Italian word mercato, “market”, from the occupation of the late 1930s.", explanation: "Like ፒያሳ, it stayed after the occupiers left.", source: "reading" },
      { id: "l08-cult-2", type: "trueFalse", prompt: "True or false?", statement: "Merkato is organised by trade, with separate sections for grain, spices, metal and leather.", answer: true, explanation: "You are walked from one quarter to another rather than browsing one street.", source: "reading" },
      { id: "l08-cult-3", type: "mcq", prompt: "An Ethiopian colleague says the office opens at ሁለት ሰዓት. What time is that on a European clock?", options: ["2 a.m.", "8 a.m.", "2 p.m.", "10 a.m."], answer: 1, explanation: "Subtract six: two o'clock Ethiopian is 8 a.m.", source: "profile" },
      { id: "l08-cult-4", type: "mcq", prompt: "Which day genuinely stops for most people?", options: ["ቅዳሜ", "እሑድ", "ዓርብ", "ሰኞ"], answer: 1, explanation: "Sunday, for church. Saturday is a working day and Merkato's busiest.", source: "profile" },
      { id: "l08-cult-5", type: "fillBlanks", prompt: "Complete the saying about Merkato and the sections it has.", text: "“መርካቶ ___ ነገር የለም” ይላሉ። · የ___ ክፍል · የ___ ክፍል", answer: ["የሌለ", "እህል", "ቅመም"], acceptEach: [[], ["ልብስ", "ብረት", "ቆዳ"], ["ልብስ", "ብረት", "ቆዳ", "እህል"]], explanation: "“There is nothing Merkato does not have.” The sections include grain, spice, clothes, metal and leather.", source: "reading" },
      { id: "l08-cult-6", type: "type", mode: "en", prompt: "Short answer: why should you check the calendar before scheduling a meeting in Ethiopia?", answer: "there are many saints' days when people do not work", accept: ["saints days", "there are many Orthodox holidays", "religious holidays", "many holidays people take off", "saints' days and holidays"], explanation: "That, and confirming which clock and which calendar the time is given in.", source: "profile" },
      { id: "l08-cult-7", type: "open", prompt: "Opinion: a market organised by trade rather than by street, where you are walked to what you want. Better or worse than a supermarket? Answer in English or simple Amharic.", modelAnswer: "ጥሩ ነው። ሁሉም ነገር አለ። ግን ትልቅ ነው፤ ጓደኛ አለብኝ።", modelAnswerEn: "Better for finding something unusual and worse for being in a hurry. You need someone who knows it.", checklist: ["Gave an opinion", "Gave one reason"], source: "original" }
    ],
    sources: [
      "Addis Mercato – Wikipedia (described as the largest open-air market in Africa; the Italian origin of the name; organisation by trade): https://en.wikipedia.org/wiki/Addis_Mercato",
      "Arada (district of Addis Ababa) – Wikipedia, used in Lesson 2 for the parallel Italian origin of ፒያሳ: https://en.wikipedia.org/wiki/Arada_(district_of_Addis_Ababa)",
      "Time in Ethiopia – Wikipedia, for the office-hours conversion (subtract six): https://en.wikipedia.org/wiki/Time_in_Ethiopia",
      "The sentences this lesson is built on are PDF Lesson 8 exercises ሀ.1–10 and ለ.1–10, which are entirely about what people have and have to do.",
      "ዋጋ, ደንበኛ, ነጋዴ, ሥራ ፈላጊ, ሁሉ, ማንም, አፍሪካ, ከተማ, እህል and ብቻ carry a “check with teacher” marker: they are standard words but do not appear in the learner's three files.",
      "The አለው, አላት, አለን forms are marked for review too: the PDF gives only the እኔ, አንተ, አንቺ and እርስዎ forms directly, and the rest follow the object-ending pattern of Lesson 5."
    ]
  };

  // ================= GRAMMAR =================
  L.sections.grammar = {
    deck: deckOf("grammar"),
    points: [
      {
        id: "l08-g1", title: { am: "አለኝ", en: "Having: “there is to me”" },
        explanation: "Amharic has no verb “to have”. It uses **አለ**, the “there is” verb from Lesson 4, with an **object ending** stuck on, exactly like the feeling verbs in Lesson 5. Word for word it says “there is to me”:\n\nሁለት ልጅ **አለኝ**። = two child there-is-to-me. I have two children.\n\nThe endings are the ones you already know:\n\n**አለኝ** I have · **አለህ** you (m.) · **አለሽ** you (f.) · **አለው** he · **አላት** she · **አለን** we · **አላችሁ** you (pl.) · **አላቸው** they · **አለዎት** you (polite)\n\n**The negative** replaces አለ with **የለ** and adds **-ም**:\n\n**የለኝም** I do not have · **የለህም** · **የለሽም** · **የለውም** · **የላትም** · **የለንም** · **የላችሁም** · **የላቸውም**\n\nወንድም እና እኅት **የለኝም**። I have no brothers or sisters.\n\n**The past** uses **ነበረ** in the same frame:\n\n**ነበረኝ** I had · **ነበረህ** · **ነበረሽ** · **ነበረው** · **ነበራት** · **ነበረን** · **ነበራችሁ** · **ነበራቸው**\n\nትላንት ጊዜ **ነበረህ**? Did you have time yesterday?\n\nAnd the negative past is **አልነበረኝም**: ጊዜ አልነበረኝም። I had no time.\n\nNotice that the thing owned does **not** change: it stays plain, with no ending of its own.",
        tables: [
          { title: "Have", headers: ["Person", "have", "do not have", "had"], rows: [["እኔ", "አለኝ", "የለኝም", "ነበረኝ"], ["አንተ", "አለህ", "የለህም", "ነበረህ"], ["አንቺ", "አለሽ", "የለሽም", "ነበረሽ"], ["እሱ", "አለው", "የለውም", "ነበረው"], ["እሷ", "አላት", "የላትም", "ነበራት"], ["እኛ", "አለን", "የለንም", "ነበረን"], ["እናንተ", "አላችሁ", "የላችሁም", "ነበራችሁ"], ["እነሱ", "አላቸው", "የላቸውም", "ነበራቸው"], ["እርስዎ", "አለዎት", "የለዎትም", "ነበረዎት"]] }
        ],
        examples: [
          { am: "ሁለት ልጅ አለኝ፡፡", en: "I have two children.", source: "PDF L8 ሀ.1" },
          { am: "ስንት መኪና አለሽ?", en: "How many cars do you have?", source: "PDF L8 ሀ.2" },
          { am: "ስንት ወንድም እና እኅት አለዎት?", en: "How many brothers and sisters do you have? (polite)", source: "PDF L8 ሀ.3" },
          { am: "ትላንት ጊዜ ነበረህ?", en: "Did you have time yesterday?", source: "PDF L8 ሀ.5" },
          { am: "ምን ያህል ገንዘብ ነበረህ?", en: "How much money did you have?", source: "PDF L8 ሀ.8" }
        ],
        manualRef: true,
        practice: [
          { id: "l08-g1-1", type: "mcq", prompt: "Which verb does Amharic use for “to have”?", options: ["ነው", "አለ (there is)", "ቻለ", "ፈለገ"], answer: 1, explanation: "አለ with an object ending: “there is to me”.", source: "PDF L8 ሀ.1" },
          { id: "l08-g1-2", type: "mcq", prompt: "የላትም means…", options: ["she has", "she does not have", "she had", "they do not have"], answer: 1, explanation: "የለ + አት (her) + ም.", source: "PDF L8 pattern" },
          { id: "l08-g1-3", type: "fillBlanks", prompt: "Fill in the right form of “have”.", text: "እኔ ሁለት ልጅ ___። · አንቺ ስንት መኪና ___? · እርስዎ ስንት ወንድም ___?", answer: ["አለኝ", "አለሽ", "አለዎት"], explanation: "Straight from PDF exercises ሀ.1, ሀ.2 and ሀ.3.", source: "PDF L8 ሀ.1–3" },
          { id: "l08-g1-4", type: "fillBlanks", prompt: "Fill in the negative.", text: "ወንድም እና እኅት ___። (I have none) · መኪና ___። (he has none) · ጊዜ ___። (we have none)", answer: ["የለኝም", "የለውም", "የለንም"], explanation: "የለ + ending + ም.", source: "PDF L8 ለ.4" },
          { id: "l08-g1-5", type: "fillBlanks", prompt: "Fill in the past.", text: "ትላንት ጊዜ ___? (did you, m., have) · ሁለት መኪና ___። (she had) · መቶ ብር ___። (I had)", answer: ["ነበረህ", "ነበራት", "ነበረኝ"], explanation: "ነበረ takes the same endings.", source: "PDF L8 ሀ.5; ለ.5" },
          { id: "l08-g1-6", type: "transform", prompt: "Make it negative.", from: "ሁለት ልጅ አለኝ።", instruction: "Say that you have none.", answer: "ልጅ የለኝም።", accept: ["ልጅ የለኝም", "ሁለት ልጅ የለኝም።"], answerTr: "lij yelegnim", explanation: "አለኝ → የለኝም.", source: "PDF L8 ሀ.1; ለ.4" },
          { id: "l08-g1-7", type: "transform", prompt: "Put it in the past.", from: "ብዙ ገንዘብ አለኝ።", instruction: "Say that you had a lot of money.", answer: "ብዙ ገንዘብ ነበረኝ።", accept: ["ብዙ ገንዘብ ነበረኝ"], answerTr: "bizu genzeb nebberegn", explanation: "አለ becomes ነበረ, the ending stays.", source: "PDF L8 ሀ.8" },
          { id: "l08-g1-8", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ለ.2).", from: "Do you have children?", answer: "ልጅ አለሽ?", accept: ["ልጅ አለህ?", "ልጆች አሉሽ?", "ልጅ አለሽ", "ልጅ አለህ"], explanation: "Either ending is right, depending on who you ask.", source: "PDF L8 ለ.2" },
          { id: "l08-g1-9", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ለ.5).", from: "She had two cars.", answer: "ሁለት መኪና ነበራት።", accept: ["ሁለት መኪና ነበራት"], explanation: "ነበረ + አት = ነበራት.", source: "PDF L8 ለ.5" },
          { id: "l08-g1-10", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ለ.8).", from: "They do not have children.", answer: "ልጅ የላቸውም።", accept: ["ልጅ የላቸውም", "ልጆች የላቸውም።"], explanation: "የለ + አቸው + ም.", source: "PDF L8 ለ.8" },
          { id: "l08-g1-11", type: "open", prompt: "Write six sentences about what you and people you know have and do not have.", modelAnswer: "ሁለት ወንድም አለኝ።\nእኅት የለኝም።\nማርታ አንድ ልጅ አላት።\nአበበ መኪና የለውም።\nትላንት ብዙ ጊዜ ነበረኝ።\nዛሬ ግን ጊዜ የለኝም።", modelAnswerEn: "I have two brothers. I have no sisters. Martha has one child. Abebe does not have a car. Yesterday I had a lot of time. But today I have no time.", checklist: ["Six sentences", "At least two different persons", "At least one negative and one past", "The thing owned carries no ending"], source: "PDF L8 ሀ, ለ" }
        ]
      },
      {
        id: "l08-g2", title: { am: "አለብኝ", en: "Having to: “it is on me”" },
        explanation: "Put a **-ብ-** into the middle of the same frame, and “I have” becomes **“it is on me”**, which is how Amharic says “I must”:\n\nአለ**ኝ** I have → አለ**ብኝ** I have to\n\n**አለብኝ** I must · **አለብህ** you (m.) · **አለብሽ** you (f.) · **አለበት** he · **አለባት** she · **አለብን** we · **አለባችሁ** you (pl.) · **አለባቸው** they · **አለብዎት** you (polite)\n\nYou met this in Lesson 7 with an infinitive in front of it:\n\nዛሬ ገበያ **መሄድ አለብኝ**። Today I must go to the market.\n\nWithout an infinitive it means you have the thing **on your plate**, booked, owed or due:\n\nነገ ብዙ ሥራ **አለብኝ**። Tomorrow I have a lot of work.\nከነገ ወዲያ ሐኪም ቤት ቀጠሮ **አለብኝ**። The day after tomorrow I have an appointment at the clinic.\n\n**Negative:** **የለብኝም** I do not have to · የለብህም · የለብሽም · የለበትም · የለባትም · የለብንም · የላባችሁም · የለባቸውም\n\n**Past:** **ነበረብኝ** I had to · ነበረብህ · ነበረብሽ · ነበረበት · ነበረባት · ነበረብን · ነበረባችሁ\n\nሰኞ ዕለት ስብሰባ **ነበረብሽ**? Did you have a meeting on Monday?\n\nSo the whole system is one frame with two slots. **አለ / የለ / ነበረ** says when and whether; **-ብ-** or nothing says whether it is an obligation or a possession; the ending says whose.",
        tables: [
          { title: "Have to", headers: ["Person", "must", "need not", "had to"], rows: [["እኔ", "አለብኝ", "የለብኝም", "ነበረብኝ"], ["አንተ", "አለብህ", "የለብህም", "ነበረብህ"], ["አንቺ", "አለብሽ", "የለብሽም", "ነበረብሽ"], ["እሱ", "አለበት", "የለበትም", "ነበረበት"], ["እሷ", "አለባት", "የለባትም", "ነበረባት"], ["እኛ", "አለብን", "የለብንም", "ነበረብን"], ["እናንተ", "አለባችሁ", "የላባችሁም", "ነበረባችሁ"], ["እነሱ", "አለባቸው", "የለባቸውም", "ነበረባቸው"]] },
          { title: "The two frames side by side", headers: ["", "possession", "obligation"], rows: [["present", "አለኝ (I have)", "አለብኝ (I must)"], ["negative", "የለኝም (I have none)", "የለብኝም (I need not)"], ["past", "ነበረኝ (I had)", "ነበረብኝ (I had to)"]] }
        ],
        examples: [
          { am: "ነገ ሥራ አለብህ?", en: "Do you have work tomorrow?", source: "PDF L8 ሀ.4 (with ሥራ for ሥር, corrections log C-61)" },
          { am: "ሰኞ ዕለት ስብሰባ ነበረብሽ?", en: "Did you have a meeting on Monday?", source: "PDF L8 ሀ.6" },
          { am: "ከነገ ወዲያ ሐኪም ቤት ቀጠሮ አለብኝ፡፡", en: "The day after tomorrow I have an appointment at the clinic.", source: "PDF L8 ሀ.7" },
          { am: "ዛሬ ገበያ መሄድ አለብኝ፡፡", en: "Today I must go to the market.", source: "PDF L7 ለ.9" }
        ],
        manualRef: true,
        practice: [
          { id: "l08-g2-1", type: "mcq", prompt: "What does the -ብ- add?", options: ["a plural", "a negative", "obligation: “it is on me”", "the past"], answer: 2, explanation: "አለኝ I have → አለብኝ I have to.", source: "PDF L8 ሀ.7" },
          { id: "l08-g2-2", type: "mcq", prompt: "ነበረብኝ means…", options: ["I have", "I had", "I have to", "I had to"], answer: 3, explanation: "ነበረ (past) + ብ (obligation) + ኝ (me).", source: "PDF L8 ለ.7" },
          { id: "l08-g2-3", type: "fillBlanks", prompt: "Fill in the right form of “have to”.", text: "ነገ ሥራ ___? (you, m.) · ማታ ስብሰባ ___። (I) · ሮብ ቀጠሮ ___። (we)", answer: ["አለብህ", "አለብኝ", "አለብን"], explanation: "The ending changes for the person, exactly as with አለኝ.", source: "PDF L8 ሀ.4; ለ.7, ለ.9" },
          { id: "l08-g2-4", type: "fillBlanks", prompt: "Fill in the past form.", text: "ሰኞ ስብሰባ ___? (you, f.) · ማታ ስብሰባ ___። (I) · ሮብ ቀጠሮ ___። (we)", answer: ["ነበረብሽ", "ነበረብኝ", "ነበረብን"], explanation: "ነበረ replaces አለ; everything else stays.", source: "PDF L8 ሀ.6; ለ.7, ለ.9" },
          { id: "l08-g2-5", type: "transform", prompt: "Change from possession to obligation.", from: "ነገ ጊዜ አለኝ።", instruction: "Say instead that you have work to do tomorrow.", answer: "ነገ ሥራ አለብኝ።", accept: ["ነገ ሥራ አለብኝ"], answerTr: "nege sira alebign", explanation: "The -ብ- is the only difference in the verb.", source: "PDF L8 ሀ.4; ለ.1" },
          { id: "l08-g2-6", type: "transform", prompt: "Make it negative.", from: "ነገ መሥራት አለብኝ።", instruction: "Say that you do not have to work tomorrow.", answer: "ነገ መሥራት የለብኝም።", accept: ["ነገ መሥራት የለብኝም"], answerTr: "nege mesrat yelebignim", explanation: "አለብኝ → የለብኝም.", source: "PDF L7 ለ.10" },
          { id: "l08-g2-7", type: "transform", prompt: "Put it in the past.", from: "ማታ ስብሰባ አለብኝ።", instruction: "Say that you had a meeting in the evening.", answer: "ማታ ስብሰባ ነበረብኝ።", accept: ["ማታ ስብሰባ ነበረብኝ"], answerTr: "mata sibseba nebberebign", explanation: "This is PDF exercise ለ.7 exactly.", source: "PDF L8 ለ.7" },
          { id: "l08-g2-8", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ለ.1).", from: "I have time tomorrow.", answer: "ነገ ጊዜ አለኝ።", accept: ["ነገ ጊዜ አለኝ"], explanation: "Possession, so አለኝ with no -ብ-.", source: "PDF L8 ለ.1" },
          { id: "l08-g2-9", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ለ.9).", from: "We had an appointment on Wednesday.", answer: "ሮብ ቀጠሮ ነበረብን።", accept: ["ሮብ ቀጠሮ ነበረብን", "ረቡዕ ቀጠሮ ነበረብን።", "ሮብ ዕለት ቀጠሮ ነበረብን።"], explanation: "An appointment is something on you, so the -ብ- frame in the past.", source: "PDF L8 ለ.9" },
          { id: "l08-g2-10", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሀ.6).", from: "ሰኞ ዕለት ስብሰባ ነበረብሽ?", answer: "Did you have a meeting on Monday?", accept: ["did you have a meeting on monday", "Did you have a meeting Monday?"], explanation: "ዕለት names the day; ነበረብሽ is “you (f.) had on you”.", source: "PDF L8 ሀ.6" },
          { id: "l08-g2-11", type: "open", prompt: "Write six sentences: three things you have to do this week, one you do not have to do, and two you had to do last week.", modelAnswer: "ሰኞ ስብሰባ አለብኝ።\nማክሰኞ ቀጠሮ አለብኝ።\nሐሙስ ወደ ገበያ መሄድ አለብኝ።\nቅዳሜ መሥራት የለብኝም።\nባለፈው ሳምንት ሁለት ስብሰባ ነበረብኝ።\nዓርብ ወደ ሐኪም ቤት መሄድ ነበረብኝ።", modelAnswerEn: "On Monday I have a meeting. On Tuesday I have an appointment. On Thursday I have to go to the market. On Saturday I do not have to work. Last week I had two meetings. On Friday I had to go to the clinic.", checklist: ["Three with አለብኝ", "One with የለብኝም", "Two with ነበረብኝ", "A day named in each sentence"], source: "PDF L8 ሀ, ለ" }
        ]
      },
      {
        id: "l08-g3", title: { am: "ስንት እና ምን ያህል", en: "How many, how much, enough" },
        explanation: "Two words ask about quantity, and they are not interchangeable.\n\n**ስንት** asks about things you can count: **ስንት** ልጅ አለሽ? **ስንት** መኪና? **ስንት** ሰዓት?\n\n**ምን ያህል** asks about an amount you cannot count in units: **ምን ያህል** ገንዘብ ነበረህ? **ምን ያህል** ውኃ ትጠጣለህ?\n\nBoth come straight before the thing they are asking about, and the noun stays **singular**: ስንት ልጅ, not ስንት ልጆች. That is the same rule you learnt in Lesson 2 for numbers.\n\nThe words you answer with:\n\n**ብዙ** many, much · **ትንሽ** a little, a few · **በቂ** enough · **ብቻ** only · **ምንም** nothing, none\n\nነገ **በቂ** ጊዜ አለህ? Do you have enough time tomorrow?\nአንድ ቀን **ብቻ** አለኝ። I have only one day.\n**ምንም** የለብኝም። I have nothing on.\n\nNotice **በቂ**: it goes in front of the noun like an adjective, and it is the polite way to decline more food or coffee, as in በቃኝ, “that is enough for me”, from Lesson 5.",
        table: { headers: ["Question", "English", "A possible answer"], rows: [["ስንት ልጅ አለሽ?", "How many children do you have?", "ሁለት ልጅ አለኝ።"], ["ስንት መኪና አለሽ?", "How many cars?", "መኪና የለኝም።"], ["ስንት ሠራተኛ አለዎት?", "How many workers?", "አራት ሠራተኛ አለኝ።"], ["ምን ያህል ገንዘብ ነበረህ?", "How much money did you have?", "መቶ ብር ነበረኝ።"], ["ምን ያህል ውኃ ትጠጣለህ?", "How much water do you drink?", "ብዙ እጠጣለሁ።"], ["በቂ ጊዜ አለህ?", "Do you have enough time?", "አይ፤ በቂ ጊዜ የለኝም።"]] },
        examples: [
          { am: "ስንት መኪና አለሽ?", en: "How many cars do you have?", source: "PDF L8 ሀ.2" },
          { am: "ስንት ወንድም እና እኅት አለዎት?", en: "How many brothers and sisters do you have?", source: "PDF L8 ሀ.3" },
          { am: "ምን ያህል ገንዘብ ነበረህ?", en: "How much money did you have?", source: "PDF L8 ሀ.8" },
          { am: "ነገ በቂ ጊዜ አለህ?", en: "Do you have enough time tomorrow?", source: "PDF L8 ሀ.9" },
          { am: "በቀን ምን ያህል ውኃ ትገዛለህ?", en: "How much water do you buy in a day?", source: "PDF L6 መ.6" }
        ],
        practice: [
          { id: "l08-g3-1", type: "mcq", prompt: "Which word asks about something countable?", options: ["ምን ያህል", "ስንት", "በቂ", "ብዙ"], answer: 1, explanation: "ስንት for countable things, ምን ያህል for amounts.", source: "PDF L8 ሀ.2, ሀ.8" },
          { id: "l08-g3-2", type: "mcq", prompt: "After ስንት, is the noun singular or plural?", options: ["plural", "singular", "either", "it takes -ን"], answer: 1, explanation: "ስንት ልጅ, not ስንት ልጆች. The same rule as after a number.", source: "PDF L8 ሀ.1–3" },
          { id: "l08-g3-3", type: "fillBlanks", prompt: "Fill in ስንት or ምን ያህል.", text: "___ መኪና አለሽ? · ___ ገንዘብ ነበረህ? · ___ ሠራተኛ አለዎት?", answer: ["ስንት", "ምን ያህል", "ስንት"], explanation: "Cars and workers you can count; money you ask about as an amount.", source: "PDF L8 ሀ.2, ሀ.8, ሀ.3 pattern" },
          { id: "l08-g3-4", type: "fillBlanks", prompt: "Fill in the answer word.", text: "አንድ ቀን ___ አለኝ። (only) · ___ ጊዜ የለኝም። (enough) · ___ የለብኝም። (nothing)", answer: ["ብቻ", "በቂ", "ምንም"], explanation: "ብቻ follows the thing; በቂ and ምንም come before it.", source: "PDF L8 ሀ.9; FSI Vol. 1" },
          { id: "l08-g3-5", type: "type", prompt: "Ask, in Amharic: “How many workers do you (polite) have?”", answer: "ስንት ሠራተኛ አለዎት?", accept: ["ስንት ሠራተኛ አለዎት", "ስንት ሰራተኛ አለዎት?"], answerTr: "sint serategna alewot", explanation: "ስንት, then the singular noun, then the polite ending.", source: "PDF L8 ሀ.3 pattern" },
          { id: "l08-g3-6", type: "type", prompt: "Ask, in Amharic: “How much money did you (m.) have?” (PDF exercise ሀ.8).", answer: "ምን ያህል ገንዘብ ነበረህ?", accept: ["ምን ያህል ገንዘብ ነበረህ"], answerTr: "min yahil genzeb nebbereh", explanation: "Money takes ምን ያህል.", source: "PDF L8 ሀ.8" },
          { id: "l08-g3-7", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ለ.3).", from: "How many chairs and tables do you have?", answer: "ስንት ወንበርና ጠረጴዛ አለህ?", accept: ["ስንት ወንበርና ጠረጴዛ አለሽ?", "ስንት ወንበር እና ጠረጴዛ አለህ?", "ስንት ወንበርና ጠረጴዛ አለህ"], explanation: "-ና joins the two nouns; both stay singular after ስንት.", source: "PDF L8 ለ.3" },
          { id: "l08-g3-8", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሀ.9).", from: "ነገ በቂ ጊዜ አለህ?", answer: "Do you have enough time tomorrow?", accept: ["do you have enough time tomorrow", "Will you have enough time tomorrow?"], explanation: "በቂ goes in front of the noun.", source: "PDF L8 ሀ.9" },
          { id: "l08-g3-9", type: "open", prompt: "Write five questions asking someone about quantities, and answer each one for yourself.", modelAnswer: "ስንት ወንድም አለህ? — ሁለት ወንድም አለኝ።\nስንት ልጅ አለህ? — ልጅ የለኝም።\nምን ያህል ገንዘብ አለህ? — ትንሽ ብቻ አለኝ።\nበቂ ጊዜ አለህ? — አይ፤ በቂ ጊዜ የለኝም።\nስንት ቀን እረፍት አለህ? — ሁለት ቀን ብቻ አለኝ።", modelAnswerEn: "How many brothers do you have? I have two. How many children? I have none. How much money? Only a little. Enough time? No. How many days off? Only two.", checklist: ["Five questions", "ስንት and ምን ያህል both used", "The noun stays singular after ስንት", "Each answer uses አለኝ or የለኝም"], source: "PDF L8 ሀ, ለ" }
        ]
      },
      {
        id: "l08-g4", title: { am: "ማንም እና ምንም", en: "Nobody, nothing, everything" },
        explanation: "This point is not in your PDF; it comes from the FSI course, and every item in it carries a “check with teacher” marker.\n\nAmharic builds “anybody” and “nobody” out of one word, and lets the **verb** decide which it means. Add **-ም** to a question word:\n\n**ማን** who → **ማንም** anyone / no one\n**ምን** what → **ምንም** anything / nothing\n**የት** where → **የትም** anywhere / nowhere\n**መቼ** when → **መቼም** ever / never\n\nWith a **positive** verb it is “any”; with a **negative** verb it is “no”:\n\n**ማንም** ይችላል። Anyone can.\n**ማንም** የለም። There is **no one**.\n**ምንም** የለብኝም። I have **nothing** on.\n\nSo the negative sits on the verb, not on the pronoun, and English speakers have to resist saying it twice.\n\nFor “all” and “every”, use **ሁሉ**, which goes **after** the noun, and **ሁሉም** for “every one of them”:\n\nሰው **ሁሉ** ያውቃል። Everyone knows.\n**ሁሉም** ክፍል አለው። Every section has one.\n\nAnd **ሌላ** is “other, another”: **ሌላ** ነገር አለ? Is there anything else?",
        table: { headers: ["Word", "with a positive verb", "with a negative verb"], rows: [["ማንም", "anyone", "no one"], ["ምንም", "anything", "nothing"], ["የትም", "anywhere", "nowhere"], ["መቼም", "ever", "never"], ["አንድም", "even one", "not a single one"], ["ሁሉ / ሁሉም", "all, every", "—"], ["ሌላ", "other, another", "—"]] },
        examples: [
          { am: "ምንም አይደለም።", en: "It is nothing. (the answer to “thank you”, from Lesson 1)", source: "FSI Vol. 1; used from Lesson 1 on" },
          { am: "ምንም የለብኝም።", en: "I have nothing on.", source: "FSI Vol. 1" }
        ],
        practice: [
          { id: "l08-g4-1", type: "mcq", prompt: "What decides whether ማንም means “anyone” or “no one”?", options: ["the word order", "whether the verb is positive or negative", "the tone of voice", "an extra -ም"], answer: 1, explanation: "ማንም ይችላል = anyone can; ማንም የለም = there is no one.", source: "FSI Vol. 1" },
          { id: "l08-g4-2", type: "mcq", prompt: "ምንም የለብኝም means…", options: ["I have everything.", "I have nothing on.", "I do not want anything.", "Nobody has anything."], answer: 1, explanation: "ምንም with the negative የለብኝም.", source: "FSI Vol. 1" },
          { id: "l08-g4-3", type: "fillBlanks", prompt: "Fill in the word built from the question word.", text: "ማን → ___ (anyone / no one) · ምን → ___ (anything / nothing) · የት → ___ (anywhere / nowhere)", answer: ["ማንም", "ምንም", "የትም"], explanation: "Add -ም to the question word.", source: "FSI Vol. 1" },
          { id: "l08-g4-4", type: "type", prompt: "Write in Amharic: “I have nothing on tomorrow.”", answer: "ነገ ምንም የለብኝም።", accept: ["ነገ ምንም የለብኝም"], answerTr: "nege minim yelebignim", explanation: "ምንም with the negative of አለብኝ.", source: "FSI Vol. 1" },
          { id: "l08-g4-5", type: "type", prompt: "Write in Amharic: “There is no one in the office.”", answer: "በቢሮ ማንም የለም።", accept: ["በቢሮ ማንም የለም", "እቢሮ ማንም የለም።"], answerTr: "bebiro manim yellem", explanation: "ማንም plus the negative የለም.", source: "FSI Vol. 1" },
          { id: "l08-g4-6", type: "translate", direction: "am-en", prompt: "Translate into English.", from: "መርካቶ የሌለ ነገር የለም።", answer: "There is nothing Merkato does not have.", accept: ["there is nothing merkato does not have", "Merkato has everything.", "There is nothing that Merkato lacks."], explanation: "Two negatives in Amharic, one in English.", source: "original (from the episode)" },
          { id: "l08-g4-7", type: "open", prompt: "Write four sentences using ማንም, ምንም, ሁሉም and ሌላ, one each.", modelAnswer: "ዛሬ ምንም የለብኝም።\nበቢሮ ማንም የለም።\nሁሉም ሠራተኛ መጣ።\nሌላ ቀጠሮ አለኝ።", modelAnswerEn: "Today I have nothing on. There is no one in the office. Every worker came. I have another appointment.", checklist: ["All four words used", "The verb is negative where the meaning is “no”", "Each sentence ends with ።"], source: "FSI Vol. 1" }
        ]
      }
    ],
    synthesis: { id: "l08-synth", type: "open", prompt: "Synthesis: write an account of your working week, in 10 to 12 lines. Say what you have, what you do not have, what you have to do on three different days, one thing you do not have to do, and two things you had to do last week. Ask one question about quantity. Use at least one of ማንም, ምንም or ሁሉም.", modelAnswer: "በዚህ ሳምንት ብዙ ሥራ አለብኝ።\nበቂ ጊዜ የለኝም።\nሰኞ ሁለት ስብሰባ አለብኝ።\nማክሰኞ ሐኪም ቤት ቀጠሮ አለብኝ።\nሮብ ወደ መርካቶ መሄድ አለብኝ።\nሐሙስ ምንም የለብኝም።\nቅዳሜ መሥራት የለብኝም፤ እረፍት አለኝ።\nባለፈው ሳምንት ሦስት ስብሰባ ነበረብኝ።\nዓርብ ወደ ቢሮ መሄድ ነበረብኝ።\nአራት ሠራተኛ አለኝ፤ ግን አንዱ የለም።\nማርታ፣ አንቺ ስንት ቀጠሮ አለሽ?", modelAnswerEn: "This week I have a lot of work. I do not have enough time. On Monday I have two meetings. On Tuesday I have an appointment at the clinic. On Wednesday I have to go to Merkato. On Thursday I have nothing on. On Saturday I do not have to work; I have a break. Last week I had three meetings. On Friday I had to go to the office. I have four workers, but one of them is away. Martha, how many appointments do you have?", checklist: ["አለኝ and የለኝም both used", "አለብኝ used on three different days", "One የለብኝም", "Two ነበረብኝ", "One question with ስንት or ምን ያህል", "One of ማንም, ምንም or ሁሉም", "Each sentence ends with ።"], source: "PDF L8 ሀ, ለ" }
  };

  // ================= TOGETHER =================
  L.sections.together = {
    deck: deckOf("together"),
    writing: { id: "l08-together-w", type: "open", prompt: "Guided writing: an email to a colleague explaining why you cannot meet this week and proposing another time.\n\n**Plan:** 1. Greeting. 2. Say you do not have enough time this week. 3. Three things you have to do, with days. 4. One thing you had to do last week. 5. Say which day you have nothing on. 6. Propose a time. 7. Closing.", modelAnswer: "ሰላም አቶ ጌታቸው!\nበዚህ ሳምንት በቂ ጊዜ የለኝም። ይቅርታ!\nሰኞ ሁለት ስብሰባ አለብኝ።\nማክሰኞ ሐኪም ቤት ቀጠሮ አለብኝ።\nሮብ ወደ መርካቶ መሄድ አለብኝ።\nባለፈው ሳምንት ደግሞ ሦስት ስብሰባ ነበረብኝ።\nሐሙስ ግን ምንም የለብኝም።\nሐሙስ ከሰዓት በኋላ በስምንት ሰዓት መገናኘት እንችላለን?\nይኸው ነው። አመሰግናለሁ።", modelAnswerEn: "Hello Ato Getachew! I do not have enough time this week. Sorry! On Monday I have two meetings. On Tuesday I have an appointment at the clinic. On Wednesday I have to go to Merkato. And last week I had three meetings. But on Thursday I have nothing on. Could we meet on Thursday afternoon at eight o'clock? That is all. Thank you.", checklist: ["Opened with a greeting and a title", "Said you do not have enough time", "Three days with አለብኝ", "One ነበረብኝ", "One ምንም የለብኝም", "Proposed a day and a time", "Closed with ይኸው ነው and አመሰግናለሁ"], source: "original" },
    speaking: { id: "l08-together-s", type: "tutorCard", title: "The diary game", task: "Speaking preparation for a teacher or friend. Part 1: you are an employer and your partner is looking for work. Ask them ten questions with ስንት and ምን ያህል about their experience, their family and their time. Part 2: swap, and negotiate a day and a time to start. Part 3: each of you describes last week using ነበረኝ and ነበረብኝ five times.", phrases: [{ am: "ስንት … አለህ?", en: "How many … do you have?" }, { am: "ምን ያህል ጊዜ አለዎት?", en: "How much time do you have?" }, { am: "ነገ በቂ ጊዜ አለህ?", en: "Do you have enough time tomorrow?" }, { am: "… አለብኝ። / የለብኝም።", en: "I have to … / I do not have to …" }, { am: "ትላንት … ነበረኝ።", en: "Yesterday I had …" }, { am: "ማታ ስብሰባ ነበረብኝ።", en: "In the evening I had a meeting." }, { am: "ምንም የለብኝም።", en: "I have nothing on." }, { am: "ሮብ እንገናኝ?", en: "Shall we meet on Wednesday?" }], modelAnswers: [{ am: "አራት ዓመት ሥራ ነበረኝ። ሁለት ልጅ አለኝ። በዚህ ሳምንት በቂ ጊዜ አለኝ።", en: "I had four years of work. I have two children. This week I have enough time." }, { am: "ሰኞ ስብሰባ አለብኝ፤ ማክሰኞ ግን ምንም የለብኝም። ማክሰኞ መጀመር እችላለሁ።", en: "On Monday I have a meeting, but on Tuesday I have nothing on. I can start on Tuesday." }], source: "PDF L8 ሀ, ለ" }
  };

  window.LESSONS.push(L);
})();
