/* Lesson 2 – ትምህርት ሁለት. Source: PDF pages 1–4 unless stated. See docs/data-format.md for the shape. */
window.LESSONS = window.LESSONS || [];
(function () {
  // w(id, am, tr, en, pos, set, section, exampleAm, exampleEn, source, extra)
  let n = 0;
  function w(am, tr, en, pos, set, section, exAm, exEn, source, extra) {
    n++;
    return Object.assign({ id: "v-l02-" + String(n).padStart(3, "0"), am, tr, en, pos, set, section, example: exAm ? { am: exAm, en: exEn } : undefined, source: source || "PDF L2 p.1", accept: [], acceptTr: [], needsReview: false }, extra || {});
  }
  const V = [
    // --- People and jobs (vocabulary section) ---
    w("ተማሪ", "temari", "student", "noun", "People and jobs", "vocabulary", "እኔ ተማሪ ነኝ።", "I am a student.", "PDF L2 p.1; ሀ.1"),
    w("አስተማሪ", "astemari", "teacher", "noun", "People and jobs", "vocabulary", "እሱ አስተማሪ ነው።", "He is a teacher.", "PDF L2 p.1; ሀ.1"),
    w("ሐኪም", "hakim", "doctor", "noun", "People and jobs", "vocabulary", "አንተ ሐኪም ነህ?", "Are you a doctor?", "PDF L2 p.1; ሀ.2", { accept: ["ሀኪም"] }),
    w("ሠራተኛ", "serategna", "worker, employee", "noun", "People and jobs", "vocabulary", "እሷ ሠራተኛ ነች?", "Is she a worker?", "PDF L2 p.1; መ.7"),
    w("ሰው", "sew", "person", "noun", "People and jobs", "vocabulary", "እሷ በጣም ጥሩ ሰው ናት።", "She is a very good person.", "PDF L2 p.1; ሀ.6"),
    w("ፖሊስ", "polis", "police officer", "noun", "People and jobs", "vocabulary", "እሷ ፖሊስ ነች።", "She is a police officer.", "PDF L2 ሀ.9"),
    w("ቤተሰብ", "bieteseb", "family", "noun", "People and jobs", "vocabulary", "ቤተሰብ ደህና ነው?", "Is the family well?", "PDF L2 p.1; ለ.16"),
    w("ጎበዝ", "gobez", "clever, hard-working, brave", "adj", "People and jobs", "vocabulary", "እሱ ጎበዝ ተማሪ ነው።", "He is a clever student.", "PDF L2 p.1; ሐ.4"),
    w("ገበሬ", "geberie", "farmer", "noun", "People and jobs", "vocabulary", "ገበሬዎች ብዙ ናቸው።", "The farmers are many.", "PDF L2 ቀ.10; SI line 40"),
    w("ቄስ", "kies", "priest", "noun", "People and jobs", "vocabulary", "እሱ ቄስ ነው።", "He is a priest.", "PDF L2 ቀ.13"),
    w("ልጅ", "lij", "child; boy/girl", "noun", "People and jobs", "vocabulary", "ልጆች ተማሪዎች ናቸው።", "The children are students.", "PDF L2 ቀ.12"),
    // --- Places and things ---
    w("ትምህርት ቤት", "timhirt biet", "school", "noun", "Places and things", "vocabulary", "ትምህርት ቤት ትልቅ ነው።", "The school is big.", "PDF L2 p.1; ቀ.1"),
    w("ሥራ", "sira", "work, job", "noun", "Places and things", "vocabulary", "ሥራ እንዴት ነው?", "How is work?", "PDF L2 p.1; ለ.17", { accept: ["ስራ"] }),
    w("መጽሐፍ", "metshaf", "book", "noun", "Places and things", "vocabulary", "መጽሐፍ ትፈልጋለህ?", "Do you want a book?", "PDF L2 p.1; ሠ.6", { accept: ["መፅሐፍ", "መጽሀፍ"] }),
    w("እርሳስ", "irsas", "pencil", "noun", "Places and things", "vocabulary", "እርሳስ እፈልጋለሁ።", "I want a pencil.", "PDF L2 p.1; ሠ.6"),
    w("ስክሪብቶ", "skribto", "pen", "noun", "Places and things", "vocabulary", "ስክሪብቶ ትፈልጊያለሽ?", "Do you (f.) want a pen?", "PDF L2 p.1"),
    w("ቤት", "biet", "house, home", "noun", "Places and things", "vocabulary", "ቤቶች ትልቅ ናቸው።", "The houses are big.", "PDF L2 ቀ.3; SI line 33"),
    w("ዛፍ", "zaf", "tree", "noun", "Places and things", "vocabulary", "ዛፎች ብዙ ናቸው።", "There are many trees.", "PDF L2 ቀ.4; SI line 35"),
    w("ክፍል", "kifil", "room, classroom", "noun", "Places and things", "vocabulary", "ክፍል ትንሽ ነው።", "The room is small.", "PDF L2 ቀ.9"),
    w("ወንበር", "wenber", "chair", "noun", "Places and things", "vocabulary", "ወንበሮች አራት ናቸው።", "There are four chairs.", "PDF L2 ቀ.14"),
    w("ከበሮ", "kebero", "drum", "noun", "Places and things", "vocabulary", "ከበሮ ትልቅ ነው።", "The drum is big.", "PDF L2 ቀ.15; VB line 225"),
    w("ልብስ", "libs", "clothes, dress", "noun", "Places and things", "vocabulary", "ልብሶች ቆንጆ ናቸው።", "The clothes are beautiful.", "PDF L2 በ.1"),
    w("ቦርሳ", "borsa", "bag", "noun", "Places and things", "vocabulary", "ቦርሳ እፈልጋለሁ።", "I want a bag.", "PDF L2 በ.6"),
    w("መስኮት", "meskot", "window", "noun", "Places and things", "vocabulary", "መስኮቶች ትልቅ ናቸው።", "The windows are big.", "PDF L2 በ.11"),
    w("አገር", "ager", "country", "noun", "Places and things", "vocabulary", "አገር ቆንጆ ነው።", "The country is beautiful.", "PDF L2 ቀ.11"),
    w("ሐኪም ቤት", "hakim biet", "clinic, hospital", "noun", "Places and things", "vocabulary", "ሐኪም ቤት ሩቅ ነው?", "Is the clinic far?", "PDF L2 በ.5; PDF L4 ለ.7", { accept: ["ሀኪም ቤት"] }),
    w("አውቶቡስ", "awtobus", "bus", "noun", "Places and things", "vocabulary", "አውቶቡሶች ብዙ ናቸው።", "There are many buses.", "PDF L2 በ.10"),
    w("አበባ", "abeba", "flower", "noun", "Places and things", "vocabulary", "አበቦች ቆንጆ ናቸው።", "The flowers are beautiful.", "PDF L2 በ.9"),
    w("ላም", "lam", "cow", "noun", "Places and things", "vocabulary", "ላሞች ትልቅ ናቸው።", "The cows are big.", "PDF L2 በ.12"),
    w("በሬ", "berie", "ox", "noun", "Places and things", "vocabulary", "በሬዎች ሁለት ናቸው።", "There are two oxen.", "PDF L2 በ.13"),
    w("በግ", "beg", "sheep", "noun", "Places and things", "vocabulary", "በጎች ትንሽ ናቸው።", "The sheep are small.", "PDF L2 በ.14"),
    w("ፍየል", "fiyel", "goat", "noun", "Places and things", "vocabulary", "ፍየሎች ብዙ ናቸው።", "There are many goats.", "PDF L2 በ.15"),
    w("ቡና", "buna", "coffee", "noun", "Places and things", "vocabulary", "ቡና እፈልጋለሁ።", "I want coffee.", "PDF L2 ሠ.11; VB line 222"),
    w("ሻይ", "shay", "tea", "noun", "Places and things", "vocabulary", "ሻይ አልፈልግም።", "I do not want tea.", "PDF L2 ሠ.11; VB line 219"),
    // --- Describing ---
    w("ጥሩ", "tiru", "good", "adj", "Describing", "vocabulary", "እሷ ጥሩ ሐኪም ናት።", "She is a good doctor.", "PDF L2 p.1; ሐ.2"),
    w("ትልቅ", "tilik", "big; grown-up, important", "adj", "Describing", "vocabulary", "ማርታ ትልቅ ሰው ናት።", "Martha is an important person.", "PDF L2 p.1; ሀ.10"),
    w("ትንሽ", "tinish", "small; a little", "adj", "Describing", "vocabulary", "ትንሽ መጽሐፍ እፈልጋለሁ።", "I want a small book.", "PDF L2 p.1; ረ.11"),
    w("ቆንጆ", "konjo", "beautiful, nice", "adj", "Describing", "vocabulary", "ሰብለ ቆንጆ ናት።", "Seble is beautiful.", "PDF L2 p.1; ሠ.3"),
    w("በጣም", "betam", "very", "adv", "Describing", "vocabulary", "እሷ በጣም ጥሩ ሰው ናት።", "She is a very good person.", "PDF L2 p.1; ሀ.6"),
    w("ደህና", "dehna", "fine, well, OK", "adj", "Describing", "vocabulary", "ደህና ነኝ።", "I am fine.", "PDF L2 p.1; መ.9"),
    w("ልክ", "lik", "correct, right; exactly", "adj", "Describing", "vocabulary", "ልክ ነው።", "That is right.", "PDF L2 p.1"),
    // --- Nationalities ---
    w("ኬንያዊ", "kienyawi", "Kenyan (m.); ኬንያዊት (f.)", "adj", "Nationalities", "vocabulary", "አንቺ ኬንያዊት ነሽ?", "Are you (f.) Kenyan?", "PDF L2 p.1; ሀ.3", { forms: [{ am: "ኬንያዊት", tr: "kienyawit", en: "Kenyan (f.)" }, { am: "ኬንያዊያን", tr: "kienyawiyan", en: "Kenyans" }], accept: ["ኬንያዊት"] }),
    w("ሱዳናዊ", "sudanawi", "Sudanese (m.); ሱዳናዊት (f.)", "adj", "Nationalities", "vocabulary", "እኔ ሱዳናዊት ነኝ።", "I am Sudanese (f.).", "PDF L2 ሀ.3; በ.4", { forms: [{ am: "ሱዳናዊት", tr: "sudanawit", en: "Sudanese (f.)" }, { am: "ሱዳናዊያን", tr: "sudanawiyan", en: "Sudanese people" }], accept: ["ሱዳናዊት"] }),
    w("አሜሪካዊ", "amerikawi", "American (m.); አሜሪካዊት (f.)", "adj", "Nationalities", "vocabulary", "አሜሪካዊ ነህ?", "Are you American?", "PDF L2 ለ.4; SI line 5", { forms: [{ am: "አሜሪካዊት", tr: "amerikawit", en: "American (f.)" }], accept: ["አሜሪካዊት"] }),
    w("ኢትዮጵያዊ", "ityopiyawi", "Ethiopian (m.); ኢትዮጵያዊት (f.)", "adj", "Nationalities", "vocabulary", "እኔ አሜሪካዊና ኢትዮጵያዊ ነኝ።", "I am American and Ethiopian.", "SI line 5", { forms: [{ am: "ኢትዮጵያዊት", tr: "ityopiyawit", en: "Ethiopian (f.)" }], accept: ["ኢትዮጵያዊት"] }),
    w("ምናዊ", "minawi", "of what nationality? (m.); ምናዊት (f.); ምናዊያን (pl.)", "adj", "Nationalities", "vocabulary", "ምናዊ ነህ?", "What nationality are you?", "PDF L2 p.1; ለ.1", { accept: ["ምናዊት", "ምናዊያን"] }),
    // --- Question words and little words (grammar section deck) ---
    w("ማን", "man", "who", "pron", "Question words", "grammar", "ማን ነህ?", "Who are you?", "PDF L2 p.1; ለ.3"),
    w("ምን", "min", "what", "pron", "Question words", "grammar", "ምን ትፈልጋለህ?", "What do you want?", "PDF L2 p.1; ለ.5"),
    w("ምንድን", "mindin", "what (before ነው)", "pron", "Question words", "grammar", "አንተ ምንድን ነህ?", "What are you? (your job)", "PDF L2 p.1; ለ.8"),
    w("የት", "yet", "where", "adv", "Question words", "grammar", "የት ነህ?", "Where are you?", "PDF L2 p.1; ለ.6"),
    w("ከየት", "keyet", "from where", "adv", "Question words", "grammar", "ከየት ነው?", "Where is it from?", "PDF L2 ለ.18"),
    w("ወዴት", "wediet", "to where", "adv", "Question words", "grammar", "ወዴት ነው?", "Where to?", "PDF L2 ለ.19"),
    w("እንደምን", "indemin", "how", "adv", "Question words", "grammar", "እንደምን ናችሁ?", "How are you (pl.)?", "PDF L2 ሀ.4"),
    w("እንዴት", "indiet", "how", "adv", "Question words", "grammar", "እንዴት ነህ?", "How are you?", "PDF L2 መ.9"),
    w("ስንት", "sint", "how many, how much", "pron", "Question words", "grammar", "ስንት ብር ነው?", "How much (birr) is it?", "PDF L3 ለ.9; PDF L5 ሠ.25"),
    w("ወይስ", "weyis", "or (in questions)", "conj", "Little words", "grammar", "እሱ ተማሪ ነው ወይስ አስተማሪ?", "Is he a student or a teacher?", "PDF L2 p.1; ለ.9"),
    w("ወይም", "weyim", "or (in statements)", "conj", "Little words", "grammar", "ቡና ወይም ሻይ።", "Coffee or tea.", "PDF L2 p.1; ረ.3"),
    w("እና", "inna", "and (also -ና)", "conj", "Little words", "grammar", "ማርታ እና ሰብለ ተማሪዎች ናቸው።", "Martha and Seble are students.", "PDF L2 p.1; VB line 168", { accept: ["ና"] }),
    w("አዎ", "awo", "yes", "adv", "Little words", "grammar", "አዎ፤ እኔ ሐኪም ነኝ።", "Yes, I am a doctor.", "PDF L2 p.1; ሀ.2"),
    w("አይ", "ay", "no", "adv", "Little words", "grammar", "አይ፤ እኔ ኬንያዊት አይደለሁም።", "No, I am not Kenyan.", "PDF L2 p.1; ሀ.3"),
    w("ነው", "new", "is (he/it)", "verb", "Little words", "grammar", "እሱ አስተማሪ ነው።", "He is a teacher.", "PDF L2 p.1"),
    w("አይደለም", "aydellem", "is not (he/it)", "verb", "Little words", "grammar", "እሱ ተማሪ አይደለም።", "He is not a student.", "PDF L2 p.1"),
    // --- Wanting ---
    w("እፈልጋለሁ", "ifelligalehu", "I want", "verb", "Wanting", "vocabulary", "ቡና እፈልጋለሁ።", "I want coffee.", "PDF L2 p.1; ሠ.11"),
    w("አልፈልግም", "alfelligim", "I do not want", "verb", "Wanting", "vocabulary", "ሻይ አልፈልግም።", "I do not want tea.", "PDF L2 p.1; ሠ.11"),
    w("ትፈልጋለህ", "tifelligaleh", "you (m.) want", "verb", "Wanting", "vocabulary", "ምን ትፈልጋለህ?", "What do you (m.) want?", "PDF L2 p.1; ለ.5"),
    w("ትፈልጊያለሽ", "tifelligiyalesh", "you (f.) want", "verb", "Wanting", "vocabulary", "ቡና ትፈልጊያለሽ?", "Do you (f.) want coffee?", "PDF L2 p.1"),
    // --- Greetings and phrases (together section deck) ---
    w("ሰላም", "selam", "hello; peace", "expr", "Greetings and phrases", "together", "ሰላም ነው?", "Is everything peaceful? (all well?)", "PDF L2 p.1; ለ.22"),
    w("ጤና ይስጥልኝ", "tiena yistilign", "hello (formal greeting, literally “may He give you health”)", "expr", "Greetings and phrases", "together", "ጤና ይስጥልኝ። እኔ ሽፍን ነኝ።", "Hello. I am Shifin.", "SI line 3"),
    w("ይቅርታ", "yikirta", "sorry; excuse me", "expr", "Greetings and phrases", "together", "ይቅርታ! አንተ አበበ ነህ?", "Excuse me! Are you Abebe?", "PDF L2 p.1; ሠ.13"),
    w("አመሰግናለሁ", "amesegginalehu", "thank you", "expr", "Greetings and phrases", "together", "አመሰግናለሁ ማርታ!", "Thank you, Martha!", "PDF L2 p.1; ሠ.14"),
    w("እግዚአብሔር ይመስገን", "igziabhier yimesgen", "thank God (reply to “how are you?”)", "expr", "Greetings and phrases", "together", "ደህና ነን፤ እግዚአብሔር ይመስገን።", "We are fine, thank God.", "PDF L2 p.1; ሀ.4", { accept: ["እግዚአብሔር ይመስገን"] }),
    w("ደህና ነው", "dehna new", "it is fine; he is fine", "expr", "Greetings and phrases", "together", "ቤተሰብ ደህና ነው።", "The family is fine.", "PDF L2 p.1"),
    w("ደህና ነኝ", "dehna negn", "I am fine", "expr", "Greetings and phrases", "together", "እንዴት ነህ? ደህና ነኝ።", "How are you? I am fine.", "PDF L2 መ.9"),
    w("ይኸው ነው", "yikhew new", "that's it, that's all", "expr", "Greetings and phrases", "together", "ይኸው ነው። አመሰግናለሁ።", "That's all. Thank you.", "SI line 8"),
    // --- Names ---
    w("ማርታ", "Marta", "Martha (woman's name)", "name", "Names", "story", "ማርታ ተማሪ ነች?", "Is Martha a student?", "PDF L2 p.1; ለ.7"),
    w("ሰብለ", "Seble", "Seble (woman's name)", "name", "Names", "story", "ሰብለ ቆንጆ ናት።", "Seble is beautiful.", "PDF L2 p.1; ሠ.3"),
    w("አበበ", "Abebe", "Abebe (man's name)", "name", "Names", "story", "አንተ አለሙ ነህ ወይስ አበበ?", "Are you Alemu or Abebe?", "PDF L2 p.1; ለ.11"),
    w("አለሙ", "Alemu", "Alemu (man's name)", "name", "Names", "story", "አለሙ፤ ደህና ነህ?", "Alemu, are you well?", "PDF L2 ለ.13"),
    // --- Story words (new, glossed) ---
    w("ገበያ", "gebeya", "market; shopping", "noun", "Story words", "story", "ገበያ (Shopping)", "market", "PDF L2 ተ.2; PDF L3 p.5"),
    w("ብር", "birr", "birr (Ethiopian money); silver", "noun", "Story words", "story", "ስንት ብር ነው?", "How many birr is it?", "PDF L5 p.9; VB line 193"),
    w("እሺ", "ishi", "OK, all right", "expr", "Story words", "story", "እሺ። አመሰግናለሁ።", "OK. Thank you.", "FSI Vol. 1 Unit 2 (not in the learner's files)"),
    w("አሁን", "ahun", "now", "adv", "Story words", "story", "አሁን ፒያሳ ናቸው።", "Now they are at Piassa.", "PDF L6 ረ.24"),
    w("አማርኛ", "amarigna", "Amharic", "noun", "Story words", "story", "አማርኛ መጽሐፍ እፈልጋለሁ።", "I want an Amharic book.", "PDF L5 ሐ.21"),
    // --- Numbers (culture section deck, with time) ---
    w("አንድ", "and", "one", "number", "Numbers", "culture", "አንድ ስክሪብቶ እፈልጋለሁ።", "I want one pen.", "FSI Vol. 1; PDF L5 ሐ.26 (አንድ)"),
    w("ሁለት", "hulet", "two", "number", "Numbers", "culture", "ሁለት ሰዓት", "two o'clock", "SI line 18"),
    w("ሦስት", "sost", "three", "number", "Numbers", "culture", "ሦስት መጽሐፍ እፈልጋለሁ።", "I want three books.", "SI line 25; PDF L2 ሠ.15", { accept: ["ሶስት"] }),
    w("አራት", "arat", "four", "number", "Numbers", "culture", "አራት ወንበር", "four chairs", "PDF L2 ረ.14"),
    w("አምስት", "amist", "five", "number", "Numbers", "culture", "ሁለት ሰዓት ከአምስት", "five past two", "SI line 19"),
    w("ስድስት", "sidist", "six", "number", "Numbers", "culture", "ስድስት ሰዓት", "six o'clock (noon, Ethiopian)", "FSI Vol. 1"),
    w("ሰባት", "sebat", "seven", "number", "Numbers", "culture", "ሰባት ሰዓት", "seven o'clock", "FSI Vol. 1"),
    w("ስምንት", "simint", "eight", "number", "Numbers", "culture", "ስምንት ሰዓት", "eight o'clock", "FSI Vol. 1"),
    w("ዘጠኝ", "zetegn", "nine", "number", "Numbers", "culture", "ዘጠኝ ወንበሮች", "nine chairs", "PDF L4 ሠ.11"),
    w("አሥር", "asir", "ten", "number", "Numbers", "culture", "አሥር ብር", "ten birr", "FSI Vol. 1", { accept: ["አስር"] }),
    w("አሥራ አንድ", "asra and", "eleven", "number", "Numbers", "culture", "አሥራ አንድ ሰዓት", "eleven o'clock", "FSI Vol. 1", { accept: ["አስራ አንድ"] }),
    w("ሃያ", "haya", "twenty", "number", "Numbers", "culture", "ሃያ ብር", "twenty birr", "FSI Vol. 1"),
    w("ሠላሳ", "selasa", "thirty", "number", "Numbers", "culture", "ሠላሳ ብር", "thirty birr", "FSI Vol. 1", { accept: ["ሰላሳ"] }),
    w("አርባ", "arba", "forty", "number", "Numbers", "culture", "አርባ ብር", "forty birr", "FSI Vol. 1"),
    w("ሃምሳ", "hamsa", "fifty", "number", "Numbers", "culture", "ሃምሳ ብር", "fifty birr", "FSI Vol. 1", { accept: ["አምሳ"] }),
    w("ሥልሳ", "silsa", "sixty", "number", "Numbers", "culture", "የእናቴ ዕድሜ ሥልሳ ነው።", "My mother's age is sixty.", "PDF L3 ሠ.19", { accept: ["ስልሳ", "ስድሳ"] }),
    w("ሰባ", "seba", "seventy", "number", "Numbers", "culture", "ሰባ ብር", "seventy birr", "FSI Vol. 1"),
    w("ሰማንያ", "semanya", "eighty", "number", "Numbers", "culture", "ሰማንያ ብር", "eighty birr", "FSI Vol. 1"),
    w("ዘጠና", "zetena", "ninety", "number", "Numbers", "culture", "ዕድሜያቸው ዘጠና ነው።", "Their (polite: her) age is ninety.", "PDF L3 ሠ.20"),
    w("መቶ", "meto", "hundred", "number", "Numbers", "culture", "መቶ ሃምሳ ብር ነው።", "It is 150 birr.", "FSI Vol. 1"),
    w("ሺ", "shi", "thousand", "number", "Numbers", "culture", "ሁለት ሺ ብር", "two thousand birr", "FSI Vol. 1", { accept: ["ሺህ"] }),
    // --- Time ---
    w("ሰዓት", "seat", "hour; o'clock; watch, clock", "noun", "Time", "culture", "ሁለት ሰዓት ተኩል", "half past two", "SI line 21; VB line 196"),
    w("ከሩብ", "ke-rub", "quarter past", "expr", "Time", "culture", "ሁለት ሰዓት ከሩብ", "quarter past two", "SI line 20"),
    w("ተኩል", "tekul", "half past", "expr", "Time", "culture", "ሁለት ሰዓት ተኩል", "half past two", "SI line 21"),
    w("ጉዳይ", "guday", "to (minutes to the hour); matter", "expr", "Time", "culture", "ለሦስት ሰዓት ሃያ ጉዳይ", "twenty to three", "SI line 23"),
    w("ሩብ ጉዳይ", "rub guday", "quarter to", "expr", "Time", "culture", "ለሦስት ሰዓት ሩብ ጉዳይ", "quarter to three", "SI line 24"),
    w("ጠዋት", "tewat", "morning", "noun", "Time", "culture", "ጠዋት ጠዋት", "every morning", "PDF L6 p.15"),
    w("ከሰዓት በኋላ", "keseat behuala", "in the afternoon", "expr", "Time", "culture", "ከሰዓት በኋላ አማርኛ አጠናለሁ።", "In the afternoon I study Amharic.", "PDF L6 p.15; ለ.7"),
    w("ማታ", "mata", "evening", "noun", "Time", "culture", "ማታ ማታ", "every evening", "PDF L6 ለ.8"),
    w("ቀን", "ken", "day; daytime", "noun", "Time", "culture", "ዛሬ ቀኑ ሐሙስ ነው።", "Today is Thursday.", "SI line 29; PDF L4 ሠ.2"),
    w("ሌሊት", "lielit", "night", "noun", "Time", "culture", "ሌሊት", "night", "SI line 30"),
    w("ዛሬ", "zarie", "today", "adv", "Time", "culture", "ዛሬ ሽፍን ቦሌ ናት።", "Today Shifin is in Bole.", "VB line 154; PDF L5 p.9")
  ];
  const id = am => { const v = V.find(x => x.am === am); if (!v) throw new Error("no vocab " + am); return v.id; };
  const ids = (...ams) => ams.map(id);

  const L = {
    id: "lesson02", number: 2, titleAm: "ትምህርት ሁለት", titleEn: "Lesson 2", subtitleEn: "Who are you? People, jobs, nationalities, numbers and time",
    theme: { en: "Personal relations: meeting people", am: "ሰዎችን ማወቅ" },
    sectionThemes: {
      vocabulary: { en: "People, jobs and nationalities", am: "ሰዎች፣ ሥራ እና ዜግነት" },
      story: { en: "Meeting new people and shopping", am: "አዳዲስ ሰዎችን ማግኘት እና ገበያ" },
      culture: { en: "Numbers and Ethiopian time", am: "ቁጥሮች እና የኢትዮጵያ ሰዓት" },
      grammar: { en: "Asking and answering about people", am: "ስለ ሰዎች መጠየቅ እና መመለስ" },
      together: { en: "Greetings and introducing yourself", am: "ሰላምታ እና ራስን ማስተዋወቅ" }
    },
    goals: [
      { am: "ራሴን ማስተዋወቅ እችላለሁ።", en: "I can introduce myself and say what I do." },
      { am: "ሰዎችን ስለ ስም፣ ሥራ እና አገር መጠየቅ እችላለሁ።", en: "I can ask people about their name, job and nationality." },
      { am: "ነው እና አይደለም በሁሉም ሰው መጠቀም እችላለሁ።", en: "I can use “is / am / are” and “is not” for every person." },
      { am: "ቁጥሮችን መቁጠር እና ሰዓት መናገር እችላለሁ።", en: "I can count and tell the time the Ethiopian way." },
      { am: "ገበያ ውስጥ የምፈልገውን መናገር እችላለሁ።", en: "I can say what I want when shopping." }
    ],
    warmup: [
      { am: "ማን ነህ? / ማን ነሽ?", en: "Who are you?" },
      { am: "ተማሪ ነህ ወይስ አስተማሪ?", en: "Are you a student or a teacher?" },
      { am: "አሁን ስንት ሰዓት ነው?", en: "What time is it now?" }
    ],
    vocab: V,
    // Amharic words used in this lesson that are not Lesson 2 vocabulary. See the note in
    // content/lesson01.js: every word must be taught or listed here, so a typo cannot hide.
    allowWords: [
      // words inside goal labels, which are signposts rather than content to learn
      "በሁሉም", "ውስጥ", "የምፈልገውን", "ንግግር", "ቀላል",
      // words from later lessons used inside a vocabulary example sentence
      "ብዙ", "ሩቅ", "ዕድሜ", "ዕድሜያቸው", "አጠናለሁ", "እጀምራለሁ", "ትሄዳለች", "ይጠይቃሉ", "መኪና", "መኪናዎች",
      // words used only in the culture reading on Ethiopian time and the calendar
      "ይጀምራል", "የአውሮፓ", "ስለዚህ", "ይላሉ", "ወር", "ዓመት", "ጳጉሜ", "ጳጉሜን", "መስከረም", "ከጣልያንኛ", "የሉም",
      // plural forms produced by the rules taught in this lesson, and accepted spelling variants
      "አሜሪካዊያን", "አሜሪካውያን", "ኬንያውያን",
      // a deliberately wrong option in the plural multiple-choice question (l02-g3-1)
      "ዛፍያን"
    ],
    sections: {}
  };

  // ================= VOCABULARY =================
  L.sections.vocabulary = {
    deck: V.filter(v => v.section === "vocabulary").map(v => v.id),
    practice: [
      { id: "l02-vocab-p1", type: "oddOneOut", prompt: "Which word does not belong?", options: ["ተማሪ", "አስተማሪ", "መጽሐፍ", "ሐኪም"], answer: 2, explanation: "ተማሪ, አስተማሪ and ሐኪም are people; መጽሐፍ (book) is a thing.", source: "original" },
      { id: "l02-vocab-p2", type: "oddOneOut", prompt: "Which word does not belong?", options: ["ኬንያዊት", "ሱዳናዊ", "ወንበር", "አሜሪካዊ"], answer: 2, explanation: "Three are nationalities; ወንበር (chair) is furniture.", source: "original" },
      { id: "l02-vocab-p3", type: "oddOneOut", prompt: "Which word does not belong?", options: ["ላም", "በግ", "ፍየል", "ቦርሳ"], answer: 3, explanation: "ላም, በግ and ፍየል are animals; ቦርሳ (bag) is not.", source: "original" },
      { id: "l02-vocab-p4", type: "matching", prompt: "Match the Amharic word with its English meaning.", pairs: [{ left: "ትምህርት ቤት", right: "school" }, { left: "ሠራተኛ", right: "worker" }, { left: "እርሳስ", right: "pencil" }, { left: "ቤተሰብ", right: "family" }, { left: "ጎበዝ", right: "clever" }, { left: "ትንሽ", right: "small" }, { left: "ቆንጆ", right: "beautiful" }, { left: "ስክሪብቶ", right: "pen" }], explanation: "All eight words are from the Lesson 2 vocabulary list.", source: "PDF L2 p.1" },
      { id: "l02-vocab-p5", type: "matching", prompt: "Match each question with its answer.", pairs: [{ left: "ማን ነህ?", right: "እኔ አበበ ነኝ።" }, { left: "ምናዊ ነሽ?", right: "ኬንያዊት ነኝ።" }, { left: "ምን ትፈልጋለህ?", right: "ቡና እፈልጋለሁ።" }, { left: "እንደምን ናችሁ?", right: "ደህና ነን።" }, { left: "ተማሪ ነው ወይስ አስተማሪ?", right: "አስተማሪ ነው።" }, { left: "ሥራ እንዴት ነው?", right: "ሥራ ጥሩ ነው።" }], explanation: "Question word first, answer with the matching form of ነው.", source: "PDF L2 ለ" },
      { id: "l02-vocab-p6", type: "fillDialogue", prompt: "Complete the dialogue with words from the bank. Check all blanks at once.", lines: [{ speaker: "አበበ", text: "ሰላም። እኔ አበበ ___። አንቺ ማን ___?" }, { speaker: "ሰብለ", text: "እኔ ሰብለ ነኝ። አንተ ___ ነህ?" }, { speaker: "አበበ", text: "አይ፤ እኔ ተማሪ ___። እኔ ___ ነኝ።" }, { speaker: "ሰብለ", text: "በጣም ___! እኔ ሐኪም ነኝ።" }], bank: ["ነኝ", "ነሽ", "ተማሪ", "አይደለሁም", "አስተማሪ", "ጥሩ"], answer: ["ነኝ", "ነሽ", "ተማሪ", "አይደለሁም", "አስተማሪ", "ጥሩ"], explanation: "ነኝ = I am; ነሽ = you (f.) are; አይደለሁም = I am not.", source: "original (patterns from PDF L2 ሀ, ለ)" },
      { id: "l02-vocab-p7", type: "type", prompt: "Give the plural of ትምህርት ቤት.", answer: "ትምህርት ቤቶች", answerTr: "timhirt bietoch", explanation: "Consonant-final noun: -ኦች.", source: "PDF L2 ቀ.1" },
      { id: "l02-vocab-p8", type: "type", prompt: "Give the plural of ስክሪብቶ.", answer: "ስክሪብቶዎች", answerTr: "skribtowoch", explanation: "Vowel-final noun: -ዎች.", source: "PDF L2 ቀ.5" },
      { id: "l02-vocab-p9", type: "type", prompt: "Give the plural of አሜሪካዊት.", answer: "አሜሪካዊያን", answerTr: "amerikawiyan", accept: ["አሜሪካውያን"], explanation: "Nationalities take -ዊያን (compare ሱዳናዊያን in exercise በ.4).", source: "PDF L2 ቀ.8" },
      { id: "l02-vocab-p10", type: "type", prompt: "Give the singular of ልብሶች.", answer: "ልብስ", answerTr: "libs", explanation: "Remove -ኦች; the last letter returns to the 6th order.", source: "PDF L2 በ.1" },
      { id: "l02-vocab-p11", type: "type", prompt: "Give the singular of አውቶቡሶች.", answer: "አውቶቡስ", answerTr: "awtobus", explanation: "Remove -ኦች.", source: "PDF L2 በ.10" },
      { id: "l02-vocab-p12", type: "type", prompt: "Give the singular of በሬዎች.", answer: "በሬ", answerTr: "berie", explanation: "Remove -ዎች.", source: "PDF L2 በ.13" },
      { id: "l02-vocab-p13", type: "open", prompt: "Make a sentence with each word: እፈልጋለሁ, ወይስ, ቆንጆ.", modelAnswer: "ቡና እፈልጋለሁ። ሻይ ትፈልጋለህ ወይስ ቡና? ሰብለ ቆንጆ ናት።", modelAnswerEn: "I want coffee. Do you want tea or coffee? Seble is beautiful.", checklist: ["Each sentence ends with ። or ?", "ወይስ is used in a question", "The verb comes at the end of the sentence"], source: "PDF L2 ረ.1, 2, 12" },
      { id: "l02-vocab-p14", type: "open", prompt: "Make a sentence with each word: ሐኪም, አይደለም, የት.", modelAnswer: "እሷ ሐኪም ናት። እሱ ተማሪ አይደለም። ትምህርት ቤት የት ነው?", modelAnswerEn: "She is a doctor. He is not a student. Where is the school?", checklist: ["ናት/ነው agrees with the subject", "አይደለም is used with a masculine subject", "የት comes before ነው"], source: "PDF L2 ረ.7, 9, 16" }
    ],
    communication: [
      { id: "l02-vocab-c1", type: "rolePlay", prompt: "Role-play: you meet ማርታ for the first time. Choose your replies.", partnerName: "ማርታ", meName: "እኔ", start: "start",
        nodes: {
          start: { partner: "ሰላም! እንደምን ነሽ?", partnerEn: "Hello! How are you?", choices: [{ text: "ደህና ነኝ፤ እግዚአብሔር ይመስገን። አንቺስ?", en: "I'm fine, thank God. And you?", next: "n1" }, { text: "ሰላም። ደህና ነኝ። አንቺ ማን ነሽ?", en: "Hello. I'm fine. Who are you?", next: "n2" }] },
          n1: { partner: "እኔም ደህና ነኝ። እኔ ማርታ ነኝ። አንቺ ማን ነሽ?", partnerEn: "I am fine too. I am Martha. Who are you?", choices: [{ text: "እኔ ሽፍን ነኝ።", en: "I am Shifin.", next: "n3" }] },
          n2: { partner: "እኔ ማርታ ነኝ። አንተስ?", partnerEn: "I am Martha. And you?", choices: [{ text: "እኔ ሽፍን ነኝ።", en: "I am Shifin.", next: "n3" }] },
          n3: { partner: "ሽፍን፣ ምናዊት ነሽ? ኬንያዊት ነሽ?", partnerEn: "Shifin, what nationality are you? Are you Kenyan?", choices: [{ text: "አይ፤ ኬንያዊት አይደለሁም። አሜሪካዊትና ኢትዮጵያዊት ነኝ።", en: "No, I am not Kenyan. I am American and Ethiopian.", next: "n4" }, { text: "አዎ፤ ኬንያዊት ነኝ።", en: "Yes, I am Kenyan.", next: "n4b" }] },
          n4b: { partner: "በጣም ጥሩ! ኬንያ ቆንጆ አገር ነው። አንቺ ምንድን ነሽ?", partnerEn: "Very good! Kenya is a beautiful country. What do you do?", choices: [{ text: "እኔ ተማሪ ነኝ።", en: "I am a student.", next: "n5" }, { text: "እኔ ተመራማሪ ነኝ።", en: "I am a researcher.", next: "n5" }] },
          n4: { partner: "በጣም ጥሩ! አንቺ ምንድን ነሽ? ተማሪ ነሽ?", partnerEn: "Very good! What do you do? Are you a student?", choices: [{ text: "አይ፤ ተማሪ አይደለሁም። እኔ ተመራማሪ ነኝ።", en: "No, I am not a student. I am a researcher.", next: "n5" }, { text: "አዎ፤ ተማሪ ነኝ። አንቺስ? አስተማሪ ነሽ?", en: "Yes, I am a student. And you? Are you a teacher?", next: "n5" }] },
          n5: { partner: "እኔ አስተማሪ ነኝ። ሥራ እንዴት ነው?", partnerEn: "I am a teacher. How is work?", typed: true, model: "ሥራ ጥሩ ነው፤ በጣም ጥሩ ነው።", next: "end" },
          end: { partner: "ጥሩ! እንኳን ደህና መጣሽ፣ ሽፍን።", partnerEn: "Good! Welcome, Shifin.", end: true, note: "Try again and choose the other branch." }
        }, source: "original (patterns from PDF L2 ለ, SI)" },
      { id: "l02-vocab-c2", type: "open", prompt: "Write-it: introduce yourself in 4 or 5 sentences (greeting, name, nationality, job, where you live).", modelAnswer: "ጤና ይስጥልኝ። እኔ ሽፍን ነኝ። እኔ አሜሪካዊትና ኢትዮጵያዊት ነኝ። እኔ ተመራማሪ ነኝ። እኔ ዴንቨር ኮሎራዶ እኖራለሁ። ይኸው ነው። አመሰግናለሁ።", modelAnswerEn: "Hello. I am Shifin. I am American and Ethiopian. I am a researcher. I live in Denver, Colorado. That's it. Thank you.", checklist: ["Used ነኝ after every noun about myself", "Named my nationality with -ዊ / -ዊት", "Said my job", "Ended with አመሰግናለሁ or ይኸው ነው"], source: "SI lines 3–9" },
      { id: "l02-vocab-c3", type: "tutorCard", title: "Introduce yourself and ask about your partner", task: "With a teacher or friend: greet them, introduce yourself, then ask three questions (name, nationality, job). Swap roles.", phrases: [{ am: "ጤና ይስጥልኝ።", en: "Hello." }, { am: "እኔ … ነኝ።", en: "I am …" }, { am: "ማን ነህ? / ማን ነሽ?", en: "Who are you?" }, { am: "ምናዊ ነህ? / ምናዊት ነሽ?", en: "What nationality are you?" }, { am: "ምንድን ነህ? / ምንድን ነሽ?", en: "What do you do?" }, { am: "ሥራ እንዴት ነው?", en: "How is work?" }], modelAnswers: [{ am: "እኔ ማርታ ነኝ። ኢትዮጵያዊት ነኝ። አስተማሪ ነኝ።", en: "I am Martha. I am Ethiopian. I am a teacher." }, { am: "እኔ አበበ ነኝ። ተማሪ ነኝ። ሥራ ጥሩ ነው።", en: "I am Abebe. I am a student. Work is good." }], source: "original" }
    ],
    canDo: { id: "l02-vocab-cando", type: "canDo", source: "original", statement: { am: "ራሴን ማስተዋወቅ እችላለሁ።", en: "I can introduce myself and say what I do." }, task: { type: "type", prompt: "Prove it: write “I am a doctor. I am not a student.” in Amharic.", answer: "እኔ ሐኪም ነኝ። እኔ ተማሪ አይደለሁም።", accept: ["ሐኪም ነኝ። ተማሪ አይደለሁም።", "እኔ ሐኪም ነኝ። ተማሪ አይደለሁም።", "ሐኪም ነኝ። እኔ ተማሪ አይደለሁም።"], answerTr: "inie hakim negn. inie temari aydellehum.", acceptTr: ["hakim negn temari aydellehum"], explanation: "ነኝ = I am; አይደለሁም = I am not.", source: "PDF L2 ሠ.1, መ.8" } }
  };

  // ================= STORY =================
  L.sections.story = {
    deck: V.filter(v => v.section === "story").map(v => v.id),
    episode: {
      title: { am: "ሽፍን በቦሌ", en: "Shifin in Bole" },
      cast: ["ሽፍን", "ማርታ", "አበበ", "ሰብለ", "ሠራተኛ"],
      lines: [
        { speaker: "", am: "ዛሬ ሽፍን ቦሌ ናት። ማርታ ቤት ናት። ማርታ አስተማሪ ናት።", en: "Today Shifin is in Bole. She is at Martha's house. Martha is a teacher." },
        { speaker: "ማርታ", am: "ሽፍን፣ እንደምን ነሽ? ደህና ነሽ?", en: "Shifin, how are you? Are you well?" },
        { speaker: "ሽፍን", am: "ደህና ነኝ፤ እግዚአብሔር ይመስገን። አንቺስ?", en: "I am fine, thank God. And you?" },
        { speaker: "ማርታ", am: "እኔም ደህና ነኝ። ይህ አበበ ነው። አበበ ጎበዝ ተማሪ ነው።", en: "I am fine too. This is Abebe. Abebe is a clever student." },
        { speaker: "ሽፍን", am: "ሰላም አበበ። እኔ ሽፍን ነኝ።", en: "Hello, Abebe. I am Shifin." },
        { speaker: "አበበ", am: "ሰላም ሽፍን። እንኳን ደህና መጣሽ! ኬንያዊት ነሽ?", en: "Hello, Shifin. Welcome! Are you Kenyan?" },
        { speaker: "ሽፍን", am: "አይ፤ እኔ ኬንያዊት አይደለሁም። እኔ አሜሪካዊትና ኢትዮጵያዊት ነኝ።", en: "No, I am not Kenyan. I am American and Ethiopian." },
        { speaker: "አበበ", am: "በጣም ጥሩ! ከየት ነሽ?", en: "Very good! Where are you from?" },
        { speaker: "ሽፍን", am: "እኔ ከዴንቨር ኮሎራዶ ነኝ። ዴንቨር በአሜሪካ ነው።", en: "I am from Denver, Colorado. Denver is in America." },
        { speaker: "አበበ", am: "አንቺ ምንድን ነሽ? ተማሪ ነሽ?", en: "What do you do? Are you a student?" },
        { speaker: "ሽፍን", am: "አይ፤ ተማሪ አይደለሁም። እኔ ተመራማሪ ነኝ። አንተስ? አንተ ምንድን ነህ?", en: "No, I am not a student. I am a researcher. And you? What do you do?" },
        { speaker: "አበበ", am: "እኔ ተማሪ ነኝ። አራት ኪሎ ተማሪ ነኝ።", en: "I am a student. I am a student at Arat Kilo." },
        { speaker: "ማርታ", am: "ይቺ ሰብለ ናት። ሰብለ ሐኪም ናት።", en: "This is Seble. Seble is a doctor." },
        { speaker: "ሽፍን", am: "ሰላም ሰብለ። አንቺ ሐኪም ነሽ? በጣም ጥሩ!", en: "Hello, Seble. You are a doctor? Very good!" },
        { speaker: "ሰብለ", am: "አዎ፤ እኔ ሐኪም ነኝ። ሥራ ቦሌ ነው። ሽፍን፣ ቤተሰብ ደህና ነው?", en: "Yes, I am a doctor. Work is in Bole. Shifin, is the family well?" },
        { speaker: "ሽፍን", am: "አዎ፤ ቤተሰብ ደህና ነው። አመሰግናለሁ። ሥራ እንዴት ነው?", en: "Yes, the family is well. Thank you. How is work?" },
        { speaker: "ሰብለ", am: "ሥራ ጥሩ ነው። ሐኪም ቤት ትልቅ ነው።", en: "Work is good. The hospital is big." },
        { speaker: "ሽፍን", am: "ማርታ አስተማሪ ናት፤ ሰብለ ሐኪም ናት፤ አበበ ተማሪ ነው። እኔ ተመራማሪ ነኝ። በጣም ጥሩ!", en: "Martha is a teacher, Seble is a doctor, Abebe is a student. I am a researcher. Very good!" },
        { speaker: "ሰብለ", am: "አዎ! አንቺ አማርኛ ተማሪ ነሽ?", en: "Yes! Are you an Amharic student?" },
        { speaker: "ሽፍን", am: "አዎ፤ እኔ አማርኛ ተማሪ ነኝ። ማርታ አስተማሪ ናት።", en: "Yes, I am an Amharic student. Martha is the teacher." },
        { speaker: "", am: "አሁን ሽፍን፣ ማርታ እና አበበ ፒያሳ ናቸው። ፒያሳ ትልቅ ገበያ ነው።", en: "Now Shifin, Martha and Abebe are at Piassa. Piassa is a big market." },
        { speaker: "ሠራተኛ", am: "ሰላም። ምን ትፈልጊያለሽ?", en: "Hello. What do you want?" },
        { speaker: "ሽፍን", am: "ሰላም። መጽሐፍ እፈልጋለሁ። አማርኛ መጽሐፍ አለ?", en: "Hello. I want a book. Is there an Amharic book?" },
        { speaker: "ሠራተኛ", am: "አዎ፤ አለ። ይህ ትልቅ መጽሐፍ ነው፤ ያ ትንሽ መጽሐፍ ነው። ትልቅ ትፈልጊያለሽ ወይስ ትንሽ?", en: "Yes, there is. This is a big book; that is a small book. Do you want the big one or the small one?" },
        { speaker: "ሽፍን", am: "ትንሽ እፈልጋለሁ። ትልቅ አልፈልግም። ስንት ብር ነው?", en: "I want the small one. I do not want the big one. How many birr is it?" },
        { speaker: "ሠራተኛ", am: "መቶ ሃምሳ ብር ነው።", en: "It is one hundred and fifty birr." },
        { speaker: "ሽፍን", am: "መቶ ሃምሳ ብር? ልክ ነው?", en: "One hundred and fifty birr? Is that right?" },
        { speaker: "ሠራተኛ", am: "አዎ፤ ልክ ነው። መቶ ሃምሳ ብር ነው።", en: "Yes, that is right. It is 150 birr." },
        { speaker: "ሽፍን", am: "እሺ። እርሳስ እና ስክሪብቶ እፈልጋለሁ።", en: "OK. I want a pencil and a pen." },
        { speaker: "ሠራተኛ", am: "እርሳስ አምስት ብር ነው። ስክሪብቶ አሥር ብር ነው። ስንት ትፈልጊያለሽ?", en: "A pencil is five birr. A pen is ten birr. How many do you want?" },
        { speaker: "ሽፍን", am: "ሁለት እርሳስ እና አንድ ስክሪብቶ እፈልጋለሁ። ስንት ብር ነው?", en: "I want two pencils and one pen. How many birr is it?" },
        { speaker: "ሠራተኛ", am: "መቶ ሰባ ብር ነው።", en: "It is one hundred and seventy birr." },
        { speaker: "ሽፍን", am: "እሺ። አመሰግናለሁ።", en: "OK. Thank you." },
        { speaker: "ሠራተኛ", am: "ምንም አይደለም። ደህና ሁኚ።", en: "You are welcome. Goodbye." },
        { speaker: "ማርታ", am: "ሽፍን፣ አማርኛ ጎበዝ ነሽ!", en: "Shifin, you are good at Amharic!" },
        { speaker: "ሽፍን", am: "አይ፤ ትንሽ ነው። ትንሽ ትንሽ።", en: "No, it is a little. Little by little." },
        { speaker: "አበበ", am: "አይ፤ በጣም ጥሩ ነው! ዛሬ ጥሩ ቀን ነው።", en: "No, it is very good! Today is a good day." },
        { speaker: "ማርታ", am: "አሁን ስንት ሰዓት ነው?", en: "What time is it now?" },
        { speaker: "አበበ", am: "አሥር ሰዓት ተኩል ነው። ወደ ቤት!", en: "It is half past ten (Ethiopian time, 4:30 in the afternoon). Home we go!" }
      ],
      glossary: { "ይህ": "this (m.)", "ይቺ": "this (f.)", "ያ": "that (m.)", "ቦሌ": "Bole (district of Addis Ababa, near the airport)", "ፒያሳ": "Piassa (old shopping district of Addis Ababa)", "አራት ኪሎ": "Arat Kilo (university district)", "ዴንቨር": "Denver", "ኮሎራዶ": "Colorado", "ተመራማሪ": "researcher", "ከዴንቨር": "from Denver (ከ = from)", "በአሜሪካ": "in America (በ = in)", "አለ": "there is; is present", "ምንም አይደለም": "you are welcome (it is nothing)", "ደህና ሁኚ": "goodbye (to a woman)", "ደህና ሁን": "goodbye (to a man)", "እኔም": "I too (-ም = also)", "እንኳን ደህና መጣሽ": "welcome! (to a woman)", "እንኳን ደህና መጣህ": "welcome! (to a man)", "አንቺስ": "and you? (f.)", "አንተስ": "and you? (m.)", "ሽፍን": "Shifin (the learner, a woman)", "ወደ": "to, toward (ወደ ቤት = home)", "ነኝ": "I am", "ነህ": "you (m.) are", "ነሽ": "you (f.) are", "ናት": "she is", "ነች": "she is", "ነን": "we are", "ናችሁ": "you (pl.) are", "ናቸው": "they are", "አይደለሁም": "I am not", "እኔ": "I", "አንተ": "you (m.)", "አንቺ": "you (f.)", "እሱ": "he", "እሷ": "she", "እኛ": "we", "እና": "and", "ስንት": "how many, how much", "ትንሽ ትንሽ": "little by little" },
      newWords: ids("ገበያ", "ብር", "እሺ", "አሁን", "አማርኛ")
    },
    expressions: [
      { group: "Greeting", am: "እንደምን ነህ? / እንደምን ነሽ?", en: "How are you? (m. / f.)" },
      { group: "Greeting", am: "ደህና ነኝ፤ እግዚአብሔር ይመስገን።", en: "I am fine, thank God." },
      { group: "Greeting", am: "እንኳን ደህና መጣሽ! / እንኳን ደህና መጣህ!", en: "Welcome! (to a woman / to a man)" },
      { group: "Introducing", am: "ይህ አበበ ነው። / ይቺ ሰብለ ናት።", en: "This is Abebe. / This is Seble." },
      { group: "Introducing", am: "እኔ ሽፍን ነኝ።", en: "I am Shifin." },
      { group: "Asking", am: "አንተ ምንድን ነህ?", en: "What do you do?" },
      { group: "Asking", am: "ከየት ነህ?", en: "Where are you from?" },
      { group: "Shopping", am: "ምን ትፈልጋለህ?", en: "What do you want?" },
      { group: "Shopping", am: "ስንት ብር ነው?", en: "How much is it?" },
      { group: "Thanking", am: "አመሰግናለሁ። — ምንም አይደለም።", en: "Thank you. — You are welcome." }
    ],
    comprehension: [
      { id: "l02-story-q1", type: "whoSaid", prompt: "Who said it?", line: "እንኳን ደህና መጣሽ! ኬንያዊት ነሽ?", options: ["ማርታ", "አበበ", "ሰብለ", "ሠራተኛ"], answer: 1, explanation: "Abebe welcomes Shifin and asks if he is Kenyan.", source: "original" },
      { id: "l02-story-q2", type: "whoSaid", prompt: "Who said it?", line: "እርሳስ አምስት ብር ነው። ስክሪብቶ አሥር ብር ነው።", options: ["ሽፍን", "ማርታ", "ሠራተኛ", "አበበ"], answer: 2, explanation: "The shop worker gives the prices.", source: "original" },
      { id: "l02-story-q3", type: "trueFalse", prompt: "True or false?", statement: "ሽፍን ኬንያዊት ናት።", answer: false, correction: "ሽፍን አሜሪካዊትና ኢትዮጵያዊት ናት።", explanation: "He says he is not Kenyan.", source: "original" },
      { id: "l02-story-q4", type: "trueFalse", prompt: "True or false?", statement: "ሰብለ ሐኪም ናት።", answer: true, explanation: "Martha introduces Seble as a doctor.", source: "original" },
      { id: "l02-story-q5", type: "trueFalse", prompt: "True or false?", statement: "ትንሹ መጽሐፍ መቶ ሰባ ብር ነው።", answer: false, correction: "ትንሹ መጽሐፍ መቶ ሃምሳ ብር ነው።", explanation: "150 birr for the book; 170 birr was the total with the pencils and pen.", source: "original" },
      { id: "l02-story-q6", type: "mcq", prompt: "አበበ ምንድን ነው?", options: ["ሐኪም", "አስተማሪ", "ተማሪ", "ሠራተኛ"], answer: 2, explanation: "አበበ ተማሪ ነው (a student at Arat Kilo).", source: "original" },
      { id: "l02-story-q7", type: "mcq", prompt: "How many pencils does Shifin want? (ስንት እርሳስ?)", options: ["አንድ", "ሁለት", "ሦስት", "አሥር"], answer: 1, explanation: "ሁለት እርሳስ እና አንድ ስክሪብቶ.", source: "original" },
      { id: "l02-story-q8", type: "order", prompt: "Put the events in order.", items: ["ሽፍን ማርታ ቤት ነው። ማርታ፡ “እንደምን ነህ?”", "አበበ፡ “እንኳን ደህና መጣሽ! ኬንያዊት ነሽ?”", "ማርታ፡ “ይቺ ሰብለ ናት። ሰብለ ሐኪም ናት።”", "ሽፍን፣ ማርታ እና አበበ ፒያሳ ናቸው።", "ሠራተኛ፡ “መቶ ሰባ ብር ነው።”"], explanation: "Greeting at Martha's → meeting Abebe → meeting Seble → Piassa → paying.", source: "original" }
    ],
    expansion: [
      { id: "l02-story-x1", type: "open", prompt: "Predict: what happens in the next episode? Write 2 or 3 short sentences (Amharic or English).", modelAnswer: "ሽፍን ወደ አራት ኪሎ ትሄዳለች። አበበ ትምህርት ቤት ነው። ሽፍን አማርኛ ተማሪ ናት።", modelAnswerEn: "Shifin goes to Arat Kilo. Abebe is at school. Shifin is an Amharic student.", checklist: ["Named a character", "Named a place from the story", "Used ነው / ናት / ናቸው correctly"], source: "original" },
      { id: "l02-story-x2", type: "open", prompt: "Your opinion: ሽፍን አማርኛ ጎበዝ ናት? አዎ ወይስ አይ? Say why in one sentence.", modelAnswer: "አዎ፤ ሽፍን ጎበዝ ናት። አማርኛ ትንሽ ትንሽ ጥሩ ነው።", modelAnswerEn: "Yes, Shifin is clever. Her Amharic is good, little by little.", checklist: ["Started with አዎ or አይ", "Gave a reason"], source: "original" },
      { id: "l02-story-x3", type: "info", prompt: "Cultural note", body: null, am: "በኢትዮጵያ ሰዎች “እንደምን ነህ?” እና “ቤተሰብ ደህና ነው?” ይጠይቃሉ። መልሱ “ደህና ነኝ፤ እግዚአብሔር ይመስገን።” ነው።", en: "In Ethiopia, greetings take time: people ask “how are you?” and then “is the family well?”, “is work well?”. The usual answer is “fine, thank God” (እግዚአብሔር ይመስገን) — you say it even on a bad day. Shopping in Piassa also starts with a greeting before any prices are discussed. Sources: FSI Amharic Basic Course Vol. 1, Unit 1 (greeting dialogues); PDF Lesson 2 ለ.13–22.", source: "FSI Vol. 1 Unit 1; PDF L2" }
    ],
    canDo: { id: "l02-story-cando", type: "canDo", source: "original", statement: { am: "ስለ ሰዎች ስም እና ሥራ ቀላል ንግግር መረዳት እችላለሁ።", en: "I can follow a simple conversation about who people are and what they do." }, task: { type: "mcq", prompt: "Read: “ይህ አለሙ ነው። አለሙ ሐኪም አይደለም፤ አስተማሪ ነው።” What is Alemu?", options: ["a doctor", "a teacher", "a student", "a worker"], answer: 1, explanation: "አስተማሪ ነው = he is a teacher.", source: "original" } }
  };

  // ================= CULTURE =================
  L.sections.culture = {
    deck: V.filter(v => v.section === "culture").map(v => v.id),
    reading: {
      title: { am: "የኢትዮጵያ ሰዓት", en: "Ethiopian time" },
      paragraphs: [
        { am: "በኢትዮጵያ ቀን ጠዋት ይጀምራል። የአውሮፓ ሰዓት 7:00 በኢትዮጵያ አንድ ሰዓት ነው። አንድ ሰዓት ጠዋት ነው፤ ስድስት ሰዓት ቀን ነው፤ አሥራ ሁለት ሰዓት ማታ ነው።", en: "In Ethiopia the day begins in the morning, at sunrise. What a European clock calls 7:00 in the morning is “one o'clock” (አንድ ሰዓት) in Ethiopia. One o'clock is early morning, six o'clock is midday, and twelve o'clock is the start of the evening." },
        { am: "የኢትዮጵያ ሰዓት እና የአውሮፓ ሰዓት ስድስት ሰዓት ናቸው። 8:00 ሁለት ሰዓት ነው። 12:00 ስድስት ሰዓት ነው። 15:00 ዘጠኝ ሰዓት ነው።", en: "The difference between the Ethiopian clock and the European clock is six hours. 8:00 is “two o'clock”; noon is “six o'clock”; 3 pm is “nine o'clock”. To convert, subtract six hours on a 12-hour clock." },
        { am: "ስለዚህ ሰዎች “ጠዋት”፣ “ቀን”፣ “ማታ” ወይም “ሌሊት” ይላሉ። “አራት ሰዓት ጠዋት” (10:00) እና “አራት ሰዓት ማታ” (22:00) አንድ አይደሉም።", en: "Because the twelve hours repeat in day and night, people add “in the morning”, “in the daytime”, “in the evening” or “at night”. “Four o'clock in the morning” (10:00 European) and “four o'clock in the evening” (22:00 European) are not the same time, so always ask which one is meant." },
        { am: "ኢትዮጵያ አሥራ ሦስት ወር አላት። አሥራ ሁለት ወር ሠላሳ ቀን ነው። ጳጉሜ አምስት ወይም ስድስት ቀን ነው። አዲስ ዓመት መስከረም አንድ ነው።", en: "Ethiopia also keeps its own calendar with thirteen months. Twelve months have thirty days; the thirteenth, ጳጉሜ (Pagume), has five days, or six in a leap year. New Year (እንቁጣጣሽ) falls on መስከረም 1, which is 11 September on the European calendar (12 September before a leap year). The year count runs seven to eight years behind the European one." }
      ]
    },
    profile: {
      title: { am: "ፒያሳ", en: "Piassa" },
      paragraphs: [
        { am: "ፒያሳ የአዲስ አበባ ገበያ ነው። ስሙ ከጣልያንኛ ነው። ፒያሳ ትልቅ እና ጥንታዊ ገበያ ነው።", en: "Piassa is the old commercial heart of Addis Ababa, in the Arada district. The name comes from the Italian word piazza (“square”); it was used during the Italian occupation of the 1930s and has stuck ever since. The district grew up around the great market of Emperor Menelik II's capital at the end of the nineteenth century, and Indian, Armenian, Greek and Ethiopian traders built shops and houses there in a mix of styles." },
        { am: "አሁን ፒያሳ አዲስ ነው። ብዙ ጥንታዊ ቤቶች የሉም።", en: "In 2024 much of old Piassa was demolished for a city redevelopment project, and many of its historic buildings are gone. The name and the shopping streets remain, so “let's meet at Piassa” is still something you will hear every day." }
      ]
    },
    checks: [
      { id: "l02-cult-1", type: "trueFalse", prompt: "True or false?", statement: "The Ethiopian day is counted from sunrise, so 7 am is “one o'clock”.", answer: true, explanation: "አንድ ሰዓት = 7:00 European.", source: "reading" },
      { id: "l02-cult-2", type: "trueFalse", prompt: "True or false?", statement: "12:00 noon is ‘አሥራ ሁለት ሰዓት’ in Ethiopian time.", answer: false, correction: "12:00 noon is ስድስት ሰዓት (six o'clock).", explanation: "Subtract six: 12 − 6 = 6.", source: "reading" },
      { id: "l02-cult-3", type: "fillBlanks", prompt: "Complete: the Ethiopian calendar has ___ months; the last one is called ___.", text: "The Ethiopian calendar has ___ months; the last one is called ___.", answer: ["አሥራ ሦስት", "ጳጉሜ"], acceptEach: [["13", "thirteen", "አስራ ሶስት", "አሥራ ሶስት", "አስራ ሦስት"], ["Pagume", "Pagumē", "ጳጉሜን"]], explanation: "13 months: 12 × 30 days + ጳጉሜ (5 or 6 days).", source: "reading" },
      { id: "l02-cult-4", type: "type", mode: "en", prompt: "Short answer: what does the name ፒያሳ come from?", answer: "the Italian word piazza (square)", accept: ["Italian", "Italian piazza", "piazza", "Italian word piazza", "from Italian"], explanation: "Italian piazza, from the occupation years of the 1930s.", source: "profile" },
      { id: "l02-cult-5", type: "open", prompt: "Opinion: is a clock that starts at sunrise a good idea? Answer in English or in simple Amharic (አዎ / አይ + one reason).", modelAnswer: "አዎ፤ ጥሩ ነው። አንድ ሰዓት ጠዋት ነው።", modelAnswerEn: "Yes, it is good. One o'clock is the morning (the day starts when the sun rises).", checklist: ["Gave an opinion", "Gave one reason"], source: "original" }
    ],
    sources: [
      "Time in Ethiopia – Wikipedia (12-hour day/night cycle starting at 6:00 EAT): https://en.wikipedia.org/wiki/Time_in_Ethiopia",
      "FSI Amharic Basic Course, Vol. 1 (public domain), lessons on telling time: https://archive.org/details/Fsi-AmharicBasicCourse-StudentText",
      "The Ethiopic Calendar, Daniel Yacob (geez.org): https://www.geez.org/Calendars/",
      "Ethiopian calendar – Wikipedia (13 months, Pagume, New Year on 11/12 September): https://en.wikipedia.org/wiki/Ethiopian_calendar",
      "France 24 / AFP, “Ethiopians mourn the destruction of historic Piassa district”, 17 April 2024: https://www.france24.com/en/live-news/20240417-ethiopians-mourn-the-destruction-of-historic-piassa-district",
      "Arada (district of Addis Ababa) – Wikipedia: https://en.wikipedia.org/wiki/Arada_(district_of_Addis_Ababa)"
    ]
  };

  // ================= GRAMMAR =================
  L.sections.grammar = {
    deck: V.filter(v => v.section === "grammar").map(v => v.id),
    points: [
      {
        id: "l02-g1", title: { am: "ተውላጠ ስም እና ነው / አይደለም", en: "Pronouns, “to be” and “not to be”" },
        explanation: "Amharic puts the verb **at the end**: እኔ ተማሪ **ነኝ** = I student am. Each person has its own form of “to be”, and a matching negative built with **አይደለ- + ending + -ም**. There are two forms for “she is”: ነች and ናት. Polite forms (እርስዎ, እሳቸው) use ነዎት / ናቸው and the plural negative አይደሉም.\n\nA question needs no extra word: just raise your voice at the end and write **?**. Answer with አዎ (yes) or አይ (no) followed by ፤.",
        table: { headers: ["Pronoun", "am / is / are", "am not / is not / are not"], rows: [["እኔ", "ነኝ", "አይደለሁም"], ["አንተ", "ነህ", "አይደለህም"], ["አንቺ", "ነሽ", "አይደለሽም"], ["እሱ", "ነው", "አይደለም"], ["እሷ", "ነች / ናት", "አይደለችም"], ["እኛ", "ነን", "አይደለንም"], ["እናንተ", "ናችሁ", "አይደላችሁም"], ["እነሱ", "ናቸው", "አይደሉም"], ["እርስዎ", "ነዎት", "አይደሉም"], ["እሳቸው", "ናቸው", "አይደሉም"]] },
        examples: [{ am: "እኔ ተማሪ ነኝ፡፡ እሱ አስተማሪ ነው፡፡", en: "I am a student. He is a teacher.", source: "PDF L2 ሀ.1" }, { am: "አንቺ ኬንያዊት ነሽ? አይ፤ እኔ ኬንያዊት አይደለሁም፡፡ ሱዳናዊት ነኝ፡፡", en: "Are you Kenyan? No, I am not Kenyan. I am Sudanese.", source: "PDF L2 ሀ.3" }, { am: "እናንተ ተማሪዎች ናችሁ? አይ፤ እኛ ተማሪዎች አይደለንም፡፡", en: "Are you students? No, we are not students.", source: "PDF L2 ሀ.7" }, { am: "እሳቸው አሜሪካዊ ናቸው? አይ፤ እሳቸው አሜሪካዊ አይደሉም፡፡", en: "Is he (polite) American? No, he is not American.", source: "PDF L2 መ.6" }],
        manualRef: true,
        practice: [
          { id: "l02-g1-1", type: "mcq", prompt: "Identify: which form goes with እሷ?", options: ["ነህ", "ናት", "ነን", "ናችሁ"], answer: 1, explanation: "እሷ takes ነች or ናት.", source: "PDF L2 p.1" },
          { id: "l02-g1-2", type: "mcq", prompt: "Identify: “እነሱ ሐኪሞች ናቸው” means…", options: ["We are doctors.", "They are doctors.", "You (pl.) are doctors.", "He is a doctor."], answer: 1, explanation: "እነሱ = they; ናቸው = are.", source: "PDF L2 ሀ.5" },
          { id: "l02-g1-3", type: "fillBlanks", prompt: "Fill in the blank (PDF exercise ሐ.1).", text: "___ ሐኪም ነው፡፡", bank: ["እሱ", "እሷ", "እኔ", "እነሱ"], answer: ["እሱ"], acceptEach: [["አበበ", "አለሙ"]], explanation: "ነው needs a masculine singular subject: እሱ (or a man's name).", source: "PDF L2 ሐ.1" },
          { id: "l02-g1-4", type: "fillBlanks", prompt: "Fill in the blanks (PDF exercise ሐ.2 and ሐ.3).", text: "እሷ ጥሩ ሐኪም ___፡፡ አንተ ተማሪ ___?", bank: ["ናት", "ነህ", "ነኝ", "ናቸው"], answer: ["ናት", "ነህ"], acceptEach: [["ነች"], []], explanation: "እሷ → ናት/ነች; አንተ → ነህ.", source: "PDF L2 ሐ.2, ሐ.3" },
          { id: "l02-g1-5", type: "fillBlanks", prompt: "Fill in the blanks (PDF exercise ሐ.4).", text: "___ ጎበዝ ተማሪ ___? አዎ፤ እሱ ጎበዝ ተማሪ ___፡፡", answer: ["እሱ", "ነው", "ነው"], acceptEach: [["አበበ", "አለሙ"], [], []], explanation: "The answer repeats the pattern: እሱ … ነው.", source: "PDF L2 ሐ.4" },
          { id: "l02-g1-6", type: "fillBlanks", prompt: "Fill in the blanks (PDF exercise ሐ.8).", text: "___ ተማሪ አይደለችም? አዎ፤ ___ ተማሪ አይደለችም፡፡", answer: ["እሷ", "እሷ"], acceptEach: [["ማርታ", "ሰብለ"], ["ማርታ", "ሰብለ"]], explanation: "አይደለችም is the feminine singular negative → እሷ.", source: "PDF L2 ሐ.8" },
          { id: "l02-g1-7", type: "transform", prompt: "Make the sentence negative.", from: "እኔ ተማሪ ነኝ፡፡", answer: "እኔ ተማሪ አይደለሁም።", accept: ["ተማሪ አይደለሁም።"], answerTr: "inie temari aydellehum", explanation: "ነኝ → አይደለሁም.", source: "PDF L2 መ.8" },
          { id: "l02-g1-8", type: "transform", prompt: "Make the sentence negative.", from: "እሷ ሠራተኛ ነች፡፡", answer: "እሷ ሠራተኛ አይደለችም።", accept: ["ሠራተኛ አይደለችም።", "እሷ ሰራተኛ አይደለችም።"], answerTr: "iswa serategna aydellechim", explanation: "ነች → አይደለችም.", source: "PDF L2 መ.7" },
          { id: "l02-g1-9", type: "transform", prompt: "Make the sentence positive.", from: "እሳቸው አሜሪካዊ አይደሉም፡፡", answer: "እሳቸው አሜሪካዊ ናቸው።", accept: ["አሜሪካዊ ናቸው።"], answerTr: "isachew amerikawi nachew", explanation: "Polite he/she: ናቸው.", source: "PDF L2 መ.6" },
          { id: "l02-g1-10", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሀ.6).", from: "እሷ ጥሩ ሰው ናት? አዎ፤ እሷ በጣም ጥሩ ሰው ናት፡፡", answer: "Is she a good person? Yes, she is a very good person.", accept: ["Is she a good person? Yes, she is a very good person", "is she a good person yes she is a very good person"], explanation: "ሰው = person; በጣም = very.", source: "PDF L2 ሀ.6" },
          { id: "l02-g1-11", type: "translate", direction: "am-en", prompt: "Translate into English (PDF exercise ሀ.9).", from: "እሷ አስተማሪ ነች? አይ፤ እሷ አስተማሪ አይደለችም፤ እሷ ፖሊስ ነች፡፡", answer: "Is she a teacher? No, she is not a teacher; she is a police officer.", accept: ["Is she a teacher? No, she is not a teacher, she is a policewoman", "is she a teacher no she is not a teacher she is a police officer", "is she a teacher no she is not a teacher she is police"], explanation: "ፖሊስ = police (officer).", source: "PDF L2 ሀ.9" },
          { id: "l02-g1-12", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ሠ.4).", from: "Are you teachers? No, we are not teachers. We are students.", answer: "እናንተ አስተማሪዎች ናችሁ? አይ፤ እኛ አስተማሪዎች አይደለንም። እኛ ተማሪዎች ነን።", accept: ["አስተማሪዎች ናችሁ? አይ፤ አስተማሪዎች አይደለንም። ተማሪዎች ነን።", "እናንተ አስተማሪዎች ናችሁ? አይ፤ እኛ አስተማሪዎች አይደለንም። ተማሪዎች ነን።", "አስተማሪዎች ናችሁ? አይ፤ እኛ አስተማሪዎች አይደለንም። እኛ ተማሪዎች ነን።"], explanation: "እናንተ … ናችሁ / እኛ … አይደለንም / ነን.", source: "PDF L2 ሠ.4" },
          { id: "l02-g1-13", type: "translate", direction: "en-am", prompt: "Translate into Amharic (PDF exercise ሠ.5).", from: "Aren't you Martha? No, I am not Martha. I am Seble.", answer: "አንቺ ማርታ አይደለሽም? አይ፤ እኔ ማርታ አይደለሁም። እኔ ሰብለ ነኝ።", accept: ["ማርታ አይደለሽም? አይ፤ ማርታ አይደለሁም። ሰብለ ነኝ።", "አንቺ ማርታ አይደለሽም? አይ፤ ማርታ አይደለሁም። ሰብለ ነኝ።", "ማርታ አይደለሽም? አይ፤ እኔ ማርታ አይደለሁም። እኔ ሰብለ ነኝ።"], explanation: "A negative question uses አይደለሽም (to a woman).", source: "PDF L2 ሠ.5" },
          { id: "l02-g1-14", type: "open", prompt: "Write three sentences about people you know: one with ነው, one with ናት, one with a negative.", modelAnswer: "አበበ ተማሪ ነው። ማርታ አስተማሪ ናት። አለሙ ሐኪም አይደለም።", modelAnswerEn: "Abebe is a student. Martha is a teacher. Alemu is not a doctor.", checklist: ["Verb at the end", "ነው for a man, ናት for a woman", "Negative ends in -ም"], source: "original" }
        ]
      },
      {
        id: "l02-g2", title: { am: "የጥያቄ ቃላት", en: "Question words, ወይስ and ወይም" },
        explanation: "Question words stay **in the sentence where the answer would be**, usually right before ነው: ስምህ **ማን** ነው? (Your name is who?). Use **ምንድን** before ነው/ነህ/ናት (“what is…?”) and **ምን** before other verbs (ምን ትፈልጋለህ?).\n\n**ወይስ** means “or” in a question; **ወይም** means “or” in a statement. The ending **-ስ** on a pronoun asks “and what about…?”: አንተስ? = and you?\n\nTwo greetings ask “how”: **እንደምን ነህ?** and **እንዴት ነህ?**; the answer is ደህና ነኝ፤ እግዚአብሔር ይመስገን።",
        table: { headers: ["Amharic", "English", "Example"], rows: [["ማን", "who", "ማን ነህ?"], ["ምን", "what", "ምን ትፈልጋለህ?"], ["ምንድን", "what (before ነው)", "አንተ ምንድን ነህ?"], ["የት", "where", "የት ነህ?"], ["ከየት", "from where", "ከየት ነው?"], ["ወዴት", "to where", "ወዴት ነው?"], ["እንደምን / እንዴት", "how", "ሥራ እንዴት ነው?"], ["ምናዊ / ምናዊት", "what nationality", "ምናዊ ነህ?"], ["ስንት", "how many / how much", "ስንት ብር ነው?"], ["ወይስ", "or (question)", "ተማሪ ነው ወይስ አስተማሪ?"], ["ወይም", "or (statement)", "ቡና ወይም ሻይ"]] },
        examples: [{ am: "እሱ ተማሪ ነው ወይስ አስተማሪ?", en: "Is he a student or a teacher?", source: "PDF L2 ለ.9" }, { am: "እኔ ተማሪ ነኝ፤ አንተስ?", en: "I am a student; and you?", source: "PDF L2 ለ.12" }, { am: "እንደምን ናችሁ? ደህና ነን፤ እግዚአብሔር ይመስገን፡፡", en: "How are you (pl.)? We are fine, thank God.", source: "PDF L2 ሀ.4" }],
        practice: [
          { id: "l02-g2-1", type: "mcq", prompt: "Identify the question word: ___ ነህ? — I want to know your name.", options: ["ምን", "ማን", "የት", "እንዴት"], answer: 1, explanation: "ማን = who.", source: "PDF L2 ለ.3" },
          { id: "l02-g2-2", type: "mcq", prompt: "Which is correct for “What are you (job)?”", options: ["አንተ ምን ነህ?", "አንተ ምንድን ነህ?", "አንተ ማን ነህ?", "አንተ የት ነህ?"], answer: 1, explanation: "ምንድን before ነህ.", source: "PDF L2 ለ.8" },
          { id: "l02-g2-3", type: "fillBlanks", prompt: "Fill in ወይስ or ወይም.", text: "ቡና ___ ሻይ ትፈልጋለህ? እርሳስ ___ ስክሪብቶ እፈልጋለሁ።", bank: ["ወይስ", "ወይም"], answer: ["ወይስ", "ወይም"], explanation: "Question → ወይስ; statement → ወይም.", source: "PDF L2 ሠ.11; ረ.2–3" },
          { id: "l02-g2-4", type: "type", prompt: "Write the question for this answer: “እኔ ከኬንያ ነኝ።” (I am from Kenya.)", answer: "ከየት ነህ?", accept: ["ከየት ነሽ?", "አንተ ከየት ነህ?", "አንቺ ከየት ነሽ?", "ከየት ነው?"], answerTr: "keyet neh", explanation: "ከየት = from where.", source: "PDF L2 ለ.18" },
          { id: "l02-g2-5", type: "type", prompt: "Write the question for this answer: “አዎ፤ ማርታ ተማሪ ነች።”", answer: "ማርታ ተማሪ ነች?", accept: ["ማርታ ተማሪ ናት?"], answerTr: "Marta temari nech", explanation: "A yes/no question keeps the word order and adds ?.", source: "PDF L2 ለ.7" },
          { id: "l02-g2-6", type: "translate", direction: "en-am", prompt: "Translate: “Are you Martha or Seble? I am Seble. I am not Martha.”", from: "Are you Martha or Seble? I am Seble. I am not Martha.", answer: "አንቺ ማርታ ነሽ ወይስ ሰብለ? እኔ ሰብለ ነኝ። እኔ ማርታ አይደለሁም።", accept: ["ማርታ ነሽ ወይስ ሰብለ? ሰብለ ነኝ። ማርታ አይደለሁም።", "ማርታ ነሽ ወይስ ሰብለ? እኔ ሰብለ ነኝ። እኔ ማርታ አይደለሁም።", "አንቺ ማርታ ነሽ ወይስ ሰብለ? ሰብለ ነኝ። ማርታ አይደለሁም።"], explanation: "ወይስ joins the two options in the question.", source: "PDF L2 ሠ.10" },
          { id: "l02-g2-7", type: "open", prompt: "Respond to the questions in Amharic: 1. ምናዊ ነህ/ነሽ? 2. ምን ትፈልጋለህ/ትፈልጊያለሽ? 3. ሥራ እንዴት ነው?", modelAnswer: "እኔ አሜሪካዊ ነኝ። ቡና እፈልጋለሁ። ሥራ ጥሩ ነው።", modelAnswerEn: "I am American. I want coffee. Work is good.", checklist: ["Answered all three", "Used ነኝ / እፈልጋለሁ / ነው"], source: "PDF L2 ለ.1, 5, 17" }
        ]
      },
      {
        id: "l02-g3", title: { am: "ብዙ ቁጥር", en: "Singular and plural" },
        explanation: "Most nouns form the plural with **-ኦች**: the last letter changes to its 7th order and ች is added (ቤት → ቤቶች, ሐኪም → ሐኪሞች). Nouns ending in a vowel add **-ዎች** (ተማሪ → ተማሪዎች, መኪና → መኪናዎች). Nationalities use **-ዊያን** (ሱዳናዊ → ሱዳናዊያን). Adjectives can stay singular before a plural noun, or take the plural too (ጥሩ ተማሪዎች / ጥሩዎቹ ተማሪዎች).\n\nAfter a number, the singular is common: ሁለት ተማሪ or ሁለት ተማሪዎች. When the subject becomes plural, the verb changes too: ነው → ናቸው, ነኝ → ነን, ነህ → ናችሁ.",
        table: { headers: ["Singular", "Plural", "Type"], rows: [["ቤት", "ቤቶች", "-ኦች"], ["ሐኪም", "ሐኪሞች", "-ኦች"], ["ልብስ", "ልብሶች", "-ኦች"], ["ተማሪ", "ተማሪዎች", "-ዎች"], ["ገበሬ", "ገበሬዎች", "-ዎች"], ["ሱዳናዊ", "ሱዳናዊያን", "-ዊያን"], ["እኔ ሐኪም ነኝ", "እኛ ሐኪሞች ነን", "sentence"], ["አንተ ተማሪ ነህ?", "እናንተ ተማሪዎች ናችሁ?", "sentence"]] },
        examples: [{ am: "እነሱ ምንድን ናቸው? እነሱ ሐኪሞች ናቸው፡፡", en: "What are they? They are doctors.", source: "PDF L2 ሀ.5" }, { am: "ሁለት ተማሪ / ተማሪዎች", en: "two students", source: "SI line 45" }],
        practice: [
          { id: "l02-g3-1", type: "mcq", prompt: "Identify the plural ending for ዛፍ.", options: ["ዛፍዎች", "ዛፎች", "ዛፍያን", "ዛፎቹ"], answer: 1, explanation: "Consonant-final: 7th order + ች.", source: "PDF L2 ቀ.4" },
          { id: "l02-g3-2", type: "type", prompt: "Plural of ገበሬ.", answer: "ገበሬዎች", answerTr: "geberiewoch", explanation: "-ዎች after a vowel.", source: "PDF L2 ቀ.10" },
          { id: "l02-g3-3", type: "type", prompt: "Plural of ኬንያዊ.", answer: "ኬንያዊያን", answerTr: "kienyawiyan", accept: ["ኬንያውያን"], explanation: "-ዊያን for nationalities.", source: "PDF L2 ቀ.6" },
          { id: "l02-g3-4", type: "type", prompt: "Singular of ሐኪሞች.", answer: "ሐኪም", answerTr: "hakim", explanation: "Remove -ኦች.", source: "PDF L2 በ.8" },
          { id: "l02-g3-5", type: "transform", prompt: "Change from singular to plural (PDF exercise መ.1).", from: "እኔ ሐኪም ነኝ፡፡", answer: "እኛ ሐኪሞች ነን።", accept: ["ሐኪሞች ነን።", "እኛ ሀኪሞች ነን።"], answerTr: "igna hakimoch nen", explanation: "እኔ → እኛ, ሐኪም → ሐኪሞች, ነኝ → ነን.", source: "PDF L2 መ.1" },
          { id: "l02-g3-6", type: "transform", prompt: "Change from singular to plural (PDF exercise መ.2).", from: "አንተ ተማሪ ነህ?", answer: "እናንተ ተማሪዎች ናችሁ?", accept: ["ተማሪዎች ናችሁ?"], answerTr: "inante temariwoch nach-hu", explanation: "አንተ → እናንተ, ነህ → ናችሁ.", source: "PDF L2 መ.2" },
          { id: "l02-g3-7", type: "transform", prompt: "Change from singular to plural (PDF exercise መ.3).", from: "እሱ ጥሩ ሰው ነው? አዎ፤ እሱ ጥሩ ሰው ነው፡፡", answer: "እነሱ ጥሩ ሰዎች ናቸው? አዎ፤ እነሱ ጥሩ ሰዎች ናቸው።", accept: ["እነሱ ጥሩዎች ሰዎች ናቸው? አዎ፤ እነሱ ጥሩዎች ሰዎች ናቸው።", "እነሱ ጥሩ ሰዎች ናቸው? አዎ፤ ጥሩ ሰዎች ናቸው።"], answerTr: "inesu tiru sewoch nachew awo inesu tiru sewoch nachew", explanation: "ሰው → ሰዎች; ነው → ናቸው.", source: "PDF L2 መ.3" },
          { id: "l02-g3-8", type: "transform", prompt: "Change from singular to plural (PDF exercise መ.10).", from: "አንቺ ጎበዝ ነሽ? አዎ፤ እኔ ጎበዝ ነኝ፡፡", answer: "እናንተ ጎበዞች ናችሁ? አዎ፤ እኛ ጎበዞች ነን።", accept: ["እናንተ ጎበዝ ናችሁ? አዎ፤ እኛ ጎበዝ ነን።", "እናንተ ጎበዞች ናችሁ? አዎ፤ ጎበዞች ነን።"], answerTr: "inante gobezoch nach-hu awo igna gobezoch nen", explanation: "The adjective may stay singular (ጎበዝ) or become plural (ጎበዞች).", source: "PDF L2 መ.10" },
          { id: "l02-g3-9", type: "translate", direction: "en-am", prompt: "Translate: “I want three books.”", from: "I want three books.", answer: "ሦስት መጽሐፍ እፈልጋለሁ።", accept: ["ሦስት መጽሐፎች እፈልጋለሁ።", "እኔ ሦስት መጽሐፍ እፈልጋለሁ።", "ሶስት መጽሐፍ እፈልጋለሁ።"], explanation: "After a number the singular is fine.", source: "PDF L2 ሠ.15" },
          { id: "l02-g3-10", type: "open", prompt: "Write two sentences with plural subjects (people you know, things in your room).", modelAnswer: "ተማሪዎቹ ጎበዞች ናቸው። ወንበሮች አራት ናቸው።", modelAnswerEn: "The students are clever. There are four chairs.", checklist: ["Plural noun with -ኦች or -ዎች", "Verb ናቸው / ነን / ናችሁ"], source: "original" }
        ]
      },
      {
        id: "l02-g4", title: { am: "ቁጥሮች እና ሰዓት", en: "Numbers and Ethiopian time" },
        explanation: "**Numbers.** 1–10: አንድ ሁለት ሦስት አራት አምስት ስድስት ሰባት ስምንት ዘጠኝ አሥር. 11–19 are **አሥራ** + unit (አሥራ አንድ). Tens: ሃያ ሠላሳ አርባ ሃምሳ ሥልሳ ሰባ ሰማንያ ዘጠና; then just say the parts in order: ዘጠና አራት = 94, መቶ ሰማንያ = 180, ሁለት ሺ ሰባት = 2007, አሥር ሺ አንድ = 10001.\n\n**Time.** The Ethiopian day starts at sunrise. Ethiopian hour = European hour − 6 (on a 12-hour clock). Say the hour + **ሰዓት**; minutes past with **ከ** (ከአምስት, ከሩብ = quarter past); half past **ተኩል**; minutes to with **ለ + next hour + ሰዓት + minutes + ጉዳይ** (ለሦስት ሰዓት ሩብ ጉዳይ = quarter to three).",
        tables: [
          { title: "Numbers", headers: ["", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [["units", "አንድ", "ሁለት", "ሦስት", "አራት", "አምስት", "ስድስት", "ሰባት", "ስምንት", "ዘጠኝ", "አሥር"], ["tens", "አሥር", "ሃያ", "ሠላሳ", "አርባ", "ሃምሳ", "ሥልሳ", "ሰባ", "ሰማንያ", "ዘጠና", "መቶ"]] },
          { title: "Time (Ethiopian clock)", headers: ["Clock", "Amharic"], rows: [["2:00", "ሁለት ሰዓት"], ["2:05", "ሁለት ሰዓት ከአምስት"], ["2:15", "ሁለት ሰዓት ከሩብ"], ["2:30", "ሁለት ሰዓት ተኩል"], ["2:35", "ለሦስት ሰዓት ሃያ አምስት ጉዳይ"], ["2:45", "ለሦስት ሰዓት ሩብ ጉዳይ"], ["3:00", "ሦስት ሰዓት"]] }
        ],
        examples: [{ am: "የእናቴ ዕድሜ ሥልሳ ነው፡፡", en: "My mother's age is sixty.", source: "PDF L3 ሠ.19" }, { am: "ትምህርት በሦስት ሰዓት ተኩል እጀምራለሁ፡፡", en: "I start class at half past three (Ethiopian).", source: "PDF L6 ለ.5" }],
        manualRef: true,
        practice: [
          { id: "l02-g4-1", type: "type", prompt: "Say the number in Amharic: 22 (PDF exercise ሰ.1).", answer: "ሃያ ሁለት", answerTr: "haya hulet", explanation: "Tens then units.", source: "PDF L2 ሰ.1" },
          { id: "l02-g4-2", type: "type", prompt: "Say the number in Amharic: 91 (PDF exercise ሰ.3).", answer: "ዘጠና አንድ", answerTr: "zetena and", explanation: "ዘጠና = 90.", source: "PDF L2 ሰ.3" },
          { id: "l02-g4-3", type: "type", prompt: "Say the number in Amharic: 180 (PDF exercise ሰ.6).", answer: "መቶ ሰማንያ", answerTr: "meto semanya", accept: ["አንድ መቶ ሰማንያ"], explanation: "መቶ = 100; ሰማንያ = 80.", source: "PDF L2 ሰ.6" },
          { id: "l02-g4-4", type: "type", prompt: "Say the number in Amharic: 2007 (PDF exercise ሰ.11).", answer: "ሁለት ሺ ሰባት", answerTr: "hulet shi sebat", accept: ["ሁለት ሺህ ሰባት"], explanation: "ሺ = thousand.", source: "PDF L2 ሰ.11" },
          { id: "l02-g4-5", type: "mcq", prompt: "02:00 European time is which Ethiopian time? (PDF exercise ሸ.1)", options: ["ሁለት ሰዓት", "ስምንት ሰዓት", "አራት ሰዓት", "አሥራ ሁለት ሰዓት"], answer: 1, explanation: "2 − 6 = −4 → +12 = 8: ስምንት ሰዓት.", source: "PDF L2 ሸ.1" },
          { id: "l02-g4-6", type: "type", prompt: "Convert 02:15 to Ethiopian time and write it in Amharic (PDF exercise ሸ.4).", answer: "ስምንት ሰዓት ከሩብ", answerTr: "simint seat ke-rub", explanation: "8:15 → ስምንት ሰዓት ከሩብ.", source: "PDF L2 ሸ.4" },
          { id: "l02-g4-7", type: "type", prompt: "Convert 02:30 to Ethiopian time and write it in Amharic (PDF exercise ሸ.7).", answer: "ስምንት ሰዓት ተኩል", answerTr: "simint seat tekul", explanation: "ተኩል = half past.", source: "PDF L2 ሸ.7" },
          { id: "l02-g4-8", type: "type", prompt: "Convert 02:45 to Ethiopian time and write it in Amharic (PDF exercise ሸ.9).", answer: "ለዘጠኝ ሰዓት ሩብ ጉዳይ", answerTr: "le-zetegn seat rub guday", explanation: "Quarter to nine.", source: "PDF L2 ሸ.9" },
          { id: "l02-g4-9", type: "type", prompt: "Convert 12:25 to Ethiopian time and write it in Amharic (PDF exercise ሸ.11).", answer: "ስድስት ሰዓት ከሃያ አምስት", answerTr: "sidist seat ke-haya amist", explanation: "12 − 6 = 6 → ስድስት ሰዓት ከሃያ አምስት.", source: "PDF L2 ሸ.11" },
          { id: "l02-g4-10", type: "type", prompt: "Convert 06:40 to Ethiopian time and write it in Amharic (PDF exercise ሸ.12).", answer: "ለአንድ ሰዓት ሃያ ጉዳይ", answerTr: "le-and seat haya guday", explanation: "6:40 → 12:40 → twenty to one.", source: "PDF L2 ሸ.12" },
          { id: "l02-g4-11", type: "info", prompt: "More practice", am: "", en: "The Grammar Manual has drills with all 20 times from exercise ሸ and all 14 numbers from exercise ሰ, plus random ones. Open Grammar Manual → Ethiopian time / Numbers whenever you want more.", source: "PDF L2 ሰ, ሸ" }
        ]
      }
    ],
    synthesis: { id: "l02-synth", type: "open", prompt: "Synthesis: write a 6-line dialogue. Two people greet each other, introduce themselves, ask each other's nationality and job, and one asks the time. Use a plural somewhere (e.g. “we are students”).", modelAnswer: "ሰላም! እንደምን ነሽ?\nደህና ነኝ፤ እግዚአብሔር ይመስገን። አንተስ?\nደህና ነኝ። እኔ አበበ ነኝ። አንቺ ማን ነሽ?\nእኔ ሰብለ ነኝ። ኢትዮጵያዊት ነኝ። አንተ ምንድን ነህ?\nእኔ ተማሪ ነኝ። እኛ ተማሪዎች ነን። አሁን ስንት ሰዓት ነው?\nሦስት ሰዓት ተኩል ነው።", modelAnswerEn: "Hello! How are you? — Fine, thank God. And you? — Fine. I am Abebe. Who are you? — I am Seble. I am Ethiopian. What do you do? — I am a student. We are students. What time is it now? — It is half past three.", checklist: ["Greeting and reply", "Names with ነኝ", "A nationality word", "A question with a question word", "A plural with ናቸው / ነን / ናችሁ", "A time with ሰዓት"], source: "original" }
  };

  // ================= TOGETHER =================
  L.sections.together = {
    deck: V.filter(v => v.section === "together").map(v => v.id),
    writing: { id: "l02-together-w", type: "open", prompt: "Guided writing: a short note introducing yourself to a new Amharic teacher.\n\n**Plan:** 1. Greeting (ጤና ይስጥልኝ). 2. Your name and nationality. 3. Your job. 4. Where you live. 5. What you want (an Amharic book? a teacher?). 6. Closing (ይኸው ነው። አመሰግናለሁ።).", modelAnswer: "ጤና ይስጥልኝ።\nእኔ ሽፍን ነኝ። እኔ አሜሪካዊትና ኢትዮጵያዊት ነኝ።\nእኔ ተመራማሪ ነኝ።\nእኔ ዴንቨር ኮሎራዶ እኖራለሁ።\nአማርኛ መጽሐፍ እፈልጋለሁ።\nይኸው ነው። አመሰግናለሁ።", modelAnswerEn: "Hello. I am Shifin. I am American and Ethiopian. I am a researcher. I live in Denver, Colorado. I want an Amharic book. That's it. Thank you.", checklist: ["Greeting", "Name + ነኝ", "Nationality with -ዊ / -ዊት", "Job", "Where I live (እኖራለሁ)", "Something I want (እፈልጋለሁ)", "Closing"], source: "SI lines 3–9; original" },
    speaking: { id: "l02-together-s", type: "tutorCard", title: "Present yourself and interview your partner", task: "Speaking preparation for a teacher or friend. Part 1 (1 minute): present yourself with the outline below. Part 2: interview your partner with five questions and report back: “ማርታ አስተማሪ ናት፤ ኢትዮጵያዊት ናት።”", phrases: [{ am: "ጤና ይስጥልኝ። እኔ … ነኝ።", en: "Hello. I am …" }, { am: "እኔ …ዊ / …ዊት ነኝ።", en: "I am (nationality)." }, { am: "እኔ … ነኝ። (ተማሪ / ሐኪም / አስተማሪ)", en: "I am a … (job)." }, { am: "ስምህ ማን ነው? / ስምሽ ማን ነው?", en: "What is your name?" }, { am: "ምናዊ ነህ? / ምናዊት ነሽ?", en: "What nationality are you?" }, { am: "ተማሪ ነህ ወይስ ሠራተኛ?", en: "Are you a student or a worker?" }, { am: "ሥራ እንዴት ነው? ቤተሰብ ደህና ነው?", en: "How is work? Is the family well?" }, { am: "አሁን ስንት ሰዓት ነው?", en: "What time is it now?" }], modelAnswers: [{ am: "እኔ ሽፍን ነኝ። አሜሪካዊትና ኢትዮጵያዊት ነኝ። ተመራማሪ ነኝ። ዴንቨር እኖራለሁ።", en: "I am Shifin. I am American and Ethiopian. I am a researcher. I live in Denver." }, { am: "አበበ ተማሪ ነው። ኢትዮጵያዊ ነው። ሥራ ጥሩ ነው።", en: "Abebe is a student. He is Ethiopian. Work is good." }], source: "original" }
  };

  window.LESSONS.push(L);
})();
