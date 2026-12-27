/* Lesson 8 in four sections. Uses the words, story and grammar of lesson08.js; helpers are in chapter-kit.js. */
(function () {
  const Kit = window.Kit, { mc, tf, tfl, ty, odd, sp, ask, pic, items, order, match, gap, tap, anim, still, table, build, aloud, frame, write, scene, note, use, task, role, intro, expr } = Kit;
  const who = Kit.who(["ሽፍን", "ማርታ", "ጌታቸው"]);
  Kit.chapter({
    lesson: 8, title: "Getachew's week", goal: "Say what you have and what you have to do, ask how many and how much, and find a time to meet.",
    short: { "መርካቶ": "Merkato, the great market", "ብር": "birr", "ምን ያህል": "how much", "ስንት": "how many", "ዕለት": "day, after its name", "ትርፍ": "profit; spare", "ማንም": "anyone; no one", "ምንም": "anything; nothing", "አለኝ": "I have", "አለሽ": "you have, to a woman", "አለህ": "you have, to a man", "አለዎት": "you have, polite", "ነበረህ": "you had, to a man", "አለብኝ": "I have to", "አለብህ": "you have to, to a man", "ነበረብኝ": "I had to", "ነበረብሽ": "you had to, to a woman", "የለብኝም": "I don't have to", "ሐኪም ቤት": "clinic" },
    vocabulary: {
      decks: [
        { title: "work and money", decks: [
          ["work", "At work", "ሥራ", "ቢሮ", "ሠራተኛ", "ስብሰባ", "ቀጠሮ", "ሐኪም ቤት", "ሥራ ፈላጊ", "እረፍት", "ወንበር", "ጠረጴዛ"],
          ["market", "At the market", "ገበያ", "መርካቶ", "ሱቅ", "ዕቃ", "ዋጋ", "ገንዘብ", "ብር", "ትርፍ", "ደንበኛ", "ነጋዴ", "ገበሬ", "እህል"],
          ["life", "People and places", "ልጅ", "ወንድም", "እኅት", "ጓደኛ", "ሰው", "ከተማ", "አፍሪካ", "መኪና", "ቡና"] ] },
        { title: "the week", decks: [
          ["days", "When?", "ሰኞ", "ሮብ", "ቅዳሜና እሑድ", "ዕለት", "ሳምንት", "ወር", "ትላንት", "ነገ", "ከነገ ወዲያ"],
          ["hours", "Time of day", "ጠዋት", "ከሰዓት በኋላ", "ማታ", "ጊዜ", "ሁልጊዜ", "ቶሎ"] ] },
        { title: "how much?", decks: [
          ["much", "How many, how much", "ስንት", "ምን ያህል", "ብዙ", "በቂ", "ብቻ", "ሁሉ", "ሌላ", "ማንም", "ምንም"] ] },
        { title: "have and have to", decks: [
          ["have", "To have", "አለኝ", "አለህ", "አለሽ", "አለው", "አላት", "አለን", "አለዎት", "የለኝም", "ነበረኝ", "ነበረህ"],
          ["must", "To have to", "አለብኝ", "አለብህ", "የለብኝም", "ነበረብኝ", "ነበረብሽ"] ] }
      ],
      practice: { what: "Work, money and the days of the week.", steps: [
        items("The word that doesn't belong", "Three go together. Tap the one that doesn't.", [ use("l08-vocab-p1"), use("l08-vocab-p2"), use("l08-vocab-p3"), odd(["ጠዋት", "ማታ", "ከሰዓት በኋላ", "ዋጋ"], 3, "**ዋጋ** is a price. The others are times of the day.", "ዋጋ") ]),
        task("Work and money", "l08-vocab-p4"),
        items("Listen to the diary", "What is in the week?", [ mc("What is there this evening?", ["an appointment", "a meeting", "a break"], 1, "**ስብሰባ**: a meeting.", { listen: "ማታ ስብሰባ አለብኝ።", word: "ስብሰባ" }), mc("When is the appointment?", ["tomorrow", "yesterday", "the day after tomorrow"], 2, "**ከነገ ወዲያ**: the day after tomorrow.", { listen: "ከነገ ወዲያ ቀጠሮ አለብኝ።", word: "ከነገ ወዲያ" }), mc("Is there enough time?", ["yes", "no"], 1, "**በቂ ጊዜ የለኝም**: not enough time.", { listen: "በቂ ጊዜ የለኝም።", word: "በቂ" }) ]),
        gap("Finish the paragraph", "A trader in Merkato. Two words in the box are extra.", "ወንድሜ ___ ነው። በመርካቶ ትልቅ ___ አለው። አራት ___ አለው። ብዙ ደንበኛ አለ፤ ስለዚህ በቂ ___ የለውም። ቅዳሜና እሑድ ግን ___ አለው።", [
          ["ነጋዴ", "1", "He buys and sells: **ነጋዴ**.", "What is his job?"], ["ሱቅ", "2", "**ሱቅ**: a shop.", "Where does he sell?"], ["ሠራተኛ", "3", "Four workers: **አራት ሠራተኛ**. After a number the word stays singular.", "Who works for him?"], ["ጊዜ", "4", "**በቂ ጊዜ የለውም**: he doesn't have enough time.", "Many customers, so there is not enough …"], ["እረፍት", "5", "**እረፍት**: a break.", "What is nice at the weekend?"] ],
          ["አፍሪካ", "ስብሰባ"], null, "My brother is a trader. He has a big shop in Merkato. He has four workers. There are many customers, so he does not have enough time. But at the weekend he has a break.", "አለሙ"),
        task("Question and answer", "l08-vocab-p5"),
        task("Plans for the week", "l08-vocab-p6"),
        task("Find a time to meet", "l08-vocab-c1") ] },
      yourturn: { what: "Your own week.", steps: [
        frame("My week", "Choose what is true for you, or type your own.", "ሰኞ **ስብሰባ** አለብኝ። በዚህ ሳምንት **ብዙ ሥራ** አለኝ። **ቅዳሜ** ምንም የለብኝም። **ሁለት ወንድም** አለኝ።", "On Monday I have a meeting. This week I have a lot of work. On Saturday I have nothing on. I have two brothers.", [
          ["ሰኞ {1} አለብኝ።", "On Monday I have …", ["in the diary", ["ስብሰባ", "a meeting"], ["ቀጠሮ", "an appointment"], ["ትምህርት", "class"], ["ብዙ ሥራ", "a lot of work"]]],
          ["በዚህ ሳምንት {1} አለኝ።", "This week I have …", ["how much", ["በቂ ጊዜ", "enough time"], ["ትንሽ ጊዜ", "a little time"], ["እረፍት", "a break"]]],
          ["{1} ምንም የለብኝም።", "On … I have nothing on.", ["day", ["ቅዳሜ", "Saturday"], ["እሑድ", "Sunday"], ["ዓርብ", "Friday"]]],
          ["{1} አለኝ።", "I have …", ["family", ["ሁለት ወንድም", "two brothers"], ["አንድ እኅት", "one sister"], ["ሁለት ልጅ", "two children"], ["ብዙ ጓደኛ", "many friends"]]] ]),
        aloud("Are you free?", "Answer aloud, then look.", [ sp("ማርታ", "ነገ ሥራ አለብሽ?", "Do you have work tomorrow?", "አዎ፤ ብዙ ሥራ አለብኝ።", "Yes, I have a lot of work."), sp("ማርታ", "ቅዳሜስ?", "And Saturday?", "ቅዳሜ ምንም የለብኝም።", "On Saturday I have nothing on."), sp("ማርታ", "ስንት ወንድም አለሽ?", "How many brothers do you have?", "ሁለት ወንድም አለኝ።", "I have two brothers.") ]),
        task("What you have", "l08-vocab-p10") ] }
    },
    story: {
      what: "Dr Getachew has thirty patients, two appointments and a shop. Shifin helps.",
      episode: { what: "Five short scenes with pictures. Read, listen or both. You don't need every word.", steps: [
        intro("It is Monday morning at Ato Getachew's clinic. Shifin looks in, and finds a very tired doctor.", "Shifin had dinner in Piassa with her friends and learned to eat with her hand.", [["ጌታቸው", "Martha's father; a doctor with a shop"], ["ሽፍን", "has time to help"], ["ማርታ", "tells her father to rest"]], "Listen for the small ብ: አለኝ, I have; አለብኝ, I have to."),
        scene("Scene 1: No time", 0, 12, "Getachew talks about his week.", "What else does he have?", mc("What does Getachew have besides the clinic?", ["a shop", "a restaurant", "a farm"], 0, "**ግን ሱቅም አለኝ።** It sells medicine.", { word: "ሱቅ" }), [5, "Is tomorrow a free day for him?", "Yes", "No"]),
        scene("Scene 2: You have to rest", 13, 21, "Martha comes in.", "Who will go to Merkato?", mc("Who will go to Merkato?", ["Getachew alone", "Shifin and Martha", "one of the workers"], 1, "Shifin offers to help, and Martha says **አብሬሽ እሄዳለሁ**: I'll go with you.", { word: "መርካቶ" })),
        scene("Scene 3: Merkato", 22, 26, "The great market.", "What can you not find there?", mc("What can you not find in Merkato?", ["spices", "leather", "nothing: there is everything"], 2, "**መርካቶ የሌለ ነገር የለም።**", { word: "ምንም" })),
        scene("Scene 4: The work is done", 27, 38, "Evening at Getachew's house.", "Who has no time on Saturday?", mc("Who has no time on Saturday?", ["Getachew", "Shifin", "Martha"], 2, "**ቅዳሜ ትምህርት አለብኝ። ጊዜ የለኝም!**", { word: "ጊዜ" })),
        scene("Scene 5: Everybody needs a rest", 39, 44, "They are still talking.", "How many appointments does Shifin have?", mc("How many appointments does Shifin have?", ["two", "three", "ten"], 1, "**ሦስት ቀጠሮ አለኝ።** But she has enough time.", { word: "ቀጠሮ" })),
        expr() ] },
      comprehension: { what: "Did you follow it?", steps: [
        items("True or false?", null, [ use("l08-story-q3"), use("l08-story-q4"), use("l08-story-q5"), tf("ጌታቸው አራት ሠራተኛ አለው።", "Getachew has four workers.", true, "**አራት ሠራተኛ አለኝ**, but one is away this month.", { word: "ሠራተኛ" }), tf("ቅዳሜ ጌታቸው ወደ ሱቁ መሄድ አለበት።", "On Saturday Getachew has to go to the shop.", false, "**እኔ መሄድ የለብኝም።** The workers are there.") ]),
        items("Who said it?", null, [ use("l08-story-q1"), use("l08-story-q2"), who("ይህ ገበያ ስንት ክፍል አለው?", "How many sections does this market have?", 0, "Shifin sees Merkato for the first time."), who("ቡና ብቻ እጠጣለሁ!", "I will only drink coffee!", 2, "Getachew's plan for Saturday.") ]),
        match("What belongs together?", "Join the two halves.", [["ዛሬ", "ሃያ ታካሚ አለኝ"], ["ማታ", "ስብሰባ አለብኝ"], ["ትላንት", "ጊዜ አልነበረኝም"], ["ከጥምቀት በኋላ", "እረፍት አለኝ"], ["ቅዳሜ", "ምንም የለብኝም"]], "All of these are Getachew's words about his own week."),
        items("Read it again", "Short answers.", [ use("l08-story-q6"), use("l08-story-q7"), use("l08-story-q8") ]),
        task("Put the week in order", "l08-story-q9") ] },
      further: { what: "Ask, give your opinion, and a short note about the market.", steps: [
        aloud("You ask the questions", "You meet Ato Getachew. Be polite, ask aloud, then look.", [ ask("Ask **how many workers** he has.", "ስንት ሠራተኛ አለዎት?", "How many workers do you have?"), ask("Ask **how many patients** he had yesterday.", "ትላንት ስንት ታካሚ ነበረዎት?", "How many patients did you have yesterday?"), ask("Ask **if he has work on Saturday**.", "ቅዳሜ ሥራ አለብዎት?", "Do you have work on Saturday?"), ask("Offer your help.", "መርዳት እችላለሁ።", "I can help.") ]),
        task("Your opinion", "l08-story-x2"),
        note("Note: Merkato", [["መርካቶ", "It is often called the biggest open market in Africa. Each kind of goods has its own part: grain, spices, clothes, metal, leather. You agree on the price by talking."]], [ mc("You want to buy grain. Which word do you look for?", ["እህል", "ቆዳ", "ብረት"], 0, "**እህል** is grain.", { word: "እህል" }), mc("You want to know how much money it costs. Which word is the price?", ["ዕቃ", "ዋጋ", "ትርፍ"], 1, "**ዋጋ** is the price, **ዕቃ** the goods.", { word: "ዋጋ" }) ]),
        task("Next week", "l08-story-x1") ] }
    },
    grammar: [
      { title: "I have", am: "አለኝ", what: "“There is to me”: አለ with a person at the end.",
        explain: { what: "Start from አለ and add a person, then the past.", steps: [
          tap("Find it in the story", "Tap the line that fits.", [4, 10, 15, 23, 40], [["Today **I have** twenty patients.", 4, "ሃያ ታካሚ **አለ[ኝ]**።"], ["**We have** many customers.", 10, "ብዙ ደንበኛ **አለ[ን]**።"], ["**I had** thirty.", 15, "ሠላሳ **ነበረ[ኝ]**።"], ["How many sections **does it have**?", 23, "ስንት ክፍል **አለ[ው]**?"]]),
          anim("There is to me", [["a:ጊዜ s:አለ", "**there is time**.", "ጊዜ አለ"], ["a:ጊዜ s:አለ e:ኝ*", "“There is time to me”: **I have time**.", "ጊዜ አለኝ"], ["a:ጊዜ s:አለ e:ሽ*", "**you have time**, to a woman.", "ጊዜ አለሽ"], ["a:ጊዜ s:የለ* e:ኝ z:ም*", "**I have no time**: **የለ** and **ም** go round the person.", "ጊዜ የለኝም"], ["a:ጊዜ s:ነበረ* e:ኝ", "**I had time.**", "ጊዜ ነበረኝ"], ["a:ጊዜ p:አል* s:ነበረ e:ኝ z:ም*", "**I had no time.**", "ጊዜ አልነበረኝም"]]),
          table("Every person", "One set of endings for all three.", ["", "have", "don't have", "had"], [["I", "አለ[ኝ]", "የለ[ኝ]ም", "ነበረ[ኝ]"], ["you, a man", "አለ[ህ]", "የለ[ህ]ም", "ነበረ[ህ]"], ["you, a woman", "አለ[ሽ]", "የለ[ሽ]ም", "ነበረ[ሽ]"], ["you, polite", "አለ[ዎት]", "የለ[ዎት]ም", "ነበረ[ዎት]"], ["he, it", "አለ[ው]", "የለ[ው]ም", "ነበረ[ው]"], ["she", "አላ[ት]", "የላ[ት]ም", "ነበራ[ት]"], ["we", "አለ[ን]", "የለ[ን]ም", "ነበረ[ን]"], ["you all", "አላ[ችሁ]", "የላ[ችሁ]ም", "ነበራ[ችሁ]"], ["they", "አላ[ቸው]", "የላ[ቸው]ም", "ነበራ[ቸው]"]], { more: "l08-g1", warn: "አለ**ሁ** means I am here. አለ**ኝ** means I have." }),
          items("Listen: who has it?", null, [ mc("Who has two children?", ["I", "she", "we"], 0, "**አለኝ**: I have.", { listen: "ሁለት ልጅ አለኝ።", word: "አለኝ" }), mc("Who has no car?", ["he", "she", "they"], 0, "**የለውም**: he doesn't have.", { listen: "መኪና የለውም።" }), mc("Now, or before?", ["now", "before"], 1, "**ነበረኝ**: I had.", { listen: "ብዙ ጊዜ ነበረኝ።", word: "ነበረኝ" }) ]) ] },
        practice: { what: "Choose the person, then change the time.", steps: [
          items("Which one?", null, [ use("l08-g1-1"), use("l08-g1-2") ]),
          task("Who has it?", "l08-g1-3"), task("Nobody has it", "l08-g1-4"), task("In the past", "l08-g1-5"), task("From now to before", "l08-g1-7"), task("Do you have children?", "l08-g1-8"), task("She had two cars", "l08-g1-9"), task("They have none", "l08-g1-10") ] },
        communicate: { what: "Talk about family and things.", steps: [
          aloud("Do you have …?", "Answer aloud with the truth, or use the model.", [ sp("ማርታ", "ስንት ልጅ አለሽ?", "How many children do you have?", "ልጅ የለኝም።", "I have no children."), sp("ማርታ", "መኪና አለሽ?", "Do you have a car?", "አዎ፤ ትንሽ መኪና አለኝ።", "Yes, I have a small car."), sp("ማርታ", "ትላንት ጊዜ ነበረሽ?", "Did you have time yesterday?", "አይ፤ ጊዜ አልነበረኝም።", "No, I had no time.") ]),
          task("Have and have not", "l08-g1-11") ] } },
      { title: "I have to", am: "አለብኝ", what: "One small **ብ** turns “I have” into “I have to”.",
        explain: { what: "Put the ብ in, then look at both families together.", steps: [
          anim("To me, on me", [["s:አለ e:ኝ", "**I have**: “it is to me”.", "አለኝ"], ["s:አለ m:ብ* e:ኝ", "**I have to**: “it is on me”.", "አለብኝ"], ["a:ስብሰባ s:አለ m:ብ e:ኝ", "With a thing: **I have a meeting**. It is on my plate.", "ስብሰባ አለብኝ"], ["a:ስብሰባ s:ነበረ* m:ብ e:ኝ", "**I had a meeting.**", "ስብሰባ ነበረብኝ"], ["a:ስብሰባ s:የለ* m:ብ e:ኝ z:ም*", "**I have no meeting.**", "ስብሰባ የለብኝም"]]),
          table("Two families, side by side", "The ending tells you who, the **ብ** tells you that it is a duty.", ["", "I have", "I have to"], [["now", "አለኝ", "አለ[ብ]ኝ"], ["not", "የለኝም", "የለ[ብ]ኝም"], ["before", "ነበረኝ", "ነበረ[ብ]ኝ"]], { warn: "Free time is **to** you: ጊዜ አለ**ኝ**. An appointment is **on** you: ቀጠሮ አለ**ብኝ**. With ቀጠሮ you will hear both." }),
          table("Every person", "The same people as before, after the **ብ**.", ["", "must", "don't have to", "had to"], [["I", "አለብ[ኝ]", "የለብ[ኝ]ም", "ነበረብ[ኝ]"], ["you, a man", "አለብ[ህ]", "የለብ[ህ]ም", "ነበረብ[ህ]"], ["you, a woman", "አለብ[ሽ]", "የለብ[ሽ]ም", "ነበረብ[ሽ]"], ["he", "አለበ[ት]", "የለበ[ት]ም", "ነበረበ[ት]"], ["she", "አለባ[ት]", "የለባ[ት]ም", "ነበረባ[ት]"], ["we", "አለብ[ን]", "የለብ[ን]ም", "ነበረብ[ን]"], ["they", "አለባ[ቸው]", "የለባ[ቸው]ም", "ነበረባ[ቸው]"]], { more: "l08-g2" }),
          items("Listen: have, or have to?", null, [ mc("Have, or have to?", ["have", "have to"], 1, "**ብ** is there: አለ**ብ**ኝ.", { listen: "ነገ ሥራ አለብኝ።", word: "አለብኝ" }), mc("Have, or have to?", ["have", "have to"], 0, "**አለኝ**, without **ብ**.", { listen: "ነገ ጊዜ አለኝ።", word: "አለኝ" }), mc("Now, or before?", ["now", "before"], 1, "**ነበረብሽ**: you had to.", { listen: "ሰኞ ስብሰባ ነበረብሽ?", word: "ነበረብሽ" }) ]) ] },
        practice: { what: "Fill in the diary.", steps: [
          items("What does ብ do?", null, [ use("l08-g2-1"), use("l08-g2-2") ]),
          task("Who has to?", "l08-g2-3"), task("Who had to?", "l08-g2-4"), task("You don't have to", "l08-g2-6"), task("Put it in the past", "l08-g2-7"),
          build("Build a diary", "Choose one from each column.", ["when", "what", ""], [["ነገ", "ትላንት", "ቅዳሜ"], ["ስብሰባ", "ጊዜ", "ሥራ"], ["አለብኝ", "አልነበረኝም", "የለብኝም"]], [["Tomorrow I have a meeting.", [0, 0, 0]], ["Yesterday I had no time.", [1, 1, 1]], ["On Saturday I have no work.", [2, 2, 2]]], "Look at the time word first, then choose the verb."),
          task("I have time", "l08-g2-8"), task("We had an appointment", "l08-g2-9"), task("Into English", "l08-g2-10") ] },
        communicate: { what: "Talk about duties.", steps: [
          role("Can we meet?", "Getachew needs to talk to you this week. Say each answer aloud, then choose or type it.", "ጌታቸው", { a: ["ሽፍን፣ ነገ ጊዜ አለሽ?", "Shifin, do you have time tomorrow?", ["ይቅርታ፤ ነገ ብዙ ሥራ አለብኝ።", "Sorry, I have a lot of work tomorrow.", "b"], ["ነገ ሁለት ቀጠሮ አለብኝ።", "Tomorrow I have two appointments.", "b"]], b: ["እሺ። ትላንት ስብሰባ ነበረብሽ?", "All right. Did you have a meeting yesterday?", "አዎ፤ ማታ ስብሰባ ነበረብኝ።", "c"], c: ["ከነገ ወዲያስ?", "And the day after tomorrow?", "ከነገ ወዲያ ምንም የለብኝም።", "d"], d: ["በጣም ጥሩ! ጠዋት ወይስ ከሰዓት በኋላ?", "Very good! Morning or afternoon?", ["ጠዋት ጊዜ አለኝ።", "I have time in the morning.", "e"], ["ከሰዓት በኋላ ጊዜ አለኝ።", "I have time in the afternoon.", "e"]], e: ["እሺ። አመሰግናለሁ ሽፍን!", "All right. Thank you, Shifin!"] }),
          task("Last week, this week", "l08-g2-11") ] } },
      { title: "How many? How much?", am: "ስንት፣ ምን ያህል", what: "Count with **ስንት**, measure with **ምን ያህል**.",
        explain: { what: "Two question words, and the small words that answer them.", steps: [
          still("Can you count it?", "The thing you ask about stays singular.", [["how many children?", "**ስንት** ልጅ"], ["how many cars?", "**ስንት** መኪና"], ["how much money?", "**ምን ያህል** ገንዘብ"], ["how much water?", "**ምን ያህል** ውኃ"]], { from: { am: "**ስንት** ሠራተኛ አለዎት?", en: "How many workers do you have?" } }),
          table("The answers", "Where does the small word stand?", ["", "", "example"], [["many, much", "[ብዙ]", "**ብዙ** ሥራ አለብኝ።"], ["a little", "[ትንሽ]", "**ትንሽ** ጊዜ አለኝ።"], ["enough", "[በቂ]", "**በቂ** ጊዜ የለኝም።"], ["nothing", "[ምንም]", "**ምንም** የለብኝም።"], ["only, after the word", "[ብቻ]", "አንድ ቀን **ብቻ** አለኝ።"]], { more: "l08-g3", warn: "**ስንት ልጅ**, not ስንት ልጆች: after a number or a “how many” the word stays singular." }),
          items("Listen: what is the question about?", null, [ mc("What do they ask about?", ["cars", "money", "time"], 1, "**ገንዘብ**: money.", { listen: "ምን ያህል ገንዘብ ነበረህ?", word: "ገንዘብ" }), mc("How many days?", ["only one", "many", "none"], 0, "**አንድ ቀን ብቻ**: only one day.", { listen: "አንድ ቀን ብቻ አለኝ።", word: "ብቻ" }) ]) ] },
        practice: { what: "Choose the question word, then ask.", steps: [
          items("Which one?", null, [ use("l08-g3-1"), use("l08-g3-2") ]),
          task("ስንት or ምን ያህል?", "l08-g3-3"), task("Only, enough, nothing", "l08-g3-4"), task("How many workers?", "l08-g3-5"), task("How much money?", "l08-g3-6"), task("Chairs and tables", "l08-g3-7"), task("Into English", "l08-g3-8") ] },
        communicate: { what: "Find out numbers.", steps: [
          aloud("Ask about the numbers", "Ask aloud, then look.", [ pic("say-sections", "You are in **Merkato**. Ask how many sections it has.", "መርካቶ ስንት ክፍል አለው?", "How many sections does Merkato have?"), ask("Ask Abebe **how many sisters** he has.", "ስንት እኅት አለህ?", "How many sisters do you have?"), ask("Ask Martha **if she has enough time**.", "በቂ ጊዜ አለሽ?", "Do you have enough time?") ]),
          task("Five questions, five answers", "l08-g3-9") ] } },
      { title: "Anyone, no one, nothing", am: "ማንም፣ ምንም", what: "One word for both; the verb decides.",
        explain: { what: "Add **ም** to a question word and watch the verb.", steps: [
          anim("Anyone, or no one", [["s:ማን", "**who?**", "ማን"], ["s:ማን z:ም*", "Add **ም**.", "ማንም"], ["s:ማን z:ም c:ይችላል*", "With a normal verb: **anyone can**.", "ማንም ይችላል"], ["s:ማን z:ም c:የለም*", "With a “not” verb: **there is no one**.", "ማንም የለም"]]),
          table("The family", "Question word + **ም**.", ["", "question", "with ም", "with “not”"], [["who", "ማን", "ማን[ም] · anyone", "no one"], ["what", "ምን", "ምን[ም] · anything", "nothing"], ["where", "የት", "የት[ም] · anywhere", "nowhere"], ["when", "መቼ", "መቼ[ም] · ever", "never"]], { more: "l08-g4", warn: "**ሁሉ** comes after the noun: ሰው **ሁሉ**, everyone. **ሌላ** comes before it: **ሌላ** ነገር, something else." }),
          items("Listen: someone or no one?", null, [ mc("Who is in the office?", ["someone", "no one"], 1, "**ማንም የለም**: there is no one.", { listen: "በቢሮ ማንም የለም።", word: "ማንም" }), mc("What does the person have to do tomorrow?", ["a lot", "nothing"], 1, "**ምንም የለብኝም**: I have nothing on.", { listen: "ነገ ምንም የለብኝም።", word: "ምንም" }) ]) ] },
        practice: { what: "Choose, build and write.", steps: [
          items("Think about the verb", null, [ use("l08-g4-1"), use("l08-g4-2") ]),
          task("Add ም", "l08-g4-3"), task("Nothing tomorrow", "l08-g4-4"), task("No one in the office", "l08-g4-5"), task("A saying about Merkato", "l08-g4-6") ] },
        communicate: { what: "Say that there is nothing, or no one.", steps: [
          aloud("An empty office", "Say it aloud, then look.", [ ask("You look into the office. **There is no one.**", "ማንም የለም።", "There is no one."), ask("Martha asks about Sunday. **You have nothing on.**", "እሑድ ምንም የለብኝም።", "On Sunday I have nothing on."), ask("In the shop, ask **if there is anything else**.", "ሌላ ነገር አለ?", "Is there anything else?") ]),
          task("Four small words", "l08-g4-7") ] } }
    ],
    together: {
      what: "Use the whole lesson: find a time with a busy person, write an email about your week, then review.",
      speaking: { title: "Speaking: a busy week", what: "Find a time with Martha, then describe your own week.", steps: [
        role("When are you free?", "Martha wants to go to Merkato with you. Find a day. Say each answer aloud, then choose or type it.", "ማርታ", { a: ["ሽፍን! ወደ መርካቶ መሄድ አለብኝ። ሰኞ ጊዜ አለሽ?", "Shifin! I have to go to Merkato. Do you have time on Monday?", ["ይቅርታ፤ ሰኞ ስብሰባ አለብኝ።", "Sorry, I have a meeting on Monday.", "b"], ["ሰኞ ጠዋት ቀጠሮ አለብኝ።", "On Monday morning I have an appointment.", "b"]], b: ["ሮብስ?", "And Wednesday?", "ሮብ ምንም የለብኝም።", "c"], c: ["በጣም ጥሩ! ምን መግዛት አለብሽ?", "Very good! What do you have to buy?", ["ቡና መግዛት አለብኝ።", "I have to buy coffee.", "d"], ["ልብስ መግዛት አለብኝ።", "I have to buy clothes.", "d"]], d: ["ምን ያህል ገንዘብ አለሽ?", "How much money do you have?", "መቶ ብር ብቻ አለኝ።", "e"], e: ["በቂ ነው! ስንት ሰዓት መገናኘት እንችላለን?", "That's enough! What time can we meet?", "በሦስት ሰዓት መገናኘት እንችላለን።", "f"], f: ["እሺ። ሮብ እንገናኛለን!", "All right. We'll meet on Wednesday!"] }),
        write("My week", "Tell about your week, day by day: what you have to do, when you are free, and what you had to do last week. Save it, record it, then try once without reading.", "በዚህ ሳምንት ብዙ ሥራ አለብኝ።\nሰኞ ስብሰባ አለብኝ።\nማክሰኞ ሐኪም ቤት ቀጠሮ አለብኝ።\nሮብ ወደ ገበያ መሄድ አለብኝ።\nባለፈው ሳምንት ጊዜ አልነበረኝም።\nቅዳሜ ግን ምንም የለብኝም!", "This week I have a lot of work. On Monday I have a meeting. On Tuesday I have an appointment at the clinic. On Wednesday I have to go to the market. Last week I had no time. But on Saturday I have nothing on!", ["Four days of the week.", "አለብኝ for duties, አለኝ for what I have.", "One sentence about last week.", "One free day, with ምንም."], { rows: 7, modelAfter: true, plan: ["**The week.** በዚህ ሳምንት …", "**Monday, Tuesday …** ሰኞ … አለብኝ", "**Last week.** … ነበረብኝ", "**The free day.** … ምንም የለብኝም"] }) ] },
      writing: { title: "Writing: I can't this week", what: "An email to a colleague, from a plan.", steps: [
        write("An email about your diary", "Write to Ato Getachew. You cannot meet this week. Say why, day by day, and propose another time. Eight or nine sentences.", "ሰላም አቶ ጌታቸው!\nበዚህ ሳምንት በቂ ጊዜ የለኝም። ይቅርታ!\nሰኞ ሁለት ስብሰባ አለብኝ።\nማክሰኞ ሐኪም ቤት ቀጠሮ አለብኝ።\nሮብ ወደ መርካቶ መሄድ አለብኝ።\nባለፈው ሳምንት ደግሞ ሦስት ስብሰባ ነበረብኝ።\nሐሙስ ግን ምንም የለብኝም።\nሐሙስ ከሰዓት በኋላ በስምንት ሰዓት መገናኘት እንችላለን?\nይኸው ነው። አመሰግናለሁ።", "Hello Ato Getachew! I do not have enough time this week. Sorry! On Monday I have two meetings. On Tuesday I have an appointment at the clinic. On Wednesday I have to go to Merkato. And last week I had three meetings. But on Thursday I have nothing on. Could we meet on Thursday afternoon at eight o'clock? That is all. Thank you.", ["A greeting, a sorry and a close.", "Three duties, each with its day.", "One thing I had to do last week.", "A day when I have nothing on, and a time."], { rows: 9, modelAfter: true, plan: ["**Greeting.** ሰላም …!", "**Not enough time.** በቂ ጊዜ የለኝም", "**Three duties.** ሰኞ … አለብኝ", "**Last week.** … ነበረብኝ", "**A free day.** … ምንም የለብኝም", "**A time.** … መገናኘት እንችላለን?", "**Close.** ይኸው ነው።"], links: [["ደግሞ", "and also"], ["ግን", "but"], ["ስለዚህ", "so"]] }) ] }
    }
  });
})();
