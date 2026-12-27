/* Lesson 5 in four sections. Uses the words, story and grammar of lesson05.js; helpers are in chapter-kit.js. */
(function () {
  const Kit = window.Kit, { mc, tf, tfl, ty, odd, sp, ask, pic, items, order, match, gap, tap, anim, still, table, build, aloud, frame, write, scene, note, use, task, role, intro, expr } = Kit;
  const who = Kit.who(["ሽፍን", "ማርታ", "አበበ"]);
  Kit.chapter({
    lesson: 5, parts: ["ልኝ"], title: "A wedding invitation", goal: "Tell what happened yesterday, say what is happening now and how you feel, and join events into a story.",
    short: { "ሽምግልና": "the elders ask for the bride", "ጥሎሽ": "gifts for the bride", "መልስ": "party after the wedding", "ቅልቅል": "the families mix", "ብር": "birr; silver", "ፒያሳ": "Piassa, old shopping quarter", "ሐዋሳ": "a city in the south", "ድሬዳዋ": "a city in the east", "ከመሶቡ አይጡ": "a wedding blessing", "እንኳን ደስ አለሽ": "congratulations!", "ደከመ": "to be tired", "ራበ": "to be hungry", "ጠማ": "to be thirsty", "በረደ": "to be cold", "አመመ": "to be ill", "ተሻለ": "to be better", "ተመቸ": "to suit, be comfortable", "ደስ አለ": "to be glad", "ገባ": "to go in; be understood", "ጠየቀ": "to ask; to visit", "ነበረ": "was, were" },
    vocabulary: {
      decks: [
        { title: "a wedding", decks: [
          ["wedding", "The wedding", "ሠርግ", "ሙሽራ", "ጋብቻ", "ሽማግሌ", "ሽምግልና", "ጥሎሽ", "መልስ", "ቅልቅል", "ስጦታ", "እንኳን ደስ አለሽ", "ከመሶቡ አይጡ"],
          ["wear", "Clothes and gifts", "ቀለበት", "ወርቅ", "ብር", "ሀብል", "ቀበቶ", "ጫማ", "ባሕላዊ", "ዘመናዊ", "ጥንታዊ", "ወግ", "ቤተሰብ"] ] },
        { title: "things and places", decks: [
          ["media", "Telephone and news", "ስልክ", "ተንቀሳቃሽ ስልክ", "ኢሜል", "ደብዳቤ", "ኮምፒውተር", "ላፕቶፕ", "ቴሌቪዥን", "ጋዜጣ", "መጽሔት"],
          ["shop", "Shopping and home", "አትክልት", "ፍራፍሬ", "ሙዝ", "ኪሎ", "አስቤዛ", "ተክል", "ቁልፍ", "የቤት ዕቃ", "ነገር"],
          ["town", "Town, work and travel", "ፒያሳ", "ሐዋሳ", "ድሬዳዋ", "ማደያ", "ጉዞ", "ዝግጁ", "ስብሰባ", "ታካሚ", "መድኃኒት", "ሌባ", "ብክለት", "ጦርነት"] ] },
        { title: "verbs", decks: [
          ["go", "Coming and going", "ሄደ", "መጣ", "ገባ", "ተመለሰ", "ወሰደ", "አመጣ", "አስቀመጠ", "አገኘ", "ነበረ"],
          ["do", "At home", "በላ", "ጠጣ", "ገዛ", "ሰጠ", "ከፈተ", "አጸዳ", "ጠረገ", "ረዳ"],
          ["say", "Seeing, saying, learning", "አየ", "ሰማ", "ጻፈ", "ጠየቀ", "ደወለ", "አጠና", "ተማረ", "ረሳ"],
          ["feel", "How you feel", "ደከመ", "ራበ", "ጠማ", "በረደ", "አመመ", "ተሻለ", "ተመቸ", "ደስ አለ", "እጅ", "እግር", "ገላ"] ] },
        { title: "time", decks: [
          ["when", "When?", "መቼ", "ዛሬ", "ትላንት", "ከትላንት ወዲያ", "በዚህ ሳምንት", "ባለፈው ሳምንት", "ወር", "ሰዓት", "ጊዜ", "በጥንት ጊዜ", "በድሮ ጊዜ", "ዝናብ"],
          ["join", "And then, so, because", "ከዚያ", "ከዚያም", "ከዚያ በኋላ", "ስለዚህ", "ምክንያቱም", "ግን", "ቶሎ", "ገና"] ] }
      ],
      practice: { what: "Wedding words, everyday things and a telephone call.", steps: [
        items("The word that doesn't belong", "Three go together. Tap the one that doesn't.", [ use("l05-vocab-p1"), use("l05-vocab-p2"), use("l05-vocab-p3"), odd(["ቀለበት", "ሀብል", "ወርቅ", "ስብሰባ"], 3, "**ስብሰባ** is a meeting. The others are gifts for a bride.", "ስብሰባ") ]),
        task("Telephone and news", "l05-vocab-p4"),
        task("What happens when?", "l05-vocab-p5"),
        items("Listen: what is the matter?", "Someone tells you how they feel. What do you bring?", [ mc("What do you bring?", ["water", "a coat", "food"], 0, "**ጠማኝ**: I am thirsty.", { listen: "ጠማኝ።", word: "ጠማ" }), mc("What do you bring?", ["water", "food", "medicine"], 1, "**ራበኝ**: I am hungry.", { listen: "ራበኝ።", word: "ራበ" }), mc("What do you bring?", ["a newspaper", "food", "medicine"], 2, "**አመመኝ**: I am ill.", { listen: "አመመኝ።", word: "አመመ" }) ]),
        gap("Finish the paragraph", "Shifin's morning. Two words in the box are extra.", "ትላንት ጠዋት ወደ ፒያሳ ___። ፍራፍሬ ___፤ ሁለት ኪሎ ሙዝ ነው። ለሰብለ ___ ገዛሁ፤ ቆንጆ ሀብል ነው። ___ ወደ ቤት ተመለስኩ። ማታ ማርታ ስልክ ___።", [
          ["ሄድኩ", "1", "**ሄድኩ**: I went.", "She goes to Piassa."], ["ገዛሁ", "2", "**ገዛሁ**: I bought.", "What do you do with fruit in a shop?"], ["ስጦታ", "3", "A necklace for the bride: a gift, **ስጦታ**.", "It is for Seble."], ["ከዚያ", "4", "**ከዚያ**: then.", "What joins one event to the next?"], ["ደወለች", "5", "**ደወለች**: she telephoned.", "What do you do with a ስልክ?"] ],
          ["ጦርነት", "ጠጣሁ"], null, "Yesterday morning I went to Piassa. I bought fruit; it was two kilos of bananas. I bought a gift for Seble; it is a beautiful necklace. Then I went back home. In the evening Martha telephoned.", "ሽፍን"),
        task("Complete the telephone call", "l05-vocab-p6"),
        task("Martha has news", "l05-vocab-c1") ] },
      yourturn: { what: "Now your own yesterday.", steps: [
        frame("Yesterday", "Choose what is true for you, or type your own.", "ትላንት ወደ **ገበያ** ሄድኩ። **ፍራፍሬ** ገዛሁ። ማታ **ቴሌቪዥን** አየሁ። አሁን **ደከመኝ**።", "Yesterday I went to the market. I bought fruit. In the evening I watched television. Now I am tired.", [
          ["ትላንት ወደ {1} ሄድኩ።", "Yesterday I went to …", ["place", ["ገበያ", "the market"], ["ሥራ", "work"], ["ትምህርት ቤት", "school"], ["ፒያሳ", "Piassa"]]],
          ["{1} ገዛሁ።", "I bought …", ["thing", ["ፍራፍሬ", "fruit"], ["አትክልት", "vegetables"], ["ጋዜጣ", "a newspaper"], ["አዲስ ጫማ", "new shoes"]]],
          ["ማታ {1}።", "In the evening …", ["what you did", ["ቴሌቪዥን አየሁ", "I watched television"], ["ኢሜል ጻፍኩ", "I wrote an email"], ["ቤቴን አጸዳሁ", "I cleaned my house"]]],
          ["አሁን {1}።", "Now …", ["feeling", ["ደከመኝ", "I am tired"], ["ራበኝ", "I am hungry"], ["ደስ ብሎኛል", "I am glad"], ["በረደኝ", "I am cold"]]] ]),
        aloud("Good news, bad news", "React aloud, then look.", [ sp("ማርታ", "የወንድሜ ሠርግ ቅዳሜ ነው!", "My brother's wedding is on Saturday!", "እንኳን ደስ አለሽ!", "Congratulations!"), sp("ማርታ", "ውኃ ጠማሽ?", "Are you thirsty?", "አዎ፤ ጠማኝ። አመሰግናለሁ።", "Yes, I am thirsty. Thank you."), sp("ማርታ", "ደከመሽ?", "Are you tired?", "ትንሽ ደከመኝ፤ ግን ደስ ብሎኛል።", "I am a little tired, but I am glad.") ]),
        task("Six things of today", "l05-vocab-p10") ] }
    },
    story: {
      what: "Abebe is getting married. Five stages, two families and one very good lunch.",
      episode: { what: "Five short scenes with pictures. Read, listen or both. You don't need every word.", steps: [
        intro("The telephone rings at Shifin's house. It is Martha, and she has big news about her brother Abebe.", "Shifin moved into a house in Bole, and Martha and Abebe came for coffee.", [["ሽፍን", "invited to a wedding"], ["ማርታ", "the sister of the groom"], ["አበበ", "the groom"], ["ሰብለ", "the bride, a doctor"]], "Many verbs here are in the past. Listen to the end: ሄድኩ I went, ሄደች she went, ሄዱ they went."),
        scene("Scene 1: The telephone", 0, 12, "Martha calls in the evening.", "Who is the bride?", mc("Who is the bride?", ["Martha", "Seble, the doctor", "Shifin"], 1, "**ሙሽራዋ ሰብለ ናት።**", { word: "ሙሽራ" }), [6, "When Shifin hears who it is, is she glad?", "Yes", "No"]),
        scene("Scene 2: The wedding", 13, 22, "Shifin puts on traditional clothes and goes.", "How does Shifin feel?", mc("How does Shifin feel?", ["hungry and cold", "ill", "a little tired, glad and thirsty"], 2, "**ትንሽ ደከመኝ፤ ግን ደስ ብሎኛል። ውኃ ጠማኝ።**", { word: "ጠማ" })),
        scene("Scene 3: The elders speak", 23, 31, "It is evening, and the old men stand up.", "What does ቅልቅል mean?", mc("What does **ቅልቅል** mean?", ["eating", "mixing", "dancing"], 1, "**“ቅልቅል” ማለት መቀላቀል ነው።** The two families mix.", { word: "ቅልቅል" })),
        scene("Scene 4: The next day", 32, 39, "Martha telephones again.", "When is the kelkel?", mc("When is the kelkel?", ["yesterday", "on Saturday", "on Thursday"], 2, "**ቅልቅል ሐሙስ ነው።** The mels was yesterday.")),
        scene("Scene 5: Two families", 40, 44, "Thursday.", "How many stages does the wedding have?", mc("How many stages does the wedding have?", ["three", "five", "six"], 1, "**አምስት ናቸው።** Shifin counts them.")),
        expr() ] },
      comprehension: { what: "Did you follow it?", steps: [
        items("True or false?", null, [ use("l05-story-q3"), use("l05-story-q4"), use("l05-story-q5"), tf("በሠርጉ ብዙ ሰው ነበር።", "There were many people at the wedding.", true, "**ብዙ ሰው ነበር።** The families met there."), tf("ሐሙስ ሽፍን ሥራ ነበረች።", "On Thursday Shifin was at work.", false, "She says **ሐሙስ ሥራ የለኝም**, and goes to the kelkel.") ]),
        items("Who said it?", null, [ use("l05-story-q1"), use("l05-story-q2"), who("መምጣትሽ በቂ ነው።", "Your coming is enough.", 1, "Martha doesn't want Shifin to worry about a gift."), who("ልብስሽ በጣም ያምራል።", "Your clothes are very beautiful.", 2, "Abebe welcomes her at the wedding.") ]),
        match("What belongs together?", "Join the two halves.", [["ሽማግሌዎቹ", "ወደ ሰብለ ቤት ሄዱ"], ["ሽፍን", "ባሕላዊ ልብስ ለበሰች"], ["ሁለቱ ቤተሰቦች", "ተገናኙ"], ["ማርታ", "ውኃ አመጣች"], ["ከመሶቡ አይጡ", "በረከት ነው"]], "The end of the verb tells you who: **-ች** she, **-ኡ** they."),
        items("Read it again", "Short answers.", [ use("l05-story-q6"), use("l05-story-q7"), use("l05-story-q8") ]),
        task("The stages of the wedding", "l05-story-q9") ] },
      further: { what: "Ask, give your opinion, and a short note about the five stages.", steps: [
        aloud("You ask the questions", "Martha was at a wedding. Ask her aloud, then look.", [ ask("Ask **where she was yesterday**.", "ትላንት የት ነበርሽ?", "Where were you yesterday?"), ask("Ask **what she did**.", "ምን አደረግሽ?", "What did you do?"), ask("Ask **when the mels is**.", "መልስ መቼ ነው?", "When is the mels?"), ask("Ask **if she liked the wedding**.", "ሠርጉን ወደድሽው?", "Did you like the wedding?") ]),
        task("Your opinion", "l05-story-x2"),
        note("Note: five steps to a wedding", [["ሽምግልና፣ ጥሎሽ፣ ሠርግ፣ መልስ እና ቅልቅል", "First respected elders ask the bride's family. Then come the gifts, the wedding day, a celebration after it, and a last gathering where the two families mix."]], [ mc("The elders visit the bride's family. Which step is this?", ["ጥሎሽ", "ሽምግልና", "መልስ"], 1, "It is the first step: **ሽምግልና**.", { word: "ሽምግልና" }), mc("Gold and clothes arrive for the bride. Which step?", ["ጥሎሽ", "ቅልቅል", "ሠርግ"], 0, "**ጥሎሽ**: the gifts.", { word: "ጥሎሽ" }) ]),
        task("What happens at the kelkel?", "l05-story-x1") ] }
    },
    grammar: [
      { title: "What I did", am: "ያለፈ ጊዜ", what: "The past tense: one verb, and a different end for each person.",
        explain: { what: "Find it in the story, change the person, then say “not”.", steps: [
          tap("Find it in the story", "Tap the line that fits.", [3, 8, 13, 17, 28], [["**I** went, **I** bought.", 3, "ሄድ**[ኩ]**, ገዛ**[ሁ]**: both mean I."], ["**They** went.", 8, "ሄ**[ዱ]**: they went."], ["**She** put on, **she** went.", 13, "ለበሰ**[ች]**, ሄደ**[ች]**: she."], ["I did **not** hear.", 28, "**[አል]**ሰማሁ**[ም]**: not."]]),
          anim("One verb, many people", [["s:ሄደ", "**he went**. This is the form in the dictionary.", "ሄደ"], ["s:ሄድ e:ኩ*", "**I went**.", "ሄድኩ"], ["s:ሄድ e:ሽ*", "**you went**, to a woman. To a man: **ሄድክ**.", "ሄድሽ"], ["s:ሄደ e:ች*", "**she went**.", "ሄደች"], ["s:ሄድ e:ን*", "**we went**.", "ሄድን"], ["p:አል* s:ሄድ e:ኩ z:ም*", "**I did not go**: **አል** in front, **ም** at the end.", "አልሄድኩም"]]),
          table("Two kinds of verb", "After a consonant “I” is **ኩ**. After a vowel it is **ሁ**.", { tables: [ { title: "ሄደ · to go", heads: ["", "past", "not"], rows: [["I", "ሄድ[ኩ]", "አልሄድ[ኩ]ም"], ["you, a man", "ሄድ[ክ]", "አልሄድ[ክ]ም"], ["you, a woman", "ሄድ[ሽ]", "አልሄድ[ሽ]ም"], ["he", "ሄደ", "አልሄደም"], ["she", "ሄደ[ች]", "አልሄደ[ች]ም"], ["we", "ሄድ[ን]", "አልሄድ[ን]ም"], ["you all", "ሄዳ[ችሁ]", "አልሄዳ[ችሁ]ም"], ["they", "ሄ[ዱ]", "አልሄ[ዱ]ም"]] }, { title: "ገዛ · to buy", heads: ["", "past", "not"], rows: [["I", "ገዛ[ሁ]", "አልገዛ[ሁ]ም"], ["you, a man", "ገዛ[ህ]", "አልገዛ[ህ]ም"], ["you, a woman", "ገዛ[ሽ]", "አልገዛ[ሽ]ም"], ["he", "ገዛ", "አልገዛም"], ["she", "ገዛ[ች]", "አልገዛ[ች]ም"], ["we", "ገዛ[ን]", "አልገዛ[ን]ም"], ["you all", "ገዛ[ችሁ]", "አልገዛ[ችሁ]ም"], ["they", "ገ[ዙ]", "አልገ[ዙ]ም"]] } ] }, { more: "l05-g1" }),
          items("Listen: who did it?", null, [ mc("Who went?", ["I", "she", "they"], 1, "**ሄደች**: she went.", { listen: "ትላንት ገበያ ሄደች።", word: "ሄደ" }), mc("Who bought it?", ["I", "you", "we"], 0, "**ገዛሁ**: I bought.", { listen: "ሁለት መጽሐፍ ገዛሁ።", word: "ገዛ" }), mc("Did she drink coffee?", ["yes", "no"], 1, "**አልጠጣሁም**: I did not drink.", { listen: "ቡና አልጠጣሁም።", word: "ጠጣ" }) ]) ] },
        practice: { what: "Choose, change the person, then say “not”.", steps: [
          items("Which form?", null, [ use("l05-g1-1"), use("l05-g1-2") ]),
          task("Change the person", "l05-g1-3"), task("Change the person", "l05-g1-4"), task("Change the person", "l05-g1-5"), task("Change the person", "l05-g1-6"), task("Make it negative", "l05-g1-7"), task("Make it negative", "l05-g1-8"), task("I went, I bought, I cleaned", "l05-g1-9"), task("Into Amharic", "l05-g1-10") ] },
        communicate: { what: "Talk about yesterday.", steps: [
          aloud("What did you do?", "Answer aloud with your own answer, then compare the verbs.", [ sp("ማርታ", "ትላንት የት ነበርሽ?", "Where were you yesterday?", "እቤት ነበርኩ።", "I was at home."), sp("ማርታ", "ምን አደረግሽ?", "What did you do?", "ቤቴን አጸዳሁ፤ ኢሜል ጻፍኩ።", "I cleaned my house and wrote emails."), sp("ማርታ", "ገበያ ሄድሽ?", "Did you go to the market?", "አይ፤ ገበያ አልሄድኩም።", "No, I did not go to the market.") ]),
          task("Six sentences about yesterday", "l05-g1-12") ] } },
      { title: "The book: -ን", am: "መጽሐፉን", what: "Mark the thing the verb acts on, when it is “the” thing.",
        explain: { what: "Two small steps on the end of a noun.", steps: [
          anim("A door, the door", [["s:በር c:ከፈትኩ", "**I opened a door.** Any door, no mark.", "በር ከፈትኩ"], ["s:በ e:ሩ* c:ከፈትኩ", "First make it **the** door: **በሩ**."], ["s:በ e:ሩ z:ን* c:ከፈትኩ", "Then add **ን**: **I opened the door**.", "በሩን ከፈትኩ"], ["a:ማርታ z:ን* c:አየሁ", "A name is already one special person, so it takes only **ን**.", "ማርታን አየሁ"]]),
          table("Any one, or the one", "With an adjective, both endings sit on the **adjective**.", ["", "a …", "the …"], [["she opened a / the window", "መስኮት ከፈተች።", "መስኮ[ቱን] ከፈተች።"], ["we swept a / the house", "ቤት ጠረግን።", "ቤ[ቱን] ጠረግን።"], ["he saved a / the patient", "ታካሚ አዳነ።", "ታካሚ[ውን] አዳነ።"], ["he bought new / the new shoes", "አዲስ ጫማ ገዛ።", "አዲ[ሱን] ጫማ ገዛ።"]], { more: "l05-g2", warn: "No **ን** on the doer: in **ሐኪሟ መስኮቱን ከፈተች** the doctor opens, the window is opened." }),
          items("Listen: a or the?", null, [ mc("What did you hear?", ["I bought a book.", "I bought the book."], 1, "**መጽሐፉን**: the book.", { listen: "መጽሐፉን ገዛሁ።" }), mc("What did you hear?", ["I opened a window.", "I opened the window."], 0, "**መስኮት**, with no ending: a window.", { listen: "መስኮት ከፈትኩ።" }), mc("Who was seen?", ["Martha", "I"], 0, "**ማርታን**: Martha is the one who was seen.", { listen: "ማርታን አየሁ።" }) ]) ] },
        practice: { what: "From “a” to “the”.", steps: [
          items("Think about it", null, [ use("l05-g2-1"), use("l05-g2-2") ]),
          task("The window", "l05-g2-3"), task("The stew", "l05-g2-4"), task("The house", "l05-g2-5"), task("The patient", "l05-g2-6"), task("The new shoes", "l05-g2-7"), task("Into Amharic", "l05-g2-9") ] },
        communicate: { what: "Say what you did with things you both know.", steps: [
          aloud("Did you do it?", "Martha asks. Answer aloud, then look.", [ sp("ማርታ", "በሩን ከፈትሽ?", "Did you open the door?", "አዎ፤ በሩን ከፈትኩ።", "Yes, I opened the door."), sp("ማርታ", "መጽሐፉን ገዛሽ?", "Did you buy the book?", "አይ፤ መጽሐፉን አልገዛሁም።", "No, I did not buy the book."), sp("ማርታ", "ቤቱን አጸዳሽ?", "Did you clean the house?", "አዎ፤ ቤቱን አጸዳሁ።", "Yes, I cleaned the house.") ]),
          task("Four things you did", "l05-g2-10") ] } },
      { title: "Me, her, for me", am: "-ኝ፣ -ት፣ -ልኝ", what: "“Me” and “her” hang on the verb.",
        explain: { what: "Add a person to the end of the verb.", steps: [
          anim("She told …", [["s:ነገረች", "**she told**", "ነገረች"], ["s:ነገረች e:ኝ*", "**she told me**.", "ነገረችኝ"], ["s:ነገረች e:ው*", "**she told him**.", "ነገረችው"], ["s:ነገረ e:ቻት*", "**she told her**. The **ች** melts into the ending.", "ነገረቻት"], ["s:ደወለች m:ል* e:ኝ", "For **to me** or **for me**, put **ል** in between: **she telephoned me**.", "ደወለችልኝ"]]),
          table("The endings", "Compare them with ነኝ, ነህ, ነሽ: they are nearly the same.", ["", "she told …"], [["me", "ነገረች[ኝ]"], ["you, a man", "ነገረች[ህ]"], ["you, a woman", "ነገረች[ሽ]"], ["him", "ነገረች[ው]"], ["her", "ነገረ[ቻት]"], ["us", "ነገረች[ን]"], ["you all", "ነገረ[ቻችሁ]"], ["them", "ነገረ[ቻቸው]"]], { more: "l05-g3", warn: "After **ሁ**, “it” is **ት**, not **ው**: መጽሐፉን ረሳሁ**ት**, I forgot it." }),
          still("For me, for you", "**ል** stands before the person.", [["he bought it for me", "ገዛ**ልኝ**"], ["he bought it for you (a man)", "ገዛ**ልህ**"], ["I brought it for you (a woman)", "አመጣሁ**ልሽ**"], ["I called you (a woman)", "ደወልኩ**ልሽ**"]], { from: { am: "ውኃ **አመጣሁልሽ**። ይኸው።", en: "I have brought you water. Here it is." } }),
          items("Listen: to whom?", null, [ mc("Whom did she telephone?", ["me", "you", "him"], 0, "**ደወለችልኝ**: she telephoned me.", { listen: "እናቴ ስልክ ደወለችልኝ።", word: "ደወለ" }), mc("Whom did I see?", ["him", "her", "them"], 1, "**አየኋት**: I saw her.", { listen: "መንገድ ላይ አየኋት።", word: "አየ" }), mc("Whom did she tell?", ["us", "them", "me"], 1, "**ነገረቻቸው**: she told them.", { listen: "ነገረቻቸው።" }) ]) ] },
        practice: { what: "Choose the ending, then write it.", steps: [
          items("Who is it?", null, [ use("l05-g3-1"), use("l05-g3-2") ]),
          task("Me, me, me", "l05-g3-3"), task("She told them", "l05-g3-4"), task("I forgot it", "l05-g3-5"), task("I saw her", "l05-g3-6"), task("Into English", "l05-g3-7"), task("I gave her a book", "l05-g3-9") ] },
        communicate: { what: "Say who did what for whom.", steps: [
          aloud("Who helped?", "Say it aloud, then look.", [ ask("Your **mother telephoned you**.", "እናቴ ስልክ ደወለችልኝ።", "My mother telephoned me."), ask("Your **brother bought you bananas**.", "ወንድሜ ሙዝ ገዛልኝ።", "My brother bought me bananas."), ask("You **saw Martha** on the road.", "ማርታን መንገድ ላይ አየኋት።", "I saw Martha on the road."), ask("Tell Martha **you brought her water**.", "ውኃ አመጣሁልሽ።", "I have brought you water.") ]),
          task("Four favours", "l05-g3-10") ] } },
      { title: "Happening now", am: "እየ… ነው", what: "Say what is going on at this moment, or “while”.",
        explain: { what: "Put እየ in front, then see the second use.", steps: [
          anim("I am eating", [["s:በላ e:ሁ", "**I ate.**", "በላሁ"], ["p:እየ* s:በላ e:ሁ", "Put **እየ** in front of the same form."], ["p:እየ s:በላ e:ሁ c:ነው*", "Close with **ነው**: **I am eating**.", "እየበላሁ ነው"], ["p:እየ s:በላ e:ች* c:ነው", "Change the person in the middle. **ነው** never changes: **she is eating**.", "እየበላች ነው"], ["p:እየ s:በላ e:ሁ c:አይደለም*", "**I am not eating.**", "እየበላሁ አይደለም"]]),
          table("Every person", "The middle is the past tense you know.", ["", "eating", "coming"], [["I", "[እየ]በላ[ሁ] ነው", "[እየ]መጣ[ሁ] ነው"], ["you, a man", "[እየ]በላ[ህ] ነው", ""], ["you, a woman", "[እየ]በላ[ሽ] ነው", "[እየ]መጣ[ሽ] ነው"], ["he", "[እየ]በላ ነው", "[እየ]መጣ ነው"], ["she", "[እየ]በላ[ች] ነው", "[እየ]መጣ[ች] ነው"], ["we", "[እየ]በላ[ን] ነው", "[እየ]መጣ[ን] ነው"], ["they", "[እየ]በ[ሉ] ነው", ""]], { more: "l05-g4", warn: "Verbs that begin with **አ** swallow it: **አጠና** gives **እያጠናሁ ነው**." }),
          still("Without ነው it means “while”", "Two things at the same time.", [["while I was eating lunch, my friend came", "ምሳ **እየበላሁ** ጓደኛዬ መጣ።"], ["while I was going to the office, my mother came", "ወደ ቢሮ **እየሄድኩ** እናቴ መጣች።"]], { from: { am: "ሰብለ ገና አልመጣችም። **እየመጣች ነው**።", en: "Seble has not come yet. She is on her way." } }),
          items("Listen: now, or finished?", null, [ mc("Now, or finished?", ["happening now", "finished"], 0, "**እየጠጣሁ ነው**: I am drinking.", { listen: "ቡና እየጠጣሁ ነው።" }), mc("Now, or finished?", ["happening now", "finished"], 1, "**ጠጣሁ**: I drank.", { listen: "ቡና ጠጣሁ።" }), mc("Is she coming?", ["yes", "no"], 1, "**አይደለም**: not.", { listen: "እየመጣሁ አይደለም።" }) ]) ] },
        practice: { what: "Build it, change the person, then turn it round.", steps: [
          items("Which one?", null, [ use("l05-g4-1"), use("l05-g4-2") ]),
          task("From past to now", "l05-g4-7"), task("Change the person", "l05-g4-3"), task("Change the person", "l05-g4-4"), task("Change the person", "l05-g4-5"), task("Make it negative", "l05-g4-6"), task("Into English", "l05-g4-8"), task("I am making coffee", "l05-g4-9") ] },
        communicate: { what: "Answer the telephone.", steps: [
          role("Where are you?", "Abebe calls and you are busy. Say each answer aloud, then choose or type it.", "አበበ", { a: ["ሀሎ ሽፍን! ምን እያደረግሽ ነው?", "Hello Shifin! What are you doing?", ["አማርኛ እያጠናሁ ነው።", "I am studying Amharic.", "b"], ["ምሳዬን እየበላሁ ነው።", "I am eating my lunch.", "b"]], b: ["ጥሩ! ማርታ የት ናት?", "Good! Where is Martha?", "ማርታ እየመጣች ነው።", "c"], c: ["ዝናብ እየዘነበ ነው?", "Is it raining?", ["አዎ፤ እየዘነበ ነው።", "Yes, it is raining.", "d"], ["አይ፤ እየዘነበ አይደለም።", "No, it is not raining.", "d"]], d: ["እሺ። ቡና እያፈላሁ ነው። ትመጫለሽ?", "All right. I am making coffee. Will you come?", "አዎ፤ እመጣለሁ።", "e"], e: ["በጣም ጥሩ! ደህና ሁኚ።", "Very good! Goodbye."] }),
          task("Around you now", "l05-g4-10") ] } },
      { title: "I am tired, I am glad", am: "ደከመኝ፣ ደስ አለኝ", what: "Feelings happen to you: “it tired me”.",
        explain: { what: "See who does what in these verbs.", steps: [
          anim("It tired me", [["s:ደከመ", "**it tired**. The verb itself stays the same.", "ደከመ"], ["s:ደከመ e:ኝ*", "Add **me**: “it tired me”, **I am tired**.", "ደከመኝ"], ["s:ደከመ e:ሽ*", "Add **you**: **you are tired**, to a woman.", "ደከመሽ"], ["s:ደከማ e:ት*", "Add **her**: **she is tired**.", "ደከማት"], ["p:አል* s:ተመቸ e:ኝ z:ም*", "**It does not suit me.** The usual “not” goes round it all.", "አልተመቸኝም"]]),
          table("How you feel", "Say it with **ኝ** for yourself.", ["", "it … me", "English"], [["tired", "ደከመ[ኝ]", "I am tired"], ["hungry", "ራበ[ኝ]", "I am hungry"], ["thirsty", "ጠማ[ኝ]", "I am thirsty"], ["cold", "በረደ[ኝ]", "I am cold"], ["warm", "ሞቀ[ኝ]", "I am warm"], ["ill", "አመመ[ኝ]", "I am ill"], ["better", "ተሻለ[ኝ]", "I feel better"], ["understood", "ገባ[ኝ]", "I understand"], ["glad", "ደስ አለ[ኝ]", "I am glad"]], { more: "l05-g5", warn: "Not **ራበ ነኝ**. There is no “am” in these sentences." }),
          items("Listen: who feels it?", null, [ mc("Who is tired?", ["I", "she", "you"], 1, "**ደከማት**: she is tired.", { listen: "ደከማት።", word: "ደከመ" }), mc("What do they ask?", ["Do you understand?", "Are you cold?", "Are you ill?"], 0, "**ገባህ?** Do you understand?", { listen: "ገባህ?", word: "ገባ" }), mc("How is the patient?", ["worse", "better", "hungry"], 1, "**ተሻለኝ**: I feel better.", { listen: "ተሻለኝ።", word: "ተሻለ" }) ]) ] },
        practice: { what: "Choose the feeling, then change the person.", steps: [
          items("How do you say it?", null, [ use("l05-g5-1"), use("l05-g5-2") ]),
          task("Change the person", "l05-g5-3"), task("Which feeling fits?", "l05-g5-4"), task("Ask a woman", "l05-g5-5"), task("Ask one man", "l05-g5-6"), task("Into English", "l05-g5-7"), task("Tired, but glad", "l05-g5-9") ] },
        communicate: { what: "Ask and say how people feel.", steps: [
          aloud("How are you, really?", "Say it aloud, then look.", [ pic("say-tired", "You are **Shifin** at the wedding. How do you feel?", "ትንሽ ደከመኝ፤ ግን ደስ ብሎኛል።", "I am a little tired, but I am glad."), ask("Ask Martha **if she is thirsty**.", "ውኃ ጠማሽ?", "Are you thirsty?"), ask("Ask Abebe **if he feels better**.", "ተሻለህ?", "Do you feel better?"), ask("Say that **you understand**.", "ገባኝ።", "I understand.") ]),
          task("Four feelings", "l05-g5-10") ] } },
      { title: "And then, after, because", am: "ከዚያ፣ በኋላ፣ ስለ", what: "Join events into a story.",
        explain: { what: "Five ways to join two sentences.", steps: [
          anim("Two sentences become one", [["a:በሩን b:ከፈትኩ c:። d:ገባሁ", "**I opened the door. I went in.**", "በሩን ከፈትኩ። ገባሁ"], ["a:በሩን b:ከፈትኩ e:ና* d:ገባሁ", "Add **ና**: I opened the door **and** went in.", "በሩን ከፈትኩና ገባሁ"], ["a:ምሳ p:ከ* b:በላሁ e:በኋላ* d:ሻይ_ጠጣሁ", "**ከ … በኋላ**: **after** I ate lunch, I drank tea.", "ምሳ ከበላሁ በኋላ ሻይ ጠጣሁ"], ["p:ስለ* b:መጣሽ d:አመሰግናለሁ", "**ስለ** on the verb: **because** you came, thank you.", "ስለመጣሽ አመሰግናለሁ"]]),
          table("Joining words", "Some sit on the verb, some stand between two sentences.", ["", "how", "example"], [["and then", "verb + [ና]", "ከፈት**ኩና** ገባሁ"], ["after", "[ከ] … [በኋላ]", "ምሳ **ከ**በላሁ **በኋላ**"], ["before", "[ከ] … [በፊት]", "**ከ**ቁርስ **በፊት**"], ["when", "[በ] … [ጊዜ]", "ዝናብ **በ**መጣ **ጊዜ**"], ["because", "[ስለ] + verb", "**ስለ**መጣሽ"], ["then", "[ከዚያ]", "**ከዚያ** ወደ ቤት ሄድኩ።"], ["so", "[ስለዚህ]", "**ስለዚህ** እቤት ቀረሁ።"], ["but", "[ግን]", "**ግን** አልጠጣሁም።"]], { more: "l05-g6" }),
          items("Listen: what came first?", null, [ mc("What came first?", ["lunch", "tea"], 0, "**ምሳ ከበላሁ በኋላ**: after I ate lunch.", { listen: "ምሳ ከበላሁ በኋላ ሻይ ጠጣሁ።" }), mc("Why is she glad?", ["because she came here", "because she ate", "because it rained"], 0, "**ስለመጣሁ**: because I came.", { listen: "ወደዚህ አገር ስለመጣሁ ደስ ብሎኛል።" }) ]) ] },
        practice: { what: "Choose the joining word, then join.", steps: [
          items("Which one?", null, [ use("l05-g6-1"), use("l05-g6-2") ]),
          task("Then, so, but", "l05-g6-3"), task("Join with -ና", "l05-g6-4"), task("Join with ከ … በኋላ", "l05-g6-5"), task("Change the person", "l05-g6-6"), task("Into Amharic", "l05-g6-8"), task("When the rain came", "l05-g6-9") ] },
        communicate: { what: "Tell a short story.", steps: [
          aloud("Tell it in order", "Say both events in one sentence, then look.", [ ask("You **went to the market**. **Then** you went home.", "ገበያ ሄድኩ፤ ከዚያ ወደ ቤት ተመለስኩ።", "I went to the market; then I went home."), ask("You were tired, **so** you did not come.", "ደከመኝ፤ ስለዚህ አልመጣሁም።", "I was tired, so I did not come."), ask("Thank a woman **for coming**.", "ስለመጣሽ አመሰግናለሁ።", "Thank you for coming.") ]),
          task("The story of your yesterday", "l05-g6-10") ] } }
    ],
    together: {
      what: "Use the whole lesson: tell a friend about a celebration, write to your teacher, then review.",
      speaking: { title: "Speaking: how was the wedding?", what: "A friend wants to hear everything. Then you tell your own story.", steps: [
        role("Seble's friend asks", "You were at Abebe's wedding. A friend asks about it. Say each answer aloud, then choose or type it.", "አለሙ", { a: ["ሽፍን! ቅዳሜ የት ነበርሽ?", "Shifin! Where were you on Saturday?", "የአበበ ሠርግ ነበር። ወደ ሠርጉ ሄድኩ።", "b"], b: ["በጣም ጥሩ! ምን ለበስሽ?", "Very good! What did you wear?", ["ባሕላዊ ልብስ ለበስኩ።", "I wore traditional clothes.", "c"], ["አዲስ ልብስ ለበስኩ።", "I wore new clothes.", "c"]], c: ["ምን በላሽ?", "What did you eat?", "እንጀራ በወጥ በላሁ፤ ቡና ጠጣሁ።", "d"], d: ["ሙሽራዋን አየሽ?", "Did you see the bride?", ["አዎ፤ አየኋት። ቆንጆ ናት!", "Yes, I saw her. She is beautiful!", "e"], ["አዎ፤ ስጦታ ሰጠኋት።", "Yes, I gave her a gift.", "e"]], e: ["ደከመሽ?", "Were you tired?", "ትንሽ ደከመኝ፤ ግን ደስ ብሎኛል።", "f"], f: ["በጣም ጥሩ! ደህና ሁኚ!", "Very good! Goodbye!"] }),
        write("Tell a story", "Tell about a good day: where you went, what you did, what you ate, how you felt. Save it, record it, then try once without reading.", "ባለፈው ሳምንት ወደ ሐዋሳ ሄድኩ።\nጠዋት ቁርስ በላሁ፤ ከዚያ ጓደኛዬን አገኘሁ።\nምሳ ከበላሁ በኋላ ቡና ጠጣን።\nብዙ ፎቶ አነሣሁ።\nትንሽ ደከመኝ፤ ግን ደስ ብሎኛል።\nማታ ወደ ቤት ተመለስኩ።", "Last week I went to Hawassa. In the morning I ate breakfast; then I met my friend. After I ate lunch we drank coffee. I took many photographs. I was a little tired, but I am glad. In the evening I went back home.", ["At least five verbs in the past.", "Two joining words: ከዚያ, በኋላ, ስለዚህ, ግን.", "One feeling, with ኝ.", "I could tell it without reading every word."], { rows: 7, modelAfter: true, plan: ["**When and where.** … ወደ … ሄድኩ", "**First,** and then. ከዚያ …", "**Food.** … በላሁ፤ … ጠጣሁ", "**A feeling.** ደከመኝ / ደስ ብሎኛል", "**The end.** ወደ ቤት ተመለስኩ"] }) ] },
      writing: { title: "Writing: an email about a celebration", what: "Tell your teacher about it, from a plan.", steps: [
        write("An email about a celebration", "Write to your Amharic teacher about a celebration you went to: what it was, what you did, one thing you did not do, how you felt. Eight to ten sentences.", "ሰላም ወይዘሮ ማርታ!\nባለፈው ሳምንት የጓደኛዬ ሠርግ ነበር።\nቅዳሜ ጠዋት ባሕላዊ ልብስ ለበስኩና ወደ ሠርጉ ሄድኩ።\nከዚያ እንጀራ በወጥ በላሁ፤ ቡና ጠጣሁ።\nምሳ ከበላሁ በኋላ ብዙ ፎቶ አነሣሁ።\nሙሽራዋን አየኋት። ስጦታ ሰጠኋት።\nግን እስከ መጨረሻው አልቆየሁም። ደከመኝ።\nበጣም ደስ ብሎኛል።\nይኸው ነው። አመሰግናለሁ።", "Hello Weyzero Martha! Last week it was my friend's wedding. On Saturday morning I put on traditional clothes and went to the wedding. Then I ate injera with wot and drank coffee. After lunch I took many photographs. I saw the bride. I gave her a gift. But I did not stay to the end. I was tired. I am very glad. That is all. Thank you.", ["What it was, and when, with ነበር.", "Three things you did, joined together.", "One thing with አል…ም.", "One feeling with ኝ.", "One “her” or “him” on a verb."], { rows: 10, modelAfter: true, plan: ["**Greeting.** ሰላም …!", "**What and when.** … ነበር", "**What you did.** … ሄድኩ፤ ከዚያ …", "**What you did not do.** አል…ም", "**How you felt.** ደከመኝ, ደስ ብሎኛል", "**Close.** ይኸው ነው።"], links: [["ከዚያ", "then"], ["ስለዚህ", "so"], ["ግን", "but"], ["ምክንያቱም", "because"]] }) ] }
    }
  });
})();
