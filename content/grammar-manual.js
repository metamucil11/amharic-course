/* Grammar Manual reference tables and extra drills. Sources: PDF (lesson PDF), SI (Self introduction.docx),
   VB (Verbs.docx), FSI (Amharic Basic Course, public domain). */
window.GRAMMAR_MANUAL = window.GRAMMAR_MANUAL || { tables: [], drills: [] };
(function (M) {
  const tables = [
    {
      id: "pronouns-to-be", title: { en: "Personal pronouns, verb “to be” and its negative", am: "ተውላጠ ስም እና ነው / አይደለም" },
      intro: "Amharic has separate forms for **you (m.)**, **you (f.)**, **you (pl.)** and polite **you** (እርስዎ). እሳቸው is the polite form for he/she. The verb “to be” comes at the **end** of the sentence.",
      headers: ["Pronoun", "English", "is / am / are", "is not / am not / are not"],
      rows: [["እኔ", "I", "ነኝ", "አይደለሁም"], ["አንተ", "you (m.)", "ነህ", "አይደለህም"], ["አንቺ", "you (f.)", "ነሽ", "አይደለሽም"], ["እሱ", "he", "ነው", "አይደለም"], ["እሷ", "she", "ነች / ናት", "አይደለችም"], ["እኛ", "we", "ነን", "አይደለንም"], ["እናንተ", "you (pl.)", "ናችሁ", "አይደላችሁም"], ["እነሱ", "they", "ናቸው", "አይደሉም"], ["እርስዎ", "you (polite)", "ነዎት", "አይደሉም"], ["እሳቸው", "he / she (polite)", "ናቸው", "አይደሉም"]],
      source: "PDF Lesson 2 p.1"
    },
    {
      id: "to-be-analysis", title: { en: "How the “to be” forms are built", am: "ናት = ነ + አት" },
      intro: "VB shows that several forms are ነ + an object suffix. This is why the object suffixes (below) look familiar.",
      headers: ["Form", "Built from", "Object suffix"],
      rows: [["ነኝ", "ነ + ኝ", "ኝ = me"], ["ነህ", "ነ + ህ", "ህ = you (m.)"], ["ነሽ", "ነ + ሽ", "ሽ = you (f.)"], ["ነው", "ነ + ው", "ው = him"], ["ናት", "ነ + አት", "አት = her"], ["ነን", "ነ + ን", "ን = us"], ["ናችሁ", "ነ + አችሁ", "አችሁ = you (pl.)"], ["ናቸው", "ነ + አቸው", "አቸው = them"], ["ነዎት", "ነ + ዎት", "ዎት = you (polite)"]],
      source: "VB lines 251–265"
    },
    {
      id: "question-words", title: { en: "Question words", am: "የጥያቄ ቃላት" },
      intro: "ምንድን is used before ነው/ናቸው (“what is…?”); ምን elsewhere. ወይስ = “or” in a question; ወይም = “or” in a statement. The little suffix -ስ turns a word into “and what about…?” (አንተስ? = and you?).",
      headers: ["Amharic", "Transliteration", "English", "Example"],
      rows: [["ማን", "man", "who", "ማን ነህ? — Who are you?"], ["ምን", "min", "what", "ምን ትፈልጋለህ? — What do you want?"], ["ምንድን", "mindin", "what (before ነው)", "አንተ ምንድን ነህ? — What are you (job)?"], ["የት", "yet", "where", "የት ነህ? — Where are you?"], ["ከየት", "keyet", "from where", "ከየት ነው? — Where is it from?"], ["ወዴት", "wediet", "to where", "ወዴት ነው? — Where to?"], ["እንደምን / እንዴት", "indemin / indiet", "how", "እንደምን ነህ? — How are you?"], ["ምናዊ / ምናዊት / ምናዊያን", "minawi", "of what nationality (m/f/pl)", "ምናዊ ነህ? — What nationality are you?"], ["ስንት", "sint", "how many, how much", "ስንት ዓመቱ ነው? — How old is he?"], ["ወይስ", "weyis", "or (question)", "ተማሪ ነው ወይስ አስተማሪ? — Is he a student or a teacher?"]],
      source: "PDF Lesson 2 p.1–2; PDF Lesson 3 ለ"
    },
    {
      id: "nationality", title: { en: "Nationality words", am: "ዜግነት" },
      intro: "Country + **-ዊ** (m.), **-ዊት** (f.), **-ዊያን** (pl.).",
      headers: ["Country", "Man", "Woman", "People"],
      rows: [["ኢትዮጵያ", "ኢትዮጵያዊ", "ኢትዮጵያዊት", "ኢትዮጵያዊያን"], ["አሜሪካ", "አሜሪካዊ", "አሜሪካዊት", "አሜሪካዊያን"], ["ኬንያ", "ኬንያዊ", "ኬንያዊት", "ኬንያዊያን"], ["ሱዳን", "ሱዳናዊ", "ሱዳናዊት", "ሱዳናዊያን"], ["(question)", "ምናዊ", "ምናዊት", "ምናዊያን"]],
      source: "PDF Lesson 2 (ኬንያዊት, ሱዳናዊት, አሜሪካዊ/ት, ሱዳናዊያን, ኬንያዊ); SI (አሜሪካዊ, ኢትዮጵያዊ). Plural forms for Ethiopia/America/Kenya follow the same pattern as ሱዳናዊያን.",
    },
    {
      id: "plural", title: { en: "Plural", am: "ብዙ ቁጥር" },
      intro: "Nouns ending in a consonant add **-ኦች** (the last letter changes to its 7th order + ች: ቤት → ቤቶች). Nouns ending in a vowel add **-ዎች** (ተማሪ → ተማሪዎች). After a number or ብዙ (many) the singular is also fine: ሁለት ተማሪ or ሁለት ተማሪዎች. Nationalities take -ዊያን.",
      headers: ["Singular", "Plural", "Rule"],
      rows: [["ቤት", "ቤቶች", "-ኦች"], ["ሐኪም", "ሐኪሞች", "-ኦች"], ["ዛፍ", "ዛፎች", "-ኦች"], ["ልብስ", "ልብሶች", "-ኦች"], ["መጽሐፍ", "መጽሐፎች", "-ኦች"], ["ተማሪ", "ተማሪዎች", "-ዎች"], ["መኪና", "መኪናዎች", "-ዎች"], ["ገበሬ", "ገበሬዎች", "-ዎች"], ["ቆንጆ", "ቆንጆዎች", "-ዎች"], ["ጥሩ", "ጥሩዎች", "-ዎች"], ["ሱዳናዊ", "ሱዳናዊያን", "-ዊያን"], ["ልጅ", "ልጆች", "-ኦች"]],
      source: "SI lines 32–46; PDF Lesson 2 ቀ, በ"
    },
    {
      id: "definite", title: { en: "Definite article (“the”)", am: "የተወሰነ" },
      intro: "“The” is a suffix: **-ው** (m.) / **-ዋ** (f.) after a vowel, **-ኡ** (the last letter goes to 2nd order) / **-ዋ** after a consonant, and **-ኦቹ** for plurals. With an adjective, the article goes on the adjective: ጥሩው ተማሪ, ትልቁ መኪና.",
      headers: ["Noun", "the … (m.)", "the … (f.)", "the … (pl.)"],
      rows: [["ሐኪም", "ሐኪሙ", "ሐኪሟ", "ሐኪሞቹ"], ["ቤት", "ቤቱ", "ቤቷ", "ቤቶቹ"], ["ዛፍ", "ዛፉ", "ዛፏ", "ዛፎቹ"], ["ጥሩ", "ጥሩው", "ጥሩዋ", "ጥሩዎቹ"], ["ተማሪ", "ተማሪው", "ተማሪዋ", "ተማሪዎቹ"], ["መኪና", "መኪናው", "መኪናዋ", "መኪናዎቹ"], ["ገበሬ", "ገበሬው", "ገበሬዋ", "ገበሬዎቹ"], ["ቆንጆ", "ቆንጆው", "ቆንጆዋ", "ቆንጆዎቹ"], ["ጥሩ ተማሪ", "ጥሩው ተማሪ", "ጥሩዋ ተማሪ", "ጥሩዎቹ ተማሪዎች"], ["ሁለት ተማሪዎች", "ሁለቱ ተማሪዎች", "", ""]],
      source: "SI lines 48–65"
    },
    {
      id: "demonstratives", title: { en: "This, that, these, those", am: "አመልካች" },
      headers: ["", "masculine", "feminine", "plural"],
      rows: [["this / these", "ይህ (ይሄ)", "ይቺ", "እነዚህ"], ["that / those", "ያ", "ያቺ", "እነዚያ"], ["example", "ይህ ተማሪ – this student", "ያቺ ተማሪ – that student (f.)", "እነዚህ ተማሪዎች – these students"]],
      source: "SI lines 66–68 (እንዚህ corrected to እነዚህ, log C-15); PDF Lesson 4 p.7"
    },
    {
      id: "possessive", title: { en: "Possessive suffixes (my, your, his…)", am: "የባለቤትነት ቅጥያ" },
      intro: "After a consonant: -ኤ (ቤቴ), -ህ, -ሽ, -ኡ (ቤቱ), -ዋ, -አችን, -አችሁ, -አቸው, -ዎ(ት). After a vowel: -ዬ (ተማሪዬ), -ህ, -ሽ, -ው, -ዋ, -ያችን, -ያችሁ, -ያቸው, -ዎ(ት). The polite form in the learner's materials is -ዎት; grammars also give -ዎ (log C-18).",
      headers: ["", "ቤት (house)", "ልጆች (children)", "ተማሪ (student)", "ሥራ (work)", "ዕድሜ (age)", "ቀጠሮ (appointment)"],
      rows: [["my", "ቤቴ", "ልጆቼ", "ተማሪዬ", "ሥራዬ", "ዕድሜዬ", "ቀጠሮዬ"], ["your (m.)", "ቤትህ", "ልጆችህ", "ተማሪህ", "ሥራህ", "ዕድሜህ", "ቀጠሮህ"], ["your (f.)", "ቤትሽ", "ልጆችሽ", "ተማሪሽ", "ሥራሽ", "ዕድሜሽ", "ቀጠሮሽ"], ["his", "ቤቱ", "ልጆቹ", "ተማሪው", "ሥራው", "ዕድሜው", "ቀጠሮው"], ["her", "ቤቷ", "ልጆቿ", "ተማሪዋ", "ሥራዋ", "ዕድሜዋ", "ቀጠሮዋ"], ["our", "ቤታችን", "ልጆቻችን", "ተማሪያችን", "ሥራችን", "ዕድሜያችን", "ቀጠሯችን"], ["your (pl.)", "ቤታችሁ", "ልጆቻችሁ", "ተማሪያችሁ", "ሥራችሁ", "ዕድሜያችሁ", "ቀጠሯችሁ"], ["their", "ቤታቸው", "ልጆቻቸው", "ተማሪያቸው", "ሥራቸው", "ዕድሜያቸው", "ቀጠሯቸው"], ["your (polite)", "ቤትዎት", "ልጆችዎት", "ተማሪዎት", "ሥራዎት", "ዕድሜዎት", "ቀጠሮዎት"], ["his/her (polite)", "ቤታቸው", "ልጆቻቸው", "ተማሪያቸው", "ሥራቸው", "ዕድሜያቸው", "ቀጠሯቸው"]],
      source: "SI lines 71–100"
    },
    {
      id: "ye-pronoun", title: { en: "Possession with የ + pronoun", am: "የ + ተውላጠ ስም" },
      intro: "Instead of a suffix you can put የ + pronoun before the noun. የ + a vowel contracts: የ + እኔ = የኔ, የ + አንተ = ያንተ.",
      headers: ["Pronoun", "የ + pronoun", "meaning", "same as suffix"],
      rows: [["እኔ", "የኔ ቤት", "my house", "ቤቴ"], ["አንተ", "ያንተ ቤት", "your (m.) house", "ቤትህ"], ["አንቺ", "ያንቺ ቤት", "your (f.) house", "ቤትሽ"], ["እሱ", "የሱ ቤት", "his house", "ቤቱ"], ["እሷ", "የሷ / የእሷ ቤት", "her house", "ቤቷ"], ["እኛ", "የኛ ቤት", "our house", "ቤታችን"], ["እናንተ", "የናንተ ቤት", "your (pl.) house", "ቤታችሁ"], ["እነሱ", "የነሱ ቤት", "their house", "ቤታቸው"], ["እርስዎ", "የርስዎ ቤት", "your (polite) house", "ቤትዎት"], ["እሳቸው", "የሳቸው ቤት", "his/her (polite) house", "ቤታቸው"]],
      source: "PDF Lesson 3 ሠ; SI line 69"
    },
    {
      id: "ale-yellem", title: { en: "Verb of presence: አለ / የለም (there is, is present)", am: "አለ / የለም" },
      intro: "አለ means “is present / there is / is at”. Its negative is የለም. Do not confuse it with አለ “he said”.",
      headers: ["Person", "is present", "is not present"],
      rows: [["እኔ", "አለሁ", "የለሁም"], ["አንተ", "አለህ", "የለህም"], ["አንቺ", "አለሽ", "የለሽም"], ["እሱ", "አለ", "የለም"], ["እሷ", "አለች", "የለችም"], ["እኛ", "አለን", "የለንም"], ["እናንተ", "አላችሁ", "የላችሁም"], ["እነሱ", "አሉ", "የሉም"], ["እርስዎ", "አሉ", "የሉም"], ["እሳቸው", "አሉ", "የሉም"]],
      source: "SI lines 102–116; PDF Lesson 4 ሐ"
    },
    {
      id: "object-suffixes", title: { en: "Object suffixes (me, you, him…)", am: "የተሳቢ ቅጥያ" },
      intro: "Attached to a verb: ነገረችኝ = she told me. The 3rd m. sg. suffix is **-ው**, but it becomes **-ት** after a 2nd-order (u) ending (ሰጠሁት), after the benefactive ል / malefactive ብ (ሰጠሁለት), and after a 7th-order (o) ending (ሰጡት) — log C-11.",
      headers: ["Suffix", "meaning", "example with ነገረች (she told)"],
      rows: [["-ኝ", "me", "ነገረችኝ"], ["-ህ", "you (m.)", "ነገረችህ"], ["-ሽ", "you (f.)", "ነገረችሽ"], ["-ው / -ት", "him", "ነገረችው"], ["-አት", "her", "ነገረቻት"], ["-ን", "us", "ነገረችን"], ["-አችሁ", "you (pl.)", "ነገረቻችሁ"], ["-አቸው", "them", "ነገረቻቸው"], ["-ዎት", "you (polite)", "ነገረችዎት"], ["-አቸው", "him/her (polite)", "ነገረቻቸው"]],
      source: "VB lines 251–279"
    },
    {
      id: "want", title: { en: "Wanting: forms of ፈለገ used in Lesson 2", am: "እፈልጋለሁ" },
      intro: "These are imperfect forms (present tense), taught here as fixed phrases. The full imperfect is in Lesson 6.",
      headers: ["Amharic", "Transliteration", "English"],
      rows: [["እፈልጋለሁ", "ifelligalehu", "I want"], ["አልፈልግም", "alfelligim", "I do not want"], ["ትፈልጋለህ", "tifelligaleh", "you (m.) want"], ["ትፈልጊያለሽ", "tifelligiyalesh", "you (f.) want"]],
      source: "PDF Lesson 2 p.1"
    },
    {
      id: "numbers", title: { en: "Numbers", am: "ቁጥሮች" },
      intro: "11–19 are አሥራ + unit. Tens + units are said in order (ሃያ ሁለት = 22). Hundreds: ሁለት መቶ; thousands: ሁለት ሺ. Variants አስር/አሥር, ሰላሳ/ሠላሳ, ስልሳ/ስድሳ, ሺ/ሺህ are all accepted.",
      headers: ["Number", "Amharic", "Transliteration"],
      rows: [["1", "አንድ", "and"], ["2", "ሁለት", "hulet"], ["3", "ሦስት", "sost"], ["4", "አራት", "arat"], ["5", "አምስት", "amist"], ["6", "ስድስት", "sidist"], ["7", "ሰባት", "sebat"], ["8", "ስምንት", "simint"], ["9", "ዘጠኝ", "zetegn"], ["10", "አሥር", "asir"], ["11", "አሥራ አንድ", "asra and"], ["20", "ሃያ", "haya"], ["30", "ሠላሳ", "selasa"], ["40", "አርባ", "arba"], ["50", "ሃምሳ", "hamsa"], ["60", "ሥልሳ", "silsa"], ["70", "ሰባ", "seba"], ["80", "ሰማንያ", "semanya"], ["90", "ዘጠና", "zetena"], ["100", "መቶ", "meto"], ["1000", "ሺ (ሺህ)", "shi"], ["22", "ሃያ ሁለት", "haya hulet"], ["180", "መቶ ሰማንያ", "meto semanya"], ["2007", "ሁለት ሺ ሰባት", "hulet shi sebat"]],
      source: "FSI Amharic Basic Course Vol. 1 (public domain); ሥልሳ, ዘጠና from PDF Lesson 3 ሠ; ሁለት, ሦስት from SI; አራት from PDF Lesson 2; ዘጠኝ from PDF Lesson 4."
    },
    {
      id: "time", title: { en: "Telling the time (Ethiopian clock)", am: "ሰዓት" },
      intro: "The Ethiopian day starts at sunrise: 7:00 in the morning is **አንድ ሰዓት** (one o'clock). Ethiopian hour = European hour − 6 on a 12-hour clock. Minutes past use **ከ**, half past is **ተኩል**, minutes to use **ለ + next hour + … ጉዳይ**.",
      headers: ["Clock", "Amharic", "Transliteration"],
      rows: [["2:00", "ሁለት ሰዓት", "hulet seat"], ["2:05", "ሁለት ሰዓት ከአምስት", "hulet seat ke-amist"], ["2:15", "ሁለት ሰዓት ከሩብ", "hulet seat ke-rub"], ["2:30", "ሁለት ሰዓት ተኩል", "hulet seat tekul"], ["2:35", "ለሦስት ሰዓት ሃያ አምስት ጉዳይ", "le-sost seat haya amist guday"], ["2:40", "ለሦስት ሰዓት ሃያ ጉዳይ", "le-sost seat haya guday"], ["2:45", "ለሦስት ሰዓት ሩብ ጉዳይ", "le-sost seat rub guday"], ["3:00", "ሦስት ሰዓት", "sost seat"], ["parts of the day", "ጠዋት (morning) · ከሰዓት (afternoon) · ማታ (evening) · ሌሊት (night) · ቀን (day)", ""]],
      source: "SI lines 18–30 (gudahy corrected to guday, log C-16); parts of the day: PDF Lesson 6 (ጠዋት, ማታ, ከሰዓት በኋላ) and SI (ቀን, ሌሊት)"
    },
    {
      id: "days", title: { en: "Days of the week", am: "የሳምንቱ ቀናት" },
      headers: ["Amharic", "Transliteration", "English"],
      rows: [["ሰኞ", "segno", "Monday"], ["ማክሰኞ", "maksegno", "Tuesday"], ["ሮብ (ረቡዕ)", "rob (rebu)", "Wednesday"], ["ሐሙስ", "hamus", "Thursday"], ["ዓርብ", "arb", "Friday"], ["ቅዳሜ", "kidamie", "Saturday"], ["እሑድ", "ihud", "Sunday"]],
      source: "SI lines 10–17; ረቡዕ (formal) from FSI, see log C-17"
    },
    {
      id: "greetings", title: { en: "Greetings and replies", am: "ሰላምታ" },
      headers: ["Amharic", "Transliteration", "English", "Typical reply"],
      rows: [["ጤና ይስጥልኝ", "tiena yistilign", "hello (formal, any time)", "ጤና ይስጥልኝ"], ["ሰላም", "selam", "hello / peace", "ሰላም"], ["እንደምን ነህ? / ነሽ? / ናችሁ? / ኖት?", "indemin neh", "how are you? (m / f / pl / polite)", "ደህና ነኝ፤ እግዚአብሔር ይመስገን"], ["እንደምን አደርክ?", "indemin aderk", "good morning (how did you spend the night?)", "ደህና፤ እግዚአብሔር ይመስገን"], ["እንዴት ዋልክ?", "indiet walk", "good afternoon (how did you spend the day?)", "ደህና"], ["ሰላም አመሸህ?", "selam amesheh", "good evening", "ሰላም"], ["እንኳን ደህና መጣህ!", "inkuan dehna mettah", "welcome!", "እንኳን ደህና ቆየህ!"], ["ይቅርታ", "yikirta", "sorry / excuse me", ""], ["አመሰግናለሁ", "amesegginalehu", "thank you", "ምንም አይደለም (it is nothing)"], ["ደህና ሁን / ሁኚ / ሁኑ", "dehna hun", "goodbye (m / f / pl)", "ደህና ሁን"]],
      source: "SI line 3; PDF Lesson 2 ሀ.4, ለ.13–22; PDF Lesson 5 ሠ.2, 11, 14, 21. ምንም አይደለም and ደህና ሁን: FSI Vol. 1 Unit 1 (not in the learner's files).",
      needsReview: false
    },
    {
      id: "fidel-orders", title: { en: "The seven orders of the fidel", am: "ሰባቱ ቤቶች" },
      intro: "A fidel character is a **syllable**: consonant + vowel. Each consonant has seven shapes, one per vowel, and the seven are called **orders**. The vowel column uses the learner's own transliteration.",
      headers: ["Order", "Name", "Vowel", "ለ", "መ", "ሰ", "ከ"],
      rows: [["1st", "ግዕዝ", "e", "ለ", "መ", "ሰ", "ከ"], ["2nd", "ካዕብ", "u", "ሉ", "ሙ", "ሱ", "ኩ"], ["3rd", "ሣልስ", "i", "ሊ", "ሚ", "ሲ", "ኪ"], ["4th", "ራብዕ", "a", "ላ", "ማ", "ሳ", "ካ"], ["5th", "ኃምስ", "ie", "ሌ", "ሜ", "ሴ", "ኬ"], ["6th", "ሳድስ", "– (or a very short i)", "ል", "ም", "ስ", "ክ"], ["7th", "ሳብዕ", "o", "ሎ", "ሞ", "ሶ", "ኮ"], ["extra", "labialized", "w inside the consonant", "ሏ", "ሟ", "ሷ", "ኳ"]],
      notes: "Amharic uses about **33 base consonants**; 33 × 7 gives 231 core characters, and the labialized forms (ቈ ቋ, ኰ ኳ, ጐ ጓ, ሏ ሟ ሷ) come on top. The script runs left to right. A sentence ends with **።** and words inside a sentence are separated by **፣** where English uses a comma.",
      source: "Standard Ethiopic order names, as in FSI Amharic Basic Course Vol. 1 Unit 51 and the Harvard ELIAS Amharic materials; character counts from r12a.github.io/scripts/ethi/am"
    },
    {
      id: "fidel-full", title: { en: "The full fidel table", am: "የፊደል ሰንጠረዥ" },
      intro: "Every base consonant in its seven orders. The on-screen keyboard follows the same order and shows the labialized forms on a second row where a consonant has them.",
      headers: ["", "1 ግዕዝ", "2 ካዕብ", "3 ሣልስ", "4 ራብዕ", "5 ኃምስ", "6 ሳድስ", "7 ሳብዕ"],
      rows: [
        ["h", "ሀ", "ሁ", "ሂ", "ሃ", "ሄ", "ህ", "ሆ"], ["l", "ለ", "ሉ", "ሊ", "ላ", "ሌ", "ል", "ሎ"], ["h", "ሐ", "ሑ", "ሒ", "ሓ", "ሔ", "ሕ", "ሖ"], ["m", "መ", "ሙ", "ሚ", "ማ", "ሜ", "ም", "ሞ"],
        ["s", "ሠ", "ሡ", "ሢ", "ሣ", "ሤ", "ሥ", "ሦ"], ["r", "ረ", "ሩ", "ሪ", "ራ", "ሬ", "ር", "ሮ"], ["s", "ሰ", "ሱ", "ሲ", "ሳ", "ሴ", "ስ", "ሶ"], ["sh", "ሸ", "ሹ", "ሺ", "ሻ", "ሼ", "ሽ", "ሾ"],
        ["k", "ቀ", "ቁ", "ቂ", "ቃ", "ቄ", "ቅ", "ቆ"], ["b", "በ", "ቡ", "ቢ", "ባ", "ቤ", "ብ", "ቦ"], ["v", "ቨ", "ቩ", "ቪ", "ቫ", "ቬ", "ቭ", "ቮ"], ["t", "ተ", "ቱ", "ቲ", "ታ", "ቴ", "ት", "ቶ"],
        ["ch", "ቸ", "ቹ", "ቺ", "ቻ", "ቼ", "ች", "ቾ"], ["h", "ኀ", "ኁ", "ኂ", "ኃ", "ኄ", "ኅ", "ኆ"], ["n", "ነ", "ኑ", "ኒ", "ና", "ኔ", "ን", "ኖ"], ["gn", "ኘ", "ኙ", "ኚ", "ኛ", "ኜ", "ኝ", "ኞ"],
        ["a", "አ", "ኡ", "ኢ", "ኣ", "ኤ", "እ", "ኦ"], ["k", "ከ", "ኩ", "ኪ", "ካ", "ኬ", "ክ", "ኮ"], ["kh", "ኸ", "ኹ", "ኺ", "ኻ", "ኼ", "ኽ", "ኾ"], ["w", "ወ", "ዉ", "ዊ", "ዋ", "ዌ", "ው", "ዎ"],
        ["a", "ዐ", "ዑ", "ዒ", "ዓ", "ዔ", "ዕ", "ዖ"], ["z", "ዘ", "ዙ", "ዚ", "ዛ", "ዜ", "ዝ", "ዞ"], ["zh", "ዠ", "ዡ", "ዢ", "ዣ", "ዤ", "ዥ", "ዦ"], ["y", "የ", "ዩ", "ዪ", "ያ", "ዬ", "ይ", "ዮ"],
        ["d", "ደ", "ዱ", "ዲ", "ዳ", "ዴ", "ድ", "ዶ"], ["j", "ጀ", "ጁ", "ጂ", "ጃ", "ጄ", "ጅ", "ጆ"], ["g", "ገ", "ጉ", "ጊ", "ጋ", "ጌ", "ግ", "ጎ"], ["t'", "ጠ", "ጡ", "ጢ", "ጣ", "ጤ", "ጥ", "ጦ"],
        ["ch'", "ጨ", "ጩ", "ጪ", "ጫ", "ጬ", "ጭ", "ጮ"], ["p'", "ጰ", "ጱ", "ጲ", "ጳ", "ጴ", "ጵ", "ጶ"], ["ts", "ጸ", "ጹ", "ጺ", "ጻ", "ጼ", "ጽ", "ጾ"], ["ts", "ፀ", "ፁ", "ፂ", "ፃ", "ፄ", "ፅ", "ፆ"],
        ["f", "ፈ", "ፉ", "ፊ", "ፋ", "ፌ", "ፍ", "ፎ"], ["p", "ፐ", "ፑ", "ፒ", "ፓ", "ፔ", "ፕ", "ፖ"]
      ],
      notes: "Four sets of rows sound the same, and the answer checker in this app treats them as equal: **ሀ / ሐ / ኀ**, **ሰ / ሠ**, **አ / ዐ** and **ጸ / ፀ**. When an answer is right only after that folding, the app shows you the spelling your own materials use.",
      source: "Unicode Ethiopic block, in the order the app's keyboard uses; FSI Vol. 1 Unit 51"
    },
    {
      id: "fidel-reading", title: { en: "Fidel reading practice (from Verbs.docx)", am: "የፊደል ንባብ" },
      intro: "The practice sheet from the learner's own `Verbs.docx`. Read each row aloud, left to right. The first four rows are single characters in mixed order, so position gives nothing away; the rest are real words.",
      headers: ["", "", "", "", "", ""],
      rows: [
        ["ኬ", "ኪ", "ከ", "ኩ", "ኳ ካ", "ክ ኮ"],
        ["ሉ", "ለ", "ሌ", "ሊ", "ላ ሏ", "ል ሎ"],
        ["መ", "ሜ", "ሙ", "ሚ", "ሟ ማ", "ሞ ም"],
        ["ኒ", "ኔ", "ኑ", "ነ", "ኖ ን", "ና ኗ"],
        ["ኮካኮላ", "ጊዜ", "ሌላ", "መላከ", "ቤት", ""],
        ["ካኪ", "ሌባ", "ጋዜጣ", "ሻይ", "ሕያው", ""],
        ["ኬክ", "ባሊ", "ቢላዋ", "ፍሬ", "ምሕረት", ""],
        ["ክክ", "ዜና", "ሁልጊዜ", "ምን", "ሕይወት", ""],
        ["ኩኩ", "ቡና", "በላ", "ሽፍን", "ልደት", ""],
        ["ኬላ", "መኪና", "ላሊበላ", "ነው", "ክብር", ""],
        ["ቤዛ", "ሳሙና", "ባሌ", "ያሬድ", "መልካም", ""],
        ["ዛሬ", "ጋቢ", "ሙና", "ሕዝብ", "ከበሮ", ""]
      ],
      notes: "Meanings of the reading words, row by row: Coca-Cola · time · other · Melake (a name) · house | khaki · thief · newspaper · tea · Hiyaw (a name, “living”) | cake · bucket · knife · fruit · mercy | kik (split peas) · news · always · what · life | kuku (a call to chickens) · coffee · he ate · Shifin (a name) · birthday | checkpoint · car · Lalibela · it is · honour, glory | Beza (a name) · soap · Bale (a region) · Yared (a name) · good, kind | today · gabi (a thick cotton wrap) · Muna (a name) · people · drum.",
      source: "VB lines 213–225, transcribed exactly. The English glosses are added here; ክክ, ኬላ, ጋቢ and ክብር are not glossed anywhere in the learner's files."
    },
    {
      id: "imperative", title: { en: "The imperative: telling someone to do something", am: "ትእዛዝ" },
      intro: "Three everyday forms and one polite form, differing only in the ending: **nothing** to a man, **-ኢ** to a woman, **-ኡ** to a group, **ይ- … -ኡ** polite. Put **እባክህ / እባክሽ / እባካችሁ** in front to soften it. Only ና, ብላ and ሂድ appear in the learner's own files (PDF Lesson 10); the rest of this table comes from FSI and was checked by a teacher.",
      headers: ["Verb", "to a man", "to a woman", "to a group", "polite"],
      rows: [["መጣ come", "ና", "ነይ", "ኑ", "ይምጡ"], ["ሄደ go", "ሂድ", "ሂጂ", "ሂዱ", "ይሂዱ"], ["በላ eat", "ብላ", "ብዪ", "ብሉ", "ይብሉ"], ["ጠጣ drink", "ጠጣ", "ጠጪ", "ጠጡ", "ይጠጡ"], ["ወሰደ take", "ውሰድ", "ውሰጂ", "ውሰዱ", "ይውሰዱ"], ["ሰጠ give", "ስጥ", "ስጪ", "ስጡ", "ይስጡ"], ["ተቀመጠ sit", "ተቀመጥ", "ተቀመጪ", "ተቀመጡ", "ይቀመጡ"], ["ጠበቀ wait", "ጠብቅ", "ጠብቂ", "ጠብቁ", "ይጠብቁ"], ["ሰማ listen", "ስማ", "ስሚ", "ስሙ", "ይስሙ"], ["አረፈ rest", "እረፍ", "እረፊ", "እረፉ", "ያርፉ"], ["ተኛ lie down", "ተኛ", "ተኚ", "ተኙ", "ይተኙ"], ["አደረገ do", "አድርግ", "አድርጊ", "አድርጉ", "ያድርጉ"], ["ጻፈ write", "ጻፍ", "ጻፊ", "ጻፉ", "ይጻፉ"], ["ከፈተ open", "ክፈት", "ክፈቺ", "ክፈቱ", "ይክፈቱ"]],
      notes: "The negative puts **አት-** in front and keeps the ending: አትሂድ / አትሂጂ / አትሂዱ. Before a stem beginning with a vowel it becomes **አታ-**: አታጭስ, do not smoke. The negative of ና is built on the stem of መጣ, so it is **አትምጣ**, not anything resembling ና. The polite negative uses **አይ-**: አይሂዱ.",
      source: "PDF L10 ሐ.2, ሠ.13; PDF L5 ሸ.9; the rest FSI Amharic Basic Course"
    },
    {
      id: "jussive", title: { en: "The jussive: let me, let us, may he", am: "ልሂድ · እንሂድ · ይሂድ" },
      intro: "The imperative only covers “you”. For **me**, **us**, **him** and **her**, Amharic prefixes **ል- / እን- / ይ- / ት-** to the same bare stem the negative imperative uses. Asked as a question it requests permission: ወደ ሥራ ልሂድ? Should I go to work? The learner's own files print ልሂድ (PDF Lesson 10 ለ.6) and the negative jussive አይጡ (Verbs.docx line 192).",
      headers: ["Prefix", "Meaning", "Example", "English"],
      rows: [["ል-", "let me", "ልሂድ", "let me go, shall I go?"], ["ል-", "let me", "ልብላ", "let me eat"], ["ል-", "let me", "ልምጣ", "shall I come?"], ["እን-", "let us", "እንሂድ", "let's go"], ["እን-", "let us", "እንብላ", "let's eat"], ["እን-", "let us", "እንገናኝ", "let's meet"], ["ይ-", "let him", "ይምጣ", "let him come"], ["ት-", "let her", "ትምጣ", "let her come"], ["ይ- … -ኡ", "let them", "ይሂዱ", "let them go"], ["አይ-", "may he/they not", "አይጡ", "may they never lack"]],
      notes: "Verbs.docx line 191 prints the row **እጣ / እጪ / እጡ / ይጡ!** with no explanation. Those are the imperative and jussive forms of አጣ, “to lack”, and line 192 gives the blessing ከመሶቡ አይጡ, “may they never lack from the mesob”.",
      source: "PDF L10 ለ.6; VB lines 191–192; the paradigm from FSI Amharic Basic Course"
    },
    {
      id: "indi-jussive", title: { en: "Wanting someone else to do something", am: "እንድሄድ ይፈልጋል" },
      intro: "The infinitive (መሄድ) carries no person, so it cannot say who is to do the thing. **እንድ-** plus a jussive stem supplies the person, and the main verb at the end carries whoever is doing the wanting.",
      headers: ["Amharic", "English", "Who does what"],
      rows: [["መሄድ እፈልጋለሁ።", "I want to go.", "I want, I go"], ["እንድሄድ ይፈልጋል።", "He wants me to go.", "he wants, I go"], ["እንድትሄድ እፈልጋለሁ።", "I want you (m.) to go.", "I want, you go"], ["እንድትመጪ እፈልጋለሁ።", "I want you (f.) to come.", "I want, you come"], ["እንድንሄድ ትፈልጋለች።", "She wants us to go.", "she wants, we go"], ["እንድታርፊ ይፈልጋል።", "He wants you (f.) to rest.", "he wants, you rest"], ["እንድበላ ይፈልጋሉ።", "They want me to eat.", "they want, I eat"]],
      source: "FSI Amharic Basic Course. Not in the learner's files; checked by a teacher."
    },
    {
      id: "relative-clauses", title: { en: "Relative clauses: the man who works here", am: "የሚሠራ ሰው" },
      intro: "Amharic has no word for **who**, **which** or **that**. It puts **የ-** on the front of the verb and puts the whole clause **before** the noun: who-works man, not man who-works. Use **የሚ-** with the imperfect (who does, who will do), plain **የ-** with the perfect (who did, which was), **የማይ-** for the negative imperfect and **ያል-** for the negative perfect. When the clause is the object of the sentence, the definite ending often lands on the end of it: ያነበብኩት ጽሑፍ, the article I read.",
      headers: ["Amharic", "Word for word", "English"],
      rows: [["የሚሠራ ሰው", "who-works man", "a man who works"], ["የሠራ ሰው", "who-worked man", "a man who worked"], ["የማይሠራ ሰው", "who-not-works man", "a man who does not work"], ["ትላንት የመጣው ሰው", "yesterday who-came the-man", "the man who came yesterday"], ["ጽሑፉን የጻፈው ጋዜጠኛ", "the-article who-wrote-it journalist", "the journalist who wrote the article"], ["ያነበብኩት ጽሑፍ", "that-I-read article", "the article I read"], ["የተጻፈው ጽሑፍ", "which-was-written the-article", "the article that was written"], ["የምወደው መጽሐፍ", "that-I-love the-book", "the book I love"], ["በቦሌ የተሠራው ትምህርት ቤት", "in-Bole which-was-built the-school", "the school that was built in Bole"]],
      source: "FSI Amharic Basic Course. Not in the learner's files; checked by a teacher."
    },
    {
      id: "te-stem", title: { en: "The ተ- stem: passive and reflexive", am: "ተፈረመ" },
      intro: "PDF Lesson 5 already lists a whole verb group beginning with **ተ-**: ተማረ, ተጫወተ, ተናገረ, ተካፈለ, ተሻገረ, ተቀመጠ, ተመለሰ, ተከተለ, ተጠቀመ. The prefix does two jobs. As a **passive** it makes the thing done into the subject and drops the doer entirely, which is why it is the grammar of news reports: ተፈረመ tells you the agreement was signed and not who signed it. As a **reflexive or reciprocal** it turns the action back on the doer, or makes two people do it to each other. Which job a given verb does is a fact about that verb; learn each with its meaning. The negative goes on top as usual: አልተጻፈም, it was not written.",
      headers: ["Plain verb", "ተ- form", "English", "Which job"],
      rows: [["ጻፈ he wrote", "ተጻፈ", "it was written", "passive"], ["ከፈተ he opened", "ተከፈተ", "it was opened", "passive"], ["ሠራ he made", "ተሠራ", "it was made, built", "passive"], ["መረጠ he chose", "ተመረጠ", "he was elected", "passive"], ["አለ he said", "ተባለ", "it was said", "passive"], ["አደረገ he did", "ተደረገ", "it was done, held", "passive"], ["ሰማ he heard", "ተሰማ", "it was heard", "passive"], ["ፈረመ he signed", "ተፈረመ", "it was signed", "passive"], ["—", "ተቀመጠ", "he sat down", "reflexive"], ["—", "ተወያዩ", "they discussed together", "reciprocal"], ["—", "ተከራከሩ", "they argued with each other", "reciprocal"], ["—", "ተስማሙ", "they agreed with each other", "reciprocal"]],
      source: "PDF L5 p.10 group 7 for the verb list; the passive and reciprocal analysis from FSI Amharic Basic Course"
    },
    {
      id: "reported-speech", title: { en: "Reported speech: he said that…", am: "እንደሚመጣ ተናገረ" },
      intro: "Two ways, both in constant use. **Quote it and add ብሎ**, the gerund of አለ, “saying”: “እመጣለሁ” ብሎ ተናገረ። ብሎ is he, **ብላ** she, **ብለው** they or a polite singular. That is the spoken way. **Put እንደ- on the verb** for the newspaper way: እንደሚመጣ ተናገረ። The tense inside stays the tense of the original words, so where English shifts to *he said he **would** come*, Amharic keeps *that he **comes***. **እንደሚባለው**, “as they say”, reports a claim while keeping your distance from it.",
      headers: ["Amharic", "English", "Which way"],
      rows: [["“እመጣለሁ” ብሎ ተናገረ።", "He said, “I will come.”", "quote + ብሎ (he)"], ["“አልመጣም” ብላ ተናገረች።", "She said, “I am not coming.”", "quote + ብላ (she)"], ["ምን ብሎ ጻፈ?", "What did he write?", "quote + ብሎ"], ["እንደሚመጣ ተናገረ።", "He said that he would come.", "እንደ + imperfect"], ["እንደመጣ ተናገረ።", "He said that he had come.", "እንደ + perfect"], ["እንደማይመጣ አስታወቀ።", "He announced that he would not come.", "እንደ + negative"], ["እንደተፈረመ ጽፏል።", "He wrote that it had been signed.", "እንደ + ተ- passive"], ["እንደሚባለው…", "As they say…", "fixed frame"]],
      notes: "**A habit worth keeping.** ተባለ (“it was said”) and a bare አለ with no named speaker do the same quiet work as the passive: they report a claim without telling you whose it is. When you meet either, the first question is **by whom**.",
      source: "FSI Amharic Basic Course. Not in the learner's files; checked by a teacher."
    },
    {
      id: "connectives", title: { en: "Connectives: holding an argument together", am: "ነገር ግን · በተጨማሪ · ስለዚህ" },
      intro: "The words that show how one sentence answers the last. **ግን** turns mid-sentence; **ነገር ግን** starts a new one. **ምንም እንኳን … ም** concedes a point, with the -ም on the verb of the concession.",
      headers: ["Amharic", "English", "What it does"],
      rows: [["ግን", "but", "a small turn, mid-sentence"], ["ነገር ግን", "however", "a full turn, starting a sentence"], ["ስለዚህ", "therefore, so", "draws a conclusion"], ["በተጨማሪ", "in addition, furthermore", "adds a second point"], ["ምንም እንኳን … ም", "although, even though", "concedes a point"], ["እንደሚባለው", "as they say", "reports without owning"], ["በእርግጥ", "indeed, certainly", "strengthens"], ["ምናልባት", "perhaps, maybe", "hedges"], ["ወይም", "or (in a statement)", "offers an alternative"], ["ወይስ", "or (in a question)", "offers an alternative"]],
      source: "ግን, ስለዚህ, ወይም and ወይስ are in the learner's PDF; the rest from FSI Amharic Basic Course"
    },
    {
      id: "conditionals", title: { en: "The two “if”s, and what would have happened", am: "ከ- · ብ- · ኖሮ" },
      intro: "Amharic distinguishes a **real** condition from a **supposed** one. **ከ-** and **ካል-** (Lessons 6 and 7) are for something that may well happen: ከመጣሽ እነግርሻለሁ, if you come, I will tell you. **ብ-** is for something you are imagining: ብትመጪ ደስ ይለኛል, if you came, I would be glad. The ብ- prefix carries the person with the same endings as the jussive, and the verb after it is the bare stem. Add **ኖሮ** after the condition and **ነበር** at the end of the result, and the whole thing becomes **counterfactual**: it did not happen.",
      headers: ["Person", "ብ- form", "English"],
      rows: [["እኔ", "ብመጣ", "if I were to come"], ["አንተ", "ብትመጣ", "if you (m.) were to come"], ["አንቺ", "ብትመጪ", "if you (f.) were to come"], ["እሱ", "ቢመጣ", "if he were to come"], ["እሷ", "ብትመጣ", "if she were to come"], ["እኛ", "ብንመጣ", "if we were to come"], ["እናንተ", "ብትመጡ", "if you (pl.) were to come"], ["እነሱ", "ቢመጡ", "if they were to come"]],
      notes: "**The trap.** Lesson 6 taught that **imperfect + ነበር** on its own is a past habit: እሄድ ነበር, I used to go. The same two words mean “I would have gone” when a **ኖሮ** clause stands in front of them. So when you meet imperfect + ነበር, look left: a ኖሮ makes it a regret, no ኖሮ makes it a habit. Examples: ቢመጣ ኖሮ እነግረው ነበር (if he had come, I would have told him) · ቲኬት ባገኝ ኖሮ እሄድ ነበር (ብ- contracts to ባ- before a stem in አ) · ብትፈሪ ኖሮ ታጪ ነበር.",
      source: "ከ- and ካል- are in the learner's PDF (Lessons 6 and 7); ብ- and ኖሮ from FSI Amharic Basic Course"
    },
    {
      id: "comparatives", title: { en: "Comparatives and superlatives", am: "ከ… ይበልጣል · ከሁሉም" },
      intro: "PDF Lesson 4 gives the comparison: **ከ… ይበልጣል**, it exceeds, and **እንደ…**, like. There is no separate superlative ending. To say “the best”, widen the comparison to **ከሁሉም**, than all of them. **የበለጠ** means “more”, **የተሻለ** means “better”, and either of them behind ከሁሉ gives you the top of the list. For a superlative used as a noun, the definite ending does the work on its own: ትልቁ, the big one, the biggest.",
      headers: ["Amharic", "English", "What it does"],
      rows: [["ከዚያ ይበልጣል", "it is better than that", "comparative"], ["እንደ እህቷ ቆንጆ ናት", "she is as beautiful as her sister", "equal comparison"], ["ከሁሉም ይበልጣል", "it is the best of all", "superlative"], ["ከሁሉ የተሻለ", "the best of all", "superlative"], ["ከሁሉም የበለጠ እወዳለሁ", "I love it more than any", "superlative with a verb"], ["ይሻላል", "it is better", "one word, a whole comparison"], ["እመርጣለሁ", "I prefer", "preference"], ["ትልቁ", "the big one, the biggest", "definite ending as superlative"], ["ትልቋ", "the big one (feminine)", "definite ending as superlative"]],
      source: "ከ… ይበልጣል and እንደ from PDF Lesson 4; the superlative frames from FSI Amharic Basic Course"
    },
    {
      id: "diminutives", title: { en: "Diminutives and augmentatives: the honest answer", am: "ትንሽ ልጅ" },
      intro: "**Amharic has no productive diminutive or augmentative suffix.** There is nothing corresponding to Spanish *-ito* or Italian *-ino* that attaches to any noun. This manual is not going to invent one. What the language uses instead is listed below. A teacher added one pattern: a noun that is normally masculine can be made **feminine** to show that it is small or dear.",
      headers: ["Amharic", "English", "What it really is"],
      rows: [["ቤቷ", "the little house, the dear house", "feminine -ዋ on a masculine noun (ቤቱ is the plain form)"], ["መኪናዋ", "the little car, the dear car", "feminine -ዋ (መኪናው is the plain form)"], ["ትንሽ ቤት", "a little house", "an adjective in front, not a suffix"], ["ትልቅ ቤት", "a big house", "an adjective in front, not a suffix"], ["ትልልቅ", "big ones", "reduplication: plurality and intensity"], ["ትንንሽ", "small ones", "reduplication"], ["ረጃጅም", "long ones", "reduplication"], ["አባዬ", "Dad", "-ዬ, the affectionate possessive, on people"], ["እማዬ", "Mum", "-ዬ"], ["ልጄ", "my child", "-ዬ on ልጅ"], ["ማርታዬ", "dear Martha", "-ዬ on a name"], ["ውዴ", "my dear", "-ዬ on ውድ"]],
      notes: "Reduplication is about there being several of them, and often about the quality being marked, rather than about size. The nearest thing Amharic has to the warmth of a diminutive is **-ዬ**, and it lives on relationships rather than on nouns.",
      source: "ትንሽ, ትልቅ and ልጅ are in the learner's PDF; the reduplication and -ዬ description from FSI Amharic Basic Course. A teacher confirmed that there is no productive diminutive system, and added the feminine pattern."
    },
    {
      id: "when-while", title: { en: "ሲ-: when and while", am: "ሲሄድ" },
      intro: "**ሲ-** goes on the front of the bare stem and means **when** or **while**. It carries the person itself and has **no tense of its own**: it takes its time from the main verb at the end of the sentence, so ወደ ሥራ ስሄድ can be “when I go to work” or “when I was going to work” depending on what follows. Do not confuse it with **ከ-**: ከዘነበ is *if* it rains, ሲዘንብ is *when* it rains. Lesson 5's በ…ጊዜ frame does the same job in a heavier, more written way.",
      headers: ["Person", "ሲ- form", "English"],
      rows: [["እኔ", "ስሄድ", "when I go"], ["አንተ", "ስትሄድ", "when you (m.) go"], ["አንቺ", "ስትሄጂ", "when you (f.) go"], ["እሱ", "ሲሄድ", "when he goes"], ["እሷ", "ስትሄድ", "when she goes"], ["እኛ", "ስንሄድ", "when we go"], ["እናንተ", "ስትሄዱ", "when you (pl.) go"], ["እነሱ", "ሲሄዱ", "when they go"]],
      notes: "**The negative is ሳይ-**, meaning “without doing” or “before doing”: ቁርስ ሳይበላ ሄደ, he went without eating breakfast; ሳልሄድ ልንገርሽ, before I go let me tell you. Related is **ሳለሁ**, “while I was”: ልጅ ሳለሁ, when I was a child.",
      source: "FSI Amharic Basic Course. Not taught in the learner's files, though በ…ጊዜ appears in PDF Lesson 5 ሐ.11."
    },
    {
      id: "causative", title: { en: "The causative: አ- and አስ-", am: "አስሄደ" },
      intro: "Where **ተ-** takes the doer away, the causative **adds** one. Two shapes: **አ-** pairs many verbs with a “make it happen” partner, and **አስ-** is the general “have it done, make someone do it”. Which shape a given verb takes is a fact about that verb, so look it up rather than building it by analogy; the verb browser lists the ones the learner's own files contain. When you name the person made to do it, **በ-** goes in front of them.",
      headers: ["Plain verb", "Causative", "English", "Shape"],
      rows: [["ፈላ it boiled", "አፈላ", "he boiled it", "አ-"], ["ወጣ it went out", "አወጣ", "he took it out", "አ-"], ["ጠፋ it went out", "አጠፋ", "he switched it off", "አ-"], ["በላ he ate", "አበላ", "he fed someone", "አ-"], ["አየ he saw", "አሳየ", "he showed", "አስ-"], ["መጣ he came", "አስመጣ", "he had it brought", "አስ-"], ["ሄደ he went", "አስሄደ", "he sent him", "አስ-"], ["ጻፈ he wrote", "አስጻፈ", "he had it written", "አስ-"], ["ሠራ he made", "አሠራ", "he had it built", "አስ-"], ["ተቀመጠ he sat (ቀመጠ alone is not used)", "አስቀመጠ", "he put it, he placed it", "አስ-"]],
      notes: "**Three positions on one verb:** ተጻፈ it was written (doer removed) · ጻፈ he wrote it (doer named) · አስጻፈ he had it written (doer added). አፈላ, አወጣ, አጠፋ, አሳየ, አስመጣ and አስቀመጠ are all in the learner's Verbs.docx; the pattern behind them is not.",
      source: "The individual verbs from VB lines 29, 30, 57, 58, 62 and 149; the pattern from FSI Amharic Basic Course"
    }
  ];
  tables.forEach(t => M.tables.push(t));

  // Extra drills (topic = heading in "More practice")
  const drills = [
    { id: "gm-be-1", topic: "Pronouns and ነው", type: "fillBlanks", prompt: "Fill in the correct form of “to be”.", text: "እኔ ተማሪ ___።", answer: ["ነኝ"], explanation: "እኔ takes ነኝ.", source: "PDF L2 ሀ.1" },
    { id: "gm-be-2", topic: "Pronouns and ነው", type: "fillBlanks", prompt: "Fill in the correct form of “to be”.", text: "እናንተ ተማሪዎች ___?", answer: ["ናችሁ"], explanation: "እናንተ takes ናችሁ.", source: "PDF L2 ሀ.7" },
    { id: "gm-be-3", topic: "Pronouns and ነው", type: "fillBlanks", prompt: "Fill in the negative form of “to be”.", text: "እሷ አስተማሪ ___።", answer: ["አይደለችም"], explanation: "እሷ: ነች / ናት, negative አይደለችም.", source: "PDF L2 ሀ.9" },
    { id: "gm-be-4", topic: "Pronouns and ነው", type: "transform", prompt: "Make it negative.", from: "እኛ ተማሪዎች ነን።", answer: "እኛ ተማሪዎች አይደለንም።", explanation: "ነን → አይደለንም", source: "PDF L2 ሀ.7" },
    { id: "gm-be-5", topic: "Pronouns and ነው", type: "mcq", prompt: "Which pronoun goes with ነዎት?", options: ["አንተ", "እርስዎ", "እናንተ", "እሳቸው"], answer: 1, explanation: "ነዎት is the polite “you are”.", source: "PDF L2 p.1" },
    { id: "gm-pl-1", topic: "Plural", type: "type", prompt: "Give the plural of ዛፍ (tree).", answer: "ዛፎች", answerTr: "zafoch", explanation: "Consonant-final nouns take -ኦች.", source: "PDF L2 ቀ.4" },
    { id: "gm-pl-2", topic: "Plural", type: "type", prompt: "Give the plural of ገበሬ (farmer).", answer: "ገበሬዎች", answerTr: "geberiewoch", explanation: "Vowel-final nouns take -ዎች.", source: "PDF L2 ቀ.10" },
    { id: "gm-pl-3", topic: "Plural", type: "type", prompt: "Give the singular of ሐኪም ቤቶች.", answer: "ሐኪም ቤት", answerTr: "hakim biet", explanation: "Remove -ኦች.", source: "PDF L2 በ.5" },
    { id: "gm-pl-4", topic: "Plural", type: "type", prompt: "Give the plural of ኬንያዊ (Kenyan).", answer: "ኬንያዊያን", answerTr: "kienyawiyan", explanation: "Nationalities take -ዊያን.", source: "PDF L2 ቀ.6" },
    { id: "gm-q-1", topic: "Question words", type: "mcq", prompt: "Choose the question word: ___ ትፈልጋለህ? (What do you want?)", options: ["ማን", "ምን", "የት", "ምንድን"], answer: 1, explanation: "ምን before a verb other than ነው.", source: "PDF L2 ለ.5" },
    { id: "gm-q-2", topic: "Question words", type: "mcq", prompt: "Choose the question word: አንተ ___ ነህ? (What are you? – your job)", options: ["ምን", "ምንድን", "ማን", "እንዴት"], answer: 1, explanation: "ምንድን is used before ነው/ነህ.", source: "PDF L2 ለ.8" },
    { id: "gm-q-3", topic: "Question words", type: "mcq", prompt: "Choose “or” for a question: ሻይ ___ ቡና ትፈልጋለህ?", options: ["ወይም", "ወይስ", "እና", "ግን"], answer: 1, explanation: "ወይስ = or (in questions); ወይም = or (in statements).", source: "PDF L2 ሠ.11" },
    { id: "gm-time-1", topic: "Ethiopian time", type: "type", prompt: "Say 2:30 (Ethiopian clock) in Amharic.", answer: "ሁለት ሰዓት ተኩል", answerTr: "hulet seat tekul", explanation: "ተኩል = half past.", source: "SI line 21" },
    { id: "gm-time-2", topic: "Ethiopian time", type: "type", prompt: "Say 2:45 (Ethiopian clock) in Amharic.", answer: "ለሦስት ሰዓት ሩብ ጉዳይ", answerTr: "le-sost seat rub guday", explanation: "Quarter to three: ለሦስት ሰዓት ሩብ ጉዳይ.", source: "SI line 24" },
    { id: "gm-time-3", topic: "Ethiopian time", type: "mcq", prompt: "It is 8:00 in the morning (European). What is the Ethiopian time?", options: ["ሁለት ሰዓት", "ስምንት ሰዓት", "አራት ሰዓት", "አንድ ሰዓት"], answer: 0, explanation: "8 − 6 = 2 → ሁለት ሰዓት.", source: "PDF L2 ሸ" },
    { id: "gm-fidel-1", topic: "The fidel", type: "type", prompt: "Write ለ in the 4th order (ራብዕ).", answer: "ላ", answerTr: "la", explanation: "The 4th order is the a vowel.", source: "VB line 214" },
    { id: "gm-fidel-2", topic: "The fidel", type: "type", prompt: "Write መ in the 2nd order (ካዕብ).", answer: "ሙ", answerTr: "mu", explanation: "The 2nd order is the u vowel.", source: "VB line 215" },
    { id: "gm-fidel-3", topic: "The fidel", type: "type", prompt: "Write ነ in the 7th order (ሳብዕ).", answer: "ኖ", answerTr: "no", explanation: "The 7th order is the o vowel.", source: "VB line 216" },
    { id: "gm-fidel-4", topic: "The fidel", type: "mcq", prompt: "ኪ is which order of ከ?", options: ["2nd · ካዕብ", "3rd · ሣልስ", "5th · ኃምስ", "6th · ሳድስ"], answer: 1, explanation: "ኪ = ki, the 3rd order.", source: "VB line 213" },
    { id: "gm-fidel-5", topic: "The fidel", type: "mcq", prompt: "Which one is labialized (has a w inside it)?", options: ["ኩ", "ኮ", "ኳ", "ኬ"], answer: 2, explanation: "ኳ = kua. ኩ, ኮ and ኬ are ordinary orders of ከ.", source: "VB line 213" },
    { id: "gm-fidel-6", topic: "The fidel", type: "type", mode: "tr", prompt: "Read and transliterate: ሕይወት", answer: "hiywet", acceptTr: ["hiwet", "hywet", "hiyiwet"], explanation: "It means “life”.", source: "VB line 221" },
    { id: "gm-fidel-7", topic: "The fidel", type: "type", mode: "tr", prompt: "Read and transliterate: ላሊበላ", answer: "Lalibela", acceptTr: ["lalibela"], explanation: "Lalibela, the town of the rock-hewn churches.", source: "VB line 223" },
    { id: "gm-greet-1", topic: "Greetings", type: "mcq", prompt: "You meet a woman in the morning. Which greeting?", options: ["እንዴት ዋልሽ?", "እንደምን አደርሽ?", "ሰላም አመሸሽ?", "ደህና እደሪ"], answer: 1, explanation: "አደርሽ asks about the night just past, so it is the morning greeting.", source: "PDF L5 ሠ.11" },
    { id: "gm-greet-2", topic: "Greetings", type: "type", prompt: "Say goodbye to a group.", answer: "ደህና ሁኑ", accept: ["ደህና ሁኑ።"], answerTr: "dehna hunu", explanation: "ሁኚ to a woman, ሁን to a man, ሁኑ to more than one.", source: "FSI Vol. 1 Unit 1" },
    { id: "gm-greet-3", topic: "Greetings", type: "type", prompt: "Answer: አመሰግናለሁ!", answer: "ምንም አይደለም።", accept: ["ምንም አይደለም"], answerTr: "minim aydellem", explanation: "“It is nothing.”", source: "FSI Vol. 1 Unit 1" },
    { id: "gm-greet-4", topic: "Greetings", type: "transform", prompt: "Say it to a man instead.", from: "እንኳን ደህና መጣሽ!", instruction: "Change the ending to the form for አንተ.", answer: "እንኳን ደህና መጣህ!", accept: ["እንኳን ደህና መጣህ"], answerTr: "inkuan dehna mettah", explanation: "-ሽ (a woman) becomes -ህ (a man).", source: "PDF L5 መ.4" },
    { id: "gm-days-1", topic: "Days of the week", type: "type", prompt: "Which day comes after ሰኞ?", answer: "ማክሰኞ", answerTr: "maksegno", explanation: "Monday, then Tuesday.", source: "SI lines 11–12" },
    { id: "gm-days-2", topic: "Days of the week", type: "type", prompt: "Write “Friday” in Amharic.", answer: "ዓርብ", accept: ["አርብ"], answerTr: "arb", explanation: "ዓርብ.", source: "SI line 15" },
    { id: "gm-days-3", topic: "Days of the week", type: "mcq", prompt: "ቅዳሜና እሑድ means…", options: ["Monday and Tuesday", "Saturday and Sunday", "Friday and Saturday", "every day"], answer: 1, explanation: "The weekend. -ና on the end of the first word means “and”.", source: "PDF L4 ሠ.5" },
    { id: "gm-imp-1", topic: "Imperative and jussive", type: "fillBlanks", prompt: "Fill in the imperative for a woman.", text: "come: ___ · go: ___ · eat: ___ · drink: ___", answer: ["ነይ", "ሂጂ", "ብዪ", "ጠጪ"], explanation: "All four take the -ኢ ending.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-imp-2", topic: "Imperative and jussive", type: "fillBlanks", prompt: "Fill in the imperative for a group.", text: "come: ___ · sit down: ___ · wait: ___", answer: ["ኑ", "ተቀመጡ", "ጠብቁ"], explanation: "The -ኡ ending.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-imp-3", topic: "Imperative and jussive", type: "transform", prompt: "Say it to a woman instead.", from: "ቀስ ብለህ ና።", instruction: "Change both words to the form for አንቺ.", answer: "ቀስ ብለሽ ነይ።", accept: ["ቀስ ብለሽ ነይ"], answerTr: "kes bilesh ney", explanation: "ብለህ → ብለሽ and ና → ነይ.", source: "PDF L10 ሠ.13", needsReview: true },
    { id: "gm-imp-4", topic: "Imperative and jussive", type: "mcq", prompt: "The negative of ና is…", options: ["አትና", "አትምጣ", "አይና", "አትነይ"], answer: 1, explanation: "It is built on the stem of መጣ, not on ና.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-imp-5", topic: "Imperative and jussive", type: "type", prompt: "Tell a woman not to go today.", answer: "ዛሬ አትሂጂ።", accept: ["ዛሬ አትሂጂ", "አትሂጂ።"], answerTr: "zarie athiji", explanation: "አት- plus the same -ኢ ending.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-imp-6", topic: "Imperative and jussive", type: "fillBlanks", prompt: "Fill in the jussive.", text: "let me go: ___ · let us go: ___ · let him go: ___", answer: ["ልሂድ", "እንሂድ", "ይሂድ"], explanation: "ል-, እን-, ይ-.", source: "PDF L10 ለ.6; FSI Vol. 1", needsReview: true },
    { id: "gm-imp-7", topic: "Imperative and jussive", type: "translate", direction: "am-en", prompt: "Translate into English.", from: "ከመሶቡ አይጡ!", answer: "May they never lack from the mesob!", accept: ["may they never lack from the mesob", "May they never go without."], explanation: "አይጡ is the negative jussive of አጣ, to lack. Verbs.docx line 192.", source: "VB line 192", needsReview: true },
    { id: "gm-imp-8", topic: "Imperative and jussive", type: "transform", prompt: "Change it so that someone else wants it.", from: "መሄድ እፈልጋለሁ።", instruction: "Say “he wants me to go”.", answer: "እንድሄድ ይፈልጋል።", accept: ["እንድሄድ ይፈልጋል"], answerTr: "indihied yifelligal", explanation: "The infinitive becomes እንድ- plus a jussive stem, and the main verb changes person.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-rel-1", topic: "Relative clauses", type: "mcq", prompt: "Where does an Amharic relative clause go?", options: ["after the noun, as in English", "before the noun", "at the end of the sentence", "it does not matter"], answer: 1, explanation: "Amharic says who-works man.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-rel-2", topic: "Relative clauses", type: "fillBlanks", prompt: "Fill in the relative form.", text: "a man who works: ___ ሰው · a man who worked: ___ ሰው · a man who does not work: ___ ሰው", answer: ["የሚሠራ", "የሠራ", "የማይሠራ"], explanation: "የሚ- imperfect, የ- perfect, የማይ- negative imperfect.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-rel-3", topic: "Relative clauses", type: "transform", prompt: "Join the two sentences with a relative clause.", from: "ሰው መጣ። ሰውዬው ጋዜጠኛ ነው።", instruction: "Say: the man who came is a journalist.", answer: "የመጣው ሰው ጋዜጠኛ ነው።", accept: ["የመጣው ሰው ጋዜጠኛ ነው"], answerTr: "yemettaw sew gazietegna new", explanation: "የ- plus the perfect, with the definite -ው.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-te-1", topic: "The ተ- stem", type: "mcq", prompt: "What does the passive ተ- leave out?", options: ["the time", "the place", "who did it", "the object"], answer: 2, explanation: "ተፈረመ says it was signed, not by whom.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-te-2", topic: "The ተ- stem", type: "fillBlanks", prompt: "Fill in the ተ- form.", text: "it was written: ___ · it was opened: ___ · it was said: ___ · he was elected: ___", answer: ["ተጻፈ", "ተከፈተ", "ተባለ", "ተመረጠ"], explanation: "ተ- plus the stem.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-te-3", topic: "The ተ- stem", type: "transform", prompt: "Make it passive.", from: "ጋዜጠኛው ጽሑፉን ጻፈ።", instruction: "Say: the article was written.", answer: "ጽሑፉ ተጻፈ።", accept: ["ጽሑፉ ተጻፈ"], answerTr: "tsihufu tetsafe", explanation: "The object becomes the subject and the journalist disappears.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-rep-1", topic: "Reported speech", type: "mcq", prompt: "ብሎ is the gerund of which verb?", options: ["ሆነ", "አለ", "ተናገረ", "ጻፈ"], answer: 1, explanation: "አለ, to say. ብሎ is “saying”.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-rep-2", topic: "Reported speech", type: "fillBlanks", prompt: "Fill in the እንደ- form.", text: "that he will come: ___ · that he came: ___ · that it was signed: ___", answer: ["እንደሚመጣ", "እንደመጣ", "እንደተፈረመ"], explanation: "እንደ plus the imperfect, the perfect, the passive.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-rep-3", topic: "Reported speech", type: "transform", prompt: "Report it the news way.", from: "“እመጣለሁ” ብሎ ተናገረ።", instruction: "Say the same thing with እንደ-.", answer: "እንደሚመጣ ተናገረ።", accept: ["እንደሚመጣ ተናገረ"], answerTr: "indemimeta tenaggere", explanation: "The quote becomes እንደ- plus the imperfect, and the tense does not shift.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-conn-1", topic: "Connectives", type: "fillBlanks", prompt: "Fill in the connective.", text: "ጥሩ ነው። ___ ማስረጃ የለም። (however) · ___ አዲስ ሕግ ተጻፈ። (in addition) · ___ ምርጫው ይራዘማል። (as they say)", answer: ["ነገር ግን", "በተጨማሪ", "እንደሚባለው"], explanation: "However, in addition, as they say.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-conn-2", topic: "Connectives", type: "mcq", prompt: "Which one concedes a point before disagreeing?", options: ["በተጨማሪ", "ምንም እንኳን", "በእርግጥ", "ስለዚህ"], answer: 1, explanation: "ምንም እንኳን … ም, although.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-cond-1", topic: "Conditionals", type: "mcq", prompt: "Which prefix marks a hypothetical condition rather than a real one?", options: ["ከ-", "ካል-", "ብ-", "ተ-"], answer: 2, explanation: "ከ- is the real one; ብ- is the supposed one.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-cond-2", topic: "Conditionals", type: "fillBlanks", prompt: "Fill in the ብ- form.", text: "if I were to come: ___ · if you (f.) were to come: ___ · if they were to come: ___", answer: ["ብመጣ", "ብትመጪ", "ቢመጡ"], explanation: "The jussive endings inside the ብ- frame.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-cond-3", topic: "Conditionals", type: "mcq", prompt: "እሄድ ነበር with no ኖሮ in front of it means…", options: ["I would have gone", "I used to go", "I will go", "let me go"], answer: 1, explanation: "That is the Lesson 6 past habit. A ኖሮ clause in front is what turns it into a regret.", source: "PDF L6; FSI Vol. 1", needsReview: true },
    { id: "gm-cond-4", topic: "Conditionals", type: "transform", prompt: "Make it a regret about the past.", from: "ብትመጪ ደስ ይለኛል።", instruction: "Say: if you had come, I would have been glad.", answer: "ብትመጪ ኖሮ ደስ ይለኝ ነበር።", accept: ["ብትመጪ ኖሮ ደስ ይለኝ ነበር"], answerTr: "bitmechi noro des yilegn neber", explanation: "Add ኖሮ and put ነበር at the end.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-comp-1", topic: "Comparatives", type: "fillBlanks", prompt: "Fill in the comparison.", text: "better than that: ከዚያ ___ · the best of all: ከሁሉም ___ · it is better: ___", answer: ["ይበልጣል", "ይበልጣል", "ይሻላል"], explanation: "The same verb; only the scope of the comparison changes.", source: "PDF L4; FSI Vol. 1", needsReview: true,
        reviewNote: "In the first review you noted that ይበልጣል leans to “bigger, greater” and that “better” is ይሻላል. This drill, the Grammar Manual table and Lessons 4 and 12 still translate ከዚያ ይበልጣል as “better than that” and ከሁሉም ይበልጣል as “the best of all”. Is “better” wrong there, or only less exact? If it is wrong, what should “the best of all” be: ከሁሉም ይሻላል, ከሁሉ የተሻለ, or something else?" },
    { id: "gm-comp-2", topic: "Comparatives", type: "mcq", prompt: "How does Amharic make a superlative?", options: ["with a special ending", "by comparing with all of them", "by repeating the adjective", "by adding ነበር"], answer: 1, explanation: "ከሁሉም ይበልጣል: better than all of them.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-dim-1", topic: "Diminutives", type: "mcq", prompt: "Does Amharic have a productive diminutive suffix like Spanish -ito?", options: ["Yes, -ዬ on any noun", "Yes, reduplication", "No; it uses a separate word instead", "Yes, but only in poetry"], answer: 2, explanation: "ትንሽ goes in front of the noun. There is no suffix to attach, and this course does not invent one.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-dim-2", topic: "Diminutives", type: "fillBlanks", prompt: "Fill in the reduplicated form.", text: "ትልቅ → ___ · ትንሽ → ___ · ረጅም → ___", answer: ["ትልልቅ", "ትንንሽ", "ረጃጅም"], explanation: "A syllable doubles in the middle. This marks plurality and intensity, not size.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-when-1", topic: "When and while", type: "mcq", prompt: "What does ሲ- mean?", options: ["if", "because", "when, while", "although"], answer: 2, explanation: "ከ- is “if”, ስለ- is “because”, ሲ- is “when”.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-when-2", topic: "When and while", type: "mcq", prompt: "Which tense does a ሲ- verb carry?", options: ["always the past", "always the present", "none of its own; it takes it from the main verb", "always the future"], answer: 2, explanation: "ስሄድ is “when I go” or “when I was going” depending on the verb at the end.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-when-3", topic: "When and while", type: "fillBlanks", prompt: "Fill in the ሲ- form.", text: "when I go: ___ · when he goes: ___ · when we go: ___", answer: ["ስሄድ", "ሲሄድ", "ስንሄድ"], explanation: "ስ- for I, ሲ- for he, ስን- for we.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-when-4", topic: "When and while", type: "transform", prompt: "Change “if” into “when”.", from: "ከዘነበ እቤት እቆያለሁ።", instruction: "Say: when it rains, I stay at home.", answer: "ሲዘንብ እቤት እቆያለሁ።", accept: ["ሲዘንብ እቤት እቆያለሁ"], answerTr: "sizenib ibiet ikoyalehu", explanation: "ከ- plus the perfect becomes ሲ- plus the bare stem.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-caus-1", topic: "The causative", type: "mcq", prompt: "What does a causative do to the doer?", options: ["removes it, like ተ-", "adds one, behind the original", "makes it plural", "makes it polite"], answer: 1, explanation: "ተ- removes a doer; አ- and አስ- add one.", source: "FSI Vol. 1", needsReview: true },
    { id: "gm-caus-2", topic: "The causative", type: "mcq", prompt: "አሳየ, “to show”, is built on which verb?", options: ["ሄደ, to go", "አየ, to see", "ሰጠ, to give", "ሠራ, to make"], answer: 1, explanation: "To show is to make someone see. Verbs.docx line 29.", source: "VB line 29" },
    { id: "gm-caus-3", topic: "The causative", type: "fillBlanks", prompt: "Fill in the causative.", text: "ፈላ it boiled → ___ · ወጣ it went out → ___ · ጻፈ he wrote → ___", answer: ["አፈላ", "አወጣ", "አስጻፈ"], explanation: "The first two take አ-, the third takes አስ-.", source: "VB lines 57, 58; FSI Vol. 1", needsReview: true },
    { id: "gm-caus-4", topic: "The causative", type: "translate", direction: "am-en", prompt: "Translate into English.", from: "መብራቱን አጠፋ።", answer: "He switched off the light.", accept: ["he switched off the light", "He put out the light.", "He turned the light off."], explanation: "ጠፋ is “it went out”; አጠፋ adds the person who made it go out. Verbs.docx line 62.", source: "VB line 62", needsReview: true }
  ];
  drills.forEach(d => M.drills.push(d));
})(window.GRAMMAR_MANUAL);
