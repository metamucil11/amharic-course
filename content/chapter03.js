/* Lesson 3 in four sections. Uses the words, story and grammar of lesson03.js; helpers are in chapter-kit.js. */
(function () {
  const Kit = window.Kit, { mc, tf, tfl, ty, odd, sp, ask, pic, items, order, match, gap, tap, anim, still, table, build, aloud, frame, write, scene, note, use, task, role, intro, expr } = Kit;
  const who = Kit.who(["ሽፍን", "ማርታ", "ጌታቸው", "አበበ"]);
  Kit.chapter({
    lesson: 3, parts: ["ቤ", "ቴ", "ትህ", "ትሽ", "ቱ", "ቷ", "ታችን", "ዬ", "ዋ", "ው", "ንተ"], title: "My family, my house", goal: "Introduce your family, say whose things are whose, ask for a name, age or number, and describe things by colour.",
    short: { "ባለቤት": "husband or wife; owner", "አያት": "grandparent", "መርካቶ": "the big market", "አራት ኪሎ": "a district of Addis Ababa", "ቦሌ": "the airport district", "እንጀራ": "flat bread", "ወጥ": "stew", "ጌታቸው": "a man's name", "አቶ": "Mr", "ወይዘሮ": "Mrs", "ወይዘሪት": "Miss", "የአባት ስም": "father's name, second name", "እንቁላል ቀስ በቀስ በግሯ ትሄዳለች": "little by little the egg walks" },
    vocabulary: {
      decks: [
        { title: "the family", decks: [
          ["close", "Parents and children", "ቤተሰብ", "አባት", "እናት", "ወንድም", "እኅት", "ልጅ", "ልጆች", "ሴት ልጅ", "ወንድ ልጅ"],
          ["wide", "The wider family", "አያት", "አጎት", "አክስት", "ባለቤት", "ሚስት", "ባል", "ጎረቤት", "ጓደኛ"],
          ["person", "About a person", "ስም", "ዕድሜ", "ዓመት", "ሰው", "ሥራ", "ስልክ ቁጥር", "የቤት ቁጥር", "ቀጠሮ", "ጌታቸው"],
          ["title", "Titles and jobs", "አቶ", "ወይዘሮ", "ወይዘሪት", "የአባት ስም", "ትውልድ", "ሐኪም", "ተማሪ", "አስተማሪ", "ገበሬ"] ] },
        { title: "home and town", decks: [
          ["home", "House and neighbourhood", "ቤት", "ሠፈር", "አገር", "ትምህርት ቤት", "ገበያ", "ሩቅ", "ቅርብ", "መርካቶ", "አራት ኪሎ", "ቦሌ"],
          ["have", "Lunch, car and more", "ምሳ", "እንጀራ", "ወጥ", "መኪና", "የሰሌዳ ቁጥር", "ታርጋ ቁጥር", "በሬ", "ስንት", "ዓይነት", "ምን ዓይነት"],
          ["like", "What is it like?", "ትልቅ", "ትንሽ", "ጥሩ", "ቆንጆ", "አዲስ", "ከባድ", "ቀላል", "ደረቅ"] ] },
        { title: "colours", decks: [
          ["main", "The main colours", "ቀለም", "ቀይ", "ነጭ", "ጥቁር", "አረንጓዴ", "ሰማያዊ", "ቢጫ", "ቡኒ", "ግራጫ", "ሮዝ"],
          ["more", "Shades", "ለምለም", "ወይንጠጅ", "ሐምራዊ", "ወርቃማ", "ብርማ", "ደማቅ ሰማያዊ", "ጥቁር ሰማያዊ", "ውኃ ሰማያዊ"],
          ["wear", "Clothes, and a proverb", "ልብስ", "ሱሪ", "ኮት", "እንቁላል ቀስ በቀስ በግሯ ትሄዳለች"] ] }
      ],
      practice: { what: "Who is who in a family, from single words to a conversation.", steps: [
        items("The word that doesn't belong", "Three go together. Tap the one that doesn't.", [ use("l03-vocab-p1"), use("l03-vocab-p2"), use("l03-vocab-p3"), odd(["ቀይ", "ቢጫ", "ምሳ", "ነጭ"], 2, "**ምሳ** is lunch. The others are colours.", "ምሳ") ]),
        task("The family in English", "l03-vocab-p4"),
        items("Listen: who is it?", "Work it out in your head: whose father, whose sister?", [ mc("Who is it?", ["my uncle", "my grandfather", "my brother"], 0, "My father's brother is my uncle, **አጎቴ**.", { listen: "የአባቴ ወንድም ነው።", word: "አጎት" }), mc("Who is it?", ["my sister", "my aunt", "my grandmother"], 1, "My mother's sister is my aunt, **አክስቴ**.", { listen: "የእናቴ እኅት ናት።", word: "አክስት" }), mc("Who is it?", ["my uncle", "my husband", "my grandfather"], 2, "My father's father is my grandfather, **አያቴ**.", { listen: "የአባቴ አባት ነው።", word: "አያት" }) ]),
        gap("Finish the paragraph", "Martha describes her family. Two words in the box are extra.", "___ ትልቅ ነው። አባቴ ___ ነው፤ ሥራው ቦሌ ነው። እናቴ አስተማሪ ናት። ወንድሜ አበበ ሃያ ___ ነው። ቤታችን ውኃ ___ ነው፤ ትምህርት ቤቴ ሩቅ አይደለም፤ ___ ነው።", [
          ["ቤተሰቤ", "1", "**ቤተሰቤ**: my family.", "What is she describing?"], ["ሐኪም", "2", "Getachew is a doctor.", "What is her father's job?"], ["ዓመቱ", "3", "**ሃያ ዓመቱ ነው**: he is twenty.", "Abebe's age."], ["ሰማያዊ", "4", "**ውኃ ሰማያዊ** is light blue.", "What colour is the house?"], ["ቅርብ", "5", "Not far, so near: **ቅርብ**.", "The opposite of ሩቅ."] ],
          ["ገበያ", "ከባድ"], null, "My family is big. My father is a doctor; his work is in Bole. My mother is a teacher. My brother Abebe is twenty. Our house is light blue; my school is not far, it is near.", "ማርታ"),
        task("Martha asks about your family", "l03-vocab-c1") ] },
      yourturn: { what: "Now your own family.", steps: [
        frame("Your family", "Choose what is true for you, or type your own.", "አባቴ **ሐኪም** ነው። እናቴ **አስተማሪ** ናት። ቤቴ **ዴንቨር** ነው። ቤቴ **ነጭ** ነው።", "My father is a doctor. My mother is a teacher. My house is in Denver. My house is white.", [
          ["አባቴ {1} ነው።", "My father is …", ["job", ["ሐኪም", "a doctor"], ["ገበሬ", "a farmer"], ["አስተማሪ", "a teacher"], ["ሠራተኛ", "a worker"]]],
          ["እናቴ {1} ናት።", "My mother is …", ["job", ["አስተማሪ", "a teacher"], ["ሐኪም", "a doctor"], ["ሠራተኛ", "a worker"], ["ገበሬ", "a farmer"]]],
          ["ቤቴ {1} ነው።", "My house is in …", ["place", ["ዴንቨር", "Denver"], ["ቦሌ", "Bole"], ["አራት ኪሎ", "Arat Kilo"]]],
          ["ቤቴ {1} ነው።", "My house is … (colour)", ["colour", ["ነጭ", "white"], ["ቢጫ", "yellow"], ["ግራጫ", "grey"], ["ቡኒ", "brown"], ["ውኃ ሰማያዊ", "light blue"]]] ]),
        aloud("A neighbour asks", "Answer aloud, then look.", [ sp("ጌታቸው", "ቤተሰብሽ ደህና ነው?", "Is your family well?", "አዎ፤ ቤተሰቤ ደህና ነው። አመሰግናለሁ።", "Yes, my family is well. Thank you."), sp("ጌታቸው", "ቤትሽ ሩቅ ነው?", "Is your house far?", "አይ፤ ሩቅ አይደለም። ቅርብ ነው።", "No, it is not far. It is near."), sp("ጌታቸው", "ወንድምሽ ተማሪ ነው?", "Is your brother a student?", "አዎ፤ ወንድሜ ተማሪ ነው።", "Yes, my brother is a student.") ]),
        task("Four people in your family", "l03-vocab-p11") ] }
    },
    story: {
      what: "A Saturday at Martha's house: her parents, a surprise, and lunch.",
      episode: { what: "Four short scenes with pictures. Read, listen or both. You don't need every word.", steps: [
        intro("It is Saturday. Martha has invited Shifin home to meet her family, and lunch is nearly ready.", "Shifin met Martha, and then Abebe and Seble. She bought her first Amharic book.", [["ሽፍን", "the guest"], ["ማርታ", "her teacher"], ["ጌታቸው", "Martha's father"], ["አበበ", "a student Shifin already knows"]], "Listen to the endings: ቤታችን, ቤታችሁ, ቤቴ. They say whose it is."),
        scene("Scene 1: The house", 0, 5, "Shifin arrives at the house in Arat Kilo.", "What colour is the house?", mc("What colour are the house and the door?", ["light blue, with a white door", "white, with a blue door", "red, with a black door"], 0, "**ቤታችን ውኃ ሰማያዊ ነው። በሩ ነጭ ነው።**", { word: "ውኃ ሰማያዊ" })),
        scene("Scene 2: Martha's father", 6, 14, "Martha introduces her parents.", "What is the father's work?", mc("What is the father's work?", ["He is a teacher.", "He is a farmer.", "He is a doctor."], 2, "**እኔ ሐኪም ነኝ።** His wife is the teacher.", { word: "ሐኪም" })),
        scene("Scene 3: How old?", 15, 22, "They look at family photographs.", "How old is the grandmother?", mc("How old is the grandmother?", ["fifty", "sixty", "ninety"], 2, "**አያቴ ዘጠና ዓመቷ ነው።**", { word: "አያት" }), [17, "Is it the same Abebe? Guess.", "Yes", "No"]),
        scene("Scene 4: Lunch", 23, 32, "Someone comes in.", "What is for lunch?", mc("What is for lunch?", ["coffee and bread", "injera with wot", "eggs"], 1, "**ምሳችን እንጀራ በወጥ ነው።**", { word: "እንጀራ" })),
        expr() ] },
      comprehension: { what: "Did you follow it?", steps: [
        items("True or false?", null, [ use("l03-story-q3"), use("l03-story-q4"), use("l03-story-q5"), tf("አበበ የማርታ ወንድም ነው።", "Abebe is Martha's brother.", true, "**ማርታ እኅቴ ናት**, he says: Martha is my sister.", { word: "ወንድም" }), tf("የማርታ ትምህርት ቤት ሩቅ ነው።", "Martha's school is far.", false, "**ትምህርት ቤቴ ቅርብ ነው።** It is near.", { word: "ቅርብ" }) ]),
        items("Who said it?", null, [ use("l03-story-q1"), use("l03-story-q2"), who("ሥራዬ ትንሽ ከባድ ነው፤ ግን ጥሩ ነው።", "My work is a little hard, but it is good.", 0, "Shifin talks about her research."), who("ስልክ ቁጥርሽ ስንት ነው?", "What is your telephone number?", 2, "Getachew asks after lunch.") ]),
        match("What belongs together?", "Join the two halves.", [["የማርታ አባት", "ሥልሳ ዓመቱ ነው"], ["የማርታ እናት", "ሃምሳ ዓመቷ ነው"], ["የአበበ ኮት", "ጥቁር ነው"], ["የአበበ ሱሪ", "ጥቁር ሰማያዊ ነው"], ["የሽፍን የቤት ቁጥር", "አሥራ ሁለት ነው"]], "**ዓመቱ** for a man, **ዓመቷ** for a woman."),
        items("Read it again", "Short answers.", [ use("l03-story-q6"), use("l03-story-q7"), use("l03-story-q8") ]),
        task("Put the story in order", "l03-story-q9") ] },
      further: { what: "Ask, give your opinion, and a short note about names.", steps: [
        aloud("You ask the questions", "Ask Martha about her family. Say it aloud, then look.", [ ask("Ask **where her father is**.", "አባትሽ የት ነው?", "Where is your father?"), ask("Ask **how old her mother is**.", "እናትሽ ስንት ዓመቷ ነው?", "How old is your mother?"), ask("Ask **what her brother's name is**.", "የወንድምሽ ስም ማን ነው?", "What is your brother's name?"), ask("Ask **if her school is far**.", "ትምህርት ቤትሽ ሩቅ ነው?", "Is your school far?") ]),
        task("Your opinion", "l03-story-x2"),
        note("Note: nobody has a family name", [["አቶ ጌታቸው፣ ወይዘሮ ማርታ፣ ወይዘሪት ሰብለ", "The second name is the father's own name, so a father and his child have different second names, and marriage changes nothing. Titles go with the first name: Ato Getachew."]], [ mc("You meet an older man called Getachew. What do you call him?", ["ጌታቸው", "አቶ ጌታቸው", "ወይዘሮ ጌታቸው"], 1, "**አቶ** and his own first name.", { word: "አቶ" }), mc("Martha's father is Getachew. What is her second name?", ["ጌታቸው", "አበበ", "ሰብለ"], 0, "**የአባት ስም**: her father's name.", { word: "የአባት ስም" }) ]),
        task("What happens next?", "l03-story-x1") ] }
    },
    grammar: [
      { title: "My, your, his, her", am: "ቤቴ፣ ቤትህ፣ ቤቱ", what: "The owner is an ending on the thing owned.",
        explain: { what: "Watch one house change owners, then see the tables.", steps: [
          tap("Find it in the story", "Tap the line that fits.", [1, 3, 4, 10, 27], [["Martha says **our** house is light blue.", 3, "**ቤ[ታችን]**: our house."], ["Shifin says **your** house (the family's) is big.", 4, "**ቤ[ታችሁ]**: your house, more than one owner."], ["Shifin says **my** family is well.", 10, "**ቤተሰ[ቤ]**: my family."]]),
          anim("One house, many owners", [["s:ቤት", "**house**. It ends in **ት**.", "ቤት"], ["s:ቤ e:ቴ*", "**my house**. The last letter takes the vowel **ie**.", "ቤቴ"], ["s:ቤ e:ትሽ*", "**your house**, to a woman. To a man: **ቤትህ**.", "ቤትሽ"], ["s:ቤ e:ቱ*", "**his house**: the vowel **u**.", "ቤቱ"], ["s:ቤ e:ቷ*", "**her house**: the letter gets a **w**.", "ቤቷ"], ["s:ቤ e:ታችን*", "**our house**.", "ቤታችን"]]),
          table("After a consonant, after a vowel", "Most words are like **ቤት**. Words that end in a vowel, like **ሥራ**, take a small bridge letter.", ["", "ቤት · house", "ሥራ · work", "ልጆች · children"], [["my", "ቤ[ቴ]", "ሥራ[ዬ]", "ልጆ[ቼ]"], ["your, a man", "ቤት[ህ]", "ሥራ[ህ]", "ልጆች[ህ]"], ["your, a woman", "ቤት[ሽ]", "ሥራ[ሽ]", "ልጆች[ሽ]"], ["his", "ቤ[ቱ]", "ሥራ[ው]", "ልጆ[ቹ]"], ["her", "ቤ[ቷ]", "ሥራ[ዋ]", "ልጆ[ቿ]"], ["our", "ቤ[ታችን]", "ሥራ[ችን]", "ልጆ[ቻችን]"], ["your, all", "ቤ[ታችሁ]", "ሥራ[ችሁ]", "ልጆ[ቻችሁ]"], ["their", "ቤ[ታቸው]", "ሥራ[ቸው]", "ልጆ[ቻቸው]"]], { more: "l03-g1", warn: "The ending goes on the thing, not on the person: **ስሙ** is his name, **ስሟ** her name." }),
          items("Listen: whose is it?", null, [ mc("Whose house?", ["mine", "his", "hers"], 2, "**ቤቷ**: her house.", { listen: "ቤቷ" }), mc("Whose work?", ["mine", "yours", "his"], 0, "**ሥራዬ**: my work.", { listen: "ሥራዬ ከባድ ነው።" }), mc("Whose children?", ["mine", "ours", "theirs"], 1, "**ልጆቻችን**: our children.", { listen: "ልጆቻችን ተማሪዎች ናቸው።" }) ]) ] },
        practice: { what: "Choose, change and write.", steps: [
          items("Which form?", null, [ use("l03-g1-1"), use("l03-g1-2"), mc("“Her name”", ["ስሙ", "ስሟ", "ስሜ"], 1, "**ስሟ**: the last letter gets a **w** for her.") ]),
          task("One house, five owners", "l03-g1-3"), task("My country", "l03-g1-5"), task("My sister", "l03-g1-7"), task("From my to her", "l03-g1-8"), task("From my to our", "l03-g1-9"), task("Two neighbours talk", "l03-vocab-p6"), task("Into Amharic", "l03-g1-10") ] },
        communicate: { what: "Describe your own things.", steps: [
          aloud("Whose is it?", "Answer aloud, then look.", [ pic("say-house", "You are **Martha**. Say what colour **your family's** house is.", "ቤታችን ውኃ ሰማያዊ ነው።", "Our house is light blue."), ask("Say that **your work** is good.", "ሥራዬ ጥሩ ነው።", "My work is good."), ask("Tell Abebe that **his sister** is clever.", "እኅትህ ጎበዝ ናት።", "Your sister is clever."), ask("Say that **her house** is in Merkato.", "ቤቷ መርካቶ ነው።", "Her house is in Merkato.") ]),
          task("Four things of yours", "l03-g1-12") ] } },
      { title: "Another way: የኔ, ያንተ, የሷ", am: "የኔ ቤት", what: "A separate word for whose, and “Martha's house”.",
        explain: { what: "See the two ways side by side.", steps: [
          anim("“Of” comes first", [["p:የ* s:ማርታ b:ቤት", "**የ** means “of”, and it stands in front: **Martha's house**.", "የማርታ ቤት"], ["p:የ* s:ኔ b:ቤት", "**የ** and **እኔ** run together: **የኔ**, my.", "የኔ ቤት"], ["p:ያ* s:ንተ b:ቤት", "**የ** and **አንተ** make **ያንተ**, your, to a man.", "ያንተ ቤት"], ["p:የ* s:ሷ b:ቤት", "**የ** and **እሷ** make **የሷ**, her.", "የሷ ቤት"]]),
          table("Two ways, one meaning", "The separate word puts a little more weight on whose it is.", ["", "a word in front", "an ending"], [["my house", "[የኔ] ቤት", "ቤ[ቴ]"], ["your house, a man", "[ያንተ] ቤት", "ቤት[ህ]"], ["your house, a woman", "[ያንቺ] ቤት", "ቤት[ሽ]"], ["his house", "[የሱ] ቤት", "ቤ[ቱ]"], ["her house", "[የሷ] ቤት", "ቤ[ቷ]"], ["our house", "[የኛ] ቤት", "ቤ[ታችን]"], ["their house", "[የነሱ] ቤት", "ቤ[ታቸው]"], ["Martha's house", "[የማርታ] ቤት", "—"]], { more: "l03-g2", warn: "Use one or the other: **የኔ ቤት** or **ቤቴ**." }),
          items("Listen: whose?", null, [ mc("Whose car?", ["his", "hers", "ours"], 1, "**የሷ**: her.", { listen: "የሷ መኪና ቀይ ናት።" }), mc("Whose neighbourhood?", ["ours", "theirs", "mine"], 0, "**የኛ**: our.", { listen: "የኛ ሠፈር መርካቶ ነው።" }), mc("Whose sister?", ["Martha's", "Abebe's", "mine"], 1, "**የአበበ እኅት**: Abebe's sister.", { listen: "የአበበ እኅት አስተማሪ ናት።" }) ]) ] },
        practice: { what: "Go from one way to the other.", steps: [
          items("Which one?", null, [ use("l03-g2-1"), use("l03-g2-2") ]),
          task("Use an ending instead", "l03-g2-3"), task("Use an ending instead", "l03-g2-4"), task("Use an ending instead", "l03-g2-6"), task("Now the other way", "l03-g2-7"), task("Martha's house", "l03-g2-8"),
          match("The same thing twice", "Tap two that mean the same.", [["የኔ እናት", "እናቴ"], ["ያንተ አገር", "አገርህ"], ["የሷ ሱሪ", "ሱሪዋ"], ["የኛ ቤት", "ቤታችን"], ["የሱ ስም", "ስሙ"]], "A word in front, or an ending. Never both.") ] },
        communicate: { what: "Say whose things are whose.", steps: [
          aloud("Mine, not yours", "Say it with የ…, then look.", [ ask("Say that **Martha's house** is beautiful.", "የማርታ ቤት ቆንጆ ነው።", "Martha's house is beautiful."), sp("አበበ", "ያንቺ መኪና ሰማያዊ ናት?", "Is your car blue?", "አይ፤ የኔ መኪና ነጭ ናት።", "No, my car is white."), ask("Ask **if this is his book**.", "ይህ የሱ መጽሐፍ ነው?", "Is this his book?") ]),
          task("Three facts, said twice", "l03-g2-10") ] } },
      { title: "Name, age, address, number", am: "ስም፣ ዕድሜ፣ ቁጥር", what: "Ask about a person, and answer about yourself.",
        explain: { what: "One pattern for all these questions, and two ways to ask an age.", steps: [
          anim("Question and answer", [["s:ስም e:ሽ* c:ማን d:ነው", "**Your name is who?** A name takes **ማን**.", "ስምሽ ማን ነው"], ["s:ስ e:ሜ* c:ሽፍን* d:ነው", "In the answer **your** becomes **my**, and the name stands where **ማን** was.", "ስሜ ሽፍን ነው"], ["s:ቁጥር e:ሽ* c:ስንት* d:ነው", "A number takes **ስንት**, how many.", "ቁጥርሽ ስንት ነው"]]),
          table("What to ask", "The thing, the question word, **ነው**.", ["you want to know", "question", "answer"], [["name", "ስምሽ **ማን** ነው?", "ስሜ ሽፍን ነው።"], ["work", "ሥራሽ **ምንድን** ነው?", "ተመራማሪ ነኝ።"], ["house", "ቤትሽ **የት** ነው?", "ቤቴ ቦሌ ነው።"], ["number", "ስልክ ቁጥርሽ **ስንት** ነው?", "ስልክ ቁጥሬ ዘጠኝ አንድ ሁለት ነው።"], ["age", "ዕድሜሽ **ስንት** ነው?", "ዕድሜዬ ሃያ ነው።"], ["what kind", "መኪናሽ **ምን ዓይነት** ነው?", "መኪናዬ ቀይ ናት።"]], { more: "l03-g3" }),
          still("Another way to say an age", "Use **ዓመት**, year, with the person's ending: “he is twenty his-years”.", [["he is twenty", "ሃያ ዓመ**ቱ** ነው"], ["she is ninety", "ዘጠና ዓመ**ቷ** ነው"], ["how old is he?", "ስንት ዓመ**ቱ** ነው?"], ["how old is she?", "ስንት ዓመ**ቷ** ነው?"]], { from: { am: "አባቴ **ሥልሳ ዓመቱ** ነው። እናቴ **ሃምሳ ዓመቷ** ነው።", en: "My father is sixty. My mother is fifty." }, warn: "The verb is **ነው** here for a woman too, because it is the years that are counted." }),
          items("Listen: what do they want to know?", null, [ mc("What is the question about?", ["your name", "your age", "your address"], 1, "**ዕድሜ** is age.", { listen: "ዕድሜሽ ስንት ነው?", word: "ዕድሜ" }), mc("Who is it about?", ["a man", "a woman"], 1, "**ዓመቷ**: her years.", { listen: "ስንት ዓመቷ ነው?", word: "ዓመት" }), mc("What is the question about?", ["your neighbourhood", "your phone number", "your job"], 0, "**ሠፈር** is neighbourhood.", { listen: "ሠፈርሽ የት ነው?", word: "ሠፈር" }) ]) ] },
        practice: { what: "Pair them up, then ask for yourself.", steps: [
          items("Which question word?", null, [ use("l03-g3-1"), use("l03-g3-2") ]),
          task("Question and answer", "l03-vocab-p5"), task("Your becomes my", "l03-g3-3"), task("Your becomes my", "l03-g3-4"), task("How old are you?", "l03-g3-5"), task("How old is Abebe?", "l03-g3-6"), task("What kind of car?", "l03-g3-7"), task("Into Amharic", "l03-g3-9") ] },
        communicate: { what: "Fill in a form by talking, then interview a classmate.", steps: [
          role("At the school office", "The office needs your details. Say each answer aloud, then type it.", "ሠራተኛ", { a: ["ጤና ይስጥልኝ። ስምሽ ማን ነው?", "Hello. What is your name?", "ስሜ ሽፍን ነው።", "b"], b: ["ሥራሽ ምንድን ነው?", "What is your work?", ["ተመራማሪ ነኝ።", "I am a researcher.", "c"], ["ተማሪ ነኝ።", "I am a student.", "c"]], c: ["ቤትሽ የት ነው?", "Where is your house?", "ቤቴ ቦሌ ነው።", "d"], d: ["የቤት ቁጥርሽ ስንት ነው?", "What is your house number?", "የቤት ቁጥሬ አሥራ ሁለት ነው።", "e"], e: ["ስልክ ቁጥርሽስ?", "And your telephone number?", "ስልክ ቁጥሬ ዘጠኝ አንድ ሁለት ነው።", "f"], f: ["እሺ። አመሰግናለሁ።", "All right. Thank you."] }),
          task("Five questions, five answers", "l03-g3-10") ] } },
      { title: "Colours", am: "ቀለም", what: "Say what colour something is, and ask.",
        explain: { what: "Where the colour goes, and where colour words come from.", steps: [
          anim("Before the noun, or before ነው", [["a:ቀይ* b:መኪና", "**a red car**. The colour comes before the thing.", "ቀይ መኪና"], ["b:መኪናዋ c:ቀይ* d:ናት", "**Her car is red.** The colour comes before the verb.", "መኪናዋ ቀይ ናት"], ["b:መኪናዋ c:ምን_ዓይነት* d:ናት", "The question: **what kind is her car?**", "መኪናዋ ምን ዓይነት ናት"]]),
          still("Colours made from things", "Know the thing, and you know the colour.", [["the sky → blue", "ሰማይ → ሰማያ**ዊ**"], ["gold → golden", "ወርቅ → ወርቃ**ማ**"], ["silver → silver", "ብር → ብር**ማ**"], ["coffee → brown", "ቡና → ቡና**ማ**"]], { warn: "A car is often “she” in this course: **መኪናዋ ቀይ ናት**." }),
          table("Three kinds of blue", "Put a word in front of the colour.", ["", "colour"], [["bright blue", "[ደማቅ] ሰማያዊ"], ["dark blue", "[ጥቁር] ሰማያዊ"], ["light blue", "[ውኃ] ሰማያዊ"]], { more: "l03-g4" }),
          items("Listen: which colour?", null, [ mc("What colour is the coat?", ["black", "white", "yellow"], 0, "**ጥቁር** is black.", { listen: "ኮቴ ጥቁር ነው።", word: "ጥቁር" }), mc("What colour is the country?", ["red", "green", "blue"], 1, "**አረንጓዴ** is green.", { listen: "የነሱ አገር አረንጓዴ ነው።", word: "አረንጓዴ" }), mc("What colour is it?", ["grey", "brown", "pink"], 0, "**ግራጫ** is grey.", { listen: "መኪናዬ ግራጫ ናት።", word: "ግራጫ" }) ]) ] },
        practice: { what: "Match, build and write.", steps: [
          task("The colours", "l03-g4-1"),
          items("Think about the word", null, [ use("l03-g4-2"), use("l03-g4-3") ]),
          task("From the thing to the colour", "l03-g4-4"), task("Her car", "l03-g4-5"), task("Ask about a house", "l03-g4-6"), task("Make it negative", "l03-g4-7"), task("Into Amharic", "l03-g4-8") ] },
        communicate: { what: "Describe what you see.", steps: [
          aloud("What colour is it?", "Say it aloud, then look.", [ pic("say-coat", "**Abebe's coat** and **his trousers**.", "ኮቱ ጥቁር ነው። ሱሪው ጥቁር ሰማያዊ ነው።", "His coat is black. His trousers are dark blue."), pic("say-house", "**The door** of the house.", "በሩ ነጭ ነው።", "The door is white."), ask("Ask a man **what colour his house is**.", "የቤትህ ቀለም ምን ዓይነት ነው?", "What colour is your house?") ]),
          task("Four things around you", "l03-g4-9") ] } }
    ],
    together: {
      what: "Use the whole lesson: show family photographs, write about your home, then review.",
      speaking: { title: "Speaking: family photographs", what: "Answer questions about a photo, then present your own family.", steps: [
        role("Whose photo is this?", "Martha looks at a photograph on your phone. Say each answer aloud, then choose or type it.", "ማርታ", { a: ["ይህ ማን ነው?", "Who is this?", ["ይህ አባቴ ነው።", "This is my father.", "b"], ["ይህ አያቴ ነው።", "This is my grandfather.", "b"]], b: ["ስሙ ማን ነው?", "What is his name?", "ስሙ አለሙ ነው።", "c"], c: ["ስንት ዓመቱ ነው?", "How old is he?", "ሥልሳ ዓመቱ ነው።", "d"], d: ["ሥራው ምንድን ነው?", "What is his work?", ["ሐኪም ነው።", "He is a doctor.", "e"], ["ገበሬ ነው።", "He is a farmer.", "e"]], e: ["መኪናው ቆንጆ ናት! ምን ዓይነት ናት?", "His car is beautiful! What kind is it?", "መኪናው ቀይ ናት።", "f"], f: ["በጣም ጥሩ! ቤተሰብሽ ቆንጆ ነው።", "Very good! Your family is beautiful."] }),
        write("Present three people", "Choose three people in your family. Say who it is, the name, the job, the age, and one more thing. Save it, record it, then try once without reading.", "ይህ አያቴ ነው። ስሙ ጌታቸው ነው። ዘጠና ዓመቱ ነው። ቤቱ መርካቶ ነው።\nይቺ እኅቴ ናት። ስሟ ሰብለ ነው። ሐኪም ናት። መኪናዋ ነጭ ናት።\nይህ ወንድሜ ነው። ተማሪ ነው። ሃያ ዓመቱ ነው።", "This is my grandfather. His name is Getachew. He is ninety. His house is in Merkato. This is my sister. Her name is Seble. She is a doctor. Her car is white. This is my brother. He is a student. He is twenty.", ["Three people, each with ይህ or ይቺ.", "ስሙ and ዓመቱ for a man, ስሟ and ዓመቷ for a woman.", "A job for each person.", "One colour or one place."], { rows: 7, modelAfter: true, plan: ["**Who is it?** ይህ … ነው / ይቺ … ናት", "**Name.** ስሙ … / ስሟ …", "**Job.** … ነው / ናት", "**Age.** … ዓመቱ / ዓመቷ ነው", "**One more thing:** a house, a car, a colour."] }) ] },
      writing: { title: "Writing: a letter about your home", what: "Describe where you live, from a plan.", steps: [
        write("A letter about your home", "Write to your Amharic teacher and describe your home: where it is, its colour, near or far, and who lives there. Six to eight sentences.", "ጤና ይስጥልኝ ወይዘሮ ማርታ።\nቤቴ ዴንቨር ኮሎራዶ ነው።\nቤቴ ውኃ ሰማያዊ ነው። በሩ ነጭ ነው።\nሥራዬ ቅርብ ነው፤ ሩቅ አይደለም።\nባለቤቴ እና ልጆቼ በቤቴ ናቸው። ልጆቼ ሁለት ናቸው።\nሠፈሬ በጣም ቆንጆ ነው።\nይኸው ነው። አመሰግናለሁ።", "Hello, Weyzero Martha. My house is in Denver, Colorado. My house is light blue. The door is white. My work is near; it is not far. My spouse and my children are in my house. I have two children. My neighbourhood is very beautiful. That is all. Thank you.", ["A greeting with a title.", "Where the house is, and its colour.", "ቅርብ or ሩቅ.", "Who lives there, with possessive endings.", "A close: ይኸው ነው። አመሰግናለሁ።"], { rows: 8, modelAfter: true, plan: ["**Greeting** and title. ጤና ይስጥልኝ …", "**Where.** ቤቴ … ነው", "**Colour.** ቤቴ … ነው። በሩ … ነው", "**Near or far** from your work. ቅርብ, ሩቅ", "**Who lives there.** … በቤቴ ናቸው", "**Close.** ይኸው ነው።"], links: [["እና", "and"], ["ግን", "but"], ["በጣም", "very"], ["ትንሽ", "a little"]] }) ] }
    }
  });
})();
