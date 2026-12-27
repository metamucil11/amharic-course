/* The picture stories: one small picture for every line, so you see how a conversation goes: who speaks, how they feel, what they mean.
   panels.js draws them; stories.js says what is in them.

   Panels.story("lesson01", [ one text for each line of the story ]);   Panels.talk("name", "@place who", { node: "what the partner does" });
   One text = parts with ";" between them:
     @cafe~table+cup+cup s m    the place, what stands in front (~), what lies on it (+), and who is there from left to right (letters: see WHO)
     @home/street s m           a telephone call: two places
     m happy wave               a person, the mood, the gesture; also  give:book  (holding something) and  >s  (to whom).  A "!" after the gesture keeps it.
     s !? | s !heart            a sign beside the head: ? ! ... heart zzz note
     *plane | *-sugar | *'2:30  a bubble with a thing, a thing that is not there (crossed out), or a short text;  *plane@s  whose thought it is
     ^suitcase:120              a thing on the ground, at that place from the left (^^ = in front of the people);  s=fest  s=-  dressed up / as usual
   Moods stay until they change; gestures last one line.  The speaker of the line is drawn talking, and the others look at the speaker. */
(function (root) {
  "use strict";
  const A = root.Art, S = root.Scenes, { mix, dark, light, lin, rad, clip, p, ln, el, rc, at, soft, tibeb, person, O, Oe, INK, ITEMS, MOODS, GEST } = A, { T, N, P, sh, each, floor, wall, txt } = root.Pic, W = 800, H = 480;

  // ---------- Who ----------
  A.CAST["አለሙ"] = { skin: "#8a5a3c", hair: "short", hc: "#241a18", top: "#a8602c", neck: "shirt", beard: "#2b201d" };
  A.CAST["ሰብለ"] = { skin: "#855133", hair: "long", hc: "#1c1415", top: "#8a4f9e", neck: "v", f: 1, ear: "#e8c04a" };
  A.CAST["ሠራተኛ"] = { skin: "#7a4a2c", hair: "short", hc: "#1f1716", top: "#7b8f3a", neck: "shirt", mus: "#241a18" };
  A.CAST["ፋርማሲስት"] = { skin: "#8d5a3a", hair: "bun", hc: "#231a18", top: "#3f7a96", neck: "coat", f: 1, glasses: 1 };
  A.CAST["አዝማሪው"] = { skin: "#6f4229", hair: "short", hc: "#1b1213", top: "#f6f0e2", neck: "habesha", mus: "#1b1213" };
  A.CAST["ታዳሚ"] = { skin: "#8a583a", hair: "bald", hc: "#c9c4bc", top: "#5a4a68", neck: "jacket", old: 2, mus: "#c9c4bc" };
  A.CAST["ቄስ"] = { skin: "#6c4128", hair: "turban", hc: "#fff", top: "#f6f0e2", neck: "habesha", old: 2, beard: "#c9c4bc" };
  A.CAST["ሙሽራ"] = Object.assign({}, A.CAST["ሰብለ"], { hair: "netela", hc: "#1c1415", top: "#f3ede0", neck: "habesha" });
  A.CAST["ሕመምተኛ"] = { skin: "#7a4a2c", hair: "bald", hc: "#c9c4bc", top: "#a9c4d9", neck: "round", old: 2 };
  A.CAST["እናት"] = { skin: "#855133", hair: "lowbun", hc: "#6b625d", top: "#a8602c", neck: "v", f: 1, old: 1, ear: "#e8c04a" };
  const WHO = { 1: "እናት", s: "ሽፍን", m: "ማርታ", a: "አበበ", b: "ሰብለ", g: "ጌታቸው", w: "ሠራተኛ", p: "ፋርማሲስት", z: "አዝማሪው", o: "ታዳሚ", q: "ቄስ", u: "ሙሽራ", l: "አለሙ", v: "ቤዛ", e: "እማማ ወርቅነሽ", r: "ራሔል", d: "ዳዊት", n: "ናታን", i: "ሊያ", h: "ሄለን", c: "ዶክተር ሰብለ", y: "ዶክተር ዮናስ", t: "ትዕግሥት", k: "አቶ በቀለ", j: "አቶ አለሙ", x: "ወይዘሮ አልማዝ", f: "ሕመምተኛ" };
  const EN = { 1: "Martha's mother", s: "Shifin", m: "Martha", a: "Abebe", b: "Seble", g: "Getachew", w: "the worker", p: "the pharmacist", z: "the azmari", o: "an old man", q: "a priest", u: "the bride", l: "Alemu", v: "Beza", e: "Emama Workinesh", r: "Rahel", d: "Dawit", n: "Nathan", i: "Lia", h: "Helen", c: "Dr. Seble", y: "Dr. Yonas", t: "Tigist", k: "Ato Bekele", j: "Ato Alemu", x: "Weyzero Almaz", f: "the patient" };
  const ALT = { calm: "calm", happy: "happy", laugh: "laughing", warm: "very pleased", ask: "curious", wow: "surprised", worry: "worried", sad: "sad", sorry: "sorry", cry: "crying", scared: "frightened", tired: "tired", ill: "ill", pain: "in pain", firm: "firm", angry: "angry", think: "thinking", doubt: "doubtful", proud: "proud", shy: "shy", serious: "serious", gentle: "gentle", listen: "listening", sleep: "asleep", read: "reading" };
  const DRESS = { fest: { neck: "habesha", top: "#f8f3e6" }, coat: { neck: "coat" }, home: { neck: "shirt", top: "#7d8a9a", tie: 0 }, night: { neck: "round", top: "#a9c4d9" }, scrubs: { neck: "scrubs", top: "#4f8f86" }, groom: { neck: "suit", top: "#2b2730", tie: "#e3b23c", hair: "short" } };

  // ---------- What a hand can hold (origin: the fist) ----------
  const pen = c => ln("M-4,10 L10,-26", INK, 9) + ln("M-4,10 L10,-26", c || "#33688f", 5);
  Object.assign(ITEMS, {
    phone: () => rc(-11, -24, 22, 42, "#26323c", 5, `stroke="${INK}" stroke-width="3"`) + rc(-7, -19, 14, 30, "#9fd3ea", 2), pen: () => pen(), cup: () => at(0, 0, 1.25, T.cup(0, 0, 1)),
    book: () => at(0, 0, 1, O("M-26,-34 H26 V30 H-26Z", "#2f7a6d") + rc(-16, -24, 32, 14, "#f3dfb0", 2)), paper: () => O("M-26,-38 H26 V34 H-26Z", "#fffaf0", 3.4) + ln("M-16,-24 H16 M-16,-12 H12 M-16,0 H16 M-16,12 H8", "#8b8590", 3),
    news: () => at(0, 4, 1, O("M-48,-44 Q-24,-50 0,-42 Q24,-50 48,-44 V34 Q24,28 0,36 Q-24,28 -48,34Z", "#f7f1e2", 3.4) + ln("M0,-42 V36", INK, 2.4) + rc(-40, -36, 32, 9, "#2b2730") + ln("M-40,-18 H-8 M-40,-6 H-12 M-40,6 H-8 M-40,18 H-16 M10,6 H40 M10,18 H34", "#8b8590", 3) + rc(10, -36, 30, 30, "#9aa88c")),
    open: () => at(0, 6, .62, T.bookbig(0, 0, 1)), photo: () => O("M-24,-32 H24 V28 H-24Z", "#fff", 3.4) + rc(-17, -25, 34, 36, "#d9c7a0") + el(0, -11, 8, 9, "#80502f") + p("M-15,11 Q0,-6 15,11Z", "#5b7a52"),
    camera: () => rc(-26, -18, 52, 36, "#3a4450", 6, `stroke="${INK}" stroke-width="3.4"`) + rc(-10, -26, 20, 10, "#3a4450", 2) + Oe(0, 0, 12, 12, "#9fd3ea", 3.4), gift: () => at(0, -6, 1, O("M-24,-16 H24 V22 H-24Z", "#c4513f") + rc(-5, -16, 10, 38, "#e3b23c") + ln("M0,-16 q-18,-18 -14,2 M0,-16 q18,-18 14,2", "#e3b23c", 5)),
    water: () => O("M-13,-24 L-10,20 H10 L13,-24Z", "#bfe4f2", 3.4) + p("M-11,-10 L-9,18 H9 L11,-10Z", "#6db7d6"), jebena: () => at(0, 4, .78, T.jebena(0, 0, 1)), bag: () => at(0, 22, .62, T.bag(0, 0, 1, "#7a4f94")), money: () => at(0, 0, 1, O("M-28,-14 H28 V14 H-28Z", "#7fb08a", 3.4) + el(0, 0, 9, 9, "#d9eadb") + ln("M-20,-7 v14 M20,-7 v14", "#4d7a58", 3)),
    gursha: () => Oe(0, 0, 17, 13, "#d8bd93") + ln("M-9,-2 q8,6 17,0", "#8f3a20", 4), key: () => Oe(-8, 0, 10, 10, "none") + ln("M2,0 H26 M18,0 V8 M25,0 V8", INK, 8) + ln("M2,0 H26 M18,0 V8 M25,0 V8 M-18,0 a10,10 0 1 0 20,0 a10,10 0 1 0 -20,0", "#e3b23c", 4), pills: () => at(0, 0, .95, T.pills(0, 0, 1)),
    bowl: () => at(0, 0, 1, O("M-30,-8 C-28,20 -14,24 0,24 C14,24 28,20 30,-8Z", "#4a86b8") + Oe(0, -8, 30, 8, "#e0983c", 3.4) + ln("M-8,-22 q-5,-8 0,-16 M8,-22 q5,-8 0,-16", "#fff", 4)), syrup: () => O("M-12,-14 H12 V26 H-12Z", "#a8432c", 3.4) + rc(-7, -28, 14, 14, "#fff", 2, `stroke="${INK}" stroke-width="3"`) + rc(-12, -4, 24, 16, "#fffaf0"), thermo: () => ln("M-14,14 L16,-16", INK, 12) + ln("M-14,14 L16,-16", "#fff", 7) + ln("M-14,14 L2,-2", "#d8372f", 4),
    mic: () => ln("M0,24 V0", INK, 13) + ln("M0,24 V0", "#4a5a66", 7) + Oe(0, -12, 12, 14, "#8b969c"), masenqo: () => at(-6, 40, .92, T.masenqo(0, 0, 1, -10)), dress: () => at(0, 4, 1, O("M-14,-34 L-34,-14 L-24,-4 L-18,-10 L-24,40 H24 L18,-10 L24,-4 L34,-14 L14,-34 Q0,-24 -14,-34Z", "#fbf8f0", 3.4) + rc(-4, -26, 8, 64, "#2f7a4a") + ln("M0,-26 V38", "#e3b23c", 3)),
    injera: () => at(0, 0, 1, O("M-40,-6 H40 Q34,12 0,12 Q-34,12 -40,-6Z", "#d5dce0", 3.4) + Oe(0, -7, 38, 9, "#cbb391", 3) + el(-10, -8, 10, 4, "#8f2f17") + el(12, -7, 9, 4, "#7a9a3c")), chart: () => O("M-26,-36 H26 V34 H-26Z", "#b9824e", 3.4) + rc(-20, -28, 40, 56, "#fffaf0") + rc(-9, -41, 18, 10, "#8b969c", 2) + ln("M-13,-16 H13 M-13,-4 H8 M-13,8 H13", "#8b8590", 3), rx: () => O("M-22,-30 H22 V28 H-22Z", "#fffaf0", 3.4) + txt(-4, 2, 26, "℞", "#33688f") + ln("M-12,14 H12", "#8b8590", 3),
    cuff: () => rc(-24, -14, 48, 26, "#33588f", 5, `stroke="${INK}" stroke-width="3.4"`) + ln("M24,0 q20,6 14,26", INK, 4) + Oe(38, 30, 10, 10, "#fff", 3), bandage: () => Oe(0, 0, 18, 18, "#fbf8f0") + Oe(0, 0, 6, 6, "#d9d2c2", 3) + ln("M16,8 H38", INK, 14) + ln("M14,8 H37", "#fbf8f0", 8), shawl: () => O("M-30,-14 Q0,-24 30,-14 L34,28 Q0,18 -34,28Z", "#fbf8f0", 3.4) + ln("M-32,20 Q0,10 32,20", "#2f7a4a", 5), candle: () => at(0, 0, 1, rc(-5, -30, 10, 40, "#fbf3d8", 2, `stroke="${INK}" stroke-width="3"`) + p("M0,-52 q10,12 0,20 q-10,-8 0,-20Z", "#ffb02e")), letter: () => O("M-30,-20 H30 V20 H-30Z", "#fffaf0", 3.4) + ln("M-30,-20 L0,4 L30,-20", INK, 3), needle: () => ln("M-18,0 H14", INK, 14) + ln("M-18,0 H14", "#dff0f6", 8) + ln("M14,0 H34", "#8b969c", 3) + ln("M-26,-6 V6 M-26,0 H-18", INK, 4), gloves: () => at(0, 0, 1, O("M-16,24 V-4 Q-18,-26 -10,-26 Q-4,-28 -4,-10 Q-2,-30 4,-28 Q10,-28 8,-8 Q12,-22 17,-18 Q20,-12 14,2 V24Z", "#7fc0d6", 3.4)),
    hoe: () => ln("M0,110 V-96", INK, 13) + ln("M0,110 V-96", "#a8713f", 7) + O("M0,-92 Q-34,-102 -50,-72 Q-26,-82 0,-78Z", "#8b969c", 3.4), stick: () => ln("M0,120 V-14 Q0,-34 18,-30", INK, 14) + ln("M0,120 V-14 Q0,-34 18,-30", "#8a5a34", 8), staff: () => ln("M0,120 V-60", INK, 13) + ln("M0,120 V-60", "#d9a62e", 7) + Oe(0, -68, 13, 13, "#f0c44a"), cross: () => at(0, -34, .9, T.cross(0, 0, 1, "#b8862e")), foam: () => each(9, i => el(-26 + i * 6.5, 2 + i % 3 * 9 - 8, 10, 10, "#fff", 'stroke="#8fcbe4" stroke-width="2"')),
    flowers: () => ln("M0,34 L-14,-4 M0,34 L0,-10 M0,34 L14,-4", "#4f8a45", 5) + [[-18, -8, "#e8577a"], [0, -18, "#fff"], [18, -8, "#f0c44a"], [-9, 4, "#f0c44a"], [10, 4, "#e8577a"]].map(q => Oe(q[0], q[1], 11, 11, q[2], 3)).join(""),
    glasses: () => Oe(-14, 0, 12, 11, "#dff0f6") + Oe(14, 0, 12, 11, "#dff0f6") + ln("M-2,0 H2", INK, 4), ticket: () => O("M-28,-15 H28 V15 H-28Z", "#f3c86a", 3.4) + ln("M10,-15 V15", INK, 2.4), dog: () => at(0, 0, .95, dogPup()), greydog: () => at(0, 0, .95, dogPup("#8a8078", 1)), umbrella: () => at(0, 20, .7, T.umbrella(0, 0, 1, "#c4513f")), thorn: () => p("M-4,14 L4,14 L10,-26Z", "#6b4a2e", `stroke="${INK}" stroke-width="3"`), oxygen: () => rc(-12, -28, 24, 58, "#4f9a94", 9, `stroke="${INK}" stroke-width="3.4"`) + rc(-6, -38, 12, 10, "#8b969c", 2), shoes: () => O("M-30,8 V-14 H-10 Q0,2 22,2 Q34,4 32,14 H-30Z", "#7d4a2c", 3.4)
  });
  function dogPup(c, sad) { c = c || "#c98d4e"; return O("M-46,30 Q-52,-6 -10,-6 Q38,-8 44,30Z", c) + O("M20,-8 C10,-44 62,-46 62,-14 Q74,-12 72,-2 Q66,10 48,8 Q28,8 20,-8Z", c) + O("M22,-26 Q8,-26 10,2 Q22,4 28,-14Z", dark(c, .3)) + el(46, -16, 3.4, sad ? 1.6 : 4.4, INK) + el(71, -7, 4.6, 3.8, INK) + ln("M58,2 q-6,3 -10,0", INK, 3) + ln("M-44,20 q-18,-4 -16,-22", INK, 11) + ln("M-44,20 q-18,-4 -16,-22", c, 5); }

  // ---------- Things for the bubbles. Anything else is looked up among the word pictures ("w-…"), 300 x 220 ----------
  const X = (f, k) => () => at(0, 0, k || 1, f()), it = (k, z) => X(() => ITEMS[k](), z || 1.5);
  const face = (name, mood) => `<g ${clip("M-70,-54 H70 V40 Q0,66 -70,40Z")}>` + at(0, 0, .74, person(name, { x: -4, y: 62, s: 1, mood: mood || "calm" })) + "</g>";
  const ICON = {
    plane: X(() => T.plane(0, 0, .52, -10)), suitcase: X(() => T.suitcase(0, 50, .5)), taxi: X(() => T.taxi(0, 6, .42)), bus: X(() => at(-66, -26, .36, T.bus(0, 0, 1, 1))), car: X(() => T.car(0, 6, .36)), coffee: X(() => T.cup(0, 12, 2.2)), jebena: X(() => T.jebena(-4, 10, 1.05)), clock: X(() => at(0, 0, 1.7, T.clock(0, 0, 3, 0))), book: it("book", 1.3), books: X(() => at(-42, 32, 1.05, T.books(0, 0, 7))), phone: it("phone", 1.7), bag: X(() => T.bag(0, 10, .72, "#7a4f94")),
    tree: X(() => T.tree(0, 52, .38)), injera: X(() => T.injera(0, 6, .52)), music: X(() => T.note(-14, 24, 1.3, "#c4513f") + T.note(28, 34, .8, "#33688f")), news: it("news", 1.15), radio: X(() => T.radio(0, 14, .62)), water: it("water", 1.9), pills: it("pills", 1.6), gift: it("gift", 1.7), dress: it("dress", 1.35), money: it("money", 1.6), photo: it("photo", 1.5), key: it("key", 1.7), camera: it("camera", 1.5), umbrella: X(() => T.umbrella(0, 60, .7, "#c4513f")), candle: it("candle", 1.4), letter: it("letter", 1.6), glasses: it("glasses", 1.8), ticket: it("ticket", 1.6), needle: it("needle", 1.6), paper: it("paper", 1.3), chart: it("chart", 1.3), dog: X(() => dogPup(), 1), rx: it("rx", 1.6), masenqo: X(() => T.masenqo(0, 8, .4, -12)), drum: X(() => T.drum(0, 4, .8)), syrup: it("syrup", 1.7), pen: it("pen", 2), shoes: it("shoes", 1.6), bandage: it("bandage", 1.7), soup: it("bowl", 1.4), shawl: it("shawl", 1.5), oxygen: it("oxygen", 1.4), thermo: it("thermo", 2),
    gloves: it("gloves", 1.6), mask: X(() => ln("M-34,-12 H-52 M34,-12 H52", INK, 4) + O("M-36,-16 Q0,-30 36,-16 V8 Q0,38 -36,8Z", "#9fd3ea") + ln("M-28,-4 Q0,-12 28,-4 M-26,8 Q0,2 26,8", "#4f93b0", 3)), week: X(() => O("M-42,-32 H42 V40 H-42Z", "#fff") + rc(-42, -32, 84, 18, "#c4513f") + ln("M-22,-40 V-24 M22,-40 V-24", INK, 6) + each(10, i => rc(-34 + i % 5 * 15, -6 + Math.floor(i / 5) * 21, 9, 13, i === 2 ? "#e3b23c" : "#c7d3da", 2))),
    house: X(() => O("M-52,-6 L0,-48 L52,-6Z", "#a8443c") + O("M-40,-6 H40 V44 H-40Z", "#f3dfb0") + rc(-10, 12, 20, 32, "#6b4327") + rc(-32, 6, 16, 16, "#8fc9e6") + rc(17, 6, 16, 16, "#8fc9e6")), church: X(() => O("M-46,-4 L0,-38 L46,-4Z", "#6b7a9a") + O("M-36,-4 H36 V42 H-36Z", "#ead6ae") + T.cross(0, -50, .5, "#c9992e") + rc(-8, 14, 16, 28, "#6b4327")), clinic: X(() => O("M-46,-24 H46 V42 H-46Z", "#f4f8f8") + rc(-46, -30, 92, 12, "#4f9a94") + rc(-7, -8, 14, 34, "#d8372f") + rc(-17, 2, 34, 14, "#d8372f")), hospital: () => ICON.clinic(), school: X(() => O("M-52,-14 L-40,-34 H40 L52,-14Z", "#8a5a48") + O("M-46,-14 H46 V40 H-46Z", "#e3c48c") + rc(-9, 8, 18, 32, "#6b4327") + [-38, -22, 20].map(x => rc(x, -2, 12, 14, "#7fb0c6")).join("") + ln("M0,-34 V-58", INK, 3) + p("M0,-58 h22 v12 h-22Z", "#2f7a4a")),
    market: X(() => O("M-52,-34 H52 L58,-8 H-58Z", "#2f7a6d") + [-34, 0, 34].map(x => p(`M${x - 8},-34 h16 l2,26 h-20Z`, "#fff")).join("") + ln("M-48,-8 V42 M48,-8 V42", INK, 5) + O("M-48,14 H48 V42 H-48Z", "#a8703c") + [-32, -10, 12, 34].map((x, i) => Oe(x, 10, 11, 10, ["#c4372f", "#e3a12c", "#5f9a4a", "#d9772e"][i], 3)).join("")), shop: () => ICON.market(),
    mountain: X(() => O("M-60,42 L-16,-40 L10,2 L26,-18 L62,42Z", "#6f8a96") + p("M-16,-40 L-28,-17 L-16,-23 L-5,-15Z", "#fff")), sun: X(() => each(8, i => { const a = i * .785; return ln(`M${Math.cos(a) * 34},${Math.sin(a) * 34} L${Math.cos(a) * 50},${Math.sin(a) * 50}`, "#e39a1c", 7); }) + Oe(0, 0, 26, 26, "#ffcf4a")), moon: X(() => O("M8,-42 a44,44 0 1 0 34,62 a36,36 0 0 1 -34,-62Z", "#f6d977")), rain: X(() => O("M-40,4 q-16,-28 14,-32 q10,-26 36,-12 q32,-2 28,26 q14,14 -4,20 H-34Z", "#c7d3da") + ln("M-24,18 l-6,18 M0,18 l-6,18 M24,18 l-6,18", "#3d86ad", 6)), cold: X(() => ln("M0,-44 V44 M-38,-22 L38,22 M-38,22 L38,-22 M-10,-36 L0,-26 L10,-36 M-10,36 L0,26 L10,36", "#3d86ad", 6)),
    lake: X(() => p("M-62,-4 Q-20,-34 20,-12 Q44,-24 62,-6 V44 H-62Z", "#8db060") + el(0, 26, 58, 20, "#6db7d6") + ln("M-30,22 q8,-6 16,0 t16,0 M-6,34 q8,-6 16,0 t16,0", "#fff", 3)), wedding: X(() => Oe(-14, 6, 24, 24, "none", 11) + Oe(16, 6, 24, 24, "none", 11) + el(-14, 6, 24, 24, "none", 'stroke="#e3b23c" stroke-width="6"') + el(16, 6, 24, 24, "none", 'stroke="#e3b23c" stroke-width="6"') + p("M-14,-34 l10,-8 h-20Z", "#9fd3ea")), ring: () => ICON.wedding(), heart: X(() => O("M0,34 C-54,-4 -40,-44 -14,-38 Q-2,-36 0,-22 Q2,-36 14,-38 C40,-44 54,-4 0,34Z", "#d8453c")), brokenheart: X(() => O("M0,34 C-54,-4 -40,-44 -14,-38 Q-2,-36 0,-22 Q2,-36 14,-38 C40,-44 54,-4 0,34Z", "#d8453c") + ln("M0,-22 L-8,-6 L8,6 L-2,26", "#fff", 5)),
    tabot: X(() => T.umbrella(0, 60, .8, "#7a2f6a") + O("M-22,14 H22 V44 H-22Z", "#b8862e") + tibeb("M-22,28 H22", 8)), meat: X(() => O("M-38,6 C-44,-30 10,-42 32,-20 C50,0 24,34 -8,32 C-28,32 -36,20 -38,6Z", "#c4473c") + Oe(16, -6, 11, 9, "#fbeedd", 3.4)), egg: X(() => Oe(0, 0, 28, 36, "#fdf6e6") + ln("M-8,34 l-4,18 h-9 M8,34 l4,18 h9", INK, 4)), bed: X(() => ln("M-54,-24 V40 M54,0 V40", "#6b4327", 9) + O("M-50,4 H50 V28 H-50Z", "#7fa6c8") + O("M-48,-10 H-18 V6 H-48Z", "#fff")), work: X(() => O("M-44,-18 H44 V36 H-44Z", "#7d5636") + ln("M-16,-18 V-32 H16 V-18", INK, 6) + rc(-7, 2, 14, 10, "#e3b23c")), people: X(() => at(-32, -4, .62, face("አበበ")) + at(32, -4, .62, face("ቤዛ")) + at(0, 12, .7, face("አቶ በቀለ"))), stop: X(() => O("M-18,-44 H18 L44,-18 V18 L18,44 H-18 L-44,18 V-18Z", "#d8372f") + ln("M-22,0 H22", "#fff", 11)),
    tyre: X(() => Oe(0, 0, 42, 42, "#3a3a3e") + Oe(0, 0, 20, 20, "#c7ced4") + ln("M-40,28 h26 M20,34 l12,-8", "#d8372f", 6)), bridge: X(() => ln("M-62,4 H62", INK, 11) + ln("M-62,4 H62", "#a87b54", 6) + ln("M-40,4 Q0,-52 40,4 M-20,4 V-18 M0,4 V-24 M20,4 V-18", INK, 5) + p("M-62,24 q16,-10 31,0 t31,0 t31,0 t31,0 V46 H-62Z", "#6db7d6")), stairs: X(() => O("M-50,40 V24 H-24 V6 H2 V-12 H28 V-30 H52 V40Z", "#b9a58a")), cow: X(() => N.cow ? at(-6, 8, .34, N.cow(0, 0, 1, {})) : ""), milk: X(() => O("M-22,-30 L-28,38 H28 L22,-30Z", "#dff0f6") + p("M-24,-8 L-27,36 H27 L24,-8Z", "#fff") + ln("M22,-20 q24,4 6,34", INK, 6)), blood: X(() => O("M0,-42 C30,-4 34,40 0,40 C-34,40 -30,-4 0,-42Z", "#c4252c")), door: X(() => O("M-26,-46 H26 V46 H-26Z", "#2f7a4a") + Oe(15, 2, 4, 4, "#e3b23c", 2)), ambulance: X(() => O("M-56,-26 H22 L40,-4 H54 V26 H-56Z", "#fff") + rc(-56, 6, 110, 7, "#d8372f") + rc(-24, -20, 8, 22, "#d8372f") + rc(-31, -13, 22, 8, "#d8372f") + rc(8, -34, 14, 8, "#33688f") + Oe(-30, 28, 12, 12, "#3a3a3e") + Oe(30, 28, 12, 12, "#3a3a3e")), lion: X(() => N.lion ? at(0, 6, .3, N.lion(0, 0, 1)) : ""), fox: X(() => N.fox ? at(0, 6, .4, N.fox(0, 0, 1)) : ""), tracks: X(() => each(4, i => at(-36 + i * 24, i % 2 ? -10 : 14, .5, el(0, 6, 12, 10, "#6b4a2e") + [-12, 0, 12].map(x => el(x, -10, 5, 6, "#6b4a2e")).join("")))), chair: X(() => ln("M-20,-44 V44 M-20,4 H24 M24,4 V44 M-20,-24 H-4 V4", "#7d4a2c", 10)), chicken: X(() => O("M-40,2 Q-44,34 -4,36 Q30,36 32,0 L42,-22 Q26,-44 14,-20 Q8,0 -14,-4 Q-34,-28 -40,2Z", "#c9702c") + el(26, -22, 3, 3, INK) + p("M40,-22 l14,4 l-14,5Z", "#e3b23c") + p("M18,-34 q6,-14 12,-2 q8,-8 6,6Z", "#d8372f")), lentils: it("bowl", 1.4), heartbeat: X(() => ln("M-56,0 H-26 L-14,-30 L4,32 L18,0 H56", "#d8372f", 7)), flatline: X(() => ln("M-56,0 H56", "#6b6470", 7)), paw: X(() => el(0, 16, 24, 19, "#5a3a26") + [[-26, -10], [-9, -26], [11, -26], [27, -10]].map(q => el(q[0], q[1], 9, 12, "#5a3a26")).join("")), computer: X(() => O("M-46,-38 H46 V22 H-46Z", "#3a4450") + rc(-38, -30, 76, 44, "#9fd3ea") + ln("M0,22 V38 M-20,40 H20", INK, 6)), bread: X(() => O("M-46,20 Q-54,-26 0,-26 Q54,-26 46,20Z", "#c98d4e") + ln("M-20,-14 l8,18 M2,-18 l8,20 M22,-14 l8,18", "#8a5a34", 5)), world: X(() => Oe(0, 0, 40, 40, "#6db7d6") + p("M-24,-28 q20,-10 24,8 q-10,20 -26,12Z M4,6 q22,-10 28,6 q-6,22 -20,22Z", "#6f9a4c")), sky: () => ICON.sun(), fidel: X(() => txt(-30, 12, 54, "ሀ", "#a8372a") + txt(30, 12, 54, "ለ", "#2f7a4a")), idea: X(() => Oe(0, -8, 28, 30, "#ffd95a") + rc(-11, 20, 22, 18, "#8b969c", 4)), knee: X(() => ln("M-14,-46 L6,0 L-8,46", "#80502f", 28) + el(4, 0, 10, 10, "#d8372f", 'opacity=".7"')), night: () => ICON.moon(), baby: X(() => face("ሊያ", "happy"))
  };
  Object.keys(EN).forEach(k => { ICON["face-" + k] = X(() => face(WHO[k], "calm")); });
  function icon(name, r) {
    if (name[0] === "'") { const t = name.slice(1).replace(/_/g, " "), z = t.length < 3 ? 62 : t.length < 6 ? 46 : t.length < 9 ? 33 : 25; return txt(0, z * .34, z, t, "#3a2a22"); }
    const no = name[0] === "-", k = no ? name.slice(1) : name, f = ICON[k];
    if (!f && !S.has("w-" + k)) { missing.push("icon " + k); return ""; }
    return (f ? f() : `<g ${clip(`M-66,0 a66,50 0 1 0 132,0 a66,50 0 1 0 -132,0Z`)}>` + at(-90, -66, .6, S.inner("w-" + k)) + "</g>") + (no ? ln("M-40,-36 L40,36 M40,-36 L-40,36", "#fffdf6", 15) + ln("M-40,-36 L40,36 M40,-36 L-40,36", "#d8372f", 8) : "");
  }

  // ---------- Places ----------
  const sky = (a, b) => rc(0, 0, W, H, lin([[0, a], [1, b]]));
  const PLACE = {
    airport: () => P.airport(), street: () => P.street(), evening: () => P.street({ t: "late" }), night: () => P.street({ t: "night" }), cafe: () => P.cafe(), home: () => P.homeDay(), late: () => P.sitting({ t: "late" }), homenight: () => P.sitting({ t: "night" }), kitchen: () => P.kitchen(), office: () => P.office({ t: "day", h: 10, m: 10 }), clinic: () => P.exam(), clinicnight: () => P.exam({ t: "night" }), pharmacy: () => P.pharmacy(), market: () => P.marketStalls(), gate: () => P.gate(), compound: () => P.compound(), church: () => P.church(), bus: () => P.busInside(), road: () => P.road(), dusk: () => P.road({ dusk: 1 }), bar: () => P.bar(), bedroom: () => P.bedroom(),
    shop: () => wall("#d9b080") + each(3, k => T.shelf(20, 100 + k * 92, 760, T.books(32, 100 + k * 92, 24) + T.books(420, 100 + k * 92, 22))), room: () => wall("#ecd9b4") + floor(384, "#9a6238") + T.window(80, 40, 190, 150, { t: "day" }) + rc(580, 90, 180, 290, "#7a4d2c", 4) + each(4, i => rc(592, 102 + i * 70, 156, 60, "#4a2c1a", 2)),
    lake: () => sky("#7cc0e2", "#e6f4ee") + p("M0,220 Q120,160 260,205 Q420,150 560,200 Q700,165 800,205 V260 H0Z", "#8fae86") + rc(0, 246, W, 130, lin([[0, "#5fa9c8"], [1, "#8fd0dc"]])) + each(9, i => ln(`M${30 + i * 88},${280 + i % 3 * 26} q14,-8 28,0 t28,0`, "#fff", 3, .7)) + p("M0,372 Q300,350 800,376 V480 H0Z", "#ead09a"),
    feast: () => P.street() + T.flags(60), wedding: () => wall("#e9c48f") + floor(388, "#9a6238") + T.bulbs(40, ["#c4513f", "#e3b23c", "#2f7a6d", "#7a4f94"]) + tibeb("M0,250 H800", 16), house: () => sky("#7cc0e2", "#e6f4ee") + rc(0, 340, W, 140, "#9dbf74") + p("M210,150 L400,40 L590,150Z", "#a8443c") + rc(240, 150, 320, 210, "#a9d3e6") + rc(366, 220, 68, 140, "#fff") + rc(276, 200, 56, 56, "#e8f4f8") + rc(468, 200, 56, 56, "#e8f4f8") + T.tree(90, 380, 1.1) + T.tree(716, 380, 1.05),
    bright: () => rc(0, 0, W, H, "#f6e3bd"), shed: () => wall("#c9a878") + each(9, i => ln(`M${i * 96 + 10},0 V380`, "#a8865a", 5, .6)) + rc(0, 380, W, 100, "#d9b867"), cave: () => sky("#f3c98a", "#f9e6bf") + rc(0, 360, W, 120, "#d9b06a") + p("M430,380 C430,170 560,90 690,130 C790,160 800,300 800,380Z", "#8b7a6a") + p("M520,380 C520,250 590,200 650,220 C710,240 720,320 720,380Z", "#33262a"), dawn: () => sky("#f3b28a", "#fbe6bf") + el(400, 330, 90, 90, "#ffd977") + rc(0, 330, W, 150, "#a89a86")
  };
  const DARK = { night: 1, church: 1, bar: 1, clinicnight: 1, bedroom: 1, homenight: 1 };
  // What stands in front of the people
  const FRONT = {
    table: () => T.round(400, 446, 350, 50, "#9a6238"), desk: () => T.table(60, 424, 680, 90, "#8a5f3e"), counter: () => T.table(40, 416, 720, 100, "#8a5630"), bed: x => O(`M${x - 230},480 V380 Q${x},330 ${x + 230},380 V480Z`, "#7fa6c8") + ln(`M${x - 200},404 Q${x},356 ${x + 200},404`, "#fff", 8, .6), water: () => rc(0, 350, W, 130, "#5fa9c8", 0, 'opacity=".9"') + each(8, i => ln(`M${30 + i * 98},${372 + i % 3 * 28} q14,-9 28,0 t28,0`, "#fff", 4, .8)), sofa: () => "", wheel: () => ln("M250,480 A150,150 0 0 1 550,480", INK, 24) + ln("M250,480 A150,150 0 0 1 550,480", "#4a4a50", 14), exam: () => T.table(180, 420, 440, 90, "#8fb0b4")
  };
  const ON = { cup: x => T.cup(x, 0, 1.4), jebena: x => T.jebena(x, -14, 1), injera: x => T.injera(x, -4, .72), book: x => at(x, -6, .8, T.bookbig(0, 0, 1)), books: x => T.books(x - 40, 8, 6), news: x => at(x, 0, 1, ITEMS.news()), radio: x => T.radio(x, -18, .8), paper: x => at(x, 0, 1, O("M-34,-14 H28 L38,10 H-28Z", "#fffaf0", 3.4)), phone: x => at(x, 0, 1, ITEMS.phone(), 80), pen: x => at(x, 0, 1, pen(), 70), pills: x => T.pills(x, -10, 1.1), rx: x => at(x, -14, 1, ITEMS.rx()), dog: x => at(x, -24, 1.7, dogPup()), dogill: x => at(x, -20, 1.8, dogPup("#8a8078", 1)), water: x => at(x, -14, 1.2, ITEMS.water()), tej: x => at(x, -12, 1.1, O("M-8,-26 V-8 C-22,0 -18,20 0,20 C18,20 22,0 8,-8 V-26Z", "#f0b83c", 3.4)), gap: () => "", bowl: x => at(x, -12, 1.2, ITEMS.bowl()), photos: x => at(x - 20, -4, 1, ITEMS.photo(), -70) + at(x + 24, 0, 1, ITEMS.photo(), 80), letter: x => at(x, -4, 1.1, ITEMS.letter()), sugar: x => at(x, -10, 1, O("M-26,-12 C-24,14 24,14 26,-12Z", "#4a86b8") + Oe(0, -12, 26, 8, "#fff", 3)), computer: x => at(x, -30, 1, O("M-50,-44 H50 V24 H-50Z", "#3a4450") + rc(-42, -36, 84, 52, "#9fd3ea") + ln("M0,24 V36", INK, 12)), thorn: x => at(x, -8, 1, ITEMS.thorn()), box: x => at(x, -20, 1, O("M-44,-24 H44 V28 H-44Z", "#c98d4e") + ln("M-44,-4 H44", INK, 3)) };
  // Things on the ground
  const GROUND = { suitcase: x => T.suitcase(x, 462, .95), books: x => at(x, 462, 1, T.books(-50, 0, 8)), radio: x => T.radio(x, 380, .9), jebena: x => T.jebena(x, 410, 1.3), taxi: x => T.taxi(x, 400, 1.15), car: x => T.car(x, 400, 1.15), bus: x => at(x - 180, 250, 1, T.bus(0, 0, 1)), plate: x => T.injera(x, 420, .9), tree: x => T.tree(x, 420, 1.4), plane: x => T.plane(x, 130, .8, -8), cow: x => N.cow(x, 330, 1.15, {}), calf: x => N.calf ? N.calf(x, 380, 1) : "", dog: x => at(x, 420, 1.8, dogPup()), lion: x => N.lion(x, 330, 1), fox: x => N.fox(x, 360, 1.1), chair: x => at(x, 400, 1.6, ICON.chair()), tent: x => T.tent(x, 260, .8, 1), tyre: x => at(x, 410, 1.5, ICON.tyre()), notes: x => T.note(x, 120, 1.1) + T.note(x + 70, 90, .8), masenqo: x => T.masenqo(x, 310, 1, -8), krar: x => T.krar(x, 330, 1), drum: x => T.drum(x, 360, 1), chicken: x => at(x, 420, 1.3, ICON.chicken()), grass: x => T.grass(x - 100, 450, 200, 40), umbrella: x => T.umbrella(x, 400, 1.2, "#7a2f6a"), mesob: x => T.mesob(x, 400, 1), shelf: () => "" };

  // ---------- One picture ----------
  const missing = [];
  const LAY = { 1: [[330], 1.42, 262], 2: [[222, 578], 1.34, 252], 3: [[140, 400, 660], 1.12, 270], 4: [[104, 302, 498, 696], .94, 290], 5: [[84, 242, 400, 558, 716], .78, 310] };
  function sign(k, x, y, d) {
    if (k === "?" || k === "!" || k === "!?" || k === "...") return txt(x, y, k === "..." ? 60 : 58, k, INK).replace(/fill="#2b1b18"/, 'fill="#c4372f" stroke="#fff" stroke-width="8" paint-order="stroke"');
    if (k === "heart") return at(x, y - 16, .5, ICON.heart()); if (k === "zzz") return txt(x, y, 40, "z Z", "#33588f"); if (k === "note") return T.note(x - 10, y + 10, .9, "#c4513f"); if (k === "sun") return at(x, y - 10, .6, ICON.sun());
    missing.push("sign " + k); return "";
  }
  function draw(b) {
    const n = Math.max(1, b.cast.length), split = b.place.length > 1, L = LAY[n], sc = L[1], y = L[2] + (b.front === "bed" ? 30 : 0), xs = split && n === 2 ? [196, 604] : n === 1 && !b.side && b.bub.length === 0 && b.ground.length === 0 ? [400] : L[0], ix = k => b.cast.indexOf(k);
    const bgOne = k => { if (!PLACE[k]) { missing.push("place " + k); return PLACE.bright(); } return PLACE[k]() + rc(0, 0, W, H, DARK[k] ? "#2b2440" : "#fff4dc", 0, `opacity="${DARK[k] ? .25 : .42}"`); };
    let s = split ? P.phoneSplit(bgOne(b.place[0]), at(-396, 0, 1, bgOne(b.place[1]))) : bgOne(b.place[0]);
    const inFront = b.front === "table" || b.front === "desk" || b.front === "counter" || b.front === "exam";
    s += b.ground.filter(g => !g.front).map(g => GROUND[g.k] ? GROUND[g.k](g.x) : (missing.push("ground " + g.k), "")).join("");
    b.cast.forEach((k, i) => {
      const q = b.now[k], talk = k === b.speaker, to = q.to && ix(q.to) >= 0 ? ix(q.to) : talk ? (b.last && b.last !== k && ix(b.last) >= 0 ? ix(b.last) : i < n / 2 ? i + 1 : i - 1) : b.speaker && ix(b.speaker) >= 0 ? ix(b.speaker) : null;
      const d = q.d || (to == null || to === i ? (n === 1 ? 1 : xs[i] < 400 || (xs[i] === 400 && b.even) ? 1 : -1) : to > i ? 1 : -1), z = sc * (talk && n > 1 ? 1.05 : 1), kid = A.CAST[WHO[k]].kid ? 1 : 0;
      if (q.item && !ITEMS[q.item]) missing.push("item " + q.item); if (!MOODS[q.mood]) missing.push("mood " + q.mood); if (q.g && !GEST[q.g]) missing.push("gesture " + q.g);
      s += person(WHO[k], { x: xs[i], y, s: z, d, mood: q.mood, g: q.g || (split ? "phone" : "rest"), item: q.item, talk, as: q.dress ? DRESS[q.dress] : null });
      const hy = y + (kid ? 34 * z : 0) - 60 * z * (kid ? .8 : 1);
      if (talk && MOODS[q.mood] && !["up", "wave", "joy", "stop", "cheeks", "mouth", "cough", "lift", "drink", "chin", "eyes", "head"].includes(q.g)) s += at(xs[i] + d * 66 * z, hy + 28 * z, [d * z, z], ln("M4,-10 L18,-18 M7,2 H24 M4,14 L18,22", "#fff", 10) + ln("M4,-10 L18,-18 M7,2 H24 M4,14 L18,22", INK, 4.6));
      if (q.sign) s += sign(q.sign, xs[i] + (n === 1 ? -1 : -d) * 84 * z, hy - 38 * z, d);
    });
    if (b.front) { const f = FRONT[b.front]; if (!f) missing.push("front " + b.front); else s += f(xs[Math.max(0, ix(b.bed))] || xs[0]); }
    if (inFront && b.on.length) { const m = b.on.length, w = m > 1 ? Math.min(150, 420 / (m - 1)) : 0; s += at(0, b.front === "table" ? 432 : 434, 1, b.on.map((k, i) => ON[k] ? ON[k](400 + (i - (m - 1) / 2) * w) : (missing.push("on " + k), "")).join("")); }
    s += b.ground.filter(g => g.front).map(g => GROUND[g.k](g.x)).join("");
    if (b.bub.length) {
      const own = b.bubBy && ix(b.bubBy) >= 0 ? ix(b.bubBy) : b.speaker && ix(b.speaker) >= 0 ? ix(b.speaker) : 0, m = b.bub.length, near = xs[own] < 400 ? 1 : -1, r = n < 3 ? 1 : .8, rx = (m > 1 ? 66 * m + 20 : 82) * r, ry = 62 * r;
      let cx = n === 1 ? 640 : n === 2 ? 400 : xs[own] + near * (xs[1] - xs[0]) / 2, cy = n < 3 ? 74 : 58; if (n === 1) { cy = 130; } cx = Math.max(rx + 8, Math.min(W - rx - 8, cx));
      const hx = xs[own], hy = y - 60 * sc, dots = n < 3 || true ? [[.34, 9], [.18, 6]] : [];
      const ax = hx + (cx > hx ? 1 : -1) * 58 * sc, ay = hy - 40 * sc, ex = cx + (cx > hx ? -1 : 1) * rx * .72, ey = cy + ry * .72;
      s += dots.map(q => Oe(ax + (ex - ax) * q[0] * 1.7, ay + (ey - ay) * q[0] * 1.7, q[1], q[1] * .85, "#fffdf6", 3)).join("") + Oe(cx, cy, rx, ry, "#fffdf6") + b.bub.map((k, i) => at(cx + (i - (m - 1) / 2) * 118 * r, cy, .88 * r, icon(k))).join("");
    }
    return s;
  }

  // ---------- Reading the texts ----------
  const fresh = () => ({ place: ["bright"], front: null, on: [], cast: [], now: {}, ground: [], bub: [], speaker: null, last: null });
  function step(prev, text, speaker) {
    const b = Object.assign({}, prev, { bub: [], bubBy: null, now: {}, last: prev.speaker || prev.last, speaker: null });
    Object.keys(prev.now).forEach(k => { const o = prev.now[k]; b.now[k] = { mood: o.mood, dress: o.dress, keep: o.keep, d: null, g: o.keep ? o.g : null, item: o.keep ? o.item : null }; });
    String(text || "").split(";").map(t => t.trim()).filter(Boolean).forEach(t => {
      if (t[0] === "@") {
        const w = t.slice(1).split(/\s+/), [front, on] = [w[0].split("~")[1] || "", 0], parts = front.split("+");
        b.place = w[0].split("~")[0].split("/"); b.front = parts[0] || null; b.on = parts.slice(1); b.cast = w.slice(1); b.ground = []; b.last = null; const old = b.now; b.now = {};
        b.cast.forEach(k => { const [c, dress] = k.split("="); b.now[c] = { mood: old[c] ? old[c].mood : "calm", dress: dress === "-" ? null : dress || (old[c] && old[c].dress) || null }; }); b.cast = b.cast.map(k => k.split("=")[0]); return;
      }
      if (t[0] === "*") { const m = t.slice(1).split("@"); b.bub = m[0].split("+"); b.bubBy = m[1] || null; return; }
      if (t[0] === "^") { if (t === "^-") { b.ground = []; return; } const m = t.slice(1).split(":"), f = m[0][0] === "^"; b.ground = b.ground.concat([{ k: m[0].replace("^", ""), x: Number(m[1] || 400), front: f }]); return; }
      const w = t.split(/\s+/), k = w[0], q = b.now[k]; if (!q) { missing.push("nobody “" + k + "” in: " + text); return; }
      w.slice(1).forEach(x => {
        if (x[0] === ">") q.to = x.slice(1); else if (x[0] === "!" ) q.sign = x.slice(1) || "!"; else if (x === "left") q.d = -1; else if (x === "right") q.d = 1;
        else if (MOODS[x]) q.mood = x;
        else { const keep = /!$/.test(x), [g, item] = x.replace(/!$/, "").split(":"); if (!GEST[g]) missing.push("word “" + x + "” in: " + text); q.g = g; q.item = item || null; q.keep = keep; }
      });
    });
    const sp = speaker && Object.keys(WHO).find(k => WHO[k] === speaker); b.speaker = sp && b.now[sp] ? sp : null; if (speaker && !b.speaker) b.absent = speaker;
    return b;
  }
  const alt = b => b.cast.map(k => EN[k] + ": " + (ALT[b.now[k].mood] || "") + (k === b.speaker ? ", speaking" : "")).join(". ") + ".";
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  function head(id, name, mood, talk, dress) { S.add(id, "", () => person(name, { x: 60, y: 122, s: .98, mood, talk, d: 1, as: dress ? DRESS[dress] : null }), [120, 120]); }

  // The pictures of a story: p-lesson01-0, p-lesson01-1 …; the speaker's face with that line: h-lesson01-1 …
  const stories = {}, talks = {};
  function story(id, texts) {
    const L = (root.LESSONS || []).find(l => l.id === id), lines = L ? L.sections.story.episode.lines : []; stories[id] = texts.length;
    if (L && lines.length !== texts.length) missing.push(id + ": " + texts.length + " pictures for " + lines.length + " lines");
    let b = fresh();
    texts.forEach((t, i) => { const sp = lines[i] && lines[i].speaker, c = b = step(b, t, sp); if (sp && !b.speaker && b.cast.length && !/ራድዮ/.test(sp)) missing.push(id + " line " + i + ": " + sp + " speaks but is not in the picture"); S.add("p-" + id + "-" + i, cap(alt(c)), () => draw(c)); if (sp && b.speaker) { const q = c.now[c.speaker]; head("h-" + id + "-" + i, sp, q.mood, true, q.dress); } });
  }
  // The person you talk to, turn by turn: t-name-node
  function talk(id, place, nodes) {
    const who = place.trim().split(/[\s;]+/)[1].split("=")[0], map = {}; let base = step(fresh(), place, null); base.side = Object.keys(nodes).some(k => nodes[k].includes("*")); // keep the person in one place if there are bubbles
    Object.keys(nodes).forEach(k => { const c = step(base, nodes[k].replace(/^/, who + " ").replace(/^(\S+) ([@*^])/, "$2"), k === "ask" ? null : WHO[who]); const pid = "t-" + id + "-" + k; S.add(pid, cap(alt(c)), () => draw(c)); map[k] = pid; });
    talks[id] = map; return map;
  }
  // One picture on its own
  function show(id, text) { const c = step(fresh(), text, null); S.add(id, cap(alt(c)), () => draw(c)); }
  const faces = {}; Object.keys(WHO).forEach(k => { const id = "face-" + k; head(id, WHO[k], "happy", false); faces[WHO[k]] = id; });
  const small = (name, id, f) => { S.add(id, "", () => at(60, 62, 1, f()), [120, 120]); faces[name] = id; }; // not people, or not there
  small("ላሟ", "face-cow", () => at(10, 0, .9, ICON.cow())); small("ቦቢ", "face-dog", () => at(-4, 6, .95, ICON.dog())); small("አስቴር", "face-letter", () => ICON.letter()); small("ራድዮ", "face-radio", () => ICON.radio());
  root.Panels = { story, talk, show, stories, talks, faces, missing, WHO, step, draw, ICON };
})(typeof window === "undefined" ? globalThis : window);
