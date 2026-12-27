/* Lesson 12 in four sections. Uses the words, story and grammar of lesson12.js; helpers are in chapter-kit.js. */
(function () {
  const Kit = window.Kit, { mc, tf, tfl, ty, odd, sp, ask, pic, items, order, match, gap, tap, anim, still, table, build, aloud, frame, write, scene, note, use, task, role, intro, expr } = Kit;
  const who = Kit.who(["ሽፍን", "ማርታ", "አዝማሪው", "ታዳሚ"]);
  Kit.chapter({
    lesson: 12, parts: ["ብት", "መጪ"], title: "A night of music", goal: "Talk about music, books and films, say which is the best of all, and imagine what would have happened.",
    short: { "ክራር": "krar, a lyre", "መሲንቆ": "masenqo, one-string fiddle", "ዋሽንት": "washint, a flute", "በገና": "begena, a large harp", "ከበሮ": "drum", "አዝማሪ": "azmari, a singer who makes up verses", "ዜማ": "melody; church chant", "ተጫወተ": "to play", "ታሪክ": "story; history", "ያሬድ": "Saint Yared, father of the chant", "መሣሪያ": "instrument", "ትውፊት": "tradition", "ግዕዝ": "Ge'ez, the church language", "ጥበብ": "art; wisdom", "ኖሮ": "had it been", "የበለጠ": "more", "ደስ አለ": "to please", "መረጠ": "to choose, prefer", "ልጅ": "child", "ፒያሳ": "Piazza, the old quarter", "ምሽት": "evening", "ልብ ወለድ": "novel", "ቲያትር": "theatre" },
    vocabulary: {
      decks: [
        { title: "music", decks: [
          ["music", "Music", "ሙዚቃ", "ዘፈን", "ዘፋኝ", "ዘፈነ", "ድምፅ", "ዜማ", "አዝማሪ", "ጨፈረ", "ተጫወተ"],
          ["instr", "Instruments", "መሣሪያ", "ክራር", "መሲንቆ", "ዋሽንት", "በገና", "ከበሮ"] ] },
        { title: "a night out", decks: [
          ["out", "Going out", "ምሽት", "ፒያሳ", "ኮንሰርት", "ቲኬት", "መድረክ", "ታዳሚ", "ሳቀ", "አጨበጨበ", "ተደሰተ"],
          ["like", "How was it?", "ድንቅ", "ቆንጆ", "አስቂኝ", "አስደሳች", "አሳዛኝ", "አሰልቺ", "ዝነኛ", "ትንሽ", "አስተያየት"],
          ["prefer", "Which one is better?", "ይሻላል", "የበለጠ", "ሁሉ", "መረጠ", "ደስ አለ", "መከረ", "ኖሮ"] ] },
        { title: "books, films and art", decks: [
          ["books", "Books and films", "ልብ ወለድ", "ታሪክ", "ግጥም", "ደራሲ", "ገጣሚ", "ፊልም", "ሲኒማ", "ቲያትር", "ተዋናይ"],
          ["art", "Art and tradition", "ጥበብ", "ባህል", "ትውፊት", "ሥዕል", "ሠዓሊ", "ፈጠረ", "ያሬድ", "ግዕዝ", "ቋንቋ", "ልጅ"] ] }
      ],
      practice: { what: "From the krar to the cinema.", steps: [
        items("The word that doesn't belong", "Three go together. Tap the one that doesn't.", [ use("l12-vocab-p1"), use("l12-vocab-p2"), use("l12-vocab-p3"), odd(["ድንቅ", "አስደሳች", "ቆንጆ", "አሰልቺ"], 3, "**አሰልቺ** is boring. The others are praise.", "አሰልቺ") ]),
        task("Which instrument?", "l12-vocab-p4"),
        task("Who makes it?", "l12-vocab-p5"),
        items("Listen: did they like it?", null, [ mc("Did they like it?", ["yes", "no"], 0, "**ድንቅ**: wonderful.", { listen: "ሙዚቃው ድንቅ ነበር።", word: "ድንቅ" }), mc("What is the film like?", ["funny", "sad", "boring"], 0, "**አስቂኝ**: funny.", { listen: "ፊልሙ አስቂኝ ነው።", word: "አስቂኝ" }), mc("What did they read?", ["a poem", "a novel", "a newspaper"], 1, "**ልብ ወለድ**: a novel.", { listen: "ልብ ወለድ አነበብኩ።", word: "ልብ ወለድ" }) ]),
        gap("Finish the paragraph", "Shifin writes about Saturday. Two words in the box are extra.", "ቅዳሜ ማታ ወደ ፒያሳ ሄድን። ___ መሲንቆ ይዞ ስለ ታዳሚው ዘፈነ። ሁሉም ሳቁ፤ ብዙ ___። ከዚያ ሰዎች ተነሡ፤ ሁለት ሰዓት ___። ሙዚቃው ___ ነበር። ይህ ከሁሉም ___ ይበልጣል።", [
          ["አዝማሪው", "1", "The man with the masenqo is the **azmari**.", "Who holds the masenqo?"], ["አጨበጨቡ", "2", "**አጨበጨቡ**: they clapped.", "What does an audience do with its hands?"], ["ጨፈሩ", "3", "They got up and **danced**.", "Why did they get up?"], ["ድንቅ", "4", "**ድንቅ**: wonderful.", "A word of praise."], ["ምሽት", "5", "Better than every other **evening**.", "Part of the day."] ],
          ["ቲኬት", "ሥዕል"], null, "On Saturday night we went to Piazza. The azmari, holding a masenqo, sang about the audience. Everyone laughed and clapped a lot. Then people got up; they danced for two hours. The music was wonderful. This is the best evening of all.", "ሽፍን"),
        task("Novel, film, poem", "l12-vocab-p7"),
        task("Plans for Saturday night", "l12-vocab-p6"),
        task("Martha wants you to come out", "l12-vocab-c1") ] },
      yourturn: { what: "What do you like?", steps: [
        frame("What I like", "Choose what is true for you, or type your own.", "የኢትዮጵያ **ሙዚቃ** እወዳለሁ። **ክራር** ደስ ይለኛል። ብዙ **ልብ ወለድ** አነብባለሁ። ከሁሉም **ግጥም** እመርጣለሁ።", "I love Ethiopian music. I like the krar. I read many novels. Most of all I prefer poetry.", [
          ["የኢትዮጵያ {1} እወዳለሁ።", "I love Ethiopian …", ["what", ["ሙዚቃ", "music"], ["ፊልም", "film"], ["ምግብ", "food"], ["ቡና", "coffee"]]],
          ["{1} ደስ ይለኛል።", "I like …", ["what", ["ክራር", "the krar"], ["ዋሽንት", "the washint"], ["ኮንሰርት", "concerts"], ["ሲኒማ", "the cinema"]]],
          ["ብዙ {1} አነብባለሁ።", "I read many …", ["what", ["ልብ ወለድ", "novels"], ["ግጥም", "poems"], ["ታሪክ", "stories"]]],
          ["ከሁሉም {1} እመርጣለሁ።", "Most of all I prefer …", ["what", ["ግጥም", "poetry"], ["ሙዚቃ", "music"], ["ፊልም", "films"], ["ቲያትር", "theatre"]]] ]),
        aloud("Talking about Saturday", "Answer aloud, then look.", [ sp("ማርታ", "ቅዳሜ ማታ ምን ታደርጊያለሽ?", "What are you doing on Saturday night?", "ምንም። እቤት እቆያለሁ።", "Nothing. I'm staying at home."), sp("ማርታ", "ኮንሰርት አለ። ትመጫለሽ?", "There is a concert. Will you come?", "እሺ እመጣለሁ። ቲኬት ስንት ነው?", "All right, I'll come. How much is a ticket?"), sp("ማርታ", "ይህ ዘፈን ደስ ይልሻል?", "Do you like this song?", "አዎ፤ ይህ ዘፈን ደስ ይለኛል።", "Yes, I like this song.") ]),
        task("One song, one book, one film", "l12-vocab-c2") ] }
    },
    story: {
      what: "A small dark room in Piazza, a man with one string, and a verse about Shifin.",
      episode: { what: "Five short scenes with pictures. Read, listen or both. You don't need every word.", steps: [
        intro("Saturday night in Piazza, the old quarter. Martha knows a small place where an azmari sings.", "Shifin follows the news and can argue about it. But nobody has sung about her yet.", [["ሽፍን", "has never heard an azmari"], ["ማርታ", "knows what is coming"], ["አዝማሪው", "sings about whoever comes in"]], "Martha says ብትፈሪ ኖሮ …: “if you had been afraid …”. It didn't happen; she is imagining it."),
        scene("Scene 1: No stage", 0, 10, "A table, honey wine, and a man in the middle.", "Who does he sing about first?", mc("Who does the azmari sing about first?", ["an old man", "Martha", "a king"], 0, "**ስለ አንድ ሽማግሌ ዘፈነ።**", { word: "አዝማሪ" })),
        scene("Scene 2: He is coming this way", 11, 20, "The azmari stops at Shifin's table.", "What does Shifin say to him?", mc("What does Shifin say about her Amharic?", ["I speak a little.", "I don't speak it.", "I speak it very well."], 0, "**ትንሽ እናገራለሁ።**"), [15, "Will he let her go now?", "Yes", "No"]),
        scene("Scene 3: A song about shoes", 21, 30, "More instruments join in.", "When does he make up the words?", mc("When does the azmari make up the words?", ["at home", "right now, while he sings", "last year"], 1, "**አሁን ይፈጥራቸዋል።**", { word: "ፈጠረ" })),
        scene("Scene 4: Come, let's dance!", 31, 42, "Shifin says her feet don't work.", "How long do they dance?", mc("How long do they dance?", ["two hours", "ten minutes", "they don't dance"], 0, "**ሁለት ሰዓት ጨፈሩ።**", { word: "ጨፈረ" })),
        scene("Scene 5: Wax and gold", 43, 56, "On the way home.", "What is “wax and gold”?", mc("What is “wax and gold”?", ["a verse with two meanings", "an instrument", "a present"], 0, "The word is the wax; the meaning is the gold.", { word: "ግጥም" })),
        expr() ] },
      comprehension: { what: "Did you follow it?", steps: [
        items("True or false?", null, [ use("l12-story-q3"), use("l12-story-q4"), use("l12-story-q5"), tf("አዝማሪው ቃላቱን ቀድሞ ያውቃል።", "The azmari knows the words beforehand.", false, "**አያውቅም። አሁን ይፈጥራቸዋል።** He makes them up now."), tf("ሽፍን ገንዘብ ሰጠችው።", "Shifin gave him money.", true, "That is the custom.") ]),
        items("Who said it?", null, [ use("l12-story-q1"), use("l12-story-q2"), who("ጠይቃት!", "Ask her!", 3, "Somebody in the audience."), who("አትፍሪ። ፈገግ በዪ።", "Don't be afraid. Smile.", 1, "Martha, when the azmari comes their way.") ]),
        match("What belongs together?", "Join the two halves.", [["አዝማሪው", "መሲንቆውን መታ"], ["ሙሽራዋ", "ፊቷን ሸፈነች"], ["ታዳሚው", "ብዙ አጨበጨበ"], ["ሽፍን", "ገንዘብ ሰጠችው"], ["መንገዱ", "ጸጥ ብሏል"]], "Who did what that evening."),
        items("Read it again", "Short answers.", [ use("l12-story-q6"), use("l12-story-q7"), use("l12-story-q8") ]),
        task("Put the evening in order", "l12-story-q9") ] },
      further: { what: "Ask, give your opinion, and a short note about old music.", steps: [
        aloud("You ask the questions", "You hear music for the first time. Ask aloud, then look.", [ ask("Ask **what this sound is**.", "ይህ ድምፅ ምንድን ነው?", "What is this sound?"), ask("Ask **what he is singing about**.", "ስለ ምን ይዘፍናል?", "What is he singing about?"), ask("Ask **how much you should give him**.", "ስንት ልስጠው?", "How much should I give him?"), ask("Ask **what he said about you**.", "ስለ እኔ ምን አለ?", "What did he say about me?") ]),
        task("Your opinion", "l12-story-x2"),
        note("Note: old music", [["ያሬድ እና ዜማ", "Tradition says that Saint Yared created the chant of the Ethiopian church. It is sung in Ge'ez, with drums. The begena, a large harp, is played for prayer, not for dancing."]], [ mc("Which instrument belongs to prayer?", ["በገና", "ክራር", "መሲንቆ"], 0, "The **በገና** is played for prayer.", { word: "በገና" }), mc("Who created the chant, as tradition says?", ["ያሬድ", "አዝማሪው", "ጌታቸው"], 0, "**ያሬድ**, Saint Yared.", { word: "ያሬድ" }) ]),
        task("The next day", "l12-story-x1") ] }
    },
    grammar: [
      { title: "If you came …", am: "ብትመጪ", what: "Imagine something: a front **ብ** on the verb.",
        explain: { what: "**ከ** is for what may well happen, **ብ** for what you only imagine.", steps: [
          anim("From “when” to “what if”", [["a:ከመጣሽ d:እነግርሻለሁ", "**If you come, I will tell you.** I expect you.", "ከመጣሽ እነግርሻለሁ"], ["p:ብት* s:መጪ d:እነግርሻለሁ", "**If you came, I would tell you.** I'm only imagining it.", "ብትመጪ እነግርሻለሁ"], ["p:ብት s:መጪ d:ደስ_ይለኛል*", "**If you came, I would be glad.** A kind way to invite.", "ብትመጪ ደስ ይለኛል"], ["a:ቢዘንብ* d:አልሄድም*", "**If it rained, I would not go.**", "ቢዘንብ አልሄድም"]]),
          table("Every person", "The person is in the front and at the end.", ["", "if … came", "if … went"], [["I", "[ብ]መጣ", "[ብ]ሄድ"], ["you, a man", "[ብት]መጣ", "[ብት]ሄድ"], ["you, a woman", "[ብት]መጪ", "[ብት]ሄጂ"], ["he", "[ቢ]መጣ", "[ቢ]ሄድ"], ["she", "[ብት]መጣ", "[ብት]ሄድ"], ["we", "[ብን]መጣ", "[ብን]ሄድ"], ["you all", "[ብት]መጡ", "[ብት]ሄዱ"], ["they", "[ቢ]መጡ", "[ቢ]ሄዱ"]], { more: "l12-g1" }),
          items("Listen: who?", null, [ mc("Who is meant?", ["I", "he", "we"], 1, "**ቢመጣ**: if he came.", { listen: "ቢመጣ" }), mc("Who is meant?", ["I", "they", "we"], 2, "**ብንሄድ**: if we went.", { listen: "ብንሄድ ጥሩ ነው።" }), mc("Does the speaker expect it, or imagine it?", ["expects it", "imagines it"], 1, "**ብትመጪ**: if you came.", { listen: "ብትመጪ በጣም ደስ ይለኛል።" }) ]) ] },
        practice: { what: "Choose the front, then change.", steps: [
          items("Which one?", null, [ use("l12-g1-1"), use("l12-g1-2") ]),
          task("If I, if you, if they", "l12-g1-3"), task("Only imagine it", "l12-g1-4"), task("If it rained", "l12-g1-5") ] },
        communicate: { what: "Invite somebody, kindly.", steps: [
          aloud("What would you do?", "Say it aloud, then look.", [ ask("Invite Martha: **if she came, you would be very glad**.", "ብትመጪ በጣም ደስ ይለኛል።", "If you came, I would be very glad."), ask("**If it rained**, you would not go.", "ቢዘንብ አልሄድም።", "If it rained, I would not go."), ask("**If he asked**, you would tell him.", "ቢጠይቅ እነግረዋለሁ።", "If he asked, I would tell him.") ]),
          task("Four sentences", "l12-g1-6") ] } },
      { title: "If you had come …", am: "ብትመጪ ኖሮ", what: "It didn't happen. What would have followed?",
        explain: { what: "Add **ኖሮ** in the middle and **ነበር** at the end.", steps: [
          tap("Find it in the story", "Tap the line that fits.", [19, 20, 44, 53, 55], [["If you **had been** afraid …", 19, "ብትፈሪ **ኖሮ** … ታጪ **ነበር**።"], ["If I **had stayed** at home …", 20, "ቤት ብቆይ **ኖሮ** … አላውቅም **ነበር**።"], ["If I **had told** you sooner …", 44, "ብነግርሽ **ኖሮ** ትመጪ **ነበር**።"], ["If it **were** easy …", 55, "ቀላል ቢሆን **ኖሮ** አልፈልገውም **ነበር**።"]]),
          anim("Too late", [["a:ብትመጪ d:ደስ_ይለኛል", "**If you came, I would be glad.** You still can.", "ብትመጪ ደስ ይለኛል"], ["a:ብትመጪ c:ኖሮ* d:ደስ_ይለኝ* e:ነበር*", "**If you had come, I would have been glad.** But you didn't.", "ብትመጪ ኖሮ ደስ ይለኝ ነበር"], ["a:ቢመጣ* c:ኖሮ d:እነግረው* e:ነበር", "**If he had come, I would have told him.**", "ቢመጣ ኖሮ እነግረው ነበር"]]),
          still("Look for ኖሮ", "The end is the same. Only **ኖሮ** tells you which one it is.", [["I used to go", "እሄድ **ነበር**።"], ["If you had called me, I would have gone", "ብትጠሪኝ **ኖሮ** እሄድ **ነበር**።"]], { from: { am: "ቤት ብቆይ **ኖሮ** ምንም አላውቅም **ነበር**።", en: "If I had stayed home I would have known none of it." }, more: "l12-g2" }),
          items("Listen: did it happen?", null, [ mc("Did the person go to the concert?", ["yes", "no"], 1, "**ባገኝ ኖሮ**: if I had got a ticket. There was no ticket.", { listen: "ቲኬት ባገኝ ኖሮ እሄድ ነበር።", word: "ቲኬት" }), mc("What does this mean?", ["I used to go.", "I would have gone."], 0, "No **ኖሮ**: a habit.", { listen: "እሄድ ነበር።" }) ]) ] },
        practice: { what: "Put in ኖሮ and ነበር.", steps: [
          items("Which one?", null, [ use("l12-g2-1"), use("l12-g2-2"), use("l12-g2-3") ]),
          task("Fill in both", "l12-g2-4"), task("Make it too late", "l12-g2-5"), task("If I had got a ticket", "l12-g2-6"), task("Into English", "l12-g2-7") ] },
        communicate: { what: "Say what would have happened.", steps: [
          aloud("If only …", "Say it aloud, then look.", [ ask("Martha **didn't call you**, so you didn't come.", "ብትጠሪኝ ኖሮ እመጣ ነበር።", "If you had called me, I would have come."), ask("You got **no ticket**, so you didn't go.", "ቲኬት ባገኝ ኖሮ እሄድ ነበር።", "If I had got a ticket, I would have gone."), ask("It **rained**, so you all stayed in.", "ዝናብ ባይዘንብ ኖሮ እንወጣ ነበር።", "If it had not rained, we would have gone out.") ]),
          task("Five times too late", "l12-g2-8") ] } },
      { title: "The best of all", am: "ከሁሉም ይበልጣል", what: "Compare one thing with everything.",
        explain: { what: "There is no word for “best”: you say “better than all”.", steps: [
          anim("Better and best", [["a:ይህ_ዘፈን b:ከዚያ s:ይበልጣል", "**This song is better than that one.**", "ይህ ዘፈን ከዚያ ይበልጣል"], ["a:ይህ_ዘፈን b:ከሁሉም* s:ይበልጣል", "Better than all: **This song is the best.**", "ይህ ዘፈን ከሁሉም ይበልጣል"], ["b:ከሁሉም a:ግጥም* s:እመርጣለሁ*", "**Most of all I prefer poetry.**", "ከሁሉም ግጥም እመርጣለሁ"]]),
          table("Compare", null, ["", "", "example"], [["better than", "[ከ]… [ይበልጣል]", "**ከ**ዚያ **ይበልጣል**"], ["as … as", "[እንደ] …", "**እንደ** እህቷ ቆንጆ ናት"], ["best of all", "[ከሁሉም ይበልጣል]", "ይህ **ከሁሉም** ምሽት **ይበልጣል**"], ["the best one", "[ከሁሉ የተሻለ]", "**ከሁሉ የተሻለው** ደራሲ ነው"], ["love more than any", "[የበለጠ] እወዳለሁ", "ዋሽንት **የበለጠ** እወዳለሁ"], ["it is better", "[ይሻላል]", "ግን ከሁሉም **ይሻላል**"], ["I prefer", "[እመርጣለሁ]", "ይህን **እመርጣለሁ**"]], { more: "l12-g3" }),
          items("Listen: better, or the best?", null, [ mc("Better than one, or the best of all?", ["better than one", "best of all"], 1, "**ከሁሉም**: than all.", { listen: "ይህ ልብ ወለድ ከሁሉም ይበልጣል።", word: "ልብ ወለድ" }), mc("Better than one, or the best of all?", ["better than one", "best of all"], 0, "**ከዚያ**: than that one.", { listen: "ይህ ዘፈን ከዚያ ይበልጣል።", word: "ዘፈን" }) ]) ] },
        practice: { what: "Compare with one, then with all.", steps: [
          items("Which one?", null, [ use("l12-g3-1"), use("l12-g3-2") ]),
          task("Better, best", "l12-g3-3"), task("Make it the best", "l12-g3-4"), task("The washint", "l12-g3-5"), task("This one", "l12-g3-6") ] },
        communicate: { what: "Say what you prefer.", steps: [
          aloud("This or that?", "Answer aloud, then look. Your own answer is fine too.", [ sp("ማርታ", "ክራር ትመርጫለሽ ወይስ መሲንቆ?", "Do you prefer the krar or the masenqo?", "መሲንቆ እመርጣለሁ።", "I prefer the masenqo."), sp("ማርታ", "የትኛው ዘፈን ይሻላል?", "Which song is better?", "ይህ ዘፈን ከዚያ ይበልጣል።", "This song is better than that one."), ask("Tell Martha: **this is the best evening of all**.", "ይህ ከሁሉም ምሽት ይበልጣል።", "This is the best evening of all.") ]),
          task("Five comparisons", "l12-g3-7") ] } },
      { title: "Little, big and dear", am: "ትንሽ፣ ትልልቅ፣ አባዬ", what: "There is no ending for “little”. Here is what people say.",
        explain: { what: "A word in front, a doubled sound, or a warm **ዬ**.", steps: [
          still("Three ways", "Use them as they are; don't make new ones yourself.", [["a little house", "**ትንሽ** ቤት"], ["a big house", "**ትልቅ** ቤት"], ["big ones, several", "ት**ልል**ቅ"], ["small ones, several", "ት**ንን**ሽ"], ["Dad, Mum", "አባ**ዬ**፣ እማ**ዬ**"], ["my child, my dear", "ልጄ፣ ውዴ"]], { more: "l12-g4" }),
          items("Listen: one or several?", null, [ mc("One, or several?", ["one", "several"], 1, "**ትልልቅ**: big ones.", { listen: "ትልልቅ ሰዎች መጡ።" }), mc("One, or several?", ["one", "several"], 0, "**ትንሽ ቤት**: a little house.", { listen: "ትንሽ ቤት", word: "ትንሽ" }) ]) ] },
        practice: { what: "Choose and double.", steps: [
          items("Which one?", null, [ use("l12-g4-1"), use("l12-g4-2"), use("l12-g4-3") ]),
          task("Double it", "l12-g4-4"), task("A little house", "l12-g4-5") ] },
        communicate: { what: "Warm words.", steps: [
          aloud("Say it warmly", "Say it aloud, then look.", [ ask("Call **your dad** and ask how he is.", "አባዬ! እንዴት ነህ?", "Dad! How are you?"), ask("You live in **a little house**.", "ትንሽ ቤት ውስጥ እኖራለሁ።", "I live in a little house.") ]),
          task("Four sentences", "l12-g4-6") ] } }
    ],
    together: {
      what: "Use the whole lesson, and the whole course: talk about a night out, write a review, then review.",
      speaking: { title: "Speaking: how was it?", what: "Tell Getachew about the evening, then talk about something you love.", steps: [
        role("The day after", "Ato Getachew wants to hear everything. Say each answer aloud, then choose or type it.", "ጌታቸው", { a: ["ሽፍን፣ ትላንት ማታ የት ሄድሽ?", "Shifin, where did you go last night?", "ወደ ፒያሳ፣ አዝማሪ ቤት ሄድን።", "b"], b: ["እንዴት ነበር?", "How was it?", ["በጣም ተደሰትኩ። ድንቅ ነው!", "I enjoyed it very much. It is wonderful!", "c"], ["ከሁሉም ምሽት ይበልጣል።", "It is the best evening of all.", "c"]], c: ["አዝማሪው ምን አለ?", "What did the azmari say?", ["ስለ እኔ ዘፈነ። ሁሉም ሳቁ።", "He sang about me. Everyone laughed.", "d"], ["ሁለት ነገር አለ። ሁሉንም አልገባኝም።", "He said two things. I did not understand all of it.", "d"]], d: ["የትኛውን መሣሪያ ትመርጫለሽ?", "Which instrument do you prefer?", ["ዋሽንት እመርጣለሁ።", "I prefer the washint.", "e"], ["መሲንቆ እመርጣለሁ።", "I prefer the masenqo.", "e"]], e: ["ስለዚህ ማርታ ትክክል ናት!", "So Martha is right!", "እውነት ነው። ቤት ብቆይ ኖሮ ምንም አላውቅም ነበር።", "f"], f: ["በጣም ጥሩ! ቀጣይ ጊዜ አብረን እንሂድ።", "Very good! Next time let's go together."] }),
        write("Something I love", "Talk about a song, a book or a film: what it is, what it is like, what you compare it with, and whom you recommend it to. Save it, record it, then try once without reading.", "ይህን ዘፈን በጣም እወዳለሁ።\nዘፋኙ ዝነኛ ነው፤ ድምፁ ድንቅ ነው።\nዘፈኑ አሳዛኝ ነው፤ ግን ቆንጆ ነው።\nከሁሉም ዘፈን ይበልጣል።\nሙዚቃ የምትወጂ ከሆነ እመክርሻለሁ።", "I love this song very much. The singer is famous; the voice is wonderful. The song is sad, but it is beautiful. It is the best song of all. If you like music, I recommend it to you.", ["What it is.", "Two words that describe it.", "One comparison.", "Whom I recommend it to."], { rows: 6, modelAfter: true, plan: ["**What.** ይህን … እወዳለሁ", "**What it is like.** … ነው፤ ግን …", "**Compare.** ከሁሉም … ይበልጣል", "**Recommend.** … እመክርሻለሁ"] }) ] },
      writing: { title: "Writing: a review", what: "Recommend something, or not, from a plan.", steps: [
        write("A review", "Write about something you have seen, heard or read: where, what it was like, how it compares, what would have been better, and who should go. Seven or eight sentences.", "ባለፈው ሳምንት ፒያሳ አዝማሪ ቤት ሄድኩ።\nሙዚቃው ድንቅ ነበር። አዝማሪው አስቂኝ ነው።\nከሁሉም ምሽት ይበልጣል።\nቀደም ብዬ ብሄድ ኖሮ ብዙ ጊዜ እደሰት ነበር።\nሙዚቃ የምትወጂ ከሆነ እመክርሻለሁ።\nግን ጸጥታ የምትፈልጊ ከሆነ አትሂጂ።\nበጣም አስደሳች ምሽት ነበር።", "Last week I went to an azmari house in Piazza. The music was wonderful. The azmari is funny. It is the best evening of all. If I had gone sooner I would have enjoyed myself many times over. If you like music, I recommend it to you. But if you want quiet, don't go. It was a very enjoyable evening.", ["What and where.", "Two words that describe it.", "One comparison.", "One sentence with ኖሮ … ነበር.", "My advice."], { rows: 8, modelAfter: true, plan: ["**Where.** ባለፈው ሳምንት … ሄድኩ", "**What it was like.** ድንቅ ነበር", "**Compare.** ከሁሉም … ይበልጣል", "**If only.** … ኖሮ … ነበር", "**Advice.** … እመክርሻለሁ", "**Close.** … ምሽት ነበር"], links: [["ግን", "but"], ["ስለዚህ", "so"], ["በተጨማሪ", "in addition"]] }) ] }
    }
  });
})();
