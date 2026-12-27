/* Lesson 7 in four sections. Uses the words, story and grammar of lesson07.js; helpers are in chapter-kit.js. */
(function () {
  const Kit = window.Kit, { mc, tf, tfl, ty, odd, sp, ask, pic, items, order, match, gap, tap, anim, still, table, build, aloud, frame, write, scene, note, use, task, role, intro, expr } = Kit;
  const who = Kit.who(["ሽፍን", "ማርታ", "አበበ", "ሰብለ"]);
  Kit.chapter({
    lesson: 7, parts: ["ድረግ", "ብላት", "ማር", "መለስ", "የለ"], title: "An evening in Piassa", goal: "Order food, say what you want, like, can and must do, and arrange an evening with friends.",
    short: { "ወጥ": "spiced stew", "ፍርፍር": "torn injera in sauce", "ሽሮ": "ground-pea stew", "በርበሬ": "red chilli spice mix", "ጾም": "a fast", "በያይነቱ": "a bit of every stew", "መሶብ": "woven basket table", "ጤፍ": "teff, the injera grain", "ዶሮ ወጥ": "spiced chicken stew", "ምግብ ቤት": "restaurant", "ፒያሳ": "Piassa", "ሲኒማ ቤት": "cinema building", "አለብኝ": "I must", "የለብህም": "you don't have to", "ራስ": "self; head", "ታጠበ": "to wash oneself" },
    vocabulary: {
      decks: [
        { title: "food", decks: [
          ["plate", "On the plate", "ምግብ", "እንጀራ", "ወጥ", "ዶሮ ወጥ", "ሽሮ", "ፍርፍር", "በያይነቱ", "ጥሬ ሥጋ", "ዳቦ", "እንቁላል", "መሶብ"],
          ["shop", "From the market", "ሥጋ", "ዶሮ", "ቅቤ", "ወተት", "አትክልት", "ፍራፍሬ", "በርበሬ", "ቅመም", "ጤፍ"],
          ["meal", "Going out to eat", "ምግብ ቤት", "ቁርስ", "ቡና", "ሻይ", "ጣፋጭ", "ጾም", "በዓል", "እጅ", "እንግዳ"] ] },
        { title: "free time", decks: [
          ["out", "An evening out", "ሲኒማ", "ሲኒማ ቤት", "ሙዚቃ", "ጭፈራ", "እግር ኳስ", "ስፖርት", "ፒያሳ", "ጓደኛ"],
          ["day", "Things of the day", "መጽሐፍ", "ገበያ", "ሥራ", "ጊዜ", "ራስ", "ታጠበ", "ተቀመጠ"] ] },
        { title: "to do", decks: [
          ["move", "To go, to come, to eat", "መሄድ", "መምጣት", "መመለስ", "መብላት", "መጠጣት", "መግዛት", "ማምጣት", "መላክ", "መክፈት", "መቀመጥ"],
          ["free", "To play, to read, to learn", "ማየት", "ማንበብ", "መማር", "ማወቅ", "መጫወት", "መዋኘት", "መገናኘት", "ማድረግ", "መጀመር", "መጨረስ"] ] },
        { title: "want, like, can, must", decks: [
          ["want", "Want and like", "እፈልጋለሁ", "ትፈልጋለህ", "እወዳለሁ", "አልወድም", "ትወዳለህ"],
          ["can", "Can and must", "እችላለሁ", "አልችልም", "እንችላለን", "ትችላለህ", "አለብኝ", "የለብህም"] ] }
      ],
      practice: { what: "From the kitchen to the restaurant.", steps: [
        items("The word that doesn't belong", "Three go together. Tap the one that doesn't.", [ use("l07-vocab-p1"), use("l07-vocab-p2"), use("l07-vocab-p3"), odd(["ሲኒማ", "ሙዚቃ", "ጭፈራ", "በርበሬ"], 3, "**በርበሬ** goes into the stew. The others make an evening out.", "በርበሬ") ]),
        task("What is it made of?", "l07-vocab-p4"),
        items("Listen at the table", "What does the person like?", [ mc("What do they like?", ["coffee", "tea", "milk"], 0, "**ቡና**: coffee.", { listen: "ቡና መጠጣት እወዳለሁ።", word: "ቡና" }), mc("Do they like raw meat?", ["yes", "no"], 1, "**አልወድም**: I don't like.", { listen: "ጥሬ ሥጋ መብላት አልወድም።", word: "ጥሬ ሥጋ" }), mc("What do they want to do?", ["swim", "read", "eat"], 1, "**ማንበብ**: to read.", { listen: "መጽሐፍ ማንበብ እፈልጋለሁ።", word: "ማንበብ" }) ]),
        gap("Finish the paragraph", "A plan for Friday. Two words in the box are extra.", "ዛሬ ዓርብ ነው፤ ስለዚህ ___ ነው። ሥጋ አንበላም፤ ግን ___ መብላት እንችላለን። በፒያሳ ጥሩ ___ አለ። ከምግብ በኋላ ___ ማዳመጥ እፈልጋለሁ። ነገ ቅዳሜ ነው፤ መሥራት ___።", [
          ["ጾም", "1", "Friday is a fast day: **ጾም**.", "They will not eat meat."], ["ሽሮ", "2", "**ሽሮ** is made from ground peas, so it is fine on a fast day.", "Which stew has no meat?"], ["ምግብ ቤት", "3", "**ምግብ ቤት**: a place to eat.", "Where do you go to eat?"], ["ሙዚቃ", "4", "You listen to music: **ሙዚቃ**.", "ማዳመጥ is to listen."], ["የለብኝም", "5", "**የለብኝም**: I don't have to.", "It is Saturday!"] ],
          ["ቅቤ", "አለብኝ"], null, "Today is Friday, so it is a fast day. We don't eat meat, but we can eat shiro. There is a good restaurant in Piassa. After the meal I want to listen to music. Tomorrow is Saturday; I don't have to work.", "ሽፍን"),
        task("Question and answer", "l07-vocab-p5"),
        task("Three foods", "l07-vocab-p7"),
        task("Abebe invites you out", "l07-vocab-c1") ] },
      yourturn: { what: "What you like, can and want.", steps: [
        frame("My free time", "Choose what is true for you, or type your own.", "**መጽሐፍ ማንበብ** እወዳለሁ። **ሲኒማ ማየት** አልወድም። **ሽሮ** መብላት እወዳለሁ። ዛሬ **ወደ ገበያ መሄድ** አለብኝ።", "I like reading books. I don't like watching films. I like eating shiro. Today I have to go to the market.", [
          ["{1} እወዳለሁ።", "I like …", ["to do", ["መጽሐፍ ማንበብ", "reading books"], ["መዋኘት", "swimming"], ["ሙዚቃ ማዳመጥ", "listening to music"], ["እግር ኳስ መጫወት", "playing football"]]],
          ["{1} አልወድም።", "I don't like …", ["to do", ["ሲኒማ ማየት", "watching films"], ["ሻይ መጠጣት", "drinking tea"], ["ጥሬ ሥጋ መብላት", "eating raw meat"]]],
          ["{1} መብላት እወዳለሁ።", "I like eating …", ["food", ["ሽሮ", "shiro"], ["ዶሮ ወጥ", "doro wot"], ["ፍርፍር", "firfir"], ["ፍራፍሬ", "fruit"]]],
          ["ዛሬ {1} አለብኝ።", "Today I have to …", ["to do", ["ወደ ገበያ መሄድ", "go to the market"], ["ሥራዬን መጨረስ", "finish my work"], ["አማርኛ ማጥናት", "study Amharic"]]] ]),
        aloud("The waiter asks", "Answer aloud, then look.", [ sp("አለሙ", "ምን መብላት ትፈልጊያለሽ?", "What do you want to eat?", "በያይነቱ እፈልጋለሁ።", "I want beyaynetu."), sp("አለሙ", "ጥሬ ሥጋ ትወጃለሽ?", "Do you like raw meat?", "አይ፤ ጥሬ ሥጋ አልወድም።", "No, I don't like raw meat."), sp("አለሙ", "ቡና መጠጣት ትፈልጊያለሽ?", "Do you want to drink coffee?", "አዎ፤ ቡና መጠጣት እወዳለሁ።", "Yes, I like drinking coffee.") ]),
        task("Five sentences about food", "l07-vocab-p10") ] }
    },
    story: {
      what: "Four friends, one big plate, no forks. Then Shifin learns to dance.",
      episode: { what: "Five short scenes with pictures. Read, listen or both. You don't need every word.", steps: [
        intro("It is Friday evening and the work of the week is nearly done. Abebe telephones Shifin with an idea.", "Shifin travelled with Martha to Lake Langano. Abebe and Seble are married.", [["ሽፍን", "wants to try everything"], ["አበበ", "chooses the restaurant"], ["ማርታ", "shows how to eat"], ["ሰብለ", "remembers the fast day"]], "Two verbs stand together: መብላት እፈልጋለሁ, I want to eat. Listen to the last one; it says who."),
        scene("Scene 1: An idea for Friday", 0, 5, "Abebe calls Shifin.", "When do they meet?", mc("“Twelve o'clock” in the evening: what does your own clock say?", ["midnight", "six in the evening", "noon"], 1, "Ethiopian hours are counted from sunrise and sunset. **አሥራ ሁለት ሰዓት** is six.", { word: "መገናኘት" })),
        scene("Scene 2: What can we eat?", 6, 17, "Four friends in a small restaurant.", "Why do they not eat meat?", mc("Why do they not eat meat?", ["It is too expensive.", "Friday is a fast day.", "There is no meat."], 1, "**ዓርብ ጾም ነው።** Wednesday is too.", { word: "ጾም" }), [12, "Abebe wants doro wot. Can he have it today?", "Yes", "No"]),
        scene("Scene 3: Eating by hand", 18, 30, "The food comes on one big plate.", "What is a gursha?", mc("What does Abebe give Shifin?", ["a fork", "a piece of injera with stew", "a cup of coffee"], 1, "He wraps stew in injera and puts it in her mouth: **ጉርሻ**, a sign of affection.", { word: "እንጀራ" })),
        scene("Scene 4: And now?", 31, 37, "The meal is over, the evening is not.", "Who cannot come along?", mc("Who cannot come along?", ["Seble", "Abebe", "Martha"], 0, "**ነገ ጠዋት ሥራ አለብኝ**, says Seble.", { word: "ሥራ" })),
        scene("Scene 5: Dancing with your shoulders", 38, 45, "The music is loud.", "Why does Shifin stop?", mc("Why does Shifin stop for today?", ["She is tired.", "She doesn't like it.", "She has work tomorrow."], 0, "**ግን ዛሬ ደክሞኛል።** She wants to learn more next week.", { word: "ጭፈራ" })),
        expr() ] },
      comprehension: { what: "Did you follow it?", steps: [
        items("True or false?", null, [ use("l07-story-q3"), use("l07-story-q4"), use("l07-story-q5"), tf("ምግብ ቤቱ ትልቅ ነው።", "The restaurant is big.", false, "**ምግብ ቤቱ ትንሽ ነው፤ ግን ንጹሕ ነው።**"), tf("ሽፍን ነገ መሥራት የለባትም።", "Shifin does not have to work tomorrow.", true, "**ነገ መሥራት የለብኝም። ቅዳሜ ነው!**") ]),
        items("Who said it?", null, [ use("l07-story-q1"), use("l07-story-q2"), who("በቀኝ እጅ እንበላለን።", "We eat with the right hand.", 1, "Martha explains how to eat.", { word: "እጅ" }), who("መጨፈር ከባድ ነው!", "Dancing is hard!", 0, "Shifin tries the shoulder dance.") ]),
        match("What belongs together?", "Join the two halves.", [["ዶሮ ወጥ", "ለበዓል ነው"], ["በያይነቱ", "ብዙ ዓይነት ወጥ ነው"], ["ጉርሻ", "የፍቅር ምልክት ነው"], ["ሮብና ዓርብ", "ጾም ነው"], ["እስክስታ", "ትከሻ ነው"]], "Short facts from the evening."),
        items("Read it again", "Short answers.", [ use("l07-story-q6"), use("l07-story-q7"), use("l07-story-q8") ]),
        task("Put the evening in order", "l07-story-q9") ] },
      further: { what: "Ask, give your opinion, and a short note about the table.", steps: [
        aloud("You ask the questions", "You are planning an evening with Martha. Ask aloud, then look.", [ ask("Ask **what she wants to do** this evening.", "ማታ ምን ማድረግ ትፈልጊያለሽ?", "What do you want to do this evening?"), ask("Ask **what she likes to eat**.", "ምን መብላት ትወጃለሽ?", "What do you like to eat?"), ask("Ask **what time you can meet**.", "በስንት ሰዓት መገናኘት እንችላለን?", "What time can we meet?"), ask("Ask **if Friday is always a fast day**.", "ዓርብ ሁልጊዜ ጾም ነው?", "Is Friday always a fast day?") ]),
        task("Your opinion", "l07-story-x2"),
        note("Note: one plate for everybody", [["አብረን እንበላለን", "Injera is plate, bread and spoon at once. Everybody eats from the same one, with the right hand, after washing. A mouthful put in somebody's mouth is a gursha."]], [ mc("Which hand do you eat with?", ["the left", "the right"], 1, "**በቀኝ እጅ እንበላለን።**", { word: "እጅ" }), mc("It is a fast day. Which one can you order?", ["ዶሮ ወጥ", "ሽሮ", "ጥሬ ሥጋ"], 1, "No meat, milk or butter on a fast day.", { word: "ሽሮ" }) ]),
        task("What happens next week?", "l07-story-x1") ] }
    },
    grammar: [
      { title: "To go, to eat, to see", am: "መሄድ፣ ማየት", what: "The “to …” form of the verb, in three patterns.",
        explain: { what: "Find it in the story, then learn what goes in front.", steps: [
          tap("Find it in the story", "Tap the line that fits.", [2, 7, 10, 25, 32], [["**to finish**", 2, "ሥራዬን **[መ]ጨረስ**: to finish my work."], ["**to eat**", 7, "ምን **[መ]ብላት** ትወጃለሽ?"], ["**to do**", 25, "**[ማ]ድረግ** እችላለሁ።"], ["**to listen** and **to watch**", 32, "ሙዚቃ **[ማ]ዳመጥ** … ጭፈራ **[ማ]የት**."]]),
          anim("Three ways to begin", [["s:በላ", "**he ate**: an ordinary verb.", "በላ"], ["p:መ* s:ብላት", "Put **መ** in front: **to eat**.", "መብላት"], ["s:አደረገ", "**he did**: begins with **አ**.", "አደረገ"], ["p:ማ* s:ድረግ", "**አ** and **መ** melt into **ማ**: **to do**.", "ማድረግ"], ["s:ተመለሰ", "**he came back**: begins with **ተ**.", "ተመለሰ"], ["p:መ* s:መለስ", "**ተ** goes away and **መ** comes: **to come back**.", "መመለስ"]]),
          table("The three patterns", "Look at the first letter of the past.", ["begins with", "he …", "to …", "English"], [["any other letter", "ሄደ", "[መ]ሄድ", "to go"], ["", "መጣ", "[መ]ምጣት", "to come"], ["", "ከፈተ", "[መ]ክፈት", "to open"], ["አ", "አየ", "[ማ]የት", "to see"], ["", "አነበበ", "[ማ]ንበብ", "to read"], ["", "አወቀ", "[ማ]ወቅ", "to know"], ["ተ", "ተማረ", "[መ]ማር", "to learn"], ["", "ተጫወተ", "[መ]ጫወት", "to play"], ["", "ተገናኘ", "[መ]ገናኘት", "to meet"]], { more: "l07-g1", warn: "Many short verbs get a **ት** at the end: መብላ**ት**, መምጣ**ት**, ማየ**ት**. Learn each one whole." }),
          items("Listen: to do what?", null, [ mc("What did you hear?", ["to buy", "to bring", "to open"], 0, "**መግዛት**: to buy.", { listen: "መግዛት", word: "መግዛት" }), mc("What did you hear?", ["to learn", "to come back", "to play"], 2, "**መጫወት**: to play.", { listen: "መጫወት", word: "መጫወት" }), mc("What did you hear?", ["to see", "to know", "to read"], 1, "**ማወቅ**: to know.", { listen: "ማወቅ", word: "ማወቅ" }) ]) ] },
        practice: { what: "Turn the past into “to …”.", steps: [
          items("Which beginning?", null, [ use("l07-g1-1"), use("l07-g1-2") ]),
          task("To come", "l07-g1-3"), task("To eat", "l07-g1-4"), task("To see", "l07-g1-5"), task("To come back", "l07-g1-6"), task("To read", "l07-g1-7"), task("One of each", "l07-g1-9"), task("Three more", "l07-g1-10") ] },
        communicate: { what: "Say what is good, hard or easy.", steps: [
          aloud("What do you think of it?", "Start with “to …” and say it aloud, then look.", [ ask("**Dancing** is hard.", "መጨፈር ከባድ ነው።", "Dancing is hard."), ask("**Reading** is good.", "ማንበብ ጥሩ ነው።", "Reading is good."), ask("**Eating in Ethiopia** is easy.", "በኢትዮጵያ መብላት ቀላል ነው።", "Eating in Ethiopia is easy.") ]),
          task("Six verbs you know", "l07-g1-11") ] } },
      { title: "I want to, I like to", am: "መብላት እፈልጋለሁ", what: "First what, then “to do”, and the person comes last.",
        explain: { what: "Build the sentence from the front; only the end changes.", steps: [
          anim("I like drinking coffee", [["a:ቡና", "First the thing: **coffee**.", "ቡና"], ["a:ቡና b:መጠጣት*", "Then **to drink**.", "ቡና መጠጣት"], ["a:ቡና b:መጠጣት s:እወዳለሁ*", "Last the verb that says who: **I like drinking coffee**.", "ቡና መጠጣት እወዳለሁ"], ["a:ቡና b:መጠጣት s:አልወድም*", "**I don't like drinking coffee.** Only the last word changed.", "ቡና መጠጣት አልወድም"], ["a:ቡና b:መጠጣት s:እፈልጋለሁ*", "**I want to drink coffee.**", "ቡና መጠጣት እፈልጋለሁ"]]),
          table("Want and like", "Two verbs for every day.", ["", "want", "like"], [["I", "[እ]ፈልጋ[ለሁ]", "[እ]ወዳ[ለሁ]"], ["you, a man", "[ት]ፈልጋ[ለህ]", "[ት]ወዳ[ለህ]"], ["you, a woman", "[ት]ፈልጊ[ያለሽ]", "[ት]ወጃ[ለሽ]"], ["he", "[ይ]ፈልጋ[ል]", "[ይ]ወዳ[ል]"], ["she", "[ት]ፈልጋ[ለች]", "[ት]ወዳ[ለች]"], ["we", "[እን]ፈልጋ[ለን]", "[እን]ወዳ[ለን]"], ["I … not", "[አል]ፈልግ[ም]", "[አል]ወድ[ም]"]], { more: "l07-g2", warn: "To a woman, **ድ** changes its sound: ትወ**ዳ**ለህ, but ትወ**ጃ**ለሽ." }),
          still("In order to", "**ለ** in front of “to …” says why you go.", [["I go to Piassa to buy a book", "መጽሐፍ **ለ**መግዛት ወደ ፒያሳ እሄዳለሁ።"], ["I go to the market to buy fruit", "ፍራፍሬ **ለ**መግዛት ወደ ገበያ እሄዳለሁ።"]], { from: { am: "ሙዚቃ ማዳመጥ **እፈልጋለሁ**። ጭፈራ ማየት **እወዳለሁ**።", en: "I want to listen to music. I like watching the dancing." } }),
          items("Listen: want or like?", null, [ mc("Want or like?", ["want", "like"], 1, "**እወዳለሁ**: I like.", { listen: "መዋኘት እወዳለሁ።", word: "እወዳለሁ" }), mc("Want or like?", ["want", "like"], 0, "**እፈልጋለሁ**: I want.", { listen: "መመለስ እፈልጋለሁ።", word: "እፈልጋለሁ" }), mc("Who is asked?", ["a man", "a woman"], 1, "**ትወጃለሽ**: you like, to a woman.", { listen: "ምን መብላት ትወጃለሽ?" }) ]) ] },
        practice: { what: "Change only the end.", steps: [
          items("Think about it", null, [ use("l07-g2-1"), use("l07-g2-2") ]),
          task("Make it negative", "l07-g2-3"), task("Ask a woman", "l07-g2-4"), task("From like to want", "l07-g2-5"), task("Into English", "l07-g2-6"), task("Into English", "l07-g2-7"), task("Injera, but not tea", "l07-g2-8"), task("To the market, to buy fruit", "l07-g2-9") ] },
        communicate: { what: "Find something you both like.", steps: [
          role("What shall we do?", "You and Martha have a free afternoon. Say each answer aloud, then choose or type it.", "ማርታ", { a: ["ዛሬ ምን ማድረግ ትፈልጊያለሽ?", "What do you want to do today?", ["ሲኒማ ማየት እፈልጋለሁ።", "I want to see a film.", "b"], ["ሙዚቃ ማዳመጥ እፈልጋለሁ።", "I want to listen to music.", "c"]], b: ["ሲኒማ? ሲኒማ ማየት አልወድም። መዋኘት ትወጃለሽ?", "A film? I don't like watching films. Do you like swimming?", ["አዎ፤ መዋኘት እወዳለሁ።", "Yes, I like swimming.", "d"], ["አይ፤ መዋኘት አልወድም። ቡና መጠጣት እፈልጋለሁ።", "No, I don't like swimming. I want to drink coffee.", "d"]], c: ["በጣም ጥሩ! እኔም ሙዚቃ እወዳለሁ። ምን መብላት ትፈልጊያለሽ?", "Very good! I like music too. What do you want to eat?", "ሽሮ መብላት እፈልጋለሁ።", "d"], d: ["እሺ! በጣም ጥሩ።", "All right! Very good."] }),
          task("Want three, like three", "l07-g2-10") ] } },
      { title: "Can, must, don't have to", am: "እችላለሁ፣ አለብኝ", what: "Two more endings for the same sentence.",
        explain: { what: "Same order as before; new last words.", steps: [
          anim("It is on me", [["s:አለ", "**there is**. You know it from Lesson 4.", "አለ"], ["s:አለ m:ብ* e:ኝ*", "“It is on me”: **I must**.", "አለብኝ"], ["a:መሄድ s:አለ m:ብ e:ኝ", "**I must go.**", "መሄድ አለብኝ"], ["a:መሄድ s:አለ m:ብ e:ሽ*", "Change the person at the end: **you must go**, to a woman.", "መሄድ አለብሽ"], ["a:መሄድ s:የለ* m:ብ e:ኝ z:ም*", "**I don't have to go.**", "መሄድ የለብኝም"]]),
          table("Can and must", "Say “to …” first: **መምጣት** እችላለሁ.", { tables: [ { title: "can", heads: ["", "can", "cannot"], rows: [["I", "[እ]ችላ[ለሁ]", "[አል]ችል[ም]"], ["you, a man", "[ት]ችላ[ለህ]", "[አት]ችል[ም]"], ["you, a woman", "[ት]ችያ[ለሽ]", "[አት]ችይ[ም]"], ["he", "[ይ]ችላ[ል]", "[አይ]ችል[ም]"], ["we", "[እን]ችላ[ለን]", "[አን]ችል[ም]"]] }, { title: "must", heads: ["", "must", "don't have to"], rows: [["I", "አለብ[ኝ]", "የለብ[ኝ]ም"], ["you, a man", "አለብ[ህ]", "የለብ[ህ]ም"], ["you, a woman", "አለብ[ሽ]", "የለብ[ሽ]ም"], ["he", "አለበ[ት]", "የለበ[ት]ም"], ["she", "አለባ[ት]", "የለባ[ት]ም"], ["we", "አለብ[ን]", "የለብ[ን]ም"], ["you all", "አለባ[ችሁ]", "የለባ[ችሁ]ም"]] } ] }, { more: "l07-g3", warn: "With a thing instead of “to …”, it is what you have to do: ነገ ብዙ **ሥራ አለብኝ**, I have a lot of work tomorrow." }),
          items("Listen: can, cannot, must?", null, [ mc("What does the person say?", ["I can come", "I cannot come", "I must come"], 1, "**አልችልም**: I cannot.", { listen: "ነገ መምጣት አልችልም።", word: "አልችልም" }), mc("What does the person say?", ["I must go", "I can go", "I don't have to go"], 0, "**አለብኝ**: I must.", { listen: "ዛሬ ገበያ መሄድ አለብኝ።", word: "አለብኝ" }), mc("Who must learn?", ["I", "she", "we"], 1, "**አለባት**: she must.", { listen: "መማር አለባት።" }) ]) ] },
        practice: { what: "Choose the person, then turn it round.", steps: [
          items("Which one?", null, [ use("l07-g3-1"), use("l07-g3-2"), use("l07-g3-3") ]),
          task("Who must?", "l07-g3-4"), task("Who can?", "l07-g3-5"), task("Make it negative", "l07-g3-6"), task("Say it about yourself", "l07-g3-7"), task("Into English", "l07-g3-8"),
          build("Build a sentence", "Choose one from each column.", ["when", "what", "to …", "can or must"], [["ዛሬ", "ነገ"], ["ገበያ", "ሥራዬን", "መጽሐፍ"], ["መሄድ", "መጨረስ", "ማንበብ"], ["አለብኝ", "እችላለሁ", "አልችልም"]], [["Today I must go to the market.", [0, 0, 0, 0]], ["Tomorrow I can finish my work.", [1, 1, 1, 1]], ["Today I cannot read a book.", [0, 2, 2, 2]]], "The person sits in the last word."),
          task("Into Amharic", "l07-g3-9") ] },
        communicate: { what: "Make a plan that works for everybody.", steps: [
          role("Can you come?", "Seble telephones. Say each answer aloud, then choose or type it.", "ሰብለ", { a: ["ሽፍን! ነገ ወደ ገበያ መሄድ ትችያለሽ?", "Shifin! Can you go to the market tomorrow?", ["አዎ፤ እችላለሁ።", "Yes, I can.", "b"], ["አይ፤ አልችልም። ነገ ብዙ ሥራ አለብኝ።", "No, I can't. I have a lot of work tomorrow.", "c"]], b: ["በጣም ጥሩ! በስንት ሰዓት መገናኘት እንችላለን?", "Very good! What time can we meet?", "በሦስት ሰዓት መገናኘት እንችላለን።", "d"], c: ["እሺ። ቅዳሜ መሥራት አለብሽ?", "All right. Do you have to work on Saturday?", "አይ፤ ቅዳሜ መሥራት የለብኝም።", "d"], d: ["ጥሩ! ምን መግዛት አለብን?", "Good! What do we have to buy?", ["ፍራፍሬ መግዛት አለብን።", "We have to buy fruit.", "e"], ["በርበሬና ሽንኩርት መግዛት አለብን።", "We have to buy berbere and onions.", "e"]], e: ["እሺ! ደህና ሁኚ።", "All right! Goodbye."] }),
          task("Must, don't have to, cannot", "l07-g3-10") ] } },
      { title: "Wash yourself, meet each other", am: "ታጠበ፣ ራሴን", what: "What the **ተ** at the front of a verb does.",
        explain: { what: "Compare the pairs, then say “myself”.", steps: [
          still("What ተ changes", "The action comes back to the person, or goes between two people.", [["he washed something", "**አ**ጠበ"], ["he washed himself", "**ታ**ጠበ"], ["he taught", "**አስ**ተማረ"], ["he learned", "**ተ**ማረ"], ["he brought together", "**አ**ገናኘ"], ["they met each other: he met", "**ተ**ገናኘ"]], { from: { am: "ከመብላታችን በፊት እጃችንን **እንታጠባለን**።", en: "Before eating we wash our hands." }, more: "l07-g4" }),
          table("Myself, yourself", "**ራስ** is head, and also self.", ["", "self"], [["myself", "ራ[ሴን]"], ["yourself, a man", "ራስ[ህን]"], ["yourself, a woman", "ራስ[ሽን]"], ["himself", "ራ[ሱን]"], ["herself", "ራ[ሷን]"], ["ourselves", "ራሳ[ችንን]"]], { more: "l07-g4" }),
          items("Listen", null, [ mc("What did he wash?", ["himself", "something else"], 0, "**ታጠበ**: he washed himself.", { listen: "ታጠበ", word: "ታጠበ" }), mc("What can the person do?", ["introduce themselves", "wash themselves"], 0, "**ራሴን ማስተዋወቅ**: to introduce myself.", { listen: "ራሴን ማስተዋወቅ እችላለሁ።" }) ]) ] },
        practice: { what: "Think, choose, then write.", steps: [
          items("What changes?", null, [ use("l07-g4-1"), use("l07-g4-2"), use("l07-g4-3") ]),
          task("Myself, yourself", "l07-g4-4"), task("I can introduce myself", "l07-g4-5"), task("Before eating", "l07-g4-6") ] },
        communicate: { what: "Before dinner.", steps: [
          aloud("At the table", "Answer or ask aloud, then look.", [ ask("Ask a woman **if she washed her hands**.", "እጅሽን ታጠብሽ?", "Did you wash your hands?"), ask("Say that **you can introduce yourself**.", "ራሴን ማስተዋወቅ እችላለሁ።", "I can introduce myself."), ask("Say that **we wash our hands before eating**.", "ከመብላታችን በፊት እጃችንን እንታጠባለን።", "Before eating we wash our hands.") ]),
          task("Four verbs with ተ", "l07-g4-7") ] } }
    ],
    together: {
      what: "Use the whole lesson: go out for dinner, write a note to your cook, then review.",
      speaking: { title: "Speaking: at the restaurant", what: "Order, refuse politely, and plan the rest of the evening.", steps: [
        role("A table for four", "Alemu works in the restaurant. Say each answer aloud, then choose or type it.", "አለሙ", { a: ["እንኳን ደህና መጣሽ! ምን መብላት ትፈልጊያለሽ?", "Welcome! What do you want to eat?", ["በያይነቱ መብላት እፈልጋለሁ።", "I want to eat beyaynetu.", "b"], ["ዶሮ ወጥ መሞከር እፈልጋለሁ።", "I want to try doro wot.", "c"]], b: ["በጣም ጥሩ! ሽሮና ምስር አለ። ጥሬ ሥጋስ?", "Very good! There is shiro and lentils. And raw meat?", "አመሰግናለሁ፤ ግን ጥሬ ሥጋ መብላት አልችልም።", "d"], c: ["ይቅርታ፤ ዛሬ ዓርብ ነው። ዶሮ ወጥ የለም።", "Sorry, today is Friday. There is no doro wot.", "ምንም አይደለም። በያይነቱ እበላለሁ።", "d"], d: ["እሺ። ምን መጠጣት ትፈልጊያለሽ?", "All right. What do you want to drink?", ["ውኃ እፈልጋለሁ።", "I want water.", "e"], ["ቡና መጠጣት እፈልጋለሁ።", "I want to drink coffee.", "e"]], e: ["ጥሩ። ሹካ ትፈልጊያለሽ?", "Good. Do you want a fork?", "አይ፤ በእጅ መብላት እወዳለሁ።", "f"], f: ["በጣም ጥሩ!", "Very good!"] }),
        write("My perfect evening", "Plan an evening: where, what you want to eat, what you want to do after, and what you can't or don't have to do. Save it, record it, then try once without reading.", "ዓርብ ማታ ከጓደኞቼ ጋር ወደ ፒያሳ መሄድ እፈልጋለሁ።\nበአሥራ ሁለት ሰዓት መገናኘት እንችላለን።\nእንጀራ በወጥ መብላት እወዳለሁ፤ ግን ጥሬ ሥጋ መብላት አልችልም።\nከምግብ በኋላ ሙዚቃ ማዳመጥ እፈልጋለሁ።\nቅዳሜ መሥራት የለብኝም!", "On Friday evening I want to go to Piassa with my friends. We can meet at twelve o'clock. I like eating injera with wot, but I cannot eat raw meat. After the meal I want to listen to music. On Saturday I don't have to work!", ["Two things I want to do.", "One thing I like.", "One thing I can't do, or don't have to.", "A time to meet."], { rows: 7, modelAfter: true, plan: ["**When, where, with whom.** … መሄድ እፈልጋለሁ", "**The time.** … መገናኘት እንችላለን", "**The food.** … መብላት እወዳለሁ", "**After that.** ከምግብ በኋላ …", "**Tomorrow.** … አለብኝ / የለብኝም"] }) ] },
      writing: { title: "Writing: a note to your cook", what: "Seble is going to cook for you. Tell her what you can eat.", steps: [
        write("A note to Seble", "Thank her. Say what you like eating, what you don't like, what you cannot eat, what you want to try and what you can bring. Eight or nine sentences.", "ሰላም ሰብለ! አመሰግናለሁ።\nሽሮ መብላት እወዳለሁ።\nምስር ወጥ መብላት እወዳለሁ።\nጎመን መብላት እወዳለሁ።\nሻይ መጠጣት አልወድም፤ ቡና እወዳለሁ።\nጥሬ ሥጋ መብላት አልችልም።\nዶሮ ወጥ መሞከር እፈልጋለሁ።\nእንጀራ ከገበያ ማምጣት እችላለሁ።\nይኸው ነው። አመሰግናለሁ።", "Hello Seble! Thank you. I like eating shiro. I like eating lentil wot. I like eating greens. I do not like drinking tea; I like coffee. I cannot eat raw meat. I want to try doro wot. I can bring injera from the market. That is all. Thank you.", ["A greeting, thanks and a close.", "“To …” comes before want, like and can.", "One thing I don't like, one I cannot eat.", "Something I can bring."], { rows: 9, modelAfter: true, plan: ["**Greeting, thanks.** ሰላም ሰብለ! …", "**I like.** … መብላት እወዳለሁ", "**I don't like.** … አልወድም", "**I cannot.** … አልችልም", "**I want to try.** … መሞከር እፈልጋለሁ", "**I can bring.** … ማምጣት እችላለሁ", "**Close.** ይኸው ነው።"], links: [["እና", "and"], ["ግን", "but"], ["ስለዚህ", "so"]] }) ] }
    }
  });
})();
