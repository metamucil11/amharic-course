/* Verb database. Groups follow PDF Lesson 5 exercise ሀ.1. Conjugations are typed in from the sources
   (VB = Verbs.docx, PDF = lesson PDF). Person order: እኔ አንተ አንቺ እሱ እሷ እኛ እናንተ እነሱ እርስዎ እሳቸው. */
window.VERBS = window.VERBS || [];
(function () {
  const P = ["እኔ", "አንተ", "አንቺ", "እሱ", "እሷ", "እኛ", "እናንተ", "እነሱ", "እርስዎ", "እሳቸው"];
  // table(forms, trs) -> { person: {am, tr} }
  function T(ams, trs, review) {
    const o = {};
    ams.forEach((a, i) => { o[P[i]] = { am: a, tr: trs ? trs[i] : undefined }; if (review && review[i]) o[P[i]].needsReview = true; });
    return o;
  }
  function V(id, am, tr, en, group, source, extra) {
    return Object.assign({ id, am, tr, en, group, source, needsReview: false, conjugations: {} }, extra || {});
  }
  const list = [
    // ---- Group 1: two-radical verbs ending in -e (ሰጠ type) ----
    V("sette", "ሰጠ", "sette", "to give", 1, "VB line 41; PDF L5 p.9", { conjugations: {
      perfect: T(["ሰጠሁ", "ሰጠህ", "ሰጠሽ", "ሰጠ", "ሰጠች", "ሰጠን", "ሰጣችሁ", "ሰጡ", "ሰጡ", "ሰጡ"], ["settehu", "setteh", "settesh", "sette", "settech", "setten", "settach-hu", "settu", "settu", "settu"]),
      perfectNeg: T(["አልሰጠሁም", "አልሰጠህም", "አልሰጠሽም", "አልሰጠም", "አልሰጠችም", "አልሰጠንም", "አልሰጣችሁም", "አልሰጡም", "አልሰጡም", "አልሰጡም"], ["alsettehum", "alsettehim", "alsetteshim", "alsettem", "alsettechim", "alsettenim", "alsettach-hum", "alsettum", "alsettum", "alsettum"])
    }, notes: "VB line 46 has አልሰጠን; corrected to አልሰጠም (corrections log C-01). VB line 50 transliteration asettach-hum corrected to alsettach-hum (C-02)." }),
    V("kerre", "ቀረ", "kerre", "to stay away, be absent, remain", 1, "PDF L5 p.9 (meaning added)"),
    V("koyye", "ቈየ", "koyye", "to wait, stay a while", 1, "PDF L5 p.9 (meaning added)", { accept: ["ቆየ"] }),
    V("ayye", "አየ", "ayye", "to see", 1, "PDF L5 p.9 (meaning added)"),
    V("leyye", "ለየ", "leyye", "to separate, tell apart", 1, "PDF L5 p.9 (meaning added)"),
    V("ale-say", "አለ", "ale", "to say", 1, "VB line 73; PDF L5 p.9", { conjugations: {
      perfect: T(["አልኩ", "አልክ", "አልሽ", "አለ", "አለች", "አልን", "አላችሁ", "አሉ", "አሉ", "አሉ"], ["alku", "alk", "alsh", "ale", "alech", "aln", "alach-hu", "alu", "alu", "alu"])
    }, notes: "Not the same as አለ 'there is / is present' (see the Grammar Manual table)." }),
    V("zegeyye", "ዘገየ", "zegeyye", "to be late, delay", 1, "PDF L5 p.9 (meaning added)"),
    // ---- Group 2: verbs ending in -a ----
    V("semma", "ሰማ", "semma", "to hear", 2, "VB line 14"),
    V("bella", "በላ", "bella", "to eat", 2, "VB line 15", { conjugations: {
      perfect: T(["በላሁ", "በላህ", "በላሽ", "በላ", "በላች", "በላን", "በላችሁ", "በሉ", "በሉ", "በሉ"], ["bellahu", "bellah", "bellash", "bella", "bellach", "bellan", "bellach-hu", "bellu", "bellu", "bellu"])
    } }),
    V("tetta", "ጠጣ", "tetta", "to drink", 2, "VB line 4"),
    V("metta-come", "መጣ", "metta", "to come", 2, "VB line 17", { notes: "Transliteration collides with መታ (to hit): the learner's system writes ጠ and ተ both as t (corrections log C-06)." }),
    V("gezza", "ገዛ", "gezza", "to buy", 2, "VB line 56", { conjugations: {
      perfect: T(["ገዛሁ", "ገዛህ", "ገዛሽ", "ገዛ", "ገዛች", "ገዛን", "ገዛችሁ", "ገዙ", "ገዙ", "ገዙ"], ["gezzahu", "gezzah", "gezzash", "gezza", "gezzach", "gezzan", "gezzach-hu", "gezzu", "gezzu", "gezzu"]),
      perfectNeg: T(["አልገዛሁም", "አልገዛህም", "አልገዛሽም", "አልገዛም", "አልገዛችም", "አልገዛንም", "አልገዛችሁም", "አልገዙም", "አልገዙም", "አልገዙም"], ["algezzahum", "algezzahim", "algezzashim", "algezzam", "algezzachim", "algezzanim", "algezzach-hum", "algezzum", "algezzum", "algezzum"])
    } }),
    V("tegnna", "ተኛ", "tegnna", "to sleep", 2, "VB line 5"),
    V("serra", "ሠራ", "serra", "to work, make", 2, "VB line 6"),
    V("redda", "ረዳ", "redda", "to help", 2, "VB line 16"),
    V("kedda", "ቀዳ", "kedda", "to pour, draw water", 2, "VB line 18"),
    V("ressa", "ረሳ", "ressa", "to forget", 2, "VB line 9"),
    V("metta-hit", "መታ", "metta", "to hit", 2, "VB line 7", { notes: "Same transliteration as መጣ (to come); see corrections log C-06." }),
    V("terra", "ጠራ", "terra", "to call, invite", 2, "VB line 2"),
    V("zegga", "ዘጋ", "zegga", "to close", 2, "VB line 3"),
    V("teffa", "ጠፋ", "teffa", "to get lost, disappear, go out (light)", 2, "VB line 8"),
    V("gebba", "ገባ", "gebba", "to enter; to understand (impersonal)", 2, "VB line 10"),
    V("fella", "ፈላ", "fella", "to boil (intransitive)", 2, "VB line 11"),
    V("wetta", "ወጣ", "wetta", "to go out, leave", 2, "VB line 12"),
    V("temma", "ጠማ", "temma", "to be thirsty (impersonal)", 2, "VB line 13"),
    V("wegnne", "ዋኘ", "wegnne", "to swim", 2, "VB line 19"),
    // ---- Group 3: አ-prefixed and ተ-prefixed -a verbs ----
    V("ametta", "አመጣ", "ametta", "to bring", 3, "VB line 20"),
    V("anessa", "አነሣ", "anessa", "to pick up, lift", 3, "VB line 21"),
    V("afella", "አፈላ", "afella", "to boil (transitive)", 3, "VB line 22"),
    V("awetta", "አወጣ", "awetta", "to take out", 3, "VB line 23"),
    V("agebba", "አገባ", "agebba", "to marry; to bring in", 3, "VB line 24"),
    V("atsedda", "አጸዳ", "atsedda", "to clean", 3, "VB line 25"),
    V("atenna", "አጠና", "atenna", "to study", 3, "VB line 26"),
    V("ateffa", "አጠፋ", "ateffa", "to switch off, put out; to make a mistake", 3, "VB line 27"),
    V("aberra", "አበራ", "aberra", "to turn on (light), shine", 3, "VB line 28"),
    V("asayye", "አሳየ", "asayye", "to show", 3, "VB line 29"),
    V("asmetta", "አስመጣ", "asmetta", "to import, have someone come", 3, "VB line 30"),
    V("asgebba", "አስገባ", "asgebba", "to bring in, let in", 3, "VB line 31"),
    V("tenessa", "ተነሣ", "tenessa", "to get up", 3, "VB line 37"),
    V("agegnne", "አገኘ", "agegnne", "to find, get, meet someone", 3, "VB line 32", { conjugations: {
      perfect: T(["አገኘሁ", "አገኘህ", "አገኘሽ", "አገኘ", "አገኘች", "አገኘን", "አገኛችሁ", "አገኙ", "አገኙ", "አገኙ"], ["agegnnehu", "agegnneh", "agegnnesh", "agegnne", "agegnnech", "agegnnen", "agegnnach-hu", "agegnnu", "agegnnu", "agegnnu"])
    }, sourceOriginal: "egegnne", notes: "VB transliteration egegnne corrected to agegnne (corrections log C-04)." }),
    V("tegegnne", "ተገኘ", "tegegnne", "to be found, be available, be present", 3, "VB line 35"),
    V("tegenagnne", "ተገናኘ", "tegenagnne", "to meet each other", 3, "VB line 36"),
    V("ameshhe", "አመሸ", "ameshhe", "to stay out late, spend the evening", 3, "VB line 33", { sourceOriginal: "emeshhe", notes: "VB transliteration emeshhe corrected to ameshhe (C-05)." }),
    V("azegajje", "አዘጋጀ", "azegajje", "to prepare", 3, "VB line 34"),
    V("temechhe", "ተመቸ", "temechhe", "to be comfortable, convenient (impersonal)", 3, "VB line 38"),
    V("tezegajje", "ተዘጋጀ", "tezegajje", "to be ready, get prepared", 3, "VB line 39", { sourceOriginal: "tezefgajje", notes: "VB transliteration tezefgajje corrected to tezegajje (C-03)." }),
    // ---- Group 4: two-radical -e verbs with a long first vowel (ሄደ type) ----
    V("hiede", "ሄደ", "hiede", "to go", 4, "VB line 71", { conjugations: {
      perfect: T(["ሄድኩ", "ሄድክ", "ሄድሽ", "ሄደ", "ሄደች", "ሄድን", "ሄዳችሁ", "ሄዱ", "ሄዱ", "ሄዱ"], ["hiedku", "hiedk", "hiedsh", "hiede", "hiedech", "hiedin", "hiedach-hu", "hiedu", "hiedu", "hiedu"])
    } }),
    V("shete", "ሸጠ", "shete", "to sell", 4, "VB line 72"),
    V("tsafe", "ጻፈ", "tsafe", "to write", 4, "VB line 75"),
    V("chale", "ቻለ", "chale", "can, to be able", 4, "VB line 77"),
    V("lake", "ላከ", "lake", "to send", 4, "VB line 79"),
    V("sake", "ሳቀ", "sake", "to laugh", 4, "VB line 80"),
    V("dane", "ዳነ", "dane", "to be well, recover, be saved", 4, "VB line 82"),
    V("nore", "ኖረ", "nore", "to live", 4, "VB line 85"),
    V("tsome", "ጾመ", "tsome", "to fast", 4, "PDF L5 p.9 (meaning added)"),
    V("yaze", "ያዘ", "yaze", "to hold, grab, catch", 4, "VB line 76"),
    V("wale", "ዋለ", "wale", "to spend the day", 4, "VB line 78"),
    V("watte", "ዋጠ", "watte", "to swallow", 4, "VB line 81"),
    V("hone", "ሆነ", "hone", "to be, become, happen", 4, "VB line 83"),
    V("moke", "ሞቀ", "moke", "to be warm, heated", 4, "VB line 84"),
    V("mote", "ሞተ", "mote", "to die", 4, "VB line 86"),
    V("kome", "ቆመ", "kome", "to stand, stop", 4, "PDF L5 p.9 (meaning added)"),
    V("rabe", "ራበ", "rabe", "to be hungry (impersonal)", 4, "PDF L5 p.9 (meaning added)"),
    V("kuch-ale", "ቁጭ አለ", "kuch ale", "to sit down", 4, "VB line 74"),
    V("nebbere", "ነበረ", "nebbere", "to be (past), was; there was", 4, "VB line 88", { conjugations: {
      perfect: T(["ነበርኩ", "ነበርክ", "ነበርሽ", "ነበረ", "ነበረች", "ነበርን", "ነበራችሁ", "ነበሩ", "ነበሩ", "ነበሩ"], ["nebberku", "nebberk", "nebbersh", "nebbere", "nebberech", "nebbern", "nebberach-hu", "nebberu", "nebberu", "nebberu"])
    } }),
    // ---- Group 5: three-radical verbs ----
    V("keffete", "ከፈተ", "keffete", "to open", 5, "PDF L5 p.9 (meaning added)"),
    V("sebbere", "ሰበረ", "sebbere", "to break", 5, "PDF L5 p.9 (meaning added)"),
    V("derrese", "ደረሰ", "derrese", "to arrive; to be ready (food, time)", 5, "PDF L5 p.9 (meaning added)"),
    V("terrege", "ጠረገ", "terrege", "to sweep, wipe", 5, "PDF L5 p.9 (meaning added)"),
    V("tebbeke", "ጠበቀ", "tebbeke", "to wait for, look after, expect", 5, "VB line 104"),
    V("kekkele", "ቀቀለ", "kekkele", "to boil (something) in water", 5, "VB line 106"),
    V("jemmere", "ጀመረ", "jemmere", "to begin", 5, "VB line 107"),
    V("cherrese", "ጨረሰ", "cherrese", "to finish", 5, "VB line 108"),
    V("korrete", "ቈረጠ", "korrete", "to cut", 5, "VB line 152; PDF L5 p.9", { accept: ["ቆረጠ"] }),
    V("tekkeme", "ጠቀመ", "tekkeme", "to be useful, helpful", 5, "VB line 109"),
    V("keffele", "ከፈለ", "keffele", "to pay; to divide", 5, "VB line 110"),
    V("mellese", "መለሰ", "mellese", "to give back, return (something), answer", 5, "VB line 111"),
    V("zemmere", "ዘመረ", "zemmere", "to sing (church music)", 5, "VB line 112"),
    V("zeffene", "ዘፈነ", "zeffene", "to sing (secular)", 5, "VB line 118"),
    V("tseleye", "ጸለየ", "tseleye", "to pray", 5, "VB line 105"),
    V("kollefe", "ቈለፈ", "kollefe", "to lock", 5, "VB line 151; PDF L5 p.9", { accept: ["ቆለፈ"] }),
    V("kemmese", "ቀመሰ", "kemmese", "to taste", 5, "VB line 103"),
    V("dewwele", "ደወለ", "dewwele", "to make a phone call, ring", 5, "VB line 113"),
    V("chemmere", "ጨመረ", "chemmere", "to add, give more", 5, "VB line 114"),
    V("weddede", "ወደደ", "weddede", "to like, love", 5, "VB line 115"),
    V("wessede", "ወሰደ", "wessede", "to take (away)", 5, "VB line 116"),
    V("teyyeke", "ጠየቀ", "teyyeke", "to ask", 5, "VB line 117"),
    V("lebbese", "ለበሰ", "leb-bese", "to wear, put on", 5, "VB line 119"),
    V("lemmede", "ለመደ", "lemmede", "to get used to", 5, "VB line 120"),
    V("serreke", "ሰረቀ", "serreke", "to steal", 5, "VB line 121"),
    V("weddeke", "ወደቀ", "weddeke", "to fall", 5, "VB line 122"),
    V("mokkere", "ሞከረ", "mokkere", "to try", 5, "VB line 153"),
    V("fellege", "ፈለገ", "fellege", "to want, look for", 5, "PDF L6 p.15 (meaning added)", { notes: "Imperfect forms in PDF L2: እፈልጋለሁ, ትፈልጋለህ, ትፈልጊያለሽ, negative አልፈልግም." }),
    V("rote", "ሮጠ", "rote", "to run", 4, "PDF L6 p.15 (meaning added)"),
    V("azzene", "አዘነ", "azzene", "to be sad", 6, "PDF L6 p.15 (meaning added)"),
    V("zennebe", "ዘነበ", "zennebe", "to rain", 5, "PDF L6 p.15 (meaning added)"),
    V("same", "ሳመ", "same", "to kiss", 4, "PDF L6 p.15 (meaning added)"),
    V("neggere", "ነገረ", "neggere", "to tell", 5, "PDF L6 p.15; VB line 267"),
    V("awerra", "አወራ", "awerra", "to talk, chat, tell (a story)", 3, "PDF L6 p.15 (meaning added)"),
    V("teguazze", "ተጓዘ", "teguazze", "to travel", 7, "PDF L6 p.15 (meaning added)"),
    V("adammete", "አዳመጠ", "adammete", "to listen", 6, "PDF L6 p.15 (meaning added)"),
    V("tekotta", "ተቈጣ", "tekotta", "to get angry, scold", 3, "PDF L6 p.15 (meaning added)", { accept: ["ተቆጣ"] }),
    // ---- Group 6: አ-prefixed three-radical ----
    V("attebe", "አጠበ", "attebe", "to wash", 6, "VB line 123"),
    V("assebe", "አሰበ", "assebe", "to think, plan", 6, "VB line 125"),
    V("aderrege", "አደረገ", "aderrege", "to do", 6, "VB line 145"),
    V("aneddede", "አነደደ", "aneddede", "to set on fire, light", 6, "VB line 141"),
    V("anebbebe", "አነበበ", "anebbebe", "to read", 6, "VB line 142"),
    V("alekkese", "አለቀሰ", "alekkese", "to cry", 6, "VB line 143"),
    V("akebbere", "አከበረ", "akebbere", "to honor, respect, celebrate", 6, "VB line 144"),
    V("adane", "አዳነ", "adane", "to save, heal, cure", 6, "VB line 146"),
    V("akome", "አቆመ", "akome", "to stop (something), park", 6, "VB line 147"),
    V("askemmete", "አስቀመጠ", "askemmete", "to put, place", 6, "VB line 149"),
    V("addege", "አደገ", "addege", "to grow, develop", 6, "VB line 126"),
    V("asake", "አሳቀ", "asake", "to make someone laugh", 6, "VB line 148"),
    V("allefe", "አለፈ", "allefe", "to pass", 6, "VB line 124"),
    V("addere", "አደረ", "addere", "to spend the night", 6, "VB line 127"),
    V("awweke", "አወቀ", "awweke", "to know", 6, "VB line 128"),
    V("alleke", "አለቀ", "alleke", "to be finished, run out, be over", 6, "VB line 129"),
    V("abessele", "አበሰለ", "abessele", "to cook", 6, "VB line 140"),
    V("astemmare", "አስተማረ", "astemmare", "to teach", 6, "VB line 150"),
    // ---- Group 7: ተ-prefixed ----
    V("temmare", "ተማረ", "temmare", "to learn", 7, "VB line 131"),
    V("techawwete", "ተጫወተ", "techawwete", "to play", 7, "VB line 132"),
    V("tenaggere", "ተናገረ", "tenaggere", "to speak", 7, "VB line 133"),
    V("tekaffele", "ተካፈለ", "tekaffele", "to share, participate", 7, "VB line 135"),
    V("teshaggere", "ተሻገረ", "teshaggere", "to cross", 7, "VB line 134"),
    V("tekemmete", "ተቀመጠ", "tekemmete", "to sit", 7, "VB line 137"),
    V("temellese", "ተመለሰ", "temellese", "to come back, return", 7, "VB line 139", { conjugations: {
      perfect: T(["ተመለስኩ", "ተመለስክ", "ተመለስሽ", "ተመለሰ", "ተመለሰች", "ተመለስን", "ተመለሳችሁ", "ተመለሱ", "ተመለሱ", "ተመለሱ"], ["temellesku", "temellesk", "temellessh", "temellese", "temellesech", "temellesn", "temellesach-hu", "temellesu", "temellesu", "temellesu"])
    } }),
    V("tekettele", "ተከተለ", "tekettele", "to follow", 7, "VB line 136"),
    V("tetekkeme", "ተጠቀመ", "tetekkeme", "to use", 7, "VB line 138"),
    V("tattebe", "ታጠበ", "tattebe", "to wash oneself, be washed", 7, "VB line 130"),
    // ---- Impersonal verbs (PDF L5 p.14) ----
    V("dekkeme", "ደከመ", "dekkeme", "to be tired (impersonal: ደከመኝ I am tired)", 5, "PDF L5 p.14 (meaning added)"),
    V("gerreme", "ገረመ", "gerreme", "to surprise (impersonal: ገረመኝ I am surprised)", 5, "PDF L5 p.14 (meaning added)"),
    V("ammeme", "አመመ", "ammeme", "to be ill (impersonal: አመመኝ I am sick)", 6, "PDF L5 p.14 (meaning added)"),
    V("teshale", "ተሻለ", "teshale", "to be better (impersonal: ተሻለኝ I feel better)", 7, "PDF L5 p.14 (meaning added)"),
    V("des-ale", "ደስ አለ", "des ale", "to be glad (impersonal: ደስ አለኝ I am glad)", 1, "PDF L5 p.14 (meaning added)"),
    V("messele", "መሰለ", "messele", "to seem (impersonal: መሰለኝ it seems to me)", 5, "PDF L5 p.14 (meaning added)"),
    V("berrede", "በረደ", "berrede", "to be cold (impersonal: በረደኝ I am cold)", 5, "PDF L5 p.14 (meaning added)"),
    V("selechhe", "ሰለቸ", "selechhe", "to be bored (impersonal: ሰለቸኝ I am bored)", 5, "PDF L5 p.14 (meaning added)"),
    V("kirr-ale", "ቅር አለ", "kir ale", "to be displeased (impersonal: ቅር አለኝ)", 1, "PDF L5 p.14 (meaning added)"),
    V("bekka", "በቃ", "bekka", "to be enough (impersonal: በቃኝ that's enough for me)", 2, "PDF L5 p.14 (meaning added)"),
    V("atta", "አጣ", "atta", "to lack, fail to find", 2, "VB line 190")
  ];

  /* ---- Imperative and jussive (added for Lesson 9) ----
     The learner's own files print only ና and ብላ and ሂድ (PDF L10 ሐ.2, ሠ.13), ልሂድ (PDF L10 ለ.6)
     and the row እጣ / እጪ / እጡ / ይጡ! with its negative አይጡ! (VB lines 191–192). Every other form
     below is from FSI Amharic Basic Course; a teacher checked them all (2026-12-18). */
  const IMP_P = ["አንተ", "አንቺ", "እናንተ", "እርስዎ"];
  const JUS_P = ["እኔ", "እሱ", "እሷ", "እኛ", "እነሱ"];
  const ATTESTED = ["ና", "ብላ", "ሂድ", "ልሂድ", "እጣ", "እጪ", "እጡ", "ይጡ"];
  function slots(persons, ams, trs) {
    const o = {};
    persons.forEach((p, i) => {
      if (!ams[i]) return;
      o[p] = { am: ams[i], tr: trs[i] };
      // These forms were checked by a teacher (2026-12-18), so none is marked any more.
    });
    return o;
  }
  const IJ = {
    "metta-come": { imp: ["ና", "ነይ", "ኑ", "ይምጡ"], impTr: ["na", "ney", "nu", "yimtu"], jus: ["ልምጣ", "ይምጣ", "ትምጣ", "እንምጣ", "ይምጡ"], jusTr: ["limta", "yimta", "timta", "inimta", "yimtu"] },
    "hiede": { imp: ["ሂድ", "ሂጂ", "ሂዱ", "ይሂዱ"], impTr: ["hid", "hiji", "hidu", "yihidu"], jus: ["ልሂድ", "ይሂድ", "ትሂድ", "እንሂድ", "ይሂዱ"], jusTr: ["lihid", "yihid", "tihid", "inhid", "yihidu"] },
    "bella": { imp: ["ብላ", "ብዪ", "ብሉ", "ይብሉ"], impTr: ["bila", "biyi", "bilu", "yibilu"], jus: ["ልብላ", "ይብላ", "ትብላ", "እንብላ", "ይብሉ"], jusTr: ["libila", "yibila", "tibila", "inbila", "yibilu"] },
    "tetta": { imp: ["ጠጣ", "ጠጪ", "ጠጡ", "ይጠጡ"], impTr: ["tetta", "techi", "tetu", "yitetu"], jus: ["ልጠጣ", "ይጠጣ", "ትጠጣ", "እንጠጣ", "ይጠጡ"], jusTr: ["liteta", "yiteta", "titeta", "initeta", "yitetu"] },
    "wessede": { imp: ["ውሰድ", "ውሰጂ", "ውሰዱ", "ይውሰዱ"], impTr: ["wised", "wisegi", "wisedu", "yiwisedu"], jus: ["ልውሰድ", "ይውሰድ", "ትውሰድ", "እንውሰድ", "ይውሰዱ"], jusTr: ["liwised", "yiwised", "tiwised", "iniwised", "yiwisedu"] },
    "sette": { imp: ["ስጥ", "ስጪ", "ስጡ", "ይስጡ"], impTr: ["sit", "sichi", "situ", "yisitu"], jus: ["ልስጥ", "ይስጥ", "ትስጥ", "እንስጥ", "ይስጡ"], jusTr: ["lisit", "yisit", "tisit", "insit", "yisitu"] },
    "tekemmete": { imp: ["ተቀመጥ", "ተቀመጪ", "ተቀመጡ", "ይቀመጡ"], impTr: ["tekemet", "tekemechi", "tekemetu", "yikemetu"], jus: ["ልቀመጥ", "ይቀመጥ", "ትቀመጥ", "እንቀመጥ", "ይቀመጡ"], jusTr: ["likemet", "yikemet", "tikemet", "inkemet", "yikemetu"] },
    "tebbeke": { imp: ["ጠብቅ", "ጠብቂ", "ጠብቁ", "ይጠብቁ"], impTr: ["tebik", "tebki", "tebku", "yitebku"], jus: ["ልጠብቅ", "ይጠብቅ", "ትጠብቅ", "እንጠብቅ", "ይጠብቁ"], jusTr: ["litebik", "yitebik", "titebik", "initebik", "yitebku"] },
    "semma": { imp: ["ስማ", "ስሚ", "ስሙ", "ይስሙ"], impTr: ["sima", "simi", "simu", "yisimu"], jus: ["ልስማ", "ይስማ", "ትስማ", "እንስማ", "ይስሙ"], jusTr: ["lisima", "yisima", "tisima", "insima", "yisimu"] },
    "tegnna": { imp: ["ተኛ", "ተኚ", "ተኙ", "ይተኙ"], impTr: ["tegna", "tegni", "tegnu", "yitegnu"], jus: ["ልተኛ", "ይተኛ", "ትተኛ", "እንተኛ", "ይተኙ"], jusTr: ["litegna", "yitegna", "titegna", "integna", "yitegnu"] },
    "keffete": { imp: ["ክፈት", "ክፈቺ", "ክፈቱ", "ይክፈቱ"], impTr: ["kifet", "kifechi", "kifetu", "yikifetu"], jus: ["ልክፈት", "ይክፈት", "ትክፈት", "እንክፈት", "ይክፈቱ"], jusTr: ["likifet", "yikifet", "tikifet", "inkifet", "yikifetu"] },
    "tsafe": { imp: ["ጻፍ", "ጻፊ", "ጻፉ", "ይጻፉ"], impTr: ["tsaf", "tsafi", "tsafu", "yitsafu"], jus: ["ልጻፍ", "ይጻፍ", "ትጻፍ", "እንጻፍ", "ይጻፉ"], jusTr: ["litsaf", "yitsaf", "titsaf", "intsaf", "yitsafu"] },
    "aderrege": { imp: ["አድርግ", "አድርጊ", "አድርጉ", "ያድርጉ"], impTr: ["adirig", "adirgi", "adirgu", "yadirgu"], jus: ["ላድርግ", "ያድርግ", "ታድርግ", "እናድርግ", "ያድርጉ"], jusTr: ["ladirig", "yadirig", "tadirig", "inadirig", "yadirgu"] },
    "atta": { imp: ["እጣ", "እጪ", "እጡ", "ይጡ"], impTr: ["ita", "ichi", "itu", "yitu"], jus: ["ልጣ", "ይጣ", "ትጣ", "እንጣ", "ይጡ"], jusTr: ["lita", "yita", "tita", "inta", "yitu"] }
  };
  Object.keys(IJ).forEach(k => {
    const v = list.filter(x => x.id === k)[0];
    if (!v) return;
    v.conjugations = v.conjugations || {};
    v.conjugations.imperative = slots(IMP_P, IJ[k].imp, IJ[k].impTr);
    v.conjugations.jussive = slots(JUS_P, IJ[k].jus, IJ[k].jusTr);
  });

  list.forEach(v => window.VERBS.push(v));
})();
