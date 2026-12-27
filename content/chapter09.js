/* Lesson 9 in four sections. Uses the words, story and grammar of lesson09.js; helpers are in chapter-kit.js. */
(function () {
  const Kit = window.Kit, { mc, tf, tfl, ty, odd, sp, ask, pic, items, order, match, gap, tap, anim, still, table, build, aloud, frame, write, scene, note, use, task, role, intro, expr } = Kit;
  const who = Kit.who(["ሽፍን", "ማርታ", "ሰብለ"]);
  Kit.chapter({
    lesson: 9, parts: ["ምጪ", "መጪ"], title: "At the clinic", goal: "Say what hurts, understand a doctor, tell people what to do and what not to do, and ask if you may.",
    short: { "ሐኪም ቤት": "clinic", "አመመ": "to hurt, be ill", "ተሻለ": "to be better", "ጠየቀ": "to ask; to visit the sick", "ጸበል": "holy water", "ላሊበላ": "Lalibela, the rock churches", "ና": "come! to a man", "ሂድ": "go! to a man", "ብላ": "eat! to a man", "ጠብቅ": "wait! to a man", "ተቀመጥ": "sit down! to a man", "ስማ": "listen! to a man", "እባክህ": "please, to a man", "አትሂድ": "don't go! to a man", "ይሂድ": "let him go", "አይጡ": "may they not lack", "ሰብለ": "Seble, the doctor", "ጉንፋን": "a cold", "መርፌ": "injection; needle" },
    vocabulary: {
      decks: [
        { title: "the body", decks: [
          ["body", "The body", "ራስ", "ዓይን", "ጆሮ", "ጥርስ", "አፍ", "እጅ", "ሆድ", "እግር", "ገላ", "ደም"],
          ["ill", "What is the matter?", "ሕመም", "ትኩሳት", "ሳል", "ጉንፋን", "አመመ", "ደከመ", "ፈራ", "ተሻለ", "ዳነ"] ] },
        { title: "the clinic", decks: [
          ["clinic", "At the clinic", "ሐኪም ቤት", "ሐኪም", "ሰብለ", "ነርስ", "ታካሚ", "ቀጠሮ", "መድኃኒት", "ክኒን", "መርፌ", "አዳነ", "ጠየቀ"],
          ["well", "Staying well", "ጤና", "ጤናማ", "ምክር", "እረፍት", "እንቅልፍ", "ምግብ", "ውኃ", "ስፖርት", "ሲጋራ", "አስፈላጊ", "ጠቃሚ"] ] },
        { title: "do this", decks: [
          ["do", "Come! Wait! Listen!", "ና", "ሂድ", "ብላ", "ጠብቅ", "ተቀመጥ", "ስማ", "አትሂድ", "እባክህ", "ቶሎ", "ቀስ ብለህ"],
          ["let", "Let me, let's", "ልሂድ", "እንሂድ", "ይሂድ", "አይጡ", "ይቅርታ", "አረፈ", "ተኛ", "ጠጣ", "ወሰደ", "ሰጠ"] ] },
        { title: "old and new", decks: [
          ["faith", "Faith and healing", "ላሊበላ", "ቤተክርስቲያን", "ገዳም", "ጸበል", "ድንጋይ", "ቅዱስ", "እምነት", "ጉዞ", "ባሕላዊ", "ዘመናዊ"] ] }
      ],
      practice: { what: "From head to foot, then to the doctor.", steps: [
        items("The word that doesn't belong", "Three go together. Tap the one that doesn't.", [ use("l09-vocab-p1"), use("l09-vocab-p2"), use("l09-vocab-p3"), odd(["እረፍት", "እንቅልፍ", "ውኃ", "ሲጋራ"], 3, "**ሲጋራ** is a cigarette. The others do you good.", "ሲጋራ") ]),
        task("From head to foot", "l09-vocab-p4"),
        items("Listen: where does it hurt?", null, [ mc("Where does it hurt?", ["head", "tooth", "stomach"], 0, "**ራሴን**: my head.", { listen: "ራሴን አመመኝ።", word: "ራስ" }), mc("Where does it hurt?", ["ear", "stomach", "foot"], 1, "**ሆዴን**: my stomach.", { listen: "ሆዴን አመመኝ።", word: "ሆድ" }), mc("What does the person have?", ["a cough", "a fever", "a cold"], 1, "**ትኩሳት**: a fever.", { listen: "ትኩሳት አለብኝ።", word: "ትኩሳት" }) ]),
        task("My head, my stomach, my tooth", "l09-vocab-p7"),
        gap("Finish the paragraph", "Shifin is ill. Two words in the box are extra.", "ሽፍን ደህና አይደለችም። ___ እና ሳል አለባት። ከሰዓት በኋላ ወደ ___ ሄደች። ሰብለ ሁለት ___ ሰጠቻት። ሽፍን ብዙ ___ ጠጣች። በሦስተኛው ቀን ___።", [
          ["ትኩሳት", "1", "A fever and a cough: **ትኩሳት እና ሳል**.", "She is hot and she coughs."], ["ሐኪም ቤት", "2", "**ሐኪም ቤት**: the clinic.", "Where does a doctor work?"], ["ክኒን", "3", "**ክኒን**: tablets.", "The doctor gives two of them."], ["ውኃ", "4", "**ውኃ**: water.", "What do you drink when you are ill?"], ["ተሻላት", "5", "**ተሻላት**: she felt better.", "A good end."] ],
          ["ገዳም", "ሲጋራ"], null, "Shifin is not well. She has a fever and a cough. In the afternoon she went to the clinic. Seble gave her two tablets. Shifin drank a lot of water. On the third day she felt better."),
        task("Complaint and advice", "l09-vocab-p5"),
        task("You are the patient", "l09-vocab-c1") ] },
      yourturn: { what: "How do you feel?", steps: [
        frame("How I feel", "Choose an answer, or type your own.", "**ራሴን** አመመኝ። **ሳል** አለብኝ። **ሁለት ቀን** ሆኖኛል። **መድኃኒት** እፈልጋለሁ።", "My head hurts. I have a cough. It has been two days. I want medicine.", [
          ["{1} አመመኝ።", "My … hurts.", ["body", ["ራሴን", "head"], ["ሆዴን", "stomach"], ["ጥርሴን", "tooth"], ["እግሬን", "foot"]]],
          ["{1} አለብኝ።", "I have …", ["illness", ["ትኩሳት", "a fever"], ["ሳል", "a cough"], ["ጉንፋን", "a cold"]]],
          ["{1} ሆኖኛል።", "It has been …", ["how long", ["ሁለት ቀን", "two days"], ["ሦስት ቀን", "three days"], ["አንድ ሳምንት", "one week"]]],
          ["{1} እፈልጋለሁ።", "I want …", ["what helps", ["መድኃኒት", "medicine"], ["እረፍት", "rest"], ["ውኃ", "water"]]] ]),
        aloud("The doctor asks", "Answer aloud, then look.", [ sp("ሰብለ", "ምንሽን አመመሽ?", "What is hurting you?", "ራሴን አመመኝ።", "My head hurts."), sp("ሰብለ", "ስንት ቀን ሆኖሻል?", "How many days has it been?", "ሁለት ቀን ሆኖኛል።", "It has been two days."), sp("ሰብለ", "አሁን ተሻለሽ?", "Are you better now?", "አዎ፤ ትንሽ ተሻለኝ።", "Yes, I feel a little better.") ]),
        task("Three complaints, two good things", "l09-vocab-p10") ] }
    },
    story: {
      what: "Shifin has a fever. Seble looks after her, and Martha brings soup.",
      episode: { what: "Five short scenes with pictures. Read, listen or both. You don't need every word.", steps: [
        intro("It is Tuesday morning. There is a class today, but Shifin is still in bed.", "Shifin went to Merkato with Martha to help Ato Getachew.", [["ሽፍን", "is not well"], ["ሰብለ", "the doctor in Bole"], ["ማርታ", "telephones, and cooks"]], "Almost every line tells someone what to do. To a woman it ends in ኢ: ሂጂ go, ብዪ eat, ጠጪ drink."),
        scene("Scene 1: Not well", 0, 7, "Martha telephones.", "What does Martha tell her to do?", mc("What does Martha tell Shifin to do?", ["Come to class.", "Go to the clinic.", "Drink coffee."], 1, "**ወደ ሐኪም ቤት ሂጂ።**", { word: "ሐኪም ቤት" })),
        scene("Scene 2: At the doctor's", 8, 19, "Seble is waiting at the clinic.", "What does Shifin have?", mc("What does Shifin have?", ["a cold", "a bad tooth", "something serious"], 0, "**ከባድ አይደለም። ጉንፋን ነው።**", { word: "ጉንፋን" }), [18, "Will there be an injection?", "Yes", "No"]),
        scene("Scene 3: What should I do?", 20, 29, "Now the advice.", "How many tablets?", mc("How many tablets does she take each time?", ["one", "two", "three"], 1, "**ሁለት ክኒን**, three times a day.", { word: "ክኒን" })),
        scene("Scene 4: At the pharmacy", 30, 39, "Shifin buys the medicine.", "When must she take it?", mc("When must she take the medicine?", ["before eating", "after eating", "only at night"], 1, "**ምግብ ከበላሽ በኋላ ውሰጂ።**", { word: "መድኃኒት" })),
        scene("Scene 5: Soup", 40, 55, "In the evening somebody knocks.", "What does Martha bring?", mc("What does Martha bring?", ["soup", "coffee", "medicine"], 0, "**ሾርባ አመጣች።** And on the third day Shifin is better.")),
        expr() ] },
      comprehension: { what: "Did you follow it?", steps: [
        items("True or false?", null, [ use("l09-story-q3"), use("l09-story-q4"), use("l09-story-q5"), tf("መድኃኒቱ ሰማንያ ብር ነው።", "The medicine is eighty birr.", true, "The pharmacist says so."), tf("ሽፍን በጣም ራባት።", "Shifin was very hungry.", false, "**አልራበኝም**, she says. But she eats a little.") ]),
        items("Who said it?", null, [ use("l09-story-q1"), use("l09-story-q2"), who("ወደ ሥራ ልሂድ?", "Should I go to work?", 0, "Shifin asks the doctor."), who("ይህን ሾርባ ብዪ። ሞቅ ያለ ነው።", "Eat this soup. It is warm.", 1, "Martha, in the evening.") ]),
        match("What belongs together?", "Join the two halves.", [["አፍሽን", "ክፈቺ"], ["ሁለት ክኒን", "ውሰጂ"], ["ብዙ ውኃ", "ጠጪ"], ["ጤናማ ምግብ", "ብዪ"], ["እቤት", "ተቀመጪ"]], "Five pieces of advice from the doctor."),
        items("Read it again", "Short answers.", [ use("l09-story-q6"), use("l09-story-q7"), use("l09-story-q8") ]),
        task("Put the day in order", "l09-story-q9") ] },
      further: { what: "Ask, give your opinion, and a short note about healing.", steps: [
        aloud("You ask the questions", "You are the doctor. Ask Martha aloud, then look.", [ ask("Ask **what hurts**.", "ምንሽን አመመሽ?", "What is hurting you?"), ask("Ask **if she has a fever**.", "ትኩሳት አለብሽ?", "Do you have a fever?"), ask("Ask **how many days** it has been.", "ስንት ቀን ሆኖሻል?", "How many days has it been?"), ask("Ask **if she is better**.", "ተሻለሽ?", "Are you better?") ]),
        task("Your opinion", "l09-story-x2"),
        note("Note: the clinic and holy water", [["ዘመናዊ እና ባሕላዊ", "Many people go to the doctor and also to a church with holy water, ጸበል. And when a friend is ill, you visit. The verb ጠየቀ means both to ask and to visit the sick."]], [ mc("Your neighbour is ill. What does **ጠየቀ** tell you to do?", ["to visit", "to rest", "to pay"], 0, "**ጠየቀ**: to ask, and to visit a sick person.", { word: "ጠየቀ" }), mc("What is **ጸበል**?", ["a tablet", "holy water", "a clinic"], 1, "Holy water, used for healing.", { word: "ጸበል" }) ]),
        task("Back to class", "l09-story-x1") ] }
    },
    grammar: [
      { title: "Come! Go! Eat!", am: "ና፣ ነይ፣ ኑ", what: "Tell a man, a woman or a group what to do.",
        explain: { what: "One verb, three endings, and a polite form.", steps: [
          tap("Find it in the story", "Tap the line that fits.", [5, 9, 15, 21, 32], [["**Sit down**, please.", 9, "እባክሽ **ተቀመ[ጪ]**።"], ["**Open** your mouth.", 15, "አፍሽን **ክፈ[ቺ]**።"], ["**Drink** a lot of water.", 21, "ብዙ ውኃ **ጠ[ጪ]**።"], ["**Wait** a little.", 32, "ትንሽ **ጠብ[ቂ]**።"]]),
          anim("Go!", [["s:ሂድ", "To a man: **go!** It is the bare verb.", "ሂድ"], ["s:ሂ e:ጂ*", "To a woman it ends in **ኢ**: **go!**", "ሂጂ"], ["s:ሂ e:ዱ*", "To a group it ends in **ኡ**: **go!**", "ሂዱ"], ["p:ይ* s:ሂ e:ዱ", "To an older person or a stranger: **please go**.", "ይሂዱ"]]),
          table("Who are you talking to?", "**እባክህ** to a man, **እባክሽ** to a woman: please.", ["", "a man", "a woman", "a group", "polite"], [["come", "ና", "ነ[ይ]", "[ኑ]", "[ይ]ምጡ"], ["go", "ሂድ", "ሂ[ጂ]", "ሂ[ዱ]", "[ይ]ሂዱ"], ["eat", "ብላ", "ብ[ዪ]", "ብ[ሉ]", "[ይ]ብሉ"], ["drink", "ጠጣ", "ጠ[ጪ]", "ጠ[ጡ]", "[ይ]ጠጡ"], ["take", "ውሰድ", "ውሰ[ጂ]", "ውሰ[ዱ]", "[ይ]ውሰዱ"], ["sit down", "ተቀመጥ", "ተቀመ[ጪ]", "ተቀመ[ጡ]", "[ይ]ቀመጡ"], ["wait", "ጠብቅ", "ጠብ[ቂ]", "ጠብ[ቁ]", "[ይ]ጠብቁ"], ["listen", "ስማ", "ስ[ሚ]", "ስ[ሙ]", "[ይ]ስሙ"]], { more: "l09-g1", warn: "The **ኢ** softens some letters: **ድ** to **ጂ**, **ጥ** to **ጪ**, **ት** to **ቺ**." }),
          items("Listen: to whom?", null, [ mc("To whom?", ["a man", "a woman", "a group"], 1, "**ሂጂ**: to a woman.", { listen: "ወደ ሐኪም ቤት ሂጂ።" }), mc("To whom?", ["a man", "a woman", "a group"], 0, "**ጠብቅ**: to a man.", { listen: "ትንሽ ጠብቅ።", word: "ጠብቅ" }), mc("To whom?", ["a child", "an older person"], 1, "**ይቀመጡ**: polite.", { listen: "ይቀመጡ።" }) ]) ] },
        practice: { what: "Choose the person, then give the advice.", steps: [
          items("Which one?", null, [ use("l09-g1-1"), use("l09-g1-2") ]),
          task("To a woman", "l09-g1-3"), task("To a group", "l09-g1-4"), task("Say it to a woman", "l09-g1-5"), task("Say it to a woman", "l09-g1-6"), task("Sit down, please", "l09-g1-7"), task("Two tablets", "l09-g1-8"), task("To an older person", "l09-g1-9") ] },
        communicate: { what: "Welcome a guest.", steps: [
          aloud("Martha is at the door", "Tell her aloud, then look.", [ ask("**Come!**", "ነይ!", "Come!"), ask("**Sit down, please.**", "እባክሽ ተቀመጪ።", "Please sit down."), ask("**Drink coffee.**", "ቡና ጠጪ።", "Drink coffee."), ask("Now to her father: **please sit down**.", "ይቀመጡ።", "Please sit down. (polite)") ]),
          task("Six things to say to a guest", "l09-g1-10") ] } },
      { title: "Don't!", am: "አትሂድ", what: "Put **አት** in front.",
        explain: { what: "The ending stays, one verb is special.", steps: [
          anim("Don't go", [["s:ሂጂ", "**go!** to a woman.", "ሂጂ"], ["p:አት* s:ሂጂ", "**don't go!** Only the front changes.", "አትሂጂ"], ["s:ነይ", "**come!** to a woman.", "ነይ"], ["p:አት* s:ምጪ*", "**don't come!** It comes from **መጣ**, not from **ነይ**.", "አትምጪ"]]),
          table("Don't …", "Three people, one **አት**.", ["", "a man", "a woman", "a group"], [["go", "[አት]ሂድ", "[አት]ሂጂ", "[አት]ሂዱ"], ["come", "[አት]ምጣ", "[አት]ምጪ", "[አት]ምጡ"], ["eat", "[አት]ብላ", "[አት]ብዪ", "[አት]ብሉ"], ["drink", "[አት]ጠጣ", "[አት]ጠጪ", "[አት]ጠጡ"], ["be afraid", "[አት]ፍራ", "[አት]ፍሪ", "[አት]ፍሩ"], ["forget", "[አት]ርሳ", "[አት]ረሺ", "[አት]ርሱ"], ["smoke", "[አታ]ጭስ", "[አታ]ጭሺ", "[አታ]ጭሱ"]], { more: "l09-g2" }),
          items("Listen: do, or don't?", null, [ mc("Do, or don't?", ["do it", "don't do it"], 1, "**አትጠጪ**: don't drink.", { listen: "ብዙ አትጠጪ።" }), mc("Do, or don't?", ["do it", "don't do it"], 0, "**ውሰጂ**: take.", { listen: "ክኒን ውሰጂ።", word: "ክኒን" }), mc("What does the doctor say?", ["Don't be afraid.", "Don't forget.", "Don't go."], 0, "**አትፍሪ**: don't be afraid.", { listen: "አትፍሪ!", word: "ፈራ" }) ]) ] },
        practice: { what: "From do to don't.", steps: [
          items("Which one?", null, [ use("l09-g2-1"), use("l09-g2-2") ]),
          task("Don't go", "l09-g2-3"), task("Not too much", "l09-g2-4"), task("Three times don't", "l09-g2-5"), task("No smoking", "l09-g2-6"), task("A blessing", "l09-g2-7") ] },
        communicate: { what: "Give good advice.", steps: [
          aloud("What should she not do?", "Martha has a cold. Tell her aloud, then look.", [ ask("She wants to go to work. **Don't go!**", "ወደ ሥራ አትሂጂ!", "Don't go to work!"), ask("She drinks a lot of coffee. **Don't drink a lot.**", "ብዙ ቡና አትጠጪ።", "Don't drink a lot of coffee."), ask("She is afraid of the injection. **Don't be afraid.**", "አትፍሪ!", "Don't be afraid!") ]),
          task("Five don'ts from a doctor", "l09-g2-8") ] } },
      { title: "Let me, let's, let him", am: "ልሂድ፣ እንሂድ", what: "Ask if you may, and make suggestions.",
        explain: { what: "Change the front of the verb.", steps: [
          anim("May I go?", [["p:ል* s:ሂድ", "**let me go**. As a question: **may I go?**", "ልሂድ"], ["p:እን* s:ሂድ", "**let's go**.", "እንሂድ"], ["p:ይ* s:ሂድ", "**let him go**.", "ይሂድ"], ["p:ት* s:ሂድ", "**let her go**.", "ትሂድ"]]),
          table("The fronts", "The verb behind them stays short.", ["", "go", "eat", "come"], [["let me", "[ል]ሂድ", "[ል]ብላ", "[ል]ምጣ"], ["let us", "[እን]ሂድ", "[እን]ብላ", ""], ["let him", "[ይ]ሂድ", "[ይ]ብላ", "[ይ]ምጣ"], ["let her", "[ት]ሂድ", "", "[ት]ምጣ"], ["let them", "[ይ]ሂዱ", "[ይ]ብሉ", "[ይ]ምጡ"]], { more: "l09-g3" }),
          still("The same form makes blessings", "**አይ** in front: may they not.", [["may they never lack from the mesob", "ከመሶቡ **አይ**ጡ!"], ["let's meet tomorrow", "ነገ **እን**ገናኝ።"], ["may I drink coffee?", "ቡና **ል**ጠጣ?"]], { from: { am: "ወደ ሥራ **ልሂድ**?", en: "Should I go to work?" } }),
          items("Listen", null, [ mc("What does the person want?", ["to ask if they may go", "to send you away", "to say he went"], 0, "**ልሂድ?** May I go?", { listen: "አሁን ልሂድ?", word: "ልሂድ" }), mc("Who should go?", ["only you", "we together", "he"], 1, "**እንሂድ**: let's go.", { listen: "አሁን እንሂድ።", word: "እንሂድ" }) ]) ] },
        practice: { what: "Choose the front, then ask.", steps: [
          items("Which one?", null, [ use("l09-g3-1"), use("l09-g3-2"), use("l09-g3-3") ]),
          task("Me, us, him", "l09-g3-4"), task("May I drink coffee?", "l09-g3-5"), task("Let's meet", "l09-g3-6"), task("Into English", "l09-g3-7") ] },
        communicate: { what: "Ask and suggest.", steps: [
          role("May I?", "You are at the doctor's and feel a little better. Ask what you may do. Say each answer aloud, then choose or type it.", "ሰብለ", { a: ["ሽፍን! ተሻለሽ?", "Shifin! Are you better?", ["አዎ፤ ተሻለኝ። ወደ ሥራ ልሂድ?", "Yes, I'm better. May I go to work?", "b"], ["ትንሽ ተሻለኝ። ወደ ትምህርት ልሂድ?", "I'm a little better. May I go to class?", "b"]], b: ["ዛሬ አትሂጂ። ነገ ሂጂ።", "Don't go today. Go tomorrow.", "እሺ። ቡና ልጠጣ?", "c"], c: ["ትንሽ ጠጪ። ብዙ አትጠጪ!", "Drink a little. Don't drink a lot!", ["ገባኝ። ነገ ልምጣ?", "I understand. Should I come tomorrow?", "d"], ["አመሰግናለሁ። አሁን ልሂድ?", "Thank you. May I go now?", "d"]], d: ["እሺ። ቀስ ብለሽ ሂጂ። ደህና ሁኚ!", "All right. Go slowly. Goodbye!"] }),
          task("Six sentences", "l09-g3-8") ] } },
      { title: "He wants me to go", am: "እንድሄድ", what: "When one person wants and another person does.",
        explain: { what: "Compare one person with two.", steps: [
          anim("Two people", [["a:መሄድ s:እፈልጋለሁ", "**I want to go.** One person does both.", "መሄድ እፈልጋለሁ"], ["p:እንድ* a:ሄድ s:ይፈልጋል*", "**He wants me to go.** **እንድ** carries the one who goes.", "እንድሄድ ይፈልጋል"], ["p:እንድን* a:ሄድ s:ትፈልጋለች*", "**She wants us to go.**", "እንድንሄድ ትፈልጋለች"], ["p:እንድት* a:መጪ s:እፈልጋለሁ*", "**I want you to come**, to a woman.", "እንድትመጪ እፈልጋለሁ"]]),
          table("That I go, that you go", "The last verb tells you who wants it.", ["", "", "example"], [["that I …", "[እንድ]ሄድ", "**እንድ**ሄድ ይፈልጋል።"], ["that you, a man", "[እንድት]ሄድ", ""], ["that you, a woman", "[እንድት]ሄጂ", "**እንድት**መጪ እፈልጋለሁ።"], ["that we …", "[እንድን]ሄድ", "**እንድን**ሄድ ትፈልጋለች።"]], { more: "l09-g4" }),
          items("Listen: who will come?", null, [ mc("Who will come?", ["I", "you"], 1, "**እንድትመጪ**: that you come.", { listen: "እንድትመጪ እፈልጋለሁ።" }), mc("Who wants it?", ["he", "she", "I"], 0, "**ይፈልጋል**: he wants.", { listen: "እንድሄድ ይፈልጋል።" }) ]) ] },
        practice: { what: "Sort out who wants and who does.", steps: [
          items("Think about it", null, [ use("l09-g4-1"), use("l09-g4-2") ]),
          task("That I, that we, that you", "l09-g4-3"), task("Somebody else wants it", "l09-g4-4"), task("The doctor wants me to rest", "l09-g4-5"), task("Into English", "l09-g4-6") ] },
        communicate: { what: "What do people want from you?", steps: [
          aloud("They all want something", "Say it aloud, then look.", [ ask("**The doctor** wants you to rest.", "ሐኪሙ እንዳርፍ ይፈልጋል።", "The doctor wants me to rest."), ask("**Martha** wants you to come.", "ማርታ እንድመጣ ትፈልጋለች።", "Martha wants me to come."), ask("Tell Martha that **you want her to come**.", "እንድትመጪ እፈልጋለሁ።", "I want you to come.") ]),
          task("Four wishes", "l09-g4-7") ] } }
    ],
    together: {
      what: "Use the whole lesson: be the patient, be the friend, then review.",
      speaking: { title: "Speaking: ill in Addis Ababa", what: "First the doctor, then you give advice yourself.", steps: [
        role("Now you give the advice", "Martha is ill and you telephone her. Say each answer aloud, then choose or type it.", "ማርታ", { a: ["ሽፍን! ዛሬ ደህና አይደለሁም።", "Shifin! I'm not well today.", "ይቅርታ! ምንሽን አመመሽ?", "b"], b: ["ራሴን አመመኝ። ትኩሳትም አለብኝ።", "My head hurts. I have a fever too.", ["እቤት ተቀመጪ። ብዙ ውኃ ጠጪ።", "Stay at home. Drink a lot of water.", "c"], ["ወደ ሐኪም ቤት ሂጂ።", "Go to the clinic.", "c"]], c: ["ወደ ሥራ ልሂድ?", "Should I go to work?", "አትሂጂ! እረፊ።", "d"], d: ["ምን ልብላ?", "What should I eat?", ["ጤናማ ምግብ ብዪ።", "Eat healthy food.", "e"], ["ሾርባ ብዪ።", "Eat soup.", "e"]], e: ["እሺ። አመሰግናለሁ። ትመጫለሽ?", "All right. Thank you. Will you come?", "አዎ፤ ማታ እመጣለሁ። አትጨነቂ!", "f"], f: ["በጣም ደስ ብሎኛል።", "I'm very glad."] }),
        write("The day I was ill", "Tell it: what hurt, where you went, what the doctor told you, when you felt better. Save it, record it, then try once without reading.", "ባለፈው ሳምንት ደህና አልነበርኩም።\nራሴን አመመኝ። ትኩሳትም ነበረብኝ።\nወደ ሐኪም ቤት ሄድኩ።\nሐኪሙ “ብዙ ውኃ ጠጣ፤ ወደ ሥራ አትሂድ” አለ።\nሁለት ክኒን ወሰድኩ።\nበሦስተኛው ቀን ተሻለኝ።", "Last week I was not well. My head hurt. I had a fever too. I went to the clinic. The doctor said, “Drink a lot of water; don't go to work.” I took two tablets. On the third day I felt better.", ["What hurt, with አመመኝ.", "One thing to do and one not to do.", "When I felt better."], { rows: 7, modelAfter: true, plan: ["**When.** ባለፈው ሳምንት …", "**What hurt.** …ን አመመኝ", "**The doctor.** ሐኪሙ … አለ", "**The medicine.** … ወሰድኩ", "**The end.** … ተሻለኝ"] }) ] },
      writing: { title: "Writing: get well soon", what: "A note of advice to a friend, from a plan.", steps: [
        write("A note to a friend who is ill", "Ask how Martha is. Tell her three things to do and two not to do. Say what you want her to do, and offer to come. Eight or nine sentences.", "ሰላም ማርታ! ተሻለሽ?\nብዙ ውኃ ጠጪ።\nጤናማ ምግብ ብዪ።\nበቂ እንቅልፍ ተኚ።\nወደ ሥራ አትሂጂ።\nሲጋራ አታጭሺ።\nዛሬ እንድታርፊ እፈልጋለሁ።\nካልተሻለሽ ደውዪልኝ፤ እመጣለሁ።\nደህና እደሪ!", "Hello Martha! Are you better? Drink a lot of water. Eat healthy food. Get enough sleep. Do not go to work. Do not smoke. I want you to rest today. If you are not better, telephone me; I will come. Good night!", ["A question about her health.", "Three things to do, to a woman.", "Two things with አት.", "One wish with እንድ."], { rows: 9, modelAfter: true, plan: ["**Greeting.** ሰላም …! ተሻለሽ?", "**Do.** … ጠጪ, … ብዪ, … ተኚ", "**Don't.** … አትሂጂ", "**My wish.** እንድታርፊ እፈልጋለሁ", "**Offer to come.** … እመጣለሁ", "**Close.** ደህና እደሪ!"], links: [["እና", "and"], ["ግን", "but"], ["ስለዚህ", "so"]] }) ] }
    }
  });
})();
