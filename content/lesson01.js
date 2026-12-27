/* Lesson 1 – ትምህርት አንድ (Foundations). Built from Self introduction.docx (SI) and the fidel rows in
   Verbs.docx (VB lines 213–225), with FSI Vol. 1 filling the gaps. See docs/data-format.md. */
window.LESSONS = window.LESSONS || [];
(function () {
  let n = 0;
  function w(am, tr, en, pos, set, section, exAm, exEn, source, extra) {
    n++;
    return Object.assign({ id: "v-l01-" + String(n).padStart(3, "0"), am, tr, en, pos, set, section, example: exAm ? { am: exAm, en: exEn } : undefined, source: source || "SI", accept: [], acceptTr: [], needsReview: false }, extra || {});
  }
  const V = [
    // ===== vocabulary deck: Greetings and courtesy =====
    w("ጤና ይስጥልኝ", "tiena yistilign", "hello (the polite all-day greeting; literally “may He give you health”)", "expr", "Greetings", "vocabulary", "ጤና ይስጥልኝ። እኔ ሽፍን ነኝ።", "Hello. I am Shifin.", "SI line 3"),
    w("ሰላም", "selam", "hello; peace", "expr", "Greetings", "vocabulary", "ሰላም! እንደምን ነሽ?", "Hello! How are you?", "PDF L2 p.1; ለ.22"),
    w("እንደምን ነሽ", "indemin nesh", "how are you? (to a woman)", "expr", "Greetings", "vocabulary", "ሰላም ማርታ፤ እንደምን ነሽ?", "Hello Martha, how are you?", "PDF L2 ሀ.4 (እንደምን ናችሁ); form for አንቺ", { forms: [{ am: "እንደምን ነህ", tr: "indemin neh", en: "how are you? (to a man)" }, { am: "እንደምን ናችሁ", tr: "indemin nach-hu", en: "how are you? (to more than one)" }, { am: "እንደምን ነዎት", tr: "indemin newot", en: "how are you? (polite)" }], accept: ["እንደምን ነህ", "እንደምን ናችሁ", "እንደምን ነዎት"] }),
    w("ደህና ነኝ", "dehna negn", "I am fine", "expr", "Greetings", "vocabulary", "እንደምን ነሽ? ደህና ነኝ።", "How are you? I am fine.", "PDF L2 መ.9"),
    w("እግዚአብሔር ይመስገን", "igziabhier yimesgen", "thank God (the usual second half of an answer to “how are you?”)", "expr", "Greetings", "vocabulary", "ደህና ነኝ፤ እግዚአብሔር ይመስገን።", "I am fine, thank God.", "PDF L2 ሀ.4"),
    w("ደህና", "dehna", "fine, well, safe", "adj", "Greetings", "vocabulary", "ደህና፤ እግዚአብሔር ይመስገን።", "Fine, thank God.", "PDF L2 p.1; ሀ.4"),
    w("እንደምን አደርሽ", "indemin adersh", "good morning (to a woman; literally “how did you spend the night?”)", "expr", "Greetings", "vocabulary", "እንደምን አደርሽ? ደህና ነኝ።", "Good morning. I am fine.", "PDF L5 ሠ.11 (እንደምን አደርክ); form for አንቺ", { forms: [{ am: "እንደምን አደርክ", tr: "indemin aderk", en: "good morning (to a man)" }, { am: "እንደምን አደራችሁ", tr: "indemin aderach-hu", en: "good morning (to more than one)" }], accept: ["እንደምን አደርክ", "እንደምን አደራችሁ"] }),
    w("እንዴት ዋልሽ", "indiet walsh", "good afternoon (to a woman; literally “how did you spend the day?”)", "expr", "Greetings", "vocabulary", "እንዴት ዋልሽ? ደህና፤ አመሰግናለሁ።", "Good afternoon. Fine, thank you.", "PDF L5 ሠ.14 (እንዴት ዋልክ); form for አንቺ", { forms: [{ am: "እንዴት ዋልክ", tr: "indiet walk", en: "good afternoon (to a man)" }], accept: ["እንዴት ዋልክ"] }),
    w("ሰላም አመሸሽ", "selam ameshesh", "good evening (to a woman)", "expr", "Greetings", "vocabulary", "ሰላም አመሸሽ ማርታ።", "Good evening, Martha.", "PDF L5 ሠ.21 (ሰላም አመሸህ); form for አንቺ", { forms: [{ am: "ሰላም አመሸህ", tr: "selam amesheh", en: "good evening (to a man)" }], accept: ["ሰላም አመሸህ"] }),
    w("እንኳን ደህና መጣሽ", "inkuan dehna mettash", "welcome! (to a woman)", "expr", "Greetings", "vocabulary", "እንኳን ደህና መጣሽ፣ ሽፍን!", "Welcome, Shifin!", "PDF L5 መ.4 (እንኳን ደህና መጣችሁ, for አንተ፤አንቺ፤እናንተ፤እርስዎ)", { forms: [{ am: "እንኳን ደህና መጣህ", tr: "inkuan dehna mettah", en: "welcome! (to a man)" }, { am: "እንኳን ደህና መጣችሁ", tr: "inkuan dehna mettach-hu", en: "welcome! (to more than one)" }], accept: ["እንኳን ደህና መጣህ", "እንኳን ደህና መጣችሁ"] }),
    w("እንኳን ደህና ቈየሽ", "inkuan dehna koyyesh", "thank you for waiting; the answer to “welcome” from the one who was already there (to a woman)", "expr", "Greetings", "vocabulary", "እንኳን ደህና መጣሽ! — እንኳን ደህና ቈየሽ!", "Welcome! — Thank you, and good to find you well!", "PDF L5 መ.5", { accept: ["እንኳን ደህና ቆየሽ", "እንኳን ደህና ቈየህ", "እንኳን ደህና ቆየህ"], note: "The PDF writes ቈየሽ with the labialized ቈ; ቆየሽ is also seen." }),
    w("አመሰግናለሁ", "amesegginalehu", "thank you", "expr", "Greetings", "vocabulary", "አመሰግናለሁ ማርታ!", "Thank you, Martha!", "SI line 9; PDF L2 p.1"),
    w("ምንም አይደለም", "minim aydellem", "you are welcome; it is nothing", "expr", "Greetings", "vocabulary", "አመሰግናለሁ! — ምንም አይደለም።", "Thank you! — You are welcome.", "FSI Vol. 1 Unit 1 (not in the learner's files)"),
    w("ይቅርታ", "yikirta", "sorry; excuse me", "expr", "Greetings", "vocabulary", "ይቅርታ! አንቺ ማርታ ነሽ?", "Excuse me! Are you Martha?", "PDF L2 p.1; ሠ.13"),
    w("እሺ", "ishi", "all right, OK", "expr", "Greetings", "vocabulary", "እሺ። አመሰግናለሁ።", "All right. Thank you.", "FSI Vol. 1 Unit 2 (not in the learner's files)"),
    w("አዎ", "awo", "yes", "adv", "Greetings", "vocabulary", "አዎ፤ እኔ ሽፍን ነኝ።", "Yes, I am Shifin.", "PDF L2 p.1; ሀ.2"),
    w("አይ", "ay", "no", "adv", "Greetings", "vocabulary", "አይ፤ ማክሰኞ አይደለም።", "No, it is not Tuesday.", "PDF L2 p.1; ሀ.3"),
    w("ደህና ሁኚ", "dehna hugni", "goodbye (to a woman; literally “stay well”)", "expr", "Greetings", "vocabulary", "ደህና ሁኚ ማርታ።", "Goodbye, Martha.", "FSI Vol. 1 Unit 1 (not in the learner's files)", { forms: [{ am: "ደህና ሁን", tr: "dehna hun", en: "goodbye (to a man)" }, { am: "ደህና ሁኑ", tr: "dehna hunu", en: "goodbye (to more than one)" }], accept: ["ደህና ሁን", "ደህና ሁኑ"] }),
    w("ደህና እደሪ", "dehna idderi", "good night (to a woman; literally “spend the night well”)", "expr", "Greetings", "vocabulary", "ደህና እደሪ! — ደህና እደር!", "Good night! — Good night!", "FSI Vol. 1 Unit 1; built on አደረ “to spend the night” (VB line 127)", { forms: [{ am: "ደህና እደር", tr: "dehna idder", en: "good night (to a man)" }], accept: ["ደህና እደር"] }),
    w("ታዲያስ", "tadiyas", "so? what's new? (a friendly opener between people who know each other)", "expr", "Greetings", "vocabulary", "ታዲያስ! እንደምን ነሽ?", "So, what's new? How are you?", "PDF L4 ሐ.17"),
    w("ጠፋሽ", "teffash", "where have you been? (literally “you got lost”; said to someone not seen for a while)", "expr", "Greetings", "vocabulary", "ጠፋሽ! ደህና ነሽ?", "Where have you been! Are you well?", "PDF L4 ሐ.16; PDF L5 ሠ.18 (ጠፋህ)", { forms: [{ am: "ጠፋህ", tr: "teffah", en: "where have you been? (to a man)" }], accept: ["ጠፋህ"] }),
    w("ስም", "sim", "name", "noun", "Greetings", "vocabulary", "ስምሽ ማን ነው?", "What is your name?", "PDF L3 p.5"),
    w("ማን", "man", "who", "pron", "Greetings", "vocabulary", "አንቺ ማን ነሽ?", "Who are you?", "PDF L2 p.1; ለ.3"),
    w("እንዴት", "indiet", "how", "adv", "Greetings", "vocabulary", "እንዴት ነሽ?", "How are you?", "PDF L2 መ.9"),

    // ===== story deck: Arriving in Addis Ababa =====
    w("አዲስ አበባ", "Addis Abeba", "Addis Ababa (the capital of Ethiopia)", "name", "Arriving", "story", "አሁን በአዲስ አበባ ነኝ።", "Now I am in Addis Ababa.", "PDF L4 መ.21; PDF L6 ሠ.15"),
    w("ኢትዮጵያ", "Ityopiya", "Ethiopia", "name", "Arriving", "story", "ኢትዮጵያ ቆንጆ አገር ነው።", "Ethiopia is a beautiful country.", "PDF L4 መ.16; PDF L6 ለ.10"),
    w("አገር", "ager", "country", "noun", "Arriving", "story", "ኢትዮጵያ ትልቅ አገር ነው።", "Ethiopia is a big country.", "PDF L2 ቀ.11; PDF L3 p.5"),
    w("አየር ማረፊያ", "ayer marefiya", "airport", "noun", "Arriving", "story", "ቦሌ አየር ማረፊያ ትልቅ ነው።", "Bole airport is big.", "FSI Vol. 1 (not in the learner's files); built on አየር “air” (PDF L4 p.7)", { note: "Also heard as ኤርፖርት. Check the form your teacher prefers." }),
    w("አውሮፕላን", "awroplan", "airplane", "noun", "Arriving", "story", "አውሮፕላን ከዴንቨር ነው።", "The plane is from Denver.", "FSI Vol. 1 (not in the learner's files)"),
    w("ታክሲ", "taksi", "taxi", "noun", "Arriving", "story", "ታክሲ ወደ ፒያሳ ነው።", "The taxi goes to Piassa.", "FSI Vol. 1 (not in the learner's files)"),
    w("ሻንጣ", "shanta", "suitcase", "noun", "Arriving", "story", "ሻንጣ በጣም ትልቅ ነው።", "The suitcase is very big.", "PDF L4 p.7"),
    w("ጓደኛ", "guadegna", "friend", "noun", "Arriving", "story", "ማርታ ጓደኛ ናት።", "Martha is a friend.", "VB line 177; PDF L5 p.10"),
    w("አሁን", "ahun", "now", "adv", "Arriving", "story", "አሁን ስንት ሰዓት ነው?", "What time is it now?", "PDF L6 ረ.24"),
    w("ትልቅ", "tilik", "big", "adj", "Arriving", "story", "ሻንጣ ትልቅ ነው።", "The suitcase is big.", "PDF L2 p.1"),
    w("ጥሩ", "tiru", "good", "adj", "Arriving", "story", "ዛሬ ጥሩ ቀን ነው።", "Today is a good day.", "PDF L2 p.1"),
    w("ቆንጆ", "konjo", "beautiful, nice", "adj", "Arriving", "story", "ፊደል ቆንጆ ነው።", "The fidel is beautiful.", "PDF L2 p.1"),
    w("ጎበዝ", "gobez", "clever, quick to learn", "adj", "Arriving", "story", "አንቺ ጎበዝ ነሽ!", "You are clever!", "PDF L2 p.1; ሐ.4"),
    w("በጣም", "betam", "very", "adv", "Arriving", "story", "በጣም ጥሩ!", "Very good!", "PDF L2 p.1; ሀ.6"),
    w("አስተማሪ", "astemari", "teacher", "noun", "Arriving", "story", "ማርታ አማርኛ አስተማሪ ናት።", "Martha is an Amharic teacher.", "PDF L2 p.1; ሀ.1"),
    w("ቡና", "buna", "coffee", "noun", "Arriving", "story", "ቡና በጣም ጥሩ ነው።", "The coffee is very good.", "PDF L2 ሠ.11; VB line 222"),
    w("ቡና ቤት", "buna biet", "café, coffee house", "noun", "Arriving", "story", "ፒያሳ ቡና ቤት ነው።", "There is a café in Piassa.", "Built on ቡና (VB line 222) + ቤት (SI line 33); FSI Vol. 1"),
    w("ስኒ", "sini", "small coffee cup", "noun", "Arriving", "story", "አንድ ስኒ ቡና።", "One cup of coffee.", "PDF L4 p.7"),
    w("አቦል", "abol", "abol, the first round of the coffee ceremony", "noun", "Arriving", "story", "አቦል አንድ ነው።", "Abol is the first one.", "SI line 26"),
    w("ቶና", "tona", "tona, the second round of the coffee ceremony", "noun", "Arriving", "story", "ቶና ሁለት ነው።", "Tona is the second one.", "SI line 27"),
    w("በረካ", "bereka", "bereka, the third and last round of the coffee ceremony", "noun", "Arriving", "story", "በረካ ሦስት ነው።", "Bereka is the third one.", "SI line 28"),

    // ===== culture deck: the fidel and the Ge'ez script =====
    w("ፊደል", "fidel", "the Ethiopic script; a letter of it", "noun", "The fidel", "culture", "ፊደል ሰባት ቤት ነው።", "The fidel has seven orders.", "VB lines 213–225 (fidel practice); FSI Vol. 1 Unit 51"),
    w("ግዕዝ", "gi'iz", "Ge'ez (the old church language; also the name of the 1st order)", "name", "The fidel", "culture", "ግዕዝ የመጀመሪያው ነው።", "Ge'ez is the first order.", "Standard Ethiopic order name (FSI Vol. 1 Unit 51)"),
    w("ካዕብ", "ka'ib", "the 2nd order (u): ሉ, ሙ, ሱ", "name", "The fidel", "culture", "ሉ ካዕብ ነው።", "ሉ is the 2nd order.", "Standard Ethiopic order name (FSI Vol. 1 Unit 51)"),
    w("ሣልስ", "salis", "the 3rd order (i): ሊ, ሚ, ሲ", "name", "The fidel", "culture", "ሊ ሣልስ ነው።", "ሊ is the 3rd order.", "Standard Ethiopic order name (FSI Vol. 1 Unit 51)", { accept: ["ሳልስ"] }),
    w("ራብዕ", "rabi", "the 4th order (a): ላ, ማ, ሳ", "name", "The fidel", "culture", "ላ ራብዕ ነው።", "ላ is the 4th order.", "Standard Ethiopic order name (FSI Vol. 1 Unit 51)"),
    w("ኃምስ", "hamis", "the 5th order (ie): ሌ, ሜ, ሴ", "name", "The fidel", "culture", "ሌ ኃምስ ነው።", "ሌ is the 5th order.", "Standard Ethiopic order name (FSI Vol. 1 Unit 51)", { accept: ["ሐምስ", "ሀምስ"] }),
    w("ሳድስ", "sadis", "the 6th order (no vowel, or a short i): ል, ም, ስ", "name", "The fidel", "culture", "ል ሳድስ ነው።", "ል is the 6th order.", "Standard Ethiopic order name (FSI Vol. 1 Unit 51)"),
    w("ሳብዕ", "sabi", "the 7th order (o): ሎ, ሞ, ሶ", "name", "The fidel", "culture", "ሎ ሳብዕ ነው።", "ሎ is the 7th order.", "Standard Ethiopic order name (FSI Vol. 1 Unit 51)"),
    w("ቋንቋ", "kuankua", "language", "noun", "The fidel", "culture", "አማርኛ ቋንቋ ነው።", "Amharic is a language.", "FSI Vol. 1 (not in the learner's files)"),
    w("አማርኛ", "amarigna", "Amharic", "name", "The fidel", "culture", "አማርኛ በፊደል ነው።", "Amharic is written in the fidel.", "PDF L5 ሐ.21; PDF L6 ረ.10"),
    w("ትግርኛ", "tigrigna", "Tigrinya", "name", "The fidel", "culture", "ትግርኛም በፊደል ነው።", "Tigrinya too is written in the fidel.", "FSI Vol. 1 (not in the learner's files)"),
    w("ጽሕፈት", "tsihfet", "writing, script", "noun", "The fidel", "culture", "የግዕዝ ጽሕፈት ጥንታዊ ነው።", "Ge'ez writing is ancient.", "FSI Vol. 1; built on ጻፈ “to write” (VB line 75)", { accept: ["ጽህፈት"] }),
    w("መጽሐፍ", "metshaf", "book", "noun", "The fidel", "culture", "መጽሐፍ በአማርኛ ነው።", "The book is in Amharic.", "PDF L2 p.1", { accept: ["መፅሐፍ", "መጽሀፍ"] }),
    w("ወንጌል", "wengiel", "gospel", "noun", "The fidel", "culture", "የጋሪማ ወንጌል ጥንታዊ ነው።", "The Garima Gospel is ancient.", "FSI Vol. 1 (not in the learner's files); see the Profile"),
    w("ጥንታዊ", "tintawi", "ancient, very old", "adj", "The fidel", "culture", "ግዕዝ ጥንታዊ ቋንቋ ነው።", "Ge'ez is an ancient language.", "PDF L5 p.10; VB line 163"),

    // ===== grammar deck: days, hours and numbers =====
    w("ሰኞ", "segno", "Monday", "noun", "Days and hours", "grammar", "ዛሬ ሰኞ ነው።", "Today is Monday.", "SI line 11"),
    w("ማክሰኞ", "maksegno", "Tuesday", "noun", "Days and hours", "grammar", "ነገ ማክሰኞ ነው።", "Tomorrow is Tuesday.", "SI line 12"),
    w("ሮብ", "rob", "Wednesday", "noun", "Days and hours", "grammar", "ትምህርት ሰኞ እና ሮብ ነው።", "The class is on Monday and Wednesday.", "SI line 13", { accept: ["ረቡዕ"], note: "ሮብ is the everyday form; ረቡዕ is the formal written form (FSI)." }),
    w("ሐሙስ", "hamus", "Thursday", "noun", "Days and hours", "grammar", "ዛሬ ቀኑ ሐሙስ ነው።", "Today is Thursday.", "SI line 14; PDF L4 ሠ.2"),
    w("ዓርብ", "arb", "Friday", "noun", "Days and hours", "grammar", "ዓርብ ገበያ ነው።", "Friday is market day.", "SI line 15; PDF L4 ሠ.9", { accept: ["አርብ"] }),
    w("ቅዳሜ", "kidamie", "Saturday", "noun", "Days and hours", "grammar", "ቅዳሜ ትምህርት አይደለም።", "Saturday is not a school day.", "SI line 16; PDF L4 ሠ.5"),
    w("እሑድ", "ihud", "Sunday", "noun", "Days and hours", "grammar", "እሑድ ደህና ቀን ነው።", "Sunday is a good day.", "SI line 17; PDF L4 ሠ.5", { accept: ["እሁድ"] }),
    w("ሳምንት", "samint", "week", "noun", "Days and hours", "grammar", "ሳምንት ሰባት ቀን ነው።", "A week is seven days.", "PDF L5 p.9 (ባለፈው ሳምንት); PDF L6 p.15"),
    w("ቀን", "ken", "day; daytime", "noun", "Days and hours", "grammar", "ዛሬ ጥሩ ቀን ነው።", "Today is a good day.", "SI line 29; PDF L4 ሠ.2"),
    w("ዛሬ", "zarie", "today", "adv", "Days and hours", "grammar", "ዛሬ ሰኞ ነው።", "Today is Monday.", "VB line 154; PDF L5 p.9"),
    w("ነገ", "nege", "tomorrow", "adv", "Days and hours", "grammar", "ነገ ማክሰኞ ነው።", "Tomorrow is Tuesday.", "PDF L6 p.15"),
    w("ሰዓት", "seat", "hour; o'clock; watch, clock", "noun", "Days and hours", "grammar", "አሁን ሦስት ሰዓት ነው።", "It is now three o'clock (9 a.m.).", "SI lines 18–25; VB line 196"),
    w("ስንት", "sint", "how many; how much", "pron", "Days and hours", "grammar", "አሁን ስንት ሰዓት ነው?", "What time is it now?", "PDF L3 ለ.9; PDF L5 ሠ.24"),
    w("ከሩብ", "ke-rub", "quarter past", "expr", "Days and hours", "grammar", "አምስት ሰዓት ከሩብ።", "A quarter past five (11:15 a.m.).", "SI line 20"),
    w("ተኩል", "tekul", "half past", "expr", "Days and hours", "grammar", "ስምንት ሰዓት ተኩል።", "Half past eight (2:30 p.m.).", "SI line 21"),
    w("ጉዳይ", "guday", "to (in “twenty to three”); matter, business", "expr", "Days and hours", "grammar", "ለሦስት ሰዓት ሃያ ጉዳይ።", "Twenty to three.", "SI lines 22–24"),
    w("ሩብ ጉዳይ", "rub guday", "quarter to", "expr", "Days and hours", "grammar", "ለሦስት ሰዓት ሩብ ጉዳይ።", "A quarter to three.", "SI line 24"),
    w("ጠዋት", "tewat", "morning", "noun", "Days and hours", "grammar", "ሦስት ሰዓት ጠዋት።", "Three o'clock in the morning (9 a.m.).", "PDF L6 p.15"),
    w("ከሰዓት በኋላ", "keseat behuala", "in the afternoon", "expr", "Days and hours", "grammar", "ትምህርት ከሰዓት በኋላ ነው።", "The class is in the afternoon.", "PDF L6 p.15"),
    w("ማታ", "mata", "evening", "noun", "Days and hours", "grammar", "ማታ ደህና እደሪ።", "Good night in the evening.", "PDF L6 ለ.8"),
    w("ሌሊት", "lielit", "night", "noun", "Days and hours", "grammar", "ሌሊት ነው።", "It is night.", "SI line 30"),
    w("ነው", "new", "is (he, it)", "verb", "Days and hours", "grammar", "ዛሬ ሰኞ ነው።", "Today is Monday.", "PDF L2 p.1"),
    w("አይደለም", "aydellem", "is not (he, it)", "verb", "Days and hours", "grammar", "ማክሰኞ አይደለም።", "It is not Tuesday.", "PDF L2 p.1"),
    w("አንድ", "and", "one", "number", "Numbers 1–12", "grammar", "አንድ ስኒ ቡና።", "One cup of coffee.", "FSI Vol. 1"),
    w("ሁለት", "hulet", "two", "number", "Numbers 1–12", "grammar", "ሁለት ሰዓት።", "Two o'clock (8 a.m.).", "SI line 18"),
    w("ሦስት", "sost", "three", "number", "Numbers 1–12", "grammar", "ሦስት ሰዓት።", "Three o'clock (9 a.m.).", "SI line 25", { accept: ["ሶስት"] }),
    w("አራት", "arat", "four", "number", "Numbers 1–12", "grammar", "አራት ሰዓት።", "Four o'clock (10 a.m.).", "PDF L2 ረ.14"),
    w("አምስት", "amist", "five", "number", "Numbers 1–12", "grammar", "አምስት ሰዓት ከሩብ።", "A quarter past five (11:15 a.m.).", "SI line 19"),
    w("ስድስት", "sidist", "six", "number", "Numbers 1–12", "grammar", "ስድስት ሰዓት።", "Six o'clock (noon).", "FSI Vol. 1"),
    w("ሰባት", "sebat", "seven", "number", "Numbers 1–12", "grammar", "ሳምንት ሰባት ቀን ነው።", "A week is seven days.", "FSI Vol. 1"),
    w("ስምንት", "simint", "eight", "number", "Numbers 1–12", "grammar", "ስምንት ሰዓት ተኩል።", "Half past eight (2:30 p.m.).", "FSI Vol. 1"),
    w("ዘጠኝ", "zetegn", "nine", "number", "Numbers 1–12", "grammar", "ዘጠኝ ሰዓት።", "Nine o'clock (3 p.m.).", "PDF L4 ሠ.11"),
    w("አሥር", "asir", "ten", "number", "Numbers 1–12", "grammar", "አሥር ሰዓት።", "Ten o'clock (4 p.m.).", "FSI Vol. 1", { accept: ["አስር"] }),
    w("አሥራ አንድ", "asra and", "eleven", "number", "Numbers 1–12", "grammar", "አሥራ አንድ ሰዓት።", "Eleven o'clock (5 p.m.).", "FSI Vol. 1", { accept: ["አስራ አንድ"] }),
    w("አሥራ ሁለት", "asra hulet", "twelve", "number", "Numbers 1–12", "grammar", "አሥራ ሁለት ሰዓት።", "Twelve o'clock (6 p.m., the start of the Ethiopian evening).", "FSI Vol. 1", { accept: ["አስራ ሁለት"] }),

    // ===== together deck: introducing yourself =====
    w("እኔ", "inie", "I", "pron", "Introducing yourself", "together", "እኔ ሽፍን ነኝ።", "I am Shifin.", "SI line 4"),
    w("ነኝ", "negn", "I am", "verb", "Introducing yourself", "together", "እኔ ተመራማሪ ነኝ።", "I am a researcher.", "SI lines 4–7"),
    w("አንቺ", "anchi", "you (to a woman)", "pron", "Introducing yourself", "together", "አንቺ ማን ነሽ?", "Who are you?", "PDF L2 p.1"),
    w("ነሽ", "nesh", "you are (to a woman)", "verb", "Introducing yourself", "together", "አንቺ ማርታ ነሽ?", "Are you Martha?", "PDF L2 p.1"),
    w("አንተ", "ante", "you (to a man)", "pron", "Introducing yourself", "together", "አንተ ማን ነህ?", "Who are you?", "PDF L2 p.1"),
    w("ነህ", "neh", "you are (to a man)", "verb", "Introducing yourself", "together", "አንተ አበበ ነህ?", "Are you Abebe?", "PDF L2 p.1"),
    w("ናት", "nat", "she is", "verb", "Introducing yourself", "together", "ማርታ አስተማሪ ናት።", "Martha is a teacher.", "PDF L2 p.1", { accept: ["ነች"], note: "ነች and ናት both mean “she is”; the sources use both." }),
    w("ተመራማሪ", "temeramari", "researcher", "noun", "Introducing yourself", "together", "እኔ ተመራማሪ ነኝ።", "I am a researcher.", "SI line 6"),
    w("ፕሮጀክት አስተባባሪ", "project astebabari", "project coordinator", "noun", "Introducing yourself", "together", "እኔ ፕሮጀክት አስተባባሪ ነኝ።", "I am a project coordinator.", "SI line 6"),
    w("የእንስሳት ሐኪም", "ye-insisat hakim", "veterinarian (animal doctor)", "noun", "Introducing yourself", "together", "እኔ የእንስሳት ሐኪም ነኝ።", "I am a veterinarian.", "SI line 6"),
    w("ቴክኒሺያን", "tekinishiyan", "technician", "noun", "Introducing yourself", "together", "እኔ ቴክኒሺያን ነኝ።", "I am a technician.", "SI line 6"),
    w("አሜሪካዊት", "amerikawit", "American (a woman)", "adj", "Introducing yourself", "together", "እኔ አሜሪካዊት ነኝ።", "I am American.", "SI line 5 (አሜሪካዊ); feminine form as in PDF L2 (ኬንያዊት, ሱዳናዊት)", { forms: [{ am: "አሜሪካዊ", tr: "amerikawi", en: "American (a man)" }], accept: ["አሜሪካዊ"], sourceOriginal: "አሜሪካዊ", note: "See corrections log C-69: the learner is a woman, so the -ዊት form is used." }),
    w("ኢትዮጵያዊት", "ityopiyawit", "Ethiopian (a woman)", "adj", "Introducing yourself", "together", "እኔ ኢትዮጵያዊት ነኝ።", "I am Ethiopian.", "SI line 5 (ኢትዮጵያዊ); feminine form as in PDF L2", { forms: [{ am: "ኢትዮጵያዊ", tr: "ityopiyawi", en: "Ethiopian (a man)" }], accept: ["ኢትዮጵያዊ"], sourceOriginal: "ኢትዮጵያዊ" }),
    w("እኖራለሁ", "inoralehu", "I live (somewhere)", "verb", "Introducing yourself", "together", "እኔ ዴንቨር ኮሎራዶ እኖራለሁ።", "I live in Denver, Colorado.", "SI line 7"),
    w("ይኸው ነው", "yikhew new", "that is all, that's it", "expr", "Introducing yourself", "together", "ይኸው ነው። አመሰግናለሁ።", "That is all. Thank you.", "SI line 8"),
    w("ሽፍን", "Shifin", "Shifin (a woman's name; the learner in this course)", "name", "Introducing yourself", "together", "እኔ ሽፍን ነኝ።", "I am Shifin.", "SI lines 1, 4; VB line 1"),
    w("ማርታ", "Marta", "Martha (a woman's name)", "name", "Introducing yourself", "together", "ማርታ ጓደኛ ናት።", "Martha is a friend.", "PDF L2 p.1"),
    w("ቤዛ", "Bieza", "Beza (a woman's name)", "name", "Introducing yourself", "together", "ቤዛ አስተማሪ ናት።", "Beza is a teacher.", "SI line 1; VB lines 1, 224"),
    w("ሕያው", "Hiyaw", "Hiyaw (a name; the word also means “living”)", "name", "Introducing yourself", "together", "ሕያው ጓደኛ ነው።", "Hiyaw is a friend.", "SI line 1; VB lines 1, 219"),
    w("መላከ", "Melake", "Melake (a name)", "name", "Introducing yourself", "together", "መላከ ተማሪ ነው።", "Melake is a student.", "SI line 1; VB lines 1, 218"),
    w("ዴንቨር", "Dienver", "Denver", "name", "Introducing yourself", "together", "ዴንቨር ኮሎራዶ እኖራለሁ።", "I live in Denver, Colorado.", "SI line 7"),
    w("ኮሎራዶ", "Kolorado", "Colorado", "name", "Introducing yourself", "together", "ዴንቨር ኮሎራዶ ነው።", "Denver is in Colorado.", "SI line 7")
  ];
  const id = am => { const v = V.find(x => x.am === am); if (!v) throw new Error("no vocab " + am); return v.id; };
  const ids = (...ams) => ams.map(id);
  const deckOf = s => V.filter(v => v.section === s).map(v => v.id);

  const L = {
    id: "lesson01", number: 1, titleAm: "ትምህርት አንድ", titleEn: "Lesson 1", subtitleEn: "Foundations: the fidel, greetings, days and hours",
    theme: { en: "Daily life: the fidel, greetings and the day", am: "የዕለት ተዕለት ሕይወት" },
    sectionThemes: {
      vocabulary: { en: "Greetings and courtesy", am: "ሰላምታ እና ትሕትና" },
      story: { en: "Arriving in Addis Ababa", am: "አዲስ አበባ መድረስ" },
      culture: { en: "The fidel and the Ge'ez script", am: "ፊደል እና የግዕዝ ጽሕፈት" },
      grammar: { en: "Names, days and hours", am: "ስም፣ ቀናት እና ሰዓት" },
      together: { en: "Introducing yourself", am: "ራስን ማስተዋወቅ" }
    },
    goals: [
      { am: "ፊደል ማንበብ እችላለሁ።", en: "I can read the fidel: the seven orders of a letter." },
      { am: "ሰላምታ መስጠት እና መመለስ እችላለሁ።", en: "I can greet someone and answer a greeting, at any time of day." },
      { am: "ራሴን በስም እና በሥራ ማስተዋወቅ እችላለሁ።", en: "I can introduce myself by name, nationality and job." },
      { am: "የሳምንቱን ቀናት መናገር እችላለሁ።", en: "I can say the days of the week." },
      { am: "ሰዓት መጠየቅ እና መመለስ እችላለሁ።", en: "I can ask what time it is and answer on the Ethiopian clock." }
    ],
    warmup: [
      { am: "ስምሽ ማን ነው?", en: "What is your name?" },
      { am: "ዛሬ ቀኑ ምንድን ነው?", en: "What day is it today?" },
      { am: "አሁን ስንት ሰዓት ነው?", en: "What time is it now?" }
    ],
    vocab: V,
    // Amharic words used in this lesson that are not Lesson 1 vocabulary. Each one is either a word
    // the learner only has to recognise (a quoted example, a reading word, a culture term) or a form
    // taught later. The automated check in tests/run-tests.js requires every word to be listed here
    // or taught, so that a typo cannot hide.
    allowWords: [
      // words that appear inside goal and theme labels, which are signposts rather than content
      "በሥራ", "ሥራ", "መስጠት", "መመለስ", "አደር",
      // quoted example sentences from later lessons, shown with a translation
      "ስለዘገየሁ", "እጀምራለሁ", "የለም", "ገበያ", "ተማሪ", "ቤተሰብ", "መኪና", "የመጀመሪያው",
      // plural greeting forms that appear only in the Lesson 1 table
      "ዋላችሁ", "አመሻችሁ", "አደራችሁ", "መጣችሁ", "ሁኑ", "እደሩ", "ናችሁ",
      // words used in the culture reading about the script
      "እንግሊዝኛ", "ሀሁ", "ድምፅ", "ከግራ", "ቀኝ", "ወንጌል", "ትግራይ",
      // reading words from the Verbs.docx practice sheet, glossed beside the task
      "ኮካኮላ", "ጊዜ", "ሌላ", "ካኪ", "ሌባ", "ጋዜጣ", "ሻይ", "ኬክ", "ባሊ", "ቢላዋ", "ፍሬ", "ምሕረት", "መልካም", "ሳሙና",
      "ክክ", "ዜና", "ሁልጊዜ", "ምን", "ኩኩ", "በላ", "ልደት", "ኬላ", "ክብር", "ጋቢ", "ሕዝብ", "ከበሮ",
      // words that appear only inside an English prompt as a gloss
      "ቀላል", "ከባድ", "ረጅም"
    ],
    sections: {}
  };

  // ================= VOCABULARY: Greetings and courtesy =================
  L.sections.vocabulary = {
    deck: deckOf("vocabulary"),
    practice: [
      { id: "l01-vocab-p1", type: "oddOneOut", prompt: "Three of these are greetings you use when you arrive. Which one is a goodbye?", options: ["ሰላም", "ጤና ይስጥልኝ", "ደህና ሁኚ", "እንደምን ነሽ"], answer: 2, explanation: "ደህና ሁኚ is “goodbye” (stay well). The other three are said when you meet someone.", source: "original" },
      { id: "l01-vocab-p2", type: "oddOneOut", prompt: "Which word does not belong?", options: ["አዎ", "አይ", "እሺ", "ሻንጣ"], answer: 3, explanation: "አዎ, አይ and እሺ are answers; ሻንጣ (suitcase) is a thing.", source: "original" },
      { id: "l01-vocab-p3", type: "oddOneOut", prompt: "Three of these belong to one time of day. Which one does not?", options: ["እንደምን አደርሽ", "ጠዋት", "ሌሊት", "ቡና"], answer: 3, explanation: "እንደምን አደርሽ (good morning), ጠዋት (morning) and ሌሊት (night) are about time of day; ቡና is coffee.", source: "original" },
      { id: "l01-vocab-p4", type: "matching", prompt: "Match each greeting with the time of day you use it.", pairs: [{ left: "እንደምን አደርሽ?", right: "in the morning" }, { left: "እንዴት ዋልሽ?", right: "in the afternoon" }, { left: "ሰላም አመሸሽ?", right: "in the evening" }, { left: "ደህና እደሪ!", right: "when you part at night" }, { left: "ጤና ይስጥልኝ", right: "at any time of day" }, { left: "ደህና ሁኚ", right: "when you leave" }], explanation: "Amharic changes the greeting with the part of the day: አደርሽ asks about the night just past, ዋልሽ about the day, አመሸሽ about the evening.", source: "SI line 3; PDF L5 ሠ.11, 14, 21; FSI Vol. 1" },
      { id: "l01-vocab-p5", type: "matching", prompt: "Match each line with the answer that fits it.", pairs: [{ left: "እንደምን ነሽ?", right: "ደህና ነኝ፤ እግዚአብሔር ይመስገን።" }, { left: "አመሰግናለሁ!", right: "ምንም አይደለም።" }, { left: "እንኳን ደህና መጣሽ!", right: "እንኳን ደህና ቈየሽ!" }, { left: "አንቺ ማርታ ነሽ?", right: "አዎ፤ እኔ ማርታ ነኝ።" }, { left: "ደህና ሁኚ!", right: "ደህና ሁን!" }, { left: "ስምሽ ማን ነው?", right: "እኔ ሽፍን ነኝ።" }], explanation: "Each greeting has its own set answer. Learning the pair is easier than learning the two halves separately.", source: "SI lines 3–4; PDF L2 ሀ.4; PDF L5 መ.4–5; FSI Vol. 1" },
      { id: "l01-vocab-p6", type: "fillDialogue", prompt: "Complete the meeting at the airport. Tap a blank, then a word from the bank, or type it.", lines: [{ speaker: "ማርታ", text: "ሰላም! እንደምን ___?" }, { speaker: "ሽፍን", text: "ደህና ነኝ፤ ___ ይመስገን። አንቺስ?" }, { speaker: "ማርታ", text: "ደህና ነኝ። አንቺ ሽፍን ___?" }, { speaker: "ሽፍን", text: "___፤ እኔ ሽፍን ነኝ።" }, { speaker: "ማርታ", text: "እንኳን ደህና ___!" }, { speaker: "ሽፍን", text: "___!" }], bank: ["ነሽ", "እግዚአብሔር", "ነሽ", "አዎ", "መጣሽ", "አመሰግናለሁ"], answer: ["ነሽ", "እግዚአብሔር", "ነሽ", "አዎ", "መጣሽ", "አመሰግናለሁ"], explanation: "Both questions are put to a woman, so both take ነሽ. The welcome to a woman is እንኳን ደህና መጣሽ.", source: "original (patterns from SI and PDF L5 መ)" },
      { id: "l01-vocab-p7", type: "fillBlanks", prompt: "Fill in the greeting for the right person.", text: "To a woman: እንኳን ደህና ___! · To a man: እንኳን ደህና ___! · To a group: እንኳን ደህና ___!", bank: ["መጣሽ", "መጣህ", "መጣችሁ"], answer: ["መጣሽ", "መጣህ", "መጣችሁ"], explanation: "The ending shows who you are talking to: -ሽ a woman, -ህ a man, -አችሁ more than one.", source: "PDF L5 መ.4" },
      { id: "l01-vocab-p8", type: "type", mode: "en", prompt: "What does ጤና ይስጥልኝ mean, and when do you use it?", answer: "hello at any time of day", accept: ["hello", "hello, any time of day", "hello all day", "a polite hello", "hello any time"], explanation: "Literally “may He give you health”. It works morning, afternoon and evening, which makes it the safest greeting to start with.", source: "SI line 3" },
      { id: "l01-vocab-p9", type: "type", prompt: "Someone thanks you: አመሰግናለሁ! Reply “you are welcome”.", answer: "ምንም አይደለም።", accept: ["ምንም አይደለም"], answerTr: "minim aydellem", explanation: "ምንም አይደለም is literally “it is nothing”.", source: "FSI Vol. 1 Unit 1" },
      { id: "l01-vocab-p10", type: "type", prompt: "You meet ማርታ in the morning. Greet her (good morning).", answer: "እንደምን አደርሽ?", accept: ["እንደምን አደርሽ", "እንደምን አደርሽ ማርታ?", "ሰላም፤ እንደምን አደርሽ?"], answerTr: "indemin adersh", explanation: "አደርሽ asks a woman how she spent the night.", source: "PDF L5 ሠ.11" },
      { id: "l01-vocab-p11", type: "type", prompt: "Answer this greeting with the two-part answer everyone uses: እንደምን ነሽ?", answer: "ደህና ነኝ፤ እግዚአብሔር ይመስገን።", accept: ["ደህና ነኝ፤ እግዚአብሔር ይመስገን", "ደህና ነኝ። እግዚአብሔር ይመስገን።", "ደህና፤ እግዚአብሔር ይመስገን።", "ደህና ነኝ"], answerTr: "dehna negn, igziabhier yimesgen", explanation: "The second half, “thank God”, is part of the ordinary answer and is said even on a bad day.", source: "PDF L2 ሀ.4" },
      { id: "l01-vocab-p12", type: "open", prompt: "Write the four greetings you would use on one full day: morning, afternoon, evening, and when you part at night.", modelAnswer: "ጠዋት፦ እንደምን አደርሽ?\nከሰዓት በኋላ፦ እንዴት ዋልሽ?\nማታ፦ ሰላም አመሸሽ?\nሌሊት፦ ደህና እደሪ!", modelAnswerEn: "Morning: good morning. Afternoon: good afternoon. Evening: good evening. At night: good night.", checklist: ["Used a different greeting for each part of the day", "Endings match the person I am speaking to (-ሽ to a woman, -ህ to a man)"], source: "PDF L5 ሠ.11, 14, 21; FSI Vol. 1" }
    ],
    communication: [
      { id: "l01-vocab-c1", type: "rolePlay", prompt: "Role-play: you are ሽፍን, arriving at ቦሌ airport. ማርታ is waiting for you. Choose your lines.", partnerName: "ማርታ", meName: "ሽፍን", start: "start",
        nodes: {
          start: { partner: "ሰላም! እንደምን አደርሽ?", partnerEn: "Hello! Good morning (how did you spend the night)?", choices: [{ text: "ደህና ነኝ፤ እግዚአብሔር ይመስገን። አንቺስ?", en: "I am fine, thank God. And you?", next: "n1" }, { text: "ሰላም! ደህና ነኝ። አንቺ ማን ነሽ?", en: "Hello! I am fine. Who are you?", next: "n2" }] },
          n1: { partner: "እኔም ደህና ነኝ። እኔ ማርታ ነኝ። አንቺ ሽፍን ነሽ?", partnerEn: "I am fine too. I am Martha. Are you Shifin?", choices: [{ text: "አዎ፤ እኔ ሽፍን ነኝ።", en: "Yes, I am Shifin.", next: "n3" }, { text: "አይ፤ እኔ ሽፍን አይደለሁም። እኔ ቤዛ ነኝ።", en: "No, I am not Shifin. I am Beza.", next: "n3b" }] },
          n2: { partner: "እኔ ማርታ ነኝ። ጓደኛ ነኝ። አንቺ ሽፍን ነሽ?", partnerEn: "I am Martha. I am a friend. Are you Shifin?", choices: [{ text: "አዎ፤ እኔ ሽፍን ነኝ። አመሰግናለሁ።", en: "Yes, I am Shifin. Thank you.", next: "n3" }] },
          n3b: { partner: "ይቅርታ! ሽፍን የት ነሽ? — ይቅርታ፣ ስሜ ማርታ ነው።", partnerEn: "Sorry! I was looking for Shifin. Sorry, my name is Martha.", choices: [{ text: "ምንም አይደለም።", en: "It is nothing.", next: "n4" }] },
          n3: { partner: "እንኳን ደህና መጣሽ፣ ሽፍን! ሻንጣ ትልቅ ነው!", partnerEn: "Welcome, Shifin! Your suitcase is big!", choices: [{ text: "አመሰግናለሁ! አዎ፤ በጣም ትልቅ ነው።", en: "Thank you! Yes, it is very big.", next: "n4" }, { text: "እንኳን ደህና ቈየሽ! ትልቅ ነው።", en: "Good to find you well! It is big.", next: "n4" }] },
          n4: { partner: "አሁን ስንት ሰዓት ነው?", partnerEn: "What time is it now?", typed: true, model: "ሦስት ሰዓት ነው።", next: "end" },
          end: { partner: "እሺ። ታክሲ ወደ ፒያሳ ነው። ደህና ሁኚ!", partnerEn: "All right. The taxi goes to Piassa. See you!", end: true, note: "Run it again and take the other branch." }
        }, source: "original (patterns from SI and PDF L5 መ)" },
      { id: "l01-vocab-c2", type: "open", prompt: "Write-it: a short greeting exchange (4 lines) between you and a neighbour you meet in the evening. One of you has not been seen for a while, so use ጠፋሽ or ጠፋህ.", modelAnswer: "— ሰላም አመሸሽ! ጠፋሽ!\n— ሰላም አመሸህ። አዎ፤ ይቅርታ።\n— ደህና ነሽ? ቤተሰብ ደህና ነው?\n— ደህና ነኝ፤ እግዚአብሔር ይመስገን። አመሰግናለሁ።", modelAnswerEn: "— Good evening! Where have you been! — Good evening. Yes, sorry. — Are you well? Is the family well? — I am fine, thank God. Thank you.", checklist: ["Used an evening greeting", "Used ጠፋሽ or ጠፋህ for the right person", "Answered with ደህና ነኝ and እግዚአብሔር ይመስገን"], source: "PDF L4 ሐ.16; PDF L5 ሠ.18, 21" },
      { id: "l01-vocab-c3", type: "tutorCard", title: "Greet and part, four times of day", task: "With a teacher or friend: greet each other four times, once for each part of the day (morning, afternoon, evening, parting at night). Then swap, and have your partner use the forms for a man and for a group so you hear all the endings.", phrases: [{ am: "ጤና ይስጥልኝ", en: "hello (any time)" }, { am: "እንደምን አደርሽ? / አደርክ?", en: "good morning (to a woman / a man)" }, { am: "እንዴት ዋልሽ? / ዋልክ?", en: "good afternoon" }, { am: "ሰላም አመሸሽ? / አመሸህ?", en: "good evening" }, { am: "ደህና ነኝ፤ እግዚአብሔር ይመስገን።", en: "I am fine, thank God." }, { am: "እንኳን ደህና መጣሽ! — እንኳን ደህና ቈየሽ!", en: "Welcome! — Good to find you well!" }, { am: "ደህና ሁኚ / ሁን / ሁኑ", en: "goodbye (to a woman / a man / a group)" }, { am: "ደህና እደሪ / እደር", en: "good night" }], modelAnswers: [{ am: "— እንደምን አደርሽ? — ደህና ነኝ፤ እግዚአብሔር ይመስገን። አንቺስ?", en: "— Good morning. — I am fine, thank God. And you?" }, { am: "— ደህና እደር! — ደህና እደሪ!", en: "— Good night! — Good night!" }], source: "original" }
    ],
    canDo: { id: "l01-vocab-cando", type: "canDo", source: "original", statement: { am: "ሰላምታ መስጠት እና መመለስ እችላለሁ።", en: "I can greet someone and answer a greeting." }, task: { type: "type", prompt: "Prove it: it is the evening and you meet ማርታ. Greet her, then answer her “እንደምን ነሽ?”", answer: "ሰላም አመሸሽ! ደህና ነኝ፤ እግዚአብሔር ይመስገን።", accept: ["ሰላም አመሸሽ። ደህና ነኝ፤ እግዚአብሔር ይመስገን።", "ሰላም አመሸሽ! ደህና ነኝ።", "ሰላም አመሸሽ፤ ደህና ነኝ፤ እግዚአብሔር ይመስገን።"], answerTr: "selam ameshesh, dehna negn igziabhier yimesgen", explanation: "Evening greeting to a woman, then the standard two-part answer.", source: "PDF L5 ሠ.21; PDF L2 ሀ.4" } }
  };

  // ================= STORY =================
  L.sections.story = {
    deck: deckOf("story"),
    episode: {
      title: { am: "ሽፍን አዲስ አበባ", en: "Shifin in Addis Ababa" },
      cast: ["ሽፍን", "ማርታ"],
      lines: [
        { speaker: "", am: "ጤና ይስጥልኝ! እኔ ሽፍን ነኝ። አሜሪካዊትና ኢትዮጵያዊት ነኝ። ተመራማሪ ነኝ። ዴንቨር ኮሎራዶ እኖራለሁ። አሁን በአዲስ አበባ ነኝ።", en: "Hello! I am Shifin. I am American and Ethiopian. I am a researcher. I live in Denver, Colorado. Now I am in Addis Ababa." },
        { speaker: "", am: "ዛሬ ሰኞ ነው። አሁን ሦስት ሰዓት ጠዋት ነው። ሽፍን በቦሌ አየር ማረፊያ ናት። አውሮፕላን ከዴንቨር ነው። ሻንጣ ትልቅ ነው።", en: "Today is Monday. It is now three o'clock in the morning (9 a.m.). Shifin is at Bole airport. The plane is from Denver. The suitcase is big." },
        { speaker: "ማርታ", am: "ሰላም! እንደምን አደርሽ?", en: "Hello! Good morning!" },
        { speaker: "ሽፍን", am: "ደህና ነኝ፤ እግዚአብሔር ይመስገን። አንቺስ? እንደምን አደርሽ?", en: "I am fine, thank God. And you? Good morning." },
        { speaker: "ማርታ", am: "ደህና ነኝ። አንቺ ሽፍን ነሽ?", en: "I am fine. Are you Shifin?" },
        { speaker: "ሽፍን", am: "አዎ፤ እኔ ሽፍን ነኝ። አንቺ ማን ነሽ?", en: "Yes, I am Shifin. Who are you?" },
        { speaker: "ማርታ", am: "እኔ ማርታ ነኝ። ጓደኛ ነኝ። አማርኛ አስተማሪ ነኝ። እንኳን ደህና መጣሽ!", en: "I am Martha. I am a friend. I am an Amharic teacher. Welcome!" },
        { speaker: "ሽፍን", am: "እንኳን ደህና ቈየሽ! አመሰግናለሁ ማርታ።", en: "Good to find you well! Thank you, Martha." },
        { speaker: "ማርታ", am: "ምንም አይደለም። ሻንጣ በጣም ትልቅ ነው!", en: "It is nothing. The suitcase is very big!" },
        { speaker: "ሽፍን", am: "አዎ፤ በጣም ትልቅ ነው። መጽሐፍ ነው።", en: "Yes, it is very big. It is books." },
        { speaker: "ማርታ", am: "መጽሐፍ? በጣም ጥሩ!", en: "Books? Very good!" },
        { speaker: "", am: "አሁን አራት ሰዓት ነው። ታክሲ ወደ ፒያሳ ነው። አዲስ አበባ ትልቅ ነው።", en: "It is now four o'clock (10 a.m.). The taxi goes to Piassa. Addis Ababa is big." },
        { speaker: "ማርታ", am: "ሽፍን፣ ትምህርት ሰኞ እና ሮብ ነው።", en: "Shifin, the class is on Monday and Wednesday." },
        { speaker: "ሽፍን", am: "ጥሩ ነው። ትምህርት ስንት ሰዓት ነው?", en: "Good. What time is the class?" },
        { speaker: "ማርታ", am: "ስምንት ሰዓት ተኩል ነው። ከሰዓት በኋላ ነው።", en: "Half past eight (2:30 p.m.). It is in the afternoon." },
        { speaker: "ሽፍን", am: "ስምንት ሰዓት ተኩል? እሺ። ዛሬ ሰኞ ነው፤ ትምህርት ዛሬ ነው?", en: "Half past eight? All right. Today is Monday; is the class today?" },
        { speaker: "ማርታ", am: "አይ፤ ዛሬ አይደለም። ነገ ማክሰኞ ነው፤ ትምህርት ማክሰኞ አይደለም። ሮብ ነው።", en: "No, not today. Tomorrow is Tuesday; the class is not on Tuesday. It is on Wednesday." },
        { speaker: "", am: "አሁን ሽፍን በፒያሳ ናት። ፒያሳ ትልቅ ነው። ቡና ቤት ጥሩ ነው።", en: "Now Shifin is in Piassa. Piassa is big. The café is good." },
        { speaker: "ማርታ", am: "ቡና በጣም ጥሩ ነው። አቦል፣ ቶና፣ በረካ — ሦስት ስኒ ነው።", en: "The coffee is very good. Abol, tona, bereka: three cups." },
        { speaker: "ሽፍን", am: "አቦል? ቶና? በረካ?", en: "Abol? Tona? Bereka?" },
        { speaker: "ማርታ", am: "አዎ። አቦል አንድ ነው። ቶና ሁለት ነው። በረካ ሦስት ነው።", en: "Yes. Abol is the first, tona the second, bereka the third." },
        { speaker: "ሽፍን", am: "እሺ! በጣም ጥሩ።", en: "All right! Very good." },
        { speaker: "ማርታ", am: "ሽፍን፣ ይህ ፊደል ነው። ፊደል ሰባት ነው፦ ግዕዝ፣ ካዕብ፣ ሣልስ፣ ራብዕ፣ ኃምስ፣ ሳድስ፣ ሳብዕ።", en: "Shifin, this is the fidel. A letter has seven forms: Ge'ez, ka'ib, salis, rabi', hamis, sadis, sabi'." },
        { speaker: "ሽፍን", am: "ሰባት! ለ፣ ሉ፣ ሊ፣ ላ፣ ሌ፣ ል፣ ሎ።", en: "Seven! Le, lu, li, la, lie, l, lo." },
        { speaker: "ማርታ", am: "በጣም ጥሩ! አንቺ ጎበዝ ነሽ!", en: "Very good! You are clever!" },
        { speaker: "ሽፍን", am: "አመሰግናለሁ! ፊደል ቆንጆ ነው። አማርኛ ቋንቋ ነው፤ ትግርኛም ቋንቋ ነው።", en: "Thank you! The fidel is beautiful. Amharic is a language; Tigrinya is a language too." },
        { speaker: "ማርታ", am: "አዎ። ግዕዝ ጥንታዊ ቋንቋ ነው። ጽሕፈት ግዕዝ ነው።", en: "Yes. Ge'ez is an ancient language. The writing is Ge'ez." },
        { speaker: "ሽፍን", am: "አሁን ስንት ሰዓት ነው?", en: "What time is it now?" },
        { speaker: "ማርታ", am: "አምስት ሰዓት ከሩብ ነው።", en: "It is a quarter past five (11:15 a.m.)." },
        { speaker: "ሽፍን", am: "አምስት ሰዓት ከሩብ! እሺ። ደህና ሁኚ ማርታ።", en: "A quarter past five! All right. Goodbye, Martha." },
        { speaker: "ማርታ", am: "ደህና ሁኚ ሽፍን። ሮብ ስምንት ሰዓት ተኩል! ደህና እደሪ።", en: "Goodbye, Shifin. Wednesday at half past eight! Good night." },
        { speaker: "", am: "ዛሬ ጥሩ ቀን ነው። ሽፍን ደህና ናት።", en: "Today is a good day. Shifin is well." }
      ],
      glossary: { "በ": "in, at (በአዲስ አበባ = in Addis Ababa)", "ወደ": "to, toward (ወደ ፒያሳ = to Piassa)", "ከ": "from (ከዴንቨር = from Denver)", "በቦሌ": "in Bole (በ = in)", "ከዴንቨር": "from Denver (ከ = from)", "በአዲስ": "in Addis (በ = in)", "በፒያሳ": "in Piassa (በ = in)", "ቦሌ": "Bole, the district of Addis Ababa where the airport is", "ፒያሳ": "Piassa, the old shopping quarter of Addis Ababa", "ትምህርት": "lesson, class, study", "ይህ": "this", "አንቺስ": "and you? (-ስ = and what about…)", "ትግርኛም": "Tigrinya too (-ም = also)", "አሜሪካዊትና": "American and… (-ና = and)", "ሽፍን": "Shifin, the learner in this course (a woman)", "ማርታ": "Martha", "ለ": "le – the letter ለ, 1st order", "ሉ": "lu – ለ in the 2nd order", "ሊ": "li – ለ in the 3rd order", "ላ": "la – ለ in the 4th order", "ሌ": "lie – ለ in the 5th order", "ል": "l – ለ in the 6th order", "ሎ": "lo – ለ in the 7th order" },
      newWords: ids("አየር ማረፊያ", "አውሮፕላን", "ታክሲ", "ቡና ቤት", "ስኒ")
    },
    expressions: [
      { group: "Greeting", am: "እንደምን አደርሽ?", en: "Good morning (to a woman)." },
      { group: "Greeting", am: "ደህና ነኝ፤ እግዚአብሔር ይመስገን።", en: "I am fine, thank God." },
      { group: "Greeting", am: "እንኳን ደህና መጣሽ! — እንኳን ደህና ቈየሽ!", en: "Welcome! — Good to find you well!" },
      { group: "Introducing", am: "እኔ ሽፍን ነኝ። ተመራማሪ ነኝ።", en: "I am Shifin. I am a researcher." },
      { group: "Introducing", am: "አንቺ ማን ነሽ?", en: "Who are you?" },
      { group: "Asking about time", am: "አሁን ስንት ሰዓት ነው?", en: "What time is it now?" },
      { group: "Asking about time", am: "ትምህርት ስንት ሰዓት ነው?", en: "What time is the class?" },
      { group: "Agreeing", am: "እሺ። በጣም ጥሩ!", en: "All right. Very good!" },
      { group: "Thanking", am: "አመሰግናለሁ! — ምንም አይደለም።", en: "Thank you! — You are welcome." },
      { group: "Parting", am: "ደህና ሁኚ። ደህና እደሪ።", en: "Goodbye. Good night." }
    ],
    comprehension: [
      { id: "l01-story-q1", type: "whoSaid", prompt: "Who said it?", line: "እኔ ማርታ ነኝ። ጓደኛ ነኝ። አማርኛ አስተማሪ ነኝ።", options: ["ሽፍን", "ማርታ"], answer: 1, explanation: "Martha introduces herself as a friend and an Amharic teacher.", source: "original" },
      { id: "l01-story-q2", type: "whoSaid", prompt: "Who said it?", line: "ሰባት! ለ፣ ሉ፣ ሊ፣ ላ፣ ሌ፣ ል፣ ሎ።", options: ["ማርታ", "ሽፍን"], answer: 1, explanation: "Shifin reads the seven orders of ለ out loud.", source: "original" },
      { id: "l01-story-q3", type: "trueFalse", prompt: "True or false?", statement: "ዛሬ ሰኞ ነው።", answer: true, explanation: "The second line of the episode says so.", source: "original" },
      { id: "l01-story-q4", type: "trueFalse", prompt: "True or false?", statement: "ትምህርት ማክሰኞ ነው።", answer: false, correction: "ትምህርት ሰኞ እና ሮብ ነው።", explanation: "Martha says the class is on Monday and Wednesday, not Tuesday.", source: "original" },
      { id: "l01-story-q5", type: "trueFalse", prompt: "True or false?", statement: "ሽፍን ኢትዮጵያዊት ናት።", answer: true, explanation: "She says she is American and Ethiopian.", source: "original" },
      { id: "l01-story-q6", type: "mcq", prompt: "What time does Shifin arrive at the airport?", options: ["ሁለት ሰዓት", "ሦስት ሰዓት", "አራት ሰዓት", "አምስት ሰዓት ከሩብ"], answer: 1, explanation: "ሦስት ሰዓት ጠዋት, three o'clock in the morning, which is 9 a.m. on a European clock.", source: "original" },
      { id: "l01-story-q7", type: "mcq", prompt: "What is in the big suitcase?", options: ["ቡና", "መጽሐፍ", "ሻንጣ", "ስኒ"], answer: 1, explanation: "ሽፍን says: መጽሐፍ ነው። It is books.", source: "original" },
      { id: "l01-story-q8", type: "mcq", prompt: "ማርታ says three words in a row: አቦል፣ ቶና፣ በረካ. What are they?", options: ["the days of the week", "the three rounds of the coffee ceremony", "three names", "three orders of the fidel"], answer: 1, explanation: "They are the first, second and third serving of coffee in the ceremony.", source: "original; SI lines 26–28" },
      { id: "l01-story-q9", type: "order", prompt: "Put the events of the episode in order.", items: ["ሽፍን በቦሌ አየር ማረፊያ ናት።", "ማርታ፦ “እንኳን ደህና መጣሽ!”", "ታክሲ ወደ ፒያሳ ነው።", "ቡና፦ አቦል፣ ቶና፣ በረካ።", "ማርታ፦ “ይህ ፊደል ነው።”", "ሽፍን፦ “ደህና ሁኚ ማርታ።”"], explanation: "Airport, welcome, taxi, coffee, the fidel lesson, goodbye.", source: "original" }
    ],
    expansion: [
      { id: "l01-story-x1", type: "open", prompt: "Predict: it is ሮብ, half past eight, and the first Amharic class is starting. Write two or three sentences about it (Amharic or English).", modelAnswer: "ሮብ ነው። አሁን ስምንት ሰዓት ተኩል ነው። ሽፍን በትምህርት ቤት ናት። ማርታ አስተማሪ ናት።", modelAnswerEn: "It is Wednesday. It is now half past eight. Shifin is at the school. Martha is the teacher.", checklist: ["Named the day", "Named the time with ሰዓት", "Used ነው or ናት at the end of the sentence"], source: "original" },
      { id: "l01-story-x2", type: "open", prompt: "Your opinion: ፊደል ቀላል ነው ወይስ ከባድ? (Is the fidel easy or hard?) Answer in one sentence, in Amharic or English, and give one reason.", modelAnswer: "ፊደል ቆንጆ ነው። ሰባት ነው፤ ግን ጥሩ ነው።", modelAnswerEn: "The fidel is beautiful. There are seven forms of each letter, but that is fine.", checklist: ["Gave an opinion", "Gave one reason"], source: "original" },
      { id: "l01-story-x3", type: "info", prompt: "Cultural note", am: "በኢትዮጵያ ሰላምታ ረጅም ነው። “እንደምን ነሽ?” እና “ቤተሰብ ደህና ነው?” ጥሩ ነው።", en: "Greetings in Ethiopia are not one line, they are a short conversation. People ask after your night or your day, then after your family, your work and your health, and each question gets its own answer. Rushing straight to business feels cold, so the greeting is the business for the first minute. The usual answer to any of it is “fine, thank God” (እግዚአብሔር ይመስገን), even on a bad day. Notice also that a woman is addressed with -ሽ and a man with -ህ, so the same greeting has two shapes and you have to pick one. Sources: FSI Amharic Basic Course Vol. 1, Unit 1 (greeting dialogues); PDF Lesson 2 ለ.13–22; PDF Lesson 5 ሠ.1–21.", source: "FSI Vol. 1 Unit 1; PDF L2 ለ; PDF L5 ሠ" }
    ],
    canDo: { id: "l01-story-cando", type: "canDo", source: "original", statement: { am: "ቀላል ሰላምታ እና መተዋወቅ መረዳት እችላለሁ።", en: "I can follow a simple greeting and introduction." }, task: { type: "mcq", prompt: "Read: “ሰላም! እኔ ቤዛ ነኝ። አስተማሪ ነኝ። አንቺ ማን ነሽ?” What is Beza asking?", options: ["what time it is", "who you are", "where you live", "how you are"], answer: 1, explanation: "አንቺ ማን ነሽ? = Who are you?", source: "original" } }
  };

  // ================= CULTURE =================
  L.sections.culture = {
    deck: deckOf("culture"),
    reading: {
      title: { am: "ፊደል", en: "The fidel: Ethiopia's own script" },
      paragraphs: [
        { am: "አማርኛ በፊደል ነው። ፊደል ጥንታዊ ጽሕፈት ነው። ትግርኛም በፊደል ነው። ግዕዝም በፊደል ነው።", en: "Amharic is written in the fidel, the Ethiopic script. It is an ancient way of writing, and Amharic is not the only language that uses it: Tigrinya and the old church language Ge'ez are written in it too. Ge'ez gave the script its name, which is why the script is often called the Ge'ez script." },
        { am: "ፊደል እንደ እንግሊዝኛ ሀሁ አይደለም። አንድ ፊደል አንድ ቃል አይደለም፤ አንድ ፊደል አንድ ድምፅ ነው።", en: "The fidel is not an alphabet in the European sense. In English, a letter stands for a consonant or a vowel on its own, and you put two together to make a syllable. In the fidel, one character already is a syllable: a consonant with its vowel built in. So ለ is not “l”, it is “le”." },
        { am: "አንድ ፊደል ሰባት ነው፦ ግዕዝ፣ ካዕብ፣ ሣልስ፣ ራብዕ፣ ኃምስ፣ ሳድስ፣ ሳብዕ። ለ፣ ሉ፣ ሊ፣ ላ፣ ሌ፣ ል፣ ሎ።", en: "Every consonant therefore comes in seven shapes, one for each vowel, and the seven are called orders: ግዕዝ (1st, e), ካዕብ (2nd, u), ሣልስ (3rd, i), ራብዕ (4th, a), ኃምስ (5th, ie), ሳድስ (6th, no vowel or a very short i) and ሳብዕ (7th, o). The shape changes in a regular way, usually by adding a small stroke, ring or foot to the base letter, so once you know the pattern you can often guess a form you have not seen." },
        { am: "አማርኛ ሠላሳ ሦስት ፊደል ነው። ሠላሳ ሦስት በሰባት — ሁለት መቶ ሠላሳ አንድ ነው። ፊደል ከግራ ወደ ቀኝ ነው።", en: "Amharic uses about 33 base consonants. Thirty-three times seven gives 231 core characters, and on top of those there is a set of labialized forms (a consonant with a w in it) such as ቋ, ኳ, ሏ and ሟ, which the on-screen keyboard in this app shows on a second row. The script is written from left to right like English, sentences end with the full stop ። and words are separated inside a sentence by ፣ where English would use a comma." }
      ]
    },
    profile: {
      title: { am: "የጋሪማ ወንጌል", en: "The Garima Gospels" },
      paragraphs: [
        { am: "የጋሪማ ወንጌል በግዕዝ ነው። በጣም ጥንታዊ ነው። በትግራይ ነው።", en: "The oldest books written in this script are the Garima Gospels, three Ge'ez gospel books kept at the monastery of Abba Garima, east of Adwa in the Tigray region. Radiocarbon tests date the earliest of them to roughly 390–570 AD and the next to roughly 530–660, which makes them about 1,500 years old." },
        { am: "የጋሪማ ወንጌል ቆንጆ ነው። መጽሐፍ ነው።", en: "They matter twice over. They carry the earliest surviving record of the four gospels translated into Ge'ez, and they are illuminated, with painted portraits of the four evangelists at the front of each gospel. Scholars regard them as very likely the oldest surviving illuminated Christian manuscripts anywhere in the world, and the portraits set the pattern that later Ethiopian gospel books followed." }
      ]
    },
    checks: [
      { id: "l01-cult-1", type: "trueFalse", prompt: "True or false?", statement: "One fidel character stands for one consonant, like an English letter.", answer: false, correction: "One character stands for a whole syllable: a consonant with its vowel.", explanation: "ለ is “le”, not “l”. That is why there are seven shapes of each consonant.", source: "reading" },
      { id: "l01-cult-2", type: "trueFalse", prompt: "True or false?", statement: "Amharic, Tigrinya and Ge'ez are all written in the fidel.", answer: true, explanation: "The script is shared; it takes its other name, the Ge'ez script, from the old church language.", source: "reading" },
      { id: "l01-cult-3", type: "mcq", prompt: "About how many core characters does the Amharic fidel have?", options: ["33", "77", "231", "1,500"], answer: 2, explanation: "About 33 base consonants × 7 orders = 231, plus the labialized forms.", source: "reading" },
      { id: "l01-cult-4", type: "fillBlanks", prompt: "Complete the names of the seven orders, in order.", text: "ግዕዝ · ___ · ሣልስ · ___ · ኃምስ · ___ · ሳብዕ", answer: ["ካዕብ", "ራብዕ", "ሳድስ"], acceptEach: [["ካእብ"], ["ራብእ"], ["ሳድሥ"]], explanation: "1 ግዕዝ, 2 ካዕብ, 3 ሣልስ, 4 ራብዕ, 5 ኃምስ, 6 ሳድስ, 7 ሳብዕ.", source: "reading" },
      { id: "l01-cult-5", type: "type", mode: "en", prompt: "Short answer: where are the Garima Gospels kept?", answer: "at the Abba Garima monastery in Tigray", accept: ["Abba Garima monastery", "Abba Garima", "a monastery in Tigray", "Tigray", "Abba Garima monastery near Adwa", "in Ethiopia at Abba Garima"], explanation: "The monastery of Abba Garima, east of Adwa in the Tigray region of northern Ethiopia.", source: "profile" },
      { id: "l01-cult-6", type: "type", mode: "en", prompt: "Short answer: why are the Garima Gospels important? Give one reason.", answer: "they are probably the oldest surviving illuminated Christian manuscripts", accept: ["oldest illuminated Christian manuscripts", "oldest illustrated Bible", "earliest Geez translation of the gospels", "earliest gospels in Geez", "they are about 1500 years old", "oldest surviving illuminated manuscripts", "oldest evangelist portraits"], explanation: "Either answer counts: the earliest surviving Ge'ez gospel text, and probably the oldest illuminated Christian manuscripts in the world.", source: "profile" },
      { id: "l01-cult-7", type: "open", prompt: "Opinion: is a script where each character is a whole syllable easier or harder to learn than an alphabet? Answer in English or in simple Amharic, with one reason.", modelAnswer: "ፊደል ቆንጆ ነው። ሰባት ነው፤ ግን ጥሩ ነው።", modelAnswerEn: "There are more characters to learn, but reading is easier once you know them, because the vowel is already inside the letter and nothing is silent or ambiguous.", checklist: ["Gave an opinion", "Gave one reason"], source: "original" }
    ],
    sources: [
      "FSI Amharic Basic Course, Vol. 1, Unit 51 “Introduction to the Amharic Script” (public domain): https://www.fsi-language-courses.org/fsi-amharic-basic-course/51-introduction-to-the-amharic-script/",
      "Amharic orthography notes, r12a.github.io (script structure, 33 base consonants × 7 orders, labialized forms): https://r12a.github.io/scripts/ethi/am",
      "Writing in Amharic, INALCO (Institut National des Langues et Civilisations Orientales): https://www.inalco.fr/en/writing-amharic",
      "Garima Gospels – Wikipedia (radiocarbon dates c. 390–570 and c. 530–660; evangelist portraits): https://en.wikipedia.org/wiki/Garima_Gospels",
      "Abba Garima Monastery – Wikipedia (location east of Adwa, Tigray): https://en.wikipedia.org/wiki/Abba_Garima_Monastery",
      "The order names ግዕዝ, ካዕብ, ሣልስ, ራብዕ, ኃምስ, ሳድስ, ሳብዕ are the standard Ethiopic names, as listed in FSI Vol. 1 Unit 51 and in the Harvard ELIAS Amharic materials: https://elias.fas.harvard.edu/languages/amharic"
    ]
  };

  // ================= GRAMMAR =================
  L.sections.grammar = {
    deck: deckOf("grammar"),
    points: [
      {
        id: "l01-g1", title: { am: "ፊደል — ሰባቱ ቤቶች", en: "Reading the fidel: the seven orders" },
        explanation: "A fidel character is a **syllable**, not a letter: ለ is *le*, not *l*. Each consonant has **seven** shapes, called orders, one per vowel. The base shape is the 1st order and the others add a small stroke, ring or foot, almost always in the same way.\n\nThe seven orders and their vowels, in the learner's transliteration:\n\n1 **ግዕዝ** = e · 2 **ካዕብ** = u · 3 **ሣልስ** = i · 4 **ራብዕ** = a · 5 **ኃምስ** = ie · 6 **ሳድስ** = no vowel (or a very short i) · 7 **ሳብዕ** = o\n\nSome consonants have extra **labialized** forms, with a *w* in them: ቈ ቋ, ኰ ኳ, ጐ ጓ, and ሏ ሟ ሷ. In this app they sit on a second row of the keyboard, under the seven orders.",
        tables: [
          { title: "The seven orders", headers: ["", "1 ግዕዝ (e)", "2 ካዕብ (u)", "3 ሣልስ (i)", "4 ራብዕ (a)", "5 ኃምስ (ie)", "6 ሳድስ (–)", "7 ሳብዕ (o)"], rows: [["h", "ሀ", "ሁ", "ሂ", "ሃ", "ሄ", "ህ", "ሆ"], ["l", "ለ", "ሉ", "ሊ", "ላ", "ሌ", "ል", "ሎ"], ["m", "መ", "ሙ", "ሚ", "ማ", "ሜ", "ም", "ሞ"], ["r", "ረ", "ሩ", "ሪ", "ራ", "ሬ", "ር", "ሮ"], ["s", "ሰ", "ሱ", "ሲ", "ሳ", "ሴ", "ስ", "ሶ"], ["b", "በ", "ቡ", "ቢ", "ባ", "ቤ", "ብ", "ቦ"], ["t", "ተ", "ቱ", "ቲ", "ታ", "ቴ", "ት", "ቶ"], ["n", "ነ", "ኑ", "ኒ", "ና", "ኔ", "ን", "ኖ"], ["k", "ከ", "ኩ", "ኪ", "ካ", "ኬ", "ክ", "ኮ"], ["z", "ዘ", "ዙ", "ዚ", "ዛ", "ዜ", "ዝ", "ዞ"] ] },
          { title: "Labialized forms (a w inside the consonant)", headers: ["base", "with w"], rows: [["ለ", "ሏ"], ["መ", "ሟ"], ["ነ", "ኗ"], ["ከ", "ኰ ኳ ኴ ኵ"], ["ቀ", "ቈ ቋ ቌ ቍ"], ["ገ", "ጐ ጓ ጔ ጕ"]] }
        ],
        examples: [
          { am: "ኬ ኪ ከ ኩ · ኳ ካ ክ ኮ", en: "The ከ row as the learner's own practice sheet writes it, in mixed order.", source: "VB line 213" },
          { am: "ሉ ለ ሌ ሊ · ላ ሏ ል ሎ", en: "The ለ row, again in mixed order, with the labialized ሏ.", source: "VB line 214" },
          { am: "ቤት · ቡና · መኪና · ላሊበላ", en: "house · coffee · car · Lalibela — reading words from the same practice sheet.", source: "VB lines 218–225" }
        ],
        manualRef: true,
        practice: [
          { id: "l01-g1-1", type: "mcq", prompt: "Which is ለ in the 2nd order (ካዕብ)?", options: ["ላ", "ሉ", "ሊ", "ል"], answer: 1, explanation: "The 2nd order adds a short stroke at the middle right: ሉ = lu.", source: "VB line 214" },
          { id: "l01-g1-2", type: "mcq", prompt: "ሚ is which order of መ?", options: ["2nd (ካዕብ)", "3rd (ሣልስ)", "5th (ኃምስ)", "7th (ሳብዕ)"], answer: 1, explanation: "ሚ = mi, the 3rd order (ሣልስ).", source: "VB line 215" },
          { id: "l01-g1-3", type: "matching", prompt: "Match each character with its order.", pairs: [{ left: "ሰ", right: "1st · ግዕዝ (se)" }, { left: "ሱ", right: "2nd · ካዕብ (su)" }, { left: "ሲ", right: "3rd · ሣልስ (si)" }, { left: "ሳ", right: "4th · ራብዕ (sa)" }, { left: "ሴ", right: "5th · ኃምስ (sie)" }, { left: "ስ", right: "6th · ሳድስ (s)" }, { left: "ሶ", right: "7th · ሳብዕ (so)" }], explanation: "One consonant, seven vowels, seven shapes.", source: "Standard order names; FSI Vol. 1 Unit 51" },
          { id: "l01-g1-4", type: "fillBlanks", prompt: "Two characters are missing from the ለ row. Fill them in, in order.", text: "ለ · ሉ · ___ · ላ · ___ · ል · ሎ", answer: ["ሊ", "ሌ"], explanation: "3rd order ሊ (li) and 5th order ሌ (lie).", source: "VB line 214" },
          { id: "l01-g1-5", type: "fillBlanks", prompt: "Fill in the 4th order (ራብዕ) of each letter.", text: "መ → ___ · ነ → ___ · ከ → ___", answer: ["ማ", "ና", "ካ"], explanation: "The 4th order is the a vowel: ማ, ና, ካ.", source: "VB lines 213, 215, 216" },
          { id: "l01-g1-6", type: "type", prompt: "Write the 6th order (ሳድስ) of ተ.", answer: "ት", answerTr: "t", explanation: "ት has no vowel of its own, or a very short one.", source: "Fidel table" },
          { id: "l01-g1-7", type: "type", mode: "tr", prompt: "Read this word from the practice sheet and type its transliteration: ቤት", answer: "biet", acceptTr: ["bet", "beit", "byet"], explanation: "ቤ is the 5th order of በ (bie), then ት. The word means “house”.", source: "VB line 218" },
          { id: "l01-g1-8", type: "type", mode: "tr", prompt: "Read this word and type its transliteration: መኪና", answer: "mekina", acceptTr: ["mekkina", "mecina"], explanation: "መ + ኪ + ና. It means “car”.", source: "VB line 223" },
          { id: "l01-g1-9", type: "oddOneOut", prompt: "Three of these have a w inside them (labialized). Which one does not?", options: ["ኳ", "ሏ", "ኩ", "ሟ"], answer: 2, explanation: "ኩ is simply the 2nd order of ከ (ku). ኳ, ሏ and ሟ are labialized: kua, lua, mua.", source: "VB lines 213–216" },
          { id: "l01-g1-10", type: "type", prompt: "Use the ፊደል keyboard: write your first name in fidel, as best you can.", answer: "ሽፍን", accept: ["ሽፍን", "ቤዛ", "ሕያው", "መላከ", "ማርታ"], explanation: "Any of the course names counts here; the point is to find the letters on the keyboard. Tap a consonant, then pick the order you need.", source: "SI line 1", needsReview: false }
        ]
      },
      {
        id: "l01-g2", title: { am: "ሰላምታ", en: "Greetings: matching the ending to the person" },
        explanation: "Amharic has no single “you”. The **ending of the greeting** shows who you are talking to:\n\n**-ሽ** to a woman · **-ህ** to a man · **-አችሁ** to more than one · **-ዎ / -ዉ** polite, to one person you treat with respect\n\nSo one greeting has several shapes: **እንደምን አደርሽ?** to a woman, **እንደምን አደርክ?** to a man, **እንደምን አደራችሁ?** to a group. Note that the group ending joins onto the verb: አደር + አችሁ becomes **አደራችሁ**, not “አደር አችሁ”.\n\nThe greeting also changes with the **time of day**, because each one asks how you came through the part of the day just past:\n\n- **እንደምን አደርሽ?** — morning (“how did you spend the night?”)\n- **እንዴት ዋልሽ?** — afternoon (“how did you spend the day?”)\n- **ሰላም አመሸሽ?** — evening\n- **ጤና ይስጥልኝ** — any time of day, and the safest one to start with\n\nThe answer is almost always two parts: **ደህና ነኝ፤ እግዚአብሔር ይመስገን።** You say it even on a bad day. To hand the question back, add **-ስ**: አንቺስ? = and you?",
        table: { headers: ["Greeting", "to a woman", "to a man", "to more than one"], rows: [["how are you?", "እንደምን ነሽ?", "እንደምን ነህ?", "እንደምን ናችሁ?"], ["good morning", "እንደምን አደርሽ?", "እንደምን አደርክ?", "እንደምን አደራችሁ?"], ["good afternoon", "እንዴት ዋልሽ?", "እንዴት ዋልክ?", "እንዴት ዋላችሁ?"], ["good evening", "ሰላም አመሸሽ?", "ሰላም አመሸህ?", "ሰላም አመሻችሁ?"], ["welcome!", "እንኳን ደህና መጣሽ!", "እንኳን ደህና መጣህ!", "እንኳን ደህና መጣችሁ!"], ["goodbye", "ደህና ሁኚ", "ደህና ሁን", "ደህና ሁኑ"], ["good night", "ደህና እደሪ", "ደህና እደር", "ደህና እደሩ"]] },
        examples: [
          { am: "እንደምን ናችሁ? ደህና ነን፤ እግዚአብሔር ይመስገን፡፡", en: "How are you (pl.)? We are fine, thank God.", source: "PDF L2 ሀ.4" },
          { am: "እንኳን ደህና መጣህ!", en: "Welcome!", source: "PDF L5 ሠ.2" },
          { am: "ስለዘገየሁ ይቅርታ!", en: "Sorry I am late! (a phrase you will meet again in Lesson 5)", source: "PDF L5 ሠ.3" }
        ],
        practice: [
          { id: "l01-g2-1", type: "mcq", prompt: "You are greeting ማርታ, a woman. Which is right?", options: ["እንደምን ነህ?", "እንደምን ነሽ?", "እንደምን ናችሁ?", "እንደምን ነን?"], answer: 1, explanation: "-ሽ is the ending for a woman.", source: "PDF L2 p.1" },
          { id: "l01-g2-2", type: "mcq", prompt: "It is four in the afternoon and you meet አበበ. Which greeting fits?", options: ["እንደምን አደርክ?", "እንዴት ዋልክ?", "ሰላም አመሸህ?", "ደህና እደር"], answer: 1, explanation: "ዋልክ asks a man how he spent the day, so it is the afternoon greeting.", source: "PDF L5 ሠ.14" },
          { id: "l01-g2-3", type: "transform", prompt: "Say it to a woman instead.", from: "እንደምን አደርክ?", instruction: "Change the ending from -ክ to the form for አንቺ.", answer: "እንደምን አደርሽ?", accept: ["እንደምን አደርሽ"], answerTr: "indemin adersh", explanation: "-ክ (man) becomes -ሽ (woman).", source: "PDF L5 ሠ.11" },
          { id: "l01-g2-4", type: "transform", prompt: "Say it to more than one person.", from: "እንኳን ደህና መጣሽ!", instruction: "Change the ending to the form for እናንተ.", answer: "እንኳን ደህና መጣችሁ!", accept: ["እንኳን ደህና መጣችሁ"], answerTr: "inkuan dehna mettach-hu", explanation: "-ሽ becomes -አችሁ for a group; this is the form the PDF prints.", source: "PDF L5 መ.4" },
          { id: "l01-g2-5", type: "transform", prompt: "Say goodbye to a man instead.", from: "ደህና ሁኚ", instruction: "Change the ending to the form for አንተ.", answer: "ደህና ሁን", accept: ["ደህና ሁን።"], answerTr: "dehna hun", explanation: "ሁኚ to a woman, ሁን to a man, ሁኑ to a group.", source: "FSI Vol. 1 Unit 1" },
          { id: "l01-g2-6", type: "fillDialogue", prompt: "Complete the exchange. Both speakers are women.", lines: [{ speaker: "ቤዛ", text: "ታዲያስ! ___! እንደምን ነሽ?" }, { speaker: "ሽፍን", text: "ደህና ነኝ፤ ___ ይመስገን። አንቺስ?" }, { speaker: "ቤዛ", text: "ደህና ነኝ። ደህና ___።" }, { speaker: "ሽፍን", text: "ደህና ___።" }], bank: ["ጠፋሽ", "እግዚአብሔር", "ሁኚ", "ሁኚ"], answer: ["ጠፋሽ", "እግዚአብሔር", "ሁኚ", "ሁኚ"], explanation: "ጠፋሽ (“you got lost”) is the friendly reproach to a woman you have not seen for a while; both women part with ሁኚ.", source: "PDF L4 ሐ.16; original" },
          { id: "l01-g2-7", type: "translate", direction: "en-am", prompt: "Translate into Amharic. You are speaking to one man.", from: "Good evening! How are you? — I am fine, thank God.", answer: "ሰላም አመሸህ! እንደምን ነህ? — ደህና ነኝ፤ እግዚአብሔር ይመስገን።", accept: ["ሰላም አመሸህ? እንደምን ነህ? ደህና ነኝ፤ እግዚአብሔር ይመስገን።", "ሰላም አመሸህ! እንደምን ነህ? ደህና ነኝ፤ እግዚአብሔር ይመስገን።", "ሰላም አመሸህ። እንደምን ነህ? ደህና ነኝ። እግዚአብሔር ይመስገን።"], explanation: "Both greetings take the -ህ ending for a man.", source: "PDF L5 ሠ.21; PDF L2 ሀ.4" },
          { id: "l01-g2-8", type: "open", prompt: "Write the same greeting three times: to a woman, to a man, and to a group. Pick any greeting from the table.", modelAnswer: "እንኳን ደህና መጣሽ! · እንኳን ደህና መጣህ! · እንኳን ደህና መጣችሁ!", modelAnswerEn: "Welcome! (to a woman / to a man / to more than one)", checklist: ["Three forms of one greeting", "Endings -ሽ, -ህ, -አችሁ used correctly"], source: "PDF L5 መ.4" }
        ]
      },
      {
        id: "l01-g3", title: { am: "እኔ … ነኝ", en: "Saying who you are: ነኝ, ነሽ, ነህ, ነው, ናት" },
        explanation: "To say what or who someone is, name the thing first and put the verb **at the end**: እኔ ተማሪ **ነኝ** = I student am.\n\nThese five forms cover everything you need in this lesson:\n\n**ነኝ** I am · **ነሽ** you are (woman) · **ነህ** you are (man) · **ነው** he is, it is · **ናት** she is\n\n(ነች also means “she is”; the sources use both. The full table, with we / you-plural / they, the polite forms and all the negatives, is Lesson 2.)\n\nA question needs no extra word. Keep the same order and let your voice rise: አንቺ ሽፍን **ነሽ?** Answer with **አዎ** or **አይ** followed by ፤. The negative of ነው is **አይደለም**: ማክሰኞ አይደለም። = It is not Tuesday.\n\nTo say where you live, use **እኖራለሁ** at the end: እኔ ዴንቨር ኮሎራዶ እኖራለሁ።",
        table: { headers: ["", "Amharic", "Example"], rows: [["I am", "ነኝ", "እኔ ሽፍን ነኝ።"], ["you are (woman)", "ነሽ", "አንቺ ማርታ ነሽ?"], ["you are (man)", "ነህ", "አንተ አበበ ነህ?"], ["he is, it is", "ነው", "ዛሬ ሰኞ ነው።"], ["she is", "ናት (ነች)", "ማርታ አስተማሪ ናት።"], ["it is not", "አይደለም", "ማክሰኞ አይደለም።"], ["I live", "እኖራለሁ", "ዴንቨር እኖራለሁ።"]] },
        examples: [
          { am: "እኔ ሽፍን ነኝ።", en: "I am Shifin.", source: "SI line 4" },
          { am: "እኔ አሜሪካዊትና ኢትዮጵያዊት ነኝ።", en: "I am American and Ethiopian.", source: "SI line 5 (feminine forms, corrections log C-69)" },
          { am: "እኔ ተመራማሪ ነኝ።", en: "I am a researcher.", source: "SI line 6" },
          { am: "እኔ ዴንቨር ኮሎራዶ እኖራለሁ።", en: "I live in Denver, Colorado.", source: "SI line 7" }
        ],
        practice: [
          { id: "l01-g3-1", type: "mcq", prompt: "Which form goes with እኔ?", options: ["ነሽ", "ነው", "ነኝ", "ናት"], answer: 2, explanation: "እኔ … ነኝ.", source: "SI line 4" },
          { id: "l01-g3-2", type: "mcq", prompt: "“ማርታ አስተማሪ ናት።” means…", options: ["I am a teacher.", "Martha is a teacher.", "Are you a teacher?", "Martha is not a teacher."], answer: 1, explanation: "ናት = she is.", source: "original" },
          { id: "l01-g3-3", type: "fillBlanks", prompt: "Fill in the right form of “to be”.", text: "እኔ ሽፍን ___። አንቺ ማርታ ___? ዛሬ ሰኞ ___።", bank: ["ነኝ", "ነሽ", "ነው"], answer: ["ነኝ", "ነሽ", "ነው"], explanation: "እኔ → ነኝ; አንቺ → ነሽ; a thing or a day → ነው.", source: "SI line 4; PDF L2 p.1" },
          { id: "l01-g3-4", type: "fillBlanks", prompt: "Fill in the right form. The second one is about a woman.", text: "አንተ አበበ ___? ቤዛ አስተማሪ ___። ማክሰኞ ___።", bank: ["ነህ", "ናት", "አይደለም"], answer: ["ነህ", "ናት", "አይደለም"], explanation: "አንተ → ነህ; a woman → ናት; “it is not” → አይደለም.", source: "PDF L2 p.1" },
          { id: "l01-g3-5", type: "type", prompt: "Write in Amharic: “I am a veterinarian.”", answer: "እኔ የእንስሳት ሐኪም ነኝ።", accept: ["የእንስሳት ሐኪም ነኝ።", "እኔ የእንስሳት ሐኪም ነኝ", "የእንስሳት ሐኪም ነኝ"], answerTr: "inie ye-insisat hakim negn", explanation: "Job first, ነኝ last. እኔ may be left out because ነኝ already says “I”.", source: "SI line 6" },
          { id: "l01-g3-6", type: "type", prompt: "Write in Amharic: “I live in Denver, Colorado.”", answer: "እኔ ዴንቨር ኮሎራዶ እኖራለሁ።", accept: ["ዴንቨር ኮሎራዶ እኖራለሁ።", "እኔ ዴንቨር ኮሎራዶ እኖራለሁ", "ዴንቨር ኮሎራዶ እኖራለሁ"], answerTr: "inie Dienver Kolorado inoralehu", explanation: "እኖራለሁ (I live) comes at the end, like ነኝ.", source: "SI line 7" },
          { id: "l01-g3-7", type: "translate", direction: "am-en", prompt: "Translate into English.", from: "አንቺ ሽፍን ነሽ? አዎ፤ እኔ ሽፍን ነኝ። ተመራማሪ ነኝ።", answer: "Are you Shifin? Yes, I am Shifin. I am a researcher.", accept: ["are you shifin yes i am shifin i am a researcher", "Are you Shifin? Yes, I am Shifin, I am a researcher."], explanation: "A yes/no question keeps the same word order.", source: "SI lines 4, 6" },
          { id: "l01-g3-8", type: "open", prompt: "Write the four lines of your own self-introduction: name, nationality, job, where you live.", modelAnswer: "እኔ ሽፍን ነኝ።\nእኔ አሜሪካዊትና ኢትዮጵያዊት ነኝ።\nእኔ ተመራማሪ ነኝ።\nእኔ ዴንቨር ኮሎራዶ እኖራለሁ።", modelAnswerEn: "I am Shifin. I am American and Ethiopian. I am a researcher. I live in Denver, Colorado.", checklist: ["Every sentence ends in ነኝ or እኖራለሁ", "Nationality uses -ዊት (a woman) or -ዊ (a man)", "Each sentence ends with ።"], source: "SI lines 4–7" }
        ]
      },
      {
        id: "l01-g4", title: { am: "ቀናት እና ሰዓት", en: "The days of the week and the hour" },
        explanation: "**The days.** ሰኞ, ማክሰኞ, ሮብ, ሐሙስ, ዓርብ, ቅዳሜ, እሑድ. To say what day it is, use ነው at the end: ዛሬ ሰኞ **ነው**። Ask with ምንድን: ዛሬ ቀኑ ምንድን ነው?\n\n**The hour.** The Ethiopian day starts at sunrise, so the clock runs six hours behind the European one: European 7:00 in the morning is **አንድ ሰዓት**, one o'clock. Take the European hour and subtract six.\n\nSay the number, then **ሰዓት**:\n\n- on the hour: **ሦስት ሰዓት** (3 o'clock = 9 a.m.)\n- minutes past, with **ከ**: ሁለት ሰዓት **ከአምስት** (five past two)\n- quarter past: ሁለት ሰዓት **ከሩብ**\n- half past: ሁለት ሰዓት **ተኩል**\n- minutes to, with **ለ** + the next hour + **ጉዳይ**: **ለ**ሦስት ሰዓት ሃያ **ጉዳይ** (twenty to three)\n- quarter to: ለሦስት ሰዓት **ሩብ ጉዳይ**\n\nBecause the twelve hours come round twice, add the part of the day when it matters: **ጠዋት** (morning), **ከሰዓት በኋላ** (afternoon), **ማታ** (evening), **ሌሊት** (night).",
        tables: [
          { title: "The days", headers: ["Amharic", "Transliteration", "English"], rows: [["ሰኞ", "segno", "Monday"], ["ማክሰኞ", "maksegno", "Tuesday"], ["ሮብ (ረቡዕ)", "rob", "Wednesday"], ["ሐሙስ", "hamus", "Thursday"], ["ዓርብ", "arb", "Friday"], ["ቅዳሜ", "kidamie", "Saturday"], ["እሑድ", "ihud", "Sunday"]] },
          { title: "Numbers 1 to 12, for the clock", headers: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], rows: [["አንድ", "ሁለት", "ሦስት", "አራት", "አምስት", "ስድስት", "ሰባት", "ስምንት", "ዘጠኝ", "አሥር", "አሥራ አንድ", "አሥራ ሁለት"]] },
          { title: "Telling the time", headers: ["Ethiopian clock", "Amharic", "European clock"], rows: [["2:00", "ሁለት ሰዓት", "8:00"], ["2:05", "ሁለት ሰዓት ከአምስት", "8:05"], ["2:15", "ሁለት ሰዓት ከሩብ", "8:15"], ["2:30", "ሁለት ሰዓት ተኩል", "8:30"], ["2:40", "ለሦስት ሰዓት ሃያ ጉዳይ", "8:40"], ["2:45", "ለሦስት ሰዓት ሩብ ጉዳይ", "8:45"], ["3:00", "ሦስት ሰዓት", "9:00"]] }
        ],
        examples: [
          { am: "ዛሬ ቀኑ ሐሙስ ነው፡፡", en: "Today is Thursday.", source: "PDF L4 ሠ.2" },
          { am: "ትምህርት በሦስት ሰዓት ተኩል እጀምራለሁ፡፡", en: "I start class at half past three.", source: "PDF L6 ለ.5" },
          { am: "ቅዳሜና እሑድ ትምህርት የለም፡፡", en: "There is no class on Saturday and Sunday.", source: "PDF L4 ሠ.5" }
        ],
        manualRef: true,
        practice: [
          { id: "l01-g4-1", type: "matching", prompt: "Match the day with its English name.", pairs: [{ left: "ሰኞ", right: "Monday" }, { left: "ማክሰኞ", right: "Tuesday" }, { left: "ሮብ", right: "Wednesday" }, { left: "ሐሙስ", right: "Thursday" }, { left: "ዓርብ", right: "Friday" }, { left: "ቅዳሜ", right: "Saturday" }, { left: "እሑድ", right: "Sunday" }], explanation: "ማክሰኞ is built on ሰኞ, which is a useful hook: Monday, then “Monday's fellow”.", source: "SI lines 11–17" },
          { id: "l01-g4-2", type: "fillBlanks", prompt: "Fill in the missing days, in order.", text: "ሰኞ · ማክሰኞ · ___ · ሐሙስ · ___ · ቅዳሜ · ___", answer: ["ሮብ", "ዓርብ", "እሑድ"], acceptEach: [["ረቡዕ"], ["አርብ"], ["እሁድ"]], explanation: "Wednesday, Friday, Sunday.", source: "SI lines 11–17" },
          { id: "l01-g4-3", type: "type", prompt: "Today is Monday. Write it in Amharic.", answer: "ዛሬ ሰኞ ነው።", accept: ["ዛሬ ሰኞ ነው", "ሰኞ ነው።", "ሰኞ ነው"], answerTr: "zarie segno new", explanation: "ነው goes at the end.", source: "SI line 11; original" },
          { id: "l01-g4-4", type: "mcq", prompt: "It is 8:00 in the morning on a European clock. What is the Ethiopian time?", options: ["ስምንት ሰዓት", "ሁለት ሰዓት", "አሥራ ሁለት ሰዓት", "ስድስት ሰዓት"], answer: 1, explanation: "8 − 6 = 2, so ሁለት ሰዓት.", source: "SI line 18" },
          { id: "l01-g4-5", type: "mcq", prompt: "Which is “half past eight” on the Ethiopian clock?", options: ["ስምንት ሰዓት ከሩብ", "ስምንት ሰዓት ተኩል", "ለዘጠኝ ሰዓት ሩብ ጉዳይ", "ስምንት ሰዓት"], answer: 1, explanation: "ተኩል = half past.", source: "SI line 21" },
          { id: "l01-g4-6", type: "type", prompt: "Write 2:15 on the Ethiopian clock in Amharic words.", answer: "ሁለት ሰዓት ከሩብ", answerTr: "hulet seat ke-rub", explanation: "ከሩብ = quarter past.", source: "SI line 20" },
          { id: "l01-g4-7", type: "type", prompt: "Write 2:45 on the Ethiopian clock in Amharic words (use “quarter to”).", answer: "ለሦስት ሰዓት ሩብ ጉዳይ", answerTr: "le-sost seat rub guday", accept: ["ለሶስት ሰዓት ሩብ ጉዳይ"], explanation: "Minutes to the hour use ለ + the next hour + … ጉዳይ.", source: "SI line 24" },
          { id: "l01-g4-8", type: "type", prompt: "Ask “what time is it now?” in Amharic.", answer: "አሁን ስንት ሰዓት ነው?", accept: ["ስንት ሰዓት ነው?", "አሁን ስንት ሰዓት ነው", "ስንት ሰዓት ነው"], answerTr: "ahun sint seat new", explanation: "ስንት = how many; literally “now how many hour is it?”.", source: "original; PDF L3 ለ.9 (ስንት)" },
          { id: "l01-g4-9", type: "translate", direction: "en-am", prompt: "Translate: “The class is on Monday and Wednesday, at half past eight in the afternoon.”", from: "The class is on Monday and Wednesday, at half past eight in the afternoon.", answer: "ትምህርት ሰኞ እና ሮብ ነው፤ ስምንት ሰዓት ተኩል ከሰዓት በኋላ ነው።", accept: ["ትምህርት ሰኞ እና ሮብ ነው። ስምንት ሰዓት ተኩል ከሰዓት በኋላ ነው።", "ትምህርት ሰኞ እና ሮብ ስምንት ሰዓት ተኩል ከሰዓት በኋላ ነው።", "ትምህርት ሰኞና ሮብ ነው፤ ስምንት ሰዓት ተኩል ከሰዓት በኋላ ነው።"], explanation: "Two short sentences joined by ፤ are easier than one long one. እና and -ና both mean “and”.", source: "original (from the episode)" },
          { id: "l01-g4-10", type: "open", prompt: "Write your own week: name three days and say what happens at what time on each.", modelAnswer: "ሰኞ ትምህርት ስምንት ሰዓት ተኩል ነው።\nሮብ ትምህርት ስምንት ሰዓት ተኩል ነው።\nቅዳሜ ገበያ አራት ሰዓት ነው።", modelAnswerEn: "On Monday the class is at half past eight. On Wednesday the class is at half past eight. On Saturday the market is at four o'clock.", checklist: ["Three different days", "A time with ሰዓት in each line", "ነው at the end of each sentence"], source: "original" }
        ]
      }
    ],
    synthesis: { id: "l01-synth", type: "open", prompt: "Synthesis: write a short arrival scene of 8 to 10 lines. Two women meet in the morning. They greet each other, introduce themselves by name and job, agree on a day and a time to meet again, and part for the night. Use at least one fidel order name and one number.", modelAnswer: "— እንደምን አደርሽ?\n— ደህና ነኝ፤ እግዚአብሔር ይመስገን። አንቺስ?\n— ደህና ነኝ። እኔ ቤዛ ነኝ። አስተማሪ ነኝ። አንቺ ማን ነሽ?\n— እኔ ሽፍን ነኝ። ተመራማሪ ነኝ። ዴንቨር እኖራለሁ።\n— እንኳን ደህና መጣሽ! አማርኛ ጎበዝ ነሽ!\n— አመሰግናለሁ! ፊደል ቆንጆ ነው። ለ፣ ሉ፣ ሊ — ግዕዝ፣ ካዕብ፣ ሣልስ።\n— በጣም ጥሩ! ትምህርት ሮብ ነው።\n— ስንት ሰዓት ነው?\n— ስምንት ሰዓት ተኩል ነው።\n— እሺ። ደህና እደሪ!\n— ደህና እደሪ!", modelAnswerEn: "— Good morning. — I am fine, thank God. And you? — I am fine. I am Beza. I am a teacher. Who are you? — I am Shifin. I am a researcher. I live in Denver. — Welcome! You are good at Amharic! — Thank you! The fidel is beautiful. Le, lu, li: ge'ez, ka'ib, salis. — Very good! The class is on Wednesday. — What time? — Half past eight. — All right. Good night! — Good night!", checklist: ["A morning greeting with the -ሽ ending", "The two-part answer with እግዚአብሔር ይመስገን", "Both names introduced with ነኝ", "A job for each person", "A day of the week", "A time with ሰዓት", "An order name (ግዕዝ, ካዕብ…) or a fidel row", "A parting line"], source: "original" }
  };

  // ================= TOGETHER =================
  L.sections.together = {
    deck: deckOf("together"),
    writing: { id: "l01-together-w", type: "open", prompt: "Guided writing: your own self-introduction card, to read out at the first class.\n\n**Plan:** 1. Greeting (ጤና ይስጥልኝ). 2. Your name (እኔ … ነኝ). 3. Your nationality (…ዊት / …ዊ ነኝ). 4. Your job (ተመራማሪ / ፕሮጀክት አስተባባሪ / የእንስሳት ሐኪም / ቴክኒሺያን ነኝ). 5. Where you live (… እኖራለሁ). 6. Closing (ይኸው ነው። አመሰግናለሁ።).", modelAnswer: "ጤና ይስጥልኝ።\nእኔ ሽፍን ነኝ።\nእኔ አሜሪካዊትና ኢትዮጵያዊት ነኝ።\nእኔ ተመራማሪ ነኝ።\nእኔ ዴንቨር ኮሎራዶ እኖራለሁ።\nይኸው ነው።\nአመሰግናለሁ።", modelAnswerEn: "Hello. I am Shifin. I am American and Ethiopian. I am a researcher. I live in Denver, Colorado. That is all. Thank you.", checklist: ["Started with a greeting", "Name with ነኝ", "Nationality with -ዊት or -ዊ", "Job", "Where I live with እኖራለሁ", "Closed with ይኸው ነው and አመሰግናለሁ", "Every sentence ends with ።"], source: "SI lines 3–9" },
    speaking: { id: "l01-together-s", type: "tutorCard", title: "Read the fidel aloud, then introduce yourself", task: "Speaking preparation for a teacher or friend. Part 1: read these practice rows aloud, one row at a time, and let your partner correct you. Part 2: say your self-introduction from memory, six lines, without looking. Part 3: your partner greets you at three different times of day and you answer each one correctly.", phrases: [{ am: "ኬ ኪ ከ ኩ · ኳ ካ ክ ኮ", en: "the ከ row (VB practice sheet)" }, { am: "ሉ ለ ሌ ሊ · ላ ሏ ል ሎ", en: "the ለ row" }, { am: "መ ሜ ሙ ሚ · ሟ ማ ሞ ም", en: "the መ row" }, { am: "ኒ ኔ ኑ ነ · ኖ ን ና ኗ", en: "the ነ row" }, { am: "ኮካኮላ · ጊዜ · ሌላ · መላከ · ቤት", en: "Coca-Cola · time · other · Melake · house" }, { am: "ካኪ · ሌባ · ጋዜጣ · ሻይ · ሕያው", en: "khaki · thief · newspaper · tea · Hiyaw" }, { am: "ኬክ · ባሊ · ቢላዋ · ፍሬ · ምሕረት", en: "cake · bucket · knife · fruit · mercy" }, { am: "ቤዛ · ሳሙና · ባሌ · ያሬድ · መልካም", en: "Beza · soap · Bale · Yared · good, kind" }], modelAnswers: [{ am: "ጤና ይስጥልኝ። እኔ ሽፍን ነኝ። አሜሪካዊትና ኢትዮጵያዊት ነኝ። ተመራማሪ ነኝ። ዴንቨር ኮሎራዶ እኖራለሁ። ይኸው ነው። አመሰግናለሁ።", en: "Hello. I am Shifin. I am American and Ethiopian. I am a researcher. I live in Denver, Colorado. That is all. Thank you." }, { am: "— እንደምን አደርሽ? — ደህና ነኝ፤ እግዚአብሔር ይመስገን።", en: "— Good morning. — I am fine, thank God." }], source: "VB lines 213–225; SI lines 3–9" }
  };

  window.LESSONS.push(L);
})();
