/* Lesson 6 in four sections, modelled on Enfoques (Contextos, Fotonovela, Estructura, Atando cabos).
   Uses the words, story and grammar of lesson06.js. Played by js/chapter.js; step kinds are listed there.
   In Amharic text, [square brackets] mark the letters that change; they are entered by hand. */
window.CHAPTERS = window.CHAPTERS || [];
(function () {
  const FREQ = [["ሁልጊዜ", "always"], ["በየቀኑ", "every day"], ["ብዙውን ጊዜ", "most of the time"], ["አንዳንድ ጊዜ", "sometimes"], ["አልፎ አልፎ", "now and then"]];
  const WEEK = { days: ["M", "T", "W", "T", "F", "S", "S"], rows: [["study Amharic", "1111111", "●"], ["sport", "1111111", "☀"], ["lunch at home", "1101101", "●"], ["cinema", "0000010", "●"], ["radio", "1111111", "☾"]], key: "☀ morning   ☾ evening" };
  const WHO = ["ሽፍን", "ማርታ", "አበበ"];
  const deck = (id, title, ...words) => ({ id: "cards-" + id, title, steps: [{ kind: "deck", title, words }] });

  // =====================================================================  1. VOCABULARY
  const vocabulary = {
    id: "vocabulary", tag: "words", title: "Vocabulary", am: "ቃላት",
    what: "All the words of the lesson, and first practice with them.",
    contents: "Flashcards · Practice · Your turn",
    groups: [
      { title: "Flashcards: time", what: "Start here. These are all the words of the lesson, in small decks. Do a few decks, go on, and come back to the rest.", units: [
        deck("often", "How often?", "ሁልጊዜ", "በየቀኑ", "ብዙውን ጊዜ", "አብዛኛውን ጊዜ", "አንዳንድ ጊዜ", "አልፎ አልፎ", "ጠዋት ጠዋት", "ማታ ማታ"),
        deck("when", "When?", "ነገ", "ከነገ ወዲያ", "ከሰዓት በኋላ", "በሚቀጥለው ሳምንት", "ከሁለት ወር በኋላ", "ዘንድሮ", "አምና", "ወደፊት", "በማግስቱ", "ቶሎ", "እንደገና"),
        deck("small", "Asking and joining", "መቼ", "ምን ያህል", "የትኛው", "ብዙ", "ሁላችንም", "ግን", "ስለዚህ")
      ] },
      { title: "Flashcards: travel and free time", units: [
        deck("places", "Places and visitors", "ላንጋኖ", "ራስ ዳሸን", "ድሬዳዋ", "ጅማ", "አካባቢ", "ሱቅ", "እንግዳ"),
        deck("trip", "Making a trip", "ጉዞ", "ተጓዘ", "አዘጋጀ", "ወሰደ", "ተገናኘ", "ተመለሰ", "ወጣ ገባ"),
        deck("free", "Free time", "ትርፍ ጊዜ", "እረፍት", "ስፖርት", "ሮጠ", "እግር ኳስ", "ተጫወተ", "ሲኒማ ቤት", "ራዲዮ", "አዳመጠ", "ዜና", "አነበበ"),
        deck("talk", "Talking and telling", "ወሬ", "ታሪክ", "ተረት", "አወራ", "ነገረ", "ተናገረ", "ደወለ", "አማርኛ", "ጃፓንኛ", "አቶ")
      ] },
      { title: "Flashcards: holidays", units: [
        deck("holidays", "The holidays", "በዓል", "ዕለት", "አዲስ ዓመት", "መስቀል", "ገና", "ጥምቀት", "ፋሲካ", "ቡሄ"),
        deck("feast", "What people do", "ቤተክርስቲያን", "ታቦት", "ጸሎት", "ጸለየ", "ጾም", "ጾመ", "የአበሻ ልብስ", "ለበሰ", "ዘፈነ", "እንጀራ")
      ] },
      { title: "Flashcards: everyday verbs", units: [
        deck("going", "Going, buying, living", "ሄደ", "መጣ", "ገዛ", "ሸጠ", "ከፈተ", "ኖረ", "ፈለገ"),
        deck("doing", "Eating, doing, learning", "በላ", "ጠጣ", "አደረገ", "ጀመረ", "ጨረሰ", "አጠና", "ተማረ"),
        deck("happen", "Feelings, and what happens", "አዘነ", "ተቈጣ", "ሳመ", "ወደቀ", "ዘነበ")
      ] },
      { title: "Practice", units: [{
        id: "practice", title: "Practice", what: "From hearing the words to using them in a story.",
        steps: [
          { kind: "order", min: 0.7, id: "c6-v-order", title: "Most often first", prompt: "Tap them in order, from always to now and then.", hint: "Which one is most often of all?", items: ["ሁልጊዜ", "ብዙውን ጊዜ", "አንዳንድ ጊዜ", "አልፎ አልፎ"], words: true,
            why: "**ብዙ** means “many”, so **ብዙውን ጊዜ** is most of the time." },
          { kind: "items", min: 2, title: "Listen: true or false?", prompt: "This is Shifin's week. Listen to what she says about it.", show: { grid: WEEK }, items: [
            { id: "c6-v-t1", listen: "በየቀኑ አማርኛ አጠናለሁ።", en: "Every day I study Amharic.", tf: true, word: "በየቀኑ", why: "All seven days are marked: **በየቀኑ**." },
            { id: "c6-v-t2", listen: "ማታ ማታ ስፖርት እሠራለሁ።", en: "Every evening I do sport.", tf: false, word: "ጠዋት ጠዋት", why: "Sport has a sun: it is every morning. **ጠዋት ጠዋት ስፖርት እሠራለሁ።**" },
            { id: "c6-v-t3", listen: "ብዙውን ጊዜ ምሳ እቤት እበላለሁ።", en: "Most of the time I eat lunch at home.", tf: true, word: "ብዙውን ጊዜ", why: "Five days of seven: **ብዙውን ጊዜ**." },
            { id: "c6-v-t4", listen: "ሁልጊዜ ሲኒማ ቤት እገባለሁ።", en: "I always go to the cinema.", tf: false, word: "አልፎ አልፎ", why: "Only one day of seven. **አልፎ አልፎ ሲኒማ ቤት እገባለሁ።**" },
            { id: "c6-v-t5", listen: "ማታ ማታ ራዲዮ አዳምጣለሁ።", en: "Every evening I listen to the radio.", tf: true, word: "ማታ ማታ", why: "The moon means evening, and it is there all seven days." }
          ] },
          { kind: "items", min: 2, title: "Listen and answer", prompt: "Martha talks about her plans. Play it as often as you like.", show: { passage: { speaker: "ማርታ", am: "ነገ ወደ ገበያ እሄዳለሁ። ከነገ ወዲያ እረፍት አደርጋለሁ። በሚቀጥለው ሳምንት ጥምቀት ነው፤ ወደ ቤተክርስቲያን እሄዳለሁ። ከሁለት ወር በኋላ ወደ ድሬዳዋ እጓዛለሁ።" } }, items: [
            { id: "c6-v-l1", q: "When will she go to the market?", options: ["ነገ", "ከነገ ወዲያ", "በሚቀጥለው ሳምንት"], answer: 0, word: "ነገ", why: "**ነገ ወደ ገበያ እሄዳለሁ።** Tomorrow I will go to the market." },
            { id: "c6-v-l2", q: "What will she do the day after tomorrow?", options: ["ወደ ገበያ ትሄዳለች", "እረፍት ታደርጋለች", "ወደ ቤተክርስቲያን ትሄዳለች"], answer: 1, word: "ከነገ ወዲያ", why: "**ከነገ ወዲያ እረፍት አደርጋለሁ።** The day after tomorrow I will rest." },
            { id: "c6-v-l3", line: "ጥምቀት መቼ ነው?", q: "Answer the question.", options: ["ዘንድሮ", "ከሁለት ወር በኋላ", "በሚቀጥለው ሳምንት"], answer: 2, word: "በሚቀጥለው ሳምንት", why: "**በሚቀጥለው ሳምንት ጥምቀት ነው።** Next week is Timket." },
            { id: "c6-v-l4", q: "Where will she travel in two months?", options: ["ድሬዳዋ", "ላንጋኖ", "ጅማ"], answer: 0, word: "ከሁለት ወር በኋላ", why: "**ከሁለት ወር በኋላ ወደ ድሬዳዋ እጓዛለሁ።** In two months I will travel to Dire Dawa." }
          ] },
          { kind: "items", min: 1.5, title: "The word that doesn't belong", prompt: "Three go together. Tap the one that doesn't.", items: [
            { id: "c6-v-o1", q: "Which one doesn't belong?", grid: true, options: ["ነገ", "ከነገ ወዲያ", "አምና", "ወደፊት"], answer: 2, word: "አምና", why: "**አምና** is last year. The others are still to come." },
            { id: "c6-v-o2", q: "Which one doesn't belong?", grid: true, options: ["ጥምቀት", "መስቀል", "ፋሲካ", "እረፍት"], answer: 3, word: "እረፍት", why: "**እረፍት** is rest. The others are feasts." },
            { id: "c6-v-o3", q: "Which one doesn't belong?", grid: true, options: ["ላንጋኖ", "ጅማ", "ተረት", "ድሬዳዋ"], answer: 2, word: "ተረት", why: "**ተረት** is a folk tale. The others are places." },
            { id: "c6-v-o4", q: "Which one doesn't belong?", grid: true, options: ["ራዲዮ", "ዜና", "አዳመጠ", "እንጀራ"], answer: 3, word: "እንጀራ", why: "You listen to the news on the radio. You eat **እንጀራ**." },
            { id: "c6-v-o5", q: "Which one doesn't belong?", grid: true, options: ["ጸሎት", "እግር ኳስ", "ቤተክርስቲያን", "ታቦት"], answer: 1, word: "እግር ኳስ", why: "**እግር ኳስ** is football. The others belong to the church." }
          ] },
          { kind: "gap", min: 2, id: "c6-v-gap", title: "Finish the paragraph", prompt: "Shifin writes about the next two weeks. Two words in the box are extra.", speaker: "ሽፍን",
            text: "በሚቀጥለው ሳምንት ጥምቀት ነው። ጥምቀት ትልቅ ___ ነው። ሁላችንም ያበሻ ___ እንለብሳለን። ብዙ ___ ይመጣል። ከጥምቀት በኋላ ወደ ላንጋኖ እሄዳለሁ። ___ ብዙ ነገር አዘጋጃለሁ። በላንጋኖ ___ አደርጋለሁ።",
            answer: ["በዓል", "ልብስ", "እንግዳ", "ለጉዞው", "እረፍት"], extra: ["ዜና", "ሱቅ"], cue: ["1", "2", "3", "4", "5"],
            hint: ["What is Timket?", "What does everyone wear?", "Who comes to a big feast?", "What does she prepare many things for?", "What will she do at the lake, after all that?"],
            why: ["Timket is a feast: **በዓል**.", "**ያበሻ ልብስ** is traditional dress.", "Many visitors come: **እንግዳ**.", "**ለ** is “for” and **ጉዞው** is the trip.", "**እረፍት አደርጋለሁ** is “I will rest”."],
            en: "Next week is Timket. Timket is a great feast. All of us wear traditional dress. Many visitors come. After Timket I will go to Langano. I will prepare many things for the trip. At Langano I will rest." },
          { kind: "items", min: 1.5, title: "The plan and the day", prompt: "Yesterday did not go as Shifin planned. Compare the two sides.",
            show: { table: { heads: ["", "The plan", "What she did"], rows: [["3:00", "ወደ ገበያ እሄዳለሁ", "ወደ ገበያ ሄድኩ"], ["6:00", "ምሳ እቤት እበላለሁ", "ምሳ ፒያሳ በላሁ"], ["8:00", "አማርኛ አጠናለሁ", "ሲኒማ ቤት ገባሁ"], ["10:00", "መጽሐፍ እገዛለሁ", "ጫማ ገዛሁ"]] }, note: "Ethiopian hours: 3:00 is nine in the morning." }, items: [
            { id: "c6-v-p1", q: "What went as planned?", options: ["the market", "lunch", "studying", "the book"], answer: 0, why: "Plan: **ወደ ገበያ እሄዳለሁ**. What she did: **ወደ ገበያ ሄድኩ**." },
            { id: "c6-v-p2", q: "She planned to eat at home. Where did she eat?", options: ["መርካቶ", "ፒያሳ", "ላንጋኖ"], answer: 1, why: "**ምሳ ፒያሳ በላሁ።** I ate lunch in Piassa." },
            { id: "c6-v-p3", q: "What did she do instead of studying?", options: ["ራዲዮ አዳምጣለሁ", "ሲኒማ ቤት ገባሁ", "አማርኛ አጠናለሁ"], answer: 1, word: "ሲኒማ ቤት", why: "**ሲኒማ ቤት ገባሁ።** I went to the cinema." }
          ] },
          { kind: "aloud", min: 1.5, id: "c6-v-call", title: "Martha calls", prompt: "You are Shifin. Martha asks about that day. Answer aloud, then look.", items: [
            { who: "ማርታ", am: "ምን አደረግሽ?", en: "What did you do?", model: "ወደ ገበያ ሄድኩ። ምሳ ፒያሳ በላሁ።", modelEn: "I went to the market. I ate lunch in Piassa." },
            { who: "ማርታ", am: "ከዚያ ምን አደረግሽ?", en: "What did you do then?", model: "ሲኒማ ቤት ገባሁ። ከዚያ ጫማ ገዛሁ።", modelEn: "I went to the cinema. Then I bought shoes." },
            { who: "ማርታ", am: "ነገ ምን ታደርጊያለሽ?", en: "What will you do tomorrow?", model: "ነገ አማርኛ አጠናለሁ።", modelEn: "Tomorrow I will study Amharic." }
          ] }
        ] }] },
      { title: "Your turn", units: [{
        id: "yourturn", title: "Your turn", what: "The same words, now about your own life.",
        steps: [
          { kind: "mix", min: 2, id: "c6-v-mix", title: "How often do you…?", prompt: "Make four sentences that are true for you. Choose one piece from each column.", want: 4,
            model: [{ am: "ቅዳሜና እሑድ ምን ታደርጊያለሽ?", en: "What do you do at the weekend?" }, { am: "ብዙውን ጊዜ መጽሐፍ አነባለሁ።", en: "Most of the time I read books." }],
            names: ["how often", "what", "the verb"], first: ["ሁልጊዜ", "በየቀኑ", "ብዙውን ጊዜ", "አንዳንድ ጊዜ", "አልፎ አልፎ"],
            pairs: [["ስፖርት", "እሠራለሁ"], ["ራዲዮ", "አዳምጣለሁ"], ["መጽሐፍ", "አነባለሁ"], ["ቡና", "እጠጣለሁ"], ["ሲኒማ ቤት", "እገባለሁ"], ["አማርኛ", "አጠናለሁ"]] },
          { kind: "week", min: 2.5, id: "c6-v-week", title: "Your week", prompt: "Mark the days you do each thing in an ordinary week.", days: WEEK.days, words: ["በየቀኑ", "ሁልጊዜ", "ብዙውን ጊዜ", "አብዛኛውን ጊዜ", "አንዳንድ ጊዜ", "አልፎ አልፎ"],
            acts: [{ am: "አማርኛ አጠናለሁ", en: "I study Amharic", shifin: 7 }, { am: "ስፖርት እሠራለሁ", en: "I do sport", shifin: 7 }, { am: "ምሳ እቤት እበላለሁ", en: "I eat lunch at home", shifin: 5 }, { am: "ሲኒማ ቤት እገባለሁ", en: "I go to the cinema", shifin: 1 }, { am: "ራዲዮ አዳምጣለሁ", en: "I listen to the radio", shifin: 7 }] },
          { kind: "write", min: 2.5, id: "c6-v-write", title: "Write about your week", prompt: "Write four or five sentences. Start each one with a different “how often” word.",
            model: { am: "**በየቀኑ** አማርኛ አጠናለሁ።\n**ጠዋት ጠዋት** ስፖርት እሠራለሁ።\n**ብዙውን ጊዜ** ምሳ እቤት እበላለሁ።\n**አልፎ አልፎ** ሲኒማ ቤት እገባለሁ።", en: "Every day I study Amharic. Every morning I do sport. Most of the time I eat lunch at home. Now and then I go to the cinema." },
            links: FREQ.concat([["ጠዋት ጠዋት", "every morning"], ["ማታ ማታ", "every evening"]]),
            checklist: ["Each sentence starts with how often.", "The verb comes last.", "Each sentence ends with ።"] }
        ] }] }
    ]
  };

  // =====================================================================  2. STORY
  const story = {
    id: "story", tag: "tale", title: "Story", am: "ታሪክ",
    what: "Planning for Timket: the words in conversation, and a first look at the new grammar.",
    contents: "Episode · Comprehension · Going further",
    groups: [{ units: [
      { id: "episode", title: "Episode", what: "Four short scenes with pictures. Read, listen or both. You don't need every word.",
        steps: [
          { kind: "intro", min: 0.5, title: "Planning for Timket", line: "Timket is next week. Shifin has no idea what it is, and nothing to wear.",
            sofar: "Shifin went to Abebe and Seble's wedding. She has a house in Bole and classes with Martha.",
            cast: [["ሽፍን", "a researcher, new in Addis Ababa"], ["ማርታ", "her teacher and friend"], ["አበበ", "a friend, just married to Seble"]],
            tip: "The people in the story already use this lesson's grammar: I will, I won't, if. Just notice it for now." },
          { kind: "scene", min: 2.5, title: "Scene 1: What is Timket?", from: 0, to: 10,
            before: "In a café. Martha explains the feast.", ask: "What does Shifin need?",
            check: { id: "c6-s-q1", q: "What does Shifin need?", options: ["a ticket", "traditional dress", "a house in Merkato", "coffee"], answer: 1, word: "የአበሻ ልብስ", why: "She says **ያበሻ ልብስ የለኝም**: I don't have traditional dress." } },
          { kind: "scene", min: 1.8, title: "Scene 2: Abebe's plan", from: 11, to: 16,
            before: "Abebe joins them.", ask: "Is Shifin going to Lalibela too?",
            pause: { at: 16, q: "Will Shifin go with them this year? Guess before you read on.", options: ["Yes, she will", "No, not this year"] },
            check: { id: "c6-s-q2", q: "Will Shifin go to Lalibela?", options: ["Yes, this year", "Not this year, but later", "No, never"], answer: 1, word: "ዘንድሮ", why: "**ዘንድሮ አልሄድም፤ ግን ወደፊት እሄዳለሁ**: not this year, but in the future." } },
          { kind: "scene", min: 2.5, title: "Scene 3: To the lake?", from: 17, to: 29,
            before: "Martha has another idea, for after the feast.", ask: "When will Shifin swim, and when not?",
            check: { id: "c6-s-q3", q: "When will Shifin swim?", options: ["if it rains", "if the water is not cold", "if Martha swims too"], answer: 1, why: "**ካልቀዘቀዘ እዋኛለሁ**: if it is not cold, I will swim." } },
          { kind: "scene", min: 2.8, title: "Scene 4: The feast and the lake", from: 30, to: 43,
            before: "The day has come.", ask: "Does Martha swim in the end?", pause: { at: 40, q: "Will Martha go into the water? Guess.", options: ["Yes", "No, never"] },
            check: { id: "c6-s-q4", q: "Why does Martha change her mind?", options: ["It rains.", "The water is not cold.", "Abebe asks her."], answer: 1, why: "She says **ውኃው አይቀዘቅዝም! እኔም እዋኛለሁ**: the water is not cold, I will swim too." } },
          { kind: "expr", min: 1, title: "Useful expressions", intro: "Lines from the story you can use yourself, by what they are for." }
        ] },
      { id: "comprehension", title: "Comprehension", what: "Did you follow it? Five ways to check.",
        steps: [
          { kind: "items", min: 1.5, title: "True or false?", items: [
            { id: "c6-c-t1", line: "ጥምቀት ጥር አሥራ አንድ ነው።", en: "Timket is on 11 Tir.", tf: true, word: "ጥምቀት", why: "Martha says **ጥር አሥራ አንድ ነው**." },
            { id: "c6-c-t2", line: "ሽፍን ዘንድሮ ወደ ላሊበላ ትሄዳለች።", en: "Shifin will go to Lalibela this year.", tf: false, word: "ዘንድሮ", why: "**ዘንድሮ አትሄድም።** Not this year. **ወደፊት ግን ትሄዳለች።** But later she will." },
            { id: "c6-c-t3", line: "ላንጋኖ ከአዲስ አበባ በጣም ሩቅ ነው።", en: "Langano is very far from Addis Ababa.", tf: false, word: "ላንጋኖ", why: "Martha says **ሩቅ አይደለም**: it is not far." },
            { id: "c6-c-t4", line: "በላንጋኖ ማታ ቡና ጠጡ።", en: "At Langano they drank coffee in the evening.", tf: true, why: "**ማታ ቡና ጠጡ። ጥሩ ሳምንት ነበር።** Martha had brought her jebena." },
            { id: "c6-c-t5", line: "በላንጋኖ ሽፍን ዋኘች።", en: "At Langano Shifin swam.", tf: true, why: "**አየሩ ሞቀ። ሽፍን ዋኘች።** The weather was warm. Shifin swam." }
          ] },
          { kind: "items", min: 1.5, title: "Who said it?", items: [
            { id: "c6-c-w1", line: "ዘንድሮ ላሊበላ እንሄዳለን።", en: "This year we are going to Lalibela.", q: "Who said it?", options: WHO, fixed: true, answer: 2, why: "Abebe, about himself and Seble." },
            { id: "c6-c-w2", line: "እኔ አልዋኝም። ውኃው ይቀዘቅዛል!", en: "I will not swim. The water is cold!", q: "Who said it?", options: WHO, fixed: true, answer: 1, why: "Martha. Later she changes her mind." },
            { id: "c6-c-w3", line: "ያበሻ ልብስ የለኝም። የት እገዛለሁ?", en: "I don't have traditional dress. Where can I buy it?", q: "Who said it?", options: WHO, fixed: true, answer: 0, word: "የአበሻ ልብስ", why: "Shifin, when she hears what everyone wears." },
            { id: "c6-c-w4", line: "ጥር ብዙ አይዘንብም።", en: "It does not rain much in Tir.", q: "Who said it?", options: WHO, fixed: true, answer: 2, why: "Abebe. He adds **አየሩ ደረቅ ነው**, the weather is dry." },
            { id: "c6-c-w5", line: "ሁላችንም ወደ ውኃ እንሄዳለን።", en: "All of us go to the water.", q: "Who said it?", options: WHO, fixed: true, answer: 1, word: "ሁላችንም", why: "Martha, when she explains Timket." }
          ] },
          { kind: "match", min: 1.5, id: "c6-c-cause", title: "Why? Because…", prompt: "Join each thing with its reason. ምክንያቱም is “because”.",
            pairs: [["ሽፍን ወደ መርካቶ ትሄዳለች", "ምክንያቱም ለጥምቀት ልብስ ትገዛለች"], ["ማርታ ወደ ውኃው አትሄድም", "ምክንያቱም ውኃው ይቀዘቅዛል"], ["ብዙ እንግዳ ወደ ላሊበላ ይመጣል", "ምክንያቱም ጥምቀት እዚያ በጣም ቆንጆ ነው"], ["ከጥምቀት በኋላ ሽፍን ወደ መርካቶ አትሄድም", "ምክንያቱም ደከማት"]],
            why: "Grammar 3 shows a shorter way to say “because”." },
          { kind: "items", min: 1.5, title: "The same meaning", prompt: "Choose the sentence that says the same thing.", items: [
            { id: "c6-c-m1", line: "ከጥምቀት በኋላ ወደ ላንጋኖ እንሄዳለን።", q: "Which one means the same?", options: ["መጀመሪያ ጥምቀት፤ ከዚያ ላንጋኖ።", "መጀመሪያ ላንጋኖ፤ ከዚያ ጥምቀት።"], answer: 0, why: "**በኋላ** is “after”: first Timket, then Langano." },
            { id: "c6-c-m2", line: "ካልቀዘቀዘ እዋኛለሁ።", q: "Which one means the same?", options: ["ከቀዘቀዘ እዋኛለሁ።", "ከቀዘቀዘ አልዋኝም።"], answer: 1, why: "**ካል** is “if not”. If it is not cold I will swim, so if it is cold I won't." },
            { id: "c6-c-m3", line: "ብዙ ብር አይወስድም።", q: "What does Martha mean?", options: ["The clothes are not expensive.", "The shop is not far.", "She has no money."], answer: 0, why: "Word for word: it does not take much money." },
            { id: "c6-c-m4", line: "ዘንድሮ አልሄድም፤ ግን ወደፊት እሄዳለሁ።", q: "What does Shifin mean?", options: ["She went last year.", "She will go another year.", "She does not want to go."], answer: 1, word: "ወደፊት", why: "**ዘንድሮ** is this year, **ወደፊት** is in the future." }
          ] },
          { kind: "order", min: 1.2, id: "c6-c-order", title: "Put the story in order", prompt: "Tap what happened first, then next, to the end.", hint: "What must Shifin do before the feast?", items: ["ሽፍን ልብስ ትገዛለች።", "ጥምቀት ነው፤ ብዙ ሕዝብ አለ።", "ሽፍን ደከማት።", "ወደ ላንጋኖ ሄዱ።", "ማታ ቡና ጠጡ።"],
            why: "Clothes, the feast, a tired evening, the lake, and coffee at the end." }
        ] },
      { id: "further", title: "Going further", what: "Ask, give your opinion, and a short note about the feast.",
        steps: [
          { kind: "aloud", min: 1.8, id: "c6-f-ask", title: "You ask the questions", prompt: "You are planning the trip with Martha. Ask her aloud, then look.", items: [
            { q: "Ask her **what she will do** tomorrow.", model: "ነገ ምን ታደርጊያለሽ?", modelEn: "What will you do tomorrow?" },
            { q: "Ask **when** the two of you will go.", model: "መቼ እንሄዳለን?", modelEn: "When shall we go?" },
            { q: "Ask **how** you will go.", model: "በምን እንሄዳለን?", modelEn: "How will we go?" },
            { q: "Ask **how long** it takes.", model: "ምን ያህል ይወስዳል?", modelEn: "How long does it take?" },
            { q: "Ask **what she will bring**.", model: "ምን ታመጫለሽ?", modelEn: "What will you bring?" }
          ] },
          { kind: "write", min: 2, id: "c6-f-opinion", title: "Your opinion", prompt: "A feast outdoors, all night, in January. Would you go? Write two or three sentences, with a reason.", rows: 4,
            model: { am: "አዎ፤ እሄዳለሁ። ጥምቀት ትልቅ በዓል ነው። ግን ማታ ይቀዘቅዛል።", en: "Yes, I will go. Timket is a great feast. But in the evening it is cold." },
            links: [["ምክንያቱም", "because"], ["ግን", "but"], ["ስለዚህ", "so"]], checklist: ["You said yes or no.", "You gave one reason.", "The verb comes last."] },
          { kind: "note", min: 1.5, title: "Note: “all of us”, and two calendars", read: true,
            paras: [{ am: "ሁላችንም ወደ ውኃ እንሄዳለን።", en: "Martha says **ሁላችንም**, all of us. Timket draws great crowds, and in Ethiopia neighbours of each faith traditionally visit each other's celebrations." },
              { am: "ጥምቀት ጥር አሥራ አንድ ነው።", en: "She gives the Ethiopian date. **ጥር 11** is 19 January elsewhere, and 20 January in some years. Always ask which calendar an invitation uses." }],
            items: [
              { id: "c6-f-n1", q: "A friend invites you for ጥር 11. When do you go?", options: ["11 January", "19 or 20 January", "11 February"], answer: 1, why: "**ጥር 11** is an Ethiopian date. It falls on 19 January, or 20 January in some years." },
              { id: "c6-f-n2", q: "What do neighbours of different faiths traditionally do?", options: ["keep to their own feasts", "visit each other's celebrations", "celebrate on another day"], answer: 1, word: "ሁላችንም", why: "That is the background to Martha's **ሁላችንም**: all of us." }
            ] }
        ] }
    ] }]
  };

  // =====================================================================  3. GRAMMAR
  const point = (number, title, am, what, units) => ({ number, title, am, what, units: ["explanation", "practice", "communication"].map((k, i) => ({ id: number + "-" + k, title: ["Explanation", "Practice", "Communication"][i], what: units[i].what, steps: units[i].steps })) });

  const g1 = point(1, "I will", "እሄዳለሁ", "Say what people do, and what they will do. Amharic uses one form for both.", [
    { what: "See it in the story, watch it being built, then the tables.", steps: [
      { kind: "tap", min: 1.2, id: "c6-g1-tap", title: "Find it in the story", prompt: "Tap the line that fits.", lines: [3, 5, 7, 8, 9, 10], asks: [
        { q: "Shifin says what she will do tomorrow.", line: 10, why: "ነገ ወደ መርካቶ **[እ]ሄ[ዳለሁ]**: I will go." },
        { q: "Martha says where the priests go.", line: 5, why: "ካህናቱ … **[ይ]ሄ[ዳሉ]**: they go." },
        { q: "Martha says what all of us wear.", line: 7, why: "ሁላችንም ያበሻ ልብስ **[እን]ለብ[ሳለን]**: we wear." }
      ] },
      { kind: "anim", min: 1.2, id: "c6-g1-anim", title: "From “go” to “I will go”", frames: [
        { tiles: [["s", "ሄድ"]], text: "Start with the verb: **go**." },
        { tiles: [["p", "እ", 1], ["s", "ሄድ"]], text: "Put the person in front. **እ** is **I**." },
        { tiles: [["p", "እ"], ["s", "ሄድ"], ["e", "አለሁ", 1]], text: "Add the ending that belongs to **I**." },
        { tiles: [["p", "እ", 1], ["s", "ሄ"], ["e", "ዳለሁ", 1]], say: "እሄዳለሁ", text: "They melt together: **ድ** + **አ** becomes **ዳ**. I go, or I will go." },
        { tiles: [["p", "እን", 1], ["s", "ሄ"], ["e", "ዳለን", 1]], say: "እንሄዳለን", text: "For **we**, both ends change." },
        { tiles: [["p", "ት", 1], ["s", "ሄ"], ["e", "ዳለህ", 1]], say: "ትሄዳለህ", text: "For **you**, to a man." },
        { tiles: [["p", "ት", 1], ["s", "ሄ"], ["e", "ጃለሽ", 1]], say: "ትሄጃለሽ", text: "For **you**, to a woman. Here **ድ** turns into **ጅ**." }
      ] },
      { kind: "still", min: 0.7, title: "I, you and we", fn: "Use this to say what you do, or what you will do.", from: { am: "ነገ ወደ መርካቶ **[እ]ሄ[ዳለሁ]**።", en: "Tomorrow I will go to Merkato." },
        rows: [["I", "[እ]ሄ[ዳለሁ]"], ["we", "[እን]ሄ[ዳለን]"], ["you (to a man)", "[ት]ሄ[ዳለህ]"], ["you (to a woman)", "[ት]ሄ[ጃለሽ]"], ["you (to a group)", "[ት]ሄ[ዳላችሁ]"]],
        warn: "The verb is the same for “I go” and “I will go”. The time word tells you which: **በየቀኑ እሄዳለሁ**, **ነገ እሄዳለሁ**.", more: "l06-g1" },
      { kind: "still", min: 0.6, title: "He, she and they", fn: "The same pattern, for other people.", from: { am: "ካህናቱ ወደ ውኃ **[ይ]ሄ[ዳሉ]**።", en: "The priests go to the water." },
        rows: [["he", "[ይ]ሄ[ዳል]"], ["she", "[ት]ሄ[ዳለች]"], ["they", "[ይ]ሄ[ዳሉ]"]], warn: "**ት** in front can be “you” or “she”. Look at the end: **ትሄዳለህ** is you, **ትሄዳለች** is she." },
      { kind: "table", min: 1, title: "Other verbs, and what changes", fn: "Eat works like go. Verbs that begin with **አ**, like do, study and read, melt with the letter in front.", more: "l06-g1",
        tables: [{ heads: ["", "go", "eat", "do"], rows: [["I", "[እ]ሄ[ዳለሁ]", "[እ]በ[ላለሁ]", "[አ]ደር[ጋለሁ]"], ["you (to a man)", "[ት]ሄ[ዳለህ]", "[ት]በ[ላለህ]", "[ታ]ደር[ጋለህ]"], ["you (to a woman)", "[ት]ሄ[ጃለሽ]", "[ት]በ[ያለሽ]", "[ታ]ደር[ጊያለሽ]"], ["he", "[ይ]ሄ[ዳል]", "[ይ]በ[ላል]", "[ያ]ደር[ጋል]"], ["she", "[ት]ሄ[ዳለች]", "[ት]በ[ላለች]", "[ታ]ደር[ጋለች]"], ["we", "[እን]ሄ[ዳለን]", "[እን]በ[ላለን]", "[እና]ደር[ጋለን]"], ["you (to a group)", "[ት]ሄ[ዳላችሁ]", "[ት]በ[ላላችሁ]", "[ታ]ደር[ጋላችሁ]"], ["they", "[ይ]ሄ[ዳሉ]", "[ይ]በ[ላሉ]", "[ያ]ደር[ጋሉ]"]] },
          { title: "To a woman, the last letter softens", heads: ["verb", "you will …", "the change"], rows: [["ሄደ", "ትሄ[ጃ]ለሽ", "ድ → ጅ"], ["መጣ", "ትመ[ጫ]ለሽ", "ጥ → ጭ"], ["ለበሰ", "ትለብ[ሻ]ለሽ", "ስ → ሽ"], ["በላ", "ትበ[ያ]ለሽ", "ል → ይ"]] }],
        warn: "For **ገዛ** you will hear both **ትገዢያለሽ** and **ትገዣለሽ**." },
      { kind: "items", min: 1.2, title: "Listen: who?", items: [
        { id: "c6-g1-w1", listen: "እገዛለሁ", en: "I will buy", q: "Who will buy?", options: ["I", "we", "you (a woman)"], answer: 0, why: "**[እ]**ገዛ**[ለሁ]**: **እ** in front and **ለሁ** at the end both say I." },
        { id: "c6-g1-w2", listen: "እንለብሳለን", en: "we will wear", q: "Who will wear it?", options: ["I", "we", "you (a group)"], answer: 1, why: "**[እን]**ለብ**[ሳለን]**: **እን** in front, **ለን** at the end." },
        { id: "c6-g1-w3", listen: "ትገዢያለሽ", en: "you will buy (to a woman)", q: "Who will buy?", options: ["you (a man)", "you (a woman)", "we"], answer: 1, why: "The last letter decides: **ሽ** is for a woman, **ህ** for a man." },
        { id: "c6-g1-w4", listen: "ይዘፍናሉ", en: "they sing", q: "Who sings?", options: ["he", "she", "they"], answer: 2, why: "**[ይ]**ዘፍ**[ናሉ]**: **ሉ** at the end means more than one." },
        { id: "c6-g1-w5", listen: "ትሄዳለች", en: "she will go", q: "Who will go?", options: ["you (a man)", "she", "he"], answer: 1, why: "It ends in **ለች**, so it is she." }
      ] }
    ] },
    { what: "Verbs in a connected story, sentences from columns, then without help, then about you.", steps: [
      { kind: "gap", min: 1.6, id: "c6-g1-gap", title: "Finish Shifin's plan", prompt: "The English shows the verb and the person.", speaker: "ሽፍን",
        text: "ነገ ወደ መርካቶ ___። ከዚያ ልብስ ___። በጥምቀት ሁላችንም ያበሻ ልብስ ___። ካህናቱ ወደ ውኃ ___። ከጥምቀት በኋላ ወደ ላንጋኖ ___።", answer: ["እሄዳለሁ", "እገዛለሁ", "እንለብሳለን", "ይሄዳሉ", "እንሄዳለን"], extra: ["ሄድኩ"],
        cue: ["go · I", "buy · I", "wear · we", "go · they", "go · we"],
        why: ["Shifin speaks about herself: **እ** … **ለሁ**.", "Still Shifin: **እ** … **ለሁ**.", "**ሁላችንም** is “all of us”, so **እን** … **ለን**.", "**ካህናቱ**, the priests, are “they”: **ይ** … **ሉ**.", "She and Martha together: **እን** … **ለን**."], extraWhy: "**ሄድኩ** is already over: I went.",
        en: "Tomorrow I will go to Merkato. Then I will buy clothes. At Timket all of us will wear traditional dress. The priests will go to the water. After Timket we will go to Langano." },
      { kind: "build", min: 1.8, id: "c6-g1-build", title: "Who comes when?", prompt: "Choose one from each column. The verb must fit the person.", names: ["who", "when", "the verb"],
        cols: [["እኔ", "ሰብለ", "ጓደኞቼ", "እኛ"], ["ነገ", "በየቀኑ", "በሚቀጥለው ሳምንት"], ["እመጣለሁ", "ትመጣለች", "ይመጣሉ", "እንመጣለን"]], asks: [
          { q: "My friends are coming next week.", a: [2, 2, 2] }, { q: "Seble comes every day.", a: [1, 1, 1] }, { q: "We will come tomorrow.", a: [3, 0, 3] }, { q: "I will come next week.", a: [0, 2, 0] }], why: "The ending of the verb agrees with the person." },
      { kind: "items", min: 1.8, title: "Now without choices", items: [
        { id: "c6-g1-t1", type: "type", q: "Then I will **buy** clothes.", line: "ከዚያ ልብስ ___።", answer: "እገዛለሁ", tr: ["igezalehu", "egezalehu", "igezalew"], hints: ["Shifin is talking about herself. Which letter goes in front for **I**? The verb is **ገዛ**.", "Closer look: **እ _ _ ለሁ**."], why: "**[እ]**ገዛ**[ለሁ]**: both ends say I." },
        { id: "c6-g1-t2", type: "type", q: "All of us will **wear** traditional dress.", line: "ሁላችንም ያበሻ ልብስ ___።", answer: "እንለብሳለን", tr: ["inlebsalen", "enlebsalen", "inilebsalen", "enilebisalen"], hints: ["“All of us” is **we**. What goes in front for we? The verb is **ለበሰ**.", "Closer look: **እን _ _ _ ለን**."], why: "**[እን]**ለብ**[ሳለን]**: **እን** in front, **ለን** at the end." },
        { id: "c6-g1-t3", type: "type", q: "My friends will **come** tomorrow.", line: "ጓደኞቼ ነገ ___።", answer: "ይመጣሉ", tr: ["yimetalu", "yimettalu", "imetalu"], hints: ["“My friends” are **they**. The verb is **መጣ**.", "Closer look: **ይ _ _ ሉ**."], why: "**[ይ]**መ**[ጣሉ]**: **ይ** in front and **ሉ** at the end for they." }
      ] },
      { kind: "aloud", min: 2, id: "c6-g1-you", title: "About you", prompt: "Answer aloud with your own answer. Then compare the verb.", items: [
        { who: "ማርታ", am: "ብዙውን ጊዜ ቁርስ ምን ትበያለሽ?", en: "What do you usually eat for breakfast?", model: "ብዙውን ጊዜ እንጀራ እበላለሁ።", modelEn: "Most of the time I eat injera." },
        { who: "ማርታ", am: "ቅዳሜና እሑድ ምን ታደርጊያለሽ?", en: "What do you do at the weekend?", model: "እረፍት አደርጋለሁ፤ መጽሐፍ አነባለሁ።", modelEn: "I rest, and I read books." },
        { who: "ማርታ", am: "ነገ ወዴት ትሄጃለሽ?", en: "Where will you go tomorrow?", model: "ነገ ወደ ገበያ እሄዳለሁ።", modelEn: "Tomorrow I will go to the market." },
        { who: "ማርታ", am: "ለጥምቀት ምን ትለብሻለሽ?", en: "What will you wear for Timket?", model: "ያበሻ ልብስ እለብሳለሁ።", modelEn: "I will wear traditional dress." }
      ] }
    ] },
    { what: "Tell what people will do from pictures, then your own plan.", steps: [
      { kind: "aloud", min: 2.2, id: "c6-g1-pics", title: "Tell it from the pictures", prompt: "It is the week before Timket. Say what will happen in each picture, then look.", items: [
        { pic: "say-merkato", q: "Shifin, tomorrow. Verbs: **ሄደ**, **ገዛ**.", model: "ሽፍን ወደ መርካቶ ትሄዳለች። ልብስ ትገዛለች።", modelEn: "Shifin will go to Merkato. She will buy clothes." },
        { pic: "say-priests", q: "The priests and the people. Verbs: **ሄደ**, **ጸለየ**.", model: "ካህናቱ ወደ ውኃ ይሄዳሉ። ሌሊቱን ሁሉ ይጸልያሉ።", modelEn: "The priests will go to the water. They will pray all night." },
        { pic: "say-dress", q: "All of us. Verb: **ለበሰ**.", model: "ሁላችንም ያበሻ ልብስ እንለብሳለን።", modelEn: "All of us will wear traditional dress." },
        { pic: "say-langano", q: "Shifin and Martha, after the feast. You are Shifin.", model: "ከጥምቀት በኋላ ወደ ላንጋኖ እንሄዳለን።", modelEn: "After Timket we will go to Langano." }
      ] },
      { kind: "frame", min: 1.6, id: "c6-g1-mine", title: "Your plan for tomorrow", prompt: "Where will you go, and what will you buy?", record: true,
        model: { am: "ነገ ወደ መርካቶ **እሄዳለሁ**። ከዚያ ልብስ **እገዛለሁ**።", en: "Tomorrow I will go to Merkato. Then I will buy clothes." }, lines: [
          { parts: ["ነገ ወደ ", { hint: "where?", own: true, chips: [["ገበያ", "market"], ["ሱቅ", "shop"], ["መርካቶ", "Merkato"], ["ፒያሳ", "Piassa"]] }, " እሄዳለሁ።"], en: "Tomorrow I will go to …" },
          { parts: ["ከዚያ ", { hint: "what?", own: true, chips: [["ልብስ", "clothes"], ["መጽሐፍ", "a book"], ["ቡና", "coffee"], ["ጫማ", "shoes"]] }, " እገዛለሁ።"], en: "Then I will buy …" }] },
      { kind: "write", min: 2.5, id: "c6-g1-write", title: "Next week, in a message", prompt: "Write a friend four or five sentences about your next week. Use at least four different verbs.",
        model: { am: "በሚቀጥለው ሳምንት ወደ ገበያ **እሄዳለሁ**።\nአዲስ ልብስ **እገዛለሁ**።\nአማርኛ **አጠናለሁ**።\nከሁለት ቀን በኋላ **እመለሳለሁ**።", en: "Next week I will go to the market. I will buy new clothes. I will study Amharic. I will come back after two days." },
        links: [["ነገ", "tomorrow"], ["ከነገ ወዲያ", "the day after"], ["ከዚያ", "then"], ["ግን", "but"]], checklist: ["At least four different verbs.", "Each verb has “I” at both ends: እ or አ in front, ለሁ behind.", "A time word in at least two sentences."] }
    ] }
  ]);

  const g2 = point(2, "I won't", "አልሄድም", "Say no to a plan, and say what you never do.", [
    { what: "Find “not” in the story, watch how it wraps around the verb, then the table.", steps: [
      { kind: "tap", min: 1, id: "c6-g2-tap", title: "Find it in the story", prompt: "Each of these lines says “not”. Tap the line that fits.", lines: [9, 16, 22, 24], asks: [
        { q: "Shifin says no to this year.", line: 16, why: "ዘንድሮ **[አል]ሄድ[ም]**: I will not go." },
        { q: "Someone is afraid of cold water.", line: 22, why: "እኔ **[አል]ዋኝ[ም]**: I will not swim." },
        { q: "The weather will be dry.", line: 24, why: "ጥር ብዙ **[አይ]ዘንብ[ም]**: it does not rain much." }
      ] },
      { kind: "anim", min: 1, id: "c6-g2-anim", title: "From “I will” to “I won't”", frames: [
        { tiles: [["p", "እ"], ["s", "ሄ"], ["e", "ዳለሁ"]], say: "እሄዳለሁ", text: "Start with what you know: **I will go**." },
        { tiles: [["s", "ሄድ", 1]], text: "Take off both ends. The verb is left: **go**." },
        { tiles: [["p", "አል", 1], ["s", "ሄድ"]], text: "Put **አል** in front. That is “not” and “I” together." },
        { tiles: [["p", "አል"], ["s", "ሄድ"], ["e", "ም", 1]], say: "አልሄድም", text: "Close it with **ም**. I don't go, or I won't go." },
        { tiles: [["p", "አን", 1], ["s", "ሄድ"], ["e", "ም"]], say: "አንሄድም", text: "Change one letter in front and it is **we** won't go." },
        { tiles: [["p", "አይ", 1], ["s", "ሄድ"], ["e", "ም"]], say: "አይሄድም", text: "And now it is **he** won't go." }
      ] },
      { kind: "still", min: 0.8, title: "Not, in front and behind", fn: "Use this to say what you don't do, or won't do.", from: { am: "ዘንድሮ **[አል]ሄድ[ም]**።", en: "This year I will not go." },
        rows: [["I", "[አል]ሄድ[ም]"], ["we", "[አን]ሄድ[ም]"], ["you (to a man), she", "[አት]ሄድ[ም]"], ["you (to a woman)", "[አት]ሄ[ጅም]"], ["he", "[አይ]ሄድ[ም]"], ["they", "[አይ]ሄ[ዱም]"]],
        warn: "The long ending goes away: **እሄዳለሁ**, but **አልሄድም**.", more: "l06-g2" },
      { kind: "still", min: 0.6, title: "Four you will need every day", fn: "Learn these as whole words.", rows: [["I can't", "[አል]ችል[ም]"], ["I don't like", "[አል]ወድ[ም]"], ["I don't want", "[አል]ፈልግ[ም]"], ["I don't know", "[አላ]ውቅ[ም]"]],
        warn: "“How often” still comes first: **አልፎ አልፎ ሲኒማ ቤት እገባለሁ።** Now and then I go to the cinema." }
    ] },
    { what: "Turn yes into no, in a story, from columns and on your own.", steps: [
      { kind: "items", min: 1, title: "Hear yes, choose no", items: [
        { id: "c6-g2-n1", listen: "እጠጣለሁ", en: "I drink", q: "Make it “I don't drink”.", options: ["አልጠጣም", "አልሄድም", "ጠጣሁ"], answer: 0, why: "**[አል]**ጠጣ**[ም]** is “I don't drink”. **አል** is “I … not”." },
        { id: "c6-g2-n2", listen: "እንሄዳለን", en: "we will go", q: "Make it “we won't go”.", options: ["አልሄድም", "አንሄድም", "አይሄድም"], answer: 1, why: "**እን** was we. With “not” it becomes **አን**." },
        { id: "c6-g2-n3", listen: "ይሄዳል", en: "he will go", q: "Make it “he won't go”.", options: ["አትሄድም", "አንሄድም", "አይሄድም"], answer: 2, why: "**ይ** was he. With “not” it becomes **አይ**." }
      ] },
      { kind: "gap", min: 1.6, id: "c6-g2-gap", title: "A day of rest", prompt: "The day after the feast, Shifin wants to do nothing. Finish what she says.", speaker: "ሽፍን",
        text: "ነገ እረፍት አደርጋለሁ። ወደ መርካቶ ___። አዲስ ልብስ ___። ማርታም ወደ ትምህርት ቤት ___። ማታ ራዲዮ እናዳምጣለን፤ ሲኒማ ቤት ___።", answer: ["አልሄድም", "አልገዛም", "አትሄድም", "አንሄድም"], extra: ["እሄዳለሁ", "አይሄድም"], cue: ["not go · I", "not buy · I", "not go · she", "not go · we"],
        why: ["I won't go: **አል** … **ም**.", "I won't buy: **አል** … **ም**.", "Martha is she: **አት** … **ም**.", "The two of them: **አን** … **ም**."], extraWhy: "Look at who it is, and whether it is yes or no.",
        en: "Tomorrow I will rest. I won't go to Merkato. I won't buy new clothes. Martha won't go to school either. In the evening we will listen to the radio; we won't go to the cinema." },
      { kind: "build", min: 2, id: "c6-g2-build", title: "Yes or no?", prompt: "Choose one from each column.", names: ["when", "where", "the verb"], cols: [["ነገ", "ከነገ ወዲያ", "ዘንድሮ", "ከሁለት ወር በኋላ"], ["ወደ ገበያ", "ወደ ላሊበላ", "ወደ ላንጋኖ", "ወደ አገሬ"], ["እሄዳለሁ", "አልሄድም", "እንሄዳለን", "አንሄድም"]], asks: [
        { q: "The day after tomorrow I will go to the market.", a: [1, 0, 0], word: "ከነገ ወዲያ" }, { q: "This year I won't go to Lalibela.", a: [2, 1, 1], word: "ዘንድሮ" }, { q: "In two months I will go to my country.", a: [3, 3, 0], word: "ከሁለት ወር በኋላ" }, { q: "Tomorrow we won't go to Langano.", a: [0, 2, 3] }], why: "When first, then where, and the verb last." },
      { kind: "items", min: 1.4, title: "Now without choices", items: [
        { id: "c6-g2-t1", type: "type", q: "This year I **will not go**, but in the future I will.", line: "ዘንድሮ ___፤ ግን ወደፊት እሄዳለሁ።", answer: "አልሄድም", tr: ["alhiedim", "alhedim", "alhidim"], hints: ["“Not” for **I** goes in front, and the long ending disappears.", "Closer look: **አል _ _ ም**."], why: "**[አል]**ሄድ**[ም]**." },
        { id: "c6-g2-t2", type: "type", q: "I **don't drink** coffee.", line: "ቡና ___።", answer: "አልጠጣም", tr: ["altetam", "altettam"], hints: ["Start from **እጠጣለሁ**. Take off both ends, then say not.", "Closer look: **አል _ _ ም**."], why: "**[አል]**ጠጣ**[ም]**." },
        { id: "c6-g2-t3", type: "type", q: "Tomorrow we **will not go** to school.", line: "ነገ ወደ ትምህርት ቤት ___።", answer: "አንሄድም", tr: ["anhiedim", "anhedim", "anihiedim"], hints: ["Now it is **we**. Which letter changes?", "Closer look: **አን _ _ ም**."], why: "**[አን]**ሄድ**[ም]**: **ን** is we." }
      ] },
      { kind: "aloud", min: 0.8, id: "c6-g2-opp", title: "Hear yes, say no", prompt: "Say the opposite aloud before you look.", items: [
        { am: "እገዛለሁ።", en: "I will buy.", model: "አልገዛም።", modelEn: "I won't buy." }, { am: "እሄዳለሁ።", en: "I will go.", model: "አልሄድም።", modelEn: "I won't go." }, { am: "እንሄዳለን።", en: "We will go.", model: "አንሄድም።", modelEn: "We won't go." }] }
    ] },
    { what: "Turn down invitations, and say what you do and never do.", steps: [
      { kind: "aloud", min: 1.6, id: "c6-g2-role", title: "Say no politely", prompt: "Martha invites you. Say no and give a reason, aloud. Then look at one way to do it.", items: [
        { who: "ማርታ", am: "ነገ ወደ ላንጋኖ እንሄዳለን። ትመጫለሽ?", en: "Tomorrow we are going to Langano. Will you come?", model: "ይቅርታ፤ ነገ አልሄድም። ሥራ ይበዛል።", modelEn: "Sorry, I won't go tomorrow. There is a lot of work." },
        { who: "ማርታ", am: "ማታ ሲኒማ ቤት እንሄዳለን?", en: "Shall we go to the cinema this evening?", model: "አልሄድም። ሲኒማ ማየት አልወድም።", modelEn: "I won't go. I don't like watching films." },
        { who: "ማርታ", am: "ሰብለ መቼ ትመጣለች?", en: "When will Seble come?", model: "ይቅርታ፤ አላውቅም።", modelEn: "Sorry, I don't know." }
      ] },
      { kind: "frame", min: 1.7, id: "c6-g2-mine", title: "Yes to one thing, no to another", prompt: "Say what you do in your free time, and turn down a trip.", record: true, model: { am: "በትርፍ ጊዜዬ መጽሐፍ **አነባለሁ**። ዘንድሮ ወደ ላሊበላ **አልሄድም**። በጣም ሩቅ ነው።", en: "In my free time I read books. This year I won't go to Lalibela. It is very far." }, lines: [
        { parts: ["በትርፍ ጊዜዬ ", { hint: "what?", own: true, chips: [["መጽሐፍ አነባለሁ", "I read books"], ["ራዲዮ አዳምጣለሁ", "I listen to the radio"], ["ስፖርት እሠራለሁ", "I do sport"], ["አማርኛ አጠናለሁ", "I study Amharic"]] }, "።"], en: "In my free time …" },
        { parts: ["ዘንድሮ ወደ ", { hint: "where?", own: true, chips: [["ላሊበላ", "Lalibela"], ["ላንጋኖ", "Langano"], ["ድሬዳዋ", "Dire Dawa"], ["ጅማ", "Jimma"]] }, " አልሄድም።"], en: "This year I won't go to …" },
        { parts: [{ hint: "why not?", own: true, chips: [["በጣም ሩቅ ነው", "it is very far"], ["ሥራ ይበዛል", "there is a lot of work"]] }, "።"], en: "The reason." }] },
      { kind: "write", min: 2.5, id: "c6-g2-write", title: "Always and never", prompt: "Write two things you do often, and three things you don't do.", model: { am: "**በየቀኑ** አማርኛ አጠናለሁ።\n**ጠዋት ጠዋት** ስፖርት እሠራለሁ።\nቡና **አልጠጣም**።\nሲኒማ **አልወድም**።\nጃፓንኛ **አልችልም**።", en: "Every day I study Amharic. Every morning I do sport. I don't drink coffee. I don't like the cinema. I can't speak Japanese." },
        links: FREQ.concat([["ግን", "but"]]), checklist: ["Two sentences with a “how often” word.", "Three sentences with አል in front and ም at the end.", "Every sentence is true for you."] }
    ] }
  ]);

  const g3 = point(3, "If, because, that", "ከ… ስለ… እንደ…", "Join two ideas. Amharic puts a small piece on the front of the verb instead of a separate word.", [
    { what: "One idea at a time: if, because, that.", steps: [
      { kind: "anim", min: 1.2, id: "c6-g3-anim", title: "From “it rained” to “if it rains”", frames: [
        { tiles: [["s", "ዘነበ"]], say: "ዘነበ", text: "You know this one: **it rained**." },
        { tiles: [["p", "ከ", 1], ["s", "ዘነበ"]], say: "ከዘነበ", text: "Put **ከ** in front: **if** it rains." },
        { tiles: [["p", "ካል", 1], ["s", "ዘነበ"]], say: "ካልዘነበ", text: "Put **ካል** in front: if it does **not** rain." },
        { tiles: [["p", "ካል", 1], ["s", "ዘነበ"], ["e", "እመጣለሁ"]], say: "ካልዘነበ እመጣለሁ", text: "Then say what will happen: **if it does not rain, I will come**." }
      ] },
      { kind: "still", min: 0.8, title: "If, and if not", fn: "Use these for something that may or may not happen.", from: { am: "**[ካል]ቀዘቀዘ** እዋኛለሁ። **[ከ]ዘነበ** ግን አልዋኝም።", en: "If it is not cold I will swim. But if it rains I won't swim." },
        rows: [["if you come (to a woman)", "[ከ]መጣሽ"], ["if you come (to a group)", "[ከ]መጣችሁ"], ["if it rains", "[ከ]ዘነበ"], ["if it does not rain", "[ካል]ዘነበ"]], warn: "The verb after **ከ** looks like the past, but it means now or later: **ከመጣሽ እንገናኛለን**, if you come, we will meet.", more: "l06-g3" },
      { kind: "still", min: 0.8, title: "Because, and that", fn: "**ስለ** gives the reason. **እንደ** reports what someone knows, sees or hears.", fromLabel: "An everyday line", from: { am: "**[ስለ]መጣችሁ** በጣም ደስ ብሎኛል።", en: "I am very glad that you came. (because you came)" },
        rows: [["because you came", "[ስለ]መጣሽ"], ["because it ended", "[ስላ]ለቀ"], ["that she is (there)", "[እንዳ]ለች"], ["that you said", "[እንዳ]ልሽ"]], warn: "**እንደ** melts into a verb that begins with **አ**: እንደ + አለች becomes **እንዳለች**." },
      { kind: "table", min: 0.8, title: "All of them together", fn: "The small piece sits on the verb. Two whole words do the same job more simply.", more: "l06-g3", table: { heads: ["", "meaning", "example"], rows: [["ከ…", "if", "**[ከ]መጣሽ** እንገናኛለን።"], ["ካል…", "if not", "**[ካል]ዘነበ** እመጣለሁ።"], ["ስለ…", "because", "**[ስለ]መጣሽ** አመሰግናለሁ።"], ["እንደ…", "that, where, what", "ማርታ የት **[እንዳ]ለች** አላየሁም።"], ["ምክንያቱም", "because (a word)", "አልሄድም፤ **ምክንያቱም** ሩቅ ነው።"], ["ስለዚህ", "so (a word)", "ሩቅ ነው፤ **ስለዚህ** አልሄድም።"]] } },
      { kind: "items", min: 1, title: "What does it mean?", items: [
        { id: "c6-g3-m1", listen: "ከመጣሽ እንገናኛለን።", q: "What did you hear?", options: ["If you come, we will meet.", "Because you came, we met.", "I know that you came."], answer: 0, why: "**[ከ]**መጣሽ: if you come." },
        { id: "c6-g3-m2", listen: "ስለመጣችሁ በጣም ደስ ብሎኛል።", q: "What did you hear?", options: ["If you come, I will be glad.", "I am very glad that you came.", "I do not know if you came."], answer: 1, why: "**[ስለ]**መጣችሁ: because you came." },
        { id: "c6-g3-m3", listen: "ማርታ የት እንዳለች አላየሁም።", q: "What did you hear?", options: ["I did not see where Martha was.", "If Martha is there, I will see her.", "Martha did not see me."], answer: 0, why: "**የት [እንዳ]ለች**: where she was." }
      ] }
    ] },
    { what: "Choose the right joining piece, in a message and in single sentences.", steps: [
      { kind: "gap", min: 1.6, id: "c6-g3-gap", title: "Shifin's message to Martha", prompt: "Finish the message.", speaker: "ሽፍን", text: "ማርታ፣ ወደ ቤቴ ___ አመሰግናለሁ። ነገ ___ ወደ ላንጋኖ እንሄዳለን። ___ ግን እቤት እንቆያለን። አበበ የት ___ አላውቅም።", answer: ["ስለመጣሽ", "ካልዘነበ", "ከዘነበ", "እንዳለ"], extra: ["ከመጣሽ"],
        cue: ["because you came", "if it does not rain", "if it rains", "that he is"], why: ["Thanks for something that happened: **ስለ**.", "If not: **ካል**.", "If: **ከ**.", "**የት እንዳለ** is “where he is”."], extraWhy: "**ከመጣሽ** is “if you come”. Here she has already come.",
        en: "Martha, thank you for coming to my house. If it does not rain tomorrow, we will go to Langano. But if it rains, we will stay at home. I do not know where Abebe is." },
      { kind: "build", min: 1.6, id: "c6-g3-build", title: "What happens if…?", prompt: "Choose one from each column.", names: ["if", "where", "the verb"], cols: [["ካልዘነበ", "ከዘነበ", "ከመጣሽ"], ["እቤት", "ወደ ላንጋኖ", "ፒያሳ"], ["እንሄዳለን", "እንቆያለን", "እንገናኛለን"]], asks: [
        { q: "If it does not rain, we will go to Langano.", a: [0, 1, 0] }, { q: "If it rains, we will stay at home.", a: [1, 0, 1] }, { q: "If you come, we will meet in Piassa.", a: [2, 2, 2] }], why: "The “if” part comes first, and the main verb closes the sentence." },
      { kind: "items", min: 1.5, title: "Which one fits?", items: [
        { id: "c6-g3-f1", line: "ስብሰባው ___ ወደ ቤት እሄዳለሁ።", en: "Because the meeting is over, I will go home.", q: "Say why: the meeting is over.", options: ["ስላለቀ", "ካልዘነበ", "እንዳለች"], answer: 0, why: "**[ስላ]**ለቀ: because it ended." },
        { id: "c6-g3-f2", line: "ይቅርታ፤ ምን ___ አልሰማሁም።", en: "Sorry, I did not hear what you said.", q: "You did not hear what she said.", options: ["ከመጣሽ", "እንዳልሽ", "ስለመጣሽ"], answer: 1, why: "**ምን [እንዳ]ልሽ**: what you said." },
        { id: "c6-g3-f3", line: "___ ደስ ይለኛል።", en: "If you all come, I will be glad.", q: "You hope they all come. They have not come yet.", options: ["ስለመጣችሁ", "ከመጣችሁ", "እንዳለች"], answer: 1, why: "Not yet, so “if”: **[ከ]**መጣችሁ." },
        { id: "c6-g3-f4", line: "ላሊበላ ሩቅ ነው፤ ___ ዘንድሮ አልሄድም።", en: "Lalibela is far, so I won't go this year.", q: "Join the two with “so”.", options: ["ስለዚህ", "ምክንያቱም", "ግን"], answer: 0, word: "ስለዚህ", why: "First the reason, then the result: **ስለዚህ**." }
      ] },
      { kind: "items", min: 1.2, title: "Now without choices", items: [
        { id: "c6-g3-t1", type: "type", q: "**If it does not rain**, I will come.", line: "___ እመጣለሁ።", answer: "ካልዘነበ", tr: ["kalzenebe", "kalzennebe", "kalzeneb"], hints: ["Which piece is “if not”? The verb is **ዘነበ**.", "Closer look: **ካል _ _ _**."], why: "**[ካል]**ዘነበ: if it does not rain." },
        { id: "c6-g3-t2", type: "type", q: "Thank you for coming (to a woman): **because you came**, I thank you.", line: "___ አመሰግናለሁ።", answer: "ስለመጣሽ", tr: ["silemetash", "silemettash", "slemetash"], hints: ["Which piece is “because”? “You came” is **መጣሽ**.", "Closer look: **ስለ _ _ _**."], why: "**[ስለ]**መጣሽ." }
      ] }
    ] },
    { what: "Answer “what if” questions, then write an invitation.", steps: [
      { kind: "aloud", min: 1.6, id: "c6-g3-what", title: "What will you do if…?", prompt: "Answer aloud with your own plan, then look at one answer.", items: [
        { who: "ማርታ", am: "ነገ ከዘነበ ምን ታደርጊያለሽ?", en: "If it rains tomorrow, what will you do?", model: "ከዘነበ እቤት እቆያለሁ።", modelEn: "If it rains, I will stay at home." },
        { who: "ማርታ", am: "ካልዘነበ ምን ታደርጊያለሽ?", en: "If it does not rain, what will you do?", model: "ካልዘነበ ወደ ገበያ እሄዳለሁ።", modelEn: "If it does not rain, I will go to the market." },
        { who: "ማርታ", am: "አበበ የት ነው?", en: "Where is Abebe?", model: "ይቅርታ፤ የት እንዳለ አላውቅም።", modelEn: "Sorry, I do not know where he is." }
      ] },
      { kind: "frame", min: 1.7, id: "c6-g3-mine", title: "Your plan, rain or no rain", prompt: "Finish both halves.", record: true, model: { am: "**ካልዘነበ** ወደ ገበያ እሄዳለሁ። **ከዘነበ** ግን መጽሐፍ አነባለሁ።", en: "If it does not rain I will go to the market. But if it rains I will read a book." }, lines: [
        { parts: ["ካልዘነበ ", { hint: "what?", own: true, chips: [["ወደ ገበያ እሄዳለሁ", "I will go to the market"], ["ስፖርት እሠራለሁ", "I will do sport"], ["እሮጣለሁ", "I will run"], ["ወደ ላንጋኖ እሄዳለሁ", "I will go to Langano"]] }, "።"], en: "If it does not rain …" },
        { parts: ["ከዘነበ ግን ", { hint: "what?", own: true, chips: [["መጽሐፍ አነባለሁ", "I will read a book"], ["እቤት እቆያለሁ", "I will stay at home"], ["ራዲዮ አዳምጣለሁ", "I will listen to the radio"], ["አማርኛ አጠናለሁ", "I will study Amharic"]] }, "።"], en: "But if it rains …" }] },
      { kind: "write", min: 2.5, id: "c6-g3-write", title: "Invite someone", prompt: "Invite a friend to do something with you next week. Say what happens if it rains, and end with “if you come…”.", model: { am: "ሰላም ማርታ! በሚቀጥለው ሳምንት ወደ ላንጋኖ እሄዳለሁ።\n**ካልዘነበ** እዋኛለሁ። **ከዘነበ** ግን መጽሐፍ አነባለሁ።\nትመጫለሽ? **ከመጣሽ** ደስ ይለኛል።", en: "Hello Martha! Next week I will go to Langano. If it does not rain I will swim. But if it rains I will read a book. Will you come? If you come I will be glad." },
        links: [["ካልዘነበ", "if it doesn't rain"], ["ከዘነበ", "if it rains"], ["ከመጣሽ", "if you come (f.)"], ["ስለዚህ", "so"], ["ግን", "but"]], checklist: ["One “if” and one “if not”.", "A question that invites.", "The main verb is last."] }
    ] }
  ]);

  const g4 = point(4, "What I used to do", "እሄድ ነበር", "Talk about old habits, and choose between the two pasts: once, or again and again.", [
    { what: "How to build it, and when to use it instead of the plain past.", steps: [
      { kind: "anim", min: 1, id: "c6-g4-anim", title: "From “I go” to “I used to go”", frames: [
        { tiles: [["p", "እ"], ["s", "ሄ"], ["e", "ዳለሁ"]], say: "እሄዳለሁ", text: "Start with **I go**." },
        { tiles: [["p", "እ"], ["s", "ሄድ", 1]], text: "Take off only the long ending. **እሄድ** is left. The front stays." },
        { tiles: [["p", "እ"], ["s", "ሄድ"], ["e", "ነበር", 1]], say: "እሄድ ነበር", text: "Add **ነበር**: I **used to** go." },
        { tiles: [["p", "ት", 1], ["s", "ሄድ"], ["e", "ነበር"]], say: "ትሄድ ነበር", text: "**She** used to go. Only the front changes. **ነበር** never does." }
      ] },
      { kind: "table", min: 1, title: "I go, I used to go", fn: "Use this for something you did again and again, and don't do now.", more: "l06-g4",
        table: { heads: ["", "go, will go", "used to go"], rows: [["I", "[እ]ሄ[ዳለሁ]", "[እ]ሄድ [ነበር]"], ["you (to a man)", "[ት]ሄ[ዳለህ]", "[ት]ሄድ [ነበር]"], ["you (to a woman)", "[ት]ሄ[ጃለሽ]", "[ት]ሄጅ [ነበር]"], ["he", "[ይ]ሄ[ዳል]", "[ይ]ሄድ [ነበር]"], ["she", "[ት]ሄ[ዳለች]", "[ት]ሄድ [ነበር]"], ["we", "[እን]ሄ[ዳለን]", "[እን]ሄድ [ነበር]"], ["they", "[ይ]ሄ[ዳሉ]", "[ይ]ሄዱ [ነበር]"]] },
        examples: [{ am: "ልጅ ሳለሁ እግር ኳስ **እጫወት ነበር**።", en: "When I was a child I used to play football." }] },
      { kind: "table", min: 1, title: "Which past?", fn: "Amharic has two ways to look back, like the two past tenses in Spanish. Ask yourself: once, or again and again?", table: { heads: ["", "once: it is finished", "again and again: a habit"], rows: [["picture it", "●", "● ● ● ● ●"], ["go", "ሄድኩ", "እሄድ **[ነበር]**"], ["words that help", "ትላንት, አንድ ቀን", "በየቀኑ, ሁልጊዜ, ልጅ ሳለሁ"], ["example", "ትላንት ገበያ **ሄድኩ**።", "በየቀኑ ገበያ **እሄድ ነበር**።"]] },
        warn: "**አምና**, last year, goes with both. It depends on what you mean: one trip, or a habit that year." }
    ] },
    { what: "First hear the difference, then choose the right past in a story.", steps: [
      { kind: "items", min: 1.4, title: "Listen: once, or a habit?", items: [
        { id: "c6-g4-h1", listen: "በየቀኑ ገበያ እሄድ ነበር።", en: "I used to go to the market every day.", q: "Once, or again and again?", options: ["once", "again and again"], answer: 1, why: "**በየቀኑ** and **ነበር**: a habit." },
        { id: "c6-g4-h2", listen: "ትላንት ገበያ ሄድኩ።", en: "Yesterday I went to the market.", q: "Once, or again and again?", options: ["once", "again and again"], answer: 0, why: "**ትላንት … ሄድኩ**: one finished trip." },
        { id: "c6-g4-h3", listen: "ልጅ ሳለሁ እግር ኳስ እጫወት ነበር።", en: "When I was a child I used to play football.", q: "Once, or again and again?", options: ["once", "again and again"], answer: 1, why: "**ልጅ ሳለሁ**, when I was a child, and **ነበር**: a habit." },
        { id: "c6-g4-h4", listen: "አንድ ቀን ማርታን አየሁ።", en: "One day I saw Martha.", q: "Once, or again and again?", options: ["once", "again and again"], answer: 0, why: "**አንድ ቀን … አየሁ**: one day, one time." }
      ] },
      { kind: "gap", min: 2, id: "c6-g4-gap", title: "Last year in Addis Ababa", prompt: "The English gives only the verb. You choose the past: once, or a habit.", speaker: "ሽፍን",
        text: "አምና አዲስ አበባ ___። በየቀኑ ወደ ትምህርት ቤት ___። ጠዋት ጠዋት ቡና ___። አንድ ቀን ወደ መርካቶ ___። እዚያ ማርታን ___።", answer: ["እኖር ነበር", "እሄድ ነበር", "እጠጣ ነበር", "ሄድኩ", "አየሁ"], extra: ["እሄዳለሁ"], cue: ["live", "go", "drink", "go", "see"],
        why: ["She lived there for a time: the background of the story.", "**በየቀኑ**, every day: a habit.", "**ጠዋት ጠዋት**, every morning: a habit.", "**አንድ ቀን**, one day: one finished trip.", "It happened once, on that trip."], extraWhy: "**እሄዳለሁ** is now or later. This story is about last year.",
        en: "Last year I was living in Addis Ababa. Every day I used to go to school. Every morning I used to drink coffee. One day I went to Merkato. There I saw Martha." },
      { kind: "aloud", min: 1, id: "c6-g4-then", title: "Now, and then", prompt: "Hear what I do now. Say that I used to do it.", items: [
        { am: "በየቀኑ ገበያ እሄዳለሁ።", en: "I go to the market every day.", model: "በየቀኑ ገበያ እሄድ ነበር።", modelEn: "I used to go to the market every day." }, { am: "ቡና እጠጣለሁ።", en: "I drink coffee.", model: "ቡና እጠጣ ነበር።", modelEn: "I used to drink coffee." }, { am: "በየቀኑ እሮጣለሁ።", en: "I run every day.", model: "በየቀኑ እሮጥ ነበር።", modelEn: "I used to run every day." }] },
      { kind: "items", min: 1.2, title: "Now without choices", items: [
        { id: "c6-g4-t1", type: "type", q: "Last year I **used to live** in Addis Ababa. Write the verb before **ነበር**.", line: "አምና አዲስ አበባ ___ ነበር።", answer: "እኖር", tr: ["inor", "enor", "inori"], hints: ["I live is **እኖራለሁ**. Take off the long ending.", "Closer look: **እ _ _**."], why: "እኖራለሁ without its ending: **[እ]ኖር** ነበር." },
        { id: "c6-g4-t2", type: "type", q: "Seble **used to go** to school every day. Write the verb before **ነበር**.", line: "ሰብለ በየቀኑ ወደ ትምህርት ቤት ___ ነበር።", answer: "ትሄድ", tr: ["tihied", "tihed", "tehed", "thied"], hints: ["She goes is **ትሄዳለች**. Take off the long ending.", "Closer look: **ት _ _**."], why: "ትሄዳለች without its ending: **[ት]ሄድ** ነበር." }
      ] }
    ] },
    { what: "Then and now: from pictures, then about you.", steps: [
      { kind: "aloud", min: 1.5, id: "c6-g4-pics", title: "Then and now", prompt: "You are Shifin. Say what you used to do, and what you do now.", items: [
        { pic: "say-then", q: "**Then.** Begin with **ልጅ ሳለሁ**, when I was a child.", model: "ልጅ ሳለሁ እግር ኳስ እጫወት ነበር።", modelEn: "When I was a child I used to play football." },
        { pic: "say-now", q: "**Now.** Begin with **አሁን**, now.", model: "አሁን እግር ኳስ አልጫወትም። መጽሐፍ አነባለሁ።", modelEn: "Now I don't play football. I read books." }
      ] },
      { kind: "frame", min: 1.7, id: "c6-g4-mine", title: "You: then and now", prompt: "Choose what was true for you, or type your own.", record: true, model: { am: "ልጅ ሳለሁ እግር ኳስ **እጫወት ነበር**። አሁን **አልጫወትም**።", en: "When I was a child I used to play football. Now I don't play." }, lines: [
        { parts: ["ልጅ ሳለሁ ", { hint: "what?", own: true, chips: [["እግር ኳስ እጫወት", "play football"], ["በየቀኑ እሮጥ", "run every day"], ["ወደ ቤተክርስቲያን እሄድ", "go to church"]] }, " ነበር።"], en: "When I was a child I used to …" },
        { parts: ["አሁን ", { hint: "and now?", own: true, chips: [["አልጫወትም", "I don't play"], ["አልሮጥም", "I don't run"], ["አልሄድም", "I don't go"], ["መጽሐፍ አነባለሁ", "I read books"]] }, "።"], en: "Now …" }] },
      { kind: "write", min: 2.5, id: "c6-g4-write", title: "Another time in my life", prompt: "Write about a time when your days were different: where you lived, what you did every day, and one thing that happened once.",
        model: { am: "አምና አዲስ አበባ **እኖር ነበር**።\nበየቀኑ ወደ ትምህርት ቤት **እሄድ ነበር**።\nአንድ ቀን ወደ መርካቶ **ሄድኩ**፤ ጫማ **ገዛሁ**።\nአሁን ወደ ትምህርት ቤት **አልሄድም**።", en: "Last year I was living in Addis Ababa. Every day I used to go to school. One day I went to Merkato and bought shoes. Now I don't go to school." },
        links: [["ልጅ ሳለሁ", "when I was a child"], ["አምና", "last year"], ["በየቀኑ", "every day"], ["አንድ ቀን", "one day"], ["አሁን", "now"]], checklist: ["Two habits with ነበር.", "One thing that happened once, in the plain past.", "One sentence about now."] }
    ] }
  ]);

  const g5 = point(5, "When and while", "ስሄድ", "Put two events together: what was going on, and what happened.", [
    { what: "A small piece in front again, this time for “when”.", steps: [
      { kind: "anim", min: 1.2, id: "c6-g5-anim", title: "From “go” to “when I go”", frames: [
        { tiles: [["s", "ሄድ"]], text: "The bare verb again: **go**." },
        { tiles: [["p", "ስ", 1], ["s", "ሄድ"]], say: "ስሄድ", text: "**ስ** in front: **when I** go." },
        { tiles: [["p", "ሲ", 1], ["s", "ሄድ"]], say: "ሲሄድ", text: "**ሲ** in front: when **he** goes." },
        { tiles: [["p", "ስን", 1], ["s", "ሄድ"]], say: "ስንሄድ", text: "**ስን** in front: when **we** go." },
        { tiles: [["p", "ስት", 1], ["s", "ሄድ"]], say: "ስትሄድ", text: "**ስት** in front: when **she** goes, or when **you** go, to a man." }
      ] },
      { kind: "still", min: 0.9, title: "When, for each person", fn: "Use this for “when” and “while”. There is no ending to add, so it is short.", rows: [["when I go", "[ስ]ሄድ"], ["when you go (to a man)", "[ስት]ሄድ"], ["when you go (to a woman)", "[ስት]ሄ[ጂ]"], ["when he goes", "[ሲ]ሄድ"], ["when she goes", "[ስት]ሄድ"], ["when we go", "[ስን]ሄድ"], ["when they go", "[ሲ]ሄ[ዱ]"]], more: "l06-g5" },
      { kind: "table", min: 0.8, title: "The last verb tells the time", fn: "**ስሄድ** has no time of its own. Look at the verb at the end.", table: { heads: ["", "example"], rows: [["now, always", "ወደ ሥራ **[ስ]ሄድ** ማርታን **አያለሁ**።"], ["in the past", "ወደ ሥራ **[ስ]ሄድ** ማርታን **አየሁ**።"]] },
        examples: [{ am: "ወደ ሥራ [ስ]ሄድ ማርታን አያለሁ።", en: "When I go to work I see Martha." }, { am: "ወደ ሥራ [ስ]ሄድ ማርታን አየሁ።", en: "When I was going to work I saw Martha." }], warn: "This is how you interrupt an action in Amharic: the long action takes **ስ**, and the short one comes last, in the past." },
      { kind: "still", min: 0.8, title: "If, when, and without", fn: "Three small pieces that are easy to mix up.", rows: [["if it rains (maybe)", "[ከ]ዘነበ"], ["when it rains (each time)", "[ሲ]ዘንብ"], ["without eating (he)", "[ሳይ]በላ"], ["before I go", "[ሳል]ሄድ"]], warn: "**ቁርስ ሳይበላ ሄደ።** He went without eating breakfast." }
    ] },
    { what: "If or when, then interrupted actions.", steps: [
      { kind: "items", min: 1.2, title: "If, or when?", items: [
        { id: "c6-g5-i1", listen: "ሲዘንብ እቤት እቆያለሁ።", en: "When it rains I stay at home.", q: "What did you hear?", options: ["If it rains, I will stay at home.", "When it rains, I stay at home."], answer: 1, why: "**[ሲ]**ዘንብ: when, every time." },
        { id: "c6-g5-i2", listen: "ከዘነበ እቤት እቆያለሁ።", en: "If it rains I will stay at home.", q: "What did you hear?", options: ["If it rains, I will stay at home.", "When it rains, I stay at home."], answer: 0, why: "**[ከ]**ዘነበ: if. It may not rain." },
        { id: "c6-g5-i3", listen: "ቁርስ ሳይበላ ሄደ።", en: "He went without eating breakfast.", q: "Did he eat breakfast?", options: ["yes", "no"], answer: 1, why: "**[ሳይ]**በላ: without eating." }
      ] },
      { kind: "gap", min: 1.8, id: "c6-g5-gap", title: "Shifin's Monday", prompt: "Finish the story. The English shows the person and the verb.", speaker: "ሽፍን", text: "ጠዋት ወደ ሥራ ___ ማርታን አየሁ። ከሰዓት በኋላ አበበ ___ ቡና ጠጣን። ወደ ቤት ___ ዝናብ መጣ። ዝናብ ___ እቤት እቆያለሁ።", answer: ["ስሄድ", "ሲመጣ", "ስንሄድ", "ሲዘንብ"], extra: ["ስበላ", "ከዘነበ"],
        cue: ["when I go", "when he comes", "when we go", "when it rains"], why: ["I: **ስ**.", "Abebe is he: **ሲ**.", "We: **ስን**.", "Each time it rains: **ሲዘንብ**."], extraWhy: "Check the person, and “when” against “if”.",
        en: "In the morning, when I was going to work, I saw Martha. In the afternoon, when Abebe came, we drank coffee. When we were going home the rain came. When it rains I stay at home." },
      { kind: "build", min: 1.6, id: "c6-g5-build", title: "What happened on the way?", prompt: "Something was going on when something else happened.", names: ["where", "when … going", "what happened"], cols: [["ወደ ሥራ", "ወደ ቤት", "ወደ ገበያ"], ["ስሄድ", "ሲሄድ", "ስንሄድ"], ["ማርታን አየሁ", "ዝናብ መጣ", "ሰብለ ደወለች"]], asks: [
        { q: "When I was going to work, I saw Martha.", a: [0, 0, 0] }, { q: "When we were going home, the rain came.", a: [1, 2, 1] }, { q: "When he was going to the market, Seble called.", a: [2, 1, 2] }], why: "The long action first, then what happened." },
      { kind: "items", min: 1.2, title: "Now without choices", items: [
        { id: "c6-g5-t1", type: "type", q: "**When I was going** to work I saw Martha.", line: "ወደ ሥራ ___ ማርታን አየሁ።", answer: "ስሄድ", tr: ["sihied", "sihed", "shied"], hints: ["One letter in front of the bare verb **ሄድ**. Which one is “when I”?", "Closer look: **ስ _ _**."], why: "**[ስ]**ሄድ." },
        { id: "c6-g5-t2", type: "type", q: "**When it rains** I stay at home.", line: "ዝናብ ___ እቤት እቆያለሁ።", answer: "ሲዘንብ", tr: ["sizenib", "sizenb", "sizenbe"], hints: ["Rain counts as **he**. The bare verb is **ዘንብ**.", "Closer look: **ሲ _ _ _**."], why: "**[ሲ]**ዘንብ." }
      ] }
    ] },
    { what: "Tell the story from pictures, then one day of your own.", steps: [
      { kind: "aloud", min: 1.8, id: "c6-g5-pics", title: "Tell the story", prompt: "You are Shifin, looking back. Join the two things with “when”, aloud. Then look.", items: [
        { pic: "say-coffee", q: "Abebe came. We drank coffee.", model: "አበበ ሲመጣ ቡና ጠጣን።", modelEn: "When Abebe came we drank coffee." },
        { pic: "say-martha", q: "I was going to Merkato. I saw Martha.", model: "ወደ መርካቶ ስሄድ ማርታን አየሁ።", modelEn: "When I was going to Merkato I saw Martha." },
        { pic: "say-people", q: "We went to the street. There were many people.", model: "ወደ ጎዳና ስንሄድ ብዙ ሕዝብ ነበር።", modelEn: "When we went out into the street there were many people." }
      ] },
      { kind: "frame", min: 1.6, id: "c6-g5-mine", title: "About you", prompt: "Finish each one so it is true.", record: true, model: { am: "ቡና **ስጠጣ** ራዲዮ አዳምጣለሁ። ዝናብ **ሲዘንብ** እቤት እቆያለሁ።", en: "When I drink coffee I listen to the radio. When it rains I stay at home." }, lines: [
        { parts: ["ቡና ስጠጣ ", { hint: "what?", own: true, chips: [["ራዲዮ አዳምጣለሁ", "I listen to the radio"], ["መጽሐፍ አነባለሁ", "I read a book"], ["ደስ ይለኛል", "I am happy"]] }, "።"], en: "When I drink coffee …", drop: true },
        { parts: ["ዝናብ ሲዘንብ ", { hint: "what?", own: true, chips: [["እቤት እቆያለሁ", "I stay at home"], ["እረፍት አደርጋለሁ", "I rest"], ["አማርኛ አጠናለሁ", "I study Amharic"]] }, "።"], en: "When it rains …" }] },
      { kind: "write", min: 3, id: "c6-g5-write", title: "One day", prompt: "Tell what happened to you one day. Say where you were going, what happened, and how it ended.", plan: ["**The day.** አንድ ቀን …", "**What was going on.** Use **ስ**: ወደ … ስሄድ", "**What happened.** Use the plain past: አየሁ, ገዛሁ, መጣ", "**The end.** How was the day? ጥሩ ቀን ነበር።"],
        model: { am: "አንድ ቀን ወደ መርካቶ **ስሄድ** ማርታን አየሁ።\nቡና ጠጣን።\nወደ ቤት **ስንሄድ** ዝናብ መጣ።\nጥሩ ቀን ነበር።", en: "One day when I was going to Merkato I saw Martha. We drank coffee. When we were going home the rain came. It was a good day." },
        links: [["አንድ ቀን", "one day"], ["ከዚያ", "then"], ["ግን", "but"], ["ስለዚህ", "so"]], checklist: ["At least one “when” with ስ.", "At least two things that happened, in the plain past.", "A last sentence that ends the story."] }
    ] }
  ]);

  const grammar = { id: "grammar", tag: "pattern", title: "Grammar", am: "ሰዋስው", what: "Five points. Each one is explained, practiced, and then used to say something of your own.", contents: "I will · I won't · If, because, that · What I used to do · When and while", groups: [g1, g2, g3, g4, g5] };

  // =====================================================================  4. PUTTING IT TOGETHER
  const together = {
    id: "together", tag: "make", title: "Putting it together", am: "ማጠቃለያ",
    what: "Use the whole lesson: plan a trip and talk about it, write a letter, then review.",
    contents: "Speaking · Writing · Review",
    groups: [{ units: [
      { id: "speaking", title: "Speaking: plan a trip", what: "Choose a trip, talk it over with Martha, then present it.",
        steps: [
          { kind: "frame", min: 2, id: "c6-t-plan", title: "First, make your plan", prompt: "Choose the trip you want. You will use it in the conversation.", model: { am: "በሚቀጥለው ሳምንት ወደ ላንጋኖ እሄዳለሁ። በመኪና እሄዳለሁ። እዚያ መጽሐፍ አነባለሁ። ከዘነበ እቤት እቆያለሁ።", en: "Next week I will go to Langano. I will go by car. There I will read a book. If it rains I will stay at home." }, lines: [
            { parts: [{ hint: "when?", own: true, chips: [["በሚቀጥለው ሳምንት", "next week"], ["ከነገ ወዲያ", "the day after tomorrow"], ["ከሁለት ወር በኋላ", "in two months"]] }, " ወደ ", { hint: "where?", own: true, chips: [["ላንጋኖ", "Langano"], ["ላሊበላ", "Lalibela"], ["ጅማ", "Jimma"], ["ድሬዳዋ", "Dire Dawa"]] }, " እሄዳለሁ።"], en: "When, and where?" },
            { parts: [{ hint: "how?", own: true, chips: [["በመኪና", "by car"], ["በአውሮፕላን", "by plane"]] }, " እሄዳለሁ።"], en: "I will go by …" },
            { parts: ["እዚያ ", { hint: "what?", own: true, chips: [["ብዙ ፎቶ አነሣለሁ", "I will take many photographs"], ["መጽሐፍ አነባለሁ", "I will read a book"], ["እዋኛለሁ", "I will swim"], ["እረፍት አደርጋለሁ", "I will rest"]] }, "።"], en: "There I will …" },
            { parts: ["ከዘነበ ", { hint: "what?", own: true, chips: [["እቤት እቆያለሁ", "I will stay at home"], ["ራዲዮ አዳምጣለሁ", "I will listen to the radio"], ["አልሄድም", "I won't go"]] }, "።"], en: "If it rains …" }] },
          { kind: "task", min: 3, title: "Talk it over with Martha", item: { id: "c6-t-role", type: "rolePlay", prompt: "Martha wants to hear about your trip. Choose or type your answers. Say each one aloud first.", partnerName: "ማርታ", meName: "ሽፍን", start: "a", nodes: {
            a: { partner: "ሰላም ሽፍን! ከጥምቀት በኋላ ምን ታደርጊያለሽ?", partnerEn: "Hello Shifin! What will you do after Timket?", choices: [{ text: "ወደ ላንጋኖ እሄዳለሁ። ትመጫለሽ?", en: "I will go to Langano. Will you come?", next: "b" }, { text: "ወደ ጅማ እሄዳለሁ። ትመጫለሽ?", en: "I will go to Jimma. Will you come?", next: "b" }, { text: "ወደ ላሊበላ እሄዳለሁ። ትመጫለሽ?", en: "I will go to Lalibela. Will you come?", next: "b" }] },
            b: { partner: "በጣም ጥሩ! መቼ እንሄዳለን?", partnerEn: "Very good! When shall we go?", typed: true, model: "በሚቀጥለው ሳምንት እንሄዳለን።", next: "c" },
            c: { partner: "በምን እንሄዳለን?", partnerEn: "How will we go?", typed: true, model: "በመኪና እንሄዳለን።", next: "d" },
            d: { partner: "እዚያ ምን ታደርጊያለሽ?", partnerEn: "What will you do there?", typed: true, model: "ብዙ ፎቶ አነሣለሁ፤ መጽሐፍ አነባለሁ።", next: "e" },
            e: { partner: "ከዘነበ ምን እናደርጋለን?", partnerEn: "What will we do if it rains?", typed: true, model: "ከዘነበ እቤት እንቆያለን።", next: "f" },
            f: { partner: "ምን ታመጫለሽ?", partnerEn: "What will you bring?", choices: [{ text: "ውኃ እና ምግብ አመጣለሁ።", en: "I will bring water and food.", next: "g" }, { text: "ቡና አመጣለሁ። አንቺስ?", en: "I will bring coffee. And you?", next: "g" }] },
            g: { partner: "ጥሩ፤ እኔ ጀበናዬን አመጣለሁ። እንገናኛለን!", partnerEn: "Good, I will bring my jebena. See you!", end: true, note: "Try it again with another trip." }
          } } },
          { kind: "write", min: 3, id: "c6-t-speak", title: "Present your trip", prompt: "Put the whole trip together in six or more sentences. Save it, record yourself, and listen. Then try once without reading.", rows: 7, modelAfter: true,
            plan: ["**Open:** when and where", "**The way:** how, and who comes with you", "**There:** two or three things you will do", "**Not this time:** one thing you won't do", "**Rain:** what you will do if it rains", "**Close:** say you are glad, or invite them"],
            links: [["ከዚያ", "then"], ["ግን", "but"], ["ስለዚህ", "so"], ["ምክንያቱም", "because"], ["ካልዘነበ", "if it doesn't rain"], ["ከዘነበ", "if it rains"]],
            model: { am: "በሚቀጥለው ሳምንት ወደ ላንጋኖ እሄዳለሁ።\nበመኪና እንሄዳለን፤ ማርታም ትመጣለች።\nእዚያ እዋኛለሁ፤ ብዙ ፎቶ አነሣለሁ።\nወደ ላሊበላ ግን ዘንድሮ አልሄድም።\nከዘነበ እቤት እንቆያለን።\nትመጫለሽ? ከመጣሽ ደስ ይለኛል።", en: "Next week I will go to Langano. We will go by car, and Martha is coming too. There I will swim and take many photographs. But I won't go to Lalibela this year. If it rains we will stay at home. Will you come? If you come I will be glad." },
            checklist: ["When, where and how.", "At least one thing you won't do.", "One “if”.", "I could say it without reading every word."] }
        ] },
      { id: "writing", title: "Writing: a letter", what: "Now and before: a letter to a friend, from a plan.",
        steps: [
          { kind: "write", min: 8, id: "c6-t-letter", title: "A letter to a friend", prompt: "Write to a friend about your life now, how it used to be, and what you will do at the next holiday. Eight to ten sentences.", rows: 10, modelAfter: true,
            plan: ["**Greeting.** ሰላም …!", "**Now.** What you do every day, most of the time and now and then.", "**Before.** One thing you used to do, with **ነበር**.", "**One day.** Something that happened: **ስ…** and the plain past.", "**The holiday.** What you will do, and what you won't.", "**Invite.** If you come, if it doesn't rain…", "**Closing.** አመሰግናለሁ።"],
            links: FREQ.concat([["አምና", "last year"], ["አንድ ቀን", "one day"], ["በሚቀጥለው ሳምንት", "next week"], ["ግን", "but"], ["ስለዚህ", "so"], ["ምክንያቱም", "because"]]),
            model: { am: "ሰላም ማርታ!\nበየቀኑ አማርኛ አጠናለሁ። ብዙውን ጊዜ ምሳ እቤት እበላለሁ።\nአምና በየቀኑ እሮጥ ነበር፤ አሁን አልሮጥም።\nአንድ ቀን ወደ መርካቶ ስሄድ አበበን አየሁ። ቡና ጠጣን።\nበሚቀጥለው ሳምንት ጥምቀት ነው። ያበሻ ልብስ እለብሳለሁ፤ ግን ወደ ላሊበላ አልሄድም፤ ምክንያቱም ሩቅ ነው።\nትመጫለሽ? ከመጣሽ በጣም ደስ ይለኛል።\nአመሰግናለሁ።", en: "Hello Martha! Every day I study Amharic. Most of the time I eat lunch at home. Last year I used to run every day; now I don't run. One day when I was going to Merkato I saw Abebe. We drank coffee. Next week is Timket. I will wear traditional dress, but I won't go to Lalibela, because it is far. Will you come? If you come I will be very glad. Thank you." },
            checklist: ["A greeting and a closing.", "One habit from before, with ነበር.", "One thing that happened once.", "One thing you will do and one you won't.", "One “if”.", "Every sentence ends with ።"] }
        ] },
      { id: "review", title: "Review", what: "The words you need most, what you can do now, and the full word list.",
        steps: [
          { kind: "recall", min: 3, title: "Ten words", count: 10 },
          { kind: "cando", min: 1.5, title: "What can you do now?" },
          { kind: "list", min: 1.5, title: "All the words" }
        ] }
    ] }]
  };

  window.CHAPTERS.push({
    lessonId: "lesson06", title: "Holidays and plans", finalGoal: "Talk about what you do, what you will do and what you used to do, and invite a friend on a trip.",
    // Short meanings for questions, where the full one gives the answer away.
    short: { "ታቦት": "the sacred object the priests carry", "ጥምቀት": "the January feast by the water", "ብዙውን ጊዜ": "most of the time", "አብዛኛውን ጊዜ": "usually" },
    // Forms used here that are not in the lesson's own lists. Letters and endings shown on their own come first.
    parts: ["ዳለሁ", "ዳለን", "ዳለህ", "ጃለሽ", "ለሁ", "ለን", "ለች", "ለሽ", "አን", "አት", "አይ", "ስት", "ዘንብ", "ሄድ", "ኖር", "አሁን"],
    sections: [vocabulary, story, grammar, together]
  });
})();
