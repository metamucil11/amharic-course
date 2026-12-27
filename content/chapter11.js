/* Lesson 11 in four sections. Uses the words, story and grammar of lesson11.js; helpers are in chapter-kit.js. */
(function () {
  const Kit = window.Kit, { mc, tf, tfl, ty, odd, sp, ask, pic, items, order, match, gap, tap, anim, still, table, build, aloud, frame, write, scene, note, use, task, role, intro, expr } = Kit;
  const who = Kit.who(["ሽፍን", "ማርታ", "ጌታቸው", "ራድዮ"]);
  Kit.chapter({
    lesson: 11, parts: ["የው", "ያት", "የምው", "ሚመጣ", "ማይመጣ", "እንደተ"], title: "News and an argument", goal: "Follow the news, report what somebody said, describe people and things with a whole clause, and argue politely.",
    short: { "አለ": "to say", "ብሎ": "saying, he", "ገለጸ": "to explain, state", "ዘገበ": "to report", "አስታወቀ": "to announce", "ተወያየ": "to discuss", "ተከራከረ": "to argue, debate", "ተዋሕዶ": "the Ethiopian Orthodox church", "ጥምቀት": "Timkat, Epiphany", "መስቀል": "Meskel; a cross", "ነጃሺ": "Negash, an early mosque", "አክሱም": "Aksum, the old kingdom", "እንደ": "that; like", "ነገር ግን": "however", "በተጨማሪ": "in addition", "ምንም እንኳን": "although", "እንደሚባለው": "as they say", "ሕዝብ": "the people" },
    vocabulary: {
      decks: [
        { title: "the news", decks: [
          ["media", "Radio and newspaper", "ዜና", "ራድዮ", "ቴሌቪዥን", "ጋዜጣ", "ጋዜጠኛ", "ዘገባ", "ጽሑፍ", "ገጽ"],
          ["state", "Country and politics", "ሀገር", "ሕዝብ", "መንግሥት", "ጠቅላይ ሚኒስትር", "ፕሬዚዳንት", "ምርጫ", "ሕግ", "ፖለቲካ", "ስብሰባ", "ስምምነት", "ጦርነት", "ነጻነት"] ] },
        { title: "talking it over", decks: [
          ["say", "To say and to think", "አለ", "ብሎ", "ተናገረ", "ገለጸ", "ዘገበ", "አስታወቀ", "ተመለከተ", "አመነ", "ማለት"],
          ["argue", "An argument", "ክርክር", "ውይይት", "ተከራከረ", "ተወያየ", "ተስማማ", "ደገፈ", "ተቃወመ", "መረጠ"],
          ["view", "True or false?", "እውነት", "ውሸት", "ትክክል", "ሐሳብ", "አስተያየት", "ማስረጃ", "ችግር", "መፍትሔ", "ውጤት", "አስፈላጊ"] ] },
        { title: "faith", decks: [
          ["people", "People and places", "ሃይማኖት", "ክርስቲያን", "ሙስሊም", "ኦርቶዶክስ", "ተዋሕዶ", "ቄስ", "መስጊድ", "አክሱም", "ነጃሺ"],
          ["feast", "Prayer and feasts", "ጸሎት", "ጾም", "ረመዳን", "ጥምቀት", "መስቀል"] ] },
        { title: "joining and reporting", decks: [
          ["link", "However, as they say", "እንደ", "ነገር ግን", "በተጨማሪ", "ምንም እንኳን", "እንደሚባለው", "ተባለ", "ተከፈተ", "ተሠራ", "ተጻፈ"] ] }
      ],
      practice: { what: "From the headline to your opinion.", steps: [
        items("The word that doesn't belong", "Three go together. Tap the one that doesn't.", [ use("l11-vocab-p1"), use("l11-vocab-p2"), use("l11-vocab-p3"), odd(["ቄስ", "መስጊድ", "ጸሎት", "ገጽ"], 3, "**ገጽ** is a page. The others belong to faith.", "ገጽ") ]),
        task("Country and politics", "l11-vocab-p4"),
        task("Newspaper words", "l11-vocab-p5"),
        items("Listen to the radio", "What is the news about?", [ mc("What was it about?", ["an election", "a war", "a feast"], 0, "**ምርጫው**: the election.", { listen: "ምርጫው ነገ ነው።", word: "ምርጫ" }), mc("What was opened?", ["a mosque", "a school", "an office"], 1, "**አዲስ ትምህርት ቤት**: a new school.", { listen: "አዲስ ትምህርት ቤት ተከፈተ።", word: "ተከፈተ" }), mc("Does the speaker believe it?", ["yes", "no, there is no proof"], 1, "**ማስረጃ የለም**: there is no evidence.", { listen: "ማስረጃ የለም።", word: "ማስረጃ" }) ]),
        gap("Finish the paragraph", "An article in the paper. Two words in the box are extra.", "ጠዋት ___ አነበብኩ። በመጀመሪያው ___ ላይ ረጅም ጽሑፍ አለ። ስለ ___ ነው፤ ሕዝቡ መረጠ። ማርታ “ውሸት ነው” አለች፤ ግን ጌታቸው ___ አሳያት። ስለዚህ ማርታ ___።", [
          ["ጋዜጣ", "1", "You read a newspaper: **ጋዜጣ**.", "You read it in the morning."], ["ገጽ", "2", "On the first page: **ገጽ**.", "A part of a newspaper."], ["ምርጫ", "3", "The people choose: it is about the **election**.", "What do people vote in?"], ["ማስረጃ", "4", "He showed her **evidence**.", "It makes a thing sure."], ["ተስማማች", "5", "**ተስማማች**: she agreed.", "How does the argument end?"] ],
          ["ጾም", "ተቃወመች"], null, "In the morning I read the newspaper. On the first page there is a long article. It is about the election; the people voted. Martha said, “It's a lie”, but Getachew showed her evidence. So Martha agreed.", "ሽፍን"),
        task("The people, the law, the war", "l11-vocab-p7"),
        task("The morning news", "l11-vocab-p6"),
        task("Getachew asks about the news", "l11-vocab-c1") ] },
      yourturn: { what: "You and the news.", steps: [
        frame("How I follow the news", "Choose what is true for you, or type your own.", "ጠዋት **ራድዮ** አዳምጣለሁ። **ጋዜጣ** አነብባለሁ። ዛሬ ስለ **ምርጫው** ተናገሩ። ዜናው **እውነት** ይመስላል።", "In the morning I listen to the radio. I read a newspaper. Today they talked about the election. The news seems true.", [
          ["ጠዋት {1} አዳምጣለሁ።", "In the morning I listen to …", ["what", ["ራድዮ", "the radio"], ["ዜና", "the news"], ["ሙዚቃ", "music"]]],
          ["{1} አነብባለሁ።", "I read …", ["what", ["ጋዜጣ", "a newspaper"], ["መጽሐፍ", "a book"], ["ረጅም ጽሑፍ", "a long article"]]],
          ["ዛሬ ስለ {1} ተናገሩ።", "Today they talked about …", ["topic", ["ምርጫው", "the election"], ["ፖለቲካ", "politics"], ["ስፖርት", "sport"], ["ዝናብ", "rain"]]],
          ["ዜናው {1} ይመስላል።", "The news seems …", ["opinion", ["እውነት", "true"], ["ውሸት", "false"], ["አስፈላጊ", "important"]]] ]),
        aloud("What do you think?", "Answer aloud, then look.", [ sp("ጌታቸው", "ዛሬ ዜና አዳመጥሽ?", "Did you listen to the news today?", "አዎ፤ ራድዮ አዳመጥኩ።", "Yes, I listened to the radio."), sp("ጌታቸው", "ስለ ምን ተናገሩ?", "What did they talk about?", "ስለ ምርጫው ተናገሩ።", "They talked about the election."), sp("ጌታቸው", "እውነት ነው?", "Is it true?", "አላውቅም። ማስረጃ የለም።", "I don't know. There is no evidence.") ]),
        task("Your own bulletin", "l11-vocab-c2") ] }
    },
    story: {
      what: "The radio reports, Getachew believes, Martha doubts, and the coffee goes cold.",
      episode: { what: "Five short scenes with pictures. Read, listen or both. You don't need every word.", steps: [
        intro("Sunday morning at Ato Getachew's house. The radio is on, and the coffee is hot.", "Shifin celebrated a year in Addis Ababa with her friends.", [["ጌታቸው", "reads two newspapers a day"], ["ማርታ", "wants to see proof"], ["ሽፍን", "asks about the words"]], "News likes the form with ተ: ተፈረመ it was signed, ተከፈተ it was opened. Who did it? It doesn't say."),
        scene("Scene 1: Here is the news", 0, 7, "The radio speaks.", "When is the election?", mc("When will the election be?", ["today", "within three months", "in three years"], 1, "**በሦስት ወር ውስጥ።**", { word: "ምርጫ" })),
        scene("Scene 2: I don't believe it", 8, 16, "Martha has doubts.", "What does Martha miss?", mc("What does Martha miss?", ["the truth", "evidence", "her umbrella"], 1, "**ማስረጃ የለም ነው ያልኩት።**", { word: "ማስረጃ" }), [13, "Does Shifin understand “within three months”?", "Yes", "No"]),
        scene("Scene 3: The first page", 17, 25, "Getachew holds up his newspaper.", "What does Martha say at the end?", mc("What does Martha say after she has read it?", ["You are right.", "It is a lie.", "I don't understand."], 0, "**እሺ አባዬ፤ ትክክል ነህ።**", { word: "ትክክል" })),
        scene("Scene 4: Who did it?", 26, 40, "Shifin has noticed something.", "What does ተፈረመ not tell us?", mc("What does **ተፈረመ** not tell us?", ["when", "who signed it", "what was signed"], 1, "**ማን እንደፈረመ አይነግረንም።**", { word: "ጋዜጠኛ" })),
        scene("Scene 5: Coffee is always true", 41, 49, "The sports news begins.", "What do they all agree on?", mc("What do they all agree on?", ["politics", "coffee", "the newspaper"], 1, "**ቡና ሁልጊዜ እውነት ነው።**", { word: "ተስማማ" })),
        expr() ] },
      comprehension: { what: "Did you follow it?", steps: [
        items("True or false?", null, [ use("l11-story-q3"), use("l11-story-q4"), use("l11-story-q5"), tf("ዛሬ ከሰዓት በኋላ ዝናብ ይኖራል።", "There will be rain this afternoon.", true, "That is the weather on the radio."), tf("ጌታቸው ስለ ስፖርት ይከራከራል።", "Getachew argues about sport.", false, "About politics he argues. About sport he says **ዝም በሉ!**") ]),
        items("Who said it?", null, [ use("l11-story-q1"), use("l11-story-q2"), who("በተጨማሪ አዲስ ሕግ እንደተጻፈ ገለጸ።", "In addition he stated that a new law has been written.", 3, "That is how a news report sounds.", { word: "በተጨማሪ" }), who("ሁሉም ጋዜጣ አንድ አይደለም።", "Not all newspapers are the same.", 2, "Getachew, with his newspaper in his hand.") ]),
        match("What belongs together?", "Join the two halves.", [["ጌታቸው", "ራድዮ ከፈተ"], ["ስምምነቱ", "ባለፈው ሳምንት ተፈረመ"], ["አዲስ ትምህርት ቤት", "በቦሌ ተከፈተ"], ["ማርታ", "ጽሑፉን አነበበች"], ["ቡናው", "ቀዘቀዘ"]], "Two of these verbs hide the person who did it: **ተ**ፈረመ and **ተ**ከፈተ."),
        items("Read it again", "Short answers.", [ use("l11-story-q6"), use("l11-story-q7"), use("l11-story-q8") ]),
        task("Put the morning in order", "l11-story-q9") ] },
      further: { what: "Ask, give your opinion, and a short note about faith.", steps: [
        aloud("You ask the questions", "Somebody tells you big news. Ask aloud, then look.", [ ask("Ask **what it means**.", "ምን ማለት ነው?", "What does it mean?"), ask("Ask **what he wrote**.", "ምን ብሎ ጻፈ?", "What did he write?"), ask("Ask **what the prime minister said**.", "ጠቅላይ ሚኒስትሩ ምን አለ?", "What did the prime minister say?"), ask("Ask **if there is evidence**.", "ማስረጃ አለ?", "Is there evidence?") ]),
        task("Your opinion", "l11-story-x2"),
        note("Note: church and mosque", [["ክርስቲያን እና ሙስሊም", "Orthodox Christians and Muslims are the two largest groups, and in most towns a church and a mosque stand not far apart. Negash, in the north, is remembered as the place where a king of Aksum gave early Muslims a safe home."]], [ mc("Where do Muslims pray together?", ["መስጊድ", "ገጽ", "ስብሰባ"], 0, "**መስጊድ** is a mosque.", { word: "መስጊድ" }), mc("What do **ረመዳን** and **ጾም** have in common?", ["fasting", "voting", "dancing"], 0, "**ጾም** is a fast, and Ramadan is a month of fasting.", { word: "ረመዳን" }) ]),
        task("The morning after", "l11-story-x1") ] }
    },
    grammar: [
      { title: "The man who works here", am: "የሚሠራ ሰው", what: "“Who” and “that” are a front on the verb, and the clause comes first.",
        explain: { what: "Put **የ** on the verb and the whole thing before the noun.", steps: [
          tap("Find it in the story", "Tap the line that fits.", [6, 14, 15, 18, 42], [["the school **that was built** in Bole", 6, "በቦሌ **[የ]ተሠራው** አዲስ ትምህርት ቤት"], ["nobody **who believes** it", 14, "**[የሚ]ያምን** ሰው የለም።"], ["everything **that is written** in the newspaper", 15, "በጋዜጣ ላይ **[የ]ተጻፈው** ሁሉ"], ["the journalist **who wrote** it", 18, "**[የ]ጻፈው** ጋዜጠኛ"]]),
          anim("Who works, who worked", [["a:ሰው s:ይሠራል", "**A man works.**", "ሰው ይሠራል"], ["p:የሚ* s:ሠራ a:ሰው*", "**a man who works**. The clause stands before the man.", "የሚሠራ ሰው"], ["p:የ* s:ሠራ a:ሰው", "**a man who worked**: only **የ**.", "የሠራ ሰው"], ["p:የማይ* s:ሠራ a:ሰው", "**a man who doesn't work**.", "የማይሠራ ሰው"], ["b:ትላንት* p:የ s:መጣ e:ው* a:ሰው", "Everything goes in front: **the man who came yesterday**.", "ትላንት የመጣው ሰው"]]),
          table("The fronts", "Read it from the back: the noun first, then the clause.", ["", "", "example"], [["who works, will work", "[የሚ]…", "**የሚ**ሠራ ሰው"], ["who worked", "[የ]…", "**የ**ሠራ ሰው"], ["who doesn't work", "[የማይ]…", "**የማይ**ሠራ ሰው"], ["the one who came", "[የ]…[ው]", "**የ**መጣ**ው** ሰው"], ["that I read", "[ያ]…[ት]", "**ያ**ነበብኩ**ት** ጽሑፍ"], ["that I love", "[የም]…[ው]", "**የም**ወደ**ው** መጽሐፍ"]], { more: "l11-g1" }),
          items("Listen: which man?", null, [ mc("Which man?", ["who works", "who doesn't work"], 0, "**የሚሠራ**: who works.", { listen: "የሚሠራ ሰው" }), mc("Which man?", ["who came yesterday", "who is coming tomorrow"], 0, "**የመጣው**: who came.", { listen: "ትላንት የመጣው ሰው" }), mc("Which article?", ["that I wrote", "that I read"], 1, "**ያነበብኩት**: that I read.", { listen: "ያነበብኩት ጽሑፍ", word: "ጽሑፍ" }) ]) ] },
        practice: { what: "Choose the front, then join two sentences.", steps: [
          items("Which one?", null, [ use("l11-g1-1"), use("l11-g1-2"), use("l11-g1-3") ]),
          task("Works, worked, doesn't work", "l11-g1-4"), task("Join them", "l11-g1-5"), task("Join them", "l11-g1-6"), task("The journalist who wrote it", "l11-g1-7"), task("Into English", "l11-g1-8") ] },
        communicate: { what: "Say exactly who or what you mean.", steps: [
          aloud("Which one?", "Say it aloud, then look.", [ ask("**The article that you read** is long.", "ያነበብኩት ጽሑፍ ረጅም ነው።", "The article I read is long."), ask("**The man who came yesterday** is a journalist.", "ትላንት የመጣው ሰው ጋዜጠኛ ነው።", "The man who came yesterday is a journalist."), ask("**There is nobody** who believes it.", "የሚያምን ሰው የለም።", "There is nobody who believes it.") ]),
          task("Five people and things", "l11-g1-9") ] } },
      { title: "It was signed", am: "ተፈረመ", what: "A **ተ** in front, and the person who did it disappears.",
        explain: { what: "Watch the doer go away.", steps: [
          anim("Who wrote it?", [["a:ጋዜጠኛው b:ጽሑፉን s:ጻፈ", "**The journalist wrote the article.**", "ጋዜጠኛው ጽሑፉን ጻፈ"], ["b:ጽሑፉ* p:ተ* s:ጻፈ", "**The article was written.** The journalist is gone, and so is **ን**.", "ጽሑፉ ተጻፈ"], ["b:ጽሑፉ p:አል* p:ተ s:ጻፈ z:ም*", "**The article was not written.**", "ጽሑፉ አልተጻፈም"]]),
          table("Done by somebody", "The same verb, with and without the doer.", ["", "he …", "it was …"], [["write", "ጻፈ", "[ተ]ጻፈ"], ["open", "ከፈተ", "[ተ]ከፈተ"], ["build, make", "ሠራ", "[ተ]ሠራ"], ["choose, elect", "መረጠ", "[ተ]መረጠ"], ["do, hold", "አደረገ", "[ተ]ደረገ"], ["say", "አለ", "[ተ]ባለ"]], { more: "l11-g2" }),
          still("With each other", "The same **ተ** also means that two people do it together.", [["they discussed", "**ተ**ወያዩ"], ["they argued", "**ተ**ከራከሩ"], ["they agreed", "**ተ**ስማሙ"]], { from: { am: "“**ተፈረመ**” ማለት ማን እንደፈረመ አይነግረንም።", en: "“It was signed” does not tell us who signed it." } }),
          items("Listen: do we know who?", null, [ mc("Do we know who wrote it?", ["yes", "no"], 1, "**ተጻፈ**: it was written.", { listen: "አዲስ ሕግ ተጻፈ።", word: "ተጻፈ" }), mc("Do we know who wrote it?", ["yes", "no"], 0, "**ጋዜጠኛው**: the journalist.", { listen: "ጋዜጠኛው ጽሑፉን ጻፈ።", word: "ጋዜጠኛ" }), mc("What did they do?", ["They agreed.", "They argued."], 0, "**ተስማሙ**: they agreed.", { listen: "ተስማሙ።", word: "ተስማማ" }) ]) ] },
        practice: { what: "Make the doer disappear.", steps: [
          items("Think about it", null, [ use("l11-g2-1"), use("l11-g2-2"), use("l11-g2-3") ]),
          task("It was …", "l11-g2-4"), task("The article", "l11-g2-5"), task("The prime minister", "l11-g2-6"), task("The school", "l11-g2-7"), task("Much was said", "l11-g2-8") ] },
        communicate: { what: "Give the headlines.", steps: [
          aloud("Headlines", "Say each one aloud, then look.", [ ask("**A new school** was opened.", "አዲስ ትምህርት ቤት ተከፈተ።", "A new school was opened."), ask("**A meeting** was held.", "ስብሰባ ተደረገ።", "A meeting was held."), ask("**Much** was said, but there is no evidence.", "ብዙ ተባለ፤ ግን ማስረጃ የለም።", "Much was said, but there is no evidence.") ]),
          task("News from your town", "l11-g2-9") ] } },
      { title: "He said that …", am: "ብሎ፣ እንደሚመጣ", what: "Two ways to pass on what somebody said.",
        explain: { what: "Repeat the words, or report them.", steps: [
          anim("Two ways", [["a:“እመጣለሁ”", "His own words: “**I will come**.”", "እመጣለሁ"], ["a:“እመጣለሁ” b:ብሎ* s:ተናገረ", "Repeat them and add **ብሎ**, saying: **He said, “I will come.”** For a woman: **ብላ**.", "እመጣለሁ ብሎ ተናገረ"], ["p:እንደ* a:ሚመጣ s:ተናገረ", "Or report it: **He said that he would come.**", "እንደሚመጣ ተናገረ"], ["p:እንደ a:መጣ* s:ተናገረ", "**He said that he had come.**", "እንደመጣ ተናገረ"], ["p:እንደ a:ማይመጣ* s:ተናገረ", "**He said that he would not come.**", "እንደማይመጣ ተናገረ"]]),
          table("Repeat or report", "In conversation you repeat. The newspaper reports.", ["", "", "example"], [["he said: “…”", "“…” [ብሎ]", "“እመጣለሁ” **ብሎ** ተናገረ።"], ["she said: “…”", "“…” [ብላ]", "“አልመጣም” **ብላ** አለች።"], ["that he will come", "[እንደሚ]…", "**እንደሚ**መጣ ተናገረ።"], ["that he came", "[እንደ]…", "**እንደ**መጣ ተናገረ።"], ["that it was signed", "[እንደተ]…", "**እንደተ**ፈረመ ጽፏል።"], ["as they say", "[እንደሚባለው]", "**እንደሚባለው** ምርጫው ይራዘማል።"]], { more: "l11-g3", warn: "English moves the time back: he **would** come. Amharic keeps it: እንደ**ሚመጣ**, that he comes." }),
          items("Listen: what did they say?", null, [ mc("What did he say?", ["that he will come", "that he has come", "that he won't come"], 0, "**እንደሚመጣ**: that he will come.", { listen: "እንደሚመጣ ተናገረ።", word: "ተናገረ" }), mc("Who said it?", ["a man", "a woman"], 1, "**ብላ**: saying, she.", { listen: "እመጣለሁ ብላ ተናገረች።" }) ]) ] },
        practice: { what: "From repeating to reporting, and back.", steps: [
          items("Which one?", null, [ use("l11-g3-1"), use("l11-g3-2"), use("l11-g3-3"), use("l11-g3-4") ]),
          task("That he will, that he did", "l11-g3-5"), task("The newspaper way", "l11-g3-6"), task("The everyday way", "l11-g3-7"), task("She announced", "l11-g3-8") ] },
        communicate: { what: "Pass it on.", steps: [
          aloud("What did they say?", "Tell somebody else. Say it aloud, then look.", [ sp("ማርታ", "እመጣለሁ።", "I will come.", "ማርታ እንደምትመጣ ተናገረች።", "Martha said that she would come."), sp("አበበ", "እመጣለሁ።", "I will come.", "አበበ “እመጣለሁ” ብሎ ተናገረ።", "Abebe said, “I will come.”"), ask("**The newspaper** reported that the agreement was signed.", "ጋዜጣው ስምምነቱ እንደተፈረመ ዘገበ።", "The newspaper reported that the agreement was signed.") ]),
          task("Six things people told you", "l11-g3-9") ] } },
      { title: "However, although, as they say", am: "ነገር ግን", what: "Words that hold an argument together.",
        explain: { what: "Learn them by what they do.", steps: [
          table("What does it do?", "Most of them open the sentence.", ["", "", "example"], [["turns against it", "[ነገር ግን]", "**ነገር ግን** ማስረጃ የለም።"], ["adds a point", "[በተጨማሪ]", "**በተጨማሪ** አዲስ ሕግ ተጻፈ።"], ["gives in a little", "[ምንም እንኳን] … [ም]", "**ምንም እንኳን** ዘገባው ረጅም ቢሆን**ም** አነበብኩት።"], ["says it carefully", "[እንደሚባለው]", "**እንደሚባለው** ምርጫው ይራዘማል።"], ["draws the conclusion", "[ስለዚህ]", "**ስለዚህ** አምናለሁ።"]], { more: "l11-g4" }),
          items("Listen: what comes next?", null, [ mc("What will the speaker do after this word?", ["turn against it", "add a point", "finish"], 0, "**ነገር ግን**: however.", { listen: "ነገር ግን", word: "ነገር ግን" }), mc("What will the speaker do after this word?", ["turn against it", "add a point", "finish"], 1, "**በተጨማሪ**: in addition.", { listen: "በተጨማሪ", word: "በተጨማሪ" }) ]) ] },
        practice: { what: "Put them in the right place.", steps: [
          items("Which one?", null, [ use("l11-g4-1"), use("l11-g4-2"), use("l11-g4-3") ]),
          task("However, in addition, as they say", "l11-g4-4"), task("Although it was long", "l11-g4-5") ] },
        communicate: { what: "Argue, politely.", steps: [
          role("Is it true?", "Getachew believes his newspaper. You are not sure. Say each answer aloud, then choose or type it.", "ጌታቸው", { a: ["ሽፍን! ጋዜጣው ስምምነቱ እንደተፈረመ ዘገበ።", "Shifin! The newspaper reported that the agreement was signed.", ["ጥሩ ነው። ነገር ግን ማስረጃ አለ?", "That is good. However, is there evidence?", "b"], ["ማን እንደፈረመ ጽፏል?", "Did it say who signed it?", "b"]], b: ["የጻፈው ጋዜጠኛ ጥሩ ሰው ነው።", "The journalist who wrote it is a good man.", "ምን ብሎ ጻፈ?", "c"], c: ["ስሙ እዚህ ላይ ተጽፏል። አንብቢ።", "The name is written here. Read it.", ["እሺ፤ ትክክል ነዎት።", "All right, you are right.", "d"], ["ምንም እንኳን ረጅም ቢሆንም አነባለሁ።", "Although it is long, I will read it.", "d"]], d: ["በጣም ጥሩ። አሁን ተስማማን!", "Very good. Now we agree!"] }),
          task("An argument in four sentences", "l11-g4-6") ] } },
      { title: "He had it written", am: "አስጻፈ", what: "Put **አ** or **አስ** in front, and somebody makes it happen.",
        explain: { what: "The opposite of **ተ**: one more person, not one less.", steps: [
          anim("One less, one more", [["p:ተ* s:ጻፈ", "**it was written**: no person at all.", "ተጻፈ"], ["s:ጻፈ", "**he wrote it**: one person.", "ጻፈ"], ["p:አስ* s:ጻፈ", "**he had it written**: somebody makes somebody write.", "አስጻፈ"]]),
          table("Make it happen", "Learn each one as a word of its own.", ["", "it happens", "somebody makes it happen"], [["boil", "ፈላ", "[አ]ፈላ"], ["go out", "ወጣ", "[አ]ወጣ · he took it out"], ["go off", "ጠፋ", "[አ]ጠፋ · he switched it off"], ["see", "አየ", "[አሳ]የ · he showed it"], ["come", "መጣ", "[አስ]መጣ · he had it brought"], ["write", "ጻፈ", "[አስ]ጻፈ · he had it written"]], { more: "l11-g5" }),
          items("Listen", null, [ mc("What did she do?", ["She drank coffee.", "She made coffee.", "She bought coffee."], 1, "**አፈላች**: she made it boil.", { listen: "ቡና አፈላች።" }), mc("What did he do to the letter?", ["He wrote it himself.", "He had it written."], 1, "**አስጻፈ**: he had it written.", { listen: "ደብዳቤውን አስጻፈ።" }) ]) ] },
        practice: { what: "Find the person behind it.", steps: [
          items("Which one?", null, [ use("l11-g5-1"), use("l11-g5-2"), use("l11-g5-3") ]),
          task("Boil, go out, write", "l11-g5-4"), task("One more person", "l11-g5-5"), task("Six forms, six meanings", "l11-g5-6"), task("Into English", "l11-g5-7") ] },
        communicate: { what: "Say who made it happen.", steps: [
          aloud("At home", "Say it aloud, then look.", [ ask("**Martha made coffee.**", "ማርታ ቡና አፈላች።", "Martha made coffee."), ask("**You switched off the light.**", "መብራቱን አጠፋሁ።", "I switched off the light."), ask("**He showed you the book.**", "መጽሐፉን አሳየኝ።", "He showed me the book.") ]),
          task("Four sentences", "l11-g5-8") ] } }
    ],
    together: {
      what: "Use the whole lesson: discuss the news, write to a newspaper, then review.",
      speaking: { title: "Speaking: what's in the news?", what: "A talk over coffee, then your own report.", steps: [
        role("News over coffee", "Martha missed the news this morning. Tell her. Say each answer aloud, then choose or type it.", "ማርታ", { a: ["ሽፍን፣ ራድዮው ምን አለ?", "Shifin, what did the radio say?", ["ምርጫው በሦስት ወር ውስጥ እንደሚሆን ተናገሩ።", "They said that the election will be within three months.", "b"], ["አዲስ ትምህርት ቤት በቦሌ ተከፈተ።", "A new school was opened in Bole.", "b"]], b: ["እውነት ነው?", "Is it true?", ["አዎ፤ በጋዜጣ ላይም ተጽፏል።", "Yes, it is written in the newspaper too.", "c"], ["እንደሚባለው እውነት ነው።", "As they say, it is true.", "c"]], c: ["ማን ተናገረ?", "Who said it?", "ጠቅላይ ሚኒስትሩ ተናገረ።", "d"], d: ["ሐሳብሽ ምንድን ነው?", "What is your opinion?", "ጥሩ ነው። ነገር ግን ማስረጃ የለም።", "e"], e: ["እኔም እስማማለሁ። አሁን ስለ ቡና እንነጋገር!", "I agree. Now let's talk about coffee!"] }),
        write("My news report", "Report one piece of news: what was done, who said what, and what you think of it. Save it, record it, then try once without reading.", "ትላንት በአዲስ አበባ ትልቅ ስብሰባ ተደረገ።\nጠቅላይ ሚኒስትሩ አዲስ ሕግ እንደተጻፈ ተናገረ።\nበተጨማሪ ምርጫው በሦስት ወር ውስጥ እንደሚሆን አስታወቀ።\nነገር ግን ጋዜጣው ሌላ ነገር ዘገበ።\nስለዚህ እውነት እንደሆነ አላውቅም።", "Yesterday a large meeting was held in Addis Ababa. The prime minister said that a new law had been written. In addition he announced that the election will be within three months. However, the newspaper reported something else. So I don't know if it is true.", ["One verb with ተ.", "Two reports with እንደ.", "One of ነገር ግን, በተጨማሪ, ስለዚህ.", "My own opinion at the end."], { rows: 7, modelAfter: true, plan: ["**What happened.** … ተደረገ / ተከፈተ", "**Who said what.** እንደ… ተናገረ", "**One more point.** በተጨማሪ …", "**But.** ነገር ግን …", "**My opinion.** ስለዚህ …"] }) ] },
      writing: { title: "Writing: dear editor", what: "Answer an article, from a plan.", steps: [
        write("A letter to a newspaper", "You read an article and you are not convinced. Say which article, what it reported, what is missing, and what you think. Six to eight sentences.", "ውድ አዘጋጅ፣\nባለፈው ሳምንት በመጀመሪያው ገጽ ላይ የተጻፈውን ጽሑፍ አነበብኩ።\nጋዜጠኛው ስምምነቱ እንደተፈረመ ዘገበ።\nግን ማን እንደፈረመው አልተጻፈም።\nምንም እንኳን ዘገባው ረጅም ቢሆንም ማስረጃ የለውም።\nስለዚህ ሌላ ዘገባ እጠብቃለሁ።\nበአክብሮት፣ ሽፍን", "Dear editor, Last week I read the article written on the first page. The journalist reported that the agreement had been signed. But who signed it was not written. Although the report was long, it has no evidence. Therefore I am waiting for another report. Respectfully, Shifin.", ["Which article, with የ….", "What it reported, with እንደ.", "What was not written, with ተ.", "Although … ም.", "A polite close."], { rows: 8, modelAfter: true, plan: ["**Dear editor.** ውድ አዘጋጅ፣", "**Which article.** … የተጻፈውን ጽሑፍ አነበብኩ", "**What it reported.** እንደ… ዘገበ", "**What is missing.** … አልተጻፈም", "**Although.** ምንም እንኳን … ም", "**So.** ስለዚህ …", "**Close.** በአክብሮት፣"], links: [["ነገር ግን", "however"], ["በተጨማሪ", "in addition"], ["ስለዚህ", "so"]] }) ] }
    }
  });
})();
