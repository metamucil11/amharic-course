/* Lesson 9 – ትምህርት ዘጠኝ. There is NO Lesson 9 in the learner's PDF: it jumps from 8 to 10.
   This lesson fills the gap with the imperative and jussive, which PDF Lesson 10 already uses
   without explanation (ና, ብላ, ሂድ, ልሂድ) and which Verbs.docx line 191 lists (እጣ/እጪ/እጡ/ይጡ).
   The topic was approved by the learner on 2026-09-17. Forms the sources do not print are
   sourced from FSI Amharic Basic Course and carry needsReview. See docs/data-format.md. */
window.LESSONS = window.LESSONS || [];
(function () {
  let n = 0;
  function w(am, tr, en, pos, set, section, exAm, exEn, source, extra) {
    n++;
    return Object.assign({ id: "v-l09-" + String(n).padStart(3, "0"), am, tr, en, pos, set, section, example: exAm ? { am: exAm, en: exEn } : undefined, source: source || "FSI Vol. 1 (not in the learner's files)", accept: [], acceptTr: [], needsReview: false }, extra || {});
  }
  const V = [
    // ===== vocabulary deck: the body and how it feels =====
    w("ጤና", "tiena", "health", "noun", "The body", "vocabulary", "ጤና ይስጥልኝ።", "Hello (may He give you health).", "SI line 3"),
    w("ሕመም", "himem", "illness, pain", "noun", "The body", "vocabulary", "ሕመሙ ከባድ ነው።", "The illness is serious.", "Built on አመመ (PDF L5 p.14)", { accept: ["ህመም"] }),
    w("ሐኪም", "hakim", "doctor", "noun", "The body", "vocabulary", "ሐኪሙን ጠየቅሁ።", "I consulted the doctor.", "PDF L2 p.1; PDF L5 ለ.14", { accept: ["ሀኪም"] }),
    w("ሐኪም ቤት", "hakim biet", "clinic, hospital", "noun", "The body", "vocabulary", "ወደ ሐኪም ቤት ሂጂ።", "Go to the clinic.", "PDF L2 በ.5; PDF L8 ሀ.7", { accept: ["ሀኪም ቤት"] }),
    w("ነርስ", "ners", "nurse", "noun", "The body", "vocabulary", "ነርሷ መጣች።", "The nurse came.", "FSI Vol. 1"),
    w("ታካሚ", "takami", "patient", "noun", "The body", "vocabulary", "ታካሚው ተሻለው።", "The patient is better.", "PDF L5 p.10; ለ.14"),
    w("መድኃኒት", "medhanit", "medicine", "noun", "The body", "vocabulary", "መድኃኒቱን ውሰጂ።", "Take the medicine.", "PDF L5 p.9; ረ.18", { accept: ["መድሃኒት"] }),
    w("ክኒን", "kinin", "tablet, pill", "noun", "The body", "vocabulary", "ሁለት ክኒን ውሰጂ።", "Take two tablets.", "FSI Vol. 1"),
    w("መርፌ", "merfie", "injection; needle", "noun", "The body", "vocabulary", "መርፌ አትፍሪ።", "Do not be afraid of the injection.", "FSI Vol. 1"),
    w("እጅ", "ij", "hand, arm", "noun", "The body", "vocabulary", "እጅሽን ታጠቢ።", "Wash your hands.", "PDF L5 p.10; VB line 197"),
    w("እግር", "igir", "foot, leg", "noun", "The body", "vocabulary", "እግሬን አመመኝ።", "My leg hurts.", "PDF L5 p.10; VB line 198"),
    w("ገላ", "gela", "body", "noun", "The body", "vocabulary", "ገላህን ታጠብክ?", "Did you take a bath?", "PDF L5 p.10; VB line 199", { forms: [{ am: "ሰውነት", tr: "sewnet", en: "body" }, { am: "አካል", tr: "akal", en: "body" }], accept: ["ሰውነት", "አካል"] }),
    w("ራስ", "ras", "head; self", "noun", "The body", "vocabulary", "ራሴን አመመኝ።", "I have a headache.", "SI line 2 (ራስን ማስተዋወቅ)"),
    w("ሆድ", "hod", "stomach, belly", "noun", "The body", "vocabulary", "ሆዴን አመመኝ።", "I have a stomach ache.", "FSI Vol. 1"),
    w("ዓይን", "ayin", "eye", "noun", "The body", "vocabulary", "ዓይኔን አመመኝ።", "My eye hurts.", "FSI Vol. 1", { accept: ["አይን"] }),
    w("ጆሮ", "joro", "ear", "noun", "The body", "vocabulary", "ጆሮዬን አመመኝ።", "My ear hurts.", "FSI Vol. 1"),
    w("ጥርስ", "tirs", "tooth", "noun", "The body", "vocabulary", "ጥርሴን አመመኝ።", "I have toothache.", "FSI Vol. 1"),
    w("አፍ", "af", "mouth", "noun", "The body", "vocabulary", "አፍሽን ክፈቺ።", "Open your mouth.", "FSI Vol. 1"),
    w("ደም", "dem", "blood", "noun", "The body", "vocabulary", "ደም ወሰዱ።", "They took blood.", "FSI Vol. 1"),
    w("ትኩሳት", "tikusat", "fever", "noun", "The body", "vocabulary", "ትኩሳት አለብኝ።", "I have a fever.", "FSI Vol. 1"),
    w("ሳል", "sal", "a cough", "noun", "The body", "vocabulary", "ሳል አለብኝ።", "I have a cough.", "FSI Vol. 1"),
    w("ጉንፋን", "gunfan", "a cold, flu", "noun", "The body", "vocabulary", "ጉንፋን ይዞኛል።", "I have caught a cold.", "FSI Vol. 1"),

    // ===== story deck: at the clinic =====
    w("አመመ", "ammeme", "to hurt, to be ill (አመመኝ = I am ill)", "verb", "At the clinic", "story", "ምንሽን አመመሽ?", "What is hurting you?", "PDF L5 p.14; ሸ.7"),
    w("ተሻለ", "teshale", "to be better (ተሻለኝ = I feel better)", "verb", "At the clinic", "story", "ትንሽ ተሻለሽ?", "Do you feel a little better?", "PDF L5 p.14; ሸ.2"),
    w("ደከመ", "dekkeme", "to be tired (ደከመኝ = I am tired)", "verb", "At the clinic", "story", "ደከመኝ።", "I am tired.", "PDF L5 p.14; ሸ.3"),
    w("ዳነ", "dane", "to recover, to get well", "verb", "At the clinic", "story", "ዳንኩ።", "I got better.", "VB line 82; PDF L5 p.9"),
    w("አዳነ", "adane", "to heal, to save", "verb", "At the clinic", "story", "ሐኪሙ ታካሚውን አዳነ።", "The doctor saved the patient.", "VB line 146; PDF L5 ለ.14"),
    w("ጠየቀ", "teyyeke", "to ask; to visit someone who is ill", "verb", "At the clinic", "story", "ሐኪም ጠየቀች።", "She consulted a doctor.", "VB line 117; PDF L5 ለ.20"),
    w("አረፈ", "arrefe", "to rest", "verb", "At the clinic", "story", "እረፊ!", "Rest!", "Built on እረፍት (PDF L6 ሠ.4)"),
    w("ተኛ", "tegnna", "to lie down, to sleep", "verb", "At the clinic", "story", "ተኚ!", "Lie down!", "VB line 5"),
    w("ጠጣ", "tetta", "to drink", "verb", "At the clinic", "story", "ብዙ ውኃ ጠጪ።", "Drink a lot of water.", "VB line 4"),
    w("ወሰደ", "wessede", "to take", "verb", "At the clinic", "story", "መድኃኒቱን ውሰጂ።", "Take the medicine.", "VB line 116; PDF L5 ሰ.10"),
    w("ፈራ", "ferra", "to be afraid", "verb", "At the clinic", "story", "አትፍሪ!", "Do not be afraid!", "FSI Vol. 1"),
    w("ሰብለ", "Seble", "Seble, the doctor in this course", "name", "At the clinic", "story", "ሰብለ ሐኪም ናት።", "Seble is a doctor.", "PDF L2 p.1"),
    w("ውኃ", "wiha", "water", "noun", "At the clinic", "story", "ብዙ ውኃ ጠጪ።", "Drink a lot of water.", "PDF L4 ሀ.1", { accept: ["ውሃ"] }),
    w("ቀጠሮ", "ketero", "appointment", "noun", "At the clinic", "story", "ቀጠሮ አለኝ።", "I have an appointment.", "PDF L3 p.5; PDF L8 ሀ.7"),

    // ===== culture deck: healing, old and new =====
    w("ባሕላዊ", "bahilawi", "traditional", "adj", "Healing", "culture", "ባሕላዊ መድኃኒት አለ።", "There is traditional medicine.", "PDF L5 p.9; VB line 205", { accept: ["ባህላዊ"] }),
    w("ዘመናዊ", "zemenawi", "modern", "adj", "Healing", "culture", "ዘመናዊ ሐኪም ቤት አለ።", "There is a modern clinic.", "PDF L5 p.9; VB line 206"),
    w("ጸበል", "tsebel", "holy water, used for healing", "noun", "Healing", "culture", "ወደ ጸበል ይሄዳሉ።", "They go to the holy water.", "FSI Vol. 1", { accept: ["ፀበል"] }),
    w("ገዳም", "gedam", "monastery", "noun", "Healing", "culture", "ገዳሙ በተራራ ላይ ነው።", "The monastery is on the mountain.", "FSI Vol. 1"),
    w("ላሊበላ", "Lalibela", "Lalibela, the town of the rock-hewn churches", "name", "Healing", "culture", "ላሊበላ ቅዱስ ቦታ ነው።", "Lalibela is a holy place.", "VB line 223"),
    w("ቅዱስ", "kidus", "holy, saint", "adj", "Healing", "culture", "ቅዱስ ጊዮርጊስ።", "Saint George.", "FSI Vol. 1"),
    w("ቤተክርስቲያን", "betekiristiyan", "church", "noun", "Healing", "culture", "ላሊበላ አሥራ አንድ ቤተክርስቲያን አለው።", "Lalibela has eleven churches.", "PDF L4 p.7", { accept: ["ቤተ ክርስቲያን"] }),
    w("ድንጋይ", "dingay", "stone, rock", "noun", "Healing", "culture", "ከድንጋይ የተሠራ ነው።", "It is carved from the rock.", "FSI Vol. 1"),
    w("ጉዞ", "guzo", "journey, pilgrimage", "noun", "Healing", "culture", "ወደ ላሊበላ ጉዞ አደረጉ።", "They made a pilgrimage to Lalibela.", "PDF L6 p.15"),
    w("እምነት", "imnet", "faith, belief", "noun", "Healing", "culture", "እምነት ትልቅ ነገር ነው።", "Faith is a great thing.", "FSI Vol. 1"),

    // ===== grammar deck: telling someone what to do =====
    w("ና", "na", "come! (to a man)", "verb", "Telling someone what to do", "grammar", "ቀስ ብለህ ና።", "Come slowly.", "PDF L10 ሠ.13; PDF L5 ሸ.9", { forms: [{ am: "ነይ", tr: "ney", en: "come! (to a woman)" }, { am: "ኑ", tr: "nu", en: "come! (to more than one)" }], accept: ["ነይ", "ኑ"] }),
    w("ሂድ", "hid", "go! (to a man)", "verb", "Telling someone what to do", "grammar", "ምሳህን ብላና ሂድ።", "Eat your lunch and go.", "PDF L10 ሐ.2", { forms: [{ am: "ሂጂ", tr: "hiji", en: "go! (to a woman)" }, { am: "ሂዱ", tr: "hidu", en: "go! (to more than one)" }], accept: ["ሂጂ", "ሂዱ"] }),
    w("ብላ", "bila", "eat! (to a man)", "verb", "Telling someone what to do", "grammar", "ምሳህን ብላ።", "Eat your lunch.", "PDF L10 ሐ.2", { forms: [{ am: "ብዪ", tr: "biyi", en: "eat! (to a woman)" }, { am: "ብሉ", tr: "bilu", en: "eat! (to more than one)" }], accept: ["ብዪ", "ብሉ"] }),
    w("ጠብቅ", "tebik", "wait! (to a man)", "verb", "Telling someone what to do", "grammar", "እዚህ ጠብቅ።", "Wait here.", "Built on ጠበቀ (VB line 104); FSI Vol. 1", { forms: [{ am: "ጠብቂ", tr: "tebki", en: "wait! (to a woman)" }, { am: "ጠብቁ", tr: "tebku", en: "wait! (to more than one)" }], accept: ["ጠብቂ", "ጠብቁ"] }),
    w("ተቀመጥ", "tekemet", "sit down! (to a man)", "verb", "Telling someone what to do", "grammar", "እባክህ ተቀመጥ።", "Please sit down.", "Built on ተቀመጠ (VB line 137); FSI Vol. 1", { forms: [{ am: "ተቀመጪ", tr: "tekemechi", en: "sit down! (to a woman)" }, { am: "ተቀመጡ", tr: "tekemetu", en: "sit down! (to more than one)" }], accept: ["ተቀመጪ", "ተቀመጡ"] }),
    w("ስማ", "sima", "listen! (to a man)", "verb", "Telling someone what to do", "grammar", "ስማ! ይህ ጠቃሚ ነው።", "Listen! This is important.", "Built on ሰማ (VB line 14); FSI Vol. 1", { forms: [{ am: "ስሚ", tr: "simi", en: "listen! (to a woman)" }, { am: "ስሙ", tr: "simu", en: "listen! (to more than one)" }], accept: ["ስሚ", "ስሙ"] }),
    w("እባክህ", "ibakih", "please (to a man)", "expr", "Telling someone what to do", "grammar", "እባክህ ተቀመጥ።", "Please sit down.", "FSI Vol. 1", { forms: [{ am: "እባክሽ", tr: "ibakish", en: "please (to a woman)" }, { am: "እባካችሁ", tr: "ibakachihu", en: "please (to more than one)" }], accept: ["እባክሽ", "እባካችሁ"] }),
    w("ልሂድ", "lihid", "let me go", "verb", "Telling someone what to do", "grammar", "ቁርስ በልቼ ልሂድ።", "Let me eat breakfast and go.", "PDF L10 ለ.6"),
    w("እንሂድ", "inhid", "let us go", "verb", "Telling someone what to do", "grammar", "እንሂድ!", "Let's go!", "Built on the pattern of ልሂድ (PDF L10 ለ.6); FSI Vol. 1"),
    w("ይሂድ", "yihid", "let him go; may he go", "verb", "Telling someone what to do", "grammar", "ይሂድ።", "Let him go.", "FSI Vol. 1"),
    w("አትሂድ", "athid", "do not go! (to a man)", "verb", "Telling someone what to do", "grammar", "ዛሬ አትሂድ።", "Do not go today.", "FSI Vol. 1", { forms: [{ am: "አትሂጂ", tr: "athiji", en: "do not go! (to a woman)" }, { am: "አትሂዱ", tr: "athidu", en: "do not go! (to more than one)" }], accept: ["አትሂጂ", "አትሂዱ"] }),
    w("አይጡ", "ayitu", "may they not lack", "verb", "Telling someone what to do", "grammar", "ከመሶቡ አይጡ!", "May they never lack from the mesob!", "VB lines 191–192", { note: "Verbs.docx prints the row እጣ/እጪ/እጡ/ይጡ! and then አይጡ!, which are the jussive forms of አጣ, “to lack”." }),
    w("ይቅርታ", "yikirta", "sorry; excuse me", "expr", "Telling someone what to do", "grammar", "ይቅርታ! ልለፍ።", "Excuse me! Let me pass.", "PDF L2 p.1"),
    w("ቶሎ", "tolo", "quickly", "adv", "Telling someone what to do", "grammar", "ቶሎ ና!", "Come quickly!", "PDF L5 p.10; PDF L10 ሠ.12"),
    w("ቀስ ብለህ", "kes bileh", "slowly (to a man)", "expr", "Telling someone what to do", "grammar", "ቀስ ብለህ ና።", "Come slowly.", "PDF L10 ሠ.13", { forms: [{ am: "ቀስ ብለሽ", tr: "kes bilesh", en: "slowly (to a woman)" }], accept: ["ቀስ ብለሽ"] }),

    // ===== together deck: giving and taking advice =====
    w("ምክር", "mikir", "advice", "noun", "Advice", "together", "ምክር ስጪኝ።", "Give me advice.", "FSI Vol. 1"),
    w("ሰጠ", "sette", "to give", "verb", "Advice", "together", "መድኃኒት ሰጠችኝ።", "She gave me medicine.", "VB line 41"),
    w("አስፈላጊ", "asfelagi", "necessary", "adj", "Advice", "together", "እረፍት አስፈላጊ ነው።", "Rest is necessary.", "FSI Vol. 1"),
    w("ጠቃሚ", "tekami", "useful, important", "adj", "Advice", "together", "ይህ ምክር ጠቃሚ ነው።", "This advice is useful.", "Built on ጠቀመ (VB line 109)"),
    w("እረፍት", "irift", "rest", "noun", "Advice", "together", "እረፍት አድርጊ።", "Take a rest.", "PDF L6 ሠ.4"),
    w("ጤናማ", "tienama", "healthy", "adj", "Advice", "together", "ጤናማ ምግብ ብዪ።", "Eat healthy food.", "Built on ጤና (SI line 3)"),
    w("ስፖርት", "sport", "sport, exercise", "noun", "Advice", "together", "በየቀኑ ስፖርት ሥሪ።", "Do sport every day.", "PDF L6 ለ.6"),
    w("ምግብ", "migib", "food", "noun", "Advice", "together", "ጤናማ ምግብ ብዪ።", "Eat healthy food.", "PDF L4 p.7"),
    w("ሲጋራ", "sigara", "cigarette", "noun", "Advice", "together", "ሲጋራ አታጭሺ።", "Do not smoke.", "FSI Vol. 1"),
    w("እንቅልፍ", "inkilf", "sleep", "noun", "Advice", "together", "በቂ እንቅልፍ አስፈላጊ ነው።", "Enough sleep is necessary.", "Built on ተኛ (VB line 5); FSI Vol. 1")
  ];
  const id = am => { const v = V.find(x => x.am === am); if (!v) throw new Error("no vocab " + am); return v.id; };
  const ids = (...ams) => ams.map(id);
  const deckOf = s => V.filter(v => v.section === s).map(v => v.id);

  const L = {
    id: "lesson09", number: 9, titleAm: "ትምህርት ዘጠኝ", titleEn: "Lesson 9", subtitleEn: "Telling someone what to do: the imperative and the jussive",
    theme: { en: "Health and wellbeing", am: "ጤና እና ደኅንነት" },
    sectionThemes: {
      vocabulary: { en: "The body and how it feels", am: "ሰውነት እና ስሜት" },
      story: { en: "At the clinic with Seble", am: "በሐኪም ቤት" },
      culture: { en: "Healing, old and new", am: "ባሕላዊ እና ዘመናዊ ሕክምና" },
      grammar: { en: "Telling someone what to do", am: "ትእዛዝ" },
      together: { en: "Giving and taking advice", am: "ምክር መስጠት" }
    },
    goals: [
      { am: "ሰውነቴን መጥራት እችላለሁ።", en: "I can name the parts of the body." },
      { am: "የት እንደሚያመኝ መናገር እችላለሁ።", en: "I can say what hurts and how I feel." },
      { am: "ትእዛዝ መስጠት እችላለሁ።", en: "I can tell someone to do something, politely or plainly." },
      { am: "አታድርግ ማለት እችላለሁ።", en: "I can tell someone not to do something." },
      { am: "ምክር መቀበል እችላለሁ።", en: "I can follow a doctor's advice and ask questions about it." }
    ],
    warmup: [
      { am: "ዛሬ እንዴት ነሽ? ደህና ነሽ?", en: "How are you today? Are you well?" },
      { am: "ምንሽን ያመሻል?", en: "What is hurting you?" },
      { am: "ሐኪም ቤት ሄደሽ ታውቂያለሽ?", en: "Have you ever been to a clinic?" }
    ],
    vocab: V,
    // Words used in this lesson that are not Lesson 9 vocabulary. See the note in content/lesson01.js.
    // Nearly all the imperative and jussive forms below come from FSI, not from the learner's files;
    // their exercise items carry needsReview.
    allowWords: [
      // imperative forms
      "ነይ", "ኑ", "ሂጂ", "ሂዱ", "ብዪ", "ብሉ", "ጠብቂ", "ጠብቁ", "ተቀመጪ", "ተቀመጡ", "ስሚ", "ስሙ", "ጠጪ", "ጠጡ",
      "ውሰጂ", "ውሰድ", "ውሰዱ", "ታጠቢ", "ታጠብ", "ታጠቡ", "ክፈቺ", "ክፈት", "ክፈቱ", "እረፊ", "እረፍ", "እረፉ",
      "ተኚ", "ተኛ", "ተኙ", "አድርጊ", "አድርግ", "አድርጉ", "ሥሪ", "ሥራ", "ሥሩ", "ስጪኝ", "ስጠኝ", "ስጡኝ", "ጻፊ", "ጻፍ",
      "ና", "ሂድ", "ብላ", "እባክሽ", "እባካችሁ", "ንገሪኝ", "ንገረኝ", "አሳዪኝ", "አሳየኝ",
      // negative imperatives
      "አትሂዱ", "አትሂጂ", "አትብላ", "አትብዪ", "አትብሉ", "አትምጣ", "አትምጪ", "አትምጡ", "አትፍሪ", "አትፍራ", "አትፍሩ",
      "አታጭሺ", "አታጭስ", "አታጭሱ", "አትጠጪ", "አትጠጣ", "አትሥሪ", "አትሥራ", "አትረሺ", "አትርሳ",
      // jussive forms
      "ልብላ", "ልጠጣ", "ልምጣ", "ልሥራ", "ልለፍ", "ልንገርሽ", "እንብላ", "እንጠጣ", "እንሥራ", "እንገናኝ", "እንመለስ",
      "ይምጣ", "ይብላ", "ይጠጣ", "ይሥራ", "ይሂዱ", "ይምጡ", "ይብሉ", "ይቀመጡ", "ትምጣ", "ትሂድ", "እጣ", "እጪ", "እጡ", "ይጡ",
      // እንድ- + jussive
      "እንድሄድ", "እንድመጣ", "እንድበላ", "እንድታርፊ", "እንድትመጣ", "እንድትመጪ", "እንድንሄድ", "ይፈልጋል", "ትፈልጋለች", "እፈልጋለሁ",
      // impersonal and feeling verbs with their endings
      "አመመኝ", "አመመሽ", "አመመህ", "አመመው", "አመማት", "ያመኛል", "ያመሻል", "ያመዋል", "ምንሽን", "ምንህን", "ተሻለኝ", "ተሻለሽ",
      "ተሻለው", "ደከመኝ", "ደከማት", "ራበኝ", "ጠማኝ", "በረደኝ", "ገባኝ", "ደስ", "ብሎኛል", "ይዞኛል", "ይዞታል",
      // body parts with possessive and object endings
      "ራሴን", "ራሷን", "ሆዴን", "ሆዷን", "እግሬን", "እግሯን", "እጄን", "እጅሽን", "እጁን", "ዓይኔን", "ጆሮዬን", "ጥርሴን", "አፍሽን",
      "ገላህን", "ገላሽን", "ሕመሙ", "ሕመሟ", "ትኩሳቱ", "መድኃኒቱን", "ክኒኑን", "ነርሷ", "ታካሚው", "ሐኪሙን", "ሐኪሟ",
      // words from other lessons used in examples and answers
      "ጠየቅሁ", "ጠየቀች", "መጣች", "መጣ", "ሄደች", "ሄድኩ", "ወሰዱ", "ሰጠችኝ", "አዳነ", "ዳንኩ", "ተሻለ", "አረፍኩ",
      "እሄዳለሁ", "እመጣለሁ", "እጠጣለሁ", "አለብኝ", "አለኝ", "የለኝም", "አልችልም", "እችላለሁ", "እፈልጋለሁ", "አልፈልግም",
      "ብዙ", "ትንሽ", "ጥሩ", "ከባድ", "ቀላል", "አዲስ", "ግን", "ስለዚህ", "ዛሬ", "ነገ", "ትላንት", "ጠዋት", "ማታ", "ሰዓት",
      "ማርታ", "አበበ", "ጌታቸው", "ሽፍን", "አቶ", "ወይዘሮ", "ቦሌ", "አዲስ አበባ", "ኢትዮጵያ", "ቤት", "እቤት", "ሁለት", "ሦስት",
      "ቀን", "ሳምንት", "ወር", "ዓመት", "እንጀራ", "ቡና", "ሻይ", "ወደ", "እዚህ", "እዚያ", "አዎ", "አይ", "እሺ", "ቀስ", "ብለሽ",
      // the culture reading
      "ሕክምና", "ደኅንነት", "ደህንነት", "ሰዎች", "ይሄዳሉ", "ያምናሉ", "ይጠጣሉ", "ይጸልያሉ", "አሉ", "አንድ", "አሥራ",
      "ጊዮርጊስ", "ንጉሥ", "ዘጠኝ", "ሺህ", "ሺ", "መቶ", "ሰባ", "ስምንት", "ዓለም", "ቅርስ", "ዩኔስኮ", "ዘጠና", "ጥንታዊ",
      "ተራራ", "ቦታ", "የተሠራ", "ተሠራ", "ሠራ", "አዲስ", "ኢየሩሳሌም", "ሐይማኖት", "ሃይማኖት", "ክርስቲያን", "ኦርቶዶክስ",
      "ዘመን", "ዘጠኝ", "አብያተ", "ክርስቲያናት", "ሙስሊም", "መስጊድ", "ሐኪሞች", "ጤናማ",
      // goal and section labels
      "ሰውነቴን", "መጥራት", "እንደሚያመኝ", "አታድርግ", "ማለት", "መቀበል", "ስሜት", "ትእዛዝ", "መስጠት", "ንግግር",
      // bare endings and stems quoted inside the explanations
      "ል", "እን", "ይ", "አት", "እንድ", "ህ", "ሽ", "ኡ", "ኢ", "ም", "ኝ",
      // more imperative, jussive and እንድ- forms used in the tables and answers
      "ይጠጡ", "ይውሰዱ", "ይጠብቁ", "ይስሙ", "ያርፉ", "አይሂዱ", "አትጠጡ", "አትርሱ", "አትነይ", "አትውሰጂ",
      "አትጨነቂ", "አትቸኩዪ", "አቁሚ", "ደውዪ", "ደውዪላት", "አምጪልኝ", "ልውሰድ", "ላምጣ", "እባክዎ",
      "እንድትሄድ", "እንድትሄጂ", "እንዳርፍ", "እንድጽፍ",
      // the dictionary forms named in the grammar explanations
      "ጠበቀ", "አጣ", "የለ",
      // ordinary verbs and phrases in the story, the culture reading and the exercises
      "ታውቂያለሽ", "ታጠብክ", "በልቼ", "አለብሽ", "አለባት", "ጀምሮ", "አላመመኝም", "ካላመመሽ", "ሰጠቻት", "ትጠጫለች",
      "ሲታመም", "ይጠብቃል", "ይጠይቃሉ", "ግዴታ", "ይጠቀማል", "ይሄዳል", "ዕውቀት", "ሲናገር", "አይልም", "ይላል",
      "ካመመህ", "መዘገበው", "ወጣች", "አመጣች", "አለች", "በላች", "ወሰደች", "ሾርባ", "ሾርባውን", "አይዋጥም",
      "አልራበኝም", "እበላለሁ", "ባዶ", "በኋላ", "ከበላሽ", "ማንኪያ", "ሽሮፕ", "ለሳልስ", "ይኸው", "ይኸውልህ",
      "ሰማንያ", "ብር", "ይህን", "ፋርማሲስት", "ሌላ", "ጓደኛ", "ሞቅ", "ያለ", "ግቢ", "አትቸኩል",
      // the Lalibela profile
      "በአማራ", "ክልል", "በሰሜን", "የተሠሩ", "አሠራቸው", "ሕዝቡ", "መላእክት", "ረዱት",
      // the grammar point headings
      "አሉታዊ"
    ],
    sections: {}
  };

  // ================= VOCABULARY =================
  L.sections.vocabulary = {
    deck: deckOf("vocabulary"),
    practice: [
      { id: "l09-vocab-p1", type: "oddOneOut", prompt: "Three of these are parts of the body. Which one is not?", options: ["ራስ", "ሆድ", "ጥርስ", "ክኒን"], answer: 3, explanation: "ክኒን is a tablet. Head, stomach and tooth are body parts.", source: "original" },
      { id: "l09-vocab-p2", type: "oddOneOut", prompt: "Which one is not a symptom?", options: ["ትኩሳት", "ሳል", "ጉንፋን", "ነርስ"], answer: 3, explanation: "ነርስ is a nurse. Fever, cough and a cold are symptoms.", source: "original" },
      { id: "l09-vocab-p3", type: "oddOneOut", prompt: "Three of these you would find at a clinic. Which one would you not?", options: ["ሐኪም", "መርፌ", "መድኃኒት", "ገዳም"], answer: 3, explanation: "ገዳም is a monastery. The other three belong to a clinic.", source: "original" },
      { id: "l09-vocab-p4", type: "matching", prompt: "Match the body part with its English name.", pairs: [{ left: "ራስ", right: "head" }, { left: "ሆድ", right: "stomach" }, { left: "እጅ", right: "hand" }, { left: "እግር", right: "foot, leg" }, { left: "ዓይን", right: "eye" }, { left: "ጆሮ", right: "ear" }, { left: "ጥርስ", right: "tooth" }, { left: "አፍ", right: "mouth" }], explanation: "እጅ and እግር are the two you already had, from the Lesson 5 word list.", source: "PDF L5 p.10; FSI Vol. 1" },
      { id: "l09-vocab-p5", type: "matching", prompt: "Match each complaint with what the doctor might say.", pairs: [{ left: "ራሴን አመመኝ።", right: "ሁለት ክኒን ውሰጂ።" }, { left: "ትኩሳት አለብኝ።", right: "ተኚ እና እረፊ።" }, { left: "ውኃ ጠማኝ።", right: "ብዙ ውኃ ጠጪ።" }, { left: "ደከመኝ።", right: "እረፍት አድርጊ።" }, { left: "ሳል አለብኝ።", right: "ሲጋራ አታጭሺ።" }, { left: "ሆዴን አመመኝ።", right: "ጤናማ ምግብ ብዪ።" }], explanation: "All the doctor's replies are imperatives addressed to a woman, which is this lesson's grammar.", source: "original; FSI Vol. 1" },
      { id: "l09-vocab-p6", type: "fillDialogue", prompt: "Complete the conversation at the clinic.", lines: [{ speaker: "ሰብለ", text: "ሽፍን፣ ምንሽን ___?" }, { speaker: "ሽፍን", text: "___ አመመኝ። ትኩሳትም አለብኝ።" }, { speaker: "ሰብለ", text: "ስንት ቀን ሆኖሻል? ___ አለሽ?" }, { speaker: "ሽፍን", text: "ሁለት ቀን። ___ የለኝም።" }, { speaker: "ሰብለ", text: "እሺ። ሁለት ___ ውሰጂ።" }], bank: ["አመመሽ", "ራሴን", "ሳል", "ሳል", "ክኒን"], answer: ["አመመሽ", "ራሴን", "ሳል", "ሳል", "ክኒን"], explanation: "ምንሽን አመመሽ? is the standard opening question, straight from PDF Lesson 5 ሸ.7.", source: "original (patterns from PDF L5 ሸ)" },
      { id: "l09-vocab-p7", type: "fillBlanks", prompt: "Fill in the body part.", text: "___ አመመኝ። (head) · ___ አመመኝ። (stomach) · ___ አመመኝ። (tooth)", answer: ["ራሴን", "ሆዴን", "ጥርሴን"], explanation: "The body part takes the possessive -ኤ and then the object -ን.", source: "PDF L5 ሸ.7 pattern; FSI Vol. 1" },
      { id: "l09-vocab-p8", type: "type", mode: "en", prompt: "What does ምንሽን አመመሽ? mean, word for word?", answer: "what of yours hurt you", accept: ["what hurts you", "what is hurting you", "what of yours is hurting", "what part of you hurts"], explanation: "The verb አመመ takes an object ending: the pain is doing something to you.", source: "PDF L5 ሸ.7" },
      { id: "l09-vocab-p9", type: "type", prompt: "Write in Amharic: “I have a fever.”", answer: "ትኩሳት አለብኝ።", accept: ["ትኩሳት አለብኝ"], answerTr: "tikusat alebign", explanation: "Symptoms use አለብኝ, the “it is on me” frame from Lesson 8.", source: "FSI Vol. 1; PDF L8 pattern" },
      { id: "l09-vocab-p10", type: "open", prompt: "Write five sentences describing how you feel: three complaints and two things that are fine.", modelAnswer: "ራሴን አመመኝ።\nትኩሳት አለብኝ።\nደከመኝ።\nግን ሆዴን አላመመኝም።\nትንሽ ተሻለኝ።", modelAnswerEn: "I have a headache. I have a fever. I am tired. But my stomach does not hurt. I feel a little better.", checklist: ["Three complaints", "Two positives", "At least one አመመኝ and one አለብኝ"], source: "PDF L5 ሸ" }
    ],
    communication: [
      { id: "l09-vocab-c1", type: "rolePlay", prompt: "Role-play: you are at the clinic and ሰብለ is the doctor.", partnerName: "ሰብለ", meName: "ሽፍን", start: "start",
        nodes: {
          start: { partner: "ሽፍን! ነይ ግቢ። ተቀመጪ። ምንሽን አመመሽ?", partnerEn: "Shifin! Come in. Sit down. What is hurting you?", choices: [{ text: "ራሴን አመመኝ። ትኩሳትም አለብኝ።", en: "I have a headache. I have a fever too.", next: "n1" }, { text: "ሆዴን አመመኝ። ትላንት ጀምሮ።", en: "My stomach hurts. Since yesterday.", next: "n1" }] },
          n1: { partner: "ስንት ቀን ሆኖሻል?", partnerEn: "How many days has it been?", choices: [{ text: "ሁለት ቀን ሆኖኛል።", en: "It has been two days.", next: "n2" }, { text: "ከትላንት ጀምሮ ነው።", en: "Since yesterday.", next: "n2" }] },
          n2: { partner: "እሺ። አፍሽን ክፈቺ። … ጥሩ። ሳል አለሽ?", partnerEn: "All right. Open your mouth. … Good. Do you have a cough?", choices: [{ text: "አዎ፤ ትንሽ ሳል አለብኝ።", en: "Yes, I have a slight cough.", next: "n3" }, { text: "አይ፤ ሳል የለኝም።", en: "No, I have no cough.", next: "n3" }] },
          n3: { partner: "ከባድ አይደለም። ሁለት ክኒን ውሰጂ፤ ብዙ ውኃ ጠጪ፤ እረፊ። ገባሽ?", partnerEn: "It is not serious. Take two tablets, drink a lot of water, and rest. Do you understand?", choices: [{ text: "ገባኝ። መርፌ አለ?", en: "I understand. Is there an injection?", next: "n4" }, { text: "ገባኝ። ስንት ቀን መድኃኒቱን ልውሰድ?", en: "I understand. How many days should I take the medicine?", next: "n4" }] },
          n4: { partner: "መርፌ የለም። አትፍሪ! ሦስት ቀን ውሰጂ። ካላመመሽ አቁሚ።", partnerEn: "There is no injection. Do not be afraid! Take it for three days. If it stops hurting, stop.", typed: true, model: "አመሰግናለሁ ሰብለ። ነገ ልምጣ?", next: "end" },
          end: { partner: "አትምጪ! ዕረፊ። ካልተሻለሽ ደውዪ።", partnerEn: "Do not come! Rest. If you are not better, telephone.", end: true, note: "Every line the doctor says is an imperative. Run it again and take the other branch." }
        }, source: "original (patterns from PDF L5 ሸ and PDF L10 ሐ.2, ሠ.13)" },
      { id: "l09-vocab-c2", type: "open", prompt: "Write-it: you are the doctor. A patient has a cold and a cough. Write six instructions to them, as a woman.", modelAnswer: "ብዙ ውኃ ጠጪ።\nሁለት ክኒን ውሰጂ።\nጤናማ ምግብ ብዪ።\nበቂ እንቅልፍ ተኚ።\nሲጋራ አታጭሺ።\nዛሬ ወደ ሥራ አትሂጂ።", modelAnswerEn: "Drink a lot of water. Take two tablets. Eat healthy food. Get enough sleep. Do not smoke. Do not go to work today.", checklist: ["Six instructions", "All addressed to a woman", "At least two negatives with አት-"], source: "original; FSI Vol. 1" },
      { id: "l09-vocab-c3", type: "tutorCard", title: "At the clinic, both sides", task: "Speaking preparation for a teacher or friend. Part 1: you are the patient. Describe three symptoms, say how long you have had them, and answer the doctor's questions. Part 2: swap. As the doctor, give eight instructions, at least three of them negative. Part 3: your partner gives you an instruction and you either agree or say you cannot and why.", phrases: [{ am: "ምንሽን አመመሽ? / ምንህን አመመህ?", en: "What is hurting you?" }, { am: "ራሴን / ሆዴን / ጥርሴን አመመኝ።", en: "My head / stomach / tooth hurts." }, { am: "ትኩሳት አለብኝ። ሳል አለብኝ።", en: "I have a fever. I have a cough." }, { am: "ስንት ቀን ሆኖሻል?", en: "How many days has it been?" }, { am: "ተቀመጪ። አፍሽን ክፈቺ።", en: "Sit down. Open your mouth." }, { am: "ብዙ ውኃ ጠጪ። እረፊ።", en: "Drink a lot of water. Rest." }, { am: "ሲጋራ አታጭሺ። ዛሬ አትሂጂ።", en: "Do not smoke. Do not go today." }, { am: "ካልተሻለሽ ደውዪ።", en: "If you are not better, telephone." }], modelAnswers: [{ am: "ራሴን አመመኝ። ትኩሳት አለብኝ። ከትላንት ጀምሮ ነው። እንቅልፍ የለኝም።", en: "I have a headache. I have a fever. It has been since yesterday. I am not sleeping." }, { am: "ተቀመጪ። አፍሽን ክፈቺ። ሁለት ክኒን ውሰጂ። ብዙ ውኃ ጠጪ። እረፊ። ሲጋራ አታጭሺ። ዛሬ ወደ ሥራ አትሂጂ። ካልተሻለሽ ደውዪ።", en: "Sit down. Open your mouth. Take two tablets. Drink a lot of water. Rest. Do not smoke. Do not go to work today. If you are not better, telephone." }], source: "original" }
    ],
    canDo: { id: "l09-vocab-cando", type: "canDo", source: "original", statement: { am: "የት እንደሚያመኝ መናገር እችላለሁ።", en: "I can say what hurts and how I feel." }, task: { type: "type", prompt: "Prove it: write “I have a headache and a fever” in Amharic.", answer: "ራሴን አመመኝ፤ ትኩሳትም አለብኝ።", accept: ["ራሴን አመመኝ ትኩሳትም አለብኝ።", "ራሴን አመመኝ፤ ትኩሳት አለብኝ።", "ራሴን አመመኝ። ትኩሳት አለብኝ።"], answerTr: "rasien ammemegn, tikusatim alebign", explanation: "The pain takes an object ending; the fever takes አለብኝ.", source: "PDF L5 ሸ.7; FSI Vol. 1" } }
  };

  // ================= STORY =================
  L.sections.story = {
    deck: deckOf("story"),
    episode: {
      title: { am: "በሐኪም ቤት", en: "At the clinic" },
      previously: "Shifin has been in Addis Ababa for nearly a year. Seble, who married Abebe, is a doctor at the clinic in Bole where Ato Getachew works. Shifin has never had to see a doctor here before.",
      cast: ["ሽፍን", "ሰብለ", "ማርታ"],
      lines: [
        { speaker: "", am: "ማክሰኞ ጠዋት ነው። ሽፍን ደህና አይደለችም። ማርታ ደወለች።", en: "It is Tuesday morning. Shifin is not well. Martha telephoned." },
        { speaker: "ማርታ", am: "ሽፍን! ዛሬ ትምህርት አለን። የት ነሽ?", en: "Shifin! We have class today. Where are you?" },
        { speaker: "ሽፍን", am: "እቤት ነኝ። ደህና አይደለሁም። ራሴን አመመኝ።", en: "I am at home. I am not well. I have a headache." },
        { speaker: "ማርታ", am: "ወይኔ! ትኩሳት አለብሽ?", en: "Oh no! Do you have a fever?" },
        { speaker: "ሽፍን", am: "አዎ፤ ትኩሳት አለብኝ። ሳልም አለብኝ። ትላንት ጀምሮ ነው።", en: "Yes, I have a fever. I have a cough too. It has been since yesterday." },
        { speaker: "ማርታ", am: "ወደ ትምህርት አትምጪ! እቤት ተኚ። ወደ ሐኪም ቤት ሂጂ።", en: "Do not come to class! Stay in bed at home. Go to the clinic." },
        { speaker: "ሽፍን", am: "የትኛው ሐኪም ቤት?", en: "Which clinic?" },
        { speaker: "ማርታ", am: "ቦሌ ሂጂ። ሰብለ እዚያ ናት። ደውዪላት!", en: "Go to Bole. Seble is there. Telephone her!" },
        { speaker: "", am: "ከሰዓት በኋላ ሽፍን ወደ ሐኪም ቤት ሄደች። ሰብለ ጠበቀቻት።", en: "In the afternoon Shifin went to the clinic. Seble was waiting for her." },
        { speaker: "ሰብለ", am: "ሽፍን! ነይ ግቢ። እባክሽ ተቀመጪ።", en: "Shifin! Come in. Please sit down." },
        { speaker: "ሽፍን", am: "አመሰግናለሁ ሰብለ።", en: "Thank you, Seble." },
        { speaker: "ሰብለ", am: "ምንሽን አመመሽ?", en: "What is hurting you?" },
        { speaker: "ሽፍን", am: "ራሴን አመመኝ። ትኩሳት እና ሳል አለብኝ።", en: "I have a headache. I have a fever and a cough." },
        { speaker: "ሰብለ", am: "ስንት ቀን ሆኖሻል?", en: "How many days has it been?" },
        { speaker: "ሽፍን", am: "ሁለት ቀን ሆኖኛል። ማታ እንቅልፍ የለኝም።", en: "It has been two days. At night I cannot sleep." },
        { speaker: "ሰብለ", am: "እሺ። አፍሽን ክፈቺ። … ጥሩ። አሁን ተኚ።", en: "All right. Open your mouth. … Good. Now lie down." },
        { speaker: "", am: "ሰብለ ሽፍንን መረመረች። ትኩሳቷን ለካች።", en: "Seble examined Shifin. She took her temperature." },
        { speaker: "ሰብለ", am: "ከባድ አይደለም። ጉንፋን ነው። ሦስት ቀን ውስጥ ትድኚያለሽ።", en: "It is not serious. It is a cold. You will be better within three days." },
        { speaker: "ሽፍን", am: "እግዚአብሔር ይመስገን! መርፌ አለ?", en: "Thank God! Is there an injection?" },
        { speaker: "ሰብለ", am: "መርፌ የለም። አትፍሪ! ክኒን ብቻ ነው።", en: "There is no injection. Do not be afraid! It is only tablets." },
        { speaker: "ሽፍን", am: "ጥሩ። ምን ላድርግ?", en: "Good. What should I do?" },
        { speaker: "ሰብለ", am: "ስሚ። ቀኑን ሦስት ጊዜ ሁለት ክኒን ውሰጂ። ብዙ ውኃ ጠጪ። እረፊ።", en: "Listen. Take two tablets three times a day. Drink a lot of water. Rest." },
        { speaker: "ሽፍን", am: "ወደ ሥራ ልሂድ?", en: "Should I go to work?" },
        { speaker: "ሰብለ", am: "አትሂጂ! ሁለት ቀን እቤት ተቀመጪ። ጤናማ ምግብ ብዪ።", en: "Do not go! Stay at home for two days. Eat healthy food." },
        { speaker: "ሽፍን", am: "እሺ። ቡና ልጠጣ?", en: "All right. Can I drink coffee?" },
        { speaker: "ሰብለ", am: "ትንሽ ብቻ። ብዙ አትጠጪ! ውኃ ይሻላል።", en: "Only a little. Do not drink a lot! Water is better." },
        { speaker: "ሽፍን", am: "ገባኝ። ካልተሻለኝስ?", en: "I understand. And if I do not get better?" },
        { speaker: "ሰብለ", am: "ካልተሻለሽ ደውዪልኝ። ወይም ነይ። ቀጠሮ አያስፈልግም።", en: "If you are not better, telephone me. Or come. You do not need an appointment." },
        { speaker: "ሽፍን", am: "በጣም አመሰግናለሁ ሰብለ።", en: "Thank you very much, Seble." },
        { speaker: "ሰብለ", am: "ምንም አይደለም። ደህና እደሪ። ዕረፊ!", en: "It is nothing. Good night. Rest!" },
        { speaker: "", am: "ሽፍን ከሐኪም ቤት ወጣች። ወደ መድኃኒት ቤት ሄደች።", en: "Shifin came out of the clinic. She went to the pharmacy." },
        { speaker: "ሽፍን", am: "ሰላም። ይህን መድኃኒት እፈልጋለሁ።", en: "Hello. I need this medicine." },
        { speaker: "ፋርማሲስት", am: "እሺ። ትንሽ ጠብቂ። … ይኸው። ሦስት ቀን ውሰጂ።", en: "All right. Wait a little. … Here it is. Take it for three days." },
        { speaker: "ሽፍን", am: "ስንት ነው?", en: "How much is it?" },
        { speaker: "ፋርማሲስት", am: "ሰማንያ ብር ነው።", en: "It is eighty birr." },
        { speaker: "ሽፍን", am: "ይኸውልህ። አመሰግናለሁ። ለሳልስ ምን አለ?", en: "Here you are. Thank you. And for the cough, what is there?" },
        { speaker: "ፋርማሲስት", am: "ይህ ሽሮፕ አለ። ማታ አንድ ማንኪያ ጠጪ።", en: "There is this syrup. Drink one spoonful at night." },
        { speaker: "ፋርማሲስት", am: "ምግብ ከበላሽ በኋላ ውሰጂ። ባዶ ሆድ አትውሰጂ።", en: "Take it after you have eaten. Do not take it on an empty stomach." },
        { speaker: "ሽፍን", am: "ገባኝ። አመሰግናለሁ።", en: "I understand. Thank you." },
        { speaker: "ፋርማሲስት", am: "ደህና ሁኚ። ቶሎ ትድኚያለሽ፤ አትጨነቂ።", en: "Goodbye. You will get better soon; do not worry." },
        { speaker: "", am: "ማታ ማርታ ወደ ሽፍን ቤት መጣች። ሾርባ አመጣች።", en: "In the evening Martha came to Shifin's house. She brought soup." },
        { speaker: "ማርታ", am: "ሽፍን! ሰብለ ምን አለች?", en: "Shifin! What did Seble say?" },
        { speaker: "ሽፍን", am: "ጉንፋን ነው አለች። ክኒን ሰጠችኝ።", en: "She said it is a cold. She gave me tablets." },
        { speaker: "ማርታ", am: "ጥሩ። ይህን ሾርባ ብዪ። ሞቅ ያለ ነው።", en: "Good. Eat this soup. It is warm." },
        { speaker: "ሽፍን", am: "አመሰግናለሁ ማርታ። አልራበኝም ግን።", en: "Thank you, Martha. But I am not hungry." },
        { speaker: "ማርታ", am: "ትንሽ ብዪ! ባዶ ሆድ መድኃኒት አይዋጥም።", en: "Eat a little! Medicine does not go down on an empty stomach." },
        { speaker: "ሽፍን", am: "እሺ። ትንሽ እበላለሁ።", en: "All right. I will eat a little." },
        { speaker: "ማርታ", am: "ጥሩ። ሌላ ምን ትፈልጊያለሽ? ውኃ ላምጣ? ሻይ ላፍላ?", en: "Good. What else do you need? Shall I bring water? Shall I make tea?" },
        { speaker: "ሽፍን", am: "አዎ፤ እባክሽ። ውኃ አምጪልኝ።", en: "Yes, please. Bring me water." },
        { speaker: "ማርታ", am: "አሁን ተኚ። ነገ እመጣለሁ። አትጨነቂ።", en: "Now sleep. I will come tomorrow. Do not worry." },
        { speaker: "ሽፍን", am: "ማርታ፣ በጣም አመሰግናለሁ። ጓደኛ ጥሩ ነገር ነው።", en: "Martha, thank you very much. A friend is a good thing." },
        { speaker: "", am: "ሽፍን ሾርባውን በላች። መድኃኒቱን ወሰደች። ቶሎ ተኛች።", en: "Shifin ate the soup. She took the medicine. She went to sleep early." },
        { speaker: "", am: "በሦስተኛው ቀን ተሻላት። ማርታ ደወለች።", en: "On the third day she felt better. Martha telephoned." },
        { speaker: "ማርታ", am: "ሽፍን! ተሻለሽ?", en: "Shifin! Are you better?" },
        { speaker: "ሽፍን", am: "አዎ፤ ተሻለኝ! ነገ ወደ ትምህርት እመጣለሁ።", en: "Yes, I am better! Tomorrow I will come to class." },
        { speaker: "ማርታ", am: "በጣም ደስ ብሎኛል! ግን ቶሎ አትምጪ። እረፊ።", en: "I am very glad! But do not come too soon. Rest." }
      ],
      glossary: { "ወይኔ": "oh no!", "ሳልም": "a cough too", "ደውዪላት": "telephone her!", "ጠበቀቻት": "she waited for her", "ግቢ": "come in! (to a woman)", "መረመረች": "she examined", "ትኩሳቷን": "her temperature", "ለካች": "she measured", "ትድኚያለሽ": "you will get better", "ላድርግ": "should I do", "ቀኑን": "in the day", "ጊዜ": "time, occasion", "ይሻላል": "it is better", "ካልተሻለኝስ": "and if I do not get better?", "ካልተሻለሽ": "if you are not better", "ደውዪልኝ": "telephone me!", "ወይም": "or", "አያስፈልግም": "it is not needed", "ተኛች": "she went to bed", "በሦስተኛው": "on the third", "ተሻላት": "she felt better", "እንቅልፍ": "sleep", "ሆኖሻል": "it has been for you", "ሆኖኛል": "it has been for me", "ሽፍንን": "Shifin (as object)", "ልሂድ": "should I go", "ልጠጣ": "may I drink", "ዕረፊ": "rest!", "ብቻ": "only", "ወጣች": "she went out", "መድኃኒት ቤት": "pharmacy", "ይህን": "this (as object)", "ፋርማሲስት": "pharmacist", "ይኸው": "here it is", "ሰማንያ": "eighty", "ብር": "birr, the Ethiopian currency", "ይኸውልህ": "here you are (to a man)", "ለሳልስ": "and for the cough?", "ሽሮፕ": "syrup", "ማንኪያ": "spoon, spoonful", "ከበላሽ": "after you (f.) have eaten", "በኋላ": "after", "ባዶ": "empty", "አትውሰጂ": "do not take! (to a woman)", "ሾርባ": "soup", "ሾርባውን": "the soup (as object)", "አመጣች": "she brought", "አለች": "she said", "ሞቅ ያለ": "warm", "አልራበኝም": "I am not hungry", "አይዋጥም": "it does not go down", "እበላለሁ": "I will eat", "ሌላ": "other, else", "ላምጣ": "shall I bring?", "አምጪልኝ": "bring me! (to a woman)", "አትጨነቂ": "do not worry! (to a woman)", "ጓደኛ": "friend", "በላች": "she ate", "ወሰደች": "she took", "ላፍላ": "shall I make (tea)?", "ሁኚ": "be! (to a woman)" },
      newWords: ids("ትኩሳት", "ሳል", "ጉንፋን", "ክኒን", "መርፌ")
    },
    expressions: [
      { group: "Saying you are ill", am: "ደህና አይደለሁም። ራሴን አመመኝ።", en: "I am not well. I have a headache." },
      { group: "Saying you are ill", am: "ትኩሳት እና ሳል አለብኝ።", en: "I have a fever and a cough." },
      { group: "The doctor asks", am: "ምንሽን አመመሽ?", en: "What is hurting you?" },
      { group: "The doctor asks", am: "ስንት ቀን ሆኖሻል?", en: "How many days has it been?" },
      { group: "The doctor instructs", am: "ተቀመጪ። አፍሽን ክፈቺ። ተኚ።", en: "Sit down. Open your mouth. Lie down." },
      { group: "The doctor instructs", am: "ክኒን ውሰጂ። ብዙ ውኃ ጠጪ። እረፊ።", en: "Take tablets. Drink a lot of water. Rest." },
      { group: "The doctor forbids", am: "አትሂጂ! ብዙ አትጠጪ! አትፍሪ!", en: "Do not go! Do not drink a lot! Do not be afraid!" },
      { group: "Asking permission", am: "ወደ ሥራ ልሂድ? ቡና ልጠጣ?", en: "Should I go to work? May I drink coffee?" },
      { group: "If it gets worse", am: "ካልተሻለሽ ደውዪልኝ።", en: "If you are not better, telephone me." },
      { group: "Getting better", am: "ተሻለሽ? — አዎ፤ ተሻለኝ።", en: "Are you better? — Yes, I am better." }
    ],
    comprehension: [
      { id: "l09-story-q1", type: "whoSaid", prompt: "Who said it?", line: "ወደ ትምህርት አትምጪ! እቤት ተኚ። ወደ ሐኪም ቤት ሂጂ።", options: ["ሰብለ", "ማርታ", "ሽፍን"], answer: 1, explanation: "Martha, on the telephone in the morning.", source: "original" },
      { id: "l09-story-q2", type: "whoSaid", prompt: "Who said it?", line: "ከባድ አይደለም። ጉንፋን ነው።", options: ["ማርታ", "ሽፍን", "ሰብለ"], answer: 2, explanation: "Seble the doctor, after examining her.", source: "original" },
      { id: "l09-story-q3", type: "trueFalse", prompt: "True or false?", statement: "ሽፍን ትኩሳት እና ሳል አለባት።", answer: true, explanation: "She says ትኩሳት እና ሳል አለብኝ።", source: "original" },
      { id: "l09-story-q4", type: "trueFalse", prompt: "True or false?", statement: "ሰብለ መርፌ ሰጠቻት።", answer: false, correction: "መርፌ የለም። ክኒን ብቻ ነው።", explanation: "Seble says there is no injection, only tablets.", source: "original" },
      { id: "l09-story-q5", type: "trueFalse", prompt: "True or false?", statement: "ሰብለ ቡና አትጠጪ አለች።", answer: false, correction: "ትንሽ ብቻ ትጠጫለች። ብዙ ግን አትጠጪ አለች።", explanation: "A little is allowed; a lot is not.", source: "original" },
      { id: "l09-story-q6", type: "mcq", prompt: "How many tablets, how often?", options: ["one tablet once a day", "two tablets three times a day", "three tablets twice a day", "two tablets once a day"], answer: 1, explanation: "ቀኑን ሦስት ጊዜ ሁለት ክኒን ውሰጂ።", source: "original" },
      { id: "l09-story-q7", type: "mcq", prompt: "What does Seble tell Shifin to do if she does not get better?", options: ["go to another clinic", "telephone her or come, with no appointment", "wait a week", "take more tablets"], answer: 1, explanation: "ካልተሻለሽ ደውዪልኝ። ወይም ነይ። ቀጠሮ አያስፈልግም።", source: "original" },
      { id: "l09-story-q8", type: "mcq", prompt: "On which day did Shifin feel better?", options: ["the same day", "the second day", "the third day", "after a week"], answer: 2, explanation: "በሦስተኛው ቀን ተሻላት።", source: "original" },
      { id: "l09-story-q9", type: "order", prompt: "Put the day in order.", items: ["ማርታ ጠዋት ደወለች።", "ሽፍን፦ “ራሴን አመመኝ።”", "ሽፍን ወደ ሐኪም ቤት ሄደች።", "ሰብለ፦ “አፍሽን ክፈቺ።”", "ሰብለ፦ “ሁለት ክኒን ውሰጂ።”", "በሦስተኛው ቀን ተሻላት።"], explanation: "The call, the complaint, the clinic, the examination, the prescription, the recovery.", source: "original" }
    ],
    expansion: [
      { id: "l09-story-x1", type: "open", prompt: "Predict: Shifin goes back to class. Write three sentences about what Martha tells her to do.", modelAnswer: "ማርታ፦ “ቀስ ብለሽ ነይ። ብዙ አትሥሪ። ውኃ ጠጪ።”", modelAnswerEn: "Martha says: “Come slowly. Do not work too much. Drink water.”", checklist: ["Three imperatives", "All addressed to a woman", "At least one negative with አት-"], source: "original" },
      { id: "l09-story-x2", type: "open", prompt: "Your opinion: Seble says no appointment is needed if Shifin gets worse. Is that better or worse than a booking system? One or two sentences.", modelAnswer: "ጥሩ ነው። ሰው ሲታመም ቶሎ ይሄዳል። ግን ብዙ ሰው ይጠብቃል።", modelAnswerEn: "It is good: someone who is ill can go straight away. But it means a long wait.", checklist: ["Gave an opinion", "Gave one reason"], source: "original" },
      { id: "l09-story-x3", type: "info", prompt: "Cultural note", am: "በኢትዮጵያ ሰው ሲታመም ቤተሰብ እና ጓደኛ ይጠይቃሉ። መጠየቅ ግዴታ ነው።", en: "One word in this lesson does double duty and it is worth knowing why. ጠየቀ means “to ask”, and it also means “to visit someone who is ill”. Visiting a sick person is not optional in Ethiopia; family, neighbours and colleagues go, often in numbers, and they bring food. Not going is noticed. If an Ethiopian colleague hears that you have been unwell and turns up at your door with a dish, that is what is happening, and the correct response is to let them in and feed them coffee when you are able. Sources: the verb ጠየቀ in Verbs.docx line 117, glossed “to ask, to wait for, to expect”; Cultural Atlas, Ethiopian culture.", source: "VB line 117; Cultural Atlas (SBS)" }
    ],
    canDo: { id: "l09-story-cando", type: "canDo", source: "original", statement: { am: "የሐኪም ምክር መረዳት እችላለሁ።", en: "I can understand a doctor's instructions." }, task: { type: "mcq", prompt: "Read: “ሁለት ክኒን ውሰጂ። ብዙ ውኃ ጠጪ። ዛሬ ወደ ሥራ አትሂጂ።” Which is NOT part of the instruction?", options: ["take two tablets", "drink a lot of water", "go to work today", "stay away from work"], answer: 2, explanation: "አትሂጂ is a negative imperative: do not go.", source: "original" } }
  };

  // ================= CULTURE =================
  L.sections.culture = {
    deck: deckOf("culture"),
    reading: {
      title: { am: "ባሕላዊ እና ዘመናዊ ሕክምና", en: "Healing, old and new" },
      paragraphs: [
        { am: "በኢትዮጵያ ሁለት ዓይነት ሕክምና አለ፦ ዘመናዊ እና ባሕላዊ። ብዙ ሰው ሁለቱንም ይጠቀማል።", en: "Two systems of healing run side by side in Ethiopia, and most people use both without seeing any contradiction. There is the clinic, with its doctors, tablets and injections, and there is a much older tradition of herbal medicine, bone-setting and religious healing. A family may take a child to the clinic in the morning and to a holy site in the afternoon." },
        { am: "ብዙ ሰው ወደ ጸበል ይሄዳል። ጸበል ቅዱስ ውኃ ነው። ሰዎች ይጠጣሉ፤ ይጸልያሉ።", en: "The best known of the religious forms is **ጸበል**, holy water. Springs associated with a church or a monastery draw people who come to drink the water, be washed in it and pray, sometimes for weeks at a time and sometimes for conditions a hospital has not been able to treat. Orthodox Christians do not regard this as an alternative to medicine so much as a different order of help." },
        { am: "ባሕላዊ መድኃኒት ከተክል ነው። ጥንታዊ ዕውቀት ነው።", en: "Herbal medicine draws on a large body of knowledge about local plants, much of it held by individual practitioners and passed down within families. Some of it has been studied and found to work; some has not been studied at all. Ethiopia's Ministry of Health has at times tried to bring traditional practitioners into the formal system rather than push them out of it." },
        { am: "ስለዚህ ሐኪም ሲናገር “ወደ ጸበል አትሂጂ” አይልም። “ክኒኑን ውሰጂ” ይላል።", en: "For a foreigner the practical point is simply this: a doctor in Addis Ababa is unlikely to tell you not to go to holy water, and someone advising you to go is not dismissing the clinic. If you are ill and people suggest both, they mean both. And whichever you choose, expect visitors." }
      ]
    },
    profile: {
      title: { am: "ላሊበላ", en: "Lalibela" },
      paragraphs: [
        { am: "ላሊበላ በአማራ ክልል በሰሜን ነው። አሥራ አንድ ቤተክርስቲያን አለ። ሁሉም ከድንጋይ የተሠሩ ናቸው።", en: "Lalibela, in the north of the Amhara region at about 2,500 metres, holds eleven churches that were not built but carved: cut downwards into solid red volcanic rock, each one freed from the hillside as a single piece, and linked by a maze of trenches, tunnels and passages. The best known, ቤተ ጊዮርጊስ, the House of Saint George, stands apart in a deep pit in the shape of a cross." },
        { am: "ንጉሥ ላሊበላ አሠራቸው። ሕዝቡ “መላእክት ረዱት” ይላል።", en: "They are attributed to King Lalibela of the Zagwe dynasty, who reigned from about 1181 to 1221 and set out to build a new Jerusalem for Ethiopian Christians at a time when pilgrimage to the real one had become dangerous. The tradition says he carved them in twenty-four years with the help of angels. UNESCO inscribed the site as World Heritage in 1978, and it remains a living place of pilgrimage: tens of thousands of people come for Christmas and for Timket, and priests still hold services inside churches that have been in continuous use for eight hundred years." }
      ]
    },
    checks: [
      { id: "l09-cult-1", type: "trueFalse", prompt: "True or false?", statement: "Ethiopians generally choose either modern or traditional medicine, not both.", answer: false, correction: "Most people use both, and do not see a contradiction.", explanation: "A family may visit the clinic and a holy site on the same day.", source: "reading" },
      { id: "l09-cult-2", type: "trueFalse", prompt: "True or false?", statement: "ጸበል is holy water that people drink, are washed in and pray at.", answer: true, explanation: "Often at a spring associated with a church or monastery.", source: "reading" },
      { id: "l09-cult-3", type: "mcq", prompt: "How were the churches of Lalibela made?", options: ["built from cut blocks", "carved downwards out of solid rock", "built of wood and plastered", "assembled from imported stone"], answer: 1, explanation: "Each is a single piece freed from the hillside.", source: "profile" },
      { id: "l09-cult-4", type: "mcq", prompt: "How many rock-hewn churches are there at Lalibela?", options: ["seven", "nine", "eleven", "thirteen"], answer: 2, explanation: "Eleven, the best known being Bete Giyorgis.", source: "profile" },
      { id: "l09-cult-5", type: "fillBlanks", prompt: "Complete the facts about Lalibela.", text: "ላሊበላ ___ ቤተክርስቲያን አለው። · ንጉሥ ___ አሠራቸው። · ዩኔስኮ በ___ መዘገበው።", answer: ["አሥራ አንድ", "ላሊበላ", "1978"], acceptEach: [["11", "አስራ አንድ"], [], []], explanation: "Eleven churches, King Lalibela, UNESCO World Heritage in 1978.", source: "profile" },
      { id: "l09-cult-6", type: "type", mode: "en", prompt: "Short answer: why did King Lalibela build the churches?", answer: "to make a new Jerusalem for pilgrimage in Ethiopia", accept: ["a new Jerusalem", "so people could make pilgrimage in Ethiopia", "because pilgrimage to Jerusalem had become dangerous", "as an alternative pilgrimage site"], explanation: "Pilgrimage to Jerusalem itself had become dangerous.", source: "profile" },
      { id: "l09-cult-7", type: "open", prompt: "Opinion: a clinic and a holy spring used by the same family in the same week. What do you make of that? Answer in English or simple Amharic.", modelAnswer: "ጥሩ ነው። እምነት እና መድኃኒት አንድ ላይ ናቸው።", modelAnswerEn: "It makes sense if you think of them as answering different questions: one treats the body, the other treats the fear.", checklist: ["Gave an opinion", "Gave one reason"], source: "original" }
    ],
    sources: [
      "Rock-Hewn Churches, Lalibela – UNESCO World Heritage Centre (eleven monolithic churches, inscribed 1978, carved from red volcanic scoria, linked by tunnels; Biete Ghiorgis): https://whc.unesco.org/en/list/18/",
      "Lalibela – Britannica (the Zagwe king Lalibela, reigning about 1181–1221; the new Jerusalem; the altitude): https://www.britannica.com/place/Lalibela-Ethiopia",
      "Church of Saint George, Lalibela – Wikipedia: https://en.wikipedia.org/wiki/Church_of_Saint_George,_Lalibela",
      "The Rock-hewn Churches of Lalibela – The Metropolitan Museum of Art: https://www.metmuseum.org/essays/the-rock-hewn-churches-of-lalibela",
      "This lesson exists because there is no Lesson 9 in the learner's PDF. Its topic, the imperative and jussive, was approved by the learner on 2026-09-17, and it is the grammar PDF Lesson 10 already uses without explaining: ና (ሠ.13), ብላና ሂድ (ሐ.2), ልሂድ (ለ.6); Verbs.docx line 191 lists the jussive row እጣ/እጪ/እጡ/ይጡ and line 192 the negative አይጡ.",
      "Almost all the imperative and jussive forms beyond those four come from FSI Amharic Basic Course and carry a “check with teacher” marker, as do the body-part and symptom words that are not in the learner's files."
    ]
  };

  // ================= GRAMMAR =================
  L.sections.grammar = {
    deck: deckOf("grammar"),
    points: [
      {
        id: "l09-g1", title: { am: "ትእዛዝ", en: "The imperative: do this" },
        explanation: "You already know four of these without having been taught them, because PDF Lesson 10 uses them: **ና** come, **ብላ** eat, **ሂድ** go, and ቁርስ በልቼ **ልሂድ** let me go.\n\nThe imperative has three everyday forms and one polite one, and they differ only in the ending:\n\n**-** to a man · **-ኢ** to a woman · **-ኡ** to more than one · **ይ- … -ኡ** polite\n\n| to a man | to a woman | to a group |\n|---|---|---|\n| **ና** | **ነይ** | **ኑ** |\n| **ሂድ** | **ሂጂ** | **ሂዱ** |\n| **ብላ** | **ብዪ** | **ብሉ** |\n| **ጠብቅ** | **ጠብቂ** | **ጠብቁ** |\n| **ተቀመጥ** | **ተቀመጪ** | **ተቀመጡ** |\n| **ስማ** | **ስሚ** | **ስሙ** |\n\nThe **polite** form uses ይ- and looks like the third person: **ይምጡ** please come, **ይሂዱ** please go, **ይቀመጡ** please sit. Use it with anyone older than you, and with strangers until you are told otherwise.\n\nTo soften any of them, put **እባክህ / እባክሽ / እባካችሁ** (please) in front: **እባክሽ** ተቀመጪ።\n\nOnly ና, ብላ and ሂድ are printed in your own materials. The rest come from the FSI course, so the practice below is marked “check with teacher”.",
        table: { headers: ["Verb", "to a man", "to a woman", "to a group", "polite"], rows: [["መጣ come", "ና", "ነይ", "ኑ", "ይምጡ"], ["ሄደ go", "ሂድ", "ሂጂ", "ሂዱ", "ይሂዱ"], ["በላ eat", "ብላ", "ብዪ", "ብሉ", "ይብሉ"], ["ጠጣ drink", "ጠጣ", "ጠጪ", "ጠጡ", "ይጠጡ"], ["ወሰደ take", "ውሰድ", "ውሰጂ", "ውሰዱ", "ይውሰዱ"], ["ተቀመጠ sit", "ተቀመጥ", "ተቀመጪ", "ተቀመጡ", "ይቀመጡ"], ["ጠበቀ wait", "ጠብቅ", "ጠብቂ", "ጠብቁ", "ይጠብቁ"], ["ሰማ listen", "ስማ", "ስሚ", "ስሙ", "ይስሙ"], ["አረፈ rest", "እረፍ", "እረፊ", "እረፉ", "ያርፉ"]] },
        examples: [
          { am: "ምሳህን ብላና ሂድ፡፡", en: "Eat your lunch and go.", source: "PDF L10 ሐ.2" },
          { am: "ቀስ ብለህ ና፡፡", en: "Come slowly.", source: "PDF L10 ሠ.13" },
          { am: "ካመመህ ና!", en: "If you are ill, come!", source: "PDF L5 ሸ.9" }
        ],
        manualRef: true,
        practice: [
          { id: "l09-g1-1", type: "mcq", prompt: "Which ending marks an imperative addressed to a woman?", options: ["-ኡ", "-ኢ", "-ህ", "ይ-"], answer: 1, explanation: "ሂድ → ሂጂ, ብላ → ብዪ, ጠጣ → ጠጪ.", source: "FSI Vol. 1" },
          { id: "l09-g1-2", type: "mcq", prompt: "Which is the polite form of “come”?", options: ["ና", "ነይ", "ኑ", "ይምጡ"], answer: 3, explanation: "The polite imperative uses ይ- and looks like the third person plural.", source: "FSI Vol. 1" },
          { id: "l09-g1-3", type: "fillBlanks", prompt: "Fill in the imperative for a woman.", text: "come: ___ · go: ___ · eat: ___ · drink: ___", answer: ["ነይ", "ሂጂ", "ብዪ", "ጠጪ"], explanation: "All four take the -ኢ ending.", source: "FSI Vol. 1" },
          { id: "l09-g1-4", type: "fillBlanks", prompt: "Fill in the imperative for a group.", text: "come: ___ · go: ___ · sit down: ___", answer: ["ኑ", "ሂዱ", "ተቀመጡ"], explanation: "The -ኡ ending.", source: "FSI Vol. 1" },
          { id: "l09-g1-5", type: "transform", prompt: "Say it to a woman instead.", from: "ቀስ ብለህ ና።", instruction: "Change both words to the form for አንቺ.", answer: "ቀስ ብለሽ ነይ።", accept: ["ቀስ ብለሽ ነይ"], answerTr: "kes bilesh ney", explanation: "ብለህ → ብለሽ and ና → ነይ.", source: "PDF L10 ሠ.13" },
          { id: "l09-g1-6", type: "transform", prompt: "Say it to a woman instead.", from: "ምሳህን ብላና ሂድ።", instruction: "Change all three to the forms for አንቺ.", answer: "ምሳሽን ብዪና ሂጂ።", accept: ["ምሳሽን ብዪና ሂጂ"], answerTr: "misashin biyina hiji", explanation: "ምሳህን → ምሳሽን, ብላ → ብዪ, ሂድ → ሂጂ.", source: "PDF L10 ሐ.2" },
          { id: "l09-g1-7", type: "type", prompt: "Tell a woman to sit down, politely (use እባክሽ).", answer: "እባክሽ ተቀመጪ።", accept: ["እባክሽ ተቀመጪ"], answerTr: "ibakish tekemechi", explanation: "እባክሽ softens any imperative.", source: "FSI Vol. 1" },
          { id: "l09-g1-8", type: "type", prompt: "Tell a woman to take two tablets.", answer: "ሁለት ክኒን ውሰጂ።", accept: ["ሁለት ክኒን ውሰጂ"], answerTr: "hulet kinin wisegi", explanation: "ወሰደ → ውሰጂ for a woman.", source: "FSI Vol. 1" },
          { id: "l09-g1-9", type: "type", prompt: "Tell an older person, politely, to sit down.", answer: "ይቀመጡ።", accept: ["ይቀመጡ", "እባክዎ ይቀመጡ።"], answerTr: "yikemetu", explanation: "The polite imperative uses ይ-.", source: "FSI Vol. 1" },
          { id: "l09-g1-10", type: "open", prompt: "Write six instructions you might give a guest arriving at your house, all addressed to a woman.", modelAnswer: "ነይ! ግቢ።\nእባክሽ ተቀመጪ።\nቡና ጠጪ።\nእንጀራ ብዪ።\nትንሽ እረፊ።\nቀስ ብለሽ ነይ።", modelAnswerEn: "Come! Come in. Please sit down. Drink coffee. Eat injera. Rest a little. Come slowly.", checklist: ["Six imperatives", "All addressed to a woman", "At least one with እባክሽ"], source: "original; FSI Vol. 1" }
        ]
      },
      {
        id: "l09-g2", title: { am: "አሉታዊ ትእዛዝ", en: "Do not: the negative imperative" },
        explanation: "To tell someone **not** to do something, put **አት-** in front, and the endings stay the same as before:\n\nሂድ go → **አት**ሂድ do not go · ሂጂ → **አት**ሂጂ · ሂዱ → **አት**ሂዱ\nብላ eat → **አት**ብላ · ብዪ → **አት**ብዪ · ብሉ → **አት**ብሉ\nና come → **አት**ምጣ · ነይ → **አት**ምጪ · ኑ → **አት**ምጡ\n\nNotice ና: the negative is built on the ordinary stem of መጣ, not on ና, so it is **አትምጣ** rather than anything resembling ና.\n\nThe polite negative uses **አይ-**: **አይሂዱ** please do not go.\n\nThis is the pattern the doctor uses all through the episode:\n\n**አትፍሪ**! Do not be afraid! · ብዙ **አትጠጪ**! Do not drink a lot! · ዛሬ **አትሂጂ**። Do not go today.\n\nAnd Verbs.docx has one of these hiding in it. Line 192 prints **አይጡ**, in the blessing ከመሶቡ አይጡ: “may they not lack”. That is the negative of the jussive, which is the next point.",
        table: { headers: ["Positive", "to a man", "to a woman", "to a group"], rows: [["go", "አትሂድ", "አትሂጂ", "አትሂዱ"], ["come", "አትምጣ", "አትምጪ", "አትምጡ"], ["eat", "አትብላ", "አትብዪ", "አትብሉ"], ["drink", "አትጠጣ", "አትጠጪ", "አትጠጡ"], ["be afraid", "አትፍራ", "አትፍሪ", "አትፍሩ"], ["forget", "አትርሳ", "አትረሺ", "አትርሱ"], ["smoke", "አታጭስ", "አታጭሺ", "አታጭሱ"]] },
        examples: [
          { am: "ከመሶቡ አይጡ!", en: "May they never lack from the mesob! (the negative jussive, from your Verbs.docx)", source: "VB line 192" }
        ],
        practice: [
          { id: "l09-g2-1", type: "mcq", prompt: "What goes in front to make an imperative negative?", options: ["አል-", "አት-", "የለ-", "አይ-"], answer: 1, explanation: "አት- for “you”, አይ- for the polite form.", source: "FSI Vol. 1" },
          { id: "l09-g2-2", type: "mcq", prompt: "The negative of ና is…", options: ["አትና", "አትምጣ", "አይና", "አትነይ"], answer: 1, explanation: "It is built on the stem of መጣ, not on ና.", source: "FSI Vol. 1" },
          { id: "l09-g2-3", type: "transform", prompt: "Make it negative.", from: "ሂጂ።", instruction: "Tell a woman not to go.", answer: "አትሂጂ።", accept: ["አትሂጂ"], answerTr: "athiji", explanation: "አት- plus the same ending.", source: "FSI Vol. 1" },
          { id: "l09-g2-4", type: "transform", prompt: "Make it negative.", from: "ብዙ ጠጪ።", instruction: "Tell a woman not to drink a lot.", answer: "ብዙ አትጠጪ።", accept: ["ብዙ አትጠጪ"], answerTr: "bizu attechi", explanation: "This is the doctor's line in the episode.", source: "original; FSI Vol. 1" },
          { id: "l09-g2-5", type: "fillBlanks", prompt: "Fill in the negative imperative for a woman.", text: "do not go: ___ · do not come: ___ · do not be afraid: ___", answer: ["አትሂጂ", "አትምጪ", "አትፍሪ"], explanation: "All three take አት- and the -ኢ ending.", source: "FSI Vol. 1" },
          { id: "l09-g2-6", type: "type", prompt: "Tell a woman not to smoke.", answer: "ሲጋራ አታጭሺ።", accept: ["ሲጋራ አታጭሺ", "አታጭሺ።"], answerTr: "sigara atachishi", explanation: "አት- becomes አታ- before a stem beginning with a vowel.", source: "FSI Vol. 1" },
          { id: "l09-g2-7", type: "translate", direction: "am-en", prompt: "Translate into English (from Verbs.docx line 192).", from: "ከመሶቡ አይጡ!", answer: "May they never lack from the mesob!", accept: ["may they never lack from the mesob", "May they never go without.", "May they not lack from the food basket."], explanation: "አይጡ is the negative jussive of አጣ, to lack.", source: "VB line 192" },
          { id: "l09-g2-8", type: "open", prompt: "Write five things a doctor would tell a patient NOT to do, addressed to a man.", modelAnswer: "ሲጋራ አታጭስ።\nዛሬ ወደ ሥራ አትሂድ።\nብዙ ቡና አትጠጣ።\nብዙ አትሥራ።\nመድኃኒቱን አትርሳ።", modelAnswerEn: "Do not smoke. Do not go to work today. Do not drink a lot of coffee. Do not work too much. Do not forget the medicine.", checklist: ["Five negative imperatives", "All addressed to a man", "All beginning with አት- or አታ-"], source: "original; FSI Vol. 1" }
        ]
      },
      {
        id: "l09-g3", title: { am: "ልሂድ", en: "Let me, let us, may he: the jussive" },
        explanation: "The imperative only works on “you”. For **me**, **us** and **him**, Amharic uses the **jussive**, and you have already seen it: ቁርስ በልቼ **ልሂድ**። Let me eat breakfast and go.\n\nThe prefixes are:\n\n**ል-** let me · **እን-** let us · **ይ-** let him, may he · **ት-** let her\n\nThe verb after the prefix is the bare stem, the same one the negative imperative uses:\n\n**ል**ሂድ let me go · **ል**ብላ let me eat · **ል**ጠጣ let me drink · **ል**ምጣ let me come\n**እን**ሂድ let's go · **እን**ብላ let's eat · **እን**ገናኝ let's meet\n**ይ**ምጣ let him come · **ይ**ሂድ let him go · **ት**ምጣ let her come\n\nAs a **question** it asks permission, which is how Shifin uses it in the episode:\n\nወደ ሥራ **ልሂድ**? Should I go to work? · ቡና **ልጠጣ**? May I drink coffee?\n\n**Negative:** put **አል-** in front for “let me not”, and **አይ-** for “may he not”. That is the blessing from Verbs.docx: ከመሶቡ **አይጡ**።\n\nAnd the mysterious row in your Verbs.docx, line 191, is exactly this: **እጣ / እጪ / እጡ / ይጡ** are the jussive and imperative forms of አጣ, “to lack”.",
        table: { headers: ["", "Amharic", "English"], rows: [["let me go", "ልሂድ", "let me go, shall I go?"], ["let me eat", "ልብላ", "let me eat"], ["let me come", "ልምጣ", "shall I come?"], ["let us go", "እንሂድ", "let's go"], ["let us eat", "እንብላ", "let's eat"], ["let us meet", "እንገናኝ", "let's meet"], ["let him come", "ይምጣ", "let him come"], ["let her come", "ትምጣ", "let her come"], ["let them go", "ይሂዱ", "let them go"], ["may they not lack", "አይጡ", "may they never lack"]] },
        examples: [
          { am: "ቁርስ በልቼ ልሂድ፡፡", en: "Let me eat breakfast and go.", source: "PDF L10 ለ.6" },
          { am: "ከመሶቡ አይጡ!", en: "May they never lack from the mesob!", source: "VB line 192" },
          { am: "እጣ / እጪ / እጡ / ይጡ!", en: "The jussive and imperative row of አጣ, “to lack”, as Verbs.docx prints it.", source: "VB line 191" }
        ],
        manualRef: true,
        practice: [
          { id: "l09-g3-1", type: "mcq", prompt: "Which prefix means “let me”?", options: ["እን-", "ል-", "ይ-", "አት-"], answer: 1, explanation: "ልሂድ = let me go.", source: "PDF L10 ለ.6" },
          { id: "l09-g3-2", type: "mcq", prompt: "እንሂድ means…", options: ["I am going", "let's go", "let him go", "do not go"], answer: 1, explanation: "እን- is the “let us” prefix.", source: "FSI Vol. 1" },
          { id: "l09-g3-3", type: "mcq", prompt: "Asked as a question, ልሂድ? means…", options: ["Did I go?", "Should I go? May I go?", "Do not go.", "He went."], answer: 1, explanation: "The jussive as a question asks permission.", source: "original (from the episode)" },
          { id: "l09-g3-4", type: "fillBlanks", prompt: "Fill in the jussive.", text: "let me go: ___ · let us go: ___ · let him go: ___", answer: ["ልሂድ", "እንሂድ", "ይሂድ"], explanation: "ል-, እን-, ይ-.", source: "PDF L10 ለ.6; FSI Vol. 1" },
          { id: "l09-g3-5", type: "type", prompt: "Ask, in Amharic: “May I drink coffee?”", answer: "ቡና ልጠጣ?", accept: ["ቡና ልጠጣ"], answerTr: "buna liteta", explanation: "ል- plus the bare stem, with a question mark.", source: "original (from the episode)" },
          { id: "l09-g3-6", type: "type", prompt: "Say, in Amharic: “Let's meet tomorrow.”", answer: "ነገ እንገናኝ።", accept: ["ነገ እንገናኝ"], answerTr: "nege ingenagn", explanation: "እን- plus the stem of ተገናኘ.", source: "FSI Vol. 1" },
          { id: "l09-g3-7", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ለ.6).", from: "ቁርስ በልቼ ልሂድ፡፡", answer: "Let me eat breakfast and go.", accept: ["let me eat breakfast and go", "Let me have breakfast and then go."], explanation: "A gerund from Lesson 10 plus a jussive from this one.", source: "PDF L10 ለ.6" },
          { id: "l09-g3-8", type: "open", prompt: "Write six sentences: two asking permission with ል-, two suggestions with እን-, two with ይ-.", modelAnswer: "ወደ ሥራ ልሂድ?\nቡና ልጠጣ?\nነገ እንገናኝ።\nአሁን እንሂድ።\nአበበ ይምጣ።\nማርታ ትምጣ።", modelAnswerEn: "Should I go to work? May I drink coffee? Let's meet tomorrow. Let's go now. Let Abebe come. Let Martha come.", checklist: ["Two with ል- as questions", "Two with እን-", "Two with ይ- or ት-"], source: "PDF L10 ለ.6; FSI Vol. 1" }
        ]
      },
      {
        id: "l09-g4", title: { am: "እንድሄድ ይፈልጋል", en: "Wanting someone else to do something" },
        explanation: "In English you say “he wants **me to go**”. Amharic cannot do that with an infinitive, because መሄድ carries no person. It uses **እንድ-** plus the jussive stem instead:\n\n**እንድ**ሄድ ይፈልጋል። He wants me to go.\n**እንድ**ትመጪ እፈልጋለሁ። I want you (f.) to come.\n**እንድ**ንሄድ ትፈልጋለች። She wants us to go.\n\nThe **እንድ-** carries the person who is to do the thing, using the same endings as the jussive:\n\n**እንድሄድ** that I go · **እንድትሄድ** that you (m.) go · **እንድትሄጂ** that you (f.) go · **እንድሄድ** that he go · **እንድንሄድ** that we go\n\nThe main verb at the end carries the person who is doing the wanting.\n\nCompare the two, and notice that only the second one tells you who does what:\n\nመሄድ እፈልጋለሁ። I want **to go**. (I go)\n**እንድሄድ** ይፈልጋል። He wants **me to go**. (he wants, I go)\n\nThis is the construction behind a great deal of ordinary conversation: what the doctor wants you to do, what your teacher wants you to write, what your family want you to eat. It is not in your PDF, so everything here comes from FSI and is marked for review.",
        table: { headers: ["Amharic", "English", "Who does what"], rows: [["መሄድ እፈልጋለሁ።", "I want to go.", "I want, I go"], ["እንድሄድ ይፈልጋል።", "He wants me to go.", "he wants, I go"], ["እንድትመጪ እፈልጋለሁ።", "I want you (f.) to come.", "I want, you come"], ["እንድንሄድ ትፈልጋለች።", "She wants us to go.", "she wants, we go"], ["እንድታርፊ ይፈልጋል።", "He wants you (f.) to rest.", "he wants, you rest"], ["እንድበላ ይፈልጋሉ።", "They want me to eat.", "they want, I eat"]] },
        examples: [
          { am: "መቼ መመለስ ትፈልጋለህ?", en: "When do you want to come back? (the plain infinitive, from your PDF)", source: "PDF L7 ለ.1" }
        ],
        practice: [
          { id: "l09-g4-1", type: "mcq", prompt: "Why can Amharic not say “he wants me to go” with an infinitive?", options: ["Infinitives are impolite.", "The infinitive carries no person, so it cannot show who goes.", "Amharic has no infinitive.", "It would need a negative."], answer: 1, explanation: "መሄድ means only “to go”; እንድሄድ says “that I go”.", source: "FSI Vol. 1" },
          { id: "l09-g4-2", type: "mcq", prompt: "እንድትመጪ እፈልጋለሁ means…", options: ["I want to come.", "I want you (f.) to come.", "You want me to come.", "She wants to come."], answer: 1, explanation: "እንድ- carries “you (f.) come”; እፈልጋለሁ carries “I want”.", source: "FSI Vol. 1" },
          { id: "l09-g4-3", type: "fillBlanks", prompt: "Fill in the እንድ- form.", text: "that I go: ___ · that we go: ___ · that you (f.) come: ___", answer: ["እንድሄድ", "እንድንሄድ", "እንድትመጪ"], explanation: "The jussive endings inside the እንድ- frame.", source: "FSI Vol. 1" },
          { id: "l09-g4-4", type: "transform", prompt: "Change it so that someone else wants it.", from: "መሄድ እፈልጋለሁ።", instruction: "Say “he wants me to go”.", answer: "እንድሄድ ይፈልጋል።", accept: ["እንድሄድ ይፈልጋል"], answerTr: "indihied yifelligal", explanation: "The infinitive becomes እንድ- plus the jussive, and the main verb changes person.", source: "FSI Vol. 1" },
          { id: "l09-g4-5", type: "type", prompt: "Write in Amharic: “The doctor wants me to rest.”", answer: "ሐኪሙ እንዳርፍ ይፈልጋል።", accept: ["ሐኪሙ እንዳርፍ ይፈልጋል", "ሐኪሟ እንዳርፍ ትፈልጋለች።"], answerTr: "hakimu indarf yifelligal", explanation: "እንድ- plus the stem of አረፈ.", source: "FSI Vol. 1" },
          { id: "l09-g4-6", type: "translate", direction: "am-en", prompt: "Translate into English.", from: "እንድትመጪ እፈልጋለሁ።", answer: "I want you to come.", accept: ["i want you to come", "I would like you to come."], explanation: "Who wants: I. Who comes: you (f.).", source: "FSI Vol. 1" },
          { id: "l09-g4-7", type: "open", prompt: "Write four sentences about what other people want you to do.", modelAnswer: "ሐኪሙ እንዳርፍ ይፈልጋል።\nማርታ እንድመጣ ትፈልጋለች።\nቤተሰቤ እንድበላ ይፈልጋሉ።\nአስተማሪዬ እንድጽፍ ይፈልጋል።", modelAnswerEn: "The doctor wants me to rest. Martha wants me to come. My family want me to eat. My teacher wants me to write.", checklist: ["Four sentences", "Each with እንድ- plus a jussive stem", "The main verb shows who does the wanting"], source: "FSI Vol. 1" }
        ]
      }
    ],
    synthesis: { id: "l09-synth", type: "open", prompt: "Synthesis: write a clinic scene of 10 to 12 lines. The patient describes three symptoms and says how long they have lasted. The doctor gives four instructions, two of them negative, asks one question, and uses one polite form. The patient asks permission for something with ል-, and the doctor says what she wants the patient to do with እንድ-.", modelAnswer: "— ጤና ይስጥልኝ። እባክሽ ተቀመጪ። ምንሽን አመመሽ?\n— ራሴን አመመኝ። ትኩሳት እና ሳል አለብኝ።\n— ስንት ቀን ሆኖሻል?\n— ሁለት ቀን ሆኖኛል። ማታ እንቅልፍ የለኝም።\n— እሺ። አፍሽን ክፈቺ። … ከባድ አይደለም።\n— እግዚአብሔር ይመስገን!\n— ሁለት ክኒን ውሰጂ። ብዙ ውኃ ጠጪ።\n— ወደ ሥራ ልሂድ?\n— አትሂጂ! ሁለት ቀን እቤት እንድታርፊ እፈልጋለሁ።\n— ቡና ልጠጣ?\n— ብዙ አትጠጪ። ውኃ ይሻላል።\n— በጣም አመሰግናለሁ።", modelAnswerEn: "— Hello. Please sit down. What is hurting you? — I have a headache. I have a fever and a cough. — How many days has it been? — Two days. At night I cannot sleep. — All right. Open your mouth. … It is not serious. — Thank God! — Take two tablets. Drink a lot of water. — Should I go to work? — Do not go! I want you to rest at home for two days. — May I drink coffee? — Do not drink a lot. Water is better. — Thank you very much.", checklist: ["Three symptoms", "How long they have lasted", "Four instructions, two of them negative with አት-", "One polite form or እባክሽ", "One question with ል-", "One እንድ- construction", "Each sentence ends with ። or ?"], source: "original" }
  };

  // ================= TOGETHER =================
  L.sections.together = {
    deck: deckOf("together"),
    writing: { id: "l09-together-w", type: "open", prompt: "Guided writing: a note of advice to a friend who has been unwell.\n\n**Plan:** 1. Greeting and ask how they are. 2. Three things they should do (imperatives). 3. Two things they should not do (negative imperatives). 4. One thing you want them to do (እንድ-). 5. Offer to come. 6. Closing.", modelAnswer: "ሰላም ማርታ! ተሻለሽ?\nብዙ ውኃ ጠጪ።\nጤናማ ምግብ ብዪ።\nበቂ እንቅልፍ ተኚ።\nወደ ሥራ አትሂጂ።\nሲጋራ አታጭሺ።\nዛሬ እንድታርፊ እፈልጋለሁ።\nካልተሻለሽ ደውዪልኝ፤ እመጣለሁ።\nደህና እደሪ!", modelAnswerEn: "Hello Martha! Are you better? Drink a lot of water. Eat healthy food. Get enough sleep. Do not go to work. Do not smoke. I want you to rest today. If you are not better, telephone me; I will come. Good night!", checklist: ["Opened by asking how they are", "Three positive imperatives", "Two negative imperatives with አት-", "One እንድ- construction", "An offer to come", "Closed with a parting phrase"], source: "original" },
    speaking: { id: "l09-together-s", type: "tutorCard", title: "Instructions, in both directions", task: "Speaking preparation for a teacher or friend. Part 1: your partner is a guest arriving at your house. Give them ten instructions, at least three of them negative. Part 2: swap, and follow theirs. Part 3: play the clinic scene twice, once with you as the patient and once as the doctor, and try to use a polite imperative and one እንድ- sentence each time.", phrases: [{ am: "ና / ነይ / ኑ", en: "come! (man / woman / group)" }, { am: "ሂድ / ሂጂ / ሂዱ", en: "go!" }, { am: "እባክሽ ተቀመጪ።", en: "Please sit down." }, { am: "ብዙ ውኃ ጠጪ። እረፊ።", en: "Drink a lot of water. Rest." }, { am: "አትሂጂ! አትፍሪ!", en: "Do not go! Do not be afraid!" }, { am: "ልሂድ? ልጠጣ?", en: "Shall I go? May I drink?" }, { am: "እንሂድ። እንገናኝ።", en: "Let's go. Let's meet." }, { am: "እንድታርፊ እፈልጋለሁ።", en: "I want you to rest." }], modelAnswers: [{ am: "ነይ! ግቢ። እባክሽ ተቀመጪ። ቡና ጠጪ። እንጀራ ብዪ። ትንሽ እረፊ። ቶሎ አትሂጂ። አትቸኩዪ።", en: "Come! Come in. Please sit down. Drink coffee. Eat injera. Rest a little. Do not go soon. Do not hurry." }, { am: "ተቀመጪ። ምንሽን አመመሽ? … ሁለት ክኒን ውሰጂ። ዛሬ አትሂጂ። እንድታርፊ እፈልጋለሁ።", en: "Sit down. What is hurting you? … Take two tablets. Do not go today. I want you to rest." }], source: "original" }
  };

  window.LESSONS.push(L);
})();
