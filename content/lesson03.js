/* Lesson 3 – ትምህርት ሦስት. Source: PDF pages 5–6 unless stated. See docs/data-format.md. */
window.LESSONS = window.LESSONS || [];
(function () {
  let n = 0;
  function w(am, tr, en, pos, set, section, exAm, exEn, source, extra) {
    n++;
    return Object.assign({ id: "v-l03-" + String(n).padStart(3, "0"), am, tr, en, pos, set, section, example: exAm ? { am: exAm, en: exEn } : undefined, source: source || "PDF L3 p.5", accept: [], acceptTr: [], needsReview: false }, extra || {});
  }
  const V = [
    // ===== vocabulary deck: the family =====
    w("ቤተሰብ", "bieteseb", "family", "noun", "Family", "vocabulary", "ቤተሰቤ ትልቅ ነው።", "My family is big.", "PDF L2 p.1; PDF L3 ለ"),
    w("አባት", "abat", "father", "noun", "Family", "vocabulary", "አባቴ ሐኪም ነው።", "My father is a doctor.", "PDF L3 p.5; ሀ.13"),
    w("እናት", "inat", "mother", "noun", "Family", "vocabulary", "እናቴ ቤት ናት።", "My mother is at home.", "PDF L3 p.5; መ.9"),
    w("ወንድም", "wendim", "brother", "noun", "Family", "vocabulary", "ወንድሜ ተማሪ ነው።", "My brother is a student.", "PDF L3 p.5; ለ.7"),
    w("እኅት", "ihit", "sister", "noun", "Family", "vocabulary", "እኅቴ አስተማሪ ናት።", "My sister is a teacher.", "PDF L3 p.5; ሐ.12", { accept: ["እህት"], note: "The sources spell it እኅት; modern dictionaries also write እህት. ኅ and ህ sound the same (corrections log C-31)." }),
    w("ልጅ", "lij", "child; son or daughter", "noun", "Family", "vocabulary", "ልጄ ተማሪ ነው።", "My child is a student.", "PDF L3 p.5; መ.7"),
    w("ልጆች", "lijoch", "children", "noun", "Family", "vocabulary", "ልጆቼ ተማሪዎች ናቸው።", "My children are students.", "PDF L3 ሀ.21; ሐ.13"),
    w("ሴት ልጅ", "siet lij", "girl; daughter", "noun", "Family", "vocabulary", "ሴት ልጅ ናት።", "She is a girl.", "PDF L3 p.5; ሐ.9"),
    w("ወንድ ልጅ", "wend lij", "boy; son", "noun", "Family", "vocabulary", "ወንድ ልጅ ነው።", "He is a boy.", "PDF L3 p.5; ሐ.9"),
    w("አጎት", "agot", "uncle", "noun", "Family", "vocabulary", "አጎቴ አበበ ነው።", "My uncle is Abebe.", "PDF L3 p.5; መ.2"),
    w("አክስት", "akist", "aunt", "noun", "Family", "vocabulary", "አክስቴ መርካቶ ናት።", "My aunt is in Merkato.", "PDF L3 p.5"),
    w("አያት", "ayat", "grandparent; grandmother or grandfather", "noun", "Family", "vocabulary", "የሷ አያት ዕድሜያቸው ዘጠና ነው።", "Her grandmother is ninety.", "PDF L3 p.5; ሠ.20"),
    w("ባለቤት", "balebiet", "spouse; husband or wife; owner", "noun", "Family", "vocabulary", "ባለቤቴ ሐኪም ነው።", "My husband is a doctor.", "PDF L3 p.5"),
    w("ሚስት", "mist", "wife", "noun", "Family", "vocabulary", "ሚስቱ አስተማሪ ናት።", "His wife is a teacher.", "PDF L3 p.5"),
    w("ባል", "bal", "husband", "noun", "Family", "vocabulary", "ባሏ ገበሬ ነው።", "Her husband is a farmer.", "PDF L3 p.5"),
    w("ጎረቤት", "gorebiet", "neighbour", "noun", "Family", "vocabulary", "ጎረቤቴ ጥሩ ሰው ነው።", "My neighbour is a good person.", "PDF L3 p.5"),
    w("ጓደኛ", "guadegna", "friend", "noun", "Family", "vocabulary", "ጓደኛዬ ማርታ ናት።", "My friend is Martha.", "PDF L3 p.5; VB line 177"),
    w("ዕድሜ", "idmie", "age", "noun", "Family", "vocabulary", "ዕድሜዋ ስንት ነው?", "How old is she?", "PDF L3 p.5; ለ.15"),
    w("ዓመት", "amet", "year; years old", "noun", "Family", "vocabulary", "አበበ ስንት ዓመቱ ነው?", "How old is Abebe?", "PDF L3 p.5; ለ.16", { accept: ["አመት"] }),
    w("ስም", "sim", "name", "noun", "Family", "vocabulary", "ስምህ ማን ነው?", "What is your name?", "PDF L3 p.5; ለ.4"),

    // ===== story deck: Martha's family in Arat Kilo =====
    w("ሠፈር", "sefer", "neighbourhood, quarter", "noun", "Around the house", "story", "ሠፈሬ አራት ኪሎ ነው።", "My neighbourhood is Arat Kilo.", "PDF L3 p.5; ለ.1", { accept: ["ሰፈር"] }),
    w("ቤት", "biet", "house, home", "noun", "Around the house", "story", "ቤታችን አራት ኪሎ ነው።", "Our house is in Arat Kilo.", "PDF L3 p.5; ለ.2"),
    w("አገር", "ager", "country", "noun", "Around the house", "story", "አገሬ ኢትዮጵያ ነው።", "My country is Ethiopia.", "PDF L3 p.5; ለ.3"),
    w("ትምህርት ቤት", "timhirt biet", "school", "noun", "Around the house", "story", "ትምህርት ቤቴ ቅርብ ነው።", "My school is near.", "PDF L3 p.5; ለ.6"),
    w("ሩቅ", "ruk", "far", "adj", "Around the house", "story", "ትምህርት ቤትሽ ሩቅ ነው?", "Is your school far?", "PDF L3 p.5; ለ.6"),
    w("ቅርብ", "kirb", "near, close", "adj", "Around the house", "story", "ሠፈሬ ቅርብ ነው።", "My neighbourhood is close.", "PDF L3 p.5; መ.10"),
    w("ገበያ", "gebeya", "market", "noun", "Around the house", "story", "እናቴ ገበያ ናት።", "My mother is at the market.", "PDF L3 p.5; መ.9"),
    w("መርካቶ", "Merkato", "Merkato, the big market of Addis Ababa", "name", "Around the house", "story", "የኛ ሠፈር መርካቶ ነው።", "Our neighbourhood is Merkato.", "PDF L3 ሠ.9"),
    w("አራት ኪሎ", "Arat Kilo", "Arat Kilo, a district of Addis Ababa", "name", "Around the house", "story", "ቤቴ አራት ኪሎ ነው።", "My house is in Arat Kilo.", "PDF L3 መ.1"),
    w("ቦሌ", "Bole", "Bole, the airport district of Addis Ababa", "name", "Around the house", "story", "ማርታ ሥራዋ ቦሌ ነው።", "Martha's work is in Bole.", "PDF L3 መ.4"),
    w("ምሳ", "misa", "lunch", "noun", "Around the house", "story", "ምሳችን እንጀራ በወጥ ነው።", "Our lunch is injera with stew.", "PDF L3 መ.6; ሀ.15"),
    w("እንጀራ", "injera", "injera, the flat sourdough bread eaten with every meal", "noun", "Around the house", "story", "ምሳችን እንጀራ ነው።", "Our lunch is injera.", "PDF L3 መ.6; PDF L6 ለ.10"),
    w("ወጥ", "wet", "wot, a spiced stew eaten with injera", "noun", "Around the house", "story", "እንጀራ በወጥ በጣም ይጣፍጣል።", "Injera with wot is very tasty.", "PDF L3 መ.6; PDF L5 ለ.10"),
    w("መኪና", "mekina", "car", "noun", "Around the house", "story", "መኪናዋ ቀይ ናት።", "Her car is red.", "PDF L3 ሀ.24; ለ.8"),
    w("ስልክ ቁጥር", "silk kutir", "telephone number", "noun", "Around the house", "story", "ስልክ ቁጥርሽ ስንት ነው?", "What is your telephone number?", "PDF L3 p.5; ለ.9"),
    w("የቤት ቁጥር", "yebiet kutir", "house number", "noun", "Around the house", "story", "የቤት ቁጥርሽ ስንት ነው?", "What is your house number?", "PDF L3 p.5; ለ.11", { sourceOriginal: "የቤት ቁጠርሽ", note: "The PDF prints ቁጠርሽ in ለ.11; corrected to ቁጥርሽ (corrections log C-26)." }),
    w("ቀጠሮ", "ketero", "appointment", "noun", "Around the house", "story", "ቀጠሮዬ ነገ ነው።", "My appointment is tomorrow.", "PDF L3 p.5; ሀ.10"),
    w("ጌታቸው", "Getachew", "Getachew (a man's name)", "name", "Around the house", "story", "የኔ ስም ጌታቸው ነው።", "My name is Getachew.", "PDF L3 ሠ.16"),

    // ===== culture deck: names and how people are addressed =====
    w("አቶ", "Ato", "Mr (used before a man's given name)", "noun", "Names and titles", "culture", "አቶ ጌታቸው አስተማሪ ነው።", "Mr Getachew is a teacher.", "PDF L6 ሐ.4 (ከአቶ አለሙ); usage from Cultural Atlas and Preply, see Sources"),
    w("ወይዘሮ", "Weyzero", "Mrs (used before a married woman's given name)", "noun", "Names and titles", "culture", "ወይዘሮ ማርታ እናቴ ናት።", "Mrs Martha is my mother.", "FSI Vol. 1; usage from Cultural Atlas and Preply, see Sources"),
    w("ወይዘሪት", "Weyzerit", "Miss (used before an unmarried woman's given name)", "noun", "Names and titles", "culture", "ወይዘሪት ሰብለ ሐኪም ናት።", "Miss Seble is a doctor.", "FSI Vol. 1; usage from Cultural Atlas and Preply, see Sources"),
    w("የአባት ስም", "ye-abat sim", "father's name, the second name every Ethiopian carries", "noun", "Names and titles", "culture", "የአባት ስሜ ጌታቸው ነው።", "My father's name is Getachew.", "Built on አባት + ስም (PDF L3 p.5); custom described in the Sources"),
    w("ትውልድ", "tiwlid", "generation", "noun", "Names and titles", "culture", "ሦስት ትውልድ።", "Three generations.", "FSI Vol. 1 (not in the learner's files)"),
    w("ሰው", "sew", "person", "noun", "Names and titles", "culture", "ጎረቤቴ ጥሩ ሰው ነው።", "My neighbour is a good person.", "PDF L2 p.1; PDF L3 ሠ"),
    w("ሐኪም", "hakim", "doctor", "noun", "Names and titles", "culture", "የኔ ሐኪም በጣም ጥሩ ነው።", "My doctor is very good.", "PDF L3 p.5; ሠ.11", { accept: ["ሀኪም"] }),
    w("ተማሪ", "temari", "student", "noun", "Names and titles", "culture", "ተማሪዬ ጎበዝ ነው።", "My student is clever.", "PDF L3 ሀ.16; ለ.5"),
    w("አስተማሪ", "astemari", "teacher", "noun", "Names and titles", "culture", "የእሷ እኅት አስተማሪ ናት።", "Her sister is a teacher.", "PDF L3 ሠ.2"),
    w("ገበሬ", "geberie", "farmer", "noun", "Names and titles", "culture", "ባሏ ገበሬ ነው።", "Her husband is a farmer.", "PDF L2 ቀ.10; SI line 40"),

    // ===== grammar deck: things you are asked about =====
    w("ሥራ", "sira", "work, job", "noun", "Personal details", "grammar", "ሥራሽ ምንድን ነው?", "What is your work?", "PDF L3 ሀ.17; ለ.12", { accept: ["ስራ"] }),
    w("ስንት", "sint", "how many, how much", "pron", "Personal details", "grammar", "ዕድሜዋ ስንት ነው?", "How old is she?", "PDF L3 ለ.9, ለ.15"),
    w("ዓይነት", "aynet", "kind, type, sort", "noun", "Personal details", "grammar", "መኪናሽ ምን ዓይነት ነው?", "What kind of car do you have?", "PDF L3 p.5; ለ.8", { accept: ["አይነት"] }),
    w("ምን ዓይነት", "min aynet", "what kind of", "expr", "Personal details", "grammar", "የቤትህ ቀለም ምን ዓይነት ነው?", "What colour is your house?", "PDF L3 ለ.21", { accept: ["ምን አይነት"] }),
    w("የሰሌዳ ቁጥር", "ye-seleda kutir", "number plate, licence plate", "noun", "Personal details", "grammar", "የሰሌዳ ቁጥሩ ስንት ነው?", "What is the number plate?", "PDF L3 p.5", { sourceOriginal: "የሴሌዳ ቁጥር", accept: ["የሴሌዳ ቁጥር"], note: "The PDF prints የሴሌዳ; ሰሌዳ is the dictionary spelling (corrections log C-25)." }),
    w("ታርጋ ቁጥር", "targa kutir", "number plate (the everyday word)", "noun", "Personal details", "grammar", "ታርጋ ቁጥሩ ስንት ነው?", "What is the plate number?", "PDF L3 p.5"),
    w("በሬ", "berie", "ox", "noun", "Personal details", "grammar", "በሬዬ ትልቅ ነው።", "My ox is big.", "PDF L3 ሀ.19"),
    w("ከባድ", "kebad", "heavy; difficult", "adj", "Personal details", "grammar", "ሥራዬ ትንሽ ከባድ ነው።", "My work is a little difficult.", "PDF L3 p.5; ሠ.17"),
    w("ቀላል", "kelal", "light; easy", "adj", "Personal details", "grammar", "ሥራዬ ቀላል ነው።", "My work is easy.", "PDF L3 p.5"),
    w("ደረቅ", "derek", "dry", "adj", "Personal details", "grammar", "አገሩ ደረቅ ነው።", "The country is dry.", "PDF L3 p.5"),
    w("ትልቅ", "tilik", "big", "adj", "Personal details", "grammar", "ቤትሽ በጣም ትልቅ ነው።", "Your house is very big.", "PDF L2 p.1; PDF L3 ሐ.5"),
    w("ትንሽ", "tinish", "small; a little", "adj", "Personal details", "grammar", "ሥራዬ ትንሽ ከባድ ነው።", "My work is a little difficult.", "PDF L2 p.1; PDF L3 ሠ.17"),
    w("ጥሩ", "tiru", "good", "adj", "Personal details", "grammar", "የኔ ሐኪም በጣም ጥሩ ነው።", "My doctor is very good.", "PDF L2 p.1; PDF L3 ሠ.11"),
    w("ቆንጆ", "konjo", "beautiful, nice", "adj", "Personal details", "grammar", "የሷ አገር በጣም ቆንጆ ነው።", "Her country is very beautiful.", "PDF L3 ሠ.18", { sourceOriginal: "ቆነጆ", note: "The PDF prints ቆነጆ in ሠ.18; spelled ቆንጆ everywhere else (corrections log C-29)." }),
    w("አዲስ", "addis", "new", "adj", "Personal details", "grammar", "ልብሶችሽ አዲስ ናቸው?", "Are your clothes new?", "PDF L3 ሐ.15"),

    // ===== together deck: colours and clothes =====
    w("ቀለም", "kelem", "colour", "noun", "Colours and clothes", "together", "የቤትህ ቀለም ምን ዓይነት ነው?", "What colour is your house?", "PDF L3 p.5; ለ.21"),
    w("ቀይ", "key", "red", "adj", "Colours and clothes", "together", "መኪናዋ ቀይ ናት።", "Her car is red.", "PDF L3 p.5"),
    w("ነጭ", "nech", "white", "adj", "Colours and clothes", "together", "ልብሴ ነጭ ነው።", "My dress is white.", "PDF L3 p.5"),
    w("ጥቁር", "tikur", "black", "adj", "Colours and clothes", "together", "ያንቺ ልብስ ጥቁር ነው።", "Your dress is black.", "PDF L3 p.5; ሠ.12"),
    w("አረንጓዴ", "arenguadie", "green", "adj", "Colours and clothes", "together", "የነሱ አገር አረንጓዴ ነው።", "Their country is green.", "PDF L3 p.5; ሠ.13"),
    w("ለምለም", "lemlem", "lush green, verdant", "adj", "Colours and clothes", "together", "አገሬ ለምለም ነው።", "My country is lush and green.", "PDF L3 p.5; PDF L4 ሀ.3"),
    w("ሰማያዊ", "semayawi", "blue", "adj", "Colours and clothes", "together", "ያንተ መኪና ሰማያዊ አይደለም።", "Your car is not blue.", "PDF L3 p.5; ሠ.5"),
    w("ቢጫ", "bicha", "yellow", "adj", "Colours and clothes", "together", "ቤቱ ቢጫ ነው።", "The house is yellow.", "PDF L3 p.5"),
    w("ቡኒ", "buni", "brown", "adj", "Colours and clothes", "together", "የሷ ሱሪ ቡኒ ነው።", "Her trousers are brown.", "PDF L3 p.5; ሠ.10", { forms: [{ am: "ቡናማ", tr: "bunama", en: "brown (the other everyday form)" }], accept: ["ቡናማ"] }),
    w("ግራጫ", "giracha", "grey", "adj", "Colours and clothes", "together", "ኮቴ ግራጫ ነው።", "My coat is grey.", "PDF L3 p.5"),
    w("ወይንጠጅ", "weyntej", "purple (wine-coloured)", "adj", "Colours and clothes", "together", "ልብሷ ወይንጠጅ ነው።", "Her dress is purple.", "PDF L3 p.5"),
    w("ሐምራዊ", "hamrawi", "violet, pinkish purple", "adj", "Colours and clothes", "together", "አበባው ሐምራዊ ነው።", "The flower is violet.", "PDF L3 p.5", { accept: ["ሀምራዊ"] }),
    w("ሮዝ", "roz", "pink", "adj", "Colours and clothes", "together", "ልብሷ ሮዝ ነው።", "Her dress is pink.", "PDF L3 p.5"),
    w("ወርቃማ", "werkama", "golden, gold-coloured", "adj", "Colours and clothes", "together", "ቀለበቷ ወርቃማ ነው።", "Her ring is golden.", "PDF L3 p.5"),
    w("ብርማ", "birma", "silver, silver-coloured", "adj", "Colours and clothes", "together", "ሰዓቱ ብርማ ነው።", "The watch is silver.", "PDF L3 p.5"),
    w("ደማቅ ሰማያዊ", "demak semayawi", "bright blue", "expr", "Colours and clothes", "together", "ሰማዩ ደማቅ ሰማያዊ ነው።", "The sky is bright blue.", "PDF L3 p.5"),
    w("ጥቁር ሰማያዊ", "tikur semayawi", "dark blue", "expr", "Colours and clothes", "together", "ሱሪው ጥቁር ሰማያዊ ነው።", "The trousers are dark blue.", "PDF L3 p.5"),
    w("ውኃ ሰማያዊ", "wiha semayawi", "light blue (water blue)", "expr", "Colours and clothes", "together", "ቤቱ ውኃ ሰማያዊ ነው።", "The house is light blue.", "PDF L3 p.5", { accept: ["ውሃ ሰማያዊ"] }),
    w("ልብስ", "libs", "clothes, dress", "noun", "Colours and clothes", "together", "ልብሶችሽ አዲስ ናቸው?", "Are your clothes new?", "PDF L3 p.5; ሐ.15"),
    w("ሱሪ", "suri", "trousers", "noun", "Colours and clothes", "together", "የሷ ሱሪ ቡኒ ነው።", "Her trousers are brown.", "PDF L3 ሠ.10"),
    w("ኮት", "kot", "coat", "noun", "Colours and clothes", "together", "ኮቴ ጥቁር ነው።", "My coat is black.", "PDF L3 ሐ.16 (English prompt “My coat is black”)"),
    w("እንቁላል ቀስ በቀስ በግሯ ትሄዳለች", "inkulal kes bekes begrwa tihiedalech", "proverb: “little by little the egg walks on its own legs” — patience gets things done", "expr", "Colours and clothes", "together", "እንቁላል ቀስ በቀስ በግሯ ትሄዳለች።", "Little by little, the egg walks on its own legs.", "PDF L3 p.5", { note: "Printed at the end of the Lesson 3 word list without a translation. A teacher confirmed this reading." })
  ];
  const id = am => { const v = V.find(x => x.am === am); if (!v) throw new Error("no vocab " + am); return v.id; };
  const ids = (...ams) => ams.map(id);
  const deckOf = s => V.filter(v => v.section === s).map(v => v.id);

  const L = {
    id: "lesson03", number: 3, titleAm: "ትምህርት ሦስት", titleEn: "Lesson 3", subtitleEn: "My family, my house, my colours",
    theme: { en: "Personal relations: family and home life", am: "ቤተሰብ እና የቤት ሕይወት" },
    sectionThemes: {
      vocabulary: { en: "The family", am: "ቤተሰብ" },
      story: { en: "Martha's family in Arat Kilo", am: "የማርታ ቤተሰብ" },
      culture: { en: "Names and how people are addressed", am: "ስም እና ማዕረግ" },
      grammar: { en: "Saying whose it is", am: "የባለቤትነት ቅጥያ" },
      together: { en: "Colours and clothes", am: "ቀለም እና ልብስ" }
    },
    goals: [
      { am: "ስለ ቤተሰቤ መናገር እችላለሁ።", en: "I can talk about my family." },
      { am: "የባለቤትነት ቅጥያ መጠቀም እችላለሁ።", en: "I can use the possessive endings: my, your, his, her, our, their." },
      { am: "ስለ ስም፣ ዕድሜ እና ስልክ ቁጥር መጠየቅ እችላለሁ።", en: "I can ask someone's name, age, address and telephone number." },
      { am: "ሰዎችን በማዕረግ መጥራት እችላለሁ።", en: "I can address people correctly with አቶ, ወይዘሮ and ወይዘሪት." },
      { am: "ቀለም መናገር እችላለሁ።", en: "I can name colours and say what colour something is." }
    ],
    warmup: [
      { am: "ስምሽ ማን ነው?", en: "What is your name?" },
      { am: "ቤትሽ የት ነው?", en: "Where is your house?" },
      { am: "የቤትሽ ቀለም ምን ዓይነት ነው?", en: "What colour is your house?" }
    ],
    vocab: V,
    // Words used in this lesson that are not Lesson 3 vocabulary. See the note in content/lesson01.js.
    allowWords: [
      // possessive and definite forms produced by the rules this lesson teaches
      "ቤቴ", "ቤትህ", "ቤትሽ", "ቤቱ", "ቤቷ", "ቤታችን", "ቤታችሁ", "ቤታቸው", "ቤትዎት", "ቤተሰቤ", "ቤቶች",
      "አባቴ", "አባትሽ", "አባቱ", "እናቴ", "እናትሽ", "እናቷ", "ወንድሜ", "ወንድምሽ", "ወንድሞች", "ወንድሟ",
      "እኅቴ", "እኅትሽ", "እኅቶች", "ልጄ", "ልጆቼ", "ልጃቸው", "አጎቴ", "አክስቴ", "አያቷ",
      "ጓደኛዬ", "ጎረቤቴ", "ሠፈሬ", "ሠፈርህ", "ሠፈርሽ", "ሠፈራችን", "አገሬ", "አገርህ", "አገሩ",
      "ስሜ", "ስምህ", "ስምሽ", "ስሙ", "ስማችን", "ሥራዬ", "ሥራሽ", "ሥራው", "ሥራዋ",
      "ዕድሜዬ", "ዕድሜዋ", "ዕድሜው", "ዕድሜያቸው", "ዓመቱ", "ዓመቷ", "ቀጠሮዬ", "ቀጠሮሽ",
      "ተማሪዬ", "ተማሪህ", "ተማሪዎች", "መኪናዬ", "መኪናሽ", "መኪናህ", "መኪናዋ", "መኪናዎች",
      "ልብሴ", "ልብሷ", "ልብሶች", "ልብሶችሽ", "ሱሪው", "ኮቴ", "በሬዬ", "በሬዎች", "ባሏ", "ሚስቱ", "ባለቤቴ",
      "ቁጥሬ", "ቁጥርሽ", "ቁጥሩ", "ምሳችን", "ምሳዬ", "ቀለሙ", "ቀለበቷ", "ሰዓቱ", "ሰማዩ", "አበባው", "ቤቱ", "ልጅሽ",
      "የቤትህ", "የቤትሽ", "የአባት", "የኔ", "የኛ", "ያንተ", "ያንቺ", "የሱ", "የሷ", "የእሷ", "የነሱ", "የናንተ", "የርስዎ", "የሳቸው",
      // words from later lessons that appear inside an example or a quoted exercise
      "ይጣፍጣል", "ናቸው", "አለ", "ትሄዳለች", "በግሯ", "ቀስ", "እንቁላል", "ብዙ", "ኢትዮጵያ", "ኢትዮጵያዊ", "ኢትዮጵያዊት",
      // culture reading on names and titles
      "ማዕረግ", "የልጅ", "ሦስተኛ", "ሁለተኛ", "የመጀመሪያ", "ከመጀመሪያ", "በፊት", "ጋብቻ", "ትውልዶች",
      "አያስቀይርም", "አትቀይርም", "ስሟን", "የለም", "ስለዚህ", "ሠራተኞች",
      // words inside goal and section labels, which are signposts rather than content
      "የባለቤትነት", "ቅጥያ", "መጥራት", "ሌላ", "ንግግር", "ሁልጊዜ",
      // bare endings and source nouns quoted inside the grammar explanations
      "አችን", "ዎት", "ያችን", "አዊ", "ሰማይ", "ወርቅ", "ወይን", "ቀጠሯችን", "ቀጠሯችሁ", "ቀጠሯቸው",
      // a deliberately wrong option in the የ + pronoun multiple-choice question (l03-g2-1)
      "የንቺ"
    ],
    sections: {}
  };

  // ================= VOCABULARY =================
  L.sections.vocabulary = {
    deck: deckOf("vocabulary"),
    practice: [
      { id: "l03-vocab-p1", type: "oddOneOut", prompt: "Which one is not a member of the family?", options: ["አባት", "እናት", "ጎረቤት", "እኅት"], answer: 2, explanation: "ጎረቤት is a neighbour. The other three are family.", source: "original" },
      { id: "l03-vocab-p2", type: "oddOneOut", prompt: "Three of these are about one generation. Which one is not?", options: ["ወንድም", "እኅት", "አያት", "ልጅ"], answer: 2, explanation: "ወንድም, እኅት and ልጅ can all be of your own generation or the next. አያት is a grandparent, two generations up.", source: "original" },
      { id: "l03-vocab-p3", type: "oddOneOut", prompt: "Which word does not belong?", options: ["ሚስት", "ባል", "ባለቤት", "ሠፈር"], answer: 3, explanation: "ሚስት, ባል and ባለቤት are all ways of talking about a spouse. ሠፈር is a neighbourhood.", source: "original" },
      { id: "l03-vocab-p4", type: "matching", prompt: "Match the Amharic family word with its English meaning.", pairs: [{ left: "አባት", right: "father" }, { left: "እናት", right: "mother" }, { left: "ወንድም", right: "brother" }, { left: "እኅት", right: "sister" }, { left: "አጎት", right: "uncle" }, { left: "አክስት", right: "aunt" }, { left: "አያት", right: "grandparent" }, { left: "ባለቤት", right: "spouse" }], explanation: "ባለቤት works for a husband or a wife, and also means the owner of something.", source: "PDF L3 p.5" },
      { id: "l03-vocab-p5", type: "matching", prompt: "Match each question with the answer that fits it.", pairs: [{ left: "ስምህ ማን ነው?", right: "ስሜ ጌታቸው ነው።" }, { left: "ቤትህ የት ነው?", right: "ቤቴ አራት ኪሎ ነው።" }, { left: "ዕድሜዋ ስንት ነው?", right: "ዕድሜዋ ሥልሳ ነው።" }, { left: "ሥራሽ ምንድን ነው?", right: "አስተማሪ ነኝ።" }, { left: "መኪናሽ ምን ዓይነት ነው?", right: "መኪናዬ ቀይ ናት።" }, { left: "ትምህርት ቤትሽ ሩቅ ነው?", right: "አይ፤ ቅርብ ነው።" }], explanation: "Notice that the answer keeps the possessive ending and changes it to the speaker's own: ስምህ in the question, ስሜ in the answer.", source: "PDF L3 ለ, መ" },
      { id: "l03-vocab-p6", type: "fillDialogue", prompt: "Complete the conversation between two neighbours. Tap a blank, then a word from the bank, or type it.", lines: [{ speaker: "ማርታ", text: "ሽፍን፣ ___ የት ነው?" }, { speaker: "ሽፍን", text: "___ ቦሌ ነው። አንቺስ?" }, { speaker: "ማርታ", text: "የኛ ___ አራት ኪሎ ነው።" }, { speaker: "ሽፍን", text: "___ ትልቅ ነው?" }, { speaker: "ማርታ", text: "አዎ፤ ___ በጣም ትልቅ ነው። ___ አምስት ናቸው።" }], bank: ["ቤትሽ", "ቤቴ", "ሠፈር", "ቤታችሁ", "ቤታችን", "ልጆቻችን"], answer: ["ቤትሽ", "ቤቴ", "ሠፈር", "ቤታችሁ", "ቤታችን", "ልጆቻችን"], explanation: "Each speaker swaps the ending: ቤትሽ (your house) is answered with ቤቴ (my house), and ቤታችሁ (your house, to a family) with ቤታችን (our house).", source: "original (patterns from PDF L3 ለ, መ)" },
      { id: "l03-vocab-p7", type: "fillBlanks", prompt: "Fill in the blanks with the right family word.", text: "የአባቴ ወንድም ___ ነው። የእናቴ እኅት ___ ናት። የአባቴ አባት ___ ነው።", bank: ["አጎቴ", "አክስቴ", "አያቴ"], answer: ["አጎቴ", "አክስቴ", "አያቴ"], explanation: "My father's brother is my uncle; my mother's sister is my aunt; my father's father is my grandfather.", source: "original" },
      { id: "l03-vocab-p8", type: "type", prompt: "Write in Amharic: “my mother”.", answer: "እናቴ", answerTr: "inatie", explanation: "The ending -ዬ / -ኤ means “my”. After a consonant it joins on as -ኤ: እናት becomes እናቴ.", source: "SI line 73 pattern; PDF L3 ሀ.6" },
      { id: "l03-vocab-p9", type: "type", prompt: "Write in Amharic: “my children”.", answer: "ልጆቼ", answerTr: "lijochie", explanation: "ልጆች + ኤ = ልጆቼ.", source: "SI line 73; PDF L3 ሀ.21" },
      { id: "l03-vocab-p10", type: "type", mode: "en", prompt: "What does ባለቤቴ mean?", answer: "my spouse", accept: ["my husband", "my wife", "my husband or wife", "my spouse, my husband or wife", "my owner"], explanation: "ባለቤት is a spouse of either sex, and also the owner of something. ባለቤቴ = my husband or my wife.", source: "PDF L3 p.5" },
      { id: "l03-vocab-p11", type: "open", prompt: "Write four sentences naming four people in your family and saying what each one does.", modelAnswer: "አባቴ ሐኪም ነው።\nእናቴ አስተማሪ ናት።\nወንድሜ ተማሪ ነው።\nእኅቴ ሠራተኛ ናት።", modelAnswerEn: "My father is a doctor. My mother is a teacher. My brother is a student. My sister is a worker.", checklist: ["Each family word carries the “my” ending", "ነው for a man, ናት for a woman", "The verb is at the end of each sentence"], source: "PDF L3 ሐ.12–13" }
    ],
    communication: [
      { id: "l03-vocab-c1", type: "rolePlay", prompt: "Role-play: ማርታ asks about your family. Choose your replies.", partnerName: "ማርታ", meName: "ሽፍን", start: "start",
        nodes: {
          start: { partner: "ሽፍን፣ ቤተሰብሽ ትልቅ ነው?", partnerEn: "Shifin, is your family big?", choices: [{ text: "አዎ፤ ቤተሰቤ ትልቅ ነው።", en: "Yes, my family is big.", next: "n1" }, { text: "አይ፤ ቤተሰቤ ትንሽ ነው።", en: "No, my family is small.", next: "n1" }] },
          n1: { partner: "ስንት ወንድም እና እኅት አለሽ? — ይቅርታ፣ ወንድምሽ እና እኅትሽ ስንት ናቸው?", partnerEn: "How many brothers and sisters do you have?", choices: [{ text: "ወንድሜ አንድ ነው። እኅቴ ሁለት ናቸው።", en: "I have one brother and two sisters.", next: "n2" }, { text: "ወንድሞቼ ሁለት ናቸው። እኅቴ አንድ ናት።", en: "I have two brothers and one sister.", next: "n2" }] },
          n2: { partner: "አባትሽ ምንድን ነው?", partnerEn: "What does your father do?", choices: [{ text: "አባቴ ሐኪም ነው።", en: "My father is a doctor.", next: "n3" }, { text: "አባቴ ገበሬ ነው።", en: "My father is a farmer.", next: "n3" }, { text: "አባቴ አስተማሪ ነው።", en: "My father is a teacher.", next: "n3" }] },
          n3: { partner: "እናትሽ ስንት ዓመቷ ነው?", partnerEn: "How old is your mother?", typed: true, model: "እናቴ ሥልሳ ዓመቷ ነው።", next: "n4" },
          n4: { partner: "ቤታችሁ የት ነው? ሠፈራችሁ ምንድን ነው?", partnerEn: "Where is your house? What is your neighbourhood?", typed: true, model: "ቤታችን ዴንቨር ነው።", next: "end" },
          end: { partner: "በጣም ጥሩ! ቤተሰብሽ ደህና ነው?", partnerEn: "Very good! Is your family well?", end: true, note: "The answer to that last one is always ደህና ነው፤ እግዚአብሔር ይመስገን። Run it again and take the other branch." }
        }, source: "original (patterns from PDF L3 ለ)" },
      { id: "l03-vocab-c2", type: "open", prompt: "Write-it: introduce three people in your family. For each one give the name, the relationship, the job and the age.", modelAnswer: "አባቴ ጌታቸው ነው። ሐኪም ነው። ሥልሳ ዓመቱ ነው።\nእናቴ ማርታ ናት። አስተማሪ ናት። ሃምሳ ዓመቷ ነው።\nወንድሜ አበበ ነው። ተማሪ ነው። ሃያ ዓመቱ ነው።", modelAnswerEn: "My father is Getachew. He is a doctor. He is sixty. My mother is Martha. She is a teacher. She is fifty. My brother is Abebe. He is a student. He is twenty.", checklist: ["Used the “my” ending on each family word", "ዓመቱ for a man and ዓመቷ for a woman", "ነው and ናት used correctly"], source: "PDF L3 ለ.16–17" },
      { id: "l03-vocab-c3", type: "tutorCard", title: "Draw your family tree and talk through it", task: "With a teacher or friend: sketch three generations of your family on paper. Point at each person in turn and say who they are, what they do and how old they are. Then let your partner ask you five questions about the tree.", phrases: [{ am: "ይህ አባቴ ነው። ይቺ እናቴ ናት።", en: "This is my father. This is my mother." }, { am: "የአባቴ አባት አያቴ ነው።", en: "My father's father is my grandfather." }, { am: "ስሙ ማን ነው? / ስሟ ማን ነው?", en: "What is his name? / her name?" }, { am: "ስንት ዓመቱ ነው? / ስንት ዓመቷ ነው?", en: "How old is he? / she?" }, { am: "ሥራው ምንድን ነው? / ሥራዋ ምንድን ነው?", en: "What is his work? / her work?" }, { am: "ቤታቸው የት ነው?", en: "Where is their house?" }], modelAnswers: [{ am: "ይህ አያቴ ነው። ስሙ ጌታቸው ነው። ዘጠና ዓመቱ ነው።", en: "This is my grandfather. His name is Getachew. He is ninety." }, { am: "ልጆቼ ሁለት ናቸው። ተማሪዎች ናቸው።", en: "I have two children. They are students." }], source: "original" }
    ],
    canDo: { id: "l03-vocab-cando", type: "canDo", source: "original", statement: { am: "ስለ ቤተሰቤ መናገር እችላለሁ።", en: "I can talk about my family." }, task: { type: "type", prompt: "Prove it: write “My sister is a teacher. My brother is a student.” in Amharic.", answer: "እኅቴ አስተማሪ ናት። ወንድሜ ተማሪ ነው።", accept: ["እህቴ አስተማሪ ናት። ወንድሜ ተማሪ ነው።", "እኅቴ አስተማሪ ናት፤ ወንድሜ ተማሪ ነው።"], answerTr: "ihitie astemari nat, wendimie temari new", explanation: "-ኤ for “my”, then ናት for a woman and ነው for a man.", source: "PDF L3 ሐ.12" } }
  };

  // ================= STORY =================
  L.sections.story = {
    deck: deckOf("story"),
    episode: {
      title: { am: "የማርታ ቤተሰብ", en: "Martha's family" },
      previously: "Shifin has arrived in Addis Ababa and been met at the airport by Martha, who teaches Amharic. She has also met Abebe, a student, and Seble, a doctor. Her classes are on Monday and Wednesday at half past eight.",
      cast: ["ሽፍን", "ማርታ", "ጌታቸው", "አበበ"],
      lines: [
        { speaker: "", am: "ዛሬ ቅዳሜ ነው። ሽፍን በማርታ ቤት ናት። የማርታ ቤት አራት ኪሎ ነው። ሠፈሩ ቆንጆ ነው።", en: "Today is Saturday. Shifin is at Martha's house. Martha's house is in Arat Kilo. The neighbourhood is beautiful." },
        { speaker: "ማርታ", am: "እንኳን ደህና መጣሽ ሽፍን! ይህ ቤታችን ነው።", en: "Welcome, Shifin! This is our house." },
        { speaker: "ሽፍን", am: "በጣም ቆንጆ ነው! የቤቱ ቀለም ምን ዓይነት ነው?", en: "It is very beautiful! What colour is the house?" },
        { speaker: "ማርታ", am: "ቤታችን ውኃ ሰማያዊ ነው። በሩ ነጭ ነው።", en: "Our house is light blue. The door is white." },
        { speaker: "ሽፍን", am: "ቤታችሁ ትልቅ ነው። ሠፈራችሁ ከትምህርት ቤት ሩቅ ነው?", en: "Your house is big. Is your neighbourhood far from the school?" },
        { speaker: "ማርታ", am: "አይ፤ ሩቅ አይደለም። ትምህርት ቤቴ ቅርብ ነው። ገበያም ቅርብ ነው።", en: "No, it is not far. My school is near. The market is near too." },
        { speaker: "", am: "አቶ ጌታቸው የማርታ አባት ነው። ወይዘሮ ሰብለ የማርታ እናት ናት።", en: "Ato Getachew is Martha's father. Weyzero Seble is Martha's mother." },
        { speaker: "ማርታ", am: "ሽፍን፣ ይህ አባቴ ነው። ስሙ ጌታቸው ነው።", en: "Shifin, this is my father. His name is Getachew." },
        { speaker: "ሽፍን", am: "ጤና ይስጥልኝ አቶ ጌታቸው። እኔ ሽፍን ነኝ።", en: "Hello, Ato Getachew. I am Shifin." },
        { speaker: "ጌታቸው", am: "እንኳን ደህና መጣሽ ሽፍን። ቤተሰብሽ ደህና ነው?", en: "Welcome, Shifin. Is your family well?" },
        { speaker: "ሽፍን", am: "አዎ፤ ቤተሰቤ ደህና ነው። አመሰግናለሁ።", en: "Yes, my family is well. Thank you." },
        { speaker: "ጌታቸው", am: "ሥራሽ ምንድን ነው?", en: "What is your work?" },
        { speaker: "ሽፍን", am: "እኔ ተመራማሪ ነኝ። ሥራዬ ትንሽ ከባድ ነው፤ ግን ጥሩ ነው።", en: "I am a researcher. My work is a little hard, but it is good." },
        { speaker: "ጌታቸው", am: "እኔ ሐኪም ነኝ። ሥራዬ ቦሌ ነው። ሚስቴ አስተማሪ ናት።", en: "I am a doctor. My work is in Bole. My wife is a teacher." },
        { speaker: "ማርታ", am: "አባቴ ሐኪም ነው። እናቴ አስተማሪ ናት። እኔም አስተማሪ ነኝ!", en: "My father is a doctor. My mother is a teacher. I am a teacher too!" },
        { speaker: "ሽፍን", am: "ወንድምሽ እና እኅትሽ ስንት ናቸው?", en: "How many brothers and sisters do you have?" },
        { speaker: "ማርታ", am: "ወንድሜ አንድ ነው። ስሙ አበበ ነው። እኅቴ ሁለት ናቸው።", en: "I have one brother. His name is Abebe. I have two sisters." },
        { speaker: "ሽፍን", am: "አበበ? ጓደኛዬ አበበ ነው!", en: "Abebe? My friend is Abebe!" },
        { speaker: "ማርታ", am: "አዎ! ወንድሜ ጓደኛሽ ነው። አበበ ተማሪ ነው። ሃያ ዓመቱ ነው።", en: "Yes! My brother is your friend. Abebe is a student. He is twenty." },
        { speaker: "ሽፍን", am: "አባትሽ ስንት ዓመቱ ነው?", en: "How old is your father?" },
        { speaker: "ማርታ", am: "አባቴ ሥልሳ ዓመቱ ነው። እናቴ ሃምሳ ዓመቷ ነው። አያቴ ዘጠና ዓመቷ ነው።", en: "My father is sixty. My mother is fifty. My grandmother is ninety." },
        { speaker: "ሽፍን", am: "ዘጠና! አያትሽ የት ናት?", en: "Ninety! Where is your grandmother?" },
        { speaker: "ማርታ", am: "አያቴ መርካቶ ናት። የሷ ቤት ትልቅ አይደለም፤ ግን ቆንጆ ነው።", en: "My grandmother is in Merkato. Her house is not big, but it is beautiful." },
        { speaker: "", am: "አበበ መጣ። ኮቱ ጥቁር ነው። ሱሪው ጥቁር ሰማያዊ ነው።", en: "Abebe came in. His coat is black. His trousers are dark blue." },
        { speaker: "አበበ", am: "ሽፍን! ታዲያስ! ደህና ነሽ?", en: "Shifin! What's new! Are you well?" },
        { speaker: "ሽፍን", am: "ደህና ነኝ፤ እግዚአብሔር ይመስገን። አበበ፣ ማርታ እኅትህ ናት!", en: "I am fine, thank God. Abebe, Martha is your sister!" },
        { speaker: "አበበ", am: "አዎ! ማርታ እኅቴ ናት። ጌታቸው አባቴ ነው።", en: "Yes! Martha is my sister. Getachew is my father." },
        { speaker: "ማርታ", am: "ምሳችን ዝግጁ ነው። ምሳችን እንጀራ በወጥ ነው።", en: "Our lunch is ready. Our lunch is injera with wot." },
        { speaker: "ሽፍን", am: "በጣም ጥሩ! እንጀራ በወጥ በጣም ይጣፍጣል።", en: "Very good! Injera with wot is very tasty." },
        { speaker: "ጌታቸው", am: "ሽፍን፣ ስልክ ቁጥርሽ ስንት ነው? የቤት ቁጥርሽስ?", en: "Shifin, what is your telephone number? And your house number?" },
        { speaker: "ሽፍን", am: "ስልክ ቁጥሬ ዘጠኝ አንድ ሁለት ነው። የቤት ቁጥሬ አሥራ ሁለት ነው።", en: "My telephone number is nine one two. My house number is twelve." },
        { speaker: "ጌታቸው", am: "እሺ። አመሰግናለሁ።", en: "All right. Thank you." },
        { speaker: "", am: "ዛሬ ጥሩ ቀን ነው። የማርታ ቤተሰብ የሽፍን ጓደኛ ነው።", en: "Today is a good day. Martha's family are Shifin's friends." }
      ],
      glossary: { "በማርታ": "at Martha's (በ = at, in)", "የማርታ": "Martha's (የ = of)", "የቤቱ": "of the house", "ሠፈሩ": "the neighbourhood", "በሩ": "the door", "ገበያም": "the market too (-ም = also)", "ከትምህርት": "from the school (ከ = from)", "የሽፍን": "Shifin's", "ይህ": "this (m.)", "ይቺ": "this (f.)", "ግን": "but", "ዝግጁ": "ready", "መጣ": "came", "እኔም": "I too", "ሚስቴ": "my wife", "አያትሽ": "your grandmother", "ጓደኛሽ": "your friend", "እኅትህ": "your sister", "የቤትስ": "and the house?", "ቁጥርሽስ": "and your number? (-ስ = and what about)", "ታዲያስ": "so, what's new?", "ይጣፍጣል": "it is tasty", "ቅዳሜ": "Saturday", "ሃያ": "twenty", "ሥልሳ": "sixty", "ሃምሳ": "fifty", "ዘጠና": "ninety" },
      newWords: ids("አቶ", "ወይዘሮ", "እንጀራ", "ወጥ", "ሠፈር")
    },
    expressions: [
      { group: "Welcoming", am: "እንኳን ደህና መጣሽ! ይህ ቤታችን ነው።", en: "Welcome! This is our house." },
      { group: "Introducing", am: "ይህ አባቴ ነው። ስሙ ጌታቸው ነው።", en: "This is my father. His name is Getachew." },
      { group: "Introducing", am: "ይቺ እናቴ ናት።", en: "This is my mother." },
      { group: "Asking about family", am: "ቤተሰብሽ ደህና ነው?", en: "Is your family well?" },
      { group: "Asking about family", am: "ወንድምሽ እና እኅትሽ ስንት ናቸው?", en: "How many brothers and sisters do you have?" },
      { group: "Asking about family", am: "አባትሽ ስንት ዓመቱ ነው?", en: "How old is your father?" },
      { group: "Asking about details", am: "ስልክ ቁጥርሽ ስንት ነው?", en: "What is your telephone number?" },
      { group: "Asking about details", am: "ሥራሽ ምንድን ነው?", en: "What is your work?" },
      { group: "Describing", am: "የቤቱ ቀለም ምን ዓይነት ነው?", en: "What colour is the house?" },
      { group: "Describing", am: "ትልቅ አይደለም፤ ግን ቆንጆ ነው።", en: "It is not big, but it is beautiful." }
    ],
    comprehension: [
      { id: "l03-story-q1", type: "whoSaid", prompt: "Who said it?", line: "እኔ ሐኪም ነኝ። ሥራዬ ቦሌ ነው። ሚስቴ አስተማሪ ናት።", options: ["ማርታ", "ጌታቸው", "አበበ", "ሽፍን"], answer: 1, explanation: "Ato Getachew, Martha's father.", source: "original" },
      { id: "l03-story-q2", type: "whoSaid", prompt: "Who said it?", line: "አዎ! ማርታ እኅቴ ናት። ጌታቸው አባቴ ነው።", options: ["ሽፍን", "ጌታቸው", "አበበ", "ማርታ"], answer: 2, explanation: "Abebe, who turns out to be Martha's brother.", source: "original" },
      { id: "l03-story-q3", type: "trueFalse", prompt: "True or false?", statement: "የማርታ ቤት አራት ኪሎ ነው።", answer: true, explanation: "The first line of the episode says so.", source: "original" },
      { id: "l03-story-q4", type: "trueFalse", prompt: "True or false?", statement: "የማርታ አባት አስተማሪ ነው።", answer: false, correction: "የማርታ አባት ሐኪም ነው። እናቷ አስተማሪ ናት።", explanation: "Getachew is a doctor; it is Martha's mother who teaches.", source: "original" },
      { id: "l03-story-q5", type: "trueFalse", prompt: "True or false?", statement: "የማርታ አያት መርካቶ ናት።", answer: true, explanation: "Martha says her grandmother is in Merkato, and that her house is small but beautiful.", source: "original" },
      { id: "l03-story-q6", type: "mcq", prompt: "What colour is Martha's house?", options: ["ቀይ", "ውኃ ሰማያዊ", "ነጭ", "ጥቁር ሰማያዊ"], answer: 1, explanation: "ቤታችን ውኃ ሰማያዊ ነው። The door is white and Abebe's trousers are dark blue.", source: "original" },
      { id: "l03-story-q7", type: "mcq", prompt: "How old is Martha's grandmother?", options: ["ሃምሳ", "ሥልሳ", "ሃያ", "ዘጠና"], answer: 3, explanation: "አያቴ ዘጠና ዓመቷ ነው። Ninety.", source: "original" },
      { id: "l03-story-q8", type: "mcq", prompt: "Why is Shifin surprised when Abebe arrives?", options: ["Abebe is her teacher", "Abebe is already her friend", "Abebe is a doctor", "Abebe lives in Merkato"], answer: 1, explanation: "ጓደኛዬ አበበ ነው! Her friend Abebe turns out to be Martha's brother.", source: "original" },
      { id: "l03-story-q9", type: "order", prompt: "Put the events of the episode in order.", items: ["ሽፍን በማርታ ቤት ናት።", "ማርታ፦ “ይህ አባቴ ነው።”", "ጌታቸው፦ “ሥራሽ ምንድን ነው?”", "አበበ መጣ።", "ማርታ፦ “ምሳችን ዝግጁ ነው።”", "ጌታቸው፦ “ስልክ ቁጥርሽ ስንት ነው?”"], explanation: "Arrival, meeting the father, the question about work, Abebe's arrival, lunch, the telephone number.", source: "original" }
    ],
    expansion: [
      { id: "l03-story-x1", type: "open", prompt: "Predict: next week Shifin goes to the grandmother's house in Merkato. Write three sentences about it.", modelAnswer: "የአያት ቤት መርካቶ ነው። ቤቷ ትንሽ ነው፤ ግን ቆንጆ ነው። አያቷ ዘጠና ዓመቷ ነው።", modelAnswerEn: "The grandmother's house is in Merkato. Her house is small, but it is beautiful. She is ninety.", checklist: ["Used a possessive ending", "Used ነው or ናት at the end", "Named a place from the story"], source: "original" },
      { id: "l03-story-x2", type: "open", prompt: "Your opinion: ትልቅ ቤተሰብ ጥሩ ነው ወይስ ትንሽ ቤተሰብ? Answer in one or two sentences with a reason.", modelAnswer: "ትልቅ ቤተሰብ ጥሩ ነው። አያት፣ አጎት እና አክስት ቅርብ ናቸው።", modelAnswerEn: "A big family is good. Grandparents, uncles and aunts are close by.", checklist: ["Gave an opinion", "Gave one reason"], source: "original" },
      { id: "l03-story-x3", type: "info", prompt: "Cultural note", am: "በኢትዮጵያ ቤተሰብ ትልቅ ነው። አያት፣ አጎት እና አክስት ቅርብ ናቸው።", en: "In Ethiopia the family that matters day to day is usually larger than the household. Grandparents, uncles, aunts and cousins are close, often live nearby, and are consulted on decisions from schooling to marriage. Older people are addressed and spoken about with the polite forms, which is why Martha uses ዕድሜያቸው rather than ዕድሜዋ when she talks about her grandmother to a stranger. A visitor is fed before anything else is discussed, so the lunch in this episode arrives exactly when you would expect it to. Sources: Cultural Atlas, Ethiopian Culture, sections on Family and Greetings; PDF Lesson 3 ሠ.20, which uses the polite ዕድሜያቸው for a grandmother.", source: "Cultural Atlas (SBS) Ethiopian culture; PDF L3 ሠ.20" }
    ],
    canDo: { id: "l03-story-cando", type: "canDo", source: "original", statement: { am: "ስለ ሌላ ሰው ቤተሰብ ንግግር መረዳት እችላለሁ።", en: "I can follow a conversation about someone else's family." }, task: { type: "mcq", prompt: "Read: “ይህ ወንድሜ ነው። ስሙ አበበ ነው። ሃያ ዓመቱ ነው። ተማሪ ነው።” Which is true?", options: ["Abebe is the speaker's father.", "Abebe is twenty and a student.", "Abebe is a teacher.", "Abebe is fifty."], answer: 1, explanation: "ወንድሜ = my brother; ሃያ ዓመቱ = he is twenty; ተማሪ = student.", source: "original" } }
  };

  // ================= CULTURE =================
  L.sections.culture = {
    deck: deckOf("culture"),
    reading: {
      title: { am: "ስም እና ማዕረግ", en: "Names and titles: why nobody has a surname" },
      paragraphs: [
        { am: "በኢትዮጵያ የቤተሰብ ስም የለም። የመጀመሪያ ስም እና የአባት ስም ነው።", en: "Ethiopia does not use family names. A person has a given name of their own, and their second name is simply their father's given name. A third name, when it is used, is the grandfather's given name. So a name is a short line of descent rather than a label shared by a household." },
        { am: "ስለዚህ የአባት ስም እና የልጅ ስም አንድ አይደለም። ሦስት ትውልዶች ሦስት ስም ናቸው።", en: "This has a consequence that surprises most foreigners: a father and his child do not share a second name, and neither do two brothers' children. Three generations produce three different pairs of names. Filing an Ethiopian family alphabetically by the second name will scatter them completely." },
        { am: "ጋብቻ ስም አያስቀይርም። ሚስቱ ስሟን አትቀይርም።", en: "A second consequence: marriage changes nothing. A woman keeps her own name and her father's name for life, because the second name was never a family name to give up. If a form asks an Ethiopian woman for her “maiden name”, the question does not really apply." },
        { am: "ማዕረግ ከመጀመሪያ ስም በፊት ነው፦ አቶ ጌታቸው፣ ወይዘሮ ማርታ፣ ወይዘሪት ሰብለ።", en: "Titles therefore go in front of the given name, not the second name. አቶ (Ato) is Mr, ወይዘሮ (Weyzero) is Mrs and ወይዘሪት (Weyzerit) is Miss. You say አቶ ጌታቸው, never “Ato” plus the father's name. There is no equivalent of Ms, and when you are not sure whether a woman is married it is normal to ask which she prefers. Use the title until you are invited to drop it, and always with someone older than you." }
      ]
    },
    profile: {
      title: { am: "አራት ኪሎ", en: "Arat Kilo" },
      paragraphs: [
        { am: "አራት ኪሎ በአዲስ አበባ ነው። ስሙ “አራት” እና “ኪሎ” ነው።", en: "Arat Kilo, where Martha's family lives in this episode, is a square and a district in the Arada sub-city of Addis Ababa. The name is simply the Amharic for “four kilo”, and you already know both words from Lesson 1. Two explanations circulate for it: that the square lies four kilometres from the old palace, and that four roads meet there. Neither is firmly settled, and the neighbouring district of ስድስት ኪሎ, “six kilo”, is named on the same pattern." },
        { am: "አራት ኪሎ ትልቅ ነው። ተማሪዎች እና ሠራተኞች ብዙ ናቸው።", en: "The square is dominated by the Arat Kilo Monument, raised to mark the country's liberation in 1941. Around it sit government ministries and one of the campuses of Addis Ababa University, which is why the streets fill with students and civil servants on a weekday morning. The university's main campus is next door at Sidist Kilo, in the former Guenete Leul Palace that Emperor Haile Selassie handed over in 1961, and which now houses the Institute of Ethiopian Studies and its manuscript collection." }
      ]
    },
    checks: [
      { id: "l03-cult-1", type: "trueFalse", prompt: "True or false?", statement: "An Ethiopian's second name is their family's surname.", answer: false, correction: "It is their father's given name, and it is not shared with the rest of the household.", explanation: "Ethiopia does not use family names at all.", source: "reading" },
      { id: "l03-cult-2", type: "trueFalse", prompt: "True or false?", statement: "An Ethiopian woman keeps her own name when she marries.", answer: true, explanation: "Her second name is her father's given name, which marriage does not change.", source: "reading" },
      { id: "l03-cult-3", type: "mcq", prompt: "Getachew's daughter is called Martha. What is her full name?", options: ["Martha Getachew", "Getachew Martha", "Martha Getachewa", "Martha, with her mother's name second"], answer: 0, explanation: "Given name first, father's given name second: ማርታ ጌታቸው.", source: "reading" },
      { id: "l03-cult-4", type: "mcq", prompt: "How would you politely address Getachew, a married man?", options: ["ጌታቸው አቶ", "አቶ ጌታቸው", "ወይዘሮ ጌታቸው", "አቶ, then his father's name"], answer: 1, explanation: "The title goes before the given name: አቶ ጌታቸው.", source: "reading" },
      { id: "l03-cult-5", type: "fillBlanks", prompt: "Fill in the right title for each person.", text: "A married woman: ___ ማርታ · An unmarried woman: ___ ሰብለ · A man: ___ አበበ", answer: ["ወይዘሮ", "ወይዘሪት", "አቶ"], explanation: "ወይዘሮ is Mrs, ወይዘሪት is Miss, አቶ is Mr.", source: "reading" },
      { id: "l03-cult-6", type: "type", mode: "en", prompt: "Short answer: what does the name አራት ኪሎ mean, word for word?", answer: "four kilo", accept: ["four kilometre", "four kilometres", "four kilometer", "four kilo, four kilometres", "4 kilo"], explanation: "አራት = four, ኪሎ = kilo. Both were in Lesson 1.", source: "profile" },
      { id: "l03-cult-7", type: "open", prompt: "Opinion: would a naming system with no surname be easier or harder where you live? Answer in English or simple Amharic with one reason.", modelAnswer: "ከባድ ነው። ግን ጥሩ ነው።", modelAnswerEn: "Harder for forms and filing, because so much paperwork assumes a shared family name. Easier in one way, though: nobody has to change their name when they marry.", checklist: ["Gave an opinion", "Gave one reason"], source: "original" }
    ],
    sources: [
      "Habesha naming conventions – Wikipedia (no family names; second name is the father's given name; women do not change their name at marriage): https://en.wikipedia.org/wiki/Habesha_naming_conventions",
      "Ethiopia Naming Customs – FamilySearch: https://www.familysearch.org/en/wiki/Ethiopia_Naming_Customs",
      "Ethiopian Culture: Naming – Cultural Atlas (SBS): https://culturalatlas.sbs.com.au/ethiopian-culture/ethiopian-culture-naming",
      "Ethiopian Culture: Greetings – Cultural Atlas (SBS) (use titles until invited to drop them; respect for elders): https://culturalatlas.sbs.com.au/ethiopian-culture/ethiopian-culture-greetings",
      "Amharic titles explained – Preply (አቶ, ወይዘሮ, ወይዘሪት; no equivalent of Ms; title before the given name): https://preply.com/en/blog/amharic-titles/",
      "Arat Kilo Monument – Wikipedia: https://en.wikipedia.org/wiki/Arat_Kilo_Monument",
      "Addis Ababa University and Guenete Leul Palace – Wikipedia (palace given to the university in 1961; Institute of Ethiopian Studies): https://en.wikipedia.org/wiki/Guenete_Leul_Palace"
    ]
  };

  // ================= GRAMMAR =================
  L.sections.grammar = {
    deck: deckOf("grammar"),
    points: [
      {
        id: "l03-g1", title: { am: "የባለቤትነት ቅጥያ", en: "Possessive endings: my, your, his, her" },
        explanation: "Amharic does not put a separate word in front of the noun for “my” or “your”. It adds an **ending**:\n\n**-ኤ** my · **-ህ** your (man) · **-ሽ** your (woman) · **-ኡ** his · **-ዋ** her · **-አችን** our · **-አችሁ** your (more than one) · **-አቸው** their · **-ዎት** your (polite)\n\nAfter a **consonant** the ending simply joins on, and the last letter of the noun changes order to carry the vowel: ቤት → ቤ**ቴ**, ቤ**ትህ**, ቤ**ቱ**, ቤ**ቷ**, ቤ**ታችን**.\n\nAfter a **vowel** the endings look slightly different, with a ይ or ው appearing between: ተማሪ → ተማሪ**ዬ**, ተማሪ**ህ**, ተማሪ**ው**, ተማሪ**ያችን**.\n\nThe ending goes on the thing owned, never on the owner. “My mother's house” is therefore built the other way round from English, and you will meet it in Lesson 4.",
        table: { headers: ["", "ቤት (house)", "ልጆች (children)", "ተማሪ (student)", "ሥራ (work)", "ዕድሜ (age)", "ቀጠሮ (appointment)"], rows: [["my", "ቤቴ", "ልጆቼ", "ተማሪዬ", "ሥራዬ", "ዕድሜዬ", "ቀጠሮዬ"], ["your (m.)", "ቤትህ", "ልጆችህ", "ተማሪህ", "ሥራህ", "ዕድሜህ", "ቀጠሮህ"], ["your (f.)", "ቤትሽ", "ልጆችሽ", "ተማሪሽ", "ሥራሽ", "ዕድሜሽ", "ቀጠሮሽ"], ["his", "ቤቱ", "ልጆቹ", "ተማሪው", "ሥራው", "ዕድሜው", "ቀጠሮው"], ["her", "ቤቷ", "ልጆቿ", "ተማሪዋ", "ሥራዋ", "ዕድሜዋ", "ቀጠሮዋ"], ["our", "ቤታችን", "ልጆቻችን", "ተማሪያችን", "ሥራችን", "ዕድሜያችን", "ቀጠሯችን"], ["your (pl.)", "ቤታችሁ", "ልጆቻችሁ", "ተማሪያችሁ", "ሥራችሁ", "ዕድሜያችሁ", "ቀጠሯችሁ"], ["their", "ቤታቸው", "ልጆቻቸው", "ተማሪያቸው", "ሥራቸው", "ዕድሜያቸው", "ቀጠሯቸው"], ["your (polite)", "ቤትዎት", "ልጆችዎት", "ተማሪዎት", "ሥራዎት", "ዕድሜዎት", "ቀጠሮዎት"]] },
        examples: [
          { am: "ሠፈርህ የት ነው?", en: "Where is your neighbourhood?", source: "PDF L3 ለ.1" },
          { am: "ማርታ ዕድሜዋ ስንት ነው?", en: "How old is Martha?", source: "PDF L3 ለ.10" },
          { am: "የእናቴ ዕድሜ ሥልሳ ነው፡፡", en: "My mother's age is sixty.", source: "PDF L3 ሠ.19" }
        ],
        manualRef: true,
        practice: [
          { id: "l03-g1-1", type: "mcq", prompt: "Which one means “your house”, speaking to a woman?", options: ["ቤቴ", "ቤትህ", "ቤትሽ", "ቤቷ"], answer: 2, explanation: "-ሽ is the ending for a woman. ቤቷ is “her house”.", source: "SI lines 72–75" },
          { id: "l03-g1-2", type: "mcq", prompt: "ልጆቻችን means…", options: ["my children", "our children", "their children", "your children"], answer: 1, explanation: "-አችን is “our”.", source: "SI line 80" },
          { id: "l03-g1-3", type: "fillBlanks", prompt: "Conjugate ቤት with the possessive endings (PDF exercise ሀ.1).", text: "my ___ · your (m.) ___ · your (f.) ___ · his ___ · her ___", answer: ["ቤቴ", "ቤትህ", "ቤትሽ", "ቤቱ", "ቤቷ"], explanation: "The last letter of ቤት changes order to carry each ending.", source: "PDF L3 ሀ.1; SI lines 72–78" },
          { id: "l03-g1-4", type: "fillBlanks", prompt: "Conjugate ተማሪ with the possessive endings (PDF exercise ሀ.16).", text: "my ___ · your (m.) ___ · his ___ · our ___", answer: ["ተማሪዬ", "ተማሪህ", "ተማሪው", "ተማሪያችን"], explanation: "ተማሪ ends in a vowel, so “my” is -ዬ and “our” is -ያችን.", source: "PDF L3 ሀ.16; SI lines 72–80" },
          { id: "l03-g1-5", type: "type", prompt: "Give the form of አገር that means “my country” (PDF exercise ሀ.4).", answer: "አገሬ", answerTr: "agerie", explanation: "አገር + ኤ = አገሬ.", source: "PDF L3 ሀ.4" },
          { id: "l03-g1-6", type: "type", prompt: "Give the form of ስልክ ቁጥር that means “your telephone number”, speaking to a woman (PDF exercise ሀ.11).", answer: "ስልክ ቁጥርሽ", accept: ["ቁጥርሽ"], answerTr: "silk kutirsh", explanation: "The ending goes on the last word of the phrase.", source: "PDF L3 ሀ.11; ለ.9" },
          { id: "l03-g1-7", type: "type", prompt: "Give the form of እኅት that means “my sister”.", answer: "እኅቴ", accept: ["እህቴ"], answerTr: "ihitie", explanation: "እኅት + ኤ = እኅቴ.", source: "PDF L3 ሀ.8" },
          { id: "l03-g1-8", type: "transform", prompt: "Change “my” to “her”.", from: "ቤቴ ትልቅ ነው።", instruction: "Keep everything else the same.", answer: "ቤቷ ትልቅ ነው።", accept: ["ቤቷ ትልቅ ነው"], answerTr: "bietwa tilik new", explanation: "-ኤ becomes -ዋ, written ቷ on ቤት.", source: "SI lines 73, 78" },
          { id: "l03-g1-9", type: "transform", prompt: "Change “my” to “our”.", from: "ሥራዬ ከባድ ነው።", instruction: "Keep everything else the same.", answer: "ሥራችን ከባድ ነው።", accept: ["ስራችን ከባድ ነው።", "ሥራችን ከባድ ነው"], answerTr: "sirachin kebad new", explanation: "ሥራ + አችን = ሥራችን.", source: "SI line 80; PDF L3 ሠ.17" },
          { id: "l03-g1-10", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ሐ.13).", from: "My children are students.", answer: "ልጆቼ ተማሪዎች ናቸው።", accept: ["ልጆቼ ተማሪዎች ናቸው"], explanation: "ልጆች + ኤ = ልጆቼ; a plural subject takes ናቸው.", source: "PDF L3 ሐ.13" },
          { id: "l03-g1-11", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ሐ.5).", from: "Your house is very big.", answer: "ቤትሽ በጣም ትልቅ ነው።", accept: ["ቤትህ በጣም ትልቅ ነው።", "ቤትሽ በጣም ትልቅ ነው", "ቤትህ በጣም ትልቅ ነው"], explanation: "Either ቤትሽ to a woman or ቤትህ to a man is right.", source: "PDF L3 ሐ.5" },
          { id: "l03-g1-12", type: "open", prompt: "Write four sentences about things that belong to you: your house, your work, your neighbourhood and your school.", modelAnswer: "ቤቴ ትልቅ ነው።\nሥራዬ ትንሽ ከባድ ነው።\nሠፈሬ ቆንጆ ነው።\nትምህርት ቤቴ ቅርብ ነው።", modelAnswerEn: "My house is big. My work is a little hard. My neighbourhood is beautiful. My school is near.", checklist: ["Every noun carries the “my” ending", "The adjective comes before ነው", "Each sentence ends with ።"], source: "PDF L3 ሀ, ለ" }
        ]
      },
      {
        id: "l03-g2", title: { am: "የ + ተውላጠ ስም", en: "The other way to say it: የኔ, ያንተ, የሷ" },
        explanation: "There is a second way to show possession: put **የ + the pronoun** in front of the noun, like English “my”.\n\n**የኔ** my · **ያንተ** your (man) · **ያንቺ** your (woman) · **የሱ** his · **የሷ** her · **የኛ** our · **የናንተ** your (pl.) · **የነሱ** their · **የርስዎ** your (polite) · **የሳቸው** his/her (polite)\n\nThese are just የ (“of”) stuck to the pronoun, with the vowels running together: የ + እኔ = **የኔ**, የ + አንተ = **ያንተ**.\n\nThe two ways mean the same thing. **የኔ ቤት** and **ቤቴ** are both “my house”. The የ form puts a little more weight on *whose* it is, the way English stresses “**my** house”. Exercise ሠ in your PDF is a drill in turning one into the other.\n\nየ also joins a noun to a noun: **የማርታ** ቤት = Martha's house, **የቤቱ** ቀለም = the colour of the house.",
        table: { headers: ["Pronoun", "የ + pronoun", "means", "the same with an ending"], rows: [["እኔ", "የኔ ቤት", "my house", "ቤቴ"], ["አንተ", "ያንተ ቤት", "your house (m.)", "ቤትህ"], ["አንቺ", "ያንቺ ቤት", "your house (f.)", "ቤትሽ"], ["እሱ", "የሱ ቤት", "his house", "ቤቱ"], ["እሷ", "የሷ ቤት", "her house", "ቤቷ"], ["እኛ", "የኛ ቤት", "our house", "ቤታችን"], ["እናንተ", "የናንተ ቤት", "your house (pl.)", "ቤታችሁ"], ["እነሱ", "የነሱ ቤት", "their house", "ቤታቸው"], ["እርስዎ", "የርስዎ ቤት", "your house (polite)", "ቤትዎት"], ["ማርታ", "የማርታ ቤት", "Martha's house", "—"]] },
        examples: [
          { am: "የኔ ቤት ትልቅ አይደለም፡፡", en: "My house is not big.", source: "PDF L3 ሠ.1" },
          { am: "የእሷ እኅት አስተማሪ ናት፡፡", en: "Her sister is a teacher.", source: "PDF L3 ሠ.2" },
          { am: "የርስዎ ስም ማን ነው?", en: "What is your name? (polite)", source: "PDF L3 ሠ.4" },
          { am: "የኔ ስም ጌታቸው ነው፡፡", en: "My name is Getachew.", source: "PDF L3 ሠ.16" }
        ],
        practice: [
          { id: "l03-g2-1", type: "mcq", prompt: "የ + አንቺ gives…", options: ["የአንቺ", "ያንቺ", "የንቺ", "ያንተ"], answer: 1, explanation: "የ and አ run together into ያ: ያንቺ.", source: "PDF L3 ሠ.6" },
          { id: "l03-g2-2", type: "mcq", prompt: "Which one is “their country”?", options: ["የኛ አገር", "የነሱ አገር", "የናንተ አገር", "የሷ አገር"], answer: 1, explanation: "የነሱ = their.", source: "PDF L3 ሠ.13" },
          { id: "l03-g2-3", type: "transform", prompt: "Say it with a possessive ending instead (PDF exercise ሠ.1).", from: "የኔ ቤት ትልቅ አይደለም፡፡", instruction: "Drop the የ form and put the ending on the noun.", answer: "ቤቴ ትልቅ አይደለም።", accept: ["ቤቴ ትልቅ አይደለም"], answerTr: "bietie tilik aydellem", explanation: "የኔ ቤት = ቤቴ.", source: "PDF L3 ሠ.1" },
          { id: "l03-g2-4", type: "transform", prompt: "Say it with a possessive ending instead (PDF exercise ሠ.3).", from: "ያንተ አገር የት ነው?", instruction: "Drop the የ form and put the ending on the noun.", answer: "አገርህ የት ነው?", accept: ["አገርህ የት ነው"], answerTr: "agerih yet new", explanation: "ያንተ አገር = አገርህ.", source: "PDF L3 ሠ.3" },
          { id: "l03-g2-5", type: "transform", prompt: "Say it with a possessive ending instead (PDF exercise ሠ.12).", from: "ያንቺ ልብስ ጥቁር ነው፡፡", instruction: "Drop the የ form and put the ending on the noun.", answer: "ልብስሽ ጥቁር ነው።", accept: ["ልብስሽ ጥቁር ነው"], answerTr: "libsish tikur new", explanation: "ያንቺ ልብስ = ልብስሽ.", source: "PDF L3 ሠ.12" },
          { id: "l03-g2-6", type: "transform", prompt: "Say it with a possessive ending instead (PDF exercise ሠ.10).", from: "የሷ ሱሪ ቡኒ ነው፡፡", instruction: "Drop the የ form and put the ending on the noun.", answer: "ሱሪዋ ቡኒ ነው።", accept: ["ሱሪዋ ቡኒ ነው", "ሱሪዋ ቡናማ ነው።"], answerTr: "suriwa buni new", explanation: "የሷ ሱሪ = ሱሪዋ. ሱሪ ends in a vowel, so “her” is -ዋ.", source: "PDF L3 ሠ.10" },
          { id: "l03-g2-7", type: "transform", prompt: "Now go the other way: say it with የ + pronoun.", from: "ሠፈራችን መርካቶ ነው።", instruction: "Replace the ending with the የ form.", answer: "የኛ ሠፈር መርካቶ ነው።", accept: ["የኛ ሠፈር መርካቶ ነው", "የኛ ሰፈር መርካቶ ነው።"], answerTr: "yegna sefer Merkato new", explanation: "ሠፈራችን = የኛ ሠፈር.", source: "PDF L3 ሠ.9" },
          { id: "l03-g2-8", type: "type", prompt: "Write “Martha's house” in Amharic.", answer: "የማርታ ቤት", answerTr: "ye-Marta biet", explanation: "የ joins one noun to another: የማርታ ቤት.", source: "original (pattern from PDF L3 ሠ)" },
          { id: "l03-g2-9", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሠ.15).", from: "የሱ አባት ሐኪም ናቸው፡፡", answer: "His father is a doctor.", accept: ["his father is a doctor", "His father is a physician."], explanation: "Note ናቸው rather than ነው: the polite plural form is used about an older person, as a mark of respect.", source: "PDF L3 ሠ.15" },
          { id: "l03-g2-10", type: "open", prompt: "Write the same three facts twice: once with የ + pronoun and once with the ending.", modelAnswer: "የኔ ቤት ቆንጆ ነው። / ቤቴ ቆንጆ ነው።\nየሷ መኪና ቀይ ናት። / መኪናዋ ቀይ ናት።\nየኛ ሠፈር ቅርብ ነው። / ሠፈራችን ቅርብ ነው።", modelAnswerEn: "My house is beautiful. Her car is red. Our neighbourhood is near.", checklist: ["Both forms given for each fact", "የ contracts correctly (የኔ, ያንተ, የሷ)", "The ending matches the person"], source: "PDF L3 ሠ" }
        ]
      },
      {
        id: "l03-g3", title: { am: "ስለ ሰዎች መጠየቅ", en: "Asking about name, age, address and number" },
        explanation: "These questions all follow one shape: **the thing asked about + the question word + ነው**.\n\n- **ስምሽ ማን ነው?** What is your name? (literally “your name is who?”)\n- **ሥራሽ ምንድን ነው?** What is your work?\n- **ቤትሽ የት ነው?** Where is your house?\n- **ስልክ ቁጥርሽ ስንት ነው?** What is your telephone number?\n- **ዕድሜሽ ስንት ነው?** How old are you?\n- **መኪናሽ ምን ዓይነት ነው?** What kind of car do you have?\n\nNotice that a name takes **ማን** (who), not ምን. An age and a number take **ስንት** (how many).\n\nAge has a second, very common shape that uses ዓመት with a possessive ending: **ስንት ዓመትሽ ነው?** or, about someone else, **ስንት ዓመቱ ነው?** (a man) and **ስንት ዓመቷ ነው?** (a woman). Both ways are in your PDF, side by side in exercise ለ.\n\nWhen you answer, swap the ending to your own: ስም**ሽ** in the question, ስም**ዬ** in the answer.",
        table: { headers: ["Question", "English", "A possible answer"], rows: [["ስምሽ ማን ነው?", "What is your name?", "ስሜ ሽፍን ነው።"], ["ሥራሽ ምንድን ነው?", "What is your work?", "ተመራማሪ ነኝ።"], ["ቤትሽ የት ነው?", "Where is your house?", "ቤቴ ቦሌ ነው።"], ["ሠፈርሽ የት ነው?", "Which neighbourhood?", "ሠፈሬ አራት ኪሎ ነው።"], ["ስልክ ቁጥርሽ ስንት ነው?", "Your telephone number?", "ስልክ ቁጥሬ … ነው።"], ["ዕድሜሽ ስንት ነው?", "How old are you?", "ዕድሜዬ ሃያ ነው።"], ["ስንት ዓመቷ ነው?", "How old is she?", "ሥልሳ ዓመቷ ነው።"], ["መኪናሽ ምን ዓይነት ነው?", "What kind of car?", "መኪናዬ ቀይ ናት።"]] },
        examples: [
          { am: "ስምህ ማን ነው?", en: "What is your name?", source: "PDF L3 ለ.4" },
          { am: "አበበ ስንት ዓመቱ ነው?", en: "How old is Abebe?", source: "PDF L3 ለ.16" },
          { am: "ማርታ ስንት ዓመቷ ነው?", en: "How old is Martha?", source: "PDF L3 ለ.17" },
          { am: "ቤትህ የት ነው? አራት ኪሎ ነው፡፡", en: "Where is your house? It is in Arat Kilo.", source: "PDF L3 መ.1" }
        ],
        practice: [
          { id: "l03-g3-1", type: "mcq", prompt: "Which question word goes with a name?", options: ["ምን", "ምንድን", "ማን", "ስንት"], answer: 2, explanation: "ስምህ ማን ነው? A name takes ማን, “who”.", source: "PDF L3 ለ.4" },
          { id: "l03-g3-2", type: "mcq", prompt: "Which question word goes with an age or a telephone number?", options: ["ስንት", "ማን", "የት", "ምንድን"], answer: 0, explanation: "ስንት = how many.", source: "PDF L3 ለ.9, ለ.15" },
          { id: "l03-g3-3", type: "fillBlanks", prompt: "Fill in the blanks (PDF exercise መ).", text: "ቤትህ የት ነው? ___ አራት ኪሎ ነው። · ___ ማን ነው? አጎቴ አበበ ነው። · እናትሽ የት ናት? ___ ገበያ ናት።", answer: ["ቤቴ", "አጎትህ", "እናቴ"], acceptEach: [[], ["አጎትሽ"], []], explanation: "Each answer swaps the ending to the speaker's own: ቤትህ → ቤቴ, እናትሽ → እናቴ.", source: "PDF L3 መ.1, መ.2, መ.9" },
          { id: "l03-g3-4", type: "fillBlanks", prompt: "Fill in the blanks (PDF exercise መ.3 and መ.5).", text: "ሠፈርሽ ሩቅ ነው? አይ፤ ___ ሩቅ አይደለም። · አገርህ ሩቅ ነው? አይ፤ ___ ሩቅ አይደለም።", answer: ["ሠፈሬ", "አገሬ"], acceptEach: [["ሰፈሬ"], []], explanation: "Again the ending flips from “your” to “my”.", source: "PDF L3 መ.3, መ.5" },
          { id: "l03-g3-5", type: "type", prompt: "Ask a woman how old she is, using ዕድሜ.", answer: "ዕድሜሽ ስንት ነው?", accept: ["ዕድሜሽ ስንት ነው", "እድሜሽ ስንት ነው?"], answerTr: "idmiesh sint new", explanation: "ዕድሜ + ሽ, then ስንት ነው?", source: "PDF L3 ለ.15 pattern" },
          { id: "l03-g3-6", type: "type", prompt: "Ask how old Abebe is, using ዓመት (PDF exercise ለ.16).", answer: "አበበ ስንት ዓመቱ ነው?", accept: ["ስንት ዓመቱ ነው?", "አበበ ስንት ዓመቱ ነው", "አበበ ስንት አመቱ ነው?"], answerTr: "Abebe sint ametu new", explanation: "ዓመት takes the possessive ending of the person: ዓመቱ for a man.", source: "PDF L3 ለ.16" },
          { id: "l03-g3-7", type: "type", prompt: "Ask what kind of car someone has, speaking to a woman (PDF exercise ለ.8).", answer: "መኪናሽ ምን ዓይነት ነው?", accept: ["መኪናሽ ምን ዓይነት ነው", "መኪናሽ ምን አይነት ነው?"], answerTr: "mekinash min aynet new", explanation: "ምን ዓይነት = what kind of.", source: "PDF L3 ለ.8" },
          { id: "l03-g3-8", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ሐ.1).", from: "What is your telephone number?", answer: "ስልክ ቁጥርሽ ስንት ነው?", accept: ["ስልክ ቁጥርህ ስንት ነው?", "ስልክ ቁጥርሽ ስንት ነው", "ስልክ ቁጥርህ ስንት ነው"], explanation: "Either ending is right, depending on who you ask.", source: "PDF L3 ሐ.1" },
          { id: "l03-g3-9", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ሐ.4).", from: "What is his name? His name is Abebe.", answer: "ስሙ ማን ነው? ስሙ አበበ ነው።", accept: ["ስሙ ማን ነው? ስሙ አበበ ነው", "ስሙ ማን ነው? ስሙ አበበ ነው።"], explanation: "ስም + ኡ = ስሙ, “his name”.", source: "PDF L3 ሐ.4" },
          { id: "l03-g3-10", type: "open", prompt: "Write the five questions you would ask a new classmate, then answer each one for yourself.", modelAnswer: "ስምሽ ማን ነው? — ስሜ ሽፍን ነው።\nሥራሽ ምንድን ነው? — ተመራማሪ ነኝ።\nቤትሽ የት ነው? — ቤቴ ዴንቨር ነው።\nዕድሜሽ ስንት ነው? — ዕድሜዬ አርባ ነው።\nስልክ ቁጥርሽ ስንት ነው? — ስልክ ቁጥሬ ዘጠኝ አንድ ሁለት ነው።", modelAnswerEn: "What is your name? My name is Shifin. What is your work? I am a researcher. Where is your house? My house is in Denver. How old are you? I am forty. What is your telephone number? My number is nine one two.", checklist: ["Five questions, each ending in ነው?", "The right question word: ማን for a name, ስንት for a number", "The answer swaps the ending to “my”"], source: "PDF L3 ለ, መ" }
        ]
      },
      {
        id: "l03-g4", title: { am: "ቀለም", en: "Colours and “what kind of”" },
        explanation: "A colour behaves like any other adjective: it goes **before** the noun, and the sentence still ends with ነው.\n\n**ቀይ መኪና** a red car · **መኪናዋ ቀይ ናት።** Her car is red.\n\nTo ask, use **ምን ዓይነት** (what kind of) with **ቀለም** (colour):\n\n**የቤትህ ቀለም ምን ዓይነት ነው?** What colour is your house?\n\nSeveral colours are built from a noun plus **-አዊ** or **-ማ**, which is worth noticing because it makes them easy to remember:\n\n- **ሰማይ** sky → **ሰማያዊ** blue\n- **ወርቅ** gold → **ወርቃማ** golden\n- **ብር** silver → **ብርማ** silver-coloured\n- **ቡና** coffee → **ቡናማ** brown\n- **ወይን** wine → **ወይንጠጅ** purple\n\nAnd blue comes in three strengths, each just a word in front: **ደማቅ ሰማያዊ** bright blue, **ጥቁር ሰማያዊ** dark blue, **ውኃ ሰማያዊ** light blue.",
        tables: [
          { title: "The colours", headers: ["Amharic", "Transliteration", "English"], rows: [["ቀይ", "key", "red"], ["ነጭ", "nech", "white"], ["ጥቁር", "tikur", "black"], ["አረንጓዴ", "arenguadie", "green"], ["ለምለም", "lemlem", "lush green"], ["ሰማያዊ", "semayawi", "blue"], ["ቢጫ", "bicha", "yellow"], ["ቡኒ / ቡናማ", "buni / bunama", "brown"], ["ግራጫ", "giracha", "grey"], ["ወይንጠጅ", "weyntej", "purple"], ["ሐምራዊ", "hamrawi", "violet"], ["ሮዝ", "roz", "pink"], ["ወርቃማ", "werkama", "golden"], ["ብርማ", "birma", "silver"]] }
        ],
        examples: [
          { am: "ያንተ መኪና ሰማያዊ አይደለም፡፡", en: "Your car is not blue.", source: "PDF L3 ሠ.5" },
          { am: "ያንቺ ልብስ ጥቁር ነው፡፡", en: "Your dress is black.", source: "PDF L3 ሠ.12" },
          { am: "የነሱ አገር አረንጓዴ ነው፡፡", en: "Their country is green.", source: "PDF L3 ሠ.13" },
          { am: "የቤትህ ቀለም ምን ዓይነት ነው?", en: "What colour is your house?", source: "PDF L3 ለ.21" }
        ],
        practice: [
          { id: "l03-g4-1", type: "matching", prompt: "Match the colour with its English name.", pairs: [{ left: "ቀይ", right: "red" }, { left: "ነጭ", right: "white" }, { left: "ጥቁር", right: "black" }, { left: "አረንጓዴ", right: "green" }, { left: "ሰማያዊ", right: "blue" }, { left: "ቢጫ", right: "yellow" }, { left: "ግራጫ", right: "grey" }, { left: "ቡኒ", right: "brown" }], explanation: "ሰማያዊ comes from ሰማይ, the sky.", source: "PDF L3 p.5" },
          { id: "l03-g4-2", type: "oddOneOut", prompt: "Three of these are shades of one colour. Which one is not?", options: ["ደማቅ ሰማያዊ", "ጥቁር ሰማያዊ", "ውኃ ሰማያዊ", "ወርቃማ"], answer: 3, explanation: "The first three are bright, dark and light blue. ወርቃማ is golden.", source: "PDF L3 p.5" },
          { id: "l03-g4-3", type: "mcq", prompt: "ሰማያዊ is built from which word?", options: ["ሰው (person)", "ሰማይ (sky)", "ሰዓት (hour)", "ሰላም (peace)"], answer: 1, explanation: "ሰማይ + አዊ = ሰማያዊ, “sky-coloured”.", source: "PDF L3 p.5" },
          { id: "l03-g4-4", type: "fillBlanks", prompt: "Fill in the colour built from each noun.", text: "ወርቅ (gold) → ___ · ብር (silver) → ___ · ቡና (coffee) → ___", answer: ["ወርቃማ", "ብርማ", "ቡናማ"], acceptEach: [[], [], ["ቡኒ"]], explanation: "The ending -ማ turns the material into its colour.", source: "PDF L3 p.5" },
          { id: "l03-g4-5", type: "type", prompt: "Write in Amharic: “Her car is red.”", answer: "መኪናዋ ቀይ ናት።", accept: ["መኪናዋ ቀይ ናት", "መኪናዋ ቀይ ነው።"], answerTr: "mekinawa key nat", explanation: "The colour goes before the verb at the end.", source: "original (pattern from PDF L3 ለ.8)" },
          { id: "l03-g4-6", type: "type", prompt: "Ask, in Amharic: “What colour is your house?” (to a man).", answer: "የቤትህ ቀለም ምን ዓይነት ነው?", accept: ["የቤትህ ቀለም ምን ዓይነት ነው", "የቤትህ ቀለም ምን አይነት ነው?"], answerTr: "yebietih kelem min aynet new", explanation: "Straight from PDF exercise ለ.21.", source: "PDF L3 ለ.21" },
          { id: "l03-g4-7", type: "transform", prompt: "Make it negative.", from: "ያንተ መኪና ሰማያዊ ነው።", instruction: "Change ነው to the negative.", answer: "ያንተ መኪና ሰማያዊ አይደለም።", accept: ["ያንተ መኪና ሰማያዊ አይደለም"], answerTr: "yante mekina semayawi aydellem", explanation: "ነው → አይደለም, as in PDF exercise ሠ.5.", source: "PDF L3 ሠ.5" },
          { id: "l03-g4-8", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ሐ.16).", from: "My coat is black.", answer: "ኮቴ ጥቁር ነው።", accept: ["ኮቴ ጥቁር ነው", "የኔ ኮት ጥቁር ነው።"], explanation: "ኮት + ኤ = ኮቴ.", source: "PDF L3 ሐ.16" },
          { id: "l03-g4-9", type: "open", prompt: "Describe four things around you by colour: your house, your car or bus, your coat and one more thing.", modelAnswer: "ቤቴ ነጭ ነው።\nመኪናዬ ግራጫ ናት።\nኮቴ ጥቁር ነው።\nልብሴ ቀይ ነው።", modelAnswerEn: "My house is white. My car is grey. My coat is black. My dress is red.", checklist: ["Four different colours", "A possessive ending on each noun", "ነው or ናት at the end"], source: "original" }
        ]
      }
    ],
    synthesis: { id: "l03-synth", type: "open", prompt: "Synthesis: write a description of your family in 8 to 10 lines. Give each person's name, relationship to you, job and age. Say where your house is and what colour it is. Use at least one የ + pronoun form and at least one polite title.", modelAnswer: "ቤተሰቤ ትልቅ አይደለም።\nአባቴ አቶ ጌታቸው ነው። ሐኪም ነው። ሥልሳ ዓመቱ ነው።\nእናቴ ወይዘሮ ማርታ ናት። አስተማሪ ናት። ሃምሳ ዓመቷ ነው።\nወንድሜ አበበ ነው። ተማሪ ነው። ሃያ ዓመቱ ነው።\nእኅቴ ሰብለ ናት። ሐኪም ናት።\nየኛ ቤት ዴንቨር ነው። ቤታችን ውኃ ሰማያዊ ነው።\nሠፈራችን ቆንጆ ነው። ትምህርት ቤቴ ቅርብ ነው።\nየኔ መኪና ቀይ ናት።\nቤተሰቤ ደህና ነው፤ እግዚአብሔር ይመስገን።", modelAnswerEn: "My family is not big. My father is Ato Getachew. He is a doctor. He is sixty. My mother is Weyzero Martha. She is a teacher. She is fifty. My brother is Abebe. He is a student. He is twenty. My sister is Seble. She is a doctor. Our house is in Denver. Our house is light blue. Our neighbourhood is beautiful. My school is near. My car is red. My family is well, thank God.", checklist: ["Every family word carries a possessive ending", "ነው for a man and ናት for a woman", "At least one age with ዓመቱ or ዓመቷ", "At least one የ + pronoun form such as የኛ or የኔ", "At least one title: አቶ, ወይዘሮ or ወይዘሪት", "A colour", "Each sentence ends with ።"], source: "original" }
  };

  // ================= TOGETHER =================
  L.sections.together = {
    deck: deckOf("together"),
    writing: { id: "l03-together-w", type: "open", prompt: "Guided writing: a short letter to your Amharic teacher describing your home.\n\n**Plan:** 1. Greeting. 2. Where your house is (ቤቴ … ነው). 3. What colour it is (ቤቴ … ነው). 4. Whether it is near or far from your work or school. 5. Who lives there with you. 6. Closing (ይኸው ነው። አመሰግናለሁ።).", modelAnswer: "ጤና ይስጥልኝ ወይዘሮ ማርታ።\nቤቴ ዴንቨር ኮሎራዶ ነው።\nቤቴ ውኃ ሰማያዊ ነው። በሩ ነጭ ነው።\nሥራዬ ቅርብ ነው፤ ሩቅ አይደለም።\nባለቤቴ እና ልጆቼ በቤቴ ናቸው። ልጆቼ ሁለት ናቸው።\nሠፈሬ በጣም ቆንጆ ነው።\nይኸው ነው። አመሰግናለሁ።", modelAnswerEn: "Hello, Weyzero Martha. My house is in Denver, Colorado. My house is light blue. The door is white. My work is near; it is not far. My spouse and my children are in my house. I have two children. My neighbourhood is very beautiful. That is all. Thank you.", checklist: ["Opened with a greeting and a title", "Said where the house is", "Gave a colour", "Used ቅርብ or ሩቅ", "Named who lives there, with possessive endings", "Closed with ይኸው ነው and አመሰግናለሁ"], source: "original; SI lines 3–9" },
    speaking: { id: "l03-together-s", type: "tutorCard", title: "Family photographs", task: "Speaking preparation for a teacher or friend. Bring three photographs of people in your family, or draw them. For each one say: who it is, their name, their job, their age and one thing about them such as the colour of their house or car. Then answer your partner's questions about the same three people, and finish by asking them five questions about their own family.", phrases: [{ am: "ይህ አባቴ ነው። ይቺ እናቴ ናት።", en: "This is my father. This is my mother." }, { am: "ስሙ … ነው። ስሟ … ናት።", en: "His name is … Her name is …" }, { am: "ሐኪም ነው። አስተማሪ ናት።", en: "He is a doctor. She is a teacher." }, { am: "ሥልሳ ዓመቱ ነው። ሃምሳ ዓመቷ ነው።", en: "He is sixty. She is fifty." }, { am: "ቤቷ መርካቶ ነው።", en: "Her house is in Merkato." }, { am: "መኪናው ቀይ ናት።", en: "His car is red." }, { am: "ቤተሰብህ ስንት ናቸው?", en: "How many are there in your family?" }, { am: "ወንድምህ እና እኅትህ ስንት ናቸው?", en: "How many brothers and sisters do you have?" }], modelAnswers: [{ am: "ይህ አያቴ ነው። ስሙ ጌታቸው ነው። ዘጠና ዓመቱ ነው። ቤቱ መርካቶ ነው።", en: "This is my grandfather. His name is Getachew. He is ninety. His house is in Merkato." }, { am: "ይቺ እኅቴ ናት። ስሟ ሰብለ ናት። ሐኪም ናት። መኪናዋ ነጭ ናት።", en: "This is my sister. Her name is Seble. She is a doctor. Her car is white." }], source: "original" }
  };

  window.LESSONS.push(L);
})();
