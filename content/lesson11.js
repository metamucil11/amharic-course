/* Lesson 11 – ትምህርት አሥራ አንድ. The learner's three files stop at Lesson 10, so this lesson is built
   from FSI Amharic Basic Course (public domain) plus original sentences written for this course.
   It covers the theme "politics and religion" from the learner's own theme list, and gives a home
   to relative clauses, reported speech and the passive ተ- stem. Nearly everything here carries
   needsReview; see the Sources block in the culture section and docs/data-format.md. */
window.LESSONS = window.LESSONS || [];
(function () {
  let n = 0;
  function w(am, tr, en, pos, set, section, exAm, exEn, source, extra) {
    n++;
    return Object.assign({ id: "v-l11-" + String(n).padStart(3, "0"), am, tr, en, pos, set, section, example: exAm ? { am: exAm, en: exEn } : undefined, source: source || "FSI Vol. 1 (not in the learner's files)", accept: [], acceptTr: [], needsReview: false }, extra || {});
  }
  const V = [
    // ===== vocabulary deck: government and the news =====
    w("መንግሥት", "mengist", "government", "noun", "Government", "vocabulary", "መንግሥት አዲስ ሕግ አወጣ።", "The government issued a new law.", "Built on ንጉሥ (PDF L10 p.20); FSI Vol. 1", { accept: ["መንግስት"] }),
    w("ሕዝብ", "hizb", "the people, the public", "noun", "Government", "vocabulary", "ሕዝቡ መረጠ።", "The people voted.", "VB line 224 (fidel reading row)", { accept: ["ህዝብ"] }),
    w("ሀገር", "hager", "country", "noun", "Government", "vocabulary", "ሀገራችን ትልቅ ናት።", "Our country is large.", "PDF L3 p.5", { accept: ["ሃገር", "አገር"] }),
    w("ጠቅላይ ሚኒስትር", "tekilay minister", "prime minister", "noun", "Government", "vocabulary", "ጠቅላይ ሚኒስትሩ ተናገረ።", "The prime minister spoke.", "FSI Vol. 1", { note: "In real Ethiopian news and polite speech the prime minister almost always takes the respectful plural: ጠቅላይ ሚኒስትሩ ተናገሩ, አስታወቁ, ተመረጡ. This lesson uses the singular to keep the verb forms simple." }),
    w("ፕሬዚዳንት", "president", "president", "noun", "Government", "vocabulary", "ፕሬዚዳንቷ መጣች።", "The president came.", "FSI Vol. 1", { accept: ["ፕሬዝዳንት"] }),
    w("ምርጫ", "mircha", "election; choice", "noun", "Government", "vocabulary", "ምርጫው ነገ ነው።", "The election is tomorrow.", "Built on መረጠ; FSI Vol. 1"),
    w("መረጠ", "merrete", "to choose, to elect, to vote", "verb", "Government", "vocabulary", "ሕዝቡ መረጠ።", "The people voted.", "FSI Vol. 1"),
    w("ሕግ", "hig", "law", "noun", "Government", "vocabulary", "ሕጉ ለሁሉም ነው።", "The law is for everyone.", "FSI Vol. 1", { accept: ["ህግ"] }),
    w("ፖለቲካ", "politika", "politics", "noun", "Government", "vocabulary", "ስለ ፖለቲካ አንነጋገር።", "Let's not talk about politics.", "FSI Vol. 1"),
    w("ስብሰባ", "sibseba", "meeting", "noun", "Government", "vocabulary", "ስብሰባው ረጅም ነበር።", "The meeting was long.", "FSI Vol. 1"),
    w("ስምምነት", "simiminet", "agreement", "noun", "Government", "vocabulary", "ስምምነት ተፈረመ።", "An agreement was signed.", "Built on ተስማማ; FSI Vol. 1"),
    w("ጦርነት", "tornet", "war", "noun", "Government", "vocabulary", "ጦርነት መጥፎ ነው።", "War is bad.", "FSI Vol. 1"),
    w("ዜና", "ziena", "news", "noun", "The news", "vocabulary", "ዜናውን አዳመጥኩ።", "I listened to the news.", "PDF L6 p.15; VB line 224"),
    w("ጋዜጣ", "gazieta", "newspaper", "noun", "The news", "vocabulary", "ጋዜጣ አነበብኩ።", "I read a newspaper.", "VB line 219 (fidel reading row)"),
    w("ጋዜጠኛ", "gazietegna", "journalist", "noun", "The news", "vocabulary", "ጋዜጠኛዋ ጠየቀች።", "The journalist asked.", "Built on ጋዜጣ (VB line 219); FSI Vol. 1"),
    w("ራድዮ", "radio", "radio", "noun", "The news", "vocabulary", "ራድዮ ከፈትኩ።", "I turned on the radio.", "FSI Vol. 1", { accept: ["ሬዲዮ", "ራዲዮ"] }),
    w("ቴሌቪዥን", "television", "television", "noun", "The news", "vocabulary", "ቴሌቪዥን አየሁ።", "I watched television.", "FSI Vol. 1", { accept: ["ቴሌቪዠን"] }),
    w("ዘገባ", "zegeba", "report", "noun", "The news", "vocabulary", "ዘገባው ረጅም ነው።", "The report is long.", "Built on ዘገበ; FSI Vol. 1"),
    w("ጽሑፍ", "tsihuf", "article, piece of writing", "noun", "The news", "vocabulary", "ጽሑፉን አነበብኩ።", "I read the article.", "Built on ጻፈ (VB line 82)", { accept: ["ጽሑፍ", "ፅሑፍ"] }),
    w("ገጽ", "gets", "page", "noun", "The news", "vocabulary", "በመጀመሪያው ገጽ ላይ ነው።", "It is on the first page.", "FSI Vol. 1", { accept: ["ገፅ"] }),

    // ===== story deck: a bulletin and an argument =====
    w("አለ", "ale", "to say", "verb", "Reporting", "story", "“እመጣለሁ” አለች።", "“I will come,” she said.", "PDF L10 p.19; VB line 52"),
    w("ብሎ", "bilo", "saying (he) — the gerund of አለ", "verb", "Reporting", "story", "“እመጣለሁ” ብሎ ተናገረ።", "He said he would come.", "FSI Vol. 1", { forms: [{ am: "ብላ", tr: "bila", en: "saying (she)" }, { am: "ብለው", tr: "bilew", en: "saying (they, polite)" }] }),
    w("ተናገረ", "tenaggere", "to speak", "verb", "Reporting", "story", "ጠቅላይ ሚኒስትሩ ተናገረ።", "The prime minister spoke.", "PDF L5 p.10; VB line 133"),
    w("ገለጸ", "gelletse", "to explain, to state", "verb", "Reporting", "story", "ሐሳቡን ገለጸ።", "He explained his idea.", "FSI Vol. 1", { accept: ["ገለፀ"] }),
    w("ዘገበ", "zeggebe", "to report (news)", "verb", "Reporting", "story", "ጋዜጣው ዘገበ።", "The newspaper reported it.", "FSI Vol. 1"),
    w("አስታወቀ", "astawweke", "to announce", "verb", "Reporting", "story", "ምርጫውን አስታወቁ።", "They announced the election.", "Built on አወቀ (VB line 149); FSI Vol. 1"),
    w("ተወያየ", "teweyaye", "to discuss", "verb", "Reporting", "story", "ስለ ጽሑፉ ተወያየን።", "We discussed the article.", "FSI Vol. 1"),
    w("ተከራከረ", "tekerakkere", "to argue, to debate", "verb", "Reporting", "story", "ብዙ ተከራከሩ።", "They argued a lot.", "FSI Vol. 1"),
    w("ተስማማ", "tesmamma", "to agree", "verb", "Reporting", "story", "ሁላችንም ተስማማን።", "We all agreed.", "FSI Vol. 1"),
    w("አመነ", "amene", "to believe", "verb", "Reporting", "story", "አላመንኩም።", "I did not believe it.", "Built on እምነት; FSI Vol. 1"),
    w("ተመለከተ", "temelekkete", "to watch, to look at", "verb", "Reporting", "story", "ቴሌቪዥን ተመለከትን።", "We watched television.", "PDF L5 p.10 (ተ- group); FSI Vol. 1"),
    w("እውነት", "iwnet", "truth; true", "noun", "Reporting", "story", "እውነት ነው።", "It is true.", "FSI Vol. 1", { accept: ["ዕውነት"] }),
    w("ውሸት", "wishet", "a lie; false", "noun", "Reporting", "story", "ውሸት ነው።", "It is false.", "FSI Vol. 1"),
    w("ሐሳብ", "hasab", "idea, opinion, thought", "noun", "Reporting", "story", "ሐሳብሽ ምንድን ነው?", "What is your opinion?", "FSI Vol. 1", { accept: ["ሀሳብ", "ሃሳብ"] }),
    w("አስተያየት", "asteyayet", "comment, opinion", "noun", "Reporting", "story", "አስተያየትሽን ስጪኝ።", "Give me your comment.", "FSI Vol. 1"),

    // ===== culture deck: faith in public life =====
    w("ሃይማኖት", "haymanot", "religion, faith", "noun", "Faith", "culture", "ሃይማኖት ነጻ ነው።", "Religion is free.", "FSI Vol. 1", { accept: ["ሐይማኖት", "ኃይማኖት"] }),
    w("ኦርቶዶክስ", "ortodoks", "Orthodox", "adj", "Faith", "culture", "ኦርቶዶክስ ክርስቲያን ናት።", "She is an Orthodox Christian.", "FSI Vol. 1"),
    w("ተዋሕዶ", "tewahido", "Tewahedo, the name of the Ethiopian Orthodox church", "name", "Faith", "culture", "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተክርስቲያን።", "The Ethiopian Orthodox Tewahedo Church.", "FSI Vol. 1", { accept: ["ተዋህዶ"] }),
    w("ክርስቲያን", "kiristiyan", "Christian", "noun", "Faith", "culture", "ክርስቲያኖች ብዙ ናቸው።", "There are many Christians.", "Built on ቤተክርስቲያን (PDF L4 p.7)"),
    w("ሙስሊም", "muslim", "Muslim", "noun", "Faith", "culture", "ሙስሊሞችም ብዙ ናቸው።", "There are many Muslims too.", "FSI Vol. 1", { accept: ["እስላም"] }),
    w("መስጊድ", "mesgid", "mosque", "noun", "Faith", "culture", "መስጊዱ ትልቅ ነው።", "The mosque is large.", "PDF L4 p.7"),
    w("ቄስ", "kes", "priest", "noun", "Faith", "culture", "ቄሱ ጸለየ።", "The priest prayed.", "FSI Vol. 1"),
    w("ጾም", "tsom", "a fast, fasting", "noun", "Faith", "culture", "ጾም ጀመረ።", "The fast began.", "FSI Vol. 1", { accept: ["ፆም"] }),
    w("ጸሎት", "tselot", "prayer", "noun", "Faith", "culture", "ጸሎት አደረገች።", "She prayed.", "FSI Vol. 1", { accept: ["ፀሎት"] }),
    w("ጥምቀት", "timket", "Timkat, the feast of Epiphany", "name", "Faith", "culture", "ጥምቀት በጥር ነው።", "Timkat is in January.", "PDF L6 p.15"),
    w("መስቀል", "meskel", "Meskel; a cross", "name", "Faith", "culture", "መስቀል በመስከረም ነው።", "Meskel is in September.", "PDF L6 p.15"),
    w("ረመዳን", "remedan", "Ramadan", "name", "Faith", "culture", "ረመዳን የጾም ወር ነው።", "Ramadan is a month of fasting.", "FSI Vol. 1", { accept: ["ረመዳን", "ረመዷን"] }),
    w("ነጃሺ", "Nejashi", "Negash, the site of the first mosque in Africa", "name", "Faith", "culture", "ነጃሺ በትግራይ ነው።", "Negash is in Tigray.", "UNESCO tentative list", { accept: ["ነጋሽ"] }),
    w("አክሱም", "Aksum", "Aksum, the ancient kingdom and city", "name", "Faith", "culture", "አክሱም ጥንታዊ ነው።", "Aksum is ancient.", "PDF L10 p.20"),
    w("ነጻነት", "netsanet", "freedom", "noun", "Faith", "culture", "የሃይማኖት ነጻነት አለ።", "There is freedom of religion.", "FSI Vol. 1", { accept: ["ነፃነት"] }),

    // ===== grammar deck: joining a clause to a noun =====
    w("እንደ", "inde", "that; as, like", "conj", "Joining ideas", "grammar", "እንደሚመጣ ተናገረ።", "He said that he would come.", "PDF L4 p.7; PDF L7"),
    w("ማለት", "malet", "to say; meaning", "verb", "Joining ideas", "grammar", "ምን ማለት ነው?", "What does it mean?", "PDF L2 p.1"),
    w("ነገር ግን", "neger gin", "however, but", "conj", "Joining ideas", "grammar", "ጥሩ ነው፤ ነገር ግን ውድ ነው።", "It is good; however it is expensive.", "FSI Vol. 1"),
    w("በተጨማሪ", "betechemari", "in addition, furthermore", "conj", "Joining ideas", "grammar", "በተጨማሪ ይህን ተናገረ።", "In addition he said this.", "Built on ጨመረ (VB line 120); FSI Vol. 1"),
    w("ምንም እንኳን", "minim inkuan", "although, even though", "conj", "Joining ideas", "grammar", "ምንም እንኳን ቢዘንብም መጣች።", "Although it rained, she came.", "FSI Vol. 1"),
    w("እንደሚባለው", "indemibalew", "as they say, as it is said", "expr", "Joining ideas", "grammar", "እንደሚባለው ምርጫው ይራዘማል።", "As they say, the election will be postponed.", "FSI Vol. 1"),
    w("ተባለ", "tebale", "it was said", "verb", "Joining ideas", "grammar", "ብዙ ተባለ።", "Much was said.", "FSI Vol. 1"),
    w("ተከፈተ", "tekeffete", "it was opened", "verb", "Joining ideas", "grammar", "ትምህርት ቤቱ ተከፈተ።", "The school was opened.", "Built on ከፈተ (VB line 102); PDF L5 p.10 (ተ- group)"),
    w("ተሠራ", "tesera", "it was made, it was built", "verb", "Joining ideas", "grammar", "ከድንጋይ ተሠራ።", "It was made of stone.", "Built on ሠራ; PDF L5 p.10 (ተ- group)", { accept: ["ተሰራ"] }),
    w("ተጻፈ", "tetsafe", "it was written", "verb", "Joining ideas", "grammar", "ጽሑፉ ትላንት ተጻፈ።", "The article was written yesterday.", "Built on ጻፈ (VB line 82); PDF L5 p.10 (ተ- group)", { accept: ["ተፃፈ"] }),

    // ===== together deck: discussing what you read =====
    w("ውይይት", "wiyiyit", "discussion", "noun", "Discussion", "together", "ውይይቱ ጥሩ ነበር።", "The discussion was good.", "Built on ተወያየ; FSI Vol. 1"),
    w("ክርክር", "kirkir", "argument, debate", "noun", "Discussion", "together", "ክርክሩ ረጅም ነበር።", "The debate was long.", "Built on ተከራከረ; FSI Vol. 1"),
    w("ማስረጃ", "masreja", "evidence, proof", "noun", "Discussion", "together", "ማስረጃ የለም።", "There is no evidence.", "FSI Vol. 1"),
    w("ውጤት", "witiet", "result", "noun", "Discussion", "together", "የምርጫው ውጤት ወጣ።", "The election result came out.", "FSI Vol. 1"),
    w("ችግር", "chigir", "problem", "noun", "Discussion", "together", "ትልቅ ችግር ነው።", "It is a big problem.", "FSI Vol. 1"),
    w("መፍትሔ", "mefthie", "solution", "noun", "Discussion", "together", "መፍትሔ አለ።", "There is a solution.", "FSI Vol. 1", { accept: ["መፍትሄ"] }),
    w("ደገፈ", "deggefe", "to support", "verb", "Discussion", "together", "ሐሳቡን ደገፍኩ።", "I supported the idea.", "FSI Vol. 1"),
    w("ተቃወመ", "tekawweme", "to oppose", "verb", "Discussion", "together", "ሐሳቡን ተቃወመች።", "She opposed the idea.", "FSI Vol. 1"),
    w("አስፈላጊ", "asfelagi", "necessary, important", "adj", "Discussion", "together", "ውይይት አስፈላጊ ነው።", "Discussion is necessary.", "FSI Vol. 1"),
    w("ትክክል", "tikikil", "correct, right", "adj", "Discussion", "together", "ትክክል ነሽ።", "You are right.", "FSI Vol. 1")
  ];
  const id = am => { const v = V.find(x => x.am === am); if (!v) throw new Error("no vocab " + am); return v.id; };
  const ids = (...ams) => ams.map(id);
  const deckOf = s => V.filter(v => v.section === s).map(v => v.id);

  const L = {
    id: "lesson11", number: 11, titleAm: "ትምህርት አሥራ አንድ", titleEn: "Lesson 11", subtitleEn: "Describing with a clause, reporting what was said, and the passive",
    theme: { en: "Politics, religion and the news", am: "ፖለቲካ፣ ሃይማኖት እና ዜና" },
    sectionThemes: {
      vocabulary: { en: "Government and the news", am: "መንግሥት እና ዜና" },
      story: { en: "A bulletin and an argument", am: "ዜና እና ክርክር" },
      culture: { en: "Faith in public life", am: "ሃይማኖት በሕዝብ ሕይወት" },
      grammar: { en: "Joining a whole clause to a noun", am: "አረፍተ ነገርን ከስም ጋር ማያያዝ" },
      together: { en: "Discussing what you read", am: "ስለ ጽሑፍ መወያየት" }
    },
    goals: [
      { am: "ስለ መንግሥት እና ስለ ዜና መናገር እችላለሁ።", en: "I can talk about government and the news." },
      { am: "ሰውን በሙሉ ዓረፍተ ነገር መግለጽ እችላለሁ።", en: "I can describe a person or a thing with a whole clause." },
      { am: "አንድ ሰው የተናገረውን መድገም እችላለሁ።", en: "I can report what someone said." },
      { am: "ተ- በመጠቀም የተደረገውን መናገር እችላለሁ።", en: "I can use the ተ- passive to say what was done." },
      { am: "ስለ አንድ ጽሑፍ ሐሳቤን መስጠት እችላለሁ።", en: "I can give my opinion about something I have read." }
    ],
    warmup: [
      { am: "ዜና ታዳምጫለሽ ወይስ ታነብቢያለሽ?", en: "Do you listen to the news or read it?" },
      { am: "የትኛው ጋዜጣ ጥሩ ነው?", en: "Which newspaper is good?" },
      { am: "ስለ ፖለቲካ መነጋገር ትወጃለሽ?", en: "Do you like talking about politics?" }
    ],
    vocab: V,
    // Words used in this lesson that are not Lesson 11 vocabulary. See the note in content/lesson01.js.
    // This lesson has no PDF behind it, so almost every form here is FSI-based and tagged needsReview.
    allowWords: ["እንደማትመጣ", 
      // relative clauses
      "የሚሠራ", "የሚሰራ", "የምትሠራ", "የሚሠሩ", "የሠራ", "የሠሩ", "የሚመጣ", "የመጣ", "የምትመጣ", "የሚመጡ",
      "የሚያነብ", "ያነበብኩት", "የምወደው", "የምወዳት", "የምናውቀው", "የሚያውቀው", "የተናገረው", "የተናገረችው",
      "የጻፈው", "የጻፈችው", "የተጻፈው", "የተሠራው", "የተከፈተው", "የተባለው", "የተደረገው", "የምርጫው", "የጽሑፉ",
      "የሚኖረው", "የሚኖሩ", "የሚሄደው", "የሄደው", "የማላውቀው", "የማይመጣ", "የማይሠራ", "የሌለው", "ያለው", "ያላት",
      // reported speech
      "እንደሚመጣ", "እንደመጣ", "እንደምትመጣ", "እንደሚሆን", "እንደሆነ", "እንደተናገረ", "እንደተባለ", "እንደሚባለው",
      "እንደሚሄድ", "እንደሄደ", "እንደማይመጣ", "ብላ", "ብለው", "ብለዋል", "ተናግሯል", "አለችኝ", "አለኝ", "አላት",
      "ተናገረች", "ተናገሩ", "ገለጹ", "ገለጸች", "ዘገቡ", "ዘገበች", "አስታወቁ", "አስታወቀች",
      // the ተ- stem
      "ተመረጠ", "ተመረጠች", "ተመረጡ", "ተደረገ", "ተሰማ", "ተገኘ", "ተፈረመ", "ተወሰነ", "ተዘጋ", "ተላከ", "ተሸጠ",
      "ተወያዩ", "ተወያየች", "ተወያየን", "ተከራከሩ", "ተከራከረች", "ተስማሙ", "ተስማማች", "ተስማማን", "ተቃወሙ", "ተቃወመች",
      "ተመለከትን", "ተመለከተች", "ተመለከቱ", "ተከፈቱ", "ተሠሩ", "ተጻፉ",
      // connectives and discourse
      "ስለዚህ", "ስለሆነም", "ሆኖም", "እንዲሁም", "በተለይ", "በእርግጥ", "ምናልባት", "ግን", "ወይም", "ስለ", "ስላለ",
      "ቢሆንም", "ቢዘንብም", "ስላልመጣ", "ካልመጣ", "ከሆነ", "አባባል",
      // ordinary verbs and forms used in the story and exercises
      "አዳመጥኩ", "አዳመጠች", "አዳመጥን", "አነበብኩ", "አነበበች", "አነበቡ", "አነበብን", "ታነብቢያለሽ", "ታዳምጫለሽ",
      "አየሁ", "አየች", "ከፈትኩ", "ከፈተች", "አወጣ", "ወጣ", "ወጣች", "ጀመረ", "ጀመረች", "ጸለየ", "ጸለየች", "ይጸልያሉ",
      "ደገፍኩ", "ደገፈች", "ደገፉ", "አላመንኩም", "አመንኩ", "አመነች", "ይራዘማል", "ተጠናቀቀ", "አስተያየትሽን", "ሐሳብሽ",
      "ሐሳቡን", "ሐሳቧን", "ጽሑፉን", "ጽሑፉ", "ዜናውን", "ዜናው", "ጋዜጣው", "ጋዜጣውን", "ጋዜጠኛዋ", "ጋዜጠኛው",
      "ምርጫው", "ምርጫውን", "ስብሰባው", "ሕጉ", "ሕዝቡ", "መስጊዱ", "ቄሱ", "ውይይቱ", "ክርክሩ", "ውጤት", "ውጤቱ",
      "ጠቅላይ", "ሚኒስትሩ", "ሚኒስትር", "ፕሬዚዳንቷ", "ሀገራችን", "ሀገሬ", "ሁላችንም", "ለሁሉም", "ሁሉም", "ሁሉ",
      "መጀመሪያው", "በመጀመሪያው", "ገጽ", "አንነጋገር", "መነጋገር", "ትወጃለሽ", "እወዳለሁ", "አልወድም",
      // people, places and things from earlier lessons
      "ሽፍን", "ማርታ", "ጌታቸው", "አበበ", "ሰብለ", "አቶ", "ወይዘሮ", "አዲስ አበባ", "ኢትዮጵያ", "ቦሌ", "ፒያሳ",
      "አፍሪካ", "ትግራይ", "አማራ", "ኦሮሚያ", "ቤት", "እቤት", "ሥራ", "ትምህርት", "ቡና", "ሻይ", "ዛሬ", "ነገ",
      "ትላንት", "ጠዋት", "ማታ", "ከሰዓት", "በኋላ", "ጊዜ", "ቀን", "ሳምንት", "ወር", "ዓመት", "ሰዓት", "ሁለት",
      "ሦስት", "አንድ", "ብዙ", "ትንሽ", "ጥሩ", "መጥፎ", "ትልቅ", "ረጅም", "ውድ", "አዲስ", "ጥንታዊ", "ነጻ", "ነፃ",
      "ጥር", "መስከረም", "አዎ", "አይ", "እሺ", "እባክሽ", "አመሰግናለሁ", "ሰላም", "ሰው", "ሰዎች", "ሴት", "ወንድ",
      "መጽሐፍ", "ትምህርት ቤቱ", "ድንጋይ", "ውኃ", "ምግብ", "በዓል", "ወደ", "እዚህ", "እዚያ", "ላይ", "ውስጥ", "ጋር",
      // the culture reading and the profile
      "ሕይወት", "ሕብረት", "የአፍሪካ", "ኅብረት", "ህብረት", "ጽሕፈት", "ቤቱ", "መቀመጫ", "ዋና", "ዋናው", "ጉባኤ",
      "አዳራሽ", "ሕንጻ", "ሕንፃ", "ረጅሙ", "ሜትር", "ሚሊዮን", "ዶላር", "ቻይና", "ተገነባ", "ተመረቀ", "ተቋቋመ",
      "ድርጅት", "አባል", "ሀገራት", "አገሮች", "መሪዎች", "ይሰበሰባሉ", "በዓመት", "ሁለቴ", "ከዚያ", "ቀደም",
      "በመቶ", "ፐርሰንት", "ቆጠራ", "ሚዛን", "ተከታዮች", "ፕሮቴስታንት", "ካቶሊክ", "ጎን", "ለጎን", "ይኖራሉ",
      "ስደት", "ስደተኞች", "ተቀበለ", "ተቀበሉ", "ንጉሡ", "ንጉሥ", "መቃብር", "ጥንት", "ቅዱስ", "ፋሲካ", "ገና",
      "ዐርፋ", "ወቅት", "ወራት", "ቀናት", "ይጾማሉ", "ጾሙ", "ዕድሜ", "አብያተ", "ክርስቲያናት", "መስጊዶች",
      // goal and section labels
      "ዓረፍተ", "አረፍተ", "ነገርን", "ከስም", "ማያያዝ", "መግለጽ", "የተናገረውን", "መድገም", "በመጠቀም",
      "የተደረገውን", "ሐሳቤን", "መስጠት", "መናገር", "መወያየት",
      // bare prefixes quoted inside the explanations
      "የሚ", "የማይ", "ተ", "እንደሚ", "የ", "ብሎ",
      // the rest of the ተ- verb group as PDF Lesson 5 prints it, plus the stems named in the tables
      "ተካፈለ", "ተሻገረ", "ተከተለ", "ተጠቀመ", "ሠራ", "ሆነ", "ቀመጠ", "ተነገረ", "አልተጻፈም",
      // ordinary verb forms in the exercises, the story and the readings
      "በሙሉ", "እመጣለሁ", "አልመጣም", "ስጪኝ", "ይጠጣሉ", "ትልልቅ", "ክርስትና", "እስልምና", "ይጠራል", "አፍሪካውያን",
      "ይመስላል", "አምናለሁ", "አዳምጣለሁ", "አያለሁ", "አነብባለሁ", "አልሰማሁም", "ታምኛለሽ", "አላውቅም", "ደግሞ",
      "አንብበሻል", "አላነበብኩም", "ንገሪኝ", "አበቃ", "አልስማማም", "እንደሚራዘም", "አላነበበችም", "ቀጠሉ", "ይነገራል",
      "የተለመደ", "ጥንቃቄ", "ያስፈልጋል", "ቁመቱ", "ንግግር", "ቢጻፍም", "የለውም", "እጠብቃለሁ", "በአክብሮት",
      "ተስማምተናል", "ተስማምተን", "መነጋገራቸውን", "ለመነጋገር", "ሰውዬው", "ጓደኛዬ", "አነበብኩት", "ተገኘ",
      // the causative አ- / አስ- (grammar point 5)
      "አስሄደ", "አስጻፈ", "አስመጣ", "አሠራ", "አሳየ", "አበላ", "አፈላ", "አወጣ", "አጠፋ", "አስቀመጠ",
      "ፈላ", "ወጣ", "ጠፋ", "በላ", "አየ", "ቀመጠ", "ሠራ", "ጻፈ", "መጣ", "ሄደ",
      "አፈላች", "አጠፋሁ", "አሳየኝ", "አስቀመጥኩ", "መብራቱን", "መብራት", "ደብዳቤውን", "ደብዳቤ",
      "ጸሐፊው", "ጸሐፊ", "መጽሐፉን", "ጠረጴዛ", "ሥር", "አስ", "አ"
    ],
    sections: {}
  };

  // ================= VOCABULARY =================
  L.sections.vocabulary = {
    deck: deckOf("vocabulary"),
    practice: [
      { id: "l11-vocab-p1", type: "oddOneOut", prompt: "Three of these are places you find news. Which one is not?", options: ["ጋዜጣ", "ራድዮ", "ቴሌቪዥን", "ሕግ"], answer: 3, explanation: "ሕግ is a law. The other three carry news.", source: "original" },
      { id: "l11-vocab-p2", type: "oddOneOut", prompt: "Which one is not part of government?", options: ["ጠቅላይ ሚኒስትር", "ፕሬዚዳንት", "ጋዜጠኛ", "ሕግ"], answer: 2, explanation: "ጋዜጠኛ is a journalist, not part of government.", source: "original" },
      { id: "l11-vocab-p3", type: "oddOneOut", prompt: "Which one is the opposite of the others?", options: ["ጦርነት", "ክርክር", "ችግር", "ስምምነት"], answer: 3, explanation: "ስምምነት is agreement; the other three are conflict.", source: "original" },
      { id: "l11-vocab-p4", type: "matching", prompt: "Match the word with its English meaning.", pairs: [{ left: "መንግሥት", right: "government" }, { left: "ሕዝብ", right: "the people" }, { left: "ምርጫ", right: "election" }, { left: "ሕግ", right: "law" }, { left: "ስብሰባ", right: "meeting" }, { left: "ጦርነት", right: "war" }, { left: "ስምምነት", right: "agreement" }, { left: "ፖለቲካ", right: "politics" }], explanation: "ሕዝብ is one of the words on your own fidel reading sheet, in Verbs.docx.", source: "VB line 224; FSI Vol. 1" },
      { id: "l11-vocab-p5", type: "matching", prompt: "Match the news word with its meaning.", pairs: [{ left: "ዜና", right: "news" }, { left: "ጋዜጣ", right: "newspaper" }, { left: "ጋዜጠኛ", right: "journalist" }, { left: "ዘገባ", right: "report" }, { left: "ጽሑፍ", right: "article" }, { left: "ገጽ", right: "page" }], explanation: "ጋዜጣ is also on your fidel reading sheet.", source: "VB line 219; FSI Vol. 1" },
      { id: "l11-vocab-p6", type: "fillDialogue", prompt: "Complete the conversation about the morning news.", lines: [{ speaker: "ማርታ", text: "ዛሬ ___ አዳመጥሽ?" }, { speaker: "ሽፍን", text: "አዎ። ስለ ___ ተናገሩ።" }, { speaker: "ማርታ", text: "በ___ ላይ ምን ተጻፈ?" }, { speaker: "ሽፍን", text: "ረጅም ___ አለ። አነበብኩት።" }, { speaker: "ማርታ", text: "___ሽ ምንድን ነው?" }], bank: ["ዜና", "ምርጫ", "ጋዜጣ", "ጽሑፍ", "ሐሳብ"], answer: ["ዜና", "ምርጫ", "ጋዜጣ", "ጽሑፍ", "ሐሳብ"], explanation: "News, election, newspaper, article, opinion.", source: "original" },
      { id: "l11-vocab-p7", type: "fillBlanks", prompt: "Fill in the word.", text: "The people voted: ___ መረጠ። · The law is for everyone: ___ ለሁሉም ነው። · War is bad: ___ መጥፎ ነው።", answer: ["ሕዝቡ", "ሕጉ", "ጦርነት"], explanation: "The definite -ኡ on ሕዝብ and ሕግ.", source: "FSI Vol. 1" },
      { id: "l11-vocab-p8", type: "type", prompt: "Write in Amharic: “I read the newspaper.”", answer: "ጋዜጣ አነበብኩ።", accept: ["ጋዜጣ አነበብኩ", "ጋዜጣውን አነበብኩ።"], answerTr: "gazieta anebbebku", explanation: "ጋዜጣ plus the first person perfect of አነበበ.", source: "VB line 219; FSI Vol. 1" },
      { id: "l11-vocab-p9", type: "type", mode: "en", prompt: "What does ምርጫው ነገ ነው። mean?", answer: "the election is tomorrow", accept: ["the election is tomorrow", "the vote is tomorrow"], explanation: "ምርጫ is built on መረጠ, to choose.", source: "FSI Vol. 1" },
      { id: "l11-vocab-p10", type: "open", prompt: "Write five sentences about where you get your news and what it was about this week.", modelAnswer: "ጠዋት ራድዮ አዳምጣለሁ።\nማታ ቴሌቪዥን አያለሁ።\nጋዜጣ በሳምንት አንድ ጊዜ አነብባለሁ።\nዛሬ ስለ ምርጫው ተናገሩ።\nረጅም ዘገባ ነበር።", modelAnswerEn: "In the morning I listen to the radio. In the evening I watch television. I read a newspaper once a week. Today they talked about the election. It was a long report.", checklist: ["Five sentences", "At least three of this section's words", "Say what the news was about"], source: "original" }
    ],
    communication: [
      { id: "l11-vocab-c1", type: "rolePlay", prompt: "Role-play: Ato Getachew asks you about the morning news.", partnerName: "ጌታቸው", meName: "ሽፍን", start: "start",
        nodes: {
          start: { partner: "ሽፍን! ዛሬ ዜና አዳመጥሽ?", partnerEn: "Shifin! Did you listen to the news today?", choices: [{ text: "አዎ፤ ራድዮ አዳመጥኩ።", en: "Yes, I listened to the radio.", next: "n1" }, { text: "አልሰማሁም። ጋዜጣ ብቻ አነበብኩ።", en: "I did not hear it. I only read the newspaper.", next: "n1" }] },
          n1: { partner: "ስለ ምን ተናገሩ?", partnerEn: "What did they talk about?", choices: [{ text: "ስለ ምርጫው ተናገሩ።", en: "They talked about the election.", next: "n2" }, { text: "ስለ አንድ ትልቅ ስብሰባ ተናገሩ።", en: "They talked about a big meeting.", next: "n2" }] },
          n2: { partner: "ጠቅላይ ሚኒስትሩ ምን አለ?", partnerEn: "What did the prime minister say?", choices: [{ text: "እንደሚመጣ ተናገረ።", en: "He said that he would come.", next: "n3" }, { text: "ስምምነት እንደተፈረመ አስታወቀ።", en: "He announced that an agreement had been signed.", next: "n3" }] },
          n3: { partner: "እውነት ነው ብለሽ ታምኛለሽ?", partnerEn: "Do you believe it is true?", choices: [{ text: "አዎ፤ ማስረጃ አለ።", en: "Yes, there is evidence.", next: "n4" }, { text: "አላውቅም። ማስረጃ የለም።", en: "I do not know. There is no evidence.", next: "n4" }] },
          n4: { partner: "ጋዜጣው ደግሞ ሌላ ነገር ዘገበ። አንብበሻል?", partnerEn: "The newspaper, though, reported something else. Have you read it?", typed: true, model: "ገና አላነበብኩም። የት ገጽ ላይ ነው?", next: "end" },
          end: { partner: "በመጀመሪያው ገጽ ላይ ነው። አንብቢና ሐሳብሽን ንገሪኝ።", partnerEn: "It is on the first page. Read it and tell me your opinion.", end: true, note: "Run it again and take the other branch." }
        }, source: "original; FSI Vol. 1" },
      { id: "l11-vocab-c2", type: "open", prompt: "Write-it: a five-line news bulletin of your own. Use ተናገረ, አስታወቀ, ዘገበ and one number.", modelAnswer: "ጤና ይስጥልኝ። ዜናውን እንጀምር።\nጠቅላይ ሚኒስትሩ ዛሬ ተናገረ።\nምርጫው በሦስት ወር ውስጥ እንደሚሆን አስታወቀ።\nጋዜጣው ደግሞ ሌላ ነገር ዘገበ።\nዜናው አበቃ። አመሰግናለሁ።", modelAnswerEn: "Hello. Let us begin the news. The prime minister spoke today. He announced that the election will be within three months. The newspaper, however, reported something else. The news is over. Thank you.", checklist: ["Five lines", "ተናገረ, አስታወቀ and ዘገበ all used", "At least one number"], source: "original" },
      { id: "l11-vocab-c3", type: "tutorCard", title: "The news, in your own words", task: "Speaking preparation for a teacher or friend. Part 1: describe where you get news and how often, in five sentences. Part 2: summarise one real story in four sentences, using ተናገረ, አስታወቀ or ዘገበ at least twice. Part 3: your partner disagrees with your summary. Defend it with ማስረጃ አለ or concede with ትክክል ነሽ.", phrases: [{ am: "ዛሬ ዜና አዳመጥሽ?", en: "Did you listen to the news today?" }, { am: "ስለ ምን ተናገሩ?", en: "What did they talk about?" }, { am: "ጠቅላይ ሚኒስትሩ … ብሎ ተናገረ።", en: "The prime minister said that…" }, { am: "ጋዜጣው … እንደሆነ ዘገበ።", en: "The newspaper reported that…" }, { am: "እውነት ነው ብለሽ ታምኛለሽ?", en: "Do you believe it is true?" }, { am: "ማስረጃ አለ። / ማስረጃ የለም።", en: "There is evidence. / There is no evidence." }, { am: "ትክክል ነሽ። / አልስማማም።", en: "You are right. / I do not agree." }], modelAnswers: [{ am: "ጠዋት ራድዮ አዳምጣለሁ። ማታ ቴሌቪዥን አያለሁ። ጋዜጣ በሳምንት አንድ ጊዜ አነብባለሁ።", en: "In the morning I listen to the radio. In the evening I watch television. I read a newspaper once a week." }, { am: "ጠቅላይ ሚኒስትሩ ትላንት ተናገረ። ምርጫው እንደሚራዘም አስታወቀ። ጋዜጣው ደግሞ ሌላ ነገር ዘገበ። ማስረጃ ግን የለም።", en: "The prime minister spoke yesterday. He announced that the election would be postponed. The newspaper reported something else. But there is no evidence." }], source: "original" }
    ],
    canDo: { id: "l11-vocab-cando", type: "canDo", source: "original", statement: { am: "ስለ መንግሥት እና ስለ ዜና መናገር እችላለሁ።", en: "I can talk about government and the news." }, task: { type: "type", prompt: "Prove it: write “I listened to the news about the election.”", answer: "ስለ ምርጫው ዜና አዳመጥኩ።", accept: ["ስለ ምርጫው ዜና አዳመጥኩ", "የምርጫውን ዜና አዳመጥኩ።"], answerTr: "sile mirchaw ziena adammetku", explanation: "ስለ takes the topic; ዜና is the object.", source: "FSI Vol. 1" } }
  };

  // ================= STORY =================
  L.sections.story = {
    deck: deckOf("story"),
    episode: {
      title: { am: "ዜና እና ክርክር", en: "A bulletin and an argument" },
      previously: "Shifin has been in Addis Ababa for over a year now and follows the news well enough to argue about it. Ato Getachew reads two newspapers every morning. Martha thinks he believes too much of what he reads.",
      cast: ["ሽፍን", "ጌታቸው", "ማርታ"],
      lines: [
        { speaker: "", am: "እሑድ ጠዋት ነው። ጌታቸው ራድዮ ከፈተ። ሽፍን እና ማርታ ቡና ይጠጣሉ።", en: "It is Sunday morning. Getachew turned on the radio. Shifin and Martha are drinking coffee." },
        { speaker: "ራድዮ", am: "ጤና ይስጥልኝ። ዜናውን እንጀምር።", en: "Hello. Let us begin the news." },
        { speaker: "ራድዮ", am: "ጠቅላይ ሚኒስትሩ ትላንት በአዲስ አበባ ተናገረ።", en: "The prime minister spoke yesterday in Addis Ababa." },
        { speaker: "ራድዮ", am: "ምርጫው በሦስት ወር ውስጥ እንደሚሆን አስታወቀ።", en: "He announced that the election will be within three months." },
        { speaker: "ራድዮ", am: "በተጨማሪ አዲስ ሕግ እንደተጻፈ ገለጸ።", en: "In addition he stated that a new law has been written." },
        { speaker: "ራድዮ", am: "በአዲስ አበባ ትልቅ ስብሰባ ተደረገ። የአፍሪካ መሪዎች ተገኙ።", en: "A large meeting was held in Addis Ababa. African leaders attended." },
        { speaker: "ራድዮ", am: "በቦሌ የተሠራው አዲስ ትምህርት ቤት ትላንት ተከፈተ።", en: "The new school that was built in Bole was opened yesterday." },
        { speaker: "ራድዮ", am: "የአየር ሁኔታ፦ ዛሬ ከሰዓት በኋላ ዝናብ ይኖራል።", en: "The weather: there will be rain this afternoon." },
        { speaker: "ጌታቸው", am: "ሰማችሁ? ምርጫው በሦስት ወር ውስጥ ነው።", en: "Did you hear? The election is within three months." },
        { speaker: "ሽፍን", am: "ዝናብም ይኖራል አሉ። ጃንጥላ ልውሰድ።", en: "They said there will be rain too. Let me take an umbrella." },
        { speaker: "ማርታ", am: "የአየር ሁኔታውን አምናለሁ። ፖለቲካውን ግን አላምንም።", en: "I believe the weather. But I do not believe the politics." },
        { speaker: "ማርታ", am: "አባዬ፣ ይህን ትላንትም ተናግረዋል። ግን ምንም አልሆነም።", en: "Dad, they said this yesterday too. But nothing happened." },
        { speaker: "ጌታቸው", am: "ዛሬ ግን ጠቅላይ ሚኒስትሩ ራሱ ተናገረ።", en: "But today the prime minister himself spoke." },
        { speaker: "ሽፍን", am: "ይቅርታ፣ አልገባኝም። “በሦስት ወር ውስጥ” ምን ማለት ነው?", en: "Sorry, I did not understand. What does “within three months” mean?" },
        { speaker: "ማርታ", am: "ከሦስት ወር በፊት ማለት ነው። ግን የሚያምን ሰው የለም።", en: "It means before three months. But there is nobody who believes it." },
        { speaker: "ጌታቸው", am: "ማርታ! በጋዜጣ ላይ የተጻፈው ሁሉ ውሸት አይደለም።", en: "Martha! Not everything that is written in the newspaper is false." },
        { speaker: "ማርታ", am: "ውሸት ነው አላልኩም። ማስረጃ የለም ነው ያልኩት።", en: "I did not say it is false. What I said is that there is no evidence." },
        { speaker: "", am: "ጌታቸው ጋዜጣውን አነሣ። የመጀመሪያውን ገጽ አሳያቸው።", en: "Getachew picked up the newspaper. He showed them the first page." },
        { speaker: "ጌታቸው", am: "ይህን ጽሑፍ አንብቡ። የጻፈው ጋዜጠኛ ጥሩ ሰው ነው።", en: "Read this article. The journalist who wrote it is a good man." },
        { speaker: "ሽፍን", am: "ምን ብሎ ጻፈ?", en: "What did he write?" },
        { speaker: "ጌታቸው", am: "ስምምነቱ ባለፈው ሳምንት እንደተፈረመ ጽፏል።", en: "He wrote that the agreement was signed last week." },
        { speaker: "ማርታ", am: "የትኛው ስምምነት? ስሙ የተባለው የት ነው?", en: "Which agreement? Where is the name that was mentioned?" },
        { speaker: "ጌታቸው", am: "እዚህ ላይ ነው። አንብቢ።", en: "It is here. Read it." },
        { speaker: "", am: "ማርታ ጽሑፉን አነበበች። ዝም አለች።", en: "Martha read the article. She went quiet." },
        { speaker: "ማርታ", am: "እሺ አባዬ፤ ትክክል ነህ። ስሙ ተጽፏል።", en: "All right Dad; you are right. The name is written." },
        { speaker: "ጌታቸው", am: "አየሽ? ሁሉም ጋዜጣ አንድ አይደለም።", en: "You see? Not all newspapers are the same." },
        { speaker: "ሽፍን", am: "እኔ ግን አንድ ነገር አልገባኝም።", en: "But there is one thing I do not understand." },
        { speaker: "ጌታቸው", am: "ምንድን ነው?", en: "What is it?" },
        { speaker: "ሽፍን", am: "“ተፈረመ” ማለት ማን እንደፈረመ አይነግረንም።", en: "“It was signed” does not tell us who signed it." },
        { speaker: "ጌታቸው", am: "ትክክል ነሽ! ያ የተ- ሥራ ነው። ማን እንደሠራው አይናገርም።", en: "You are right! That is what ተ- does. It does not say who did it." },
        { speaker: "ማርታ", am: "ስለዚህ ጋዜጠኞች ተ- ይወዳሉ። ስም መጻፍ አይፈልጉም።", en: "That is why journalists like ተ-. They do not want to write names." },
        { speaker: "ጌታቸው", am: "ማርታ! በቃሽ።", en: "Martha! That's enough from you." },
        { speaker: "ሽፍን", am: "ሌላ ጥያቄ አለኝ። “እንደሚባለው” ምን ማለት ነው?", en: "I have another question. What does “እንደሚባለው” mean?" },
        { speaker: "ማርታ", am: "“ሰዎች ይላሉ” ማለት ነው። ማን እንደሚል ግን አይናገርም።", en: "It means “people say”. But it does not say who says it." },
        { speaker: "ሽፍን", am: "ስለዚህ እሱም ተ- ይመስላል።", en: "So that is like ተ- as well." },
        { speaker: "ጌታቸው", am: "ትክክል። ጋዜጠኞች ሁለቱንም ይጠቀማሉ።", en: "Correct. Journalists use both of them." },
        { speaker: "ማርታ", am: "አየህ አባዬ? ሽፍን በአንድ ወር ተማረች።", en: "You see, Dad? Shifin learned it in one month." },
        { speaker: "ጌታቸው", am: "ሽፍን ጥሩ ተማሪ ናት። አንቺም ጥሩ አስተማሪ ነሽ።", en: "Shifin is a good student. And you are a good teacher." },
        { speaker: "ማርታ", am: "አሁን ተስማማን! ይህ በዓመት አንድ ጊዜ ብቻ ይሆናል።", en: "Now we agree! This happens only once a year." },
        { speaker: "ጌታቸው", am: "ነገር ግን ቡናሽ ቀዘቀዘ። ሌላ አፍዪ።", en: "However, your coffee has gone cold. Make another." },
        { speaker: "ማርታ", am: "አየሽ ሽፍን? ሁልጊዜ የመጨረሻውን ቃል ይፈልጋል።", en: "You see, Shifin? He always wants the last word." },
        { speaker: "", am: "ራድዮው ቀጠለ። የስፖርት ዜና ጀመረ።", en: "The radio went on. The sports news began." },
        { speaker: "ራድዮ", am: "ትላንት በአዲስ አበባ የተደረገው ጨዋታ አለቀ።", en: "The match that was held yesterday in Addis Ababa has finished." },
        { speaker: "ጌታቸው", am: "ዝም በሉ! ይህ አስፈላጊ ነው።", en: "Be quiet! This is important." },
        { speaker: "ማርታ", am: "አየሽ ሽፍን? ስለ ፖለቲካ ይከራከራል፤ ስለ ስፖርት ግን ዝም በሉ ይላል።", en: "You see, Shifin? He argues about politics, but about sport he says be quiet." },
        { speaker: "", am: "ሽፍን ሳቀች። ጌታቸው ግን አልሰማም። ዜናውን ያዳምጣል።", en: "Shifin laughed. But Getachew did not hear. He is listening to the news." },
        { speaker: "", am: "ሦስቱም ሳቁ። ሽፍን ሌላ ቡና ጠየቀች።", en: "All three laughed. Shifin asked for another coffee." },
        { speaker: "ሽፍን", am: "ስለ ፖለቲካ ሳይሆን ስለ ቡና እንነጋገር።", en: "Let's talk about coffee rather than politics." },
        { speaker: "ማርታ", am: "ይህን ሐሳብ እደግፋለሁ!", en: "I support that idea!" },
        { speaker: "ጌታቸው", am: "እኔም እስማማለሁ። ቡና ሁልጊዜ እውነት ነው።", en: "I agree too. Coffee is always true." }
      ],
      glossary: { "እንጀምር": "let us begin", "ሰማችሁ": "did you (pl.) hear?", "አባዬ": "Dad (my father)", "ተናግረዋል": "they have said (polite)", "አልሆነም": "it did not happen", "ራሱ": "himself", "አልገባኝም": "I did not understand", "በፊት": "before", "የሚያምን": "who believes", "አላልኩም": "I did not say", "ያልኩት": "what I said", "አነሣ": "he picked up", "የመጀመሪያውን": "the first (as object)", "አሳያቸው": "he showed them", "አንብቡ": "read! (to more than one)", "አንብቢ": "read! (to a woman)", "የጻፈው": "who wrote it", "ብሎ": "saying", "ስምምነቱ": "the agreement", "ባለፈው": "last, in the past", "ተፈረመ": "it was signed", "እንደተፈረመ": "that it was signed", "ጽፏል": "he has written", "የትኛው": "which", "ስሙ": "the name, his name", "የተባለው": "which was mentioned", "ተጽፏል": "it has been written", "ዝም": "silent", "አየሽ": "you see? (to a woman)", "እንደፈረመ": "that he signed", "አይነግረንም": "it does not tell us", "እንደሠራው": "who did it", "አይናገርም": "it does not say", "ጋዜጠኞች": "journalists", "ይወዳሉ": "they like", "አይፈልጉም": "they do not want", "በቃሽ": "that's enough from you (to a woman)", "ሦስቱም": "all three of them", "ሳቁ": "they laughed", "ሳይሆን": "rather than, instead of", "እንነጋገር": "let us talk", "እደግፋለሁ": "I support", "እስማማለሁ": "I agree", "ሁልጊዜ": "always", "ጥያቄ": "question", "ይላሉ": "they say", "እንደሚል": "who says it", "ይመስላል": "it seems, it is like", "እሱም": "that one too", "ሁለቱንም": "both of them", "ይጠቀማሉ": "they use", "አየህ": "you see? (to a man)", "ተማረች": "she learned", "ተማሪ": "student", "አስተማሪ": "teacher", "ተስማማን": "we agreed", "ራድዮው": "the radio", "ቀጠለ": "it continued", "ስፖርት": "sport", "የተደረገው": "which was held", "ጨዋታ": "match, game", "አለቀ": "it finished", "ዝም በሉ": "be quiet! (to more than one)", "ይከራከራል": "he argues", "ይላል": "he says", "ሳቀች": "she laughed", "አልሰማም": "he did not hear", "ያዳምጣል": "he is listening to", "ተገኙ": "they attended, they were present", "የተሠራው": "which was built", "የአየር ሁኔታ": "the weather", "የአየር ሁኔታውን": "the weather (as object)", "ዝናብ": "rain", "ዝናብም": "rain too", "ይኖራል": "there will be", "አሉ": "they said", "ጃንጥላ": "umbrella", "ልውሰድ": "let me take", "አምናለሁ": "I believe", "አላምንም": "I do not believe", "ፖለቲካውን": "the politics (as object)", "መሪዎች": "leaders", "ይሆናል": "it happens, it will be", "ቡናሽ": "your coffee", "ቀዘቀዘ": "it went cold", "አፍዪ": "make (coffee)! (to a woman)", "የመጨረሻውን": "the last (as object)", "ቃል": "word", "ይፈልጋል": "he wants" },
      newWords: ids("ተባለ", "ተጻፈ", "ጋዜጠኛ", "ማስረጃ", "ትክክል")
    },
    expressions: [
      { group: "Opening the news", am: "ጤና ይስጥልኝ። ዜናውን እንጀምር።", en: "Hello. Let us begin the news." },
      { group: "Reporting what was said", am: "ምርጫው በሦስት ወር ውስጥ እንደሚሆን አስታወቀ።", en: "He announced that the election will be within three months." },
      { group: "Reporting what was said", am: "ስምምነቱ እንደተፈረመ ጽፏል።", en: "He wrote that the agreement was signed." },
      { group: "Reporting what was said", am: "ምን ብሎ ጻፈ?", en: "What did he write? (literally: saying what did he write?)" },
      { group: "Doubting it", am: "ማስረጃ የለም።", en: "There is no evidence." },
      { group: "Doubting it", am: "የሚያምን ሰው የለም።", en: "There is nobody who believes it." },
      { group: "Conceding", am: "ትክክል ነህ። / ትክክል ነሽ።", en: "You are right." },
      { group: "Agreeing and supporting", am: "ይህን ሐሳብ እደግፋለሁ።", en: "I support that idea." },
      { group: "Agreeing and supporting", am: "እኔም እስማማለሁ።", en: "I agree too." },
      { group: "Changing the subject", am: "ስለ ፖለቲካ ሳይሆን ስለ ቡና እንነጋገር።", en: "Let's talk about coffee rather than politics." }
    ],
    comprehension: [
      { id: "l11-story-q1", type: "whoSaid", prompt: "Who said it?", line: "ውሸት ነው አላልኩም። ማስረጃ የለም ነው ያልኩት።", options: ["ጌታቸው", "ማርታ", "ሽፍን"], answer: 1, explanation: "Martha, drawing the distinction between false and unproven.", source: "original" },
      { id: "l11-story-q2", type: "whoSaid", prompt: "Who said it?", line: "“ተፈረመ” ማለት ማን እንደፈረመ አይነግረንም።", options: ["ማርታ", "ሽፍን", "ጌታቸው"], answer: 1, explanation: "Shifin, noticing what the ተ- passive leaves out.", source: "original" },
      { id: "l11-story-q3", type: "trueFalse", prompt: "True or false?", statement: "ጌታቸው ራድዮ ከፈተ።", answer: true, explanation: "The episode opens with him turning on the radio.", source: "original" },
      { id: "l11-story-q4", type: "trueFalse", prompt: "True or false?", statement: "ማርታ ጽሑፉን አላነበበችም።", answer: false, correction: "ማርታ ጽሑፉን አነበበች።", explanation: "She read it, then went quiet and conceded.", source: "original" },
      { id: "l11-story-q5", type: "trueFalse", prompt: "True or false?", statement: "ሦስቱም ስለ ፖለቲካ መነጋገራቸውን ቀጠሉ።", answer: false, correction: "ስለ ቡና ለመነጋገር ተስማሙ።", explanation: "Shifin changed the subject and both agreed.", source: "original" },
      { id: "l11-story-q6", type: "mcq", prompt: "What did the prime minister announce?", options: ["that a war had ended", "that the election will be within three months", "that a newspaper had closed", "that he was resigning"], answer: 1, explanation: "ምርጫው በሦስት ወር ውስጥ እንደሚሆን አስታወቀ።", source: "original" },
      { id: "l11-story-q7", type: "mcq", prompt: "Why does Martha say journalists like the ተ- form?", options: ["It is shorter.", "It lets them avoid naming who did the thing.", "It is more polite.", "It is easier to spell."], answer: 1, explanation: "ተፈረመ says it was signed without saying by whom.", source: "original" },
      { id: "l11-story-q8", type: "mcq", prompt: "What finally convinced Martha?", options: ["her father raised his voice", "the radio repeated it", "the article named the agreement", "Shifin agreed with him"], answer: 2, explanation: "ስሙ ተጽፏል — the name was written there.", source: "original" },
      { id: "l11-story-q9", type: "order", prompt: "Put the morning in order.", items: ["ጌታቸው ራድዮ ከፈተ።", "ጠቅላይ ሚኒስትሩ እንደተናገረ ዘገቡ።", "ማርታ ማስረጃ የለም አለች።", "ጌታቸው ጋዜጣውን አሳያቸው።", "ማርታ ጽሑፉን አነበበች።", "ስለ ቡና ለመነጋገር ተስማሙ።"], explanation: "Radio, report, doubt, newspaper, reading, truce.", source: "original" }
    ],
    expansion: [
      { id: "l11-story-x1", type: "open", prompt: "Predict: the election happens. Write three sentences about what the radio says the next morning.", modelAnswer: "ራድዮ፦ “ምርጫው ትላንት ተደረገ። ውጤቱ ዛሬ ይነገራል። ሕዝቡ ብዙ መረጠ።”", modelAnswerEn: "The radio says: “The election was held yesterday. The result will be announced today. Many people voted.”", checklist: ["Three sentences", "At least one ተ- passive", "At least one word from this section"], source: "original" },
      { id: "l11-story-x2", type: "open", prompt: "Your opinion: Martha says “I did not say it is false; I said there is no evidence.” Is that a fair distinction? One or two sentences.", modelAnswer: "ትክክል ናት። ውሸት እና ማስረጃ የሌለው ነገር አንድ አይደሉም።", modelAnswerEn: "She is right. Something false and something unproven are not the same thing.", checklist: ["Gave an opinion", "Gave one reason"], source: "original" },
      { id: "l11-story-x3", type: "info", prompt: "A note on talking politics", am: "በኢትዮጵያ ስለ ፖለቲካ መነጋገር የተለመደ ነው። ግን ጥንቃቄ ያስፈልጋል።", en: "Ethiopians talk about politics constantly and with real skill, and a foreigner who follows the news will be included in that conversation rather than shielded from it. Two things are worth knowing. First, the arguments are often sharper than the relationships: people who disagree loudly at a table on Sunday will share a meal on Monday, and heat is not hostility. Second, Ethiopia's politics is genuinely difficult, with live disputes over region, language and history, and a foreigner's confident verdict on any of it lands badly. Listening, asking, and saying አላውቅም when you do not know will get you much further than an opinion. If the room goes quiet, that is a signal; follow Shifin's example and ask about coffee. Sources: original, written for this course from the conventions described in Cultural Atlas, Ethiopian culture (SBS).", source: "original; Cultural Atlas (SBS)" }
    ],
    canDo: { id: "l11-story-cando", type: "canDo", source: "original", statement: { am: "አንድ ሰው የተናገረውን መድገም እችላለሁ።", en: "I can report what someone said." }, task: { type: "type", prompt: "Prove it: write “He said that he would come.”", answer: "እንደሚመጣ ተናገረ።", accept: ["እንደሚመጣ ተናገረ", "“እመጣለሁ” ብሎ ተናገረ።", "እንደሚመጣ አለ።"], answerTr: "indemimeta tenaggere", explanation: "እንደ- plus the imperfect reports what was said.", source: "FSI Vol. 1" } }
  };

  // ================= CULTURE =================
  L.sections.culture = {
    deck: deckOf("culture"),
    reading: {
      title: { am: "ሃይማኖት በሕዝብ ሕይወት", en: "Faith in public life" },
      paragraphs: [
        { am: "በኢትዮጵያ ሁለት ትልልቅ ሃይማኖቶች ጎን ለጎን ይኖራሉ፦ ክርስትና እና እስልምና።", en: "Ethiopia is not a country where religion is a private matter. In the 2007 census, 43.5 per cent of the population described themselves as Ethiopian Orthodox, 33.9 per cent as Muslim and 18.6 per cent as Protestant, with smaller numbers of Catholics and followers of traditional beliefs. Those proportions vary enormously by region, and the two largest communities have lived beside each other for a very long time." },
        { am: "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተክርስቲያን ጥንታዊ ናት። ብዙ የጾም ቀናት አሏት።", en: "The Ethiopian Orthodox Tewahedo Church is one of the oldest Christian institutions anywhere, and its calendar shapes the year. Devout members fast for a substantial part of it, and during a fast no animal products are eaten, which is why Ethiopian restaurants can produce an entire vegan menu without being asked. The two great public feasts are **ጥምቀት**, Timkat, the celebration of Christ's baptism in January, when the tabot is carried out of the church in procession, and **መስቀል**, Meskel, in September." },
        { am: "እስልምና ወደ ኢትዮጵያ የመጣው በጣም ቀደም ብሎ ነው።", en: "Islam reached Ethiopia earlier than it reached almost anywhere else. In about 615, a group of the Prophet Muhammad's followers fleeing persecution in Mecca were given refuge by the Christian king of Aksum, who refused to hand them back. This is the First Hijra, and the village of **ነጃሺ**, Negash, in Tigray holds the tombs of some of those companions and a mosque that is among the oldest in Africa. Ethiopian Muslims often call it a second Mecca. Ramadan and the Eids are public occasions, and in mixed neighbourhoods people visit each other's feasts." },
        { am: "ስለዚህ የበዓል ቀናት ለሁሉም ናቸው። ጎረቤት ጎረቤቱን ይጠራል።", en: "The practical consequence for a visitor is that the calendar is fuller than you expect and that religion comes up in ordinary conversation without any implication that you are being recruited. Being asked what your faith is, early on, is a question of the same order as being asked where your family is from." }
      ]
    },
    profile: {
      title: { am: "አዲስ አበባ እና የአፍሪካ ኅብረት", en: "Addis Ababa and the African Union" },
      paragraphs: [
        { am: "የአፍሪካ ኅብረት ዋና ጽሕፈት ቤት በአዲስ አበባ ነው። አፍሪካውያን መሪዎች እዚህ ይሰበሰባሉ።", en: "Addis Ababa is often called the political capital of Africa, and the description is literal. The Organisation of African Unity was founded there in 1963, its successor the African Union kept the city as its seat, and the United Nations Economic Commission for Africa has been headquartered there since the 1950s. Heads of state arrive twice a year for the AU summit, and the city carries more embassies than almost anywhere on the continent." },
        { am: "አዲሱ የጉባኤ አዳራሽ በ2012 ተመረቀ። በአዲስ አበባ ረጅሙ ሕንጻ ነው።", en: "The African Union Conference Center and Office Complex was inaugurated on 28 January 2012. It cost about 200 million dollars, was funded and built by China as a gift, and its tower stands 99.9 metres high, which made it the tallest building in Addis Ababa. It holds a main hall seating 2,500. The building is admired and argued over in roughly equal measure, and both the admiration and the argument are themselves a fair picture of the city's position: a place where the rest of the continent, and a good deal of the rest of the world, comes to negotiate." }
      ]
    },
    checks: [
      { id: "l11-cult-1", type: "mcq", prompt: "In the 2007 census, which was the largest religious group?", options: ["Muslim, 33.9 per cent", "Ethiopian Orthodox, 43.5 per cent", "Protestant, 18.6 per cent", "Catholic"], answer: 1, explanation: "Orthodox 43.5, Muslim 33.9, Protestant 18.6.", source: "reading" },
      { id: "l11-cult-2", type: "trueFalse", prompt: "True or false?", statement: "Islam arrived in Ethiopia only after it had spread through North Africa.", answer: false, correction: "It arrived in about 615, in the Prophet's own lifetime.", explanation: "The First Hijra brought refugees to the Christian king of Aksum.", source: "reading" },
      { id: "l11-cult-3", type: "mcq", prompt: "What is Negash?", options: ["a monastery in Lalibela", "a village in Tigray with one of Africa's oldest mosques", "the old name of Addis Ababa", "a fasting season"], answer: 1, explanation: "It holds the tombs of companions of the Prophet who were given refuge.", source: "reading" },
      { id: "l11-cult-4", type: "mcq", prompt: "Why can Ethiopian restaurants produce a full vegan menu so easily?", options: ["a government rule", "Orthodox fasting excludes animal products for much of the year", "a shortage of meat", "a recent fashion"], answer: 1, explanation: "The fasting calendar shapes everyday cooking.", source: "reading" },
      { id: "l11-cult-5", type: "matching", prompt: "Match each feast or season with what it is.", pairs: [{ left: "ጥምቀት", right: "Timkat, the baptism of Christ, in January" }, { left: "መስቀል", right: "Meskel, in September" }, { left: "ረመዳን", right: "the Muslim month of fasting" }, { left: "ጾም", right: "a fast, a fasting season" }, { left: "ጸሎት", right: "prayer" }], explanation: "ጥምቀት and መስቀል are both in your own PDF, in the Lesson 6 holiday list.", source: "PDF L6 p.15; reading" },
      { id: "l11-cult-6", type: "fillBlanks", prompt: "Complete the facts about the African Union.", text: "የአፍሪካ ኅብረት ዋና ጽሕፈት ቤት በ___ ነው። · አዲሱ አዳራሽ በ___ ተመረቀ። · ቁመቱ ___ ሜትር ነው።", answer: ["አዲስ አበባ", "2012", "99.9"], acceptEach: [[], [], ["99.9", "100", "ዘጠና ዘጠኝ"]], explanation: "Addis Ababa, 2012, 99.9 metres.", source: "profile" },
      { id: "l11-cult-7", type: "type", mode: "en", prompt: "Short answer: why is Addis Ababa called the political capital of Africa?", answer: "it is the seat of the African Union and hosts many international bodies", accept: ["the African Union is based there", "it hosts the AU and the UN Economic Commission for Africa", "the OAU was founded there and the AU is based there"], explanation: "The OAU was founded there in 1963 and the AU kept the seat.", source: "profile" },
      { id: "l11-cult-8", type: "open", prompt: "Opinion: the AU headquarters was funded and built by China as a gift. What do you make of that? Answer in English or simple Amharic.", modelAnswer: "ስጦታ ነው፤ ግን ስጦታ ሁልጊዜ ነጻ አይደለም።", modelAnswerEn: "A gift, but gifts are rarely free, and the fact that it is argued over in Addis is the interesting part.", checklist: ["Gave an opinion", "Gave one reason"], source: "original" }
    ],
    sources: [
      "Religion in Ethiopia – 2007 national census figures (Orthodox 43.5%, Muslim 33.9%, Protestant 18.6%, traditional 2.6%): https://en.wikipedia.org/wiki/Religion_in_Ethiopia",
      "2023 Report on International Religious Freedom: Ethiopia – US Department of State: https://www.state.gov/reports/2023-report-on-international-religious-freedom/ethiopia/",
      "Migration to Abyssinia (the First Hijra, about 615, to the Kingdom of Aksum): https://en.wikipedia.org/wiki/Migration_to_Abyssinia",
      "Negash (Al-Nejashi) Village: Sanctuary of the First Hijra – UNESCO World Heritage Centre tentative list: https://whc.unesco.org/en/tentativelists/7015/",
      "Al Nejashi Mosque – among the oldest mosques in Africa: https://en.wikipedia.org/wiki/Al_Nejashi_Mosque",
      "African Union Conference Center and Office Complex – inaugurated 28 January 2012, about 200 million dollars, funded by China, 99.9 m tall: https://en.wikipedia.org/wiki/African_Union_Conference_Center_and_Office_Complex",
      "Inauguration of the new African Union Conference Center – African Union press release, 28 January 2012: https://au.int/en/pressreleases/20120128/inauguration-new-african-union-conference-center-0",
      "This lesson is not in the learner's three files, which stop at Lesson 10. It covers “politics and religion” from the learner's own theme list. Apart from ዜና, ጋዜጣ, ሕዝብ, መስጊድ, ተናገረ, እንደ, አለ, ጥምቀት, መስቀል and አክሱም, every Amharic word and every grammatical form in it comes from FSI Amharic Basic Course and is tagged for checking with a teacher."
    ]
  };

  // ================= GRAMMAR =================
  L.sections.grammar = {
    deck: deckOf("grammar"),
    points: [
      {
        id: "l11-g1", title: { am: "የሚሠራ ሰው", en: "Relative clauses: the man who works here" },
        explanation: "English hangs a whole clause on a noun with **who**, **which** or **that**: *the man **who works here***, *the article **that I read***. Amharic has no such word. It puts **የ-** on the front of the verb and puts the whole thing **before** the noun.\n\n**የሚ- + imperfect** = who does, who will do\n\n**የሚ**ሠራ ሰው — a man who works\n**የሚ**መጣ ሰው — a man who is coming\n**የሚ**ሠሩ ሰዎች — people who work\n\n**የ- + perfect** = who did, which was\n\n**የ**ሠራ ሰው — a man who worked\n**የ**መጣ ሰው — the man who came\n**የ**ጻፈው ጋዜጠኛ — the journalist who wrote it\n\nNotice the word order. Amharic says **who-works man**, not **man who-works**. Everything that would follow “who” in English comes first:\n\nትላንት **የመጣው** ሰው — the man who came yesterday (literally: yesterday who-came the-man)\nበጋዜጣ ላይ **የተጻፈው** ጽሑፍ — the article that was written in the newspaper\n\n**Negative:** **የማይ-** for the imperfect, **ያል-** for the perfect.\n\n**የማይ**መጣ ሰው — a man who does not come\n\nWhen the relative clause is the object of your sentence, the definite **-ው** often lands on the end of it: **ያነበብኩት** ጽሑፍ, the article that I read.\n\nThis shape runs right through the episode: በጋዜጣ ላይ **የተጻፈው** ሁሉ ውሸት አይደለም። Not everything **that is written** in the newspaper is false.",
        table: { headers: ["Amharic", "Literally", "English"], rows: [["የሚሠራ ሰው", "who-works man", "a man who works"], ["የሠራ ሰው", "who-worked man", "a man who worked"], ["የማይሠራ ሰው", "who-not-works man", "a man who does not work"], ["ትላንት የመጣው ሰው", "yesterday who-came the-man", "the man who came yesterday"], ["የጻፈው ጋዜጠኛ", "who-wrote-it journalist", "the journalist who wrote it"], ["ያነበብኩት ጽሑፍ", "that-I-read article", "the article I read"], ["የተጻፈው ጽሑፍ", "which-was-written the-article", "the article that was written"], ["የምወደው መጽሐፍ", "that-I-love the-book", "the book I love"], ["የሌለው ሰው", "who-has-not man", "a man who has nothing"]] },
        examples: [
          { am: "በጋዜጣ ላይ የተጻፈው ሁሉ ውሸት አይደለም።", en: "Not everything written in the newspaper is false.", source: "original (from the episode)" },
          { am: "የሚያምን ሰው የለም።", en: "There is nobody who believes it.", source: "original (from the episode)" }
        ],
        manualRef: true,
        practice: [
          { id: "l11-g1-1", type: "mcq", prompt: "Where does the relative clause go?", options: ["after the noun, as in English", "before the noun", "at the end of the sentence", "it does not matter"], answer: 1, explanation: "Amharic says who-works man.", source: "FSI Vol. 1" },
          { id: "l11-g1-2", type: "mcq", prompt: "Which prefix makes a relative clause from the imperfect?", options: ["የ-", "የሚ-", "እንደ-", "ተ-"], answer: 1, explanation: "የሚሠራ, who works. የ- alone goes with the perfect.", source: "FSI Vol. 1" },
          { id: "l11-g1-3", type: "mcq", prompt: "የመጣው ሰው means…", options: ["the man is coming", "the man who came", "the man will come", "the man did not come"], answer: 1, explanation: "የ- plus the perfect, plus the definite -ው.", source: "FSI Vol. 1" },
          { id: "l11-g1-4", type: "fillBlanks", prompt: "Fill in the relative form.", text: "a man who works: ___ ሰው · a man who worked: ___ ሰው · a man who does not work: ___ ሰው", answer: ["የሚሠራ", "የሠራ", "የማይሠራ"], explanation: "የሚ- imperfect, የ- perfect, የማይ- negative imperfect.", source: "FSI Vol. 1" },
          { id: "l11-g1-5", type: "transform", prompt: "Join the two sentences with a relative clause.", from: "ሰው መጣ። ሰውዬው ጋዜጠኛ ነው።", instruction: "Say: the man who came is a journalist.", answer: "የመጣው ሰው ጋዜጠኛ ነው።", accept: ["የመጣው ሰው ጋዜጠኛ ነው"], answerTr: "yemettaw sew gazietegna new", explanation: "የ- plus the perfect, with the definite -ው.", source: "FSI Vol. 1" },
          { id: "l11-g1-6", type: "transform", prompt: "Join the two sentences with a relative clause.", from: "ጽሑፉን አነበብኩ። ጽሑፉ ረጅም ነው።", instruction: "Say: the article I read is long.", answer: "ያነበብኩት ጽሑፍ ረጅም ነው።", accept: ["ያነበብኩት ጽሑፍ ረጅም ነው"], answerTr: "yanebbebkut tsihuf rejim new", explanation: "የ- plus the first person perfect, plus -ት.", source: "FSI Vol. 1" },
          { id: "l11-g1-7", type: "type", prompt: "Write in Amharic: “the journalist who wrote the article”.", answer: "ጽሑፉን የጻፈው ጋዜጠኛ", accept: ["ጽሑፉን የጻፈው ጋዜጠኛ።", "የጻፈው ጋዜጠኛ"], answerTr: "tsihufun yetsafew gazietegna", explanation: "The object comes first, then the relative verb, then the noun.", source: "FSI Vol. 1" },
          { id: "l11-g1-8", type: "translate", direction: "am-en", prompt: "Translate into English.", from: "የሚያምን ሰው የለም።", answer: "There is nobody who believes it.", accept: ["there is nobody who believes it", "no one believes it", "There is no one who believes."], explanation: "የሚያምን is a relative clause standing in for a noun.", source: "original (from the episode)" },
          { id: "l11-g1-9", type: "open", prompt: "Write five sentences, each with a relative clause: two with የሚ-, two with የ-, one negative.", modelAnswer: "እዚህ የሚሠራ ሰው ጥሩ ነው።\nየሚመጣው ጋዜጠኛ ጓደኛዬ ነው።\nትላንት የመጣው ሰው ሄደ።\nያነበብኩት ጽሑፍ ረጅም ነበር።\nየማይሠራ ሰው የለም።", modelAnswerEn: "The man who works here is good. The journalist who is coming is my friend. The man who came yesterday left. The article I read was long. There is nobody who does not work.", checklist: ["Five sentences", "Two with የሚ-", "Two with የ-", "One negative with የማይ-", "The clause comes before the noun in every one"], source: "FSI Vol. 1" }
        ]
      },
      {
        id: "l11-g2", title: { am: "ተፈረመ", en: "The ተ- stem: it was signed" },
        explanation: "Lesson 5's verb list had a whole group beginning with **ተ-**: ተማረ, ተጫወተ, ተናገረ, ተቀመጠ, ተመለሰ. That prefix does two related jobs.\n\n**1. Passive.** It turns a verb round so that the thing done becomes the subject, and **the doer disappears**:\n\nጻፈ he wrote → **ተ**ጻፈ it was written\nከፈተ he opened → **ተ**ከፈተ it was opened\nሠራ he made → **ተ**ሠራ it was made\nመረጠ he chose → **ተ**መረጠ he was elected\nአለ he said → **ተ**ባለ it was said\n\nThis is what Shifin notices in the episode: **ተፈረመ** tells you the agreement was signed and carefully does not tell you who signed it. That is useful in a news report and useful when someone does not want to name a name.\n\n**2. Reflexive and reciprocal.** With some verbs ተ- means the action comes back on the doer, or that two people do it to each other:\n\nተቀመጠ he seated himself, he sat down\nተወያዩ they discussed it with each other\nተከራከሩ they argued with each other\nተስማሙ they agreed with each other\n\nWhich of the two a given verb means is a fact about that verb, not something you can work out. Learn each one with its meaning.\n\n**Negative:** the ordinary negative goes on top. **አል**ተጻፈ**ም** — it was not written.\n\nA note on honesty: the passive is the grammar of the news, and Martha's joke in the episode is a real observation about it. When you read ተባለ, “it was said”, the first question worth asking is **by whom**.",
        table: { headers: ["Plain verb", "ተ- form", "English", "Which job"], rows: [["ጻፈ he wrote", "ተጻፈ", "it was written", "passive"], ["ከፈተ he opened", "ተከፈተ", "it was opened", "passive"], ["ሠራ he made", "ተሠራ", "it was made, built", "passive"], ["መረጠ he chose", "ተመረጠ", "he was elected", "passive"], ["አለ he said", "ተባለ", "it was said", "passive"], ["አደረገ he did", "ተደረገ", "it was done, held", "passive"], ["ሰማ he heard", "ተሰማ", "it was heard", "passive"], ["ቀመጠ", "ተቀመጠ", "he sat down", "reflexive"], ["—", "ተወያዩ", "they discussed together", "reciprocal"], ["—", "ተከራከሩ", "they argued with each other", "reciprocal"], ["—", "ተስማሙ", "they agreed with each other", "reciprocal"]] },
        examples: [
          { am: "ተማረ፤ ተጫወተ፤ ተናገረ፤ ተካፈለ፤ ተሻገረ፤ ተቀመጠ፤ ተመለሰ፤ ተከተለ፤ ተጠቀመ", en: "The ተ- verb group, exactly as your PDF Lesson 5 lists it.", source: "PDF L5 p.10, group 7" },
          { am: "ስምምነቱ ባለፈው ሳምንት ተፈረመ።", en: "The agreement was signed last week.", source: "original (from the episode)" }
        ],
        manualRef: true,
        practice: [
          { id: "l11-g2-1", type: "mcq", prompt: "What does the passive ተ- leave out?", options: ["the time", "the place", "who did it", "the object"], answer: 2, explanation: "ተፈረመ says it was signed, not by whom.", source: "original (from the episode)" },
          { id: "l11-g2-2", type: "mcq", prompt: "ተመረጠ means…", options: ["he chose", "he was elected", "he will choose", "he did not choose"], answer: 1, explanation: "መረጠ he chose → ተመረጠ he was chosen.", source: "FSI Vol. 1" },
          { id: "l11-g2-3", type: "mcq", prompt: "In ተወያዩ, what job is ተ- doing?", options: ["passive", "reciprocal: with each other", "negative", "future"], answer: 1, explanation: "They discussed it with one another.", source: "FSI Vol. 1" },
          { id: "l11-g2-4", type: "fillBlanks", prompt: "Fill in the ተ- form.", text: "it was written: ___ · it was opened: ___ · it was said: ___ · it was made: ___", answer: ["ተጻፈ", "ተከፈተ", "ተባለ", "ተሠራ"], explanation: "ተ- plus the stem.", source: "FSI Vol. 1" },
          { id: "l11-g2-5", type: "transform", prompt: "Make it passive.", from: "ጋዜጠኛው ጽሑፉን ጻፈ።", instruction: "Say: the article was written.", answer: "ጽሑፉ ተጻፈ።", accept: ["ጽሑፉ ተጻፈ", "ጽሑፉ ተጻፈ።"], answerTr: "tsihufu tetsafe", explanation: "The object becomes the subject and the journalist disappears.", source: "FSI Vol. 1" },
          { id: "l11-g2-6", type: "transform", prompt: "Make it passive.", from: "ሕዝቡ ጠቅላይ ሚኒስትሩን መረጠ።", instruction: "Say: the prime minister was elected.", answer: "ጠቅላይ ሚኒስትሩ ተመረጠ።", accept: ["ጠቅላይ ሚኒስትሩ ተመረጠ"], answerTr: "tekilay ministru temerete", explanation: "መረጠ → ተመረጠ, and the people drop out.", source: "FSI Vol. 1" },
          { id: "l11-g2-7", type: "type", prompt: "Write in Amharic: “The school was opened yesterday.”", answer: "ትምህርት ቤቱ ትላንት ተከፈተ።", accept: ["ትምህርት ቤቱ ትላንት ተከፈተ", "ትላንት ትምህርት ቤቱ ተከፈተ።"], answerTr: "timhirt bietu tilant tekeffete", explanation: "ከፈተ → ተከፈተ.", source: "FSI Vol. 1" },
          { id: "l11-g2-8", type: "translate", direction: "am-en", prompt: "Translate into English, then say what the sentence leaves out.", from: "ብዙ ተባለ፤ ግን ማስረጃ የለም።", answer: "Much was said, but there is no evidence.", accept: ["much was said but there is no evidence", "A lot was said, but there is no proof."], explanation: "It leaves out who said it, which is exactly Martha's point in the episode.", source: "original" },
          { id: "l11-g2-9", type: "open", prompt: "Write five passive sentences about things that happened this week in your town.", modelAnswer: "አዲስ ትምህርት ቤት ተከፈተ።\nረጅም ጽሑፍ ተጻፈ።\nስብሰባ ተደረገ።\nውጤቱ ተነገረ።\nብዙ ተባለ፤ ግን ማስረጃ የለም።", modelAnswerEn: "A new school was opened. A long article was written. A meeting was held. The result was announced. Much was said, but there is no evidence.", checklist: ["Five sentences", "Every verb begins with ተ-", "No sentence names who did it"], source: "original" }
        ]
      },
      {
        id: "l11-g3", title: { am: "እንደሚመጣ ተናገረ", en: "Reported speech: he said that…" },
        explanation: "There are two ways to report what somebody said, and Amharic uses both constantly.\n\n**1. Quote it, then add ብሎ.** ብሎ is the gerund of አለ, “saying”. You put the words exactly as they were spoken and then hang ብሎ on the end:\n\n“እመጣለሁ” **ብሎ** ተናገረ። — He said, “I will come.”\nምን **ብሎ** ጻፈ? — What did he write? (literally: saying what did he write?)\n\nብሎ is he; **ብላ** is she; **ብለው** is they or a polite singular. This is the everyday spoken way.\n\n**2. Use እንደ- on the verb.** This is the news-report way and it is what you will read in a newspaper:\n\n**እንደሚ**መጣ ተናገረ። — He said that he would come.\n**እንደ**መጣ ተናገረ። — He said that he had come.\n ስምምነቱ **እንደተ**ፈረመ ጽፏል። — He wrote that the agreement had been signed.\n\nThe pattern is **እንደ + the ordinary verb form**, and the tense inside is the tense of the original words, not English's shifted one. Where English says *he said he **would** come*, Amharic keeps *he said he **comes***: እንደሚመጣ ተናገረ።\n\nYou met እንደ- already in Lesson 7 as a subordinator meaning “as, like”. This is the same word doing a second job.\n\n**Useful frame:** **እንደሚባለው**, “as they say”, “as it is said”, to report something without owning it.\n\nA warning worth having: **አለ** with no object suffix and no source is doing the same quiet work as ተባለ. If a sentence tells you what was said and not who said it, that is a fact about the sentence, not about the world.",
        table: { headers: ["Amharic", "English", "Which way"], rows: [["“እመጣለሁ” ብሎ ተናገረ።", "He said, “I will come.”", "quote + ብሎ"], ["“አልመጣም” ብላ ተናገረች።", "She said, “I am not coming.”", "quote + ብላ"], ["ምን ብሎ ጻፈ?", "What did he write?", "quote + ብሎ"], ["እንደሚመጣ ተናገረ።", "He said that he would come.", "እንደ + imperfect"], ["እንደመጣ ተናገረ።", "He said that he had come.", "እንደ + perfect"], ["እንደማይመጣ አስታወቀ።", "He announced that he would not come.", "እንደ + negative"], ["እንደተፈረመ ጽፏል።", "He wrote that it had been signed.", "እንደ + passive"], ["እንደሚባለው…", "As they say…", "fixed frame"]] },
        examples: [
          { am: "ምርጫው በሦስት ወር ውስጥ እንደሚሆን አስታወቀ።", en: "He announced that the election will be within three months.", source: "original (from the episode)" },
          { am: "ምን ብሎ ጻፈ?", en: "What did he write?", source: "original (from the episode)" }
        ],
        manualRef: true,
        practice: [
          { id: "l11-g3-1", type: "mcq", prompt: "ብሎ is the gerund of which verb?", options: ["ሆነ", "አለ", "ተናገረ", "ጻፈ"], answer: 1, explanation: "አለ, to say. ብሎ is “saying”.", source: "FSI Vol. 1" },
          { id: "l11-g3-2", type: "mcq", prompt: "Which form do you use for a woman?", options: ["ብሎ", "ብላ", "ብለው", "ብለዋል"], answer: 1, explanation: "ብሎ he, ብላ she, ብለው they or polite.", source: "FSI Vol. 1" },
          { id: "l11-g3-3", type: "mcq", prompt: "እንደሚመጣ ተናገረ means…", options: ["He came and spoke.", "He said that he would come.", "He spoke as he came.", "He did not say he would come."], answer: 1, explanation: "እንደ- plus the imperfect reports future speech.", source: "FSI Vol. 1" },
          { id: "l11-g3-4", type: "mcq", prompt: "English shifts the tense in reported speech (“he said he WOULD come”). What does Amharic do?", options: ["It shifts it the same way.", "It keeps the tense of the original words.", "It always uses the perfect.", "It drops the verb."], answer: 1, explanation: "እንደሚመጣ is literally “that he comes”.", source: "FSI Vol. 1" },
          { id: "l11-g3-5", type: "fillBlanks", prompt: "Fill in the እንደ- form.", text: "that he will come: ___ · that he came: ___ · that it was signed: ___", answer: ["እንደሚመጣ", "እንደመጣ", "እንደተፈረመ"], explanation: "እንደ plus the imperfect, the perfect, the passive.", source: "FSI Vol. 1" },
          { id: "l11-g3-6", type: "transform", prompt: "Report it the news way.", from: "“እመጣለሁ” ብሎ ተናገረ።", instruction: "Say the same thing with እንደ-.", answer: "እንደሚመጣ ተናገረ።", accept: ["እንደሚመጣ ተናገረ"], answerTr: "indemimeta tenaggere", explanation: "The quote becomes እንደ- plus the imperfect.", source: "FSI Vol. 1" },
          { id: "l11-g3-7", type: "transform", prompt: "Report it the spoken way.", from: "እንደማትመጣ አለች።", instruction: "Say the same thing as a quotation with ብላ.", answer: "“አልመጣም” ብላ ተናገረች።", accept: ["“አልመጣም” ብላ ተናገረች", "\"አልመጣም\" ብላ ተናገረች።", "“አልመጣም” አለች።", "\"አልመጣም\" አለች።"], answerTr: "“almetam” bila tenagerech", explanation: "The quote takes the speaker's own words and ብላ for a woman.", source: "FSI Vol. 1" },
          { id: "l11-g3-8", type: "type", prompt: "Write in Amharic: “She announced that the meeting had been held.”", answer: "ስብሰባው እንደተደረገ አስታወቀች።", accept: ["ስብሰባው እንደተደረገ አስታወቀች", "ስብሰባው እንደተደረገ ገለጸች።"], answerTr: "sibsebaw indetederege astawwekech", explanation: "እንደ- plus the ተ- passive, with a feminine main verb.", source: "FSI Vol. 1" },
          { id: "l11-g3-9", type: "open", prompt: "Write six reported sentences about what three different people told you this week: three with ብሎ or ብላ, three with እንደ-.", modelAnswer: "ማርታ “እመጣለሁ” ብላ ተናገረች።\nጌታቸው “ጋዜጣ አንብቢ” ብሎ ነገረኝ።\nሰብለ “ደህና ነሽ” ብላ ጠየቀችኝ።\nማርታ እንደምትመጣ ተናገረች።\nጌታቸው ጽሑፉ እንደተጻፈ ገለጸ።\nሰብለ እንደተሻለኝ አመነች።", modelAnswerEn: "Martha said, “I will come.” Getachew said to me, “Read the newspaper.” Seble asked, “Are you well?” Martha said that she would come. Getachew stated that the article had been written. Seble accepted that I was better.", checklist: ["Six sentences", "Three with ብሎ or ብላ", "Three with እንደ-", "At least one feminine speaker"], source: "FSI Vol. 1" }
        ]
      },
      {
        id: "l11-g4", title: { am: "ነገር ግን", en: "Holding an argument together" },
        explanation: "A discussion needs more than sentences; it needs the words that show how one sentence answers the last. You already have **ግን** (but) and **ስለዚህ** (therefore). Four more do most of the remaining work.\n\n**ነገር ግን** — however. Heavier than ግን and used at the start of a sentence.\nጥሩ ነው። **ነገር ግን** ማስረጃ የለም። It is good. However, there is no evidence.\n\n**በተጨማሪ** — in addition, furthermore. It adds a second point on the same side.\n**በተጨማሪ** አዲስ ሕግ እንደተጻፈ ገለጸ። In addition he stated that a new law had been written.\n\n**ምንም እንኳን … ም** — although, even though. The second half carries **-ም**.\n**ምንም እንኳን** ዘገባው ረጅም ቢሆን**ም** አነበብኩት። Although the report was long, I read it.\n\n**እንደሚባለው** — as they say. It reports a general claim while keeping your distance from it.\n**እንደሚባለው** ምርጫው ይራዘማል። As they say, the election will be postponed.\n\nUsed together with the three grammar points above, these give you the whole shape of an argument: describe the thing with a relative clause, report what was said with እንደ-, note what the passive is hiding, and join it up with these.",
        table: { headers: ["Amharic", "English", "What it does"], rows: [["ግን", "but", "a small turn, mid-sentence"], ["ነገር ግን", "however", "a full turn, starting a sentence"], ["ስለዚህ", "therefore, so", "draws a conclusion"], ["በተጨማሪ", "in addition, furthermore", "adds a second point"], ["ምንም እንኳን … ም", "although, even though", "concedes a point"], ["እንደሚባለው", "as they say", "reports without owning"], ["በእርግጥ", "indeed, certainly", "strengthens"], ["ምናልባት", "perhaps, maybe", "hedges"]] },
        practice: [
          { id: "l11-g4-1", type: "mcq", prompt: "Which one adds a second point on the same side?", options: ["ነገር ግን", "በተጨማሪ", "ምንም እንኳን", "ስለዚህ"], answer: 1, explanation: "በተጨማሪ, in addition.", source: "FSI Vol. 1" },
          { id: "l11-g4-2", type: "mcq", prompt: "Which one concedes a point before disagreeing?", options: ["በተጨማሪ", "ምንም እንኳን", "በእርግጥ", "ስለዚህ"], answer: 1, explanation: "ምንም እንኳን … ም, although.", source: "FSI Vol. 1" },
          { id: "l11-g4-3", type: "mcq", prompt: "Why would you use እንደሚባለው?", options: ["to insist you are right", "to report a claim without taking responsibility for it", "to ask a question", "to end a conversation"], answer: 1, explanation: "As they say: it keeps a distance.", source: "FSI Vol. 1" },
          { id: "l11-g4-4", type: "fillBlanks", prompt: "Fill in the connective.", text: "ጥሩ ነው። ___ ማስረጃ የለም። (however) · ___ አዲስ ሕግ ተጻፈ። (in addition) · ___ ምርጫው ይራዘማል። (as they say)", answer: ["ነገር ግን", "በተጨማሪ", "እንደሚባለው"], explanation: "However, in addition, as they say.", source: "FSI Vol. 1" },
          { id: "l11-g4-5", type: "type", prompt: "Write in Amharic: “Although the report was long, I read it.”", answer: "ምንም እንኳን ዘገባው ረጅም ቢሆንም አነበብኩት።", accept: ["ምንም እንኳን ዘገባው ረጅም ቢሆንም አነበብኩት", "ዘገባው ረጅም ቢሆንም አነበብኩት።"], answerTr: "minim inkuan zegebaw rejim bihonim anebbebkut", explanation: "The concession carries -ም on its verb.", source: "FSI Vol. 1" },
          { id: "l11-g4-6", type: "open", prompt: "Write a four-sentence argument about a news story: a claim, a point in addition, a concession, and a conclusion.", modelAnswer: "ጋዜጣው ስምምነቱ እንደተፈረመ ዘገበ።\nበተጨማሪ ስሙን ጻፈ።\nምንም እንኳን ማስረጃ ትንሽ ቢሆንም ትክክል ይመስላል።\nስለዚህ አምናለሁ።", modelAnswerEn: "The newspaper reported that the agreement had been signed. In addition it wrote its name. Although the evidence is thin, it seems right. Therefore I believe it.", checklist: ["Four sentences", "One connective in each after the first", "A conclusion with ስለዚህ"], source: "original" }
        ]
      },
      {
        id: "l11-g5", title: { am: "አስሄደ", en: "The causative: making someone do it" },
        explanation: "Grammar point 2 showed you **ተ-**, which takes the doer **away**: ተጻፈ, it was written, and nobody is named. Amharic has the opposite operation too, which **adds** a doer: somebody who makes the action happen.\n\nThere are two shapes, and your Verbs.docx already contains examples of both.\n\n**1. አ- on the front.** This is the older pattern and it often pairs an ordinary verb with its “make it happen” partner:\n\nፈላ it boiled → **አ**ፈላ he boiled it\nወጣ it went out → **አ**ወጣ he took it out\nጠፋ it went out, it was lost → **አ**ጠፋ he put it out, he switched it off\nበላ he ate → **አ**በላ he fed someone\n\n**2. አስ- on the front.** This is the general one, and it means “have it done” or “make someone do it”:\n\nመጣ he came → **አስ**መጣ he had it brought, he imported it\nሄደ he went → **አስ**ሄደ he sent him, he made him go\nጻፈ he wrote → **አስ**ጻፈ he had it written\nሠራ he made → **አ**ሠራ he had it made, he had it built\n\nAnd one you may not have noticed is a causative at all: **አሳየ**, to show, is built on አየ, to see. To show something is to **make someone see** it.\n\nSo Amharic gives you three positions on the same verb, and it is worth seeing them side by side:\n\n| | |\n|---|---|\n| ተጻፈ | it was written — doer removed |\n| ጻፈ | he wrote it — plain |\n| አስጻፈ | he had it written — doer added |\n\nWhen you name the person who was made to do it, **በ-** goes in front of them: ደብዳቤውን **በ**ጸሐፊው አስጻፈ, he had the letter written **by** the secretary.\n\n**A warning.** Not every verb takes both shapes, and which one a given verb uses is a fact about that verb rather than something you can work out. Look each one up rather than building it by analogy. The verb browser in the Grammar Manual lists the ones your own files contain.",
        table: { headers: ["Plain verb", "Causative", "English", "Shape"], rows: [["ፈላ it boiled", "አፈላ", "he boiled it", "አ-"], ["ወጣ it went out", "አወጣ", "he took it out", "አ-"], ["ጠፋ it went out", "አጠፋ", "he switched it off", "አ-"], ["በላ he ate", "አበላ", "he fed someone", "አ-"], ["አየ he saw", "አሳየ", "he showed", "አስ-"], ["መጣ he came", "አስመጣ", "he had it brought", "አስ-"], ["ሄደ he went", "አስሄደ", "he sent him", "አስ-"], ["ጻፈ he wrote", "አስጻፈ", "he had it written", "አስ-"], ["ሠራ he made", "አሠራ", "he had it built", "አስ-"], ["ቀመጠ", "አስቀመጠ", "he put it, he placed it", "አስ-"]],
        notes: "**Three positions on one verb.** ተጻፈ removes the doer, ጻፈ names them, አስጻፈ adds a second one behind them. Journalists like the first; this point is about the third." },
        examples: [
          { am: "አሳየ", en: "to show, from Verbs.docx line 29 — built on አየ, to see.", source: "VB line 29" },
          { am: "አስመጣ", en: "to import, to have someone come, from Verbs.docx line 30 — built on መጣ.", source: "VB line 30" },
          { am: "መጽሐፉን ከጠረጴዛ ሥር አስቀመጥኩ።", en: "I put the book under the table.", source: "PDF L5; VB line 149" }
        ],
        manualRef: true,
        practice: [
          { id: "l11-g5-1", type: "mcq", prompt: "What does a causative do to the doer?", options: ["removes it, like ተ-", "adds one, behind the original", "makes it plural", "makes it polite"], answer: 1, explanation: "ተ- removes a doer; አ- and አስ- add one.", source: "FSI Vol. 1" },
          { id: "l11-g5-2", type: "mcq", prompt: "አሳየ, “to show”, is built on which verb?", options: ["ሄደ, to go", "አየ, to see", "ሰጠ, to give", "ሠራ, to make"], answer: 1, explanation: "To show is to make someone see. It is in your Verbs.docx at line 29.", source: "VB line 29" },
          { id: "l11-g5-3", type: "mcq", prompt: "አስመጣ means…", options: ["he came", "he was brought", "he had it brought, he imported it", "he did not come"], answer: 2, explanation: "አስ- on መጣ. Verbs.docx line 30 glosses it “to import, have someone come”.", source: "VB line 30" },
          { id: "l11-g5-4", type: "fillBlanks", prompt: "Fill in the causative.", text: "ፈላ it boiled → ___ · ወጣ it went out → ___ · ጻፈ he wrote → ___", answer: ["አፈላ", "አወጣ", "አስጻፈ"], explanation: "The first two take አ-, the third takes አስ-.", source: "VB lines 57, 58; FSI Vol. 1" },
          { id: "l11-g5-5", type: "transform", prompt: "Add a doer behind the verb.", from: "ጻፈ", instruction: "Say: he had it written.", answer: "አስጻፈ", accept: ["አስጻፈ።"], answerTr: "astsafe", explanation: "አስ- plus the stem.", source: "FSI Vol. 1" },
          { id: "l11-g5-6", type: "matching", prompt: "Match each verb with the same verb in its other two positions.", pairs: [{ left: "ተጻፈ", right: "it was written" }, { left: "ጻፈ", right: "he wrote it" }, { left: "አስጻፈ", right: "he had it written" }, { left: "ተሠራ", right: "it was built" }, { left: "ሠራ", right: "he built it" }, { left: "አሠራ", right: "he had it built" }], explanation: "Doer removed, doer named, doer added.", source: "FSI Vol. 1" },
          { id: "l11-g5-7", type: "translate", direction: "am-en", prompt: "Translate into English.", from: "መብራቱን አጠፋ።", answer: "He switched off the light.", accept: ["he switched off the light", "He put out the light.", "He turned the light off."], explanation: "ጠፋ is “it went out”; አጠፋ adds the person who made it go out. Verbs.docx line 62.", source: "VB line 62" },
          { id: "l11-g5-8", type: "open", prompt: "Write four sentences, each with a causative. Use at least one አ- verb and at least one አስ-.", modelAnswer: "ቡና አፈላች።\nመብራቱን አጠፋሁ።\nመጽሐፉን አሳየኝ።\nደብዳቤውን አስጻፈ።", modelAnswerEn: "She boiled coffee. I switched off the light. He showed me the book. He had the letter written.", checklist: ["Four sentences", "At least one አ- causative", "At least one አስ- causative", "Each sentence ends with ።"], source: "VB lines 29, 57, 62; FSI Vol. 1" }
        ]
      }
    ],
    synthesis: { id: "l11-synth", type: "open", prompt: "Synthesis: write a short news item of 8 to 10 lines, then three lines of your own reaction. The news item must contain two relative clauses, two ተ- passives and two reported statements with እንደ-. Your reaction must contain ነገር ግን, በተጨማሪ or ምንም እንኳን, and end with ስለዚህ.", modelAnswer: "ጤና ይስጥልኝ። ዜናውን እንጀምር።\nትላንት በአዲስ አበባ ትልቅ ስብሰባ ተደረገ።\nየመጣው ጠቅላይ ሚኒስትር ረጅም ንግግር አደረገ።\nምርጫው በሦስት ወር ውስጥ እንደሚሆን አስታወቀ።\nበተጨማሪ አዲስ ሕግ እንደተጻፈ ገለጸ።\nሕጉ ባለፈው ሳምንት ተፈረመ።\nበጋዜጣ ላይ የተጻፈው ዘገባ ረጅም ነው።\nዜናው አበቃ። አመሰግናለሁ።\n\nእኔ ግን ይህን ዜና በሙሉ አላመንኩም።\nምንም እንኳን ስሙ ቢጻፍም ማስረጃ ትንሽ ነው።\nስለዚህ ሌላ ጋዜጣ አነብባለሁ።", modelAnswerEn: "Hello. Let us begin the news. Yesterday a large meeting was held in Addis Ababa. The prime minister who came made a long speech. He announced that the election will be within three months. In addition he stated that a new law had been written. The law was signed last week. The report written in the newspaper is long. The news is over. Thank you. — But I did not believe all of this news. Although the name was written, the evidence is thin. Therefore I will read another newspaper.", checklist: ["Eight to ten news lines", "Two relative clauses with የ- or የሚ-", "Two ተ- passives", "Two reported statements with እንደ-", "A reaction with ነገር ግን, በተጨማሪ or ምንም እንኳን", "Ends with ስለዚህ"], source: "original" }
  };

  // ================= TOGETHER =================
  L.sections.together = {
    deck: deckOf("together"),
    writing: { id: "l11-together-w", type: "open", prompt: "Guided writing: a letter to a newspaper about an article you disagree with.\n\n**Plan:** 1. Say which article, using a relative clause. 2. Say what it reported, with እንደ-. 3. Say what you think is missing, using a ተ- passive. 4. Concede one point with ምንም እንኳን. 5. Give your own view with ስለዚህ. 6. Sign off.", modelAnswer: "ውድ አዘጋጅ፣\nባለፈው ሳምንት በመጀመሪያው ገጽ ላይ የተጻፈውን ጽሑፍ አነበብኩ።\nጋዜጠኛው ስምምነቱ እንደተፈረመ ዘገበ።\nግን ማን እንደፈረመው አልተጻፈም።\nምንም እንኳን ዘገባው ረጅም ቢሆንም ማስረጃ የለውም።\nስለዚህ ሌላ ዘገባ እጠብቃለሁ።\nበአክብሮት፣ ሽፍን", modelAnswerEn: "Dear editor, Last week I read the article written on the first page. The journalist reported that the agreement had been signed. But who signed it was not written. Although the report was long, it has no evidence. Therefore I am waiting for another report. Respectfully, Shifin.", checklist: ["Opens by naming the article with a relative clause", "Reports its content with እንደ-", "Uses at least one ተ- passive", "Concedes with ምንም እንኳን", "Concludes with ስለዚህ", "Has an opening and a sign-off"], source: "original" },
    speaking: { id: "l11-together-s", type: "tutorCard", title: "Reading a story together", task: "Speaking preparation for a teacher or friend. Bring one short news story in any language. Part 1: tell your partner what it says, in six sentences, using እንደ- at least twice. Part 2: your partner asks three questions beginning with ማን, ለምን and መቼ, and you must notice which answers the story does not give. Part 3: take opposite sides and argue it for two minutes, using ነገር ግን and ምንም እንኳን at least once each, and finish by agreeing on one thing.", phrases: [{ am: "ጽሑፉ … እንደሆነ ዘገበ።", en: "The article reported that…" }, { am: "ጋዜጠኛው … ብሎ ጻፈ።", en: "The journalist wrote, “…”" }, { am: "ማን እንደሠራው አልተጻፈም።", en: "Who did it was not written." }, { am: "ማስረጃ አለ። / ማስረጃ የለም።", en: "There is evidence. / There is no evidence." }, { am: "ነገር ግን አልስማማም።", en: "However, I do not agree." }, { am: "ምንም እንኳን ትክክል ቢሆንም…", en: "Even though it is right…" }, { am: "ሐሳብሽን እደግፋለሁ።", en: "I support your view." }, { am: "በዚህ ላይ ተስማምተናል።", en: "On this we have agreed." }], modelAnswers: [{ am: "ጽሑፉ ትላንት ተጻፈ። ጋዜጠኛው ስምምነቱ እንደተፈረመ ዘገበ። በተጨማሪ ስብሰባ እንደተደረገ ገለጸ። ግን ማን እንደፈረመው አልተጻፈም። ማስረጃ ትንሽ ነው። ስለዚህ ሌላ ዘገባ እጠብቃለሁ።", en: "The article was written yesterday. The journalist reported that the agreement had been signed. In addition he stated that a meeting had been held. But who signed it was not written. The evidence is thin. Therefore I am waiting for another report." }, { am: "ነገር ግን አልስማማም። ምንም እንኳን ጋዜጠኛው ጥሩ ቢሆንም ማስረጃ ያስፈልጋል። በዚህ ላይ ግን ተስማምተናል፦ ውይይት አስፈላጊ ነው።", en: "However, I do not agree. Even though the journalist is good, evidence is needed. But on this we have agreed: discussion is necessary." }], source: "original" }
  };

  window.LESSONS.push(L);
})();
