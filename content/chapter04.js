/* Lesson 4 in four sections. Uses the words, story and grammar of lesson04.js; helpers are in chapter-kit.js. */
(function () {
  const Kit = window.Kit, { mc, tf, tfl, ty, odd, sp, ask, pic, items, order, match, gap, tap, anim, still, table, build, aloud, frame, write, scene, note, use, task, role, intro, expr } = Kit;
  const who = Kit.who(["ሽፍን", "ማርታ", "አበበ"]);
  Kit.chapter({
    lesson: 4, parts: ["ዛ", "ቤ", "ፉ", "ቱ", "ቹ", "ትል"], title: "Shifin's new house", goal: "Say what there is in a house and where it is, point things out, talk about the weather, and compare two things.",
    short: { "ቁም ሣጥን": "wardrobe", "ብፌ": "sideboard", "መወልወያ": "mop", "ጀበና": "clay coffee pot", "አቦል": "first round of coffee", "ቶና": "second round", "በረካ": "third round", "ሙቀጫ": "mortar", "ወግ": "custom", "ጅማ": "Jimma, a town", "ይሞቃል": "it is warm", "ይበርዳል": "it is cold", "ይጣፍጣል": "it is tasty", "ጠፋህ": "where have you been?", "ታዲያስ": "what's new?", "ይህ": "this", "ያ": "that", "ለ": "for, to", "በ": "in, at, with", "በኩል": "by way of", "ላይኛው": "the upper one" },
    vocabulary: {
      decks: [
        { title: "the house", decks: [
          ["building", "Parts of a house", "በር", "መስኮት", "ግድግዳ", "ጣራ", "ኮርኒስ", "ወለል", "ክፍል", "ግቢ", "አጥር", "ላይኛው"],
          ["furniture", "Furniture", "ጠረጴዛ", "ወንበር", "መጽሐፍ መደርደሪያ", "ቁም ሣጥን", "መሳቢያ", "ብፌ", "ሥዕል", "ሻንጣ"],
          ["clean", "Water and cleaning", "ውኃ", "ቧንቧ", "ባልዲ", "መጥረጊያ", "መወልወያ", "ንጹሕ"] ] },
        { title: "the kitchen", decks: [
          ["kitchen", "At the table and the stove", "ማንኪያ", "ሹካ", "ሳሕን", "ብርጭቆ", "ስኒ", "ጭልፋ", "መጥበሻ", "ብረት ድስት", "ሸክላ ድስት", "ምግብ", "ስኳር"],
          ["coffee", "Coffee", "ቡና", "ሻይ", "ጀበና", "የሻይ ጀበና", "አቦል", "ቶና", "በረካ", "እጣን", "ሙቀጫ", "ወግ", "እንግዳ"],
          ["meals", "Meals", "ቁርስ", "ምሳ", "መክሰስ", "እራት", "ይጣፍጣል"] ] },
        { title: "outside", decks: [
          ["town", "Around the house", "ቤተ-መጻሕፍት", "ቤተክርስቲያን", "መስጊድ", "መንገድ", "ቢሮ", "ዛፍ", "ተራራ", "ወንዝ", "ጅማ"],
          ["weather", "The weather", "አየር", "ይሞቃል", "ይቀዘቅዛል", "ይበርዳል", "ቀዝቃዛ", "ለምለም"],
          ["like", "What is it like?", "አዲስ", "ብዙ", "በቂ", "አጭር", "ረጅም", "ከባድ", "ቀላል", "ጎበዝ", "ያምራል", "ታዲያስ", "ጠፋህ"] ] },
        { title: "where is it?", decks: [
          ["point", "There is, this and that", "አለ", "የለም", "ይህ", "ያ", "እነዚህ", "እነዚያ", "እዚህ", "እዚያ"],
          ["back", "Place words", "ላይ", "ውስጥ", "ሥር", "አጠገብ", "ጀርባ", "ፊትለፊት", "ዙሪያ", "መካከል", "ጎን", "በላይ", "በታች", "ውጭ"],
          ["front", "Small words before a noun", "ለ", "በ", "ከ", "ወደ", "ስለ", "እንደ", "ያለ", "ጋር", "በኩል", "በፊት", "በኋላ"] ] }
      ],
      practice: { what: "From single things to a whole room.", steps: [
        items("The word that doesn't belong", "Three go together. Tap the one that doesn't.", [ use("l04-vocab-p1"), use("l04-vocab-p2"), use("l04-vocab-p3"), odd(["ቁርስ", "ምሳ", "እራት", "አጥር"], 3, "**አጥር** is a fence. The others are meals.", "አጥር") ]),
        task("In the kitchen", "l04-vocab-p4"),
        items("Listen and look", "This is Shifin's kitchen. Is it true?", [ tfl("ጀበናው በብፌ ላይ አለ።", "The coffee pot is on the sideboard.", true, "It stands on top: **ላይ**.", { word: "ጀበና" }), tfl("ስኳር በብፌ ላይ አለ።", "There is sugar on the sideboard.", false, "There is no sugar: **ስኳር የለም።**", { word: "ስኳር" }), tfl("ስኒዎቹ ከጀበናው አጠገብ አሉ።", "The cups are next to the pot.", true, "**አጠገብ** is next to.", { word: "አጠገብ" }) ], { pic: "say-kitchen" }),
        gap("Finish the paragraph", "A room in Shifin's house. Two words in the box are extra.", "ክፍሉ ትንሽ ነው፤ ግን ___ ነው። ጠረጴዛና ሁለት ___ አለ። መጽሐፎቹ በመደርደሪያው ___ አሉ። ሥዕሉ በግድግዳ ላይ ነው፤ በጣም ___። ከመስኮቱ ውጭ ትልቅ ___ አለ።", [
          ["ንጹሕ", "1", "**ንጹሕ** is clean.", "Small, but …"], ["ወንበር", "2", "A table and two chairs.", "What stands at a table?"], ["ላይ", "3", "Books stand **on** a shelf: **ላይ**.", "On, or in?"], ["ያምራል", "4", "**ያምራል**: it looks lovely.", "What do you say about a nice picture?"], ["ዛፍ", "5", "Outside the window there is a tree.", "It stands in the compound."] ],
          ["ሹካ", "ምሳ"], null, "The room is small, but it is clean. There are a table and two chairs. The books are on the shelf. The picture is on the wall; it is very beautiful. Outside the window there is a big tree.", "ሽፍን"),
        task("What belongs where?", "l04-vocab-p5"),
        task("Martha helps you unpack", "l04-vocab-c1") ] },
      yourturn: { what: "Now your own home.", steps: [
        frame("Your home", "Choose what is true for you, or type your own.", "በቤቴ ውስጥ **ሦስት ክፍል** አለ። ከቤቴ አጠገብ **ገበያ** አለ። በቤቴ ውስጥ **ጀበና** የለም። ዛሬ አየሩ **ይሞቃል**።", "There are three rooms in my house. There is a market next to my house. There is no coffee pot in my house. Today the weather is warm.", [
          ["በቤቴ ውስጥ {1} ክፍል አለ።", "There are … rooms in my house.", ["number", ["ሁለት", "two"], ["ሦስት", "three"], ["አራት", "four"], ["አምስት", "five"]]],
          ["ከቤቴ አጠገብ {1} አለ።", "Next to my house there is …", ["place", ["ገበያ", "a market"], ["መንገድ", "a road"], ["ትምህርት ቤት", "a school"], ["ቤተክርስቲያን", "a church"], ["መስጊድ", "a mosque"]]],
          ["በቤቴ ውስጥ {1} የለም።", "There is no … in my house.", ["thing", ["ጀበና", "coffee pot"], ["ብፌ", "sideboard"], ["ሙቀጫ", "mortar"], ["ስኳር", "sugar"]]],
          ["ዛሬ አየሩ {1}።", "Today the weather is …", ["weather", ["ይሞቃል", "warm"], ["ይቀዘቅዛል", "cold"], ["ቀዝቃዛ ነው", "cold"]]] ]),
        aloud("A guest asks", "Answer aloud, then look.", [ sp("ማርታ", "ስንት ክፍል አለ?", "How many rooms are there?", "ሦስት ክፍል አለ።", "There are three rooms."), sp("ማርታ", "ቡና በስኳር ወይስ ያለስኳር ትፈልጊያለሽ?", "Do you want coffee with sugar or without?", "ያለስኳር እፈልጋለሁ።", "I want it without sugar."), sp("ማርታ", "አየሩ እንዴት ነው?", "What is the weather like?", "ዛሬ አየሩ ቀዝቃዛ ነው።", "Today the weather is cold.") ]),
        task("The room you are in", "l04-vocab-c2") ] }
    },
    story: {
      what: "Shifin moves into her own house. Her friends help, and the sugar is missing.",
      episode: { what: "Five short scenes with pictures. Read, listen or both. You don't need every word.", steps: [
        intro("Shifin has a house of her own in Bole. Martha and Abebe come on Sunday to see it.", "Shifin met Martha's family. Martha's brother turned out to be her friend Abebe.", [["ሽፍን", "shows her new house"], ["ማርታ", "asks about everything"], ["አበበ", "wants coffee"]], "Listen for አለ, there is, and የለም, there is not."),
        scene("Scene 1: The house", 0, 8, "Martha and Abebe look around.", "What is opposite the house?", mc("What is opposite the house?", ["a library", "a church", "a market"], 1, "**ከቤቴ ፊትለፊት ቤተክርስቲያን አለ።**", { word: "ፊትለፊት" })),
        scene("Scene 2: The suitcases", 9, 15, "Inside, nothing is in its place yet.", "What is in the suitcases?", mc("What is in the suitcases?", ["clothes and books", "cups and plates", "pictures and sugar"], 0, "**ልብስ አለ**, and in the other one **መጽሐፍ አለ**.", { word: "ሻንጣ" })),
        scene("Scene 3: The kitchen", 16, 22, "Abebe wants coffee.", "What is missing?", mc("What is missing?", ["the coffee pot", "the cups", "the sugar"], 2, "**ስኳር የለም።** They drink it without.", { word: "ስኳር" }), [19, "Is there sugar? Guess.", "Yes", "No"]),
        scene("Scene 4: Coffee and weather", 23, 29, "The coffee is on the stove.", "What is the weather like?", mc("What is the weather like today?", ["warm", "cold", "very hot"], 1, "**ዛሬ አየሩ ቀዝቃዛ ነው።** In Jimma it is warm.", { word: "ቀዝቃዛ" })),
        scene("Scene 5: Tomorrow", 30, 36, "They talk about the week.", "When is there no class?", mc("When is there no class?", ["on Monday", "on Saturday and Sunday", "in the afternoon"], 1, "**ቅዳሜና እሑድ ትምህርት የለም።**", { word: "የለም" })),
        expr() ] },
      comprehension: { what: "Did you follow it?", steps: [
        items("True or false?", null, [ use("l04-story-q3"), use("l04-story-q4"), use("l04-story-q5"), tf("በግቢው ውስጥ ሁለት ዛፍ አለ።", "There are two trees in the compound.", true, "Shifin says so, and there is a fence around the house.", { word: "ግቢ" }), tf("መርካቶ ከቤቷ ቅርብ ነው።", "Merkato is near her house.", false, "**መርካቶ ከዚህ ሩቅ ነው።** Only a small market is near.") ]),
        items("Who said it?", null, [ use("l04-story-q1"), use("l04-story-q2"), who("ሥዕል አለሽ? ግድግዳው ባዶ ነው።", "Do you have a picture? The wall is empty.", 1, "Martha looks at the empty wall."), who("አዲስ አበባ እንደ ዴንቨር ነው።", "Addis Ababa is like Denver.", 0, "Shifin comes from a city in the mountains.") ]),
        match("What belongs together?", "Join the two halves.", [["ጀበናው", "በምድጃ ላይ አለ"], ["ማንኪያና ሹካ", "በመሳቢያ ውስጥ አለ"], ["መደርደሪያው", "ከግድግዳው አጠገብ ነው"], ["ቤተ-መጻሕፍት", "ከቤተክርስቲያኑ አጠገብ ነው"], ["አጥር", "በቤቱ ዙሪያ አለ"]], "Each place word has its own partner in front: **በ** or **ከ**."),
        items("Read it again", "Short answers.", [ use("l04-story-q6"), use("l04-story-q7"), use("l04-story-q8") ]),
        task("Put the story in order", "l04-story-q9") ] },
      further: { what: "Ask, give your opinion, and a short note about coffee.", steps: [
        aloud("You ask the questions", "You are visiting a new house. Ask aloud, then look.", [ ask("Ask **how many rooms** there are.", "ስንት ክፍል አለ?", "How many rooms are there?"), ask("Ask **what is in the compound**.", "በግቢው ውስጥ ምን አለ?", "What is in the compound?"), ask("Ask **if the market is near**.", "ገበያው ቅርብ ነው?", "Is the market near?"), ask("Ask **if there is work tomorrow**.", "ነገ ሥራ አለ?", "Is there work tomorrow?") ]),
        task("Your opinion", "l04-story-x2"),
        note("Note: three rounds of coffee", [["አቦል፣ ቶና፣ በረካ", "Coffee for a guest is made slowly, from green beans, and poured three times from the same pot. Each round has its name, and each is a little weaker."]], [ mc("Your host pours **አቦል**. What comes after it?", ["ቶና", "በረካ", "እራት"], 0, "**አቦል**, then **ቶና**, then **በረካ**.", { word: "ቶና" }), mc("What is the pot called?", ["ጀበና", "ስኒ", "ጭልፋ"], 0, "**ጀበና** is the clay pot; **ስኒ** is the cup.", { word: "ጀበና" }) ]),
        task("What happens next?", "l04-story-x1") ] }
    },
    grammar: [
      { title: "The house, the tree", am: "ቤቱ፣ ዛፉ", what: "“The” is an ending, not a word.",
        explain: { what: "Add the ending, then see where it goes when there is an adjective.", steps: [
          tap("Find it in the story", "Tap the line that fits.", [0, 2, 10, 22, 27], [["**The** new house is in Bole.", 0, "**አዲ[ሱ] ቤት**: the new house."], ["**The** coffee is ready.", 27, "**ቡና[ው]** ዝግጁ ነው።"], ["**The** water is clean.", 22, "**ውኃ[ው]** ንጹሕ ነው።"]]),
          anim("A tree, the tree", [["s:ዛፍ", "**a tree**. It ends in **ፍ**.", "ዛፍ"], ["s:ዛ e:ፉ*", "**the tree**: the last letter takes the vowel **u**.", "ዛፉ"], ["s:መኪና e:ው*", "After a vowel, add **ው**: **the car**.", "መኪናው"], ["s:ዛፎች e:ቹ*", "More than one: **ች** becomes **ቹ**, **the trees**.", "ዛፎቹ"], ["a:ትል e:ቁ* b:ቤት", "With an adjective, the ending sits on the **adjective**: **the big house**.", "ትልቁ ቤት"]]),
          table("Which ending?", "Look at the last sound of the word.", ["", "a …", "the …", "the … (more than one)"], [["house", "ቤት", "ቤ[ቱ]", "ቤቶ[ቹ]"], ["tree", "ዛፍ", "ዛ[ፉ]", "ዛፎ[ቹ]"], ["car", "መኪና", "መኪና[ው]", "መኪናዎ[ቹ]"], ["student, a man", "ተማሪ", "ተማሪ[ው]", "ተማሪዎ[ቹ]"], ["student, a woman", "ተማሪ", "ተማሪ[ዋ]", "ተማሪዎ[ቹ]"], ["big house", "ትልቅ ቤት", "ትል[ቁ] ቤት", "ትልቆ[ቹ] ቤቶች"]], { more: "l04-g1", warn: "**ቤቱ** is both “the house” and “his house”. The rest of the sentence tells you which." }),
          items("Listen: a or the?", null, [ mc("What did you hear?", ["a road", "the road"], 1, "**መንገዱ**: the road.", { listen: "መንገዱ", word: "መንገድ" }), mc("What did you hear?", ["a picture", "the picture"], 0, "**ሥዕል**: a picture.", { listen: "ሥዕል", word: "ሥዕል" }), mc("What did you hear?", ["the suitcase", "the suitcases"], 1, "**ሻንጣዎቹ**: the suitcases.", { listen: "ሻንጣዎቹ", word: "ሻንጣ" }) ]) ] },
        practice: { what: "From “a” to “the”.", steps: [
          items("Which one?", null, [ use("l04-g1-1"), use("l04-g1-2"), mc("“The new house”", ["አዲስ ቤቱ", "አዲሱ ቤት", "አዲሱ ቤቱ"], 1, "One ending only, and on the adjective.") ]),
          task("Make it “the”", "l04-g1-3"), task("Make it “the”", "l04-g1-4"), task("Make it “the”", "l04-g1-6"), task("Four words", "l04-g1-8"), task("Into Amharic", "l04-g1-9") ] },
        communicate: { what: "Describe a room, first “a”, then “the”.", steps: [
          aloud("There is one. What is it like?", "Say both sentences aloud, then look.", [ pic("w-house", "There is a **house**. It is beautiful.", "ቤት አለ። ቤቱ ቆንጆ ነው።", "There is a house. The house is beautiful."), pic("w-jebena", "There is a **coffee pot**. It is black.", "ጀበና አለ። ጀበናው ጥቁር ነው።", "There is a coffee pot. The coffee pot is black."), ask("There is a **road**. It is long.", "መንገድ አለ። መንገዱ ረጅም ነው።", "There is a road. The road is long.") ]),
          task("Four things in your room", "l04-g1-10") ] } },
      { title: "This, that, these, those", am: "ይህ፣ ያ", what: "Point near or far, at a man, a woman, or many.",
        explain: { what: "Near and far, side by side.", steps: [
          anim("Near, then far", [["a:ይህ* b:ቤት", "**this house**, near me.", "ይህ ቤት"], ["a:ያ* b:ቤት", "**that house**, over there.", "ያ ቤት"], ["a:ይቺ* b:ተማሪ", "**this student**, a woman.", "ይቺ ተማሪ"], ["a:እነዚህ* b:ተማሪዎች", "**these students**.", "እነዚህ ተማሪዎች"], ["a:እነዚያ* b:ተማሪዎች", "**those students**.", "እነዚያ ተማሪዎች"]]),
          table("Pointing words", "They come before the noun, or stand alone.", ["", "near", "far"], [["a man or a thing", "[ይህ]", "[ያ]"], ["a woman", "[ይቺ]", "[ያቺ]"], ["more than one", "[እነዚህ]", "[እነዚያ]"], ["a place", "[እዚህ] · here", "[እዚያ] · there"], ["from a place", "[ከዚህ] · from here", ""]], { more: "l04-g2", warn: "**ያ** is “that”. **የ** is “of”. Read the whole word." }),
          items("Listen: near or far?", null, [ mc("Near or far?", ["near", "far"], 1, "**ያ**: that.", { listen: "ያ ቤት የኔ ነው።", word: "ያ" }), mc("Near or far?", ["near", "far"], 0, "**እነዚህ**: these.", { listen: "እነዚህ መጽሐፎች አዲስ ናቸው።", word: "እነዚህ" }), mc("Near or far?", ["near", "far"], 0, "**እዚህ**: here.", { listen: "እዚህ አለሁ።", word: "እዚህ" }) ]) ] },
        practice: { what: "Choose, change and translate.", steps: [
          items("Which word?", null, [ use("l04-g2-1"), use("l04-g2-2") ]),
          task("This, that, these", "l04-g2-3"), task("From this to that", "l04-g2-4"), task("One to many", "l04-g2-5"), task("Into Amharic", "l04-g2-6"), task("Into Amharic", "l04-g2-7") ] },
        communicate: { what: "Show someone around.", steps: [
          aloud("Show your house", "A guest has arrived. Point and say it aloud, then look.", [ ask("**This is my room.**", "ይህ ክፍሌ ነው።", "This is my room."), ask("**That big car is ours.**", "ያ ትልቅ መኪና የኛ ነው።", "That big car is ours."), ask("**These are my books.**", "እነዚህ መጽሐፎቼ ናቸው።", "These are my books."), ask("**It is far from here.**", "ከዚህ ሩቅ ነው።", "It is far from here.") ]),
          task("Two near, two far", "l04-g2-8") ] } },
      { title: "On, in, under, next to", am: "ላይ፣ ውስጥ፣ ሥር", what: "A place is a frame: one small word in front, one after.",
        explain: { what: "Build the frame, then learn the pairs.", steps: [
          anim("Build the frame", [["s:ዛፉ", "**the tree**", "ዛፉ"], ["p:ከ* s:ዛፉ", "Put **ከ** in front."], ["p:ከ s:ዛፉ c:ሥር*", "Then say where: **under the tree**.", "ከዛፉ ሥር"], ["p:ከ s:ዛፉ c:ጀርባ*", "Change the last word: **behind the tree**.", "ከዛፉ ጀርባ"], ["p:በ* s:ሻንጣው c:ውስጥ*", "Inside takes **በ** in front: **in the suitcase**.", "በሻንጣው ውስጥ"]]),
          table("The pairs", "Learn the front word and the back word together.", ["", "frame", "example"], [["on", "[በ]…[ላይ]", "ጀበናው **በ**ብፌ **ላይ** አለ።"], ["inside", "[በ]…[ውስጥ]", "**በ**ሻንጣው **ውስጥ** ልብስ አለ።"], ["around", "[በ]…[ዙሪያ]", "**በ**ቤቱ **ዙሪያ** አጥር አለ።"], ["under", "[ከ]…[ሥር]", "**ከ**ዛፉ **ሥር** ምን አለ?"], ["next to", "[ከ]…[አጠገብ]", "**ከ**ቤተክርስቲያኑ **አጠገብ** ነው።"], ["behind", "[ከ]…[ጀርባ]", "**ከ**ቤቴ **ጀርባ** መንገድ አለ።"], ["opposite", "[ከ]…[ፊትለፊት]", "**ከ**ቤትሽ **ፊትለፊት** ምን አለ?"]], { more: "l04-g3", warn: "With **ላይ** the front word is often left out: **ጠረጴዛ ላይ**. In speech **በ** is often just **እ**: **እቤት**, at home." }),
          table("The front words alone", "Some of them work without a partner.", ["", "", "example"], [["for, to a person", "[ለ]", "ይህ መጽሐፍ **ለ**አንቺ ነው።"], ["from", "[ከ]", "ቤቴ **ከ**ዚህ ሩቅ ነው።"], ["to a place", "[ወደ]", "**ወደ** ቤት"], ["with a thing", "[በ]", "ቡና **በ**ስኳር"], ["without", "[ያለ]", "ቡና **ያለ**ስኳር"], ["like", "[እንደ]", "**እንደ** ዴንቨር"]]),
          items("Listen: where is it?", null, [ mc("Where is the book?", ["on the table", "under the table", "behind the table"], 0, "**ላይ**: on.", { listen: "መጽሐፉ ጠረጴዛ ላይ አለ።", word: "ላይ" }), mc("Where is the road?", ["next to the house", "behind the house", "opposite the house"], 1, "**ጀርባ**: behind.", { listen: "ከቤቴ ጀርባ ትንሽ መንገድ አለ።", word: "ጀርባ" }), mc("Where is the bucket?", ["in the tap", "next to the tap", "under the tap"], 2, "**ሥር**: under.", { listen: "ባልዲው ከቧንቧ ሥር አለ።", word: "ሥር" }) ]) ] },
        practice: { what: "Choose the place word, then build the frame.", steps: [
          items("Where, or for whom?", null, [ use("l04-g3-1"), use("l04-g3-2"), use("l04-g3-3") ]),
          task("On, in, under", "l04-g3-4"), task("Around, opposite, behind", "l04-g3-5"),
          build("Build the place", "Choose one from each column.", ["what", "where", "", ""], [["መጽሐፉ", "ባልዲው", "ልብሱ"], ["በጠረጴዛው", "ከበሩ", "በሻንጣው"], ["ላይ", "ጀርባ", "ውስጥ"], ["አለ"]], [["The clothes are in the suitcase.", [2, 2, 2, 0]], ["The bucket is behind the door.", [1, 1, 1, 0]], ["The book is on the table.", [0, 0, 0, 0]]], "The front word and the back word belong together."),
          task("Behind the school", "l04-g3-6"), task("Under the table", "l04-g3-7"), task("With or without?", "l04-g3-8") ] },
        communicate: { what: "Tell people where things are.", steps: [
          aloud("Where is it?", "Look at the picture, say it aloud, then look.", [ pic("say-kitchen", "**The coffee pot.** Where is it?", "ጀበናው በብፌ ላይ አለ።", "The coffee pot is on the sideboard."), pic("say-fence", "**The fence.** Where is it?", "በቤቱ ዙሪያ አጥር አለ።", "There is a fence around the house."), pic("say-boxes", "**The books.** Where are they?", "መጽሐፎቹ በሻንጣው ውስጥ አሉ።", "The books are in the suitcase.") ]),
          task("Five things at home", "l04-g3-10") ] } },
      { title: "There is, there is not", am: "አለ፣ የለም", what: "Say that something, or someone, is there or not.",
        explain: { what: "The pair, then every person.", steps: [
          still("Two different verbs", "**ነው** says what something is. **አለ** says that it is there.", [["it is a book", "መጽሐፍ **ነው**።"], ["there is a book", "መጽሐፍ **አለ**።"], ["it is not a book", "መጽሐፍ **አይደለም**።"], ["there is no book", "መጽሐፍ **የለም**።"]], { from: { am: "ስኳር **የለም**። ቡና ያለስኳር ትፈልጊያለሽ?", en: "There is no sugar. Do you want coffee without sugar?" } }),
          table("People are there too", "With a person it means: I am here, you are here.", ["", "is there", "is not there"], [["I", "አለ[ሁ]", "የለ[ሁም]"], ["you, a man", "አለ[ህ]", "የለ[ህም]"], ["you, a woman", "አለ[ሽ]", "የለ[ሽም]"], ["he, it", "አለ", "የለ[ም]"], ["she", "አለ[ች]", "የለ[ችም]"], ["we", "አለ[ን]", "የለ[ንም]"], ["you all", "አላ[ችሁ]", "የላ[ችሁም]"], ["they", "አ[ሉ]", "የ[ሉም]"]], { more: "l04-g4", warn: "More than one thing: **መጽሐፎቹ ጠረጴዛ ላይ አ[ሉ]።**" }),
          items("Listen: there or not?", null, [ mc("Is there work tomorrow?", ["yes", "no"], 1, "**የለም**: there is none.", { listen: "ነገ ሥራ የለም።", word: "የለም" }), mc("Who is not at home?", ["I", "she", "they"], 1, "**የለችም**: she is not there.", { listen: "እቤት የለችም።" }), mc("One cup or more?", ["one", "more than one"], 1, "**አሉ** is for more than one.", { listen: "ስኒዎቹ በብፌ ላይ አሉ።", word: "ስኒ" }) ]) ] },
        practice: { what: "Choose the form, then turn it round.", steps: [
          items("Which verb?", null, [ use("l04-g4-1"), use("l04-g4-2") ]),
          task("Is Martha at home?", "l04-g4-4"), task("I'm here!", "l04-g4-5"), task("Make it negative", "l04-g4-6"), task("From ነው to አለ", "l04-g4-7"), task("Into Amharic", "l04-g4-8"), task("Into English", "l04-g4-9") ] },
        communicate: { what: "Talk about the kitchen, then your week.", steps: [
          role("Making coffee", "You are cooking with Abebe and cannot find anything. Say each answer aloud, then choose or type it.", "አበበ", { a: ["ቡና እንፈልጋለን! ቡና አለ?", "We want coffee! Is there coffee?", ["አዎ፤ ቡና አለ።", "Yes, there is coffee.", "b"], ["አዎ፤ አለ። ጀበናም አለ።", "Yes, there is. There is a pot too.", "b"]], b: ["ስኒዎቹ የት አሉ?", "Where are the cups?", "ስኒዎቹ በብፌ ላይ አሉ።", "c"], c: ["እሺ። ስኳር አለ?", "All right. Is there sugar?", "ስኳር የለም። ይቅርታ!", "d"], d: ["ምንም አይደለም። ማርታ እቤት አለች?", "It is nothing. Is Martha at home?", ["አዎ፤ አለች።", "Yes, she is.", "e"], ["አይ፤ የለችም።", "No, she is not.", "e"]], e: ["እሺ። ቡናው ዝግጁ ነው! አቦል!", "All right. The coffee is ready! Abol!"] }),
          task("Your week", "l04-g4-10") ] } },
      { title: "Comparing", am: "እንደ፣ ከ… ይበልጣል", what: "As big as, better than, the best of all.",
        explain: { what: "Two ways to put things side by side.", steps: [
          anim("As tall as", [["a:አለሙ c:ረጅም d:ነው", "**Alemu is tall.**", "አለሙ ረጅም ነው"], ["a:አለሙ p:እንደ* b:ሰብለ* c:ረጅም d:ነው", "Put **እንደ**, like, and the other person in the middle: **as tall as Seble**.", "አለሙ እንደ ሰብለ ረጅም ነው"], ["a:ሰብለ p:እንደ s:ኔ* c:ረጅም d:ነች", "With **I** it becomes one word: **እንደኔ**, like me.", "ሰብለ እንደኔ ረጅም ነች"]]),
          still("Better than, best of all", "**ከ** also means “than”. **ይበልጣል** is “it is more, it is bigger”. For **better**, say **ይሻላል**.", [["your house is bigger than mine", "ቤትሽ **ከ**ቤቴ **ይበልጣል**።"], ["your house is better than mine", "ቤትሽ **ከ**ቤቴ **ይሻላል**።"], ["this book is better than that one", "ይህ መጽሐፍ **ከ**ዚያ **ይበልጣል**።"], ["it is the best of all", "**ከሁሉ** ይበልጣል።"]], { from: { am: "ቤትሽ **ከ**ኔ ቤት **ይበልጣል**!", en: "Your house is bigger than mine!" }, more: "l04-g5" }),
          items("Listen: the same, or better?", null, [ mc("What does she say?", ["They are alike.", "One is better."], 0, "**እንደ**: like.", { listen: "ቤቴ እንደ ቤትሽ ነው።", word: "እንደ" }), mc("What does she say?", ["They are alike.", "One is bigger."], 1, "**ከ… ይበልጣል**: bigger than.", { listen: "ቤትሽ ከቤቴ ይበልጣል።" }) ]) ] },
        practice: { what: "Choose, join and write.", steps: [
          items("Which word?", null, [ use("l04-g5-1"), use("l04-g5-5") ]),
          task("As tall as", "l04-g5-2"), task("Like me", "l04-g5-3"), task("Join the two", "l04-g5-4"), task("Better than mine", "l04-g5-6") ] },
        communicate: { what: "Compare places and people you know.", steps: [
          aloud("Compare them", "Say it aloud, then look.", [ ask("**Addis Ababa** and **Denver** are alike.", "አዲስ አበባ እንደ ዴንቨር ነው።", "Addis Ababa is like Denver."), ask("**Abebe** is as clever as **Martha**.", "አበበ እንደ ማርታ ጎበዝ ነው።", "Abebe is as clever as Martha."), ask("Tell Martha that **her house** is better than yours.", "ቤትሽ ከቤቴ ይሻላል።", "Your house is better than mine.") ]),
          task("Three comparisons", "l04-g5-7") ] } }
    ],
    together: {
      what: "Use the whole lesson: show your house, leave a note for a guest, then review.",
      speaking: { title: "Speaking: show your house", what: "Martha visits. Then you describe your own home.", steps: [
        role("Martha comes to visit", "Show her the house. Say each answer aloud, then choose or type it.", "ማርታ", { a: ["ቤትሽ በጣም ቆንጆ ነው! ስንት ክፍል አለ?", "Your house is very beautiful! How many rooms are there?", ["ሁለት ክፍል አለ።", "There are two rooms.", "b"], ["ሦስት ክፍል አለ። ወጥ ቤትም አለ።", "There are three rooms. There is a kitchen too.", "b"]], b: ["ከቤትሽ ፊትለፊት ምን አለ?", "What is opposite your house?", "ከቤቴ ፊትለፊት መንገድ አለ።", "c"], c: ["ይህ ማን ነው? ሥዕሉ ያምራል!", "Who is this? The picture is lovely!", ["ይህ አባቴ ነው።", "This is my father.", "d"], ["ይቺ እናቴ ናት።", "This is my mother.", "d"]], d: ["መጽሐፎችሽ የት አሉ?", "Where are your books?", "መጽሐፎቼ በመደርደሪያው ላይ አሉ።", "e"], e: ["ዴንቨር እንዴት ነው? እንደ አዲስ አበባ ነው?", "What is Denver like? Is it like Addis Ababa?", "አዎ፤ ዴንቨር እንደ አዲስ አበባ ነው። ተራራ ላይ ነው።", "f"], f: ["በጣም ጥሩ! አሁን ቡና እንፈልጋለን።", "Very good! Now we want coffee."] }),
        write("My home", "Describe your home in six or seven sentences: the rooms, what is in them, what is around the house. Save it, record it, then try once without reading.", "ይህ ቤቴ ነው። ቤቴ ዴንቨር ነው።\nሦስት ክፍል አለ። ወጥ ቤቱ ትንሽ ነው፤ ግን ንጹሕ ነው።\nመጽሐፎቼ በመደርደሪያው ላይ አሉ።\nበግቢው ውስጥ ሁለት ዛፍ አለ።\nከቤቴ አጠገብ ትንሽ ገበያ አለ።\nቤቴ እንደ ቤትሽ ነው።", "This is my house. My house is in Denver. There are three rooms. The kitchen is small, but it is clean. My books are on the shelf. There are two trees in the compound. There is a small market next to my house. My house is like yours.", ["How many rooms, with አለ.", "Two things with a place word: ላይ, ውስጥ, አጠገብ …", "“The” on at least one word.", "One comparison with እንደ."], { rows: 8, modelAfter: true, plan: ["**Where** it is. ቤቴ … ነው", "**Rooms.** … ክፍል አለ", "**Inside.** … ላይ / … ውስጥ", "**Outside.** ከቤቴ … አለ", "**Compare it.** እንደ …"] }) ] },
      writing: { title: "Writing: a note for your guest", what: "A friend will stay in your house. Write from a plan.", steps: [
        write("A note for your guest", "You are away for a week and Martha is staying in your house. Tell her where everything is. Seven to nine sentences.", "ጤና ይስጥልኝ ማርታ።\nቁልፉ ከበሩ አጠገብ አለ።\nጀበናው በብፌ ላይ አለ። ስኒዎቹና ሳሕኖቹ በቁም ሣጥን ውስጥ አሉ።\nማንኪያና ሹካ በመሳቢያ ውስጥ አሉ።\nቡና አለ፤ ግን ስኳር የለም። ይቅርታ!\nአየሩ ቀዝቃዛ ነው። ማታ ይበርዳል።\nይኸው ነው። አመሰግናለሁ።", "Hello Martha. The key is next to the door. The coffee pot is on the sideboard. The cups and plates are in the cupboard. The spoons and forks are in the drawer. There is coffee, but there is no sugar. Sorry! The weather is cold. In the evening it gets cold. That is all. Thank you.", ["A greeting and a close.", "The key, and three kitchen things with a place word.", "One thing there is, and one there is not.", "አለ for one thing, አሉ for more.", "The weather."], { rows: 9, modelAfter: true, plan: ["**Greeting.** ጤና ይስጥልኝ …", "**The key.** ቁልፉ … አለ", "**The kitchen.** ጀበናው … ላይ አለ", "**What there is not.** … የለም", "**The weather.** አየሩ …", "**Close.** ይኸው ነው።"], links: [["እና", "and"], ["ግን", "but"], ["እዚህ", "here"], ["ብዙ", "many"]] }) ] }
    }
  });
})();
