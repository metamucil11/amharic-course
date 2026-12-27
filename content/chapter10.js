/* Lesson 10 in four sections. Uses the words, story and grammar of lesson10.js; helpers are in chapter-kit.js. */
(function () {
  const Kit = window.Kit, { mc, tf, tfl, ty, odd, sp, ask, pic, items, order, match, gap, tap, anim, still, table, build, aloud, frame, write, scene, note, use, task, role, intro, expr } = Kit;
  const who = Kit.who(["ሽፍን", "ማርታ", "አበበ", "ጌታቸው"]);
  Kit.chapter({
    lesson: 10, parts: ["ሄጃ", "ጨርሻ", "በልቻ", "ለሁ"], title: "A year in Addis Ababa", goal: "Join actions into one smooth sentence, say what you have done, and talk about a whole year: since when, and have you ever.",
    short: { "ግዕዝ": "Ge'ez, the church language", "ጀምሮ": "since", "አብረን": "together, we", "ደግመን": "again, we", "ቀስ ብሎ": "slowly", "አለቀ": "to run out", "ደረሰ": "to arrive; be ready", "ያዘ": "to hold, carry", "አለ": "to say", "ቁጭ አለ": "to sit down", "ላሊበላ": "Lalibela, the rock churches", "ዐድዋ": "Adwa, the battle of 1896", "ኦሮሚያ": "a region", "ትግራይ": "a region in the north", "አማራ": "a region", "ታሪክ": "history; a story", "ተበላሸ": "to break down", "ክልል": "region" },
    vocabulary: {
      decks: [
        { title: "then and now", decks: [
          ["time", "Then and now", "ጥንታዊ", "ዘመናዊ", "በጥንት ጊዜ", "በድሮ ጊዜ", "ታሪክ", "ትውልድ", "ዘመን", "ዓመት", "ትላንት", "ዛሬ", "ነገ"],
          ["country", "The country", "ኢትዮጵያ", "አገር", "ክልል", "ሕዝብ", "ሰሜን", "ደቡብ", "ምሥራቅ", "ምዕራብ", "ኦሮሚያ", "ትግራይ", "አማራ"],
          ["lang", "Languages and history", "ቋንቋ", "አማርኛ", "ግዕዝ", "ትግርኛ", "ኦሮምኛ", "ላሊበላ", "ዐድዋ", "ጦርነት", "ድል", "ንጉሥ", "ቤተክርስቲያን"] ] },
        { title: "every day", decks: [
          ["how", "How and since when", "ጀምሮ", "አብረን", "ደግመን", "ቀድሞ", "ዘግይቶ", "ቀስ ብሎ", "ቶሎ"],
          ["things", "People and things", "ጓደኛ", "እንግዳ", "ሥራ", "ምግብ", "ቁርስ", "ምሳ", "ስኳር", "ጥሬ ሥጋ", "ልብስ", "ዕቃ", "ስልክ", "ዝናብ"] ] },
        { title: "verbs", decks: [
          ["move", "Coming and going", "ሄደ", "ተመለሰ", "ደረሰ", "ገባ", "ተነሣ", "ቁጭ አለ", "ተቀመጠ", "ቆመ", "ሮጠ", "መርካቶ", "ፒያሳ"],
          ["do", "Doing things", "አደረገ", "ጨረሰ", "አዘጋጀ", "ተዘጋጀ", "አጸዳ", "ከፈተ", "ጠበቀ", "ተጫወተ", "አለቀ", "ተበላሸ"],
          ["get", "Getting things", "በላ", "ገዛ", "ወሰደ", "አመጣ", "ያዘ", "አገኘ", "ፈለገ"],
          ["learn", "Learning and speaking", "ተማረ", "አጠና", "አነበበ", "ጻፈ", "ተናገረ", "አለ", "አየ", "አወቀ"] ] }
      ],
      practice: { what: "Old and new, near and far.", steps: [
        items("The word that doesn't belong", "Three go together. Tap the one that doesn't.", [ use("l10-vocab-p1"), use("l10-vocab-p2"), use("l10-vocab-p3"), odd(["ቁርስ", "ምሳ", "ስኳር", "ዝናብ"], 3, "**ዝናብ** is rain. The others belong on the table.", "ዝናብ") ]),
        task("Then and now", "l10-vocab-p4"),
        task("Where on the map?", "l10-vocab-p5"),
        items("Listen: old or new?", null, [ mc("Old or new?", ["old", "new"], 0, "**በድሮ ጊዜ**: in the old days.", { listen: "በድሮ ጊዜ ቤታችን ትንሽ ነበር።", word: "በድሮ ጊዜ" }), mc("Old or new?", ["old", "new"], 1, "**ዘመናዊ**: modern.", { listen: "ከተማው ዘመናዊ ሆኗል።", word: "ዘመናዊ" }), mc("What has run out?", ["sugar", "food", "time"], 0, "**ስኳር አልቋል**: the sugar has run out.", { listen: "ስኳር አልቋል።", word: "ስኳር" }) ]),
        gap("Finish the paragraph", "Shifin looks back. Two words in the box are extra.", "አንድ ___ ሆኗል። ሽፍን ብዙ ተማረች፤ አሁን ጥሩ ___ ትናገራለች። ካለፈው ዓመት ___ በአዲስ አበባ ናት። ብዙ ___ አላት። ግን ___ ሄዳ አታውቅም።", [
          ["ዓመት", "1", "**አንድ ዓመት**: one year.", "Twelve months and a bit."], ["አማርኛ", "2", "She speaks **አማርኛ**. The ending **ኛ** makes a language.", "What does she speak now?"], ["ጀምሮ", "3", "**ካለፈው ዓመት ጀምሮ**: since last year.", "Since …"], ["ጓደኛ", "4", "She has many friends: **ብዙ ጓደኛ**.", "Martha and Abebe are …"], ["ላሊበላ", "5", "She has never been to **ላሊበላ**.", "The town with the churches of rock."] ],
          ["ጦርነት", "ዝናብ"], null, "A year has passed. Shifin has learned a lot; now she speaks good Amharic. She has been in Addis Ababa since last year. She has many friends. But she has never been to Lalibela."),
        task("Ancient, modern, history", "l10-vocab-p7"),
        task("A year in one talk", "l10-vocab-p6"),
        task("Martha asks about your year", "l10-vocab-c1") ] },
      yourturn: { what: "Your own year.", steps: [
        frame("My year", "Choose what is true for you, or type your own.", "በዚህ ዓመት **አማርኛ** ተምሬያለሁ። ብዙ **መጽሐፍ** አንብቤያለሁ። **ላንጋኖ** ሄጃለሁ። ግን **ላሊበላ** ሄጄ አላውቅም።", "This year I have learned Amharic. I have read many books. I have been to Langano. But I have never been to Lalibela.", [
          ["በዚህ ዓመት {1} ተምሬያለሁ።", "This year I have learned …", ["what", ["አማርኛ", "Amharic"], ["ፊደል", "the fidel"], ["ብዙ", "a lot"]]],
          ["ብዙ {1} አንብቤያለሁ።", "I have read many …", ["to read", ["መጽሐፍ", "books"], ["ጋዜጣ", "newspapers"], ["ታሪክ", "stories"]]],
          ["{1} ሄጃለሁ።", "I have been to …", ["place", ["ላንጋኖ", "Langano"], ["መርካቶ", "Merkato"], ["ፒያሳ", "Piassa"], ["ወደ ገበያ", "the market"]]],
          ["ግን {1} ሄጄ አላውቅም።", "But I have never been to …", ["place", ["ላሊበላ", "Lalibela"], ["ጅማ", "Jimma"], ["ድሬዳዋ", "Dire Dawa"], ["ሐዋሳ", "Hawassa"]]] ]),
        aloud("Looking back", "Answer aloud, then look.", [ sp("ማርታ", "ከመቼ ጀምሮ አማርኛ ትማሪያለሽ?", "Since when have you been learning Amharic?", "ካለፈው ዓመት ጀምሮ እማራለሁ።", "I have been learning since last year."), sp("ማርታ", "ቁርስ በልተሻል?", "Have you eaten breakfast?", "አዎ፤ በልቻለሁ።", "Yes, I have."), sp("ማርታ", "ላሊበላ ሄደሽ ታውቂያለሽ?", "Have you ever been to Lalibela?", "አይ፤ ሄጄ አላውቅም።", "No, I have never been.") ]),
        task("Then and now in your town", "l10-vocab-p10") ] }
    },
    story: {
      what: "One year since the airport. Friends, coffee, memories, and no sugar.",
      episode: { what: "Five short scenes with pictures. Read, listen or both. You don't need every word.", steps: [
        intro("It is a Monday, exactly one year after Shifin came out of the airport with a very big suitcase.", "Shifin was ill; Seble and Martha looked after her, and she is well again.", [["ሽፍን", "has finished ten lessons"], ["ማርታ", "remembers everything"], ["አበበ · ሰብለ", "come to celebrate"], ["ጌታቸው", "has not forgotten her help"]], "Listen for verbs with አል at the end: ጨርሻለሁ I have finished, ደርሷል it is ready."),
        scene("Scene 1: Do you remember?", 0, 8, "Martha and Shifin look back.", "What was in the big suitcase?", mc("What was in the big suitcase?", ["clothes", "books", "coffee"], 1, "**መጽሐፍ ብቻ ነበር።** Only books!")),
        scene("Scene 2: Friends come in", 9, 18, "Abebe, Seble and Getachew arrive.", "Where has Shifin never been?", mc("Where has Shifin never been?", ["Merkato", "Piassa", "Lalibela"], 2, "**ላሊበላ ሄጄ አላውቅም።**", { word: "ላሊበላ" }), [17, "Has she ever eaten raw meat?", "Yes", "No"]),
        scene("Scene 3: Coffee without sugar", 19, 31, "Martha makes coffee for everybody.", "Will Shifin go back home?", mc("What does Shifin want to do?", ["go home next week", "stay one more year", "move to Lalibela"], 1, "**አንድ ዓመት ደግሜ መቆየት እፈልጋለሁ።**", { word: "ዓመት" })),
        scene("Scene 4: The next morning", 32, 41, "Shifin opens her book.", "What does she do before class?", mc("What does Shifin do before she goes to class?", ["She eats breakfast.", "She goes to the market.", "She sleeps again."], 0, "**ቁርስ በልቼ እመጣለሁ።**", { word: "ቁርስ" })),
        scene("Scene 5: Little by little", 42, 46, "A home in Addis Ababa.", "What does the proverb say?", mc("Martha's proverb: what does the egg do, little by little?", ["It walks.", "It breaks.", "It sings."], 0, "Little by little, the egg walks on its own legs. So does your Amharic.")),
        expr() ] },
      comprehension: { what: "Did you follow it?", steps: [
        items("True or false?", null, [ use("l10-story-q3"), use("l10-story-q4"), use("l10-story-q5"), tf("ሽፍን በአዲስ አበባ ጓደኞች አሏት።", "Shifin has friends in Addis Ababa.", true, "**ጓደኞችም አሏት።** And a home.", { word: "ጓደኛ" }), tf("ጌታቸው አልመጣም።", "Getachew did not come.", false, "**አበበና ሰብለ መጡ። ጌታቸውም መጣ።**") ]),
        items("Who said it?", null, [ use("l10-story-q1"), use("l10-story-q2"), who("ቡናው ደርሷል! ቁጭ በሉ።", "The coffee is ready! Sit down.", 1, "Martha calls everyone to the table."), who("እንኳን ደስ አለሽ ሽፍን! አንድ ዓመት!", "Congratulations, Shifin! One year!", 2, "Abebe, as he comes in.") ]),
        match("What belongs together?", "Join the two halves.", [["ቡናው", "ደርሷል"], ["ስኳር", "አልቋል"], ["አንድ ዓመት", "ሆኗል"], ["አሥር ትምህርት", "ጨርሻለሁ"], ["ላሊበላ ሄጄ", "አላውቅም"]], "These are the verbs of the lesson: something has happened, and it matters now."),
        items("Read it again", "Short answers.", [ use("l10-story-q6"), use("l10-story-q7"), use("l10-story-q8") ]),
        task("Put the year in order", "l10-story-q9") ] },
      further: { what: "Ask, give your opinion, and a short note about languages.", steps: [
        aloud("You ask the questions", "Interview Shifin. Ask aloud, then look.", [ ask("Ask **since when** she has been learning Amharic.", "ከመቼ ጀምሮ አማርኛ ትማሪያለሽ?", "Since when have you been learning Amharic?"), ask("Ask **if she has ever been to Lalibela**.", "ላሊበላ ሄደሽ ታውቂያለሽ?", "Have you ever been to Lalibela?"), ask("Ask **if the coffee is ready**.", "ቡናው ደርሷል?", "Is the coffee ready?"), ask("Ask **if she remembers**.", "ታስታውሻለሽ?", "Do you remember?") ]),
        task("Your opinion", "l10-story-x2"),
        note("Note: many languages", [["አማርኛ፣ ኦሮምኛ፣ ትግርኛ …", "More than eighty languages are spoken in Ethiopia. The ending ኛ makes the name of a language. Ge'ez is the old language of the church, and its letters became the fidel."]], [ mc("Which word is a language?", ["ትግራይ", "ትግርኛ", "ክልል"], 1, "**ትግርኛ** ends in **ኛ**. ትግራይ is the region.", { word: "ትግርኛ" }), mc("Where would you hear **ግዕዝ** today?", ["in church", "at the market", "on the telephone"], 0, "It is used in the church.", { word: "ግዕዝ" }) ]),
        task("Her second year", "l10-story-x1") ] }
    },
    grammar: [
      { title: "Having gone, having eaten", am: "ሄጄ፣ በልቼ", what: "Two actions, one person, one smooth sentence.",
        explain: { what: "The first verb gets a short form; only the last verb tells the time.", steps: [
          tap("Find it in the story", "Tap the line that fits.", [3, 5, 6, 36, 41], [["I **went** to the airport and waited.", 3, "አየር ማረፊያ **ሄ[ጄ]** ጠበቅኩሽ።"], ["We **took** a taxi and went.", 5, "ታክሲ **ይዘ[ን]** … ሄድን።"], ["I **will eat** breakfast and come.", 36, "ቁርስ **በል[ቼ]** እመጣለሁ።"], ["Shifin **ate** breakfast and went.", 41, "ቁርስ **በል[ታ]** … ሄደች።"]]),
          anim("Two sentences become one", [["a:ቤት s:ሄድኩ c:። d:ምሳ_በላሁ", "**I went home. I ate lunch.**", "ቤት ሄድኩ። ምሳ በላሁ"], ["a:ቤት s:ሄጄ* d:ምሳ_በላሁ", "**ሄጄ**, having gone: **I went home and ate lunch**.", "ቤት ሄጄ ምሳ በላሁ"], ["a:ቤት s:ሄጄ d:ምሳ_እበላለሁ*", "Change only the last verb: **I will go home and eat lunch**.", "ቤት ሄጄ ምሳ እበላለሁ"], ["a:ፒያሳ s:ሄጄ b:ምሳ_በልቼ* d:እመጣለሁ", "You can make the chain longer: **go to Piassa, eat lunch and come back**.", "ፒያሳ ሄጄ ምሳ በልቼ እመጣለሁ"]]),
          table("Every person", "The person is at the end. There is no time in it.", ["", "having gone", "having eaten"], [["I", "ሄ[ጄ]", "በል[ቼ]"], ["you, a man", "ሄደ[ህ]", "በልተ[ህ]"], ["you, a woman", "ሄደ[ሽ]", "በልተ[ሽ]"], ["he", "ሄ[ዶ]", "በል[ቶ]"], ["she", "ሄ[ዳ]", "በል[ታ]"], ["we", "ሄደ[ን]", "በልተ[ን]"], ["you all", "ሄዳ[ችሁ]", "በልታ[ችሁ]"], ["they", "ሄደ[ው]", "በልተ[ው]"]], { more: "l10-g1", warn: "**ይዤ**, having held, is how you say “with” for a thing you carry: መጽሐፍ **ይዤ** እሄዳለሁ." }),
          items("Listen: before or later?", "The last verb tells you.", [ mc("Before, or later?", ["it happened before", "it will happen later"], 1, "**እመጣለሁ**: I will come.", { listen: "ወደ ቤት ሄጄ እመጣለሁ።" }), mc("Before, or later?", ["it happened before", "it will happen later"], 0, "**ሄድኩ**: I went.", { listen: "ልብስ ገዝቼ ወደ ቤት ሄድኩ።" }), mc("Who ate breakfast?", ["I", "she", "we"], 1, "**በልታ**: having eaten, she.", { listen: "ቁርስ በልታ ሄደች።" }) ]) ] },
        practice: { what: "Make the short form, then join.", steps: [
          items("Which form?", null, [ use("l10-g1-1"), use("l10-g1-2") ]),
          task("Having gone", "l10-g1-3"), task("Having come back", "l10-g1-4"), task("Having seen", "l10-g1-5"), task("Change the person", "l10-g1-6"), task("Change the person", "l10-g1-7"), task("Join them", "l10-g1-8"), task("Join them", "l10-g1-9"), task("Into English", "l10-g1-10"), task("Into English", "l10-g1-11") ] },
        communicate: { what: "Tell people your plan in one breath.", steps: [
          aloud("In one sentence", "Say both actions together, then look.", [ ask("**Eat breakfast**, then go to work.", "ቁርስ በልቼ ወደ ሥራ እሄዳለሁ።", "I will eat breakfast and go to work."), ask("**Finish your work**, then go home.", "ሥራዬን ጨርሼ ወደ ቤት እመለሳለሁ።", "I will finish my work and go back home."), ask("**You bought clothes** at Merkato and went home.", "ከመርካቶ ልብስ ገዝቼ ወደ ቤት ሄድኩ።", "I bought clothes at Merkato and went home.") ]),
          task("Four chains", "l10-g1-12") ] } },
      { title: "I have finished", am: "ጨርሻለሁ", what: "It has happened, and it matters now.",
        explain: { what: "Add **አለሁ** to the short form.", steps: [
          anim("I have finished", [["s:ጨረስኩ", "**I finished**. Over and done.", "ጨረስኩ"], ["s:ጨርሼ", "**having finished**.", "ጨርሼ"], ["s:ጨርሻ* e:ለሁ*", "With **አለሁ** it melts together: **I have finished**. I am free now!", "ጨርሻለሁ"], ["s:በልቻ* e:ለሁ", "**I have eaten.** I'm not hungry now.", "በልቻለሁ"], ["s:ሄጃ* e:ለሁ", "**I have gone.**", "ሄጃለሁ"]]),
          table("Every person", "The question and the answer use the same form.", ["", "have finished", "have eaten"], [["I", "ጨርሻ[ለሁ]", "በልቻ[ለሁ]"], ["you, a man", "ጨርሰ[ሃል]", "በልተ[ሃል]"], ["you, a woman", "ጨርሰ[ሻል]", "በልተ[ሻል]"], ["he, it", "ጨር[ሷል]", "በል[ቷል]"], ["she", "ጨርሳ[ለች]", "በልታ[ለች]"], ["we", "ጨርሰ[ናል]", ""], ["you all", "ጨርሳ[ችኋል]", ""], ["they", "ጨርሰ[ዋል]", ""]], { more: "l10-g2" }),
          still("Four you will hear every day", "Things that are ready, gone or broken.", [["the coffee is ready: it has arrived", "ቡናው ደር**ሷል**።"], ["the sugar has run out", "ስኳር አል**ቋል**።"], ["the telephone has broken down", "ስልኩ ተበላሽ**ቷል**።"], ["I am sitting: I have sat down", "ቁጭ **ብያለሁ**።"]], { from: { am: "ብዙ **ተምሬያለሁ**። ግን ገና ብዙ አለ።", en: "I have learned a lot. But there is still a lot." } }),
          items("Listen: what is the news?", null, [ mc("What has happened?", ["The guests have come.", "The guests have left.", "The guests are late."], 0, "**መጥተዋል**: they have come.", { listen: "እንግዶች መጥተዋል።", word: "እንግዳ" }), mc("What has happened?", ["It has stopped raining.", "It has started to rain."], 1, "**ዝናብ መጥቷል**: the rain has come.", { listen: "ዝናብ መጥቷል።", word: "ዝናብ" }), mc("Has he finished?", ["yes", "no"], 0, "**ጨርሷል**: he has finished.", { listen: "ጨርሷል።", word: "ጨረሰ" }) ]) ] },
        practice: { what: "Answer, fill in, then change.", steps: [
          items("Which one?", null, [ use("l10-g2-1"), use("l10-g2-2") ]),
          task("Have you finished?", "l10-g2-3"), task("Are you ready?", "l10-g2-4"), task("Have you gone?", "l10-g2-5"), task("Rain, sugar, telephone", "l10-g2-6"), task("I have …", "l10-g2-7"), task("From ate to have eaten", "l10-g2-8"), task("Into English", "l10-g2-9"), task("Is lunch ready?", "l10-g2-10") ] },
        communicate: { what: "Get ready with somebody.", steps: [
          role("The guests are coming", "Martha checks if everything is ready. Say each answer aloud, then choose or type it.", "ማርታ", { a: ["ሽፍን፣ ተዘጋጅተሻል?", "Shifin, are you ready?", ["አዎ፤ ተዘጋጅቻለሁ።", "Yes, I'm ready.", "b"], ["አዎ፤ ሥራዬን ጨርሻለሁ።", "Yes, I have finished my work.", "b"]], b: ["ምሳ ደርሷል?", "Is lunch ready?", "አዎ፤ ደርሷል።", "c"], c: ["ስኳር አለ?", "Is there sugar?", ["አይ፤ ስኳር አልቋል።", "No, the sugar has run out.", "d"], ["አዎ፤ ዕቃውን አምጥቻለሁ።", "Yes, I have brought the things.", "d"]], d: ["እሺ። እንግዶች መጥተዋል! የት ነሽ?", "All right. The guests have come! Where are you?", "በር ላይ ቆሜያለሁ።", "e"], e: ["በጣም ጥሩ!", "Very good!"] }),
          task("Six things you have done today", "l10-g2-11") ] } },
      { title: "Since, and have you ever?", am: "ጀምሮ፣ ታውቃለህ", what: "Talk about a long time, and about a whole life.",
        explain: { what: "A frame for “since”, and a question with “know”.", steps: [
          anim("Have you ever …?", [["a:ላሊበላ s:ሄደሽ", "**having gone to Lalibela**, you", "ላሊበላ ሄደሽ"], ["a:ላሊበላ s:ሄደሽ c:ታውቂያለሽ*", "“… do you know it?”: **Have you ever been to Lalibela?**", "ላሊበላ ሄደሽ ታውቂያለሽ"], ["a:ላሊበላ s:ሄጄ* c:አላውቅም*", "**I have never been to Lalibela.** Both words change.", "ላሊበላ ሄጄ አላውቅም"]]),
          table("Since", "**ከ** in front, **ጀምሮ** behind.", ["", "", "example"], [["since yesterday", "[ከ]ትላንት [ጀምሮ]", "**ከ**ትላንት **ጀምሮ** ቡና አልጠጣሁም።"], ["since last year", "[ካ]ለፈው ዓመት [ጀምሮ]", "**ካ**ለፈው ዓመት **ጀምሮ** እማራለሁ።"], ["since you came", "[ከ]መጣሽ [ጀምሮ]", "**ከ**መጣሽ **ጀምሮ** ጓደኛዬ ነሽ።"], ["since when?", "[ከ]መቼ [ጀምሮ]", "**ከ**መቼ **ጀምሮ** አማርኛ ትማሪያለሽ?"]], { more: "l10-g3" }),
          table("Have you ever?", "Ask a man, ask a woman, answer for yourself.", ["", "eaten", "been there"], [["to a man", "በልተ[ህ ታውቃለህ]?", "ሄደ[ህ ታውቃለህ]?"], ["to a woman", "በልተ[ሽ ታውቂያለሽ]?", "ሄደ[ሽ ታውቂያለሽ]?"], ["I never have", "በል[ቼ አላውቅም]።", "ሄ[ጄ አላውቅም]።"], ["I have", "በልቻለሁ።", "ሄጃለሁ።"]]),
          items("Listen", null, [ mc("Since when?", ["since yesterday", "since last year", "since this morning"], 1, "**ካለፈው ዓመት ጀምሮ**: since last year.", { listen: "ካለፈው ዓመት ጀምሮ አማርኛ እማራለሁ።", word: "ጀምሮ" }), mc("Has the person ever eaten raw meat?", ["yes", "no, never"], 1, "**በልቼ አላውቅም**: I never have.", { listen: "ጥሬ ሥጋ በልቼ አላውቅም።", word: "ጥሬ ሥጋ" }) ]) ] },
        practice: { what: "Build the frame, then ask.", steps: [
          items("Which one?", null, [ use("l10-g3-1"), use("l10-g3-2") ]),
          task("Since …", "l10-g3-3"), task("Have you ever been to Lalibela?", "l10-g3-4"), task("No, never", "l10-g3-5"), task("Into English", "l10-g3-6"), task("Since last year", "l10-g3-7") ] },
        communicate: { what: "Find out what people have done.", steps: [
          aloud("Have you ever?", "Ask or answer aloud, then look.", [ sp("አበበ", "ጥሬ ሥጋ በልተሽ ታውቂያለሽ?", "Have you ever eaten raw meat?", "አይ፤ በልቼ አላውቅም።", "No, I never have."), ask("Ask **Abebe** if he has ever been to Lalibela.", "ላሊበላ ሄደህ ታውቃለህ?", "Have you ever been to Lalibela?"), ask("Tell Martha: **since you came, I have been glad**.", "ከመጣሽ ጀምሮ ደስ ብሎኛል።", "Since you came I have been glad.") ]),
          task("Six questions", "l10-g3-8") ] } },
      { title: "He had already gone", am: "ሄዶ ነበር", what: "One step further back in time.",
        explain: { what: "Put **ነበር** after the short form.", steps: [
          still("One verb, four times", "**ነበር** pushes it back. It never changes.", [["I went", "ሄድኩ"], ["I have gone", "ሄ**ጃለሁ**"], ["I had gone", "ሄጄ **ነበር**"], ["I used to go", "እሄድ **ነበር**"]], { from: { am: "በጣም **አምረሽ ነበር**።", en: "You looked beautiful." }, more: "l10-g4" }),
          items("Listen: what happened first?", null, [ mc("When I arrived, where was he?", ["still there", "already gone"], 1, "**ሄዶ ነበር**: he had gone.", { listen: "እኔ ስደርስ ሄዶ ነበር።" }), mc("Was the person hungry?", ["yes", "no, they had eaten"], 1, "**በልቼ ነበር**: I had eaten.", { listen: "ምሳ በልቼ ነበር።", word: "ምሳ" }) ]) ] },
        practice: { what: "Choose and change.", steps: [
          items("Which one?", null, [ use("l10-g4-1"), use("l10-g4-2"), use("l10-g4-3"), use("l10-g4-6") ]),
          task("One step back", "l10-g4-4"), task("One step back", "l10-g4-5") ] },
        communicate: { what: "Too late!", steps: [
          aloud("It had already happened", "Say it aloud, then look.", [ ask("You arrived, but **Martha had gone**.", "እኔ ስደርስ ማርታ ሄዳ ነበር።", "When I arrived, Martha had gone."), ask("Abebe offers lunch, but **you had eaten**.", "ምሳ በልቼ ነበር።", "I had eaten lunch.") ]),
          task("Four pairs", "l10-g4-7") ] } }
    ],
    together: {
      what: "Use the whole lesson: tell your year, write a letter home, then review.",
      speaking: { title: "Speaking: a year to remember", what: "First an interview, then your own story.", steps: [
        role("An interview", "Ato Getachew asks about your year in Addis Ababa. Say each answer aloud, then choose or type it.", "ጌታቸው", { a: ["ሽፍን፣ ከመቼ ጀምሮ እዚህ ነሽ?", "Shifin, since when have you been here?", "ካለፈው ዓመት ጀምሮ እዚህ ነኝ።", "b"], b: ["ምን ተምረሻል?", "What have you learned?", ["አማርኛ ተምሬያለሁ።", "I have learned Amharic.", "c"], ["ፊደል አውቄያለሁ።", "I have got to know the fidel.", "c"]], c: ["የት የት ሄደሽ ታውቂያለሽ?", "Where have you been?", ["ላንጋኖ ሄጃለሁ።", "I have been to Langano.", "d"], ["መርካቶ ሄጃለሁ።", "I have been to Merkato.", "d"]], d: ["ላሊበላስ?", "And Lalibela?", "ላሊበላ ሄጄ አላውቅም።", "e"], e: ["በሚቀጥለው ዓመት ምን ታደርጊያለሽ?", "What will you do next year?", "ላሊበላ እሄዳለሁ፤ ብዙ እማራለሁ።", "f"], f: ["በጣም ጥሩ! ቀስ በቀስ።", "Very good! Little by little."] }),
        write("My year", "Tell about your year: what you have done, what you have learned, where you have been, what you have never done. Save it, record it, then try once without reading.", "በዚህ ዓመት ብዙ ተምሬያለሁ።\nአሥር ትምህርት ጨርሻለሁ።\nወደ ላንጋኖ ሄጃለሁ።\nመርካቶ ሄጄ ልብስ ገዛሁ።\nብዙ ጓደኛ አግኝቻለሁ።\nግን ላሊበላ ሄጄ አላውቅም።", "This year I have learned a lot. I have finished ten lessons. I have been to Langano. I went to Merkato and bought clothes. I have made many friends. But I have never been to Lalibela.", ["Three things I have done, with አለሁ.", "Two actions joined in one sentence.", "One thing I have never done.", "I could tell it without reading every word."], { rows: 7, modelAfter: true, plan: ["**The year.** በዚህ ዓመት …", "**I have done.** … ጨርሻለሁ, … ተምሬያለሁ", "**Two in one.** … ሄጄ … ገዛሁ", "**Never.** … ሄጄ አላውቅም"] }) ] },
      writing: { title: "Writing: a letter home", what: "A year abroad in one letter, from a plan.", steps: [
        write("A letter home", "You have been in Addis Ababa for a year. Write home: since when, what you have done, what you have never done, and what comes next. Nine or ten sentences.", "ሰላም!\nካለፈው ዓመት ጀምሮ በአዲስ አበባ ነኝ።\nአማርኛ ተምሬያለሁ። ፊደል አውቄያለሁ።\nብዙ ጓደኛ አግኝቻለሁ። ወደ ላንጋኖ ሄጃለሁ።\nባለፈው ወር መርካቶ ሄጄ ልብስ ገዛሁ።\nየአበበን ሠርግ አይቼ በጣም ደስ ብሎኛል።\nግን ላሊበላ ሄጄ አላውቅም።\nበሚቀጥለው ዓመት ላሊበላ እሄዳለሁ።\nይኸው ነው። አመሰግናለሁ።", "Hello! Since last year I have been in Addis Ababa. I have learned Amharic. I have got to know the fidel. I have made many friends. I have been to Langano. Last month I went to Merkato and bought clothes. I saw Abebe's wedding and was very glad. But I have never been to Lalibela. Next year I will go to Lalibela. That is all. Thank you.", ["Since when, with ከ … ጀምሮ.", "Four things I have done.", "Two sentences that join two actions.", "One thing I have never done, and one plan."], { rows: 10, modelAfter: true, plan: ["**Greeting.** ሰላም!", "**Since when.** … ጀምሮ … ነኝ", "**What I have done.** … ሄጃለሁ", "**Two in one.** … ሄጄ … ገዛሁ", "**Never.** … አላውቅም", "**Next year.** በሚቀጥለው ዓመት …", "**Close.** ይኸው ነው።"], links: [["ግን", "but"], ["ከዚያ", "then"], ["ስለዚህ", "so"]] }) ] }
    }
  });
})();
