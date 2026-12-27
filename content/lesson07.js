/* Lesson 7 – ትምህርት ሰባት. Source: PDF page 18 unless stated. See docs/data-format.md.
   The PDF gives this lesson only two exercises, so most of the practice here is original,
   built on the patterns of those two. */
window.LESSONS = window.LESSONS || [];
(function () {
  let n = 0;
  function w(am, tr, en, pos, set, section, exAm, exEn, source, extra) {
    n++;
    return Object.assign({ id: "v-l07-" + String(n).padStart(3, "0"), am, tr, en, pos, set, section, example: exAm ? { am: exAm, en: exEn } : undefined, source: source || "PDF L7 p.18", accept: [], acceptTr: [], needsReview: false }, extra || {});
  }
  const V = [
    // ===== vocabulary deck: food and drink =====
    w("ምግብ", "migib", "food", "noun", "Food and drink", "vocabulary", "ምግቡ በጣም ይጣፍጣል።", "The food is very tasty.", "PDF L4 p.7; PDF L7 ለ"),
    w("እንጀራ", "injera", "injera, the flat sourdough bread", "noun", "Food and drink", "vocabulary", "እንጀራ መብላት እወዳለሁ።", "I like eating injera.", "PDF L3 መ.6; PDF L6 ለ.10"),
    w("ወጥ", "wet", "wot, a spiced stew", "noun", "Food and drink", "vocabulary", "እንጀራ በወጥ እወዳለሁ።", "I like injera with wot.", "PDF L3 መ.6; PDF L5 ለ.10"),
    w("ፍርፍር", "firfir", "firfir, torn injera mixed with sauce", "noun", "Food and drink", "vocabulary", "ቁርስ ፍርፍር መብላት እወዳለሁ።", "I like eating firfir for breakfast.", "PDF L7 ለ.3"),
    w("ጥሬ ሥጋ", "tirie siga", "raw meat, eaten as a delicacy", "expr", "Food and drink", "vocabulary", "ጥሬ ሥጋ መብላት ትወዳለህ?", "Do you like eating raw meat?", "PDF L7 ለ.5"),
    w("ሥጋ", "siga", "meat", "noun", "Food and drink", "vocabulary", "በጾም ሥጋ አንበላም።", "During the fast we do not eat meat.", "PDF L7 ለ.5", { accept: ["ስጋ"] }),
    w("ዶሮ", "doro", "chicken", "noun", "Food and drink", "vocabulary", "ዶሮ ወጥ በጣም ይጣፍጣል።", "Doro wot is very tasty.", "FSI Vol. 1 (not in the learner's files)"),
    w("እንቁላል", "inkulal", "egg", "noun", "Food and drink", "vocabulary", "በዶሮ ወጥ ውስጥ እንቁላል አለ።", "There is egg in doro wot.", "PDF L3 p.5"),
    w("በርበሬ", "berberie", "berbere, the red chilli spice mix", "noun", "Food and drink", "vocabulary", "በርበሬ ቀይ ነው።", "Berbere is red.", "FSI Vol. 1 (not in the learner's files)"),
    w("ቅቤ", "kibie", "butter", "noun", "Food and drink", "vocabulary", "በጾም ቅቤ የለም።", "In the fast there is no butter.", "FSI Vol. 1 (not in the learner's files)"),
    w("ወተት", "wetet", "milk", "noun", "Food and drink", "vocabulary", "ወተት እጠጣለሁ።", "I drink milk.", "FSI Vol. 1 (not in the learner's files)"),
    w("ዳቦ", "dabo", "bread", "noun", "Food and drink", "vocabulary", "ቁርስ ዳቦ እበላለሁ።", "For breakfast I eat bread.", "FSI Vol. 1 (not in the learner's files)"),
    w("ሽሮ", "shiro", "shiro, the ground-pea stew eaten in the fast", "noun", "Food and drink", "vocabulary", "በጾም ሽሮ እንበላለን።", "During the fast we eat shiro.", "FSI Vol. 1 (not in the learner's files)"),
    w("ምግብ ቤት", "migib biet", "restaurant", "noun", "Food and drink", "vocabulary", "ወደ ምግብ ቤት እንሄዳለን።", "We will go to a restaurant.", "Built on ምግብ + ቤት; checked by a teacher", { accept: ["ምሳ ቤት"], note: "ምሳ ቤት, “lunch house”, is understood too, but ምግብ ቤት is the everyday word." }),
    w("አትክልት", "atkilt", "vegetable", "noun", "Food and drink", "vocabulary", "አትክልት መብላት እወዳለሁ።", "I like eating vegetables.", "PDF L5 p.10"),
    w("ፍራፍሬ", "firafirie", "fruit", "noun", "Food and drink", "vocabulary", "ፍራፍሬ ለመግዛት ወደ ገበያ እሄዳለሁ።", "I go to the market to buy fruit.", "PDF L5 p.10"),
    w("ቡና", "buna", "coffee", "noun", "Food and drink", "vocabulary", "ቡና መጠጣት እወዳለሁ።", "I like drinking coffee.", "PDF L4 ሠ.8; VB line 222"),
    w("ሻይ", "shay", "tea", "noun", "Food and drink", "vocabulary", "ሻይ መጠጣት አልወድም።", "I do not like drinking tea.", "PDF L4 p.7; VB line 219"),
    w("ጾም", "tsom", "a fast, a fasting season", "noun", "Food and drink", "vocabulary", "በጾም ሥጋ አንበላም።", "In the fast we do not eat meat.", "Built on ጾመ (PDF L5 p.9)"),

    // ===== story deck: an evening out =====
    w("ሲኒማ", "sinima", "cinema, a film", "noun", "An evening out", "story", "ሲኒማ ማየት አልወድም።", "I do not like watching films.", "PDF L7 ለ.7"),
    w("ሲኒማ ቤት", "sinima biet", "the cinema (the building)", "noun", "An evening out", "story", "አልፎ አልፎ ሲኒማ ቤት እገባለሁ።", "Now and then I go to the cinema.", "PDF L6 ሠ.34"),
    w("ሙዚቃ", "muzika", "music", "noun", "An evening out", "story", "ሙዚቃ ማዳመጥ እወዳለሁ።", "I like listening to music.", "FSI Vol. 1 (not in the learner's files)"),
    w("ጭፈራ", "chifera", "dancing", "noun", "An evening out", "story", "ጭፈራ ማየት እወዳለሁ።", "I like watching the dancing.", "FSI Vol. 1 (not in the learner's files)"),
    w("እግር ኳስ", "igir kuas", "football", "noun", "An evening out", "story", "እግር ኳስ መጫወት እወዳለሁ።", "I like playing football.", "PDF L6 ሠ.18"),
    w("ስፖርት", "sport", "sport, exercise", "noun", "An evening out", "story", "ስፖርት መሥራት ጥሩ ነው።", "Doing sport is good.", "PDF L6 ለ.6"),
    w("መጽሐፍ", "metshaf", "book", "noun", "An evening out", "story", "መጽሐፍ ማንበብ እወዳለሁ።", "I like reading books.", "PDF L2 p.1", { accept: ["መፅሐፍ"] }),
    w("ፒያሳ", "Piassa", "Piassa, the old quarter of Addis Ababa", "name", "An evening out", "story", "መጽሐፍ ለመግዛት ወደ ፒያሳ እሄዳለሁ።", "I go to Piassa to buy a book.", "PDF L7 ለ.8"),
    w("ገበያ", "gebeya", "market", "noun", "An evening out", "story", "ዛሬ ገበያ መሄድ አለብኝ።", "Today I must go to the market.", "PDF L7 ለ.9", { sourceOriginal: "ገቤያ", accept: ["ገቤያ"], note: "PDF Lesson 7 ለ.9 prints ገቤያ; ገበያ is the spelling used everywhere else (corrections log C-59)." }),
    w("ሥራ", "sira", "work", "noun", "An evening out", "story", "ነገ ብዙ ሥራ አለብኝ።", "Tomorrow I have a lot of work.", "PDF L7 ለ.11", { accept: ["ስራ"] }),
    w("ጊዜ", "gizie", "time", "noun", "An evening out", "story", "ጊዜ የለኝም።", "I have no time.", "PDF L8 ሀ.5; VB line 218"),
    w("ጓደኛ", "guadegna", "friend", "noun", "An evening out", "story", "ከጓደኛዬ ጋር መገናኘት እፈልጋለሁ።", "I want to meet my friend.", "VB line 177"),
    w("እንግዳ", "ingida", "guest", "noun", "An evening out", "story", "ዛሬ እንግዳ አለኝ።", "I have a guest today.", "PDF L6 ሠ.26"),

    // ===== culture deck: what Ethiopians eat =====
    w("ጤፍ", "tief", "teff, the tiny grain injera is made from", "noun", "Ethiopian food", "culture", "እንጀራ ከጤፍ ነው።", "Injera is made from teff.", "FSI Vol. 1 (not in the learner's files); see the Sources"),
    w("ዶሮ ወጥ", "doro wet", "doro wot, the spiced chicken stew", "expr", "Ethiopian food", "culture", "ዶሮ ወጥ ለበዓል ነው።", "Doro wot is for a feast day.", "Built on ዶሮ + ወጥ; see the Sources"),
    w("በያይነቱ", "beyaynetu", "beyaynetu, a platter with a little of each stew", "noun", "Ethiopian food", "culture", "በጾም በያይነቱ እንበላለን።", "During the fast we eat beyaynetu.", "FSI Vol. 1 (not in the learner's files); see the Sources"),
    w("መሶብ", "mesob", "mesob, the woven basket-table food is served on", "noun", "Ethiopian food", "culture", "እንጀራ በመሶብ ላይ ነው።", "The injera is on the mesob.", "VB line 189 (ከመሶቡ አይጡ)"),
    w("በዓል", "beal", "feast day, holiday", "noun", "Ethiopian food", "culture", "ለበዓል ዶሮ ወጥ እንሠራለን።", "For a feast we make doro wot.", "PDF L6 p.15 (the festival names)"),
    w("ጣፋጭ", "tafach", "tasty, sweet", "adj", "Ethiopian food", "culture", "ምግቡ ጣፋጭ ነው።", "The food is tasty.", "Built on ይጣፍጣል (PDF L4 p.7)"),
    w("ቅመም", "kimem", "spice", "noun", "Ethiopian food", "culture", "በርበሬ ቅመም ነው።", "Berbere is a spice.", "FSI Vol. 1 (not in the learner's files)"),
    w("እጅ", "ij", "hand", "noun", "Ethiopian food", "culture", "በእጅ እንበላለን።", "We eat with our hands.", "PDF L5 p.10; VB line 197"),

    // ===== grammar deck: the infinitives =====
    w("መሄድ", "mehied", "to go", "verb", "The infinitives", "grammar", "ዛሬ ገበያ መሄድ አለብኝ።", "Today I must go to the market.", "PDF L7 ሀ.4; ለ.9"),
    w("መምጣት", "memtat", "to come", "verb", "The infinitives", "grammar", "ነገ መምጣት አልችልም።", "I cannot come tomorrow.", "PDF L7 ሀ.1; ለ.4"),
    w("መብላት", "meblat", "to eat", "verb", "The infinitives", "grammar", "ጥሬ ሥጋ መብላት ትወዳለህ?", "Do you like eating raw meat?", "PDF L7 ሀ.2; ለ.5"),
    w("መጠጣት", "metetat", "to drink", "verb", "The infinitives", "grammar", "ቡና መጠጣት እወዳለሁ።", "I like drinking coffee.", "Built on ጠጣ (VB line 4); pattern from PDF L7 ሀ"),
    w("ማየት", "mayet", "to see, to watch", "verb", "The infinitives", "grammar", "ሲኒማ ማየት አልወድም።", "I do not like watching films.", "PDF L7 ሀ.3; ለ.7"),
    w("መግዛት", "megzat", "to buy", "verb", "The infinitives", "grammar", "መጽሐፍ ለመግዛት ወደ ፒያሳ እሄዳለሁ።", "I go to Piassa to buy a book.", "PDF L7 ለ.8"),
    w("መመለስ", "memeles", "to return, to come back", "verb", "The infinitives", "grammar", "መቼ መመለስ ትፈልጋለህ?", "When do you want to come back?", "PDF L7 ሀ.18; ለ.1"),
    w("መገናኘት", "megenagnet", "to meet each other", "verb", "The infinitives", "grammar", "በስንት ሰዓት መገናኘት እንችላለን?", "What time can we meet?", "PDF L7 ሀ.20; ለ.2"),
    w("መዋኘት", "mewagnet", "to swim", "verb", "The infinitives", "grammar", "መዋኘት እወዳለሁ።", "I like swimming.", "PDF L7 ለ.6"),
    w("መማር", "memar", "to learn", "verb", "The infinitives", "grammar", "አማርኛ መማር እፈልጋለሁ።", "I want to learn Amharic.", "PDF L7 ሀ.17"),
    w("ማንበብ", "manbeb", "to read", "verb", "The infinitives", "grammar", "መጽሐፍ ማንበብ እወዳለሁ።", "I like reading books.", "PDF L7 ሀ.22"),
    w("መጫወት", "mechawet", "to play", "verb", "The infinitives", "grammar", "እግር ኳስ መጫወት እወዳለሁ።", "I like playing football.", "PDF L7 ሀ.19"),
    w("ማድረግ", "madreg", "to do", "verb", "The infinitives", "grammar", "ምን ማድረግ ትፈልጊያለሽ?", "What do you want to do?", "PDF L7 ሀ.21"),
    w("ማምጣት", "mamtat", "to bring", "verb", "The infinitives", "grammar", "ምን ማምጣት አለብኝ?", "What must I bring?", "PDF L7 ሀ.15"),
    w("መጀመር", "mejemer", "to begin", "verb", "The infinitives", "grammar", "ትምህርት መጀመር እፈልጋለሁ።", "I want to start the class.", "PDF L7 ሀ.8"),
    w("መጨረስ", "mecheres", "to finish", "verb", "The infinitives", "grammar", "ሥራዬን መጨረስ አለብኝ።", "I must finish my work.", "PDF L7 ሀ.12"),
    w("መክፈት", "mekfet", "to open", "verb", "The infinitives", "grammar", "በሩን መክፈት ትችላለህ?", "Can you open the door?", "PDF L7 ሀ.9"),
    w("መቀመጥ", "mekemet", "to sit", "verb", "The infinitives", "grammar", "እዚህ መቀመጥ እችላለሁ?", "May I sit here?", "PDF L7 ሀ.23"),
    w("ማወቅ", "mawek", "to know", "verb", "The infinitives", "grammar", "ማወቅ እፈልጋለሁ።", "I want to know.", "PDF L7 ሀ.7"),
    w("መላክ", "melak", "to send", "verb", "The infinitives", "grammar", "ኢሜል መላክ አለብኝ።", "I must send an email.", "PDF L7 ሀ.13"),

    // ===== together deck: wanting, liking, being able =====
    w("እፈልጋለሁ", "ifelligalehu", "I want", "verb", "Wanting and liking", "together", "አማርኛ መማር እፈልጋለሁ።", "I want to learn Amharic.", "PDF L2 p.1; PDF L7 ለ.1"),
    w("ትፈልጋለህ", "tifelligaleh", "you (m.) want", "verb", "Wanting and liking", "together", "መቼ መመለስ ትፈልጋለህ?", "When do you want to come back?", "PDF L7 ለ.1", { forms: [{ am: "ትፈልጊያለሽ", tr: "tifelligiyalesh", en: "you (f.) want" }], accept: ["ትፈልጊያለሽ"] }),
    w("እወዳለሁ", "iwedalehu", "I like, I love", "verb", "Wanting and liking", "together", "መዋኘት እወዳለሁ።", "I like swimming.", "PDF L7 ለ.3, ለ.6"),
    w("አልወድም", "alwedim", "I do not like", "verb", "Wanting and liking", "together", "ሲኒማ ማየት አልወድም።", "I do not like watching films.", "PDF L7 ለ.7"),
    w("ትወዳለህ", "tiwedaleh", "you (m.) like", "verb", "Wanting and liking", "together", "ጥሬ ሥጋ መብላት ትወዳለህ?", "Do you like eating raw meat?", "PDF L7 ለ.5", { forms: [{ am: "ትወጃለሽ", tr: "tiwejalesh", en: "you (f.) like" }], accept: ["ትወጃለሽ"] }),
    w("እችላለሁ", "ichilalehu", "I can, I am able", "verb", "Wanting and liking", "together", "ነገ መምጣት እችላለሁ።", "I can come tomorrow.", "Built on ቻለ (VB line 77); pattern from PDF L7 ለ.2, ለ.4"),
    w("አልችልም", "alchilim", "I cannot", "verb", "Wanting and liking", "together", "ነገ መምጣት አልችልም።", "I cannot come tomorrow.", "PDF L7 ለ.4; PDF L6 ረ.19"),
    w("እንችላለን", "inchilalen", "we can", "verb", "Wanting and liking", "together", "በስንት ሰዓት መገናኘት እንችላለን?", "What time can we meet?", "PDF L7 ለ.2"),
    w("ትችላለህ", "tichilaleh", "you (m.) can", "verb", "Wanting and liking", "together", "በሩን መክፈት ትችላለህ?", "Can you open the door?", "PDF L10 ሠ.7 (ቀድመህ መምጣት ትችላለህ?)", { forms: [{ am: "ትችያለሽ", tr: "tichiyalesh", en: "you (f.) can" }], accept: ["ትችያለሽ"] }),
    w("አለብኝ", "alebign", "I must, I have to", "verb", "Wanting and liking", "together", "ዛሬ ገበያ መሄድ አለብኝ።", "Today I must go to the market.", "PDF L7 ለ.9, ለ.11"),
    w("የለብህም", "yelebihim", "you (m.) do not have to", "verb", "Wanting and liking", "together", "ነገ መምጣት የለብህም።", "You do not have to come tomorrow.", "PDF L7 ለ.10", { forms: [{ am: "የለብሽም", tr: "yelebishim", en: "you (f.) do not have to" }], accept: ["የለብሽም"] }),
    w("ቁርስ", "kurs", "breakfast", "noun", "Wanting and liking", "together", "ቁርስ ፍርፍር መብላት እወዳለሁ።", "I like eating firfir for breakfast.", "PDF L4 p.7; PDF L7 ለ.3"),
    w("ራስ", "ras", "self; head", "noun", "Wanting and liking", "together", "ራሴን ማስተዋወቅ እችላለሁ።", "I can introduce myself.", "SI line 2 (ራስን ማስተዋወቅ); PDF L2 ተ.1"),
    w("ታጠበ", "tattebe", "to wash oneself, to be washed", "verb", "Wanting and liking", "together", "እጅሽን ታጠብሽ?", "Did you wash your hands?", "VB line 130; PDF L5 መ.13"),
    w("ተቀመጠ", "tekemmete", "to sit down", "verb", "Wanting and liking", "together", "እባክሽ ተቀመጥ።", "Please sit down.", "VB line 137; PDF L7 ሀ.23")
  ];
  const id = am => { const v = V.find(x => x.am === am); if (!v) throw new Error("no vocab " + am); return v.id; };
  const ids = (...ams) => ams.map(id);
  const deckOf = s => V.filter(v => v.section === s).map(v => v.id);

  const L = {
    id: "lesson07", number: 7, titleAm: "ትምህርት ሰባት", titleEn: "Lesson 7", subtitleEn: "What I want, like, can and must do",
    theme: { en: "Diversions: food and free time", am: "ምግብ እና ትርፍ ጊዜ" },
    sectionThemes: {
      vocabulary: { en: "Food and drink", am: "ምግብ እና መጠጥ" },
      story: { en: "An evening out in Piassa", am: "በፒያሳ ማታ" },
      culture: { en: "What Ethiopians eat", am: "የኢትዮጵያ ምግብ" },
      grammar: { en: "The infinitive: to go, to eat, to see", am: "መሄድ፣ መብላት፣ ማየት" },
      together: { en: "Wanting, liking and being able", am: "መፈለግ፣ መውደድ፣ መቻል" }
    },
    goals: [
      { am: "የግስ መሠረታዊ ቅርጽ መሥራት እችላለሁ።", en: "I can turn any verb into its infinitive: to go, to eat, to see." },
      { am: "የምፈልገውን መናገር እችላለሁ።", en: "I can say what I want to do." },
      { am: "የምወደውን መናገር እችላለሁ።", en: "I can say what I like and do not like doing." },
      { am: "የምችለውን መናገር እችላለሁ።", en: "I can say what I can and cannot do." },
      { am: "ማድረግ ያለብኝን መናገር እችላለሁ።", en: "I can say what I must do and what I need not do." }
    ],
    warmup: [
      { am: "ምን መብላት ትወጃለሽ?", en: "What do you like to eat?" },
      { am: "በትርፍ ጊዜሽ ምን ማድረግ ትወጃለሽ?", en: "What do you like to do in your free time?" },
      { am: "ዛሬ ምን ማድረግ አለብሽ?", en: "What do you have to do today?" }
    ],
    vocab: V,
    // Words used in this lesson that are not Lesson 7 vocabulary. See the note in content/lesson01.js.
    allowWords: [
      // more infinitives, made by the rule this lesson teaches
      "መቅረት", "መሸጥ", "መስበር", "መሳም", "ማስገባት", "መሻገር", "ማደግ", "መጻፍ", "መሥራት", "ማዳመጥ", "ማጥናት",
      "መደወል", "መክፈል", "መልበስ", "ማስተዋወቅ", "መተዋወቅ", "መናገር", "መጠየቅ", "መርዳት", "መተኛት", "ማጠብ", "መቁረጥ",
      // want / like / can / must forms
      "ይፈልጋል", "ትፈልጊያለሽ", "እንፈልጋለን", "ይወዳል", "ትወጃለሽ", "እንወዳለን", "አንወድም", "ይችላል", "ትችያለሽ", "አይችልም",
      "አለብሽ", "አለብህ", "አለበት", "አለባት", "አለብን", "አለባችሁ", "አለባቸው", "የለብኝም", "የለብሽም", "የለብንም", "ነበረብኝ",
      // reflexive and ራስ forms
      "ራሴን", "ራስሽን", "ራስህን", "ራሱን", "ራሷን", "ራሳችንን", "ተቀመጥ", "ተቀመጪ", "ታጠብኩ", "ታጠብሽ", "ታጠብክ", "እባክሽ", "እባክህ",
      // words from other lessons used in examples and model answers
      "ይጣፍጣል", "እንበላለን", "አንበላም", "እንሠራለን", "እበላለሁ", "እጠጣለሁ", "እሄዳለሁ", "እገባለሁ", "እወዳለሁ", "አለሁ", "አለኝ",
      "የለኝም", "ትወዳለች", "ይበላሉ", "እንሄዳለን", "እናዳምጣለን", "አነባለሁ", "እጫወታለሁ", "እዋኛለሁ", "አጠናለሁ", "እንገናኛለን",
      "ሥራዬን", "እጅሽን", "እጆቻችንን", "በሩን", "መጽሐፉን", "ልብሴን", "ጓደኛዬን", "ጓደኞቼ", "ማርታ", "አበበ", "ሰብለ", "ሽፍን",
      "ትምህርት", "አማርኛ", "ሰዓት", "ቀን", "ማታ", "ጠዋት", "ነገ", "ዛሬ", "ትላንት", "ብዙ", "ትንሽ", "ጥሩ", "ቆንጆ", "በጣም",
      "ፒያሳ", "ገበያ", "ቤት", "እቤት", "ውኃ", "እንጀራ", "ቡና", "ሻይ", "ወጥ", "ምግቡ", "ምግብ", "ሥጋ", "ዶሮ", "ጾም", "በጾም",
      // the culture reading on food
      "ጤፍ", "ከጤፍ", "እህል", "ትንሹ", "ዓለም", "ዓይነት", "ወጦች", "ምስር", "ክክ", "ጎመን", "ድንች", "ቀይ", "ነጭ", "ሽንኩርት",
      "ይሠራል", "ይበላል", "ይጠጣል", "ያዘጋጃሉ", "ይቀመጣል", "አንድ", "ሁለት", "ሦስት", "አምስት", "ስድስት", "ሁሉም", "በእጃችን",
      "ጉርሻ", "ማጉረስ", "ፍቅር", "የፍቅር", "ምልክት", "የተለያዩ", "ትንንሽ", "ክምር", "ሳሕን", "በሳሕኑ",
      // goal and section labels
      "የግስ", "መሠረታዊ", "ቅርጽ", "መሥራት", "የምፈልገውን", "የምወደውን", "የምችለውን", "ያለብኝን", "መጠጥ", "መፈለግ", "መውደድ", "መቻል",
      // bare stems and endings quoted inside the explanations
      "መ", "ማ", "ት", "ሄድ", "በል", "አይ", "ደርግ", "ንበብ", "መር", "ገናኘት", "ቀመጥ", "ወቅ", "ግዛት", "ጣት", "ላክ",
      // dictionary forms of verbs named inside the infinitive and reflexive tables
      "አወቀ", "አደገ", "አስገባ", "ተሻገረ", "ቀረ", "ሰበረ", "ቻለ", "አጠበ", "ተገኘ", "አገናኘ", "አስተማረ", "መለሰ", "ተዘጋጀ",
      "ተዘጋጀህ", "ተማርኩ", "ተመለስኩ", "ተቀመጥኩ", "ተገናኘን", "ማብሰል", "የለብ", "እን", "ተመማር",
      // the full can / must tables
      "አትችልም", "አትችይም", "አንችልም", "የለበትም", "የለባትም", "የለባችሁም", "ትችያለሽ", "ይመጣሉ", "አላውቅም", "ጠጡ",
      // grammar-point title
      "የሚመለከቱ", "ግሶች",
      // the culture reading on food
      "አብረን", "ሚሊሜትር", "ያንሳል", "ይመግባል", "ግሉተን", "የለውም", "ታዋቂ", "ሆነ", "እህሉ", "ዱቄት", "ብረት",
      // the extended episode
      "ቦታ", "ቦታው", "ጭፈራም", "መቆየት", "እድለኛ", "እንሂድ", "ጮኸ", "ሙዚቃው", "መጨፈር", "ተማረች", "ትከሻ", "እስክስታ",
      "ብቻ", "ደክሞኛል", "መሥራት", "የለብኝም", "አልችልም", "እችላለሁ", "አለብኝ",
      "ከዚህ", "የሚሠራው", "አልቻለችም", "ትፈልጋለች", "ትገዛለች", "ንግግር", "ገንዘብ", "ሽንኩርት"
    ],
    sections: {}
  };

  // ================= VOCABULARY =================
  L.sections.vocabulary = {
    deck: deckOf("vocabulary"),
    practice: [
      { id: "l07-vocab-p1", type: "oddOneOut", prompt: "Three of these you would not eat during a fast. Which one could you?", options: ["ሥጋ", "ወተት", "ቅቤ", "ሽሮ"], answer: 3, explanation: "ሽሮ is made from ground peas, so it is fasting food. Meat, milk and butter are not.", source: "original" },
      { id: "l07-vocab-p2", type: "oddOneOut", prompt: "Which one is not something you drink?", options: ["ቡና", "ሻይ", "ወተት", "እንጀራ"], answer: 3, explanation: "እንጀራ is bread. The other three are drinks.", source: "original" },
      { id: "l07-vocab-p3", type: "oddOneOut", prompt: "Three of these are things you do in your free time. Which one is not?", options: ["መዋኘት", "መጫወት", "ማንበብ", "መሥራት"], answer: 3, explanation: "መሥራት is to work. Swimming, playing and reading are leisure.", source: "original" },
      { id: "l07-vocab-p4", type: "matching", prompt: "Match the food word with its English meaning.", pairs: [{ left: "እንጀራ", right: "the flat sourdough bread" }, { left: "ወጥ", right: "a spiced stew" }, { left: "ፍርፍር", right: "torn injera in sauce" }, { left: "ጥሬ ሥጋ", right: "raw meat" }, { left: "ሽሮ", right: "ground-pea stew" }, { left: "በርበሬ", right: "the red chilli spice mix" }, { left: "ጤፍ", right: "the grain injera is made from" }, { left: "ቅቤ", right: "butter" }], explanation: "ሽሮ and በርበሬ are the two words that will get you fed anywhere in Ethiopia.", source: "PDF L7 ለ; FSI Vol. 1" },
      { id: "l07-vocab-p5", type: "matching", prompt: "Match each question with an answer that fits it.", pairs: [{ left: "ምን መብላት ትወዳለህ?", right: "እንጀራ በወጥ እወዳለሁ።" }, { left: "ቡና መጠጣት ትወዳለህ?", right: "አዎ፤ በጣም እወዳለሁ።" }, { left: "ጥሬ ሥጋ ትወዳለህ?", right: "አይ፤ አልወድም።" }, { left: "ምን ማድረግ ትፈልጋለህ?", right: "መዋኘት እፈልጋለሁ።" }, { left: "ነገ መምጣት ትችላለህ?", right: "አይ፤ አልችልም።" }, { left: "ዛሬ ምን ማድረግ አለብህ?", right: "ገበያ መሄድ አለብኝ።" }], explanation: "Every answer keeps the infinitive and changes only the ending of the second verb.", source: "PDF L7 ለ" },
      { id: "l07-vocab-p6", type: "fillDialogue", prompt: "Complete the conversation at the restaurant.", lines: [{ speaker: "ማርታ", text: "ሽፍን፣ ምን ___ ትፈልጊያለሽ?" }, { speaker: "ሽፍን", text: "እንጀራ በወጥ ___ እፈልጋለሁ።" }, { speaker: "ማርታ", text: "ጥሬ ሥጋ ___ ትወጃለሽ?" }, { speaker: "ሽፍን", text: "አይ፤ ጥሬ ሥጋ ___ አልወድም።" }, { speaker: "ማርታ", text: "እሺ። ቡና ___ ትችያለሽ?" }], bank: ["መብላት", "መብላት", "መብላት", "መብላት", "መጠጣት"], answer: ["መብላት", "መብላት", "መብላት", "መብላት", "መጠጣት"], explanation: "The infinitive never changes; only the verb after it does.", source: "original (patterns from PDF L7 ለ)" },
      { id: "l07-vocab-p7", type: "fillBlanks", prompt: "Fill in the food word that fits.", text: "ከጤፍ የሚሠራው ___ ነው። · ለበዓል ___ ወጥ እንሠራለን። · በጾም ___ እንበላለን።", bank: ["እንጀራ", "ዶሮ", "ሽሮ"], answer: ["እንጀራ", "ዶሮ", "ሽሮ"], explanation: "Injera from teff, doro wot for a feast, shiro in the fast.", source: "original; FSI Vol. 1" },
      { id: "l07-vocab-p8", type: "type", mode: "en", prompt: "What is ፍርፍር?", answer: "torn injera mixed with sauce", accept: ["torn injera in sauce", "injera with sauce", "shredded injera with sauce", "injera torn up and mixed with wot"], explanation: "A common breakfast, and the one the PDF names in exercise ለ.3.", source: "PDF L7 ለ.3" },
      { id: "l07-vocab-p9", type: "type", prompt: "Write in Amharic: “I like eating injera.”", answer: "እንጀራ መብላት እወዳለሁ።", accept: ["እንጀራ መብላት እወዳለሁ"], answerTr: "injera meblat iwedalehu", explanation: "Object first, then the infinitive, then the verb that changes.", source: "PDF L7 ለ.3 pattern" },
      { id: "l07-vocab-p10", type: "open", prompt: "Write five sentences about food: three things you like eating or drinking, two you do not.", modelAnswer: "እንጀራ በወጥ መብላት እወዳለሁ።\nቡና መጠጣት እወዳለሁ።\nሽሮ መብላት እወዳለሁ።\nጥሬ ሥጋ መብላት አልወድም።\nሻይ መጠጣት አልወድም።", modelAnswerEn: "I like eating injera with wot. I like drinking coffee. I like eating shiro. I do not like eating raw meat. I do not like drinking tea.", checklist: ["Five different foods or drinks", "An infinitive in each sentence", "Three with እወዳለሁ and two with አልወድም"], source: "PDF L7 ለ" }
    ],
    communication: [
      { id: "l07-vocab-c1", type: "rolePlay", prompt: "Role-play: አበበ invites you out for the evening.", partnerName: "አበበ", meName: "ሽፍን", start: "start",
        nodes: {
          start: { partner: "ሽፍን! ማታ ምን ማድረግ ትፈልጊያለሽ?", partnerEn: "Shifin! What do you want to do this evening?", choices: [{ text: "ወደ ምግብ ቤት መሄድ እፈልጋለሁ።", en: "I want to go to a restaurant.", next: "n1" }, { text: "ሲኒማ ማየት እፈልጋለሁ።", en: "I want to see a film.", next: "n1b" }] },
          n1b: { partner: "ሲኒማ? እኔ ሲኒማ ማየት አልወድም። ምግብ ቤት እንሂድ?", partnerEn: "A film? I don't like watching films. Shall we go to a restaurant?", choices: [{ text: "እሺ! ምግብ ቤት እንሄዳለን።", en: "All right! We will go to a restaurant.", next: "n2" }] },
          n1: { partner: "በጣም ጥሩ! ምን መብላት ትወጃለሽ?", partnerEn: "Very good! What do you like to eat?", choices: [{ text: "እንጀራ በወጥ እወዳለሁ።", en: "I like injera with wot.", next: "n2" }, { text: "ሽሮ መብላት እወዳለሁ።", en: "I like eating shiro.", next: "n2" }] },
          n2: { partner: "ጥሬ ሥጋ መብላት ትወጃለሽ?", partnerEn: "Do you like eating raw meat?", choices: [{ text: "አይ፤ ጥሬ ሥጋ መብላት አልወድም።", en: "No, I do not like eating raw meat.", next: "n3" }, { text: "አዎ፤ ግን ትንሽ ብቻ።", en: "Yes, but only a little.", next: "n3" }] },
          n3: { partner: "እሺ። በስንት ሰዓት መገናኘት እንችላለን?", partnerEn: "All right. What time can we meet?", typed: true, model: "በአሥራ ሁለት ሰዓት መገናኘት እንችላለን።", next: "n4" },
          n4: { partner: "ጥሩ። ከምሳ በኋላ ምን ማድረግ ትፈልጊያለሽ?", partnerEn: "Good. What do you want to do after the meal?", typed: true, model: "ሙዚቃ ማዳመጥ እፈልጋለሁ።", next: "end" },
          end: { partner: "በጣም ጥሩ! ማታ እንገናኛለን።", partnerEn: "Very good! We will meet this evening.", end: true, note: "Run it again and take the other branch." }
        }, source: "original (patterns from PDF L7 ለ)" },
      { id: "l07-vocab-c2", type: "open", prompt: "Write-it: describe your free time in six sentences. Say three things you like doing, one you do not like, one you can do and one you cannot.", modelAnswer: "በትርፍ ጊዜዬ መጽሐፍ ማንበብ እወዳለሁ።\nሙዚቃ ማዳመጥ እወዳለሁ።\nመዋኘት እወዳለሁ።\nሲኒማ ማየት አልወድም።\nአማርኛ ትንሽ መናገር እችላለሁ።\nጃፓንኛ መናገር አልችልም።", modelAnswerEn: "In my free time I like reading books. I like listening to music. I like swimming. I do not like watching films. I can speak a little Amharic. I cannot speak Japanese.", checklist: ["Six infinitives", "Three with እወዳለሁ", "One with አልወድም", "One with እችላለሁ and one with አልችልም"], source: "PDF L7 ለ" },
      { id: "l07-vocab-c3", type: "tutorCard", title: "Order a meal and make a plan", task: "Speaking preparation for a teacher or friend. Part 1: order a meal for two, saying what each of you wants and does not want, and asking what the other likes. Part 2: agree a time and place to meet, using መገናኘት እንችላለን. Part 3: each of you names three things you must do tomorrow and one you need not do.", phrases: [{ am: "ምን መብላት ትፈልጊያለሽ?", en: "What do you want to eat?" }, { am: "… መብላት እፈልጋለሁ።", en: "I want to eat …" }, { am: "… መብላት እወዳለሁ። / አልወድም።", en: "I like eating … / I do not like it." }, { am: "በስንት ሰዓት መገናኘት እንችላለን?", en: "What time can we meet?" }, { am: "ነገ መምጣት እችላለሁ። / አልችልም።", en: "I can come tomorrow. / I cannot." }, { am: "ዛሬ … ማድረግ አለብኝ።", en: "Today I must do …" }, { am: "ነገ መምጣት የለብህም።", en: "You do not have to come tomorrow." }, { am: "ቡና ያለስኳር ትፈልጊያለሽ?", en: "Do you want coffee without sugar?" }], modelAnswers: [{ am: "እኔ ሽሮ መብላት እፈልጋለሁ። ጥሬ ሥጋ አልወድም። አንቺስ? — እኔ ዶሮ ወጥ እወዳለሁ።", en: "I want to eat shiro. I do not like raw meat. And you? — I like doro wot." }, { am: "ነገ ሥራ አለብኝ፤ ግን ከሰዓት በኋላ መገናኘት እንችላለን።", en: "Tomorrow I have work, but we can meet in the afternoon." }], source: "original" }
    ],
    canDo: { id: "l07-vocab-cando", type: "canDo", source: "original", statement: { am: "የምወደውን መናገር እችላለሁ።", en: "I can say what I like and do not like doing." }, task: { type: "type", prompt: "Prove it: write “I like swimming, but I do not like watching films” in Amharic.", answer: "መዋኘት እወዳለሁ፤ ግን ሲኒማ ማየት አልወድም።", accept: ["መዋኘት እወዳለሁ ግን ሲኒማ ማየት አልወድም።", "መዋኘት እወዳለሁ፤ ግን ሲኒማ ማየት አልወድም", "መዋኘት እወዳለሁ። ግን ሲኒማ ማየት አልወድም።"], answerTr: "mewagnet iwedalehu, gin sinima mayet alwedim", explanation: "Both halves keep the infinitive; only እወዳለሁ and አልወድም change.", source: "PDF L7 ለ.6, ለ.7" } }
  };

  // ================= STORY =================
  L.sections.story = {
    deck: deckOf("story"),
    episode: {
      title: { am: "በፒያሳ ማታ", en: "An evening in Piassa" },
      previously: "Shifin has been through Timket and a trip to Lake Langano with Martha. Abebe and Seble are married. Shifin's Amharic is now good enough that people answer her without switching to English.",
      cast: ["ሽፍን", "አበበ", "ማርታ", "ሰብለ"],
      lines: [
        { speaker: "", am: "ዓርብ ማታ ነው። አበበ ለሽፍን ደወለ።", en: "It is Friday evening. Abebe telephoned Shifin." },
        { speaker: "አበበ", am: "ሽፍን! ማታ ምን ማድረግ ትፈልጊያለሽ?", en: "Shifin! What do you want to do this evening?" },
        { speaker: "ሽፍን", am: "አላውቅም። ሥራዬን መጨረስ አለብኝ፤ ግን ከዚያ ነጻ ነኝ።", en: "I don't know. I have to finish my work, but after that I am free." },
        { speaker: "አበበ", am: "ወደ ምግብ ቤት መሄድ እንችላለን። ፒያሳ ጥሩ ምግብ ቤት አለ።", en: "We can go to a restaurant. There is a good restaurant in Piassa." },
        { speaker: "ሽፍን", am: "በጣም ጥሩ! በስንት ሰዓት መገናኘት እንችላለን?", en: "Very good! What time can we meet?" },
        { speaker: "አበበ", am: "በአሥራ ሁለት ሰዓት። ማርታና ሰብለም ይመጣሉ።", en: "At twelve o'clock. Martha and Seble are coming too." },
        { speaker: "", am: "በአሥራ ሁለት ሰዓት በፒያሳ ተገናኙ። ምግብ ቤቱ ትንሽ ነው፤ ግን ንጹሕ ነው።", en: "At twelve o'clock they met in Piassa. The restaurant is small, but it is clean." },
        { speaker: "ሰብለ", am: "ሽፍን፣ ምን መብላት ትወጃለሽ?", en: "Shifin, what do you like to eat?" },
        { speaker: "ሽፍን", am: "እንጀራ በወጥ እወዳለሁ። ግን ሁሉንም ወጥ አላውቅም።", en: "I like injera with wot. But I do not know all the stews." },
        { speaker: "ማርታ", am: "በያይነቱ መብላት ትችያለሽ። በአንድ ሳሕን ላይ ብዙ ዓይነት ወጥ አለ።", en: "You can eat beyaynetu. On one plate there are many kinds of stew." },
        { speaker: "ሽፍን", am: "በጣም ጥሩ! ያንን መሞከር እፈልጋለሁ።", en: "Very good! I want to try that." },
        { speaker: "አበበ", am: "እኔ ዶሮ ወጥ እወዳለሁ። ዶሮ ወጥ ለበዓል ነው፤ ግን ዛሬም አለ።", en: "I like doro wot. Doro wot is for feast days, but they have it today too." },
        { speaker: "ሰብለ", am: "ዛሬ ዓርብ ነው። ዓርብ ጾም ነው። ሥጋ መብላት የለብንም።", en: "Today is Friday. Friday is a fast day. We must not eat meat." },
        { speaker: "አበበ", am: "እውነት ነው! ረሳሁት። እኔም በያይነቱ እበላለሁ።", en: "That's true! I forgot. I will eat beyaynetu too." },
        { speaker: "ሽፍን", am: "ዓርብ ሁልጊዜ ጾም ነው?", en: "Is Friday always a fast day?" },
        { speaker: "ማርታ", am: "አዎ። ሮብና ዓርብ ጾም ነው። በጾም ሥጋ፣ ወተት እና ቅቤ አንበላም።", en: "Yes. Wednesday and Friday are fast days. In the fast we do not eat meat, milk or butter." },
        { speaker: "ሽፍን", am: "ስለዚህ በያይነቱ ሁልጊዜ አለ።", en: "So there is always beyaynetu." },
        { speaker: "ሰብለ", am: "ልክ ነሽ! ስለዚህ በኢትዮጵያ መብላት ቀላል ነው።", en: "You're right! That is why eating in Ethiopia is easy." },
        { speaker: "", am: "ምግቡ መጣ። ትልቅ ሳሕን ነው። በእንጀራው ላይ ብዙ ትንንሽ ክምር አለ።", en: "The food came. It is a big plate. On the injera there are many little mounds." },
        { speaker: "ሽፍን", am: "ሹካ የለም! በእጅ መብላት አለብኝ?", en: "There is no fork! Do I have to eat with my hand?" },
        { speaker: "ማርታ", am: "አዎ። በቀኝ እጅ እንበላለን። ከመብላታችን በፊት እጃችንን እንታጠባለን።", en: "Yes. We eat with the right hand. Before eating we wash our hands." },
        { speaker: "ሽፍን", am: "ገባኝ። መማር አለብኝ!", en: "I understand. I have to learn!" },
        { speaker: "", am: "አበበ እንጀራ ቆርሶ ወጥ አጠቀለለ። ከዚያ ለሽፍን ሰጣት።", en: "Abebe tore off some injera, wrapped it round the stew, and gave it to Shifin." },
        { speaker: "ሽፍን", am: "ምንድን ነው ይህ?", en: "What is this?" },
        { speaker: "ሰብለ", am: "ጉርሻ ነው። ማጉረስ የፍቅር ምልክት ነው። አንቺም ማጉረስ አለብሽ!", en: "It is a gursha. Feeding someone is a sign of affection. You must do it too!" },
        { speaker: "ሽፍን", am: "እሺ! ማድረግ እችላለሁ።", en: "All right! I can do that." },
        { speaker: "", am: "ሽፍን ለማርታ አጎረሰች። ሁሉም ሳቁ።", en: "Shifin fed Martha a gursha. Everyone laughed." },
        { speaker: "አበበ", am: "ሽፍን፣ አሁን ኢትዮጵያዊት ነሽ!", en: "Shifin, now you are Ethiopian!" },
        { speaker: "ሽፍን", am: "አመሰግናለሁ! ግን ጥሬ ሥጋ መብላት አልችልም።", en: "Thank you! But I cannot eat raw meat." },
        { speaker: "ማርታ", am: "መብላት የለብሽም! ሁላችንም አንበላም።", en: "You do not have to! Not all of us eat it." },
        { speaker: "", am: "ከምግብ በኋላ ቡና ጠጡ። ማታ ጥሩ ነበር።", en: "After the meal they drank coffee. It was a good evening." },
        { speaker: "ማርታ", am: "ሽፍን፣ ከምግብ በኋላ ምን ማድረግ ትፈልጊያለሽ?", en: "Shifin, what do you want to do after the meal?" },
        { speaker: "ሽፍን", am: "ሙዚቃ ማዳመጥ እፈልጋለሁ። ጭፈራ ማየት እወዳለሁ።", en: "I want to listen to music. I like watching the dancing." },
        { speaker: "አበበ", am: "ከዚህ አጠገብ ጥሩ ቦታ አለ። ሙዚቃ አለ፤ ጭፈራም አለ።", en: "There is a good place next door. There is music, and dancing too." },
        { speaker: "ሰብለ", am: "እኔ መሄድ አልችልም። ነገ ጠዋት ሥራ አለብኝ።", en: "I cannot go. Tomorrow morning I have work." },
        { speaker: "አበበ", am: "እኔም ነገ መሥራት አለብኝ፤ ግን ትንሽ መቆየት እችላለሁ።", en: "I also have to work tomorrow, but I can stay a little." },
        { speaker: "ሽፍን", am: "እኔ ነገ መሥራት የለብኝም። ቅዳሜ ነው!", en: "I do not have to work tomorrow. It is Saturday!" },
        { speaker: "ማርታ", am: "እድለኛ ነሽ! እንሂድ።", en: "You are lucky! Let's go." },
        { speaker: "", am: "ወደ ቦታው ሄዱ። ሙዚቃው ጮኸ። ሽፍን መጨፈር ተማረች።", en: "They went to the place. The music was loud. Shifin learned to dance." },
        { speaker: "ሽፍን", am: "መጨፈር ከባድ ነው! ትከሻ ብቻ ነው?", en: "Dancing is hard! Is it only the shoulders?" },
        { speaker: "ማርታ", am: "አዎ፤ እስክስታ ትከሻ ነው። ግን መማር ትችያለሽ።", en: "Yes, eskista is shoulders. But you can learn it." },
        { speaker: "ሽፍን", am: "መማር እፈልጋለሁ! ግን ዛሬ ደክሞኛል።", en: "I want to learn! But today I am tired." },
        { speaker: "ማርታ", am: "ምንም አይደለም። በሚቀጥለው ሳምንት መማር እንችላለን።", en: "It is nothing. We can learn next week." },
        { speaker: "ሽፍን", am: "በጣም ጥሩ! ማታ ጥሩ ነበር። አመሰግናለሁ።", en: "Very good! It was a good evening. Thank you." },
        { speaker: "አበበ", am: "ምንም አይደለም። ደህና እደሪ ሽፍን!", en: "It is nothing. Good night, Shifin!" },
        { speaker: "ሽፍን", am: "ደህና እደር አበበ። ደህና እደሪ ማርታ፤ ደህና እደሪ ሰብለ።", en: "Good night, Abebe. Good night, Martha; good night, Seble." }
      ],
      glossary: { "ነጻ": "free", "ሁሉንም": "all of them", "ያንን": "that one", "መሞከር": "to try", "ዛሬም": "today too", "እውነት": "truth, true", "ረሳሁት": "I forgot it", "እኔም": "I too", "ልክ": "right, correct", "በእንጀራው": "on the injera", "ትንንሽ": "little (plural)", "ክምር": "mound, heap", "በቀኝ": "with the right", "ቀኝ": "right (hand)", "ከመብላታችን": "before our eating", "እጃችንን": "our hands", "እንታጠባለን": "we wash", "ቆርሶ": "having torn off (Lesson 10)", "አጠቀለለ": "wrapped", "ሰጣት": "he gave her", "ጉርሻ": "gursha, a mouthful fed to someone by hand", "ማጉረስ": "to feed someone by hand", "ፍቅር": "love, affection", "የፍቅር": "of love", "ምልክት": "sign", "አንቺም": "you too", "አጎረሰች": "she fed (a gursha)", "ሁሉም": "everyone", "ሳቁ": "they laughed", "ማርታና": "Martha and", "ሰብለም": "Seble too", "ተገናኙ": "they met", "ምግብ ቤቱ": "the restaurant", "ደወለ": "he telephoned", "መጣ": "came", "ቦታ": "place", "ቦታው": "the place", "ጭፈራም": "dancing too", "እኔም": "I too", "መቆየት": "to stay", "እድለኛ": "lucky", "እንሂድ": "let's go (Lesson 9)", "ጮኸ": "was loud", "ሙዚቃው": "the music", "መጨፈር": "to dance", "ተማረች": "she learned", "ትከሻ": "shoulder", "እስክስታ": "eskista, the shoulder dance", "ብቻ": "only", "ደክሞኛል": "I am tired", "ከባድ": "hard, heavy" },
      newWords: ids("ዶሮ ወጥ", "በያይነቱ", "ጾም", "ምግብ ቤት", "ሽሮ")
    },
    expressions: [
      { group: "Inviting", am: "ማታ ምን ማድረግ ትፈልጊያለሽ?", en: "What do you want to do this evening?" },
      { group: "Inviting", am: "ወደ ምግብ ቤት መሄድ እንችላለን።", en: "We can go to a restaurant." },
      { group: "Arranging", am: "በስንት ሰዓት መገናኘት እንችላለን?", en: "What time can we meet?" },
      { group: "Ordering", am: "ምን መብላት ትወጃለሽ?", en: "What do you like to eat?" },
      { group: "Ordering", am: "እንጀራ በወጥ እወዳለሁ።", en: "I like injera with wot." },
      { group: "Refusing politely", am: "ጥሬ ሥጋ መብላት አልችልም።", en: "I cannot eat raw meat." },
      { group: "Refusing politely", am: "መብላት የለብሽም።", en: "You do not have to eat it." },
      { group: "Obligation", am: "ሥራዬን መጨረስ አለብኝ።", en: "I have to finish my work." },
      { group: "At the table", am: "በቀኝ እጅ እንበላለን።", en: "We eat with the right hand." },
      { group: "At the table", am: "ጉርሻ የፍቅር ምልክት ነው።", en: "A gursha is a sign of affection." }
    ],
    comprehension: [
      { id: "l07-story-q1", type: "whoSaid", prompt: "Who said it?", line: "ዛሬ ዓርብ ነው። ዓርብ ጾም ነው። ሥጋ መብላት የለብንም።", options: ["ማርታ", "ሰብለ", "አበበ", "ሽፍን"], answer: 1, explanation: "Seble, reminding Abebe that it is a fast day.", source: "original" },
      { id: "l07-story-q2", type: "whoSaid", prompt: "Who said it?", line: "እውነት ነው! ረሳሁት። እኔም በያይነቱ እበላለሁ።", options: ["ሽፍን", "ማርታ", "አበበ"], answer: 2, explanation: "Abebe, who had wanted doro wot.", source: "original" },
      { id: "l07-story-q3", type: "trueFalse", prompt: "True or false?", statement: "አበበ ዶሮ ወጥ በላ።", answer: false, correction: "አበበ በያይነቱ በላ፤ ምክንያቱም ዓርብ ጾም ነው።", explanation: "He wanted doro wot, then remembered it was Friday.", source: "original" },
      { id: "l07-story-q4", type: "trueFalse", prompt: "True or false?", statement: "በኢትዮጵያ ሮብና ዓርብ ጾም ነው።", answer: true, explanation: "Martha says so: ሮብና ዓርብ ጾም ነው።", source: "original" },
      { id: "l07-story-q5", type: "trueFalse", prompt: "True or false?", statement: "ሽፍን ጥሬ ሥጋ በላች።", answer: false, correction: "ጥሬ ሥጋ መብላት አልቻለችም። ማርታ “መብላት የለብሽም” አለች።", explanation: "She says she cannot, and Martha tells her she does not have to.", source: "original" },
      { id: "l07-story-q6", type: "mcq", prompt: "What is በያይነቱ?", options: ["a kind of bread", "one plate with many different stews on it", "raw meat", "a fast day"], answer: 1, explanation: "በአንድ ሳሕን ላይ ብዙ ዓይነት ወጥ አለ።", source: "original" },
      { id: "l07-story-q7", type: "mcq", prompt: "What is a ጉርሻ?", options: ["a kind of stew", "a mouthful you feed to someone else by hand", "the right hand", "a fast day"], answer: 1, explanation: "ማጉረስ የፍቅር ምልክት ነው። Feeding someone is a sign of affection.", source: "original" },
      { id: "l07-story-q8", type: "mcq", prompt: "What must you do before eating?", options: ["say a prayer", "wash your hands", "buy injera", "sit on the floor"], answer: 1, explanation: "ከመብላታችን በፊት እጃችንን እንታጠባለን።", source: "original" },
      { id: "l07-story-q9", type: "order", prompt: "Put the evening in order.", items: ["አበበ ለሽፍን ደወለ።", "በአሥራ ሁለት ሰዓት በፒያሳ ተገናኙ።", "ሰብለ፦ “ዓርብ ጾም ነው።”", "ምግቡ መጣ። በእጅ በሉ።", "ሽፍን ለማርታ አጎረሰች።", "ከምግብ በኋላ ቡና ጠጡ።"], explanation: "The call, the meeting, the fast-day reminder, the food, the gursha, the coffee.", source: "original" }
    ],
    expansion: [
      { id: "l07-story-x1", type: "open", prompt: "Predict: next week Shifin cooks an Ethiopian meal at home. Write three sentences about what she wants to make and what she must buy.", modelAnswer: "ሽፍን ሽሮ መሥራት ትፈልጋለች። በርበሬ እና ሽንኩርት መግዛት አለባት። እንጀራ ከገበያ ትገዛለች።", modelAnswerEn: "Shifin wants to make shiro. She has to buy berbere and onions. She will buy injera at the market.", checklist: ["Three sentences", "At least two infinitives", "One with ትፈልጋለች and one with አለባት"], source: "original" },
      { id: "l07-story-x2", type: "open", prompt: "Your opinion: eating from one shared plate, with your hands, and feeding each other. What do you think? One or two sentences with a reason.", modelAnswer: "ጥሩ ነው። አብረን መብላት ጥሩ ነው። ግን መማር አለብኝ።", modelAnswerEn: "It is good. Eating together is good. But I have to learn how.", checklist: ["Gave an opinion", "Gave one reason", "Used at least one infinitive"], source: "original" },
      { id: "l07-story-x3", type: "info", prompt: "Cultural note", am: "በኢትዮጵያ በአንድ ሳሕን ላይ አብረን እንበላለን። ጉርሻ የፍቅር ምልክት ነው።", en: "Three table rules are worth knowing before you sit down. First, the plate is shared: everyone eats from the same injera, so you take from the part nearest you and do not reach across. Second, you eat with your right hand only, and you wash before and after, which is why a jug and basin often come round the table. Third, the ጉርሻ: someone will tear off a piece of injera, wrap it round a stew and put it straight into your mouth. Refusing it is a small rejection of the person, not of the food. Accept it, and give one back. Sources: the food words in PDF Lesson 7 exercise ለ; Ethiopian cuisine and Beyaynetu, Wikipedia; see the Culture sources.", source: "PDF L7 ለ; see the Culture sources" }
    ],
    canDo: { id: "l07-story-cando", type: "canDo", source: "original", statement: { am: "ስለ ምግብ ንግግር መረዳት እችላለሁ።", en: "I can follow a conversation about food and what people like." }, task: { type: "mcq", prompt: "Read: “ሽሮ መብላት እወዳለሁ። ጥሬ ሥጋ ግን መብላት አልችልም።” Which is true?", options: ["The speaker likes raw meat.", "The speaker likes shiro but cannot eat raw meat.", "The speaker eats neither.", "The speaker must eat raw meat."], answer: 1, explanation: "እወዳለሁ = I like; አልችልም = I cannot.", source: "original" } }
  };

  // ================= CULTURE =================
  L.sections.culture = {
    deck: deckOf("culture"),
    reading: {
      title: { am: "የኢትዮጵያ ምግብ", en: "What Ethiopians eat" },
      paragraphs: [
        { am: "እንጀራ ከጤፍ ይሠራል። ጤፍ በዓለም ትንሹ እህል ነው። ከኢትዮጵያ ነው።", en: "Everything starts with **እንጀራ**, the wide, soft, slightly sour flatbread that is plate, cutlery and staple all at once. It is made from **ጤፍ**, teff, the smallest cereal grain in the world and one native to the Ethiopian highlands. The batter is left to ferment for days, which is where the sourness and the honeycomb of little holes come from." },
        { am: "በእንጀራው ላይ ወጥ አለ። ወጥ ብዙ ዓይነት ነው፦ ዶሮ ወጥ፣ ምስር ወጥ፣ ሽሮ እና ጎመን።", en: "On top of the injera go the **ወጥ**, the stews. The best known is **ዶሮ ወጥ**, chicken slow-cooked with onion, garlic, ginger, spiced butter and a great deal of **በርበሬ**, the red chilli blend at the centre of the whole cuisine, with hard-boiled eggs added at the end. Doro wot is the dish of feast days and of welcome, and it is as close as Ethiopia comes to a national dish." },
        { am: "በጾም ሥጋ፣ ወተት እና ቅቤ የለም። ስለዚህ ብዙ የጾም ምግብ አለ።", en: "Because Orthodox Christians fast on Wednesdays and Fridays and through long seasons, there has always had to be a full cuisine without meat, milk, eggs or butter. The result is **በያይነቱ**, “a bit of each”: one round of injera with five, six or more little mounds on it, lentils, split peas, **ሽሮ** made from ground peas, spiced greens, beetroot, potato and salad. Ask for it anywhere in the country and you will be fed well, whatever your own reasons for not eating meat." },
        { am: "አብረን በአንድ ሳሕን ላይ እንበላለን። በቀኝ እጅ እንበላለን። ጉርሻ የፍቅር ምልክት ነው።", en: "How you eat matters as much as what. The food arrives on one shared round, often on a **መሶብ**, the woven basket-table; everyone eats from the part in front of them with the right hand; and at some point someone will roll up a mouthful and feed it to you. That is the **ጉርሻ**, and it is a small act of affection, offered to guests and between family. Take it, and give one back." }
      ]
    },
    profile: {
      title: { am: "ጤፍ", en: "Teff" },
      paragraphs: [
        { am: "ጤፍ ትንሽ ነው። አንድ እህል ከአንድ ሚሊሜትር ያንሳል። ግን ኢትዮጵያን ይመግባል።", en: "Teff, *Eragrostis tef*, is the smallest cereal grain there is: a single seed is well under a millimetre across, and it takes roughly 150 of them to weigh what one grain of wheat weighs. It has been grown in the Ethiopian highlands for thousands of years and is grown almost nowhere else at scale." },
        { am: "ጤፍ ግሉተን የለውም። ስለዚህ በዓለም ታዋቂ ሆነ።", en: "Its size is the reason injera works the way it does: the whole grain, bran and all, goes into the flour, so the batter ferments quickly and the bread carries flavour and iron that a refined flour would lose. Teff contains no gluten, which is why it has become fashionable abroad in the last two decades. That popularity has been a mixed blessing at home, since export demand pushes up the price of the country's own staple." }
      ]
    },
    checks: [
      { id: "l07-cult-1", type: "trueFalse", prompt: "True or false?", statement: "Injera is made from wheat.", answer: false, correction: "It is made from ጤፍ, teff, a grain native to the Ethiopian highlands.", explanation: "Teff is the smallest cereal grain in the world.", source: "reading" },
      { id: "l07-cult-2", type: "trueFalse", prompt: "True or false?", statement: "በያይነቱ exists because of the fasting rules.", answer: true, explanation: "A cuisine without meat, milk or butter had to exist for the fast days, and beyaynetu is its best-known form.", source: "reading" },
      { id: "l07-cult-3", type: "mcq", prompt: "What is በርበሬ?", options: ["a stew of lentils", "the red chilli spice blend", "the woven table", "spiced butter"], answer: 1, explanation: "It is the spice mix at the centre of Ethiopian cooking.", source: "reading" },
      { id: "l07-cult-4", type: "mcq", prompt: "Which hand do you eat with?", options: ["either", "the left", "the right", "both"], answer: 2, explanation: "በቀኝ እጅ እንበላለን።", source: "reading" },
      { id: "l07-cult-5", type: "fillBlanks", prompt: "Complete the sentences about the food.", text: "እንጀራ ከ___ ይሠራል። · ___ ወጥ ለበዓል ነው። · በጾም ___ እንበላለን።", answer: ["ጤፍ", "ዶሮ", "ሽሮ"], explanation: "Teff, doro wot, shiro.", source: "reading" },
      { id: "l07-cult-6", type: "type", mode: "en", prompt: "Short answer: what is a ጉርሻ, and what does it mean?", answer: "a mouthful fed to someone by hand, as a sign of affection", accept: ["feeding someone by hand", "a mouthful you feed someone", "a sign of affection, feeding someone", "putting food in someone's mouth as affection"], explanation: "Refusing one is a small rejection of the person, not the food.", source: "reading" },
      { id: "l07-cult-7", type: "open", prompt: "Opinion: teff has become popular abroad because it has no gluten, which has pushed up the price at home. What do you think about that? Answer in English or simple Amharic.", modelAnswer: "ጥሩ አይደለም። ጤፍ ለኢትዮጵያ ነው። ግን ገንዘብ ጥሩ ነው።", modelAnswerEn: "It cuts both ways. Export income is real, but a staple getting more expensive at home is a serious cost for the people who depend on it.", checklist: ["Gave an opinion", "Gave one reason"], source: "original" }
    ],
    sources: [
      "Injera – Wikipedia (made from teff, Eragrostis tef, the world's smallest cereal grain, native to the Ethiopian highlands; fermentation): https://en.wikipedia.org/wiki/Injera",
      "Ethiopian cuisine – Wikipedia (doro wot with berbere and niter kibbeh; the effect of fasting on the development of plant-based dishes): https://en.wikipedia.org/wiki/Ethiopian_cuisine",
      "Beyaynetu – Wikipedia (the fasting combination plate: injera with five, six or more mounds of lentil and vegetable stews): https://en.wikipedia.org/wiki/Beyaynetu",
      "The food words እንጀራ, ወጥ, ፍርፍር and ጥሬ ሥጋ are all from the learner's own PDF, Lesson 7 exercise ለ and Lesson 3 መ.6.",
      "ዶሮ, በርበሬ, ቅቤ, ወተት, ዳቦ, ሽሮ, ጤፍ, በያይነቱ, ጣፋጭ, ቅመም, ሙዚቃ and ጭፈራ carry a “check with teacher” marker: they are standard words but do not appear in the learner's three files.",
      "The gursha custom and the shared plate are described in the sources above and in the Cultural Atlas entry used for Lesson 3: https://culturalatlas.sbs.com.au/ethiopian-culture/ethiopian-culture-greetings"
    ]
  };

  // ================= GRAMMAR =================
  L.sections.grammar = {
    deck: deckOf("grammar"),
    points: [
      {
        id: "l07-g1", title: { am: "የግስ መሠረታዊ ቅርጽ", en: "The infinitive: to go, to eat, to see" },
        explanation: "The infinitive is the “to …” form, and in Amharic it is the form you meet in a dictionary entry after the past. It is built with **መ-** or **ማ-** on the front, and there are only three patterns to learn. Which one you use depends on how the **past** form of the verb begins.\n\n**1. Ordinary verbs take መ-**\n\nሄደ → **መሄድ** to go · በላ → **መብላት** to eat · መጣ → **መምጣት** to come · ሸጠ → **መሸጥ** to sell · ላከ → **መላክ** to send · ከፈተ → **መክፈት** to open · ጨረሰ → **መጨረስ** to finish\n\n**2. Verbs beginning with አ- take ማ-**\n\nአየ → **ማየት** to see · አወቀ → **ማወቅ** to know · አደረገ → **ማድረግ** to do · አመጣ → **ማምጣት** to bring · አነበበ → **ማንበብ** to read · አደገ → **ማደግ** to grow · አስገባ → **ማስገባት** to bring in\n\n**3. Verbs beginning with ተ- take መ- and drop the ተ-**\n\nተማረ → **መማር** to learn · ተመለሰ → **መመለስ** to return · ተጫወተ → **መጫወት** to play · ተገናኘ → **መገናኘት** to meet · ተቀመጠ → **መቀመጥ** to sit · ተሻገረ → **መሻገር** to cross\n\nMany infinitives end in **-ት**, and it is worth noticing which: the short two-letter stems usually do (መብላት, መምጣት, ማየት, መገናኘት), the longer ones usually do not (መክፈት, መጨረስ, መጫወት).\n\nThe infinitive also works as a **noun**: መዋኘት እወዳለሁ። literally says “I love swimming”.",
        table: { headers: ["Past", "Infinitive", "English", "Pattern"], rows: [["ሄደ", "መሄድ", "to go", "መ-"], ["በላ", "መብላት", "to eat", "መ-"], ["መጣ", "መምጣት", "to come", "መ-"], ["ቀረ", "መቅረት", "to stay away", "መ-"], ["ሸጠ", "መሸጥ", "to sell", "መ-"], ["ላከ", "መላክ", "to send", "መ-"], ["ሰበረ", "መስበር", "to break", "መ-"], ["ጨረሰ", "መጨረስ", "to finish", "መ-"], ["ከፈተ", "መክፈት", "to open", "መ-"], ["ጀመረ", "መጀመር", "to begin", "መ-"], ["ሳመ", "መሳም", "to kiss", "መ-"], ["አየ", "ማየት", "to see", "ማ-"], ["አወቀ", "ማወቅ", "to know", "ማ-"], ["አመጣ", "ማምጣት", "to bring", "ማ-"], ["አደረገ", "ማድረግ", "to do", "ማ-"], ["አነበበ", "ማንበብ", "to read", "ማ-"], ["አደገ", "ማደግ", "to grow", "ማ-"], ["አስገባ", "ማስገባት", "to bring in", "ማ-"], ["ተማረ", "መማር", "to learn", "መ- (ተ- drops)"], ["ተመለሰ", "መመለስ", "to return", "መ- (ተ- drops)"], ["ተጫወተ", "መጫወት", "to play", "መ- (ተ- drops)"], ["ተገናኘ", "መገናኘት", "to meet", "መ- (ተ- drops)"], ["ተቀመጠ", "መቀመጥ", "to sit", "መ- (ተ- drops)"], ["ተሻገረ", "መሻገር", "to cross", "መ- (ተ- drops)"]] },
        examples: [
          { am: "መቼ መመለስ ትፈልጋለህ?", en: "When do you want to come back?", source: "PDF L7 ለ.1" },
          { am: "መዋኘት እወዳለሁ፡፡", en: "I like swimming.", source: "PDF L7 ለ.6" },
          { am: "ሲኒማ ማየት አልወድም፡፡", en: "I do not like watching films.", source: "PDF L7 ለ.7" }
        ],
        manualRef: true,
        practice: [
          { id: "l07-g1-1", type: "mcq", prompt: "Which prefix does a verb beginning with አ- take?", options: ["መ-", "ማ-", "ተ-", "የ-"], answer: 1, explanation: "አየ → ማየት, አደረገ → ማድረግ.", source: "PDF L7 ሀ" },
          { id: "l07-g1-2", type: "mcq", prompt: "What happens to the ተ- of ተማረ in the infinitive?", options: ["It stays: ተመማር.", "It drops, and መ- is added: መማር.", "It becomes ማ-.", "Nothing changes."], answer: 1, explanation: "ተማረ → መማር.", source: "PDF L7 ሀ.17" },
          { id: "l07-g1-3", type: "type", prompt: "Give the infinitive of መጣ (PDF exercise ሀ.1).", answer: "መምጣት", answerTr: "memtat", explanation: "Ordinary verb, so መ-.", source: "PDF L7 ሀ.1" },
          { id: "l07-g1-4", type: "type", prompt: "Give the infinitive of በላ (PDF exercise ሀ.2).", answer: "መብላት", answerTr: "meblat", explanation: "መ- plus the stem, with -ት on the end.", source: "PDF L7 ሀ.2" },
          { id: "l07-g1-5", type: "type", prompt: "Give the infinitive of አየ (PDF exercise ሀ.3).", answer: "ማየት", answerTr: "mayet", explanation: "Begins with አ-, so ማ-.", source: "PDF L7 ሀ.3" },
          { id: "l07-g1-6", type: "type", prompt: "Give the infinitive of ተመለሰ (PDF exercise ሀ.18).", answer: "መመለስ", answerTr: "memeles", explanation: "The ተ- drops and መ- takes its place.", source: "PDF L7 ሀ.18" },
          { id: "l07-g1-7", type: "type", prompt: "Give the infinitive of አነበበ (PDF exercise ሀ.22).", answer: "ማንበብ", answerTr: "manbeb", explanation: "አ- verb, so ማ-.", source: "PDF L7 ሀ.22" },
          { id: "l07-g1-8", type: "type", prompt: "Give the infinitive of ተጫወተ (PDF exercise ሀ.19).", answer: "መጫወት", answerTr: "mechawet", explanation: "ተ- drops, መ- added.", source: "PDF L7 ሀ.19" },
          { id: "l07-g1-9", type: "fillBlanks", prompt: "Fill in the infinitive of each verb (PDF exercise ሀ).", text: "ሄደ → ___ · አደረገ → ___ · ተገናኘ → ___", answer: ["መሄድ", "ማድረግ", "መገናኘት"], explanation: "One of each of the three patterns.", source: "PDF L7 ሀ.4, ሀ.21, ሀ.20" },
          { id: "l07-g1-10", type: "fillBlanks", prompt: "Fill in the infinitive of each verb (PDF exercise ሀ).", text: "ሸጠ → ___ · አወቀ → ___ · ተቀመጠ → ___", answer: ["መሸጥ", "ማወቅ", "መቀመጥ"], explanation: "መ-, ማ-, and ተ- dropping.", source: "PDF L7 ሀ.6, ሀ.7, ሀ.23" },
          { id: "l07-g1-11", type: "open", prompt: "Take six verbs you know from earlier lessons and write each one's infinitive, with its English meaning.", modelAnswer: "ጻፈ → መጻፍ (to write)\nገዛ → መግዛት (to buy)\nጠጣ → መጠጣት (to drink)\nአጠና → ማጥናት (to study)\nተናገረ → መናገር (to speak)\nአዳመጠ → ማዳመጥ (to listen)", modelAnswerEn: "Six verbs turned into infinitives, two of each pattern.", checklist: ["Six verbs", "At least one from each of the three patterns", "Each one glossed in English"], source: "PDF L7 ሀ" }
        ]
      },
      {
        id: "l07-g2", title: { am: "መፈለግ እና መውደድ", en: "Want and like: infinitive plus a second verb" },
        explanation: "Once you have the infinitive, the pattern is always the same, and it is the opposite way round from English:\n\n**[object] + [infinitive] + [the verb that changes]**\n\nቡና **መጠጣት** **እወዳለሁ**። = coffee to-drink I-like. I like drinking coffee.\n\nOnly the **last** verb changes for the person and for positive or negative. The infinitive never moves and never changes.\n\n**Want:** እፈልጋለሁ I want · ትፈልጋለህ you (m.) · ትፈልጊያለሽ you (f.) · ይፈልጋል he · እንፈልጋለን we · አልፈልግም I do not want\n\n**Like:** እወዳለሁ I like · ትወዳለህ you (m.) · ትወጃለሽ you (f.) · ይወዳል he · እንወዳለን we · አልወድም I do not like\n\nSo one sentence, four ways:\n\nመዋኘት **እወዳለሁ**። I like swimming.\nመዋኘት **አልወድም**። I do not like swimming.\nመዋኘት **ትወዳለህ**? Do you like swimming?\nመዋኘት **እፈልጋለሁ**። I want to swim.\n\n**Purpose with ለ-.** To say what you are going to do something **for**, put **ለ-** on the infinitive:\n\nመጽሐፍ **ለመግዛት** ወደ ፒያሳ እሄዳለሁ። I go to Piassa **to buy** a book.",
        table: { headers: ["Amharic", "English"], rows: [["መዋኘት እወዳለሁ።", "I like swimming."], ["መዋኘት አልወድም።", "I do not like swimming."], ["ቡና መጠጣት ትወዳለህ?", "Do you like drinking coffee?"], ["መመለስ እፈልጋለሁ።", "I want to come back."], ["መቼ መመለስ ትፈልጋለህ?", "When do you want to come back?"], ["ጥሬ ሥጋ መብላት ትወዳለህ?", "Do you like eating raw meat?"], ["መጽሐፍ ለመግዛት ወደ ፒያሳ እሄዳለሁ።", "I go to Piassa to buy a book."]] },
        examples: [
          { am: "መቼ መመለስ ትፈልጋለህ?", en: "When do you want to come back?", source: "PDF L7 ለ.1" },
          { am: "ቁርስ ፍርፍር መብላት እወዳለሁ፡፡", en: "I like eating firfir for breakfast.", source: "PDF L7 ለ.3 (with ቁርስ for ቁረስ, corrections log C-58)" },
          { am: "ጥሬ ሥጋ መብላት ትወዳለህ?", en: "Do you like eating raw meat?", source: "PDF L7 ለ.5" },
          { am: "መጽሐፍ ለመግዛት ወደ ፒያሳ እሄዳለሁ፡፡", en: "I go to Piassa to buy a book.", source: "PDF L7 ለ.8" }
        ],
        practice: [
          { id: "l07-g2-1", type: "mcq", prompt: "Which part of “ቡና መጠጣት እወዳለሁ” changes if you talk about someone else?", options: ["ቡና", "መጠጣት", "እወዳለሁ", "all of it"], answer: 2, explanation: "Only the last verb changes: ይወዳል, ትወዳለች, and so on.", source: "PDF L7 ለ" },
          { id: "l07-g2-2", type: "mcq", prompt: "What does ለ- on an infinitive add?", options: ["a negative", "a question", "purpose: “in order to”", "the past"], answer: 2, explanation: "ለመግዛት = in order to buy.", source: "PDF L7 ለ.8" },
          { id: "l07-g2-3", type: "transform", prompt: "Make it negative.", from: "ሲኒማ ማየት እወዳለሁ።", instruction: "Change እወዳለሁ to the negative.", answer: "ሲኒማ ማየት አልወድም።", accept: ["ሲኒማ ማየት አልወድም"], answerTr: "sinima mayet alwedim", explanation: "This is PDF exercise ለ.7 exactly.", source: "PDF L7 ለ.7" },
          { id: "l07-g2-4", type: "transform", prompt: "Ask the question of a woman.", from: "ጥሬ ሥጋ መብላት ትወዳለህ?", instruction: "Change the ending to the form for አንቺ.", answer: "ጥሬ ሥጋ መብላት ትወጃለሽ?", accept: ["ጥሬ ሥጋ መብላት ትወጃለሽ"], answerTr: "tirie siga meblat tiwejalesh", explanation: "ትወዳለህ → ትወጃለሽ.", source: "PDF L7 ለ.5" },
          { id: "l07-g2-5", type: "transform", prompt: "Change “like” to “want”.", from: "መዋኘት እወዳለሁ።", instruction: "Say that you want to swim.", answer: "መዋኘት እፈልጋለሁ።", accept: ["መዋኘት እፈልጋለሁ"], answerTr: "mewagnet ifelligalehu", explanation: "Only the last verb changes.", source: "PDF L7 ለ.1, ለ.6" },
          { id: "l07-g2-6", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ለ.1).", from: "መቼ መመለስ ትፈልጋለህ?", answer: "When do you want to come back?", accept: ["when do you want to come back", "When do you want to return?"], explanation: "መቼ, then the infinitive, then the verb.", source: "PDF L7 ለ.1" },
          { id: "l07-g2-7", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ለ.8).", from: "መጽሐፍ ለመግዛት ወደ ፒያሳ እሄዳለሁ፡፡", answer: "I go to Piassa to buy a book.", accept: ["i go to piassa to buy a book", "I will go to Piassa to buy a book."], explanation: "ለመግዛት gives the purpose.", source: "PDF L7 ለ.8" },
          { id: "l07-g2-8", type: "translate", direction: "en-am", prompt: "Translate into Amharic: “I like eating injera, but I do not like drinking tea.”", from: "I like eating injera, but I do not like drinking tea.", answer: "እንጀራ መብላት እወዳለሁ፤ ግን ሻይ መጠጣት አልወድም።", accept: ["እንጀራ መብላት እወዳለሁ ግን ሻይ መጠጣት አልወድም።", "እንጀራ መብላት እወዳለሁ፤ ግን ሻይ መጠጣት አልወድም"], explanation: "Two of the same pattern, joined by ግን.", source: "PDF L7 ለ.3, ለ.7 pattern" },
          { id: "l07-g2-9", type: "type", prompt: "Write in Amharic: “I go to the market to buy fruit.”", answer: "ፍራፍሬ ለመግዛት ወደ ገበያ እሄዳለሁ።", accept: ["ፍራፍሬ ለመግዛት ወደ ገበያ እሄዳለሁ"], answerTr: "firafirie lemegzat wede gebeya ihiedalehu", explanation: "ለ- on the infinitive gives “in order to”.", source: "PDF L7 ለ.8 pattern" },
          { id: "l07-g2-10", type: "open", prompt: "Write six sentences: three things you want to do this week and three you like doing in general.", modelAnswer: "በዚህ ሳምንት አማርኛ መማር እፈልጋለሁ።\nጓደኞቼን ማየት እፈልጋለሁ።\nወደ ገበያ መሄድ እፈልጋለሁ።\nመጽሐፍ ማንበብ እወዳለሁ።\nሙዚቃ ማዳመጥ እወዳለሁ።\nመዋኘት እወዳለሁ።", modelAnswerEn: "This week I want to learn Amharic. I want to see my friends. I want to go to the market. I like reading books. I like listening to music. I like swimming.", checklist: ["Six infinitives", "Three with እፈልጋለሁ and three with እወዳለሁ", "The infinitive comes before the changing verb"], source: "PDF L7 ለ" }
        ]
      },
      {
        id: "l07-g3", title: { am: "መቻል እና አለብኝ", en: "Can, cannot, must and need not" },
        explanation: "Two more verbs slot into exactly the same frame.\n\n**Can, with ቻለ.** እችላለሁ I can · ትችላለህ you (m.) · ትችያለሽ you (f.) · ይችላል he · **እንችላለን** we · አልችልም I cannot\n\nነገ መምጣት **አልችልም**። I cannot come tomorrow.\nበስንት ሰዓት መገናኘት **እንችላለን**? What time can we meet?\n\n**Must, with አለብኝ.** This one is different and worth looking at closely. **አለ** is the verb you learnt in Lesson 4 for “there is”, and **-ብ-** plus an object ending makes it “it is on me”, which is how Amharic says “I must”:\n\n**አለብኝ** I must · **አለብህ** you (m.) must · **አለብሽ** you (f.) must · **አለበት** he must · **አለባት** she must · **አለብን** we must · **አለባችሁ** you (pl.) must\n\nዛሬ ገበያ መሄድ **አለብኝ**። Today I must go to the market.\n\nThe negative is **የለብ- … -ም**, and it means “do not have to”, not “must not”:\n\nነገ መምጣት **የለብህም**። You do not have to come tomorrow.\n\nThe same form without an infinitive means simply “I have something on me, on my plate”: ነገ ብዙ ሥራ **አለብኝ**። Tomorrow I have a lot of work. You will meet a great deal more of this in Lesson 8.",
        tables: [
          { title: "Can", headers: ["Person", "can", "cannot"], rows: [["እኔ", "እችላለሁ", "አልችልም"], ["አንተ", "ትችላለህ", "አትችልም"], ["አንቺ", "ትችያለሽ", "አትችይም"], ["እሱ", "ይችላል", "አይችልም"], ["እኛ", "እንችላለን", "አንችልም"]] },
          { title: "Must", headers: ["Person", "must", "need not"], rows: [["እኔ", "አለብኝ", "የለብኝም"], ["አንተ", "አለብህ", "የለብህም"], ["አንቺ", "አለብሽ", "የለብሽም"], ["እሱ", "አለበት", "የለበትም"], ["እሷ", "አለባት", "የለባትም"], ["እኛ", "አለብን", "የለብንም"], ["እናንተ", "አለባችሁ", "የለባችሁም"]] }
        ],
        examples: [
          { am: "በስንት ሰዓት መገናኘት እንችላለን?", en: "What time can we meet?", source: "PDF L7 ለ.2" },
          { am: "ነገ መምጣት አልችልም፡፡", en: "I cannot come tomorrow.", source: "PDF L7 ለ.4" },
          { am: "ዛሬ ገበያ መሄድ አለብኝ፡፡", en: "Today I must go to the market.", source: "PDF L7 ለ.9 (with ገበያ for ገቤያ, corrections log C-59)" },
          { am: "ነገ መምጣት የለብህም፡፡", en: "You do not have to come tomorrow.", source: "PDF L7 ለ.10" },
          { am: "ነገ ብዙ ሥራ አለብኝ፡፡", en: "Tomorrow I have a lot of work.", source: "PDF L7 ለ.11" }
        ],
        manualRef: true,
        practice: [
          { id: "l07-g3-1", type: "mcq", prompt: "Which one means “we can”?", options: ["እችላለሁ", "እንችላለን", "ትችላለህ", "አልችልም"], answer: 1, explanation: "እን- prefix, -አለን ending.", source: "PDF L7 ለ.2" },
          { id: "l07-g3-2", type: "mcq", prompt: "የለብህም means…", options: ["you must not", "you do not have to", "you cannot", "you do not want to"], answer: 1, explanation: "It removes the obligation rather than forbidding the action.", source: "PDF L7 ለ.10" },
          { id: "l07-g3-3", type: "mcq", prompt: "አለብኝ is built on which verb?", options: ["ነው", "አለ (there is)", "ቻለ", "ፈለገ"], answer: 1, explanation: "አለ + -ብ- + the object ending: “it is on me”.", source: "PDF L7 ለ.9" },
          { id: "l07-g3-4", type: "fillBlanks", prompt: "Fill in the right form of “must”.", text: "እኔ መሄድ ___። · አንቺ መምጣት ___። · እኛ መጨረስ ___።", answer: ["አለብኝ", "አለብሽ", "አለብን"], explanation: "The ending changes for the person, exactly like an object ending.", source: "PDF L7 ለ.9–11" },
          { id: "l07-g3-5", type: "fillBlanks", prompt: "Fill in the right form of “can”.", text: "እኔ መምጣት ___። · እኛ መገናኘት ___። · አንተ መክፈት ___?", answer: ["እችላለሁ", "እንችላለን", "ትችላለህ"], explanation: "Same prefixes and endings as any imperfect verb.", source: "PDF L7 ለ.2, ለ.4" },
          { id: "l07-g3-6", type: "transform", prompt: "Make it negative.", from: "ነገ መምጣት እችላለሁ።", instruction: "Say that you cannot come tomorrow.", answer: "ነገ መምጣት አልችልም።", accept: ["ነገ መምጣት አልችልም"], answerTr: "nege memtat alchilim", explanation: "This is PDF exercise ለ.4 exactly.", source: "PDF L7 ለ.4" },
          { id: "l07-g3-7", type: "transform", prompt: "Say it about yourself instead.", from: "ነገ መምጣት የለብህም።", instruction: "Change the ending to the form for እኔ.", answer: "ነገ መምጣት የለብኝም።", accept: ["ነገ መምጣት የለብኝም"], answerTr: "nege memtat yelebignim", explanation: "-ህ becomes -ኝ inside the negative frame.", source: "PDF L7 ለ.10" },
          { id: "l07-g3-8", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ለ.11).", from: "ነገ ብዙ ሥራ አለብኝ፡፡", answer: "Tomorrow I have a lot of work.", accept: ["tomorrow i have a lot of work", "I have a lot of work tomorrow.", "Tomorrow I have much work."], explanation: "Without an infinitive, አለብኝ means “I have it on me”.", source: "PDF L7 ለ.11" },
          { id: "l07-g3-9", type: "translate", direction: "en-am", prompt: "Translate into Amharic: “Today I must finish my work, so I cannot come.”", from: "Today I must finish my work, so I cannot come.", answer: "ዛሬ ሥራዬን መጨረስ አለብኝ፤ ስለዚህ መምጣት አልችልም።", accept: ["ዛሬ ሥራዬን መጨረስ አለብኝ ስለዚህ መምጣት አልችልም።", "ዛሬ ሥራዬን መጨረስ አለብኝ፤ ስለዚህ መምጣት አልችልም"], explanation: "Two infinitive frames joined by ስለዚህ.", source: "PDF L7 ለ.9, ለ.4 pattern" },
          { id: "l07-g3-10", type: "open", prompt: "Write six sentences: two things you must do tomorrow, two you do not have to do, and two you cannot do.", modelAnswer: "ነገ ሥራዬን መጨረስ አለብኝ።\nነገ ወደ ገበያ መሄድ አለብኝ።\nነገ ማብሰል የለብኝም።\nቅዳሜ መሥራት የለብኝም።\nጃፓንኛ መናገር አልችልም።\nጥሬ ሥጋ መብላት አልችልም።", modelAnswerEn: "Tomorrow I must finish my work. Tomorrow I must go to the market. Tomorrow I do not have to cook. On Saturday I do not have to work. I cannot speak Japanese. I cannot eat raw meat.", checklist: ["Six infinitives", "Two with አለብኝ, two with የለብኝም, two with አልችልም", "Each sentence ends with ።"], source: "PDF L7 ለ" }
        ]
      },
      {
        id: "l07-g4", title: { am: "ራስን የሚመለከቱ ግሶች", en: "Doing it to yourself: the ተ- verbs and ራስ" },
        explanation: "You have met a lot of verbs beginning with **ተ-** without being told what the ተ- does. It does two jobs, and both are worth knowing.\n\n**1. It turns the action back on the doer.** Compare:\n\nአጠበ he washed (something) → **ታ**ጠበ he washed **himself**\nቀመጠ (put) → **ተ**ቀመጠ he sat **himself** down\n\nSo እጅሽን ታጠብሽ? = did you wash your hands? and ተቀመጥ = sit down.\n\n**2. It makes the verb passive, or reciprocal.** ተገኘ = to be found. ተገናኘ = to meet **each other**, which is why it always takes two people.\n\n**The other way: ራስ.** For a real reflexive with emphasis, Amharic uses **ራስ** (self, head) with a possessive ending, and it behaves like an ordinary object:\n\n**ራሴን** myself · **ራስህን** yourself (m.) · **ራስሽን** yourself (f.) · **ራሱን** himself · **ራሷን** herself · **ራሳችንን** ourselves\n\n**ራሴን** ማስተዋወቅ እችላለሁ። I can introduce **myself**.\n\nThat sentence is the title of the very first dialogue in your PDF, ራስን ማስተዋወቅ, and of your self-introduction file. You have been using this grammar since Lesson 1 without knowing its name.\n\nThis point is assembled from the ተ- verbs in your own lists; the explanation of what ተ- does comes from the FSI course, so the practice items carry a “check with teacher” marker.",
        table: { headers: ["Plain verb", "ተ- verb", "What changed"], rows: [["አጠበ (washed something)", "ታጠበ (washed himself)", "back on the doer"], ["አገኘ (found)", "ተገኘ (was found, was present)", "passive"], ["አገናኘ (brought together)", "ተገናኘ (met each other)", "reciprocal"], ["አስተማረ (taught)", "ተማረ (learned)", "back on the doer"], ["መለሰ (gave back)", "ተመለሰ (came back)", "back on the doer"], ["አዘጋጀ (prepared)", "ተዘጋጀ (got ready)", "back on the doer"], ["—", "ራሴን ማስተዋወቅ", "self, with ራስ"]] },
        examples: [
          { am: "እጅሽን ታጠብሽ?", en: "Did you wash your hands?", source: "PDF L5 መ.13" },
          { am: "ገላህን ታጠብክ?", en: "Did you take a bath?", source: "PDF L5 መ.14" },
          { am: "ራስን ማስተዋወቅ", en: "Introducing oneself. (the title of the Lesson 2 dialogue)", source: "PDF L2 ተ.1; SI line 2" },
          { am: "ተዘጋጀህ? ዝግጁ ነህ?", en: "Are you ready?", source: "PDF L5 ሠ.16, ሠ.31" }
        ],
        practice: [
          { id: "l07-g4-1", type: "mcq", prompt: "ታጠበ differs from አጠበ how?", options: ["It is the past.", "The washing is done to oneself.", "It is a question.", "It is negative."], answer: 1, explanation: "The ተ- turns the action back on the doer.", source: "VB lines 123, 130" },
          { id: "l07-g4-2", type: "mcq", prompt: "Why does ተገናኘ always need two people?", options: ["It is plural.", "The ተ- makes it reciprocal: to meet each other.", "It is polite.", "It is passive."], answer: 1, explanation: "ተገናኘ = to meet each other.", source: "VB line 36" },
          { id: "l07-g4-3", type: "mcq", prompt: "Which word means “myself”?", options: ["ራስ", "ራሴን", "ራሱን", "ራሷን"], answer: 1, explanation: "ራስ + ኤ (my) + ን (object) = ራሴን.", source: "SI line 2; PDF L2 ተ.1" },
          { id: "l07-g4-4", type: "fillBlanks", prompt: "Fill in the right form of ራስ.", text: "I can introduce ___። (myself) · Introduce ___። (yourself, to a woman)", answer: ["ራሴን", "ራስሽን"], explanation: "The possessive ending shows whose self it is, then -ን marks it as the object.", source: "SI line 2" },
          { id: "l07-g4-5", type: "type", prompt: "Write in Amharic: “I can introduce myself.”", answer: "ራሴን ማስተዋወቅ እችላለሁ።", accept: ["ራሴን ማስተዋወቅ እችላለሁ"], answerTr: "rasien mastewawek ichilalehu", explanation: "This is the can-do statement you have been rating since Lesson 1.", source: "SI line 2; PDF L2 ተ.1" },
          { id: "l07-g4-6", type: "type", prompt: "Write in Amharic: “Before eating we wash our hands.”", answer: "ከመብላታችን በፊት እጃችንን እንታጠባለን።", accept: ["ከመብላታችን በፊት እጃችንን እንታጠባለን", "ከመብላት በፊት እጃችንን እንታጠባለን።"], answerTr: "kemeblatachin befit ijachinin intetabalen", explanation: "ታጠበ in the imperfect for “we”, with the hands as the object.", source: "original (from the episode)" },
          { id: "l07-g4-7", type: "open", prompt: "Find four ተ- verbs you have met in earlier lessons, and write a sentence with each.", modelAnswer: "ተማርኩ፦ አማርኛ ተማርኩ።\nተመለስኩ፦ ማታ ወደ ቤት ተመለስኩ።\nተገናኘን፦ ከማርታ ጋር ተገናኘን።\nተቀመጥኩ፦ በወንበሩ ላይ ተቀመጥኩ።", modelAnswerEn: "I learned Amharic. In the evening I came back home. We met Martha. I sat on the chair.", checklist: ["Four different ተ- verbs", "A complete sentence for each", "Past or present, your choice"], source: "VB lines 130–139" }
        ]
      }
    ],
    synthesis: { id: "l07-synth", type: "open", prompt: "Synthesis: write a message arranging an evening out with a friend, in 8 to 10 lines. Say what you want to do, what you like and do not like eating, what time you can meet, what you must do first, and what they need not bring. Use at least six infinitives.", modelAnswer: "ሰላም አበበ!\nማታ ወደ ምግብ ቤት መሄድ እፈልጋለሁ።\nእንጀራ በወጥ መብላት እወዳለሁ።\nጥሬ ሥጋ መብላት ግን አልወድም።\nበአሥራ ሁለት ሰዓት መገናኘት እንችላለን።\nከዚያ በፊት ሥራዬን መጨረስ አለብኝ።\nምንም ማምጣት የለብህም።\nከምግብ በኋላ ሙዚቃ ማዳመጥ እንችላለን።\nነገ ግን መምጣት አልችልም፤ ብዙ ሥራ አለብኝ።\nደህና ሁን!", modelAnswerEn: "Hello Abebe! This evening I want to go to a restaurant. I like eating injera with wot. But I do not like eating raw meat. We can meet at twelve o'clock. Before that I must finish my work. You do not have to bring anything. After the meal we can listen to music. But I cannot come tomorrow; I have a lot of work. Goodbye!", checklist: ["At least six infinitives", "One with እፈልጋለሁ", "One with እወዳለሁ and one with አልወድም", "One with እንችላለን and one with አልችልም", "One with አለብኝ and one with የለብህም", "Each sentence ends with ።"], source: "PDF L7 ለ" }
  };

  // ================= TOGETHER =================
  L.sections.together = {
    deck: deckOf("together"),
    writing: { id: "l07-together-w", type: "open", prompt: "Guided writing: a note to a friend who is going to cook for you, telling them what you can and cannot eat.\n\n**Plan:** 1. Greeting and thanks. 2. Three things you like eating. 3. One thing you do not like. 4. One thing you cannot eat. 5. What you want to try. 6. What you will bring. 7. Closing.", modelAnswer: "ሰላም ሰብለ! አመሰግናለሁ።\nሽሮ መብላት እወዳለሁ።\nምስር ወጥ መብላት እወዳለሁ።\nጎመን መብላት እወዳለሁ።\nሻይ መጠጣት አልወድም፤ ቡና እወዳለሁ።\nጥሬ ሥጋ መብላት አልችልም።\nዶሮ ወጥ መሞከር እፈልጋለሁ።\nእንጀራ ከገበያ ማምጣት እችላለሁ።\nይኸው ነው። አመሰግናለሁ።", modelAnswerEn: "Hello Seble! Thank you. I like eating shiro. I like eating lentil wot. I like eating greens. I do not like drinking tea; I like coffee. I cannot eat raw meat. I want to try doro wot. I can bring injera from the market. That is all. Thank you.", checklist: ["Opened with a greeting and thanks", "Three things liked, with እወዳለሁ", "One with አልወድም", "One with አልችልም", "One with እፈልጋለሁ", "One with እችላለሁ", "Closed with ይኸው ነው and አመሰግናለሁ"], source: "original" },
    speaking: { id: "l07-together-s", type: "tutorCard", title: "Likes, abilities and obligations", task: "Speaking preparation for a teacher or friend. Part 1: your partner names ten verbs at random and you give the infinitive of each, as fast as you can. Part 2: for each of six topics (food, music, sport, reading, travel, work) say one thing you like and one you do not. Part 3: describe tomorrow: three things you must do, one you need not do, one you cannot do.", phrases: [{ am: "ሄደ → መሄድ · አየ → ማየት · ተማረ → መማር", en: "The three infinitive patterns." }, { am: "… መብላት እወዳለሁ።", en: "I like eating …" }, { am: "… ማየት አልወድም።", en: "I do not like watching …" }, { am: "… ማድረግ እችላለሁ።", en: "I can do …" }, { am: "… መናገር አልችልም።", en: "I cannot speak …" }, { am: "ነገ … ማድረግ አለብኝ።", en: "Tomorrow I must do …" }, { am: "… መምጣት የለብህም።", en: "You do not have to come …" }, { am: "… ለመግዛት ወደ … እሄዳለሁ።", en: "I go to … in order to buy …" }], modelAnswers: [{ am: "እንጀራ መብላት እወዳለሁ፤ ጥሬ ሥጋ መብላት ግን አልወድም። አማርኛ ትንሽ መናገር እችላለሁ፤ ጃፓንኛ መናገር አልችልም።", en: "I like eating injera, but I do not like eating raw meat. I can speak a little Amharic; I cannot speak Japanese." }, { am: "ነገ ሥራዬን መጨረስ አለብኝ። ወደ ገበያ መሄድ አለብኝ። ግን ማብሰል የለብኝም።", en: "Tomorrow I must finish my work. I must go to the market. But I do not have to cook." }], source: "PDF L7 ሀ, ለ" }
  };

  window.LESSONS.push(L);
})();
