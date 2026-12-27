/* Lesson 4 – ትምህርት አራት. Source: PDF pages 7–8 unless stated. See docs/data-format.md. */
window.LESSONS = window.LESSONS || [];
(function () {
  let n = 0;
  function w(am, tr, en, pos, set, section, exAm, exEn, source, extra) {
    n++;
    return Object.assign({ id: "v-l04-" + String(n).padStart(3, "0"), am, tr, en, pos, set, section, example: exAm ? { am: exAm, en: exEn } : undefined, source: source || "PDF L4 p.7", accept: [], acceptTr: [], needsReview: false }, extra || {});
  }
  const V = [
    // ===== vocabulary deck: the house and the kitchen =====
    w("መጽሐፍ መደርደሪያ", "metshaf mederderiya", "bookshelf", "noun", "In the house", "vocabulary", "መጽሐፍ መደርደሪያው ትልቅ ነው።", "The bookshelf is big.", "PDF L4 p.7"),
    w("ቁም ሣጥን", "kum satin", "wardrobe, cupboard", "noun", "In the house", "vocabulary", "ልብሶች በቁም ሣጥን ውስጥ አሉ።", "The clothes are in the wardrobe.", "PDF L4 p.7", { accept: ["ቁም ሳጥን"] }),
    w("መሳቢያ", "mesabiya", "drawer", "noun", "In the house", "vocabulary", "ማንኪያ በመሳቢያ ውስጥ አለ።", "The spoon is in the drawer.", "PDF L4 p.7"),
    w("ብፌ", "bufie", "sideboard, buffet", "noun", "In the house", "vocabulary", "ብርጭቆዎች በብፌ ላይ አሉ።", "The glasses are on the sideboard.", "PDF L4 p.7"),
    w("ጠረጴዛ", "terepieza", "table", "noun", "In the house", "vocabulary", "መጽሐፉ ጠረጴዛ ላይ አለ።", "The book is on the table.", "PDF L4 ሀ.13; ለ.6"),
    w("ወንበር", "wenber", "chair", "noun", "In the house", "vocabulary", "እቢሮ ወንበርና ጠረጴዛ አለ።", "There is a chair and a table in the office.", "PDF L4 ሠ.6; PDF L2 ቀ.14"),
    w("በር", "ber", "door", "noun", "In the house", "vocabulary", "የቤቱ በር ትልቅ ነው?", "Is the door of the house big?", "PDF L4 ለ.2"),
    w("መስኮት", "meskot", "window", "noun", "In the house", "vocabulary", "መስኮቱ ትልቅ ነው።", "The window is big.", "PDF L2 በ.11; PDF L5 ለ.1"),
    w("ግድግዳ", "gidgida", "wall", "noun", "In the house", "vocabulary", "ሥዕሉ በግድግዳ ላይ አለ።", "The picture is on the wall.", "PDF L4 p.7"),
    w("ጣራ", "tara", "roof", "noun", "In the house", "vocabulary", "የቤቱ ጣራ ቀይ ነው።", "The roof of the house is red.", "PDF L4 p.7"),
    w("ኮርኒስ", "kornis", "ceiling", "noun", "In the house", "vocabulary", "ኮርኒሱ ነጭ ነው።", "The ceiling is white.", "PDF L4 p.7", { sourceOriginal: "ከረኒስ", accept: ["ከረኒስ"], note: "The PDF prints ከረኒስ; dictionaries give ኮርኒስ (corrections log C-33)." }),
    w("ወለል", "welel", "floor", "noun", "In the house", "vocabulary", "ወለሉ ንጹሕ ነው።", "The floor is clean.", "PDF L4 p.7"),
    w("ክፍል", "kifil", "room", "noun", "In the house", "vocabulary", "እክፍል ስንት ተማሪዎች አሉ?", "How many students are in the room?", "PDF L4 ሐ.3; PDF L2 ቀ.9"),
    w("ግቢ", "gibi", "compound, yard", "noun", "In the house", "vocabulary", "ግቢው ትልቅ ነው።", "The compound is big.", "PDF L4 p.7"),
    w("አጥር", "atir", "fence", "noun", "In the house", "vocabulary", "በቤቱ ዙሪያ አጥር አለ።", "There is a fence around the house.", "PDF L4 ለ.18; መ.23"),
    w("መጥረጊያ", "metregiya", "broom", "noun", "In the house", "vocabulary", "መጥረጊያው ከበሩ ጀርባ አለ።", "The broom is behind the door.", "PDF L4 p.7"),
    w("መወልወያ", "mewelweya", "mop, cloth for wiping", "noun", "In the house", "vocabulary", "መወልወያው በባልዲ ውስጥ አለ።", "The mop is in the bucket.", "PDF L4 p.7"),
    w("ባልዲ", "baldi", "bucket", "noun", "In the house", "vocabulary", "ባልዲው ከቧንቧ ሥር አለ።", "The bucket is under the tap.", "PDF L4 p.7", { forms: [{ am: "ባሊ", tr: "bali", en: "bucket (the shorter everyday form)" }], accept: ["ባሊ"] }),
    w("ቧንቧ", "buanbua", "tap, pipe", "noun", "In the house", "vocabulary", "ውኃው ከቧንቧ ነው።", "The water is from the tap.", "PDF L4 p.7"),
    w("ሻንጣ", "shanta", "suitcase", "noun", "In the house", "vocabulary", "ሻንጣዎቹ ብዙ ናቸው።", "The suitcases are many.", "PDF L4 p.7; መ.11"),
    w("ሥዕል", "siil", "picture, painting", "noun", "In the house", "vocabulary", "ሥዕሉ ያምራል።", "The painting is beautiful.", "PDF L4 p.7; ለ.13", { accept: ["ስዕል"] }),
    w("ማንኪያ", "mankiya", "spoon", "noun", "In the kitchen", "vocabulary", "ማንኪያና ሹካ በመሳቢያ ውስጥ አሉ።", "The spoon and fork are in the drawer.", "PDF L4 p.7; መ.25"),
    w("ሹካ", "shuka", "fork", "noun", "In the kitchen", "vocabulary", "ሹካው ንጹሕ ነው።", "The fork is clean.", "PDF L4 p.7"),
    w("ሳሕን", "sahin", "plate", "noun", "In the kitchen", "vocabulary", "ሳሕኖቹ ንጹሕ ናቸው።", "The plates are clean.", "PDF L4 p.7; መ.27", { accept: ["ሳህን"] }),
    w("ብርጭቆ", "birchiko", "glass", "noun", "In the kitchen", "vocabulary", "ብርጭቆው በጠረጴዛ ላይ አለ።", "The glass is on the table.", "PDF L4 p.7"),
    w("ስኒ", "sini", "small coffee cup", "noun", "In the kitchen", "vocabulary", "ሦስት ስኒ ቡና።", "Three cups of coffee.", "PDF L4 p.7"),
    w("ጀበና", "jebena", "jebena, the long-necked clay coffee pot", "noun", "In the kitchen", "vocabulary", "ቡናው በጀበና ውስጥ አለ።", "The coffee is in the jebena.", "PDF L4 p.7"),
    w("የሻይ ጀበና", "yeshay jebena", "teapot", "noun", "In the kitchen", "vocabulary", "የሻይ ጀበናው ትንሽ ነው።", "The teapot is small.", "PDF L4 p.7"),
    w("መጥበሻ", "metbesha", "frying pan", "noun", "In the kitchen", "vocabulary", "መጥበሻው በምድጃ ላይ አለ።", "The frying pan is on the stove.", "PDF L4 p.7"),
    w("ብረት ድስት", "biret dist", "metal pot", "noun", "In the kitchen", "vocabulary", "ብረት ድስቱ ትልቅ ነው።", "The metal pot is big.", "PDF L4 p.7", { sourceOriginal: "ብረት ድሰት", accept: ["ብረት ድሰት"], note: "The PDF prints ድሰት once; the next line has the standard ድስት (corrections log C-34)." }),
    w("ሸክላ ድስት", "shekla dist", "clay pot", "noun", "In the kitchen", "vocabulary", "ሸክላ ድስቱ ጥቁር ነው።", "The clay pot is black.", "PDF L4 p.7"),
    w("ጭልፋ", "chilfa", "ladle", "noun", "In the kitchen", "vocabulary", "ጭልፋው በድስቱ ውስጥ አለ።", "The ladle is in the pot.", "PDF L4 p.7"),
    w("ስኳር", "sukuar", "sugar", "noun", "In the kitchen", "vocabulary", "ቡና በስኳር ትፈልጊያለሽ?", "Do you want coffee with sugar?", "PDF L4 p.7; ለ.16"),
    w("ምግብ", "migib", "food", "noun", "In the kitchen", "vocabulary", "ምግቡ በጣም ይጣፍጣል።", "The food is very tasty.", "PDF L4 p.7; ሠ.20"),
    w("ንጹሕ", "nitsuh", "clean", "adj", "In the kitchen", "vocabulary", "ሳሕኖቹ ንጹሕ ናቸው።", "The plates are clean.", "PDF L4 p.7; መ.27", { accept: ["ንጹህ", "ንፁህ"] }),

    // ===== story deck: the new house in Bole =====
    w("ቤተ-መጻሕፍት", "bete-metsahift", "library", "noun", "Around town", "story", "ቤተ-መጻሕፍቱ ቅርብ ነው።", "The library is near.", "PDF L4 p.7; መ.9", { accept: ["ቤተ መጻሕፍት"] }),
    w("ቤተክርስቲያን", "betekiristiyan", "church", "noun", "Around town", "story", "ቤቴ ከቤተክርስቲያኑ ጀርባ ነው።", "My house is behind the church.", "PDF L4 p.7; መ.3", { accept: ["ቤተ ክርስቲያን", "ቤተከርስቲያን"] }),
    w("መስጊድ", "mesgid", "mosque", "noun", "Around town", "story", "በአዲስ አበባ ብዙ መስጊድ አለ።", "There are many mosques in Addis Ababa.", "PDF L4 p.7; መ.21"),
    w("መንገድ", "menged", "road, street", "noun", "Around town", "story", "መንገድ ላይ ብዙ መኪና አለ።", "There are many cars on the road.", "PDF L4 p.7; ሠ.10"),
    w("ተራራ", "terara", "mountain", "noun", "Around town", "story", "ተራራው በጣም ትልቅ ነው።", "The mountain is very big.", "PDF L4 p.7; መ.15"),
    w("ወንዝ", "wenz", "river", "noun", "Around town", "story", "በኢትዮጵያ ብዙ ወንዝ አለ።", "There are many rivers in Ethiopia.", "PDF L4 p.7; መ.16"),
    w("ቢሮ", "biro", "office", "noun", "Around town", "story", "እቢሮ ማን አለ?", "Who is in the office?", "PDF L4 ሠ.6, ሠ.15"),
    w("ዛፍ", "zaf", "tree", "noun", "Around town", "story", "ከዛፉ ሥር ምን አለ?", "What is under the tree?", "PDF L4 ለ.10; PDF L2 ቀ.4"),
    w("አየር", "ayer", "air; weather", "noun", "Around town", "story", "አየሩ እንዴት ነው?", "What is the weather like?", "PDF L4 p.7; ሠ.3"),
    w("ውኃ", "wiha", "water", "noun", "Around town", "story", "ውኃው ቆንጆ ነው።", "The water is beautiful.", "PDF L4 ሀ.1", { accept: ["ውሃ"] }),
    w("አዲስ", "addis", "new", "adj", "Around town", "story", "አዲሱ ቤት ቦሌ ነው።", "The new house is in Bole.", "PDF L4 ሀ.11; ሠ.7"),
    w("ብዙ", "bizu", "many, much", "adj", "Around town", "story", "እቤት ብዙ መጽሐፎች አሉ።", "There are many books in the house.", "PDF L4 ሐ.12; መ.2"),
    w("በቂ", "beki", "enough", "adj", "Around town", "story", "ስኳር በቂ ነው?", "Is there enough sugar?", "PDF L4 p.7; መ.26"),
    w("አጭር", "achir", "short", "adj", "Around town", "story", "መንገዱ አጭር ነው።", "The road is short.", "PDF L4 p.7"),
    w("ረጅም", "rejim", "tall, long", "adj", "Around town", "story", "አለሙ እንደ ሰብለ ረጅም ነው።", "Alemu is as tall as Seble.", "PDF L4 p.7; መ.13"),
    w("ያምራል", "yamral", "it is beautiful, it looks lovely", "verb", "Around town", "story", "አገሩ ያምራል፤ አረንጓዴ ነው።", "The country is beautiful; it is green.", "PDF L4 p.7; ሠ.14"),
    w("ጅማ", "Jimma", "Jimma, a town in south-western Ethiopia", "name", "Around town", "story", "ጅማ አየሩ ይሞቃል።", "In Jimma the weather is warm.", "PDF L4 ሠ.12"),

    // ===== culture deck: the coffee ceremony =====
    w("ቡና", "buna", "coffee", "noun", "The coffee ceremony", "culture", "ቡናው በጀበና ውስጥ አለ።", "The coffee is in the jebena.", "PDF L4 ሠ.8; VB line 222"),
    w("አቦል", "abol", "abol, the first round of the coffee ceremony", "noun", "The coffee ceremony", "culture", "አቦል የመጀመሪያው ነው።", "Abol is the first round.", "SI line 26"),
    w("ቶና", "tona", "tona, the second round", "noun", "The coffee ceremony", "culture", "ቶና ሁለተኛው ነው።", "Tona is the second round.", "SI line 27"),
    w("በረካ", "bereka", "bereka, the third round, the blessing", "noun", "The coffee ceremony", "culture", "በረካ ሦስተኛው ነው።", "Bereka is the third round.", "SI line 28"),
    w("እጣን", "itan", "incense, frankincense", "noun", "The coffee ceremony", "culture", "እጣኑ ጥሩ ነው።", "The incense smells good.", "FSI Vol. 1 (not in the learner's files); see the Sources"),
    w("ሙቀጫ", "mukecha", "mortar, for pounding the roasted beans", "noun", "The coffee ceremony", "culture", "ሙቀጫው ከእንጨት ነው።", "The mortar is made of wood.", "FSI Vol. 1 (not in the learner's files); see the Sources"),
    w("ሻይ", "shay", "tea", "noun", "The coffee ceremony", "culture", "ሻይ ወይስ ቡና?", "Tea or coffee?", "PDF L4 p.7; VB line 219"),
    w("ቁርስ", "kurs", "breakfast", "noun", "The coffee ceremony", "culture", "ቁርስ ምን አለ?", "What is there for breakfast?", "PDF L4 p.7", { sourceOriginal: "ቁረስ", note: "PDF Lesson 7 ለ.3 prints ቁረስ once; ቁርስ is the spelling used here and in Lesson 4 (corrections log C-58)." }),
    w("ምሳ", "misa", "lunch", "noun", "The coffee ceremony", "culture", "ምሳ ምን አለ?", "What is there for lunch?", "PDF L4 p.7"),
    w("መክሰስ", "mekses", "a snack between meals", "noun", "The coffee ceremony", "culture", "መክሰስ በቂ ነው።", "A snack is enough.", "PDF L4 p.7"),
    w("እራት", "irat", "dinner, supper", "noun", "The coffee ceremony", "culture", "ለእራት ምን አለ?", "What is there for dinner?", "PDF L4 p.7; ሠ.8"),
    w("ወግ", "weg", "custom, tradition; conversation", "noun", "The coffee ceremony", "culture", "የቡና ወግ ረጅም ነው።", "The coffee custom takes a long time.", "FSI Vol. 1 (not in the learner's files)"),
    w("እንግዳ", "ingida", "guest", "noun", "The coffee ceremony", "culture", "እንግዳው መጣ።", "The guest arrived.", "PDF L6 ሠ.26, ሠ.33"),

    // ===== grammar deck: where things are =====
    w("አለ", "ale", "there is; he is present", "verb", "Where things are", "grammar", "ነገ ሥራ አለ።", "There is work tomorrow.", "PDF L4 p.7; ሠ.1"),
    w("የለም", "yellem", "there is not; he is not present", "verb", "Where things are", "grammar", "ዓርብ ገበያ የለም።", "There is no market on Friday.", "PDF L4 p.7; ሠ.9"),
    w("እዚህ", "izih", "here", "adv", "Where things are", "grammar", "ቤቴ ከዚህ ሩቅ ነው።", "My house is far from here.", "PDF L4 p.7; ሠ.13"),
    w("እዚያ", "iziya", "there", "adv", "Where things are", "grammar", "መጽሐፉ እዚያ አለ።", "The book is there.", "PDF L4 p.7"),
    w("ይህ", "yih", "this (about a man or a thing)", "pron", "Where things are", "grammar", "ይህ መጽሐፍ ለአንቺ ነው።", "This book is for you.", "PDF L4 p.7; መ.4", { forms: [{ am: "ይቺ", tr: "yichi", en: "this (about a woman)" }], accept: ["ይሄ", "ይቺ"] }),
    w("ያ", "ya", "that (about a man or a thing)", "pron", "Where things are", "grammar", "ያ ቤት የኔ ነው።", "That house is mine.", "PDF L4 p.7; መ.6", { forms: [{ am: "ያቺ", tr: "yachi", en: "that (about a woman)" }], accept: ["ያቺ"] }),
    w("እነዚህ", "inezih", "these", "pron", "Where things are", "grammar", "እነዚህ ተማሪዎች ናቸው።", "These are students.", "PDF L4 p.7", { sourceOriginal: "እንዚህ", note: "Self introduction.docx prints እንዚህ once; the PDF has እነዚህ (corrections log C-15)." }),
    w("እነዚያ", "ineziya", "those", "pron", "Where things are", "grammar", "እነዚያ ተማሪዎች እኅቶቹ ናቸው።", "Those students are his sisters.", "PDF L4 p.7; መ.22"),
    w("ለ", "le", "for, to (a person)", "prep", "Where things are", "grammar", "ይህ መጽሐፍ ለአንቺ ነው።", "This book is for you.", "PDF L4 p.7; መ.4"),
    w("በ", "be", "in, at, by, with", "prep", "Where things are", "grammar", "በቤቱ ዙሪያ አጥር አለ።", "There is a fence around the house.", "PDF L4 p.7; መ.23"),
    w("ከ", "ke", "from; than", "prep", "Where things are", "grammar", "ቤቴ ከዚህ ሩቅ ነው።", "My house is far from here.", "PDF L4 p.7; ሠ.13"),
    w("ወደ", "wede", "to, toward (a place)", "prep", "Where things are", "grammar", "ወደ ቤት።", "Homeward.", "PDF L4 p.7"),
    w("ስለ", "sile", "about, concerning", "prep", "Where things are", "grammar", "ስለ ኢትዮጵያ።", "About Ethiopia.", "PDF L4 p.7; PDF L5 ሠ.12"),
    w("እንደ", "inde", "like, as", "prep", "Where things are", "grammar", "አለሙ እንደ ሰብለ ረጅም ነው።", "Alemu is as tall as Seble.", "PDF L4 p.7; መ.13"),
    w("ያለ", "yale", "without", "prep", "Where things are", "grammar", "ቡና ያለስኳር ትፈልጊያለሽ?", "Do you want coffee without sugar?", "PDF L4 p.7; ለ.16"),
    w("ላይ", "lay", "on, on top of", "prep", "Where things are", "grammar", "መጽሐፉ ጠረጴዛ ላይ አለ።", "The book is on the table.", "PDF L4 p.7; ሀ.13"),
    w("ውስጥ", "wist", "inside, in", "prep", "Where things are", "grammar", "በሻንጣው ውስጥ ልብስ አለ።", "There are clothes in the suitcase.", "PDF L4 p.7; መ.17"),
    w("ሥር", "sir", "under, beneath", "prep", "Where things are", "grammar", "ከዛፉ ሥር ምን አለ?", "What is under the tree?", "PDF L4 p.7; ለ.10", { accept: ["ስር"] }),
    w("ላይኛው", "layignaw", "the upper one", "adj", "Where things are", "grammar", "ላይኛው መደርደሪያ።", "The upper shelf.", "FSI Vol. 1 (not in the learner's files)"),
    w("በላይ", "belay", "above, over", "prep", "Where things are", "grammar", "ከጠረጴዛው በላይ ሥዕል አለ።", "There is a picture above the table.", "PDF L4 p.7"),
    w("በታች", "betach", "below, under", "prep", "Where things are", "grammar", "ከቤታችሁ በታች አጥር አለ?", "Is there a fence below your house?", "PDF L4 p.7; ለ.19"),
    w("አጠገብ", "ategeb", "next to, beside", "prep", "Where things are", "grammar", "ከቤተክርስቲያኑ አጠገብ።", "Next to the church.", "PDF L4 p.7; PDF L5 ሐ.13"),
    w("ጀርባ", "jerba", "behind", "prep", "Where things are", "grammar", "ከትምህርት ቤቱ ጀርባ ምን አለ?", "What is behind the school?", "PDF L4 p.7; ለ.20"),
    w("ፊትለፊት", "fitlefit", "opposite, facing", "prep", "Where things are", "grammar", "ከቤትሽ ፊትለፊት ምን አለ?", "What is opposite your house?", "PDF L4 p.7; ለ.5"),
    w("ዙሪያ", "zuriya", "around", "prep", "Where things are", "grammar", "በቤቱ ዙሪያ አጥር አለ።", "There is a fence around the house.", "PDF L4 p.7; ለ.18"),
    w("መካከል", "mekakel", "between, among", "prep", "Where things are", "grammar", "በቤቴና በቤትሽ መካከል ዛፍ አለ።", "There is a tree between my house and yours.", "PDF L4 p.7"),
    w("ጎን", "gon", "side, beside", "prep", "Where things are", "grammar", "ከቤቱ ጎን ግቢ አለ።", "There is a compound beside the house.", "PDF L4 p.7"),
    w("ጋር", "gar", "with (a person)", "prep", "Where things are", "grammar", "ከማርታ ጋር።", "With Martha.", "PDF L4 p.7; PDF L6 ሠ.22"),
    w("በኩል", "bekul", "by way of, on the side of", "prep", "Where things are", "grammar", "በዚህ በኩል።", "This way.", "PDF L4 p.7"),
    w("በፊት", "befit", "before", "prep", "Where things are", "grammar", "ከቁርስ በፊት።", "Before breakfast.", "PDF L4 p.7; PDF L6 ለ.16"),
    w("በኋላ", "behuala", "after", "prep", "Where things are", "grammar", "ከምሳ በኋላ።", "After lunch.", "PDF L4 p.7; PDF L6 ለ.11"),
    w("ውጭ", "wich", "outside", "prep", "Where things are", "grammar", "ከአዲስ አበባ ውጭ።", "Outside Addis Ababa.", "PDF L4 p.7; PDF L6 ሠ.15"),

    // ===== together deck: the weather and describing =====
    w("ይሞቃል", "yimokal", "it is hot, it is warm", "verb", "Weather and describing", "together", "ጅማ አየሩ ይሞቃል።", "In Jimma the weather is warm.", "PDF L4 p.7; ሠ.12"),
    w("ይቀዘቅዛል", "yikezekizal", "it is cold", "verb", "Weather and describing", "together", "አየሩ ይቀዘቅዛል።", "The weather is cold.", "PDF L4 p.7; ሠ.12"),
    w("ይበርዳል", "yiberdal", "it is cold (the other everyday word)", "verb", "Weather and describing", "together", "ሌሊት ይበርዳል።", "It is cold at night.", "PDF L4 p.7"),
    w("ቀዝቃዛ", "kezkaza", "cold (as an adjective)", "adj", "Weather and describing", "together", "አየሩ ቀዝቃዛ ነው።", "The weather is cold.", "PDF L4 ሠ.3"),
    w("ይጣፍጣል", "yitafital", "it is tasty, it tastes good", "verb", "Weather and describing", "together", "ምግቡ በጣም ይጣፍጣል።", "The food is very tasty.", "PDF L4 p.7; ሠ.20"),
    w("ለምለም", "lemlem", "lush green", "adj", "Weather and describing", "together", "አገሩ ለምለም ነው።", "The country is lush and green.", "PDF L4 ሀ.3"),
    w("ከባድ", "kebad", "heavy, difficult", "adj", "Weather and describing", "together", "ትምህርቱ ትንሽ ከባድ ነው።", "The lesson is a little difficult.", "PDF L4 ሠ.17"),
    w("ቀላል", "kelal", "light, easy", "adj", "Weather and describing", "together", "ሥራው ቀላል ነው።", "The work is easy.", "PDF L4 ለ.14"),
    w("ጎበዝ", "gobez", "clever, able", "adj", "Weather and describing", "together", "ተማሪዋ ጎበዝ ነች?", "Is the student clever?", "PDF L4 ለ.8"),
    w("ታዲያስ", "tadiyas", "so? what's new?", "expr", "Weather and describing", "together", "ታዲያስ! ደህና ነሽ?", "So, what's new! Are you well?", "PDF L4 ሐ.17"),
    w("ጠፋህ", "teffah", "where have you been? (to a man)", "expr", "Weather and describing", "together", "ጠፋህ! ደህና ነህ?", "Where have you been! Are you well?", "PDF L4 ሐ.16", { forms: [{ am: "ጠፋሽ", tr: "teffash", en: "where have you been? (to a woman)" }], accept: ["ጠፋሽ"] })
  ];
  const id = am => { const v = V.find(x => x.am === am); if (!v) throw new Error("no vocab " + am); return v.id; };
  const ids = (...ams) => ams.map(id);
  const deckOf = s => V.filter(v => v.section === s).map(v => v.id);

  const L = {
    id: "lesson04", number: 4, titleAm: "ትምህርት አራት", titleEn: "Lesson 4", subtitleEn: "The house, where things are, and the weather",
    theme: { en: "Daily life and nature: the house and the weather", am: "ቤት እና አየር" },
    sectionThemes: {
      vocabulary: { en: "The house and the kitchen", am: "ቤት እና ወጥ ቤት" },
      story: { en: "Shifin's new house in Bole", am: "የሽፍን አዲስ ቤት" },
      culture: { en: "The coffee ceremony", am: "የቡና ሥነ ሥርዓት" },
      grammar: { en: "Where things are", am: "የት እንዳለ" },
      together: { en: "The weather and describing", am: "አየር እና መግለጫ" }
    },
    goals: [
      { am: "የቤት ዕቃዎችን መጥራት እችላለሁ።", en: "I can name the things in a house and a kitchen." },
      { am: "አንድ ነገር የት እንዳለ መናገር እችላለሁ።", en: "I can say where something is, using the place words." },
      { am: "አለ እና የለም መጠቀም እችላለሁ።", en: "I can say what there is and what there is not." },
      { am: "ስለ አየር መናገር እችላለሁ።", en: "I can talk about the weather." },
      { am: "ሁለት ነገሮችን ማወዳደር እችላለሁ።", en: "I can compare two things." }
    ],
    warmup: [
      { am: "ቤትሽ ስንት ክፍል አለው?", en: "How many rooms does your house have?" },
      { am: "ዛሬ አየሩ እንዴት ነው?", en: "What is the weather like today?" },
      { am: "በጠረጴዛሽ ላይ ምን አለ?", en: "What is on your table?" }
    ],
    vocab: V,
    // Words used in this lesson that are not Lesson 4 vocabulary. See the note in content/lesson01.js.
    allowWords: ["ይሻላል", 
      // definite forms produced by the rule this lesson teaches
      "ውኃው", "ውሃው", "ልብሱ", "ልብሶቹ", "አገሩ", "ሥራው", "ሐኪሙ", "ሐኪሟ", "ቤቱ", "ቤቷ", "ቤቶቹ", "መጽሐፉ", "መጽሐፎቹ",
      "አስተማሪው", "አስተማሪዎቹ", "ምግቡ", "ትምህርት", "ትምህርቱ", "ትምህርት ቤቱ", "መኪናው", "መኪናዋ", "ተማሪዋ", "ተማሪዎቹ",
      "ጠረጴዛው", "ወንበሩ", "በሩ", "መስኮቱ", "ግድግዳው", "ጣራው", "ኮርኒሱ", "ወለሉ", "ግቢው", "አጥሩ", "ሥዕሉ", "ሳሕኖቹ",
      "ሹካው", "ብርጭቆው", "ጀበናው", "ድስቱ", "ጭልፋው", "ባልዲው", "መጥረጊያው", "መወልወያው", "መደርደሪያው", "ሻንጣው", "ሻንጣዎቹ",
      "አየሩ", "ቡናው", "እጣኑ", "ሙቀጫው", "መንገዱ", "ተራራው", "ወንዙ", "ዛፉ", "ቢሮው", "ክፍሉ", "እንግዳው", "ስኳሩ",
      "አዲሱ", "ትልቁ", "ትንሹ", "ጥሩው", "ንጹሑ", "ቀዩ", "የቤቱ", "የሻይ", "ሁለተኛው", "ሦስተኛው", "የመጀመሪያው",
      // the spoken short form እ- for በ-, which the PDF uses constantly
      "እቤት", "እገበያ", "እክፍል", "እቢሮ", "እጠረጴዛ", "እምን", "እንጨት",
      // place phrases built from the frames this lesson teaches
      "ከዚህ", "ከዛፉ", "ከቤቱ", "ከቤትሽ", "ከቤታችሁ", "ከቤተክርስቲያኑ", "ከትምህርት", "ከጠረጴዛው", "ከቧንቧ", "ከበሩ", "ከምሳ", "ከቁርስ",
      "በቤቱ", "በቤቴና", "በቤትሽ", "በጠረጴዛ", "በመሳቢያ", "በቁም", "በብፌ", "በግድግዳ", "በሻንጣው", "በድስቱ", "በባልዲ", "በምድጃ",
      "በዚህ", "በአዲስ", "በኢትዮጵያ", "በጀበና", "በስኳር", "ያለስኳር", "ለአንቺ", "ለእራት", "ወደ", "ምድጃ",
      // words from later lessons that appear in an example or a quoted exercise
      "ትፈልጊያለሽ", "አሉ", "አለው", "እንዳለ", "መጣ", "ዕቃዎችን", "ነገሮችን", "ማወዳደር", "መግለጫ", "ወጥ ቤት", "ሥነ", "ሥርዓት",
      "ይበልጣል", "የበለጠ", "ሁሉ", "ከሁሉ", "ሰዎች", "ሁለት", "ረጅሙ",
      // the culture reading on the coffee ceremony
      "ሴት", "አንዲት", "ትጠብሳለች", "ትወቅጣለች", "ታፈላለች", "ሰዓታት", "ሁለተኛ", "ሦስተኛ", "ሰላም", "ወሬ", "ሣር", "ፍንዳሻ", "ቆሎ",
      "ከዚያ", "ታዋቂ", "ቃል", "ከዚህ",
      // grammar-point titles and bare forms quoted inside the explanations
      "የተወሰነ", "አመልካች", "መስተዋድድ", "ማወዳደር", "መጥራት", "የሚገልጽ", "ንግግር",
      "አለሁ", "አለህ", "አለሽ", "አለች", "አለን", "አላችሁ", "አሉ",
      "የለሁም", "የለህም", "የለሽም", "የለችም", "የለንም", "የላችሁም", "የሉም",
      "እንደኔ", "እንደሱ", "እንደሷ", "የኔ", "የኛ", "ከቤቴ", "ከያ",
      // possessive forms of this lesson's nouns, from Lesson 3's rule
      "መጽሐፎቼ", "ሳሕኖቼ", "ብርጭቆዎቼ", "ልብሶቼ", "ልብሶችሽስ", "ጀበናዬ", "ድስቴ", "ክፍሌ", "ቤቴ", "ቤትሽ", "ቤቷ", "ቤታችሁ",
      "ቁልፉ", "ገበያው", "ቅዳሜና", "እሑድስ", "ሥዕሎቹ", "ስኒዎቹ", "መጽሐፎቹ", "ሻንጣዎቹ",
      // the remaining preposition frames from the PDF list, shown in the grammar table
      "በስተፊት", "ከበስተፊት", "ከፊት", "በስተኋላ", "ከበስተኋላ", "ከኋላ", "የተነሣ", "በየተነሣ", "ምክንያት", "በምክንያት", "ዝናብ", "በዝናቡ"
    ],
    sections: {}
  };

  // ================= VOCABULARY =================
  L.sections.vocabulary = {
    deck: deckOf("vocabulary"),
    practice: [
      { id: "l04-vocab-p1", type: "oddOneOut", prompt: "Three of these you eat with. Which one do you not?", options: ["ማንኪያ", "ሹካ", "ሳሕን", "መጥረጊያ"], answer: 3, explanation: "መጥረጊያ is a broom. The other three are at the table.", source: "original" },
      { id: "l04-vocab-p2", type: "oddOneOut", prompt: "Which one is not part of the building itself?", options: ["ግድግዳ", "ጣራ", "ወለል", "ብርጭቆ"], answer: 3, explanation: "ብርጭቆ is a glass. Wall, roof and floor are parts of the house.", source: "original" },
      { id: "l04-vocab-p3", type: "oddOneOut", prompt: "Three of these hold something. Which one does not?", options: ["ቁም ሣጥን", "መሳቢያ", "ባልዲ", "ኮርኒስ"], answer: 3, explanation: "ኮርኒስ is the ceiling. A wardrobe, a drawer and a bucket all hold things.", source: "original" },
      { id: "l04-vocab-p4", type: "matching", prompt: "Match the Amharic word with its English meaning.", pairs: [{ left: "ጀበና", right: "clay coffee pot" }, { left: "ስኒ", right: "small coffee cup" }, { left: "መጥበሻ", right: "frying pan" }, { left: "ጭልፋ", right: "ladle" }, { left: "ሳሕን", right: "plate" }, { left: "ብርጭቆ", right: "glass" }, { left: "ስኳር", right: "sugar" }, { left: "ቧንቧ", right: "tap" }], explanation: "The ጀበና and the ስኒ are the two vessels of the coffee ceremony, which you meet again in the Culture section.", source: "PDF L4 p.7" },
      { id: "l04-vocab-p5", type: "matching", prompt: "Match each room or place with what you expect to find there.", pairs: [{ left: "ወጥ ቤት", right: "ድስትና መጥበሻ" }, { left: "ቁም ሣጥን", right: "ልብስ" }, { left: "መጽሐፍ መደርደሪያ", right: "መጽሐፎች" }, { left: "ግቢ", right: "ዛፍና አጥር" }, { left: "ጠረጴዛ", right: "ሳሕንና ማንኪያ" }, { left: "ቤተ-መጻሕፍት", right: "ብዙ መጽሐፍ" }], explanation: "ወጥ ቤት is a modern kitchen, with a stove. A traditional kitchen with an open fire, usually where injera is baked, is ማድ ቤት.", source: "original (words from PDF L4 p.7)" },
      { id: "l04-vocab-p6", type: "fillDialogue", prompt: "Complete the conversation in the new kitchen.", lines: [{ speaker: "ማርታ", text: "ሽፍን፣ ___ የት አለ? ቡና እፈልጋለሁ።" }, { speaker: "ሽፍን", text: "___ በመሳቢያ ውስጥ አለ።" }, { speaker: "ማርታ", text: "እሺ። ___ ና ስኳር በቂ ናቸው?" }, { speaker: "ሽፍን", text: "አዎ፤ ___ በቂ ነው። ___ በብፌ ላይ አሉ።" }], bank: ["ጀበናው", "ጀበናው", "ስኒ", "ስኳሩ", "ስኒዎቹ"], answer: ["ጀበናው", "ጀበናው", "ስኒ", "ስኳሩ", "ስኒዎቹ"], explanation: "Each noun takes the definite ending -ው / -ኡ because both speakers know which one is meant.", source: "original (patterns from PDF L4 ሐ, ሠ)" },
      { id: "l04-vocab-p7", type: "fillBlanks", prompt: "Fill in the kitchen word that fits.", text: "ቡና በ___ ውስጥ አለ። · ወጥ በ___ ውስጥ አለ። · ውኃ በ___ ውስጥ አለ።", bank: ["ጀበና", "ድስት", "ባልዲ"], answer: ["ጀበና", "ድስት", "ባልዲ"], explanation: "Coffee goes in the jebena, stew in the pot, water in the bucket.", source: "original" },
      { id: "l04-vocab-p8", type: "type", mode: "en", prompt: "What is a ጀበና, and what is it for?", answer: "a clay coffee pot", accept: ["clay coffee pot", "coffee pot", "a long-necked clay pot for brewing coffee", "pot for coffee", "the coffee pot"], explanation: "The long-necked clay pot the coffee is brewed and poured from.", source: "PDF L4 p.7" },
      { id: "l04-vocab-p9", type: "type", prompt: "Write in Amharic: “the plates are clean” (PDF exercise መ.27).", answer: "ሳሕኖቹ ንጹሕ ናቸው።", accept: ["ሳህኖቹ ንጹሕ ናቸው።", "ሳሕኖቹ ንጹሕ ናቸው", "ሳሕኖቹ ንጹህ ናቸው።"], answerTr: "sahinochu nitsuh nachew", explanation: "Plural ሳሕኖች plus the definite -ቹ, then ናቸው.", source: "PDF L4 መ.27" },
      { id: "l04-vocab-p10", type: "type", prompt: "Write in Amharic: “there is a fence around the house” (PDF exercise መ.23).", answer: "በቤቱ ዙሪያ አጥር አለ።", accept: ["በቤቱ ዙሪያ አጥር አለ", "በቤቱ ዙሪያ አጥር አለ።"], answerTr: "bebietu zuriya atir ale", explanation: "በ … ዙሪያ frames “around”, and አለ says “there is”.", source: "PDF L4 መ.23; ለ.18" },
      { id: "l04-vocab-p11", type: "open", prompt: "List six things in your own kitchen, in Amharic, and say one thing about each.", modelAnswer: "ጀበናዬ ጥቁር ነው።\nሳሕኖቼ ነጭ ናቸው።\nማንኪያና ሹካ በመሳቢያ ውስጥ አሉ።\nብርጭቆዎቼ በብፌ ላይ አሉ።\nድስቴ ትልቅ ነው።\nስኳር በቂ ነው።", modelAnswerEn: "My jebena is black. My plates are white. The spoons and forks are in the drawer. My glasses are on the sideboard. My pot is big. There is enough sugar.", checklist: ["Six different kitchen words", "At least one colour", "At least one place word such as ውስጥ or ላይ", "አለ or ናቸው at the end"], source: "original" }
    ],
    communication: [
      { id: "l04-vocab-c1", type: "rolePlay", prompt: "Role-play: ማርታ is helping you unpack in the new house and keeps asking where things go.", partnerName: "ማርታ", meName: "ሽፍን", start: "start",
        nodes: {
          start: { partner: "ሽፍን፣ መጽሐፎቹ የት ናቸው?", partnerEn: "Shifin, where are the books?", choices: [{ text: "መጽሐፎቹ በሻንጣው ውስጥ አሉ።", en: "The books are in the suitcase.", next: "n1" }, { text: "መጽሐፎቹ ጠረጴዛ ላይ አሉ።", en: "The books are on the table.", next: "n1" }] },
          n1: { partner: "እሺ። መጽሐፍ መደርደሪያው የት ነው?", partnerEn: "All right. Where is the bookshelf?", choices: [{ text: "ከግድግዳው አጠገብ ነው።", en: "It is next to the wall.", next: "n2" }, { text: "ከበሩ ጀርባ ነው።", en: "It is behind the door.", next: "n2" }] },
          n2: { partner: "ጥሩ። ልብሶችሽስ? ቁም ሣጥን አለ?", partnerEn: "Good. And your clothes? Is there a wardrobe?", choices: [{ text: "አዎ፤ ቁም ሣጥን አለ። ልብሶቼ በቁም ሣጥን ውስጥ አሉ።", en: "Yes, there is a wardrobe. My clothes are in it.", next: "n3" }, { text: "አይ፤ ቁም ሣጥን የለም። ልብሶቼ በሻንጣው ውስጥ አሉ።", en: "No, there is no wardrobe. My clothes are in the suitcase.", next: "n3" }] },
          n3: { partner: "ቡና እንፈልጋለን! ጀበናው የት አለ?", partnerEn: "We need coffee! Where is the jebena?", typed: true, model: "ጀበናው በመሳቢያ ውስጥ አለ።", next: "n4" },
          n4: { partner: "አየሩ እንዴት ነው? ይሞቃል ወይስ ይቀዘቅዛል?", partnerEn: "What is the weather like? Is it warm or cold?", typed: true, model: "አየሩ ይቀዘቅዛል።", next: "end" },
          end: { partner: "እሺ። ቤትሽ ቆንጆ ነው! እንኳን ደህና መጣሽ።", partnerEn: "All right. Your house is lovely! Welcome.", end: true, note: "Run it again and take the other branch." }
        }, source: "original (patterns from PDF L4 ለ, ሠ)" },
      { id: "l04-vocab-c2", type: "open", prompt: "Write-it: describe the room you are sitting in. Say what is in it and where each thing is. Six sentences.", modelAnswer: "ይህ ክፍሌ ነው።\nጠረጴዛ እና ሁለት ወንበር አለ።\nመጽሐፎቼ በመደርደሪያው ላይ አሉ።\nሥዕል በግድግዳ ላይ አለ።\nከመስኮቱ አጠገብ ትልቅ ዛፍ አለ።\nክፍሉ ንጹሕ ነው፤ ትልቅ አይደለም።", modelAnswerEn: "This is my room. There is a table and two chairs. My books are on the shelf. There is a picture on the wall. There is a big tree next to the window. The room is clean; it is not big.", checklist: ["Used አለ or አሉ at least twice", "Used at least two place words such as ላይ, ውስጥ, አጠገብ", "Used a definite ending on at least one noun", "Ended each sentence with ።"], source: "PDF L4 ለ, ሠ" },
      { id: "l04-vocab-c3", type: "tutorCard", title: "Tour of the house", task: "With a teacher or friend: walk through your home, or a plan of it drawn on paper, one room at a time. In each room name three things and say where each one is. Then let your partner ask you eight “ምን አለ?” and “የት አለ?” questions about the same rooms.", phrases: [{ am: "ይህ ክፍል ነው።", en: "This is a room." }, { am: "በዚህ ክፍል ውስጥ ምን አለ?", en: "What is in this room?" }, { am: "… ጠረጴዛ ላይ አለ።", en: "… is on the table." }, { am: "… በመሳቢያ ውስጥ አለ።", en: "… is in the drawer." }, { am: "… ከበሩ አጠገብ ነው።", en: "… is next to the door." }, { am: "… ከግድግዳው ፊትለፊት ነው።", en: "… is opposite the wall." }, { am: "ቁም ሣጥን አለ?", en: "Is there a wardrobe?" }, { am: "አይ፤ የለም።", en: "No, there is not." }], modelAnswers: [{ am: "በወጥ ቤት ውስጥ ጀበና፣ ድስት እና መጥበሻ አለ። ጀበናው ከድስቱ አጠገብ ነው።", en: "In the kitchen there is a jebena, a pot and a frying pan. The jebena is next to the pot." }, { am: "በክፍሌ ውስጥ ጠረጴዛ አለ። መጽሐፎቼ ጠረጴዛ ላይ አሉ።", en: "There is a table in my room. My books are on the table." }], source: "original" }
    ],
    canDo: { id: "l04-vocab-cando", type: "canDo", source: "original", statement: { am: "የቤት ዕቃዎችን መጥራት እችላለሁ።", en: "I can name the things in a house and a kitchen." }, task: { type: "type", prompt: "Prove it: write “The book is on the table” in Amharic (PDF exercise መ.1).", answer: "መጽሐፉ ጠረጴዛ ላይ አለ።", accept: ["መጽሐፉ ጠረጴዛ ላይ አለ", "መጽሐፉ በጠረጴዛ ላይ አለ።", "መጽሐፉ ጠረጴዛው ላይ አለ።"], answerTr: "metshafu terepieza lay ale", explanation: "Definite መጽሐፉ, then the place with ላይ, then አለ.", source: "PDF L4 መ.1" } }
  };

  // ================= STORY =================
  L.sections.story = {
    deck: deckOf("story"),
    episode: {
      title: { am: "የሽፍን አዲስ ቤት", en: "Shifin's new house" },
      previously: "Shifin has settled in Addis Ababa. Martha, who teaches her Amharic, turned out to be the sister of her friend Abebe, and their father Ato Getachew is a doctor in Bole. Now Shifin is moving into a house of her own.",
      cast: ["ሽፍን", "ማርታ", "አበበ"],
      lines: [
        { speaker: "", am: "ዛሬ እሑድ ነው። ሽፍን አዲስ ቤት አላት። አዲሱ ቤት ቦሌ ነው። ማርታና አበበ በቤቱ ውስጥ ናቸው።", en: "Today is Sunday. Shifin has a new house. The new house is in Bole. Martha and Abebe are in the house." },
        { speaker: "ማርታ", am: "ሽፍን፣ ቤትሽ በጣም ቆንጆ ነው! ስንት ክፍል አለ?", en: "Shifin, your house is very beautiful! How many rooms are there?" },
        { speaker: "ሽፍን", am: "ሦስት ክፍል አለ። ወጥ ቤትም አለ። ግቢውም ትልቅ ነው።", en: "There are three rooms. There is a kitchen too. The compound is big too." },
        { speaker: "አበበ", am: "በግቢው ውስጥ ምን አለ?", en: "What is in the compound?" },
        { speaker: "ሽፍን", am: "ሁለት ዛፍ አለ። በቤቱ ዙሪያ አጥር አለ።", en: "There are two trees. There is a fence around the house." },
        { speaker: "ማርታ", am: "ከቤትሽ ፊትለፊት ምን አለ?", en: "What is opposite your house?" },
        { speaker: "ሽፍን", am: "ከቤቴ ፊትለፊት ቤተክርስቲያን አለ። ከቤቴ ጀርባ ትንሽ መንገድ አለ።", en: "Opposite my house there is a church. Behind my house there is a small road." },
        { speaker: "አበበ", am: "ቤተ-መጻሕፍት ቅርብ ነው?", en: "Is the library near?" },
        { speaker: "ሽፍን", am: "አዎ፤ ቅርብ ነው። ከቤተክርስቲያኑ አጠገብ ነው። ገበያም ቅርብ ነው።", en: "Yes, it is near. It is next to the church. The market is near too." },
        { speaker: "", am: "አሁን በክፍሉ ውስጥ ናቸው። ሻንጣዎቹ ብዙ ናቸው።", en: "Now they are in the room. The suitcases are many." },
        { speaker: "ማርታ", am: "በሻንጣው ውስጥ ምን አለ?", en: "What is in the suitcase?" },
        { speaker: "ሽፍን", am: "በሻንጣው ውስጥ ልብስ አለ። በዚያ ሻንጣ ውስጥ መጽሐፍ አለ።", en: "There are clothes in this suitcase. There are books in that suitcase." },
        { speaker: "አበበ", am: "መጽሐፎቹ ብዙ ናቸው! የመጽሐፍ መደርደሪያው የት ነው?", en: "The books are many! Where is the bookshelf?" },
        { speaker: "ሽፍን", am: "መደርደሪያው ከግድግዳው አጠገብ ነው። ከመስኮቱ ሥር ነው።", en: "The shelf is next to the wall. It is under the window." },
        { speaker: "ማርታ", am: "ጥሩ። ሥዕል አለሽ? ግድግዳው ባዶ ነው።", en: "Good. Do you have a picture? The wall is empty." },
        { speaker: "ሽፍን", am: "አዎ፤ ሁለት ሥዕል አለ። ሥዕሎቹ ያምራሉ።", en: "Yes, there are two pictures. The pictures are beautiful." },
        { speaker: "", am: "ወጥ ቤቱ ትንሽ ነው፤ ግን ንጹሕ ነው። በመሳቢያ ውስጥ ማንኪያና ሹካ አለ።", en: "The kitchen is small, but it is clean. There are spoons and forks in the drawer." },
        { speaker: "አበበ", am: "ጀበና አለ? ቡና እንፈልጋለን!", en: "Is there a jebena? We want coffee!" },
        { speaker: "ሽፍን", am: "አዎ፤ ጀበና አለ። በብፌ ላይ አለ። ስኒዎቹም አሉ።", en: "Yes, there is a jebena. It is on the sideboard. The cups are there too." },
        { speaker: "ማርታ", am: "ስኳር አለ?", en: "Is there sugar?" },
        { speaker: "ሽፍን", am: "ስኳር የለም። ይቅርታ! ቡና ያለስኳር ትፈልጊያለሽ?", en: "There is no sugar. Sorry! Do you want coffee without sugar?" },
        { speaker: "ማርታ", am: "ምንም አይደለም። ቡና ያለስኳር ጥሩ ነው።", en: "It is nothing. Coffee without sugar is fine." },
        { speaker: "", am: "አበበ ከቧንቧ ውኃ አለ። ውኃው ንጹሕ ነው። ጀበናው በምድጃ ላይ አለ።", en: "Abebe takes water from the tap. The water is clean. The jebena is on the stove." },
        { speaker: "አበበ", am: "አየሩ እንዴት ነው? ይሞቃል ወይስ ይቀዘቅዛል?", en: "What is the weather like? Is it warm or cold?" },
        { speaker: "ሽፍን", am: "ዛሬ አየሩ ቀዝቃዛ ነው። ማታ ይበርዳል።", en: "Today the weather is cold. In the evening it gets cold." },
        { speaker: "ማርታ", am: "አዎ። አዲስ አበባ ተራራ ላይ ነው። ጅማ ግን ይሞቃል።", en: "Yes. Addis Ababa is up on a mountain. In Jimma, though, it is warm." },
        { speaker: "ሽፍን", am: "አዲስ አበባ እንደ ዴንቨር ነው። ዴንቨርም ተራራ ላይ ነው።", en: "Addis Ababa is like Denver. Denver is on a mountain too." },
        { speaker: "አበበ", am: "ቡናው ዝግጁ ነው! አቦል!", en: "The coffee is ready! Abol!" },
        { speaker: "ማርታ", am: "በጣም ይጣፍጣል። ቤትሽ ከኔ ቤት ይበልጣል!", en: "It is very tasty. Your house is better than mine!" },
        { speaker: "ሽፍን", am: "አይ! ቤትሽ ቆንጆ ነው። ቤቴ እንደ ቤትሽ ነው።", en: "No! Your house is lovely. My house is like yours." },
        { speaker: "ማርታ", am: "ሽፍን፣ ነገ ሥራ አለ?", en: "Shifin, is there work tomorrow?" },
        { speaker: "ሽፍን", am: "አዎ፤ ነገ ሥራ አለ። ሰኞ ነው። ከሰዓት በኋላ ትምህርት አለ።", en: "Yes, there is work tomorrow. It is Monday. In the afternoon there is class." },
        { speaker: "አበበ", am: "ቅዳሜና እሑድስ? ትምህርት አለ?", en: "And Saturday and Sunday? Is there class?" },
        { speaker: "ማርታ", am: "አይ፤ ቅዳሜና እሑድ ትምህርት የለም። ገበያ ግን አለ።", en: "No, there is no class on Saturday and Sunday. But there is a market." },
        { speaker: "ሽፍን", am: "ገበያው የት ነው?", en: "Where is the market?" },
        { speaker: "ማርታ", am: "ከቤትሽ ጎን ትንሽ ገበያ አለ። መርካቶ ግን ከዚህ ሩቅ ነው።", en: "There is a small market beside your house. But Merkato is far from here." },
        { speaker: "", am: "ዛሬ ጥሩ ቀን ነው። አዲሱ ቤት ቤት ነው።", en: "Today is a good day. The new house is a home." }
      ],
      glossary: { "አላት": "she has (Lesson 8)", "ወጥ ቤት": "kitchen (the modern kind, with a stove; the traditional one with an open fire is ማድ ቤት)", "ማድ ቤት": "a traditional kitchen, with an open fire", "ወጥ ቤቱ": "the kitchen", "ወጥ ቤትም": "a kitchen too (-ም = also)", "ግቢውም": "the compound too", "ገበያም": "the market too", "ስኒዎቹም": "the cups too", "ዴንቨርም": "Denver too", "ባዶ": "empty", "ያምራሉ": "they are beautiful", "እንፈልጋለን": "we want", "ምድጃ": "stove, fire", "ዝግጁ": "ready", "ይበልጣል": "it is better than, it exceeds", "ከኔ": "than mine, from mine", "በዚያ": "in that", "ግን": "but", "ሁለት": "two", "ሦስት": "three", "እሑድ": "Sunday", "አበበ": "Abebe", "ማርታ": "Martha", "ሽፍን": "Shifin" },
      newWords: ids("ግቢ", "አጥር", "ፊትለፊት", "ጀበና", "ያለ")
    },
    expressions: [
      { group: "Asking where", am: "… የት ነው? / … የት አለ?", en: "Where is …?" },
      { group: "Asking where", am: "በ… ውስጥ ምን አለ?", en: "What is in …?" },
      { group: "Asking where", am: "ከቤትሽ ፊትለፊት ምን አለ?", en: "What is opposite your house?" },
      { group: "Saying where", am: "… ጠረጴዛ ላይ አለ።", en: "… is on the table." },
      { group: "Saying where", am: "… ከግድግዳው አጠገብ ነው።", en: "… is next to the wall." },
      { group: "Saying there is none", am: "ስኳር የለም። ይቅርታ!", en: "There is no sugar. Sorry!" },
      { group: "Offering", am: "ቡና ያለስኳር ትፈልጊያለሽ?", en: "Do you want coffee without sugar?" },
      { group: "Weather", am: "አየሩ እንዴት ነው?", en: "What is the weather like?" },
      { group: "Weather", am: "ይሞቃል። / ይቀዘቅዛል። / ይበርዳል።", en: "It is warm. / It is cold. / It is cold." },
      { group: "Comparing", am: "አዲስ አበባ እንደ ዴንቨር ነው።", en: "Addis Ababa is like Denver." }
    ],
    comprehension: [
      { id: "l04-story-q1", type: "whoSaid", prompt: "Who said it?", line: "ጀበና አለ? ቡና እንፈልጋለን!", options: ["ሽፍን", "ማርታ", "አበበ"], answer: 2, explanation: "Abebe, who then fetches the water.", source: "original" },
      { id: "l04-story-q2", type: "whoSaid", prompt: "Who said it?", line: "ስኳር የለም። ይቅርታ!", options: ["ማርታ", "ሽፍን", "አበበ"], answer: 1, explanation: "Shifin, apologising for the missing sugar.", source: "original" },
      { id: "l04-story-q3", type: "trueFalse", prompt: "True or false?", statement: "የሽፍን አዲስ ቤት ቦሌ ነው።", answer: true, explanation: "The first line says አዲሱ ቤት ቦሌ ነው።", source: "original" },
      { id: "l04-story-q4", type: "trueFalse", prompt: "True or false?", statement: "ከሽፍን ቤት ፊትለፊት ቤተ-መጻሕፍት አለ።", answer: false, correction: "ከቤቷ ፊትለፊት ቤተክርስቲያን አለ። ቤተ-መጻሕፍቱ ከቤተክርስቲያኑ አጠገብ ነው።", explanation: "The church is opposite; the library is next to the church.", source: "original" },
      { id: "l04-story-q5", type: "trueFalse", prompt: "True or false?", statement: "በሽፍን ቤት ውስጥ ስኳር አለ።", answer: false, correction: "ስኳር የለም።", explanation: "There is no sugar, so they drink the coffee without it.", source: "original" },
      { id: "l04-story-q6", type: "mcq", prompt: "Where is the bookshelf?", options: ["ከበሩ ጀርባ", "ከግድግዳው አጠገብ", "በግቢው ውስጥ", "በብፌ ላይ"], answer: 1, explanation: "መደርደሪያው ከግድግዳው አጠገብ ነው። ከመስኮቱ ሥር ነው።", source: "original" },
      { id: "l04-story-q7", type: "mcq", prompt: "What is the weather like in the episode?", options: ["ይሞቃል", "ቀዝቃዛ ነው", "ይጣፍጣል", "ያምራል"], answer: 1, explanation: "ዛሬ አየሩ ቀዝቃዛ ነው። Jimma is the warm place, not Addis.", source: "original" },
      { id: "l04-story-q8", type: "mcq", prompt: "Why does Shifin compare Addis Ababa to Denver?", options: ["Both are capitals", "Both are on a mountain", "Both are warm", "Both have a church"], answer: 1, explanation: "አዲስ አበባ ተራራ ላይ ነው። ዴንቨርም ተራራ ላይ ነው።", source: "original" },
      { id: "l04-story-q9", type: "order", prompt: "Put the events of the episode in order.", items: ["ማርታ፦ “ስንት ክፍል አለ?”", "ሽፍን፦ “ከቤቴ ፊትለፊት ቤተክርስቲያን አለ።”", "አበበ፦ “መጽሐፎቹ ብዙ ናቸው!”", "ሽፍን፦ “ስኳር የለም።”", "አበበ፦ “ቡናው ዝግጁ ነው! አቦል!”"], explanation: "The rooms, the neighbourhood, the books, the missing sugar, the coffee.", source: "original" }
    ],
    expansion: [
      { id: "l04-story-x1", type: "open", prompt: "Predict: Martha invites Shifin to a full coffee ceremony next Saturday. Write three sentences about it.", modelAnswer: "ቅዳሜ በማርታ ቤት ቡና አለ። ጀበናው በምድጃ ላይ አለ። አቦል፣ ቶና እና በረካ አለ።", modelAnswerEn: "On Saturday there is coffee at Martha's house. The jebena is on the stove. There is abol, tona and bereka.", checklist: ["Named the day", "Used አለ at least twice", "Named at least one of the three rounds"], source: "original" },
      { id: "l04-story-x2", type: "open", prompt: "Your opinion: ትልቅ ቤት ወይስ ትንሽ ቤት? Which would you rather have, and why? One or two sentences.", modelAnswer: "ትንሽ ቤት እፈልጋለሁ። ትንሽ ቤት ንጹሕ ነው፤ ግቢው ግን ትልቅ ነው።", modelAnswerEn: "I would like a small house. A small house is clean, but the compound is big.", checklist: ["Gave a preference", "Gave one reason"], source: "original" },
      { id: "l04-story-x3", type: "info", prompt: "Cultural note", am: "በኢትዮጵያ ቤት ግቢ አለው። በግቢው ውስጥ ዛፍ እና አጥር አለ።", en: "A house in Addis Ababa is usually not a building on a street but a compound: a walled yard with one or more small buildings inside it, often shared by several households or by an extended family. That is why ግቢ and አጥር are in this lesson's word list at all, and why the first question anyone asks about a home is what is in the compound rather than how many floors it has. The wall is not about suspicion; it marks the boundary of a shared, private outdoor room where coffee is made, washing is dried and children play. Sources: PDF Lesson 4 vocabulary list (ግቢ, አጥር, ዙሪያ); Cultural Atlas, Ethiopian Culture, section on Family and household.", source: "PDF L4 p.7; Cultural Atlas (SBS) Ethiopian culture" }
    ],
    canDo: { id: "l04-story-cando", type: "canDo", source: "original", statement: { am: "አንድ ቤት የሚገልጽ ንግግር መረዳት እችላለሁ።", en: "I can follow a conversation describing a house." }, task: { type: "mcq", prompt: "Read: “ሦስት ክፍል አለ። ወጥ ቤቱ ትንሽ ነው። በግቢው ውስጥ ሁለት ዛፍ አለ።” Which is true?", options: ["The kitchen is big.", "There are three rooms and two trees.", "There is no compound.", "There are three trees."], answer: 1, explanation: "ሦስት ክፍል, ሁለት ዛፍ, and the kitchen is small.", source: "original" } }
  };

  // ================= CULTURE =================
  L.sections.culture = {
    deck: deckOf("culture"),
    reading: {
      title: { am: "የቡና ሥነ ሥርዓት", en: "The coffee ceremony" },
      paragraphs: [
        { am: "ቡና ከኢትዮጵያ ነው። የቡና ሥነ ሥርዓት ረጅም ነው። ሁለት ወይም ሦስት ሰዓት ነው።", en: "Coffee comes from Ethiopia, and Ethiopia is the only country that turns drinking it into a ceremony performed at home, several times a week. The whole thing takes two to three hours, and that length is the point rather than an inconvenience: it is the time set aside for the household and its neighbours to sit together." },
        { am: "አንዲት ሴት ቡና ትጠብሳለች። ከዚያ በሙቀጫ ውስጥ ትወቅጣለች። ከዚያ በጀበና ውስጥ ታፈላለች።", en: "One woman of the household performs the whole sequence in front of the guests. She washes and roasts the green beans over a flame, carries the pan round so that everyone can smell the smoke, pounds the roasted beans in a wooden mortar called a ሙቀጫ, and brews the grounds in the long-necked clay pot, the ጀበና, that you met in this lesson's word list." },
        { am: "ሦስት ስኒ ቡና አለ፦ አቦል፣ ቶና እና በረካ። አቦል የመጀመሪያው ነው። ቶና ሁለተኛው ነው። በረካ ሦስተኛው ነው።", en: "The coffee is then poured three times, from the same grounds, and each round has a name and a character. **አቦል** is the first and strongest. **ቶና** is the second, and it is traditionally the round during which anything that needs discussing gets discussed, including disagreements between neighbours. **በረካ** means blessing, and the third round closes the gathering in peace. Leaving before bereka is poor manners." },
        { am: "እጣን አለ። ሣር በወለል ላይ አለ። ፍንዳሻ ወይም ቆሎ አለ።", en: "Two other things belong to the scene. Frankincense, **እጣን**, burns beside the tray throughout, and fresh cut grass is spread on the floor for a special occasion. Something to eat is almost always handed round with the cups, usually popcorn or roasted barley. If you are invited to coffee in Ethiopia, you are not being offered a drink, you are being given two hours of someone's day." }
      ]
    },
    profile: {
      title: { am: "ቡና", en: "Where coffee comes from" },
      paragraphs: [
        { am: "ቡና ከኢትዮጵያ ነው። “ቡና” የኢትዮጵያ ቃል ነው።", en: "The coffee plant *Coffea arabica* is native to the forests of south-western Ethiopia, and every arabica bush in the world descends from it. The Amharic word for the drink is simply ቡና, and the name of the region it is most associated with, Kaffa, is widely thought to be the root of the English word “coffee” itself, though the connection is not proven." },
        { am: "ጅማ በቡና ታዋቂ ነው። አየሩ ይሞቃል።", en: "Jimma, the warm town that Martha mentions in this lesson's episode, sits in that coffee country, which is why Ethiopians name it when the conversation turns to either coffee or weather. Ethiopia today is among the largest coffee producers in the world and by some distance the largest in Africa, and a very large share of the crop is drunk at home rather than exported, in ceremonies exactly like the one described above." }
      ]
    },
    checks: [
      { id: "l04-cult-1", type: "trueFalse", prompt: "True or false?", statement: "The three rounds of coffee are brewed from three separate batches of beans.", answer: false, correction: "All three rounds are poured from the same grounds, in the same jebena.", explanation: "That is why abol is the strongest and bereka the weakest.", source: "reading" },
      { id: "l04-cult-2", type: "trueFalse", prompt: "True or false?", statement: "It is acceptable to leave after the second round.", answer: false, correction: "በረካ, the blessing, closes the gathering, and leaving before it is poor manners.", explanation: "The third round is the point of the whole sequence.", source: "reading" },
      { id: "l04-cult-3", type: "mcq", prompt: "What is a ሙቀጫ used for?", options: ["brewing the coffee", "pounding the roasted beans", "burning incense", "serving the cups"], answer: 1, explanation: "The wooden mortar. Brewing happens in the ጀበና.", source: "reading" },
      { id: "l04-cult-4", type: "fillBlanks", prompt: "Name the three rounds, in order.", text: "___ · ___ · ___", answer: ["አቦል", "ቶና", "በረካ"], explanation: "Abol, tona, bereka. በረካ means blessing.", source: "reading; SI lines 26–28" },
      { id: "l04-cult-5", type: "type", mode: "en", prompt: "Short answer: which round is the one for talking things over?", answer: "tona, the second", accept: ["tona", "the second", "the second round", "ቶና", "tona the second round"], explanation: "ቶና is traditionally when disagreements are aired and settled.", source: "reading" },
      { id: "l04-cult-6", type: "type", mode: "en", prompt: "Short answer: where is the coffee plant originally from?", answer: "the forests of south-western Ethiopia", accept: ["Ethiopia", "south-western Ethiopia", "southwest Ethiopia", "Kaffa", "Kaffa in Ethiopia", "Ethiopian forests"], explanation: "Coffea arabica is native there, and the region Kaffa may be the source of the English word.", source: "profile" },
      { id: "l04-cult-7", type: "open", prompt: "Opinion: a drink that takes two hours to prepare and share. Is there anything in your own life that works the same way? Answer in English or simple Amharic.", modelAnswer: "አዎ፤ አለ። ምሳ ከቤተሰቤ ጋር ረጅም ነው።", modelAnswerEn: "Yes. Sunday lunch with my family works the same way: the food is an excuse for the three hours at the table.", checklist: ["Answered the question", "Gave one example or reason"], source: "original" }
    ],
    sources: [
      "Coffee ceremony of Ethiopia and Eritrea – Wikipedia (roasting, the ሙቀጫ mortar, the ጀበና, the three named rounds, incense, grass, two to three hours): https://en.wikipedia.org/wiki/Coffee_ceremony_of_Ethiopia_and_Eritrea",
      "Jebena – Wikipedia (the long-necked clay pot, made by women potters): https://en.wikipedia.org/wiki/Jebena",
      "Barista Magazine, “The Theology of Three Rounds: A Morning with the Jebena in an Ethiopian Coffee Ceremony” (abol strongest, tona for discussion, bereka the blessing): https://www.baristamagazine.com/the-theology-of-three-rounds-a-morning-with-the-jebena-in-an-ethiopian-coffee-ceremony/",
      "Dallmayr Academy, “Ethiopian Coffee Ceremony – Origin & Ritual Explained”: https://www.dallmayr.com/deen/academy/magazine/die-aethiopische-kaffeezeremonie/",
      "The names አቦል, ቶና and በረካ are the learner's own, from Self introduction.docx lines 26–28; ጀበና, ስኒ, እጣን and the kitchen vocabulary are from PDF Lesson 4 page 7.",
      "ሙቀጫ, እጣን and ወግ are tagged “check with teacher”: they are standard words but they do not appear anywhere in the learner's three files."
    ]
  };

  // ================= GRAMMAR =================
  L.sections.grammar = {
    deck: deckOf("grammar"),
    points: [
      {
        id: "l04-g1", title: { am: "የተወሰነ", en: "“The”: the definite ending" },
        explanation: "Amharic has no separate word for “the”. It adds an **ending**, the same way it does for “my”:\n\n- after a **consonant**: **-ኡ** for a man or a thing, **-ዋ** for a woman → ቤት → **ቤቱ**, ዛፍ → **ዛፉ**, ሐኪም → **ሐኪሙ** / **ሐኪሟ**\n- after a **vowel**: **-ው** / **-ዋ** → ተማሪ → **ተማሪው** / **ተማሪዋ**, መኪና → **መኪናው**\n- **plural**: **-ኦቹ** → ቤቶች → **ቤቶቹ**, ተማሪዎች → **ተማሪዎቹ**\n\nOne rule catches people out. When an **adjective** comes before the noun, the ending goes on the **adjective**, not on the noun:\n\nትልቅ ቤት → **ትልቁ** ቤት (the big house) · አዲስ ቤት → **አዲሱ** ቤት (the new house)\n\nYou will see the same with a number: ሁለት ተማሪዎች → **ሁለቱ** ተማሪዎች.",
        table: { headers: ["Noun", "the … (m.)", "the … (f.)", "the … (pl.)"], rows: [["ሐኪም", "ሐኪሙ", "ሐኪሟ", "ሐኪሞቹ"], ["ቤት", "ቤቱ", "ቤቷ", "ቤቶቹ"], ["ዛፍ", "ዛፉ", "ዛፏ", "ዛፎቹ"], ["ጥሩ", "ጥሩው", "ጥሩዋ", "ጥሩዎቹ"], ["ተማሪ", "ተማሪው", "ተማሪዋ", "ተማሪዎቹ"], ["መኪና", "መኪናው", "መኪናዋ", "መኪናዎቹ"], ["ገበሬ", "ገበሬው", "ገበሬዋ", "ገበሬዎቹ"], ["ቆንጆ", "ቆንጆው", "ቆንጆዋ", "ቆንጆዎቹ"], ["ትልቅ ቤት", "ትልቁ ቤት", "—", "ትልቆቹ ቤቶች"], ["ሁለት ተማሪዎች", "ሁለቱ ተማሪዎች", "—", "—"]] },
        examples: [
          { am: "ትልቅ ቤት አዲስ ነው። → ትልቁ ቤት አዲስ ነው።", en: "A big house is new. → The big house is new.", source: "PDF L4 ሀ.10" },
          { am: "አዲሱ ቤት ቦሌ ነው፡፡", en: "The new house is in Bole.", source: "PDF L4 ሠ.7" },
          { am: "ምግቡ ይጣፍጣል።", en: "The food is tasty.", source: "PDF L4 ሀ.9; ሠ.20" }
        ],
        manualRef: true,
        practice: [
          { id: "l04-g1-1", type: "mcq", prompt: "Which one is “the tree”?", options: ["ዛፍ", "ዛፉ", "ዛፎች", "ዛፏ"], answer: 1, explanation: "ዛፍ + ኡ = ዛፉ.", source: "SI line 53" },
          { id: "l04-g1-2", type: "mcq", prompt: "Which one is “the students”?", options: ["ተማሪዎች", "ተማሪው", "ተማሪዎቹ", "ተማሪዋ"], answer: 2, explanation: "Plural + ቹ = ተማሪዎቹ.", source: "SI line 62" },
          { id: "l04-g1-3", type: "transform", prompt: "Make the noun definite (PDF exercise ሀ.1).", from: "ውኃ ቆንጆ ነው፡፡", instruction: "Add the definite ending to the noun.", answer: "ውኃው ቆንጆ ነው።", accept: ["ውሃው ቆንጆ ነው።", "ውኃው ቆንጆ ነው"], answerTr: "wihaw konjo new", explanation: "ውኃ ends in a vowel, so the ending is -ው.", source: "PDF L4 ሀ.1" },
          { id: "l04-g1-4", type: "transform", prompt: "Make the noun definite (PDF exercise ሀ.2).", from: "ልብስ ጥሩ ነው፡፡", instruction: "Add the definite ending to the noun.", answer: "ልብሱ ጥሩ ነው።", accept: ["ልብሱ ጥሩ ነው"], answerTr: "libsu tiru new", explanation: "ልብስ + ኡ = ልብሱ.", source: "PDF L4 ሀ.2" },
          { id: "l04-g1-5", type: "transform", prompt: "Make the noun definite (PDF exercise ሀ.7).", from: "አስተማሪዎች ማን ናቸው?", instruction: "Add the definite ending.", answer: "አስተማሪዎቹ ማን ናቸው?", accept: ["አስተማሪዎቹ ማን ናቸው"], answerTr: "astemariwochu man nachew", explanation: "Plural takes -ቹ.", source: "PDF L4 ሀ.7" },
          { id: "l04-g1-6", type: "transform", prompt: "Make it definite (PDF exercise ሀ.10). Careful: there is an adjective.", from: "ትልቅ ቤት አዲስ ነው።", instruction: "Put the definite ending where it belongs.", answer: "ትልቁ ቤት አዲስ ነው።", accept: ["ትልቁ ቤት አዲስ ነው"], answerTr: "tiliku biet addis new", explanation: "With an adjective in front, the ending goes on the **adjective**: ትልቁ ቤት.", source: "PDF L4 ሀ.10" },
          { id: "l04-g1-7", type: "transform", prompt: "Make it definite (PDF exercise ሀ.11).", from: "ልብስ አዲስ ነው።", instruction: "Add the definite ending to the noun.", answer: "ልብሱ አዲስ ነው።", accept: ["ልብሱ አዲስ ነው"], answerTr: "libsu addis new", explanation: "Here the adjective comes after ነው, so the ending goes on ልብስ.", source: "PDF L4 ሀ.11" },
          { id: "l04-g1-8", type: "fillBlanks", prompt: "Fill in the definite form.", text: "ሐኪም → the doctor (m.) ___ · ቤት → the house ___ · መኪና → the car ___ · ቤቶች → the houses ___", answer: ["ሐኪሙ", "ቤቱ", "መኪናው", "ቤቶቹ"], acceptEach: [["ሀኪሙ"], [], [], []], explanation: "Consonant: -ኡ. Vowel: -ው. Plural: -ቹ.", source: "SI lines 51–53" },
          { id: "l04-g1-9", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ረ, Lesson 5 style): “The teacher took the books.” Use only what you know: “The books are on the table.”", from: "The books are on the table.", answer: "መጽሐፎቹ ጠረጴዛ ላይ አሉ።", accept: ["መጽሐፎቹ ጠረጴዛ ላይ አሉ", "መጽሐፎቹ በጠረጴዛ ላይ አሉ።"], explanation: "Definite plural መጽሐፎቹ, then the place, then አሉ for a plural subject.", source: "PDF L4 መ.1–2" },
          { id: "l04-g1-10", type: "open", prompt: "Take four things in your room and write each one twice: once indefinite, once definite.", modelAnswer: "ጠረጴዛ ትልቅ ነው። → ጠረጴዛው ትልቅ ነው።\nመስኮት ንጹሕ ነው። → መስኮቱ ንጹሕ ነው።\nሥዕል ያምራል። → ሥዕሉ ያምራል።\nመጽሐፎች ብዙ ናቸው። → መጽሐፎቹ ብዙ ናቸው።", modelAnswerEn: "A table is big. → The table is big. A window is clean. → The window is clean. A picture is beautiful. → The picture is beautiful. Books are many. → The books are many.", checklist: ["Four pairs", "Consonant nouns take -ኡ", "Plurals take -ቹ"], source: "PDF L4 ሀ" }
        ]
      },
      {
        id: "l04-g2", title: { am: "አመልካች", en: "This, that, these, those" },
        explanation: "The pointing words come **before** the noun and change for gender and number:\n\n| | near (this) | far (that) |\n|---|---|---|\n| man or thing | **ይህ** (also ይሄ) | **ያ** |\n| woman | **ይቺ** | **ያቺ** |\n| more than one | **እነዚህ** | **እነዚያ** |\n\nThey work on their own too, without a noun: **ይህ** መጽሐፍ ነው። = This is a book.\n\nFor places, use **እዚህ** (here) and **እዚያ** (there). With ከ in front they become “from here” and “from there”: **ከዚህ** ሩቅ ነው። = It is far from here.\n\nA warning worth keeping: ይህ (this) and ያ (that) look and sound close to የ (of). Read the whole word, not the first letter.",
        table: { headers: ["", "masculine / thing", "feminine", "plural"], rows: [["this / these", "ይህ (ይሄ)", "ይቺ", "እነዚህ"], ["that / those", "ያ", "ያቺ", "እነዚያ"], ["example", "ይህ መጽሐፍ ለአንቺ ነው።", "ይቺ ሰብለ ናት።", "እነዚያ ተማሪዎች እኅቶቹ ናቸው።"], ["place", "እዚህ (here)", "እዚያ (there)", "ከዚህ (from here)"]] },
        examples: [
          { am: "ይህ መጽሐፍ ለአንቺ ነው፡፡", en: "This book is for you.", source: "PDF L4 መ.4" },
          { am: "ያ ቤት የኔ ነው፡፡", en: "That house is mine.", source: "PDF L4 መ.6" },
          { am: "ያ ትልቅ መኪና የኛ ነው፡፡", en: "That big car is ours.", source: "PDF L4 መ.8" },
          { am: "እነዚያ ተማሪዎች እኅቶቹ ናቸው፡፡", en: "Those students are his sisters.", source: "PDF L4 መ.22" }
        ],
        practice: [
          { id: "l04-g2-1", type: "mcq", prompt: "You are pointing at a woman standing far away. Which word?", options: ["ይህ", "ይቺ", "ያ", "ያቺ"], answer: 3, explanation: "Far + feminine = ያቺ.", source: "PDF L4 p.7" },
          { id: "l04-g2-2", type: "mcq", prompt: "እነዚህ means…", options: ["this", "that", "these", "those"], answer: 2, explanation: "እነዚህ = these; እነዚያ = those.", source: "PDF L4 p.7" },
          { id: "l04-g2-3", type: "fillBlanks", prompt: "Fill in the right pointing word.", text: "___ መጽሐፍ ነው። (this) · ___ ቤት የኔ ነው። (that) · ___ ተማሪዎች ናቸው። (these)", answer: ["ይህ", "ያ", "እነዚህ"], acceptEach: [["ይሄ"], [], []], explanation: "ይህ near, ያ far, እነዚህ near plural.", source: "PDF L4 መ.4, መ.6" },
          { id: "l04-g2-4", type: "transform", prompt: "Change “this” to “that”.", from: "ይህ ቤት ትልቅ ነው።", instruction: "Keep everything else the same.", answer: "ያ ቤት ትልቅ ነው።", accept: ["ያ ቤት ትልቅ ነው"], answerTr: "ya biet tilik new", explanation: "ይህ → ያ.", source: "PDF L4 መ.6" },
          { id: "l04-g2-5", type: "transform", prompt: "Change it to the plural.", from: "ይህ ተማሪ ጎበዝ ነው።", instruction: "Make both the pointing word and the noun plural.", answer: "እነዚህ ተማሪዎች ጎበዞች ናቸው።", accept: ["እነዚህ ተማሪዎች ጎበዝ ናቸው።", "እነዚህ ተማሪዎች ጎበዞች ናቸው", "እነዚህ ተማሪዎች ጎበዝ ናቸው"], answerTr: "inezih temariwoch gobezoch nachew", explanation: "ይህ → እነዚህ, ተማሪ → ተማሪዎች, ነው → ናቸው.", source: "PDF L4 p.7; PDF L2 መ" },
          { id: "l04-g2-6", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise መ.6).", from: "That house is mine.", answer: "ያ ቤት የኔ ነው።", accept: ["ያ ቤት የኔ ነው"], explanation: "ያ for a far thing, then የኔ for “mine”.", source: "PDF L4 መ.6" },
          { id: "l04-g2-7", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise መ.4).", from: "This book is for you.", answer: "ይህ መጽሐፍ ለአንቺ ነው።", accept: ["ይህ መጽሐፍ ለአንተ ነው።", "ይህ መጽሐፍ ለአንቺ ነው", "ይሄ መጽሐፍ ለአንቺ ነው።"], explanation: "ለ + the pronoun gives “for you”.", source: "PDF L4 መ.4" },
          { id: "l04-g2-8", type: "open", prompt: "Point at four things around you and name them: two near, two far.", modelAnswer: "ይህ ጠረጴዛ ነው። ይቺ መኪና ናት።\nያ ቤት ነው። እነዚያ ዛፎች ናቸው።", modelAnswerEn: "This is a table. This is a car. That is a house. Those are trees.", checklist: ["Two near and two far", "The pointing word matches gender and number", "ነው, ናት or ናቸው at the end"], source: "original" }
        ]
      },
      {
        id: "l04-g3", title: { am: "መስተዋድድ", en: "Place words: on, in, under, next to, and “for” and “from”" },
        explanation: "Amharic marks place with a **frame**: a short word in front of the noun and a longer one after it.\n\nThe front words are the ones to learn first:\n\n**ለ** for, to a person · **በ** in, at, with · **ከ** from, than · **ወደ** to a place · **ስለ** about · **እንደ** like · **ያለ** without\n\n**ለ** and **ከ** are the pair that translate English “for” and “from”. ለ points at the person something is meant for (ይህ መጽሐፍ **ለ**አንቺ ነው።), while ከ points at where something started (ውኃው **ከ**ቧንቧ ነው።). ከ does double duty as “than” in comparisons, which is the next grammar point.\n\nThe back words say exactly where:\n\n**ላይ** on · **ውስጥ** inside · **ሥር** under · **አጠገብ** next to · **ጀርባ** behind · **ፊትለፊት** opposite · **ዙሪያ** around · **መካከል** between · **ጎን** beside · **ጋር** with (a person) · **በላይ** above · **በታች** below · **ውጭ** outside · **በፊት** before · **በኋላ** after\n\nSo the pattern is: **ከ**ዛፉ **ሥር** = under the tree. **በ**ሻንጣው **ውስጥ** = in the suitcase. **ከ**ቤቱ **አጠገብ** = next to the house.\n\nIn speech and all through your PDF, በ- is often shortened to just **እ-**: **እ**ቤት (at home), **እ**ገበያ (at the market), **እ**ክፍል (in the classroom). Read it as በ.",
        tables: [
          { title: "The front words", headers: ["Word", "Meaning", "Example"], rows: [["ለ", "for, to (a person)", "ይህ መጽሐፍ ለአንቺ ነው።"], ["በ (እ)", "in, at, with", "እቤት ማን አለ?"], ["ከ", "from; than", "ቤቴ ከዚህ ሩቅ ነው።"], ["ወደ", "to (a place)", "ወደ ቤት"], ["ስለ", "about", "ስለ ኢትዮጵያ"], ["እንደ", "like, as", "አለሙ እንደ ሰብለ ረጅም ነው።"], ["ያለ", "without", "ቡና ያለስኳር"]] },
          { title: "The back words (written here exactly as your PDF lists them)", headers: ["Frame", "Meaning", "Example"], rows: [["እ…ላይ", "on", "መጽሐፉ ጠረጴዛ ላይ አለ።"], ["እ…ውስጥ", "inside", "በሻንጣው ውስጥ ልብስ አለ።"], ["ከ…ሥር", "under", "ከዛፉ ሥር ምን አለ?"], ["ከ…አጠገብ", "next to", "ከቤተክርስቲያኑ አጠገብ"], ["ከ…ጀርባ", "behind", "ከትምህርት ቤቱ ጀርባ"], ["ከ…ፊትለፊት", "opposite", "ከቤትሽ ፊትለፊት"], ["ከ…በስተፊት", "in front of (also ከ…ፊት)", "ከቤቱ በስተፊት"], ["ከ…በስተኋላ", "behind (also ከ…ኋላ)", "ከቤቱ በስተኋላ"], ["በ…ዙሪያ", "around", "በቤቱ ዙሪያ አጥር አለ።"], ["ከ…በላይ", "above", "ከጠረጴዛው በላይ"], ["ከ…በታች", "below", "ከቤታችሁ በታች"], ["ከ…ጋር", "with (a person)", "ከማርታ ጋር"], ["ከ…ጎን", "beside", "ከቤቱ ጎን"], ["በ…መካከል", "between", "በቤቴና በቤትሽ መካከል"], ["በ…በኩል", "by way of, on the side of", "በዚህ በኩል"], ["በ…የተነሣ", "because of (also በ…ምክንያት)", "በዝናቡ የተነሣ"], ["ከ…ውጭ", "outside", "ከአዲስ አበባ ውጭ"], ["ከ…በፊት", "before", "ከቁርስ በፊት"], ["ከ…በኋላ", "after", "ከምሳ በኋላ"]] }
        ],
        examples: [
          { am: "መጽሐፉ ጠረጴዛ ላይ አለ።", en: "The book is on the table.", source: "PDF L4 ሀ.13; መ.1" },
          { am: "ከዛፉ ሥር ምን አለ?", en: "What is under the tree?", source: "PDF L4 ለ.10" },
          { am: "ከቤትሽ ፊትለፊት ምን አለ?", en: "What is opposite your house?", source: "PDF L4 ለ.5" },
          { am: "በቤቱ ዙሪያ አጥር አለ?", en: "Is there a fence around the house?", source: "PDF L4 ለ.18" }
        ],
        manualRef: true,
        practice: [
          { id: "l04-g3-1", type: "mcq", prompt: "Which frame means “under”?", options: ["ከ… ላይ", "ከ… ሥር", "ከ… ጀርባ", "በ… ዙሪያ"], answer: 1, explanation: "ከ… ሥር. ላይ is on, ጀርባ is behind, ዙሪያ is around.", source: "PDF L4 p.7" },
          { id: "l04-g3-2", type: "mcq", prompt: "“This book is for you.” Which front word?", options: ["ከ", "በ", "ለ", "ወደ"], answer: 2, explanation: "ለ points at the person something is meant for.", source: "PDF L4 መ.4" },
          { id: "l04-g3-3", type: "mcq", prompt: "“The water is from the tap.” Which front word?", options: ["ለ", "ከ", "ስለ", "ያለ"], answer: 1, explanation: "ከ points at where something comes from.", source: "PDF L4 p.7" },
          { id: "l04-g3-4", type: "fillBlanks", prompt: "Fill in the missing place word.", text: "መጽሐፉ ጠረጴዛ ___ አለ። · በሻንጣው ___ ልብስ አለ። · ከዛፉ ___ ምን አለ?", bank: ["ላይ", "ውስጥ", "ሥር"], answer: ["ላይ", "ውስጥ", "ሥር"], explanation: "On, inside, under.", source: "PDF L4 ሀ.13; መ.17; ለ.10" },
          { id: "l04-g3-5", type: "fillBlanks", prompt: "Fill in the missing place word.", text: "በቤቱ ___ አጥር አለ። · ከቤትሽ ___ ቤተክርስቲያን አለ። · ከትምህርት ቤቱ ___ ምን አለ?", bank: ["ዙሪያ", "ፊትለፊት", "ጀርባ"], answer: ["ዙሪያ", "ፊትለፊት", "ጀርባ"], explanation: "Around, opposite, behind.", source: "PDF L4 ለ.18, ለ.5, ለ.20" },
          { id: "l04-g3-6", type: "type", prompt: "Write in Amharic: “My house is behind the school” (PDF exercise መ.3).", answer: "ቤቴ ከትምህርት ቤቱ ጀርባ ነው።", accept: ["ቤቴ ከትምህርት ቤቱ ጀርባ ነው", "ቤቴ ከትምህርት ቤቱ ጀርባ ነው።"], answerTr: "bietie ketimhirt bietu jerba new", explanation: "ከ … ጀርባ frames “behind”.", source: "PDF L4 መ.3" },
          { id: "l04-g3-7", type: "type", prompt: "Write in Amharic: “There are many books under the table” (PDF exercise መ.2).", answer: "ከጠረጴዛው ሥር ብዙ መጽሐፎች አሉ።", accept: ["ከጠረጴዛው ሥር ብዙ መጽሐፍ አለ።", "ከጠረጴዛው ስር ብዙ መጽሐፎች አሉ።", "ከጠረጴዛው ሥር ብዙ መጽሐፎች አሉ"], answerTr: "keterepiezaw sir bizu metshafoch alu", explanation: "ከ … ሥር, then ብዙ, then አሉ for a plural.", source: "PDF L4 መ.2" },
          { id: "l04-g3-8", type: "type", prompt: "Write in Amharic: “Do you want coffee with sugar or without?” (PDF exercise ለ.16, to a woman).", answer: "ቡና በስኳር ወይስ ያለስኳር ትፈልጊያለሽ?", accept: ["ቡና ያለስኳር ትፈልጊያለሽ ወይስ በስኳር?", "ቡና በስኳር ወይስ ያለስኳር ትፈልጊያለሽ", "ቡና ያለስኳር ወይስ በስኳር ትፈልጊያለሽ?"], answerTr: "buna beskuar weyis yaleskuar tifelligiyalesh", explanation: "በ = with, ያለ = without, ወይስ joins the two choices in a question.", source: "PDF L4 ለ.16" },
          { id: "l04-g3-9", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሠ.15).", from: "እቢሮ ማን አለ? እቢሮ ማርታና ሰብለ አሉ፡፡", answer: "Who is in the office? Martha and Seble are in the office.", accept: ["who is in the office martha and seble are in the office", "Who is in the office? Martha and Seble are there."], explanation: "እቢሮ is the spoken short form of በቢሮ, “in the office”.", source: "PDF L4 ሠ.15" },
          { id: "l04-g3-10", type: "open", prompt: "Write five sentences saying where five different things in your home are. Use a different place word each time.", modelAnswer: "መጽሐፎቼ በመደርደሪያው ላይ አሉ።\nሹካና ማንኪያ በመሳቢያ ውስጥ አሉ።\nባልዲው ከቧንቧ ሥር አለ።\nጠረጴዛው ከመስኮቱ አጠገብ ነው።\nበቤቴ ዙሪያ አጥር አለ።", modelAnswerEn: "My books are on the shelf. The forks and spoons are in the drawer. The bucket is under the tap. The table is next to the window. There is a fence around my house.", checklist: ["Five different place words", "Each frame has its front word (ከ or በ) where it needs one", "አለ, አሉ or ነው at the end"], source: "PDF L4 ለ, መ" }
        ]
      },
      {
        id: "l04-g4", title: { am: "አለ / የለም", en: "There is, there is not" },
        explanation: "**አለ** says that something exists or is present. **የለም** says that it is not. This is a different verb from ነው: ነው says *what* something is, አለ says *that it is there*.\n\n- ነገ ሥራ **አለ**። There is work tomorrow.\n- ዓርብ ገበያ **የለም**። There is no market on Friday.\n\nIt also changes for the person, exactly like ነው does, and then it means “I am present, you are here”:\n\n**አለሁ** I am here · **አለህ / አለሽ** you are here · **አለ / አለች** he / she is here · **አለን** we are here · **አላችሁ** you are here · **አሉ** they are here\n\nNegative: **የለሁም**, **የለህም / የለሽም**, **የለም / የለችም**, **የለንም**, **የላችሁም**, **የሉም**.\n\nFor a plural thing, use **አሉ**: መጽሐፎቹ ጠረጴዛ ላይ **አሉ**።\n\nTwo everyday replies in your PDF use it: **ጠፋህ!** … the answer is **አለሁ!** (“I'm here!”), and **እንደምን አለህ?** is another way of asking how someone is.",
        table: { headers: ["Person", "is present", "is not present"], rows: [["እኔ", "አለሁ", "የለሁም"], ["አንተ", "አለህ", "የለህም"], ["አንቺ", "አለሽ", "የለሽም"], ["እሱ", "አለ", "የለም"], ["እሷ", "አለች", "የለችም"], ["እኛ", "አለን", "የለንም"], ["እናንተ", "አላችሁ", "የላችሁም"], ["እነሱ", "አሉ", "የሉም"], ["እርስዎ", "አሉ", "የሉም"], ["እሳቸው", "አሉ", "የሉም"]] },
        examples: [
          { am: "ነገ ሥራ አለ? አዎ፤ ነገ ሥራ አለ፡፡", en: "Is there work tomorrow? Yes, there is work tomorrow.", source: "PDF L4 ሠ.1" },
          { am: "ቅዳሜና እሑድ ትምህርት አለ? አይ፤ ቅዳሜና እሑድ ትምህርት የለም፡፡", en: "Is there class on Saturday and Sunday? No, there is no class.", source: "PDF L4 ሠ.5" },
          { am: "እክፍል ስንት ወንበሮችና ጠረጴዛዎች አሉ?", en: "How many chairs and tables are there in the classroom?", source: "PDF L4 ሠ.11" },
          { am: "ነገ እቤት የለሁም፡፡", en: "I am not at home tomorrow.", source: "PDF L4 ሐ.7" }
        ],
        manualRef: true,
        practice: [
          { id: "l04-g4-1", type: "mcq", prompt: "Which one means “there is not”?", options: ["አይደለም", "የለም", "አለ", "ነው"], answer: 1, explanation: "የለም is the negative of አለ. አይደለም is the negative of ነው.", source: "PDF L4 p.7" },
          { id: "l04-g4-2", type: "mcq", prompt: "“The books are on the table.” Which verb?", options: ["አለ", "አሉ", "ነው", "የለም"], answer: 1, explanation: "A plural subject takes አሉ.", source: "PDF L4 ሠ.11" },
          { id: "l04-g4-3", type: "fillBlanks", prompt: "Fill in the right form of አለ (PDF exercise ሐ.1 and ሐ.3).", text: "ተማሪዎቹ የት ___? · እክፍል ስንት ተማሪዎች ___?", bank: ["አሉ", "አሉ"], answer: ["አሉ", "አሉ"], explanation: "Both subjects are plural, so both take አሉ.", source: "PDF L4 ሐ.1, ሐ.3" },
          { id: "l04-g4-4", type: "fillBlanks", prompt: "Fill in the right form of አለ (PDF exercise ሐ.6 and ሐ.7).", text: "ማርታ እቤት ___? አይ፤ ማርታ እቤት ___። · ነገ እቤት ___? አይ፤ ነገ እቤት የለሁም።", answer: ["አለች", "የለችም", "አለሽ"], acceptEach: [[], [], ["አለህ"]], explanation: "ማርታ is one woman: አለች / የለችም. The last one is a question to you, answered with የለሁም.", source: "PDF L4 ሐ.6, ሐ.7" },
          { id: "l04-g4-5", type: "fillBlanks", prompt: "Fill in the right form of አለ (PDF exercise ሐ.16 and ሐ.19).", text: "ጠፋህ! ___! · እናንተ እቤት ___?", answer: ["አለሁ", "አላችሁ"], explanation: "“Where have you been!” is answered with “I'm here!”. እናንተ takes አላችሁ.", source: "PDF L4 ሐ.16, ሐ.19" },
          { id: "l04-g4-6", type: "transform", prompt: "Make it negative.", from: "ዛሬ እገበያ ብዙ ሰው አለ።", instruction: "Change አለ to its negative.", answer: "ዛሬ እገበያ ብዙ ሰው የለም።", accept: ["ዛሬ እገበያ ብዙ ሰው የለም"], answerTr: "zarie egebeya bizu sew yellem", explanation: "አለ → የለም.", source: "PDF L4 ሐ.4; ሠ.4" },
          { id: "l04-g4-7", type: "transform", prompt: "Change from ነው to አለ.", from: "መጽሐፉ ጠረጴዛ ላይ ነው።", instruction: "Say instead that the book is there.", answer: "መጽሐፉ ጠረጴዛ ላይ አለ።", accept: ["መጽሐፉ ጠረጴዛ ላይ አለ"], answerTr: "metshafu terepieza lay ale", explanation: "With a place, Amharic prefers አለ to ነው.", source: "PDF L4 ሀ.13" },
          { id: "l04-g4-8", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise መ.14).", from: "How many books are in the library?", answer: "በቤተ-መጻሕፍቱ ውስጥ ስንት መጽሐፍ አለ?", accept: ["በቤተ-መጻሕፍት ውስጥ ስንት መጽሐፍ አለ?", "እቤተ-መጻሕፍት ስንት መጽሐፍ አለ?", "በቤተ መጻሕፍቱ ውስጥ ስንት መጽሐፍ አለ?"], explanation: "ስንት with አለ, and the place framed with በ … ውስጥ.", source: "PDF L4 መ.14" },
          { id: "l04-g4-9", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሠ.9).", from: "ዓርብ ገበያ አለ? አይ፤ ዓርብ ገበያ የለም፡፡", answer: "Is there a market on Friday? No, there is no market on Friday.", accept: ["is there a market on friday no there is no market on friday", "Is there market on Friday? No, there isn't."], explanation: "አለ asks whether something is there; የለም says it is not.", source: "PDF L4 ሠ.9" },
          { id: "l04-g4-10", type: "open", prompt: "Write six sentences about your own week: three things there are, three things there are not.", modelAnswer: "ሰኞ ትምህርት አለ።\nሮብ ትምህርት አለ።\nቅዳሜ ገበያ አለ።\nማክሰኞ ትምህርት የለም።\nእሑድ ሥራ የለም።\nዛሬ ቀጠሮ የለም።", modelAnswerEn: "There is class on Monday. There is class on Wednesday. There is a market on Saturday. There is no class on Tuesday. There is no work on Sunday. There is no appointment today.", checklist: ["Three sentences with አለ and three with የለም", "A day of the week in each", "Each sentence ends with ።"], source: "PDF L4 ሠ" }
        ]
      },
      {
        id: "l04-g5", title: { am: "ማወዳደር", en: "Comparing: “like”, “more than”, “the most”" },
        explanation: "**“As … as” with እንደ.** This one is in your PDF. Put **እንደ** in front of the thing you compare with:\n\nአለሙ **እንደ** ሰብለ ረጅም ነው። Alemu is as tall as Seble.\nአዲስ አበባ **እንደ** ዴንቨር ነው። Addis Ababa is like Denver.\n\nWith a pronoun, እንደ joins on: **እንደኔ** like me, **እንደሱ** like him, **እንደሷ** like her.\n\n**“More than” with ከ … ይበልጣል.** Amharic uses the same ከ you learnt for “from”, now meaning “than”, with the verb **ይበልጣል** (“it exceeds”):\n\nቤትሽ **ከ**ቤቴ **ይበልጣል**። Your house is better than mine.\nይህ መጽሐፍ **ከዚያ ይበልጣል**። This book is better than that one.\n\n**“The most” with ከሁሉ.** Put **ከሁሉ** (“than all”) in front:\n\n**ከሁሉ** ይበልጣል። It is the best of all.\n\nThe እንደ pattern comes straight from your own materials. The ይበልጣል and ከሁሉ patterns come from the FSI course, so they are marked “check with teacher” until your teacher confirms them.",
        table: { headers: ["Pattern", "Amharic", "English"], rows: [["as … as", "አለሙ እንደ ሰብለ ረጅም ነው።", "Alemu is as tall as Seble."], ["like me", "ሰብለ እንደኔ ረጅም ነች።", "Seble is as tall as I am."], ["like a place", "አዲስ አበባ እንደ ዴንቨር ነው።", "Addis Ababa is like Denver."], ["more than", "ቤትሽ ከቤቴ ይበልጣል።", "Your house is bigger than mine."], ["better than", "ቤትሽ ከቤቴ ይሻላል።", "Your house is better than mine."], ["the most", "ከሁሉ ይበልጣል።", "It is the best of all."]] },
        examples: [
          { am: "አለሙ እንደ ሰብለ ረጅም ነው። ሰብለ እንደኔ ረጅም ነች።", en: "Alemu is as tall as Seble. Seble is as tall as I am.", source: "PDF L4 መ.13" }
        ],
        practice: [
          { id: "l04-g5-1", type: "mcq", prompt: "Which word means “like, as”?", options: ["ከ", "እንደ", "ወደ", "ስለ"], answer: 1, explanation: "እንደ. ከ means from, and also “than”.", source: "PDF L4 p.7" },
          { id: "l04-g5-2", type: "type", prompt: "Write in Amharic: “Alemu is as tall as Seble” (PDF exercise መ.13).", answer: "አለሙ እንደ ሰብለ ረጅም ነው።", accept: ["አለሙ እንደ ሰብለ ረጅም ነው"], answerTr: "Alemu inde Seble rejim new", explanation: "እንደ + the person compared with, then the adjective, then ነው.", source: "PDF L4 መ.13" },
          { id: "l04-g5-3", type: "type", prompt: "Write in Amharic: “Seble is as tall as I am” (PDF exercise መ.13).", answer: "ሰብለ እንደኔ ረጅም ነች።", accept: ["ሰብለ እንደኔ ረጅም ናት።", "ሰብለ እንደኔ ረጅም ነች", "ሰብለ እንደኔ ረጅም ናት"], answerTr: "Seble indenie rejim nech", explanation: "እንደ + እኔ contracts to እንደኔ.", source: "PDF L4 መ.13" },
          { id: "l04-g5-4", type: "transform", prompt: "Compare the two houses with እንደ.", from: "ቤቴ ትልቅ ነው። ቤትሽ ትልቅ ነው።", instruction: "Say in one sentence that my house is as big as yours.", answer: "ቤቴ እንደ ቤትሽ ትልቅ ነው።", accept: ["ቤቴ እንደ ቤትሽ ትልቅ ነው"], answerTr: "bietie inde bietish tilik new", explanation: "እንደ goes in front of the thing compared with.", source: "PDF L4 መ.13 pattern" },
          { id: "l04-g5-5", type: "mcq", prompt: "In a comparison, ከ means…", options: ["from", "than", "with", "for"], answer: 1, explanation: "ከ does both jobs: “from” for a place, “than” in a comparison.", source: "FSI Vol. 1" },
          { id: "l04-g5-6", type: "type", prompt: "Write in Amharic: “Your house is bigger than mine.”", answer: "ቤትሽ ከቤቴ ይበልጣል።", accept: ["ቤትህ ከቤቴ ይበልጣል።", "ቤትሽ ከቤቴ ይበልጣል"], answerTr: "bietish kebietie yibeltal", explanation: "ከ marks what is compared with, and ይበልጣል means “it exceeds, it is bigger”. For “better”, say ይሻላል: ቤትሽ ከቤቴ ይሻላል።", source: "FSI Vol. 1 (not in the learner's files)" },
          { id: "l04-g5-7", type: "open", prompt: "Compare three pairs of things you know, using እንደ each time: two cities, two people, two houses.", modelAnswer: "አዲስ አበባ እንደ ዴንቨር ነው።\nአበበ እንደ ማርታ ጎበዝ ነው።\nቤቴ እንደ ቤትሽ ትንሽ ነው።", modelAnswerEn: "Addis Ababa is like Denver. Abebe is as clever as Martha. My house is as small as yours.", checklist: ["እንደ used three times", "An adjective in each sentence", "ነው or ናት at the end"], source: "PDF L4 መ.13" }
        ]
      }
    ],
    synthesis: { id: "l04-synth", type: "open", prompt: "Synthesis: describe your home in 8 to 10 lines. Say where it is, what colour it is, what rooms it has and what is in them. Use at least three place words, at least one definite ending, at least one አለ and one የለም, one pointing word, and one comparison with እንደ.", modelAnswer: "ይህ ቤቴ ነው። ቤቴ ዴንቨር ነው።\nቤቱ ውኃ ሰማያዊ ነው። ጣራው ቀይ ነው።\nሦስት ክፍል አለ። ወጥ ቤቱ ትንሽ ነው።\nበክፍሌ ውስጥ ጠረጴዛና ሁለት ወንበር አለ።\nመጽሐፎቼ በመደርደሪያው ላይ አሉ።\nከመስኮቱ አጠገብ ትልቅ ዛፍ አለ።\nበቤቱ ዙሪያ አጥር አለ። ግቢው ትልቅ ነው።\nቤቴ ውስጥ ጀበና የለም።\nቤቴ እንደ ማርታ ቤት ነው።", modelAnswerEn: "This is my house. My house is in Denver. The house is light blue. The roof is red. There are three rooms. The kitchen is small. In my room there is a table and two chairs. My books are on the shelf. There is a big tree next to the window. There is a fence around the house. The compound is big. There is no jebena in my house. My house is like Martha's house.", checklist: ["Said where the house is", "Gave at least one colour", "Used three different place words", "Used at least one definite ending such as ቤቱ or ጣራው", "Used አለ and የለም", "Used a pointing word: ይህ, ይቺ, ያ or እነዚህ", "Used እንደ once", "Each sentence ends with ።"], source: "original" }
  };

  // ================= TOGETHER =================
  L.sections.together = {
    deck: deckOf("together"),
    writing: { id: "l04-together-w", type: "open", prompt: "Guided writing: a note to a friend who will stay in your house while you are away, telling them where everything is.\n\n**Plan:** 1. Greeting. 2. Where the key is. 3. Where the kitchen things are (jebena, cups, plates). 4. What there is and what there is not (coffee, sugar, water). 5. What the weather is like. 6. Closing.", modelAnswer: "ጤና ይስጥልኝ ማርታ።\nቁልፉ ከበሩ አጠገብ አለ።\nጀበናው በብፌ ላይ አለ። ስኒዎቹና ሳሕኖቹ በቁም ሣጥን ውስጥ አሉ።\nማንኪያና ሹካ በመሳቢያ ውስጥ አሉ።\nቡና አለ፤ ግን ስኳር የለም። ይቅርታ!\nውኃው ከቧንቧ ንጹሕ ነው።\nአየሩ ቀዝቃዛ ነው። ማታ ይበርዳል።\nይኸው ነው። አመሰግናለሁ።", modelAnswerEn: "Hello Martha. The key is next to the door. The jebena is on the sideboard. The cups and plates are in the cupboard. The spoons and forks are in the drawer. There is coffee, but there is no sugar. Sorry! The water from the tap is clean. The weather is cold. It gets cold in the evening. That is all. Thank you.", checklist: ["Opened with a greeting", "Used at least four place words", "Used አለ and የለም", "Used definite endings on the kitchen things", "Said something about the weather", "Closed with ይኸው ነው and አመሰግናለሁ"], source: "original" },
    speaking: { id: "l04-together-s", type: "tutorCard", title: "Spot the difference, and the weather report", task: "Speaking preparation for a teacher or friend. Part 1: each of you draws a room with six things in it, without showing the other. Describe your room out loud until your partner can draw it. Then compare the drawings. Part 2: give a one-minute weather report for your town and for Addis Ababa, saying what it is like today, in the evening, and at night.", phrases: [{ am: "በክፍሉ ውስጥ … አለ።", en: "In the room there is …" }, { am: "… ከ… አጠገብ ነው።", en: "… is next to …" }, { am: "… ጠረጴዛ ላይ አለ።", en: "… is on the table." }, { am: "… የለም።", en: "There is no …" }, { am: "አየሩ እንዴት ነው?", en: "What is the weather like?" }, { am: "ዛሬ ይሞቃል። / ይቀዘቅዛል።", en: "Today it is warm. / It is cold." }, { am: "ማታ ይበርዳል።", en: "In the evening it gets cold." }, { am: "አዲስ አበባ እንደ ዴንቨር ነው።", en: "Addis Ababa is like Denver." }], modelAnswers: [{ am: "በክፍሉ ውስጥ ጠረጴዛ፣ ሁለት ወንበር እና መደርደሪያ አለ። መደርደሪያው ከግድግዳው አጠገብ ነው። ሥዕል በግድግዳ ላይ አለ። ቁም ሣጥን የለም።", en: "In the room there is a table, two chairs and a shelf. The shelf is next to the wall. There is a picture on the wall. There is no wardrobe." }, { am: "ዛሬ አዲስ አበባ አየሩ ቀዝቃዛ ነው። ማታ ይበርዳል። ጅማ ግን ይሞቃል።", en: "Today in Addis Ababa the weather is cold. In the evening it gets cold. In Jimma, though, it is warm." }], source: "original" }
  };

  window.LESSONS.push(L);
})();
