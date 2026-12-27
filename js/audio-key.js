/* The names of the saved sound files. Used by the page (js/speech.js) and by tools/make-audio.js,
   so both always agree on how a text is cut into pieces and what each file is called. */
(function (root) {
  "use strict";
  const MEN = ["አበበ", "አለሙ", "ጌታቸው", "አዝማሪው"];
  const AudioKey = {
    // w = Mekdes, m = Ameha (men), s = Shifin (Mekdes, a little higher)
    voiceOf: speaker => MEN.includes(speaker) ? "m" : speaker === "ሽፍን" ? "s" : "w",
    // One piece for each sentence.
    pieces(text) {
      return String(text).replace(/፡፡/g, "።").replace(/[—–\-«»“”"()\[\]*]/g, " ").replace(/\s*[→…]\s*/g, "፣ ").replace(/([?!])[?!]+/g, "$1").replace(/\s+/g, " ").replace(/ +(?=[፣፤።?!,])/g, "").split(/(?<=[።?!])/).map(t => t.replace(/[።\s፣፤]+$/, "").replace(/^[\s፣፤።]+/, "").trim()).filter(t => /[ሀ-ፚ0-9፩-፼]/.test(t));
    },
    name(voice, piece) {
      let a = 0xdeadbeef, b = 0x41c6ce57; const s = voice + "|" + piece;
      for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
      a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
      return voice + (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
    }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = AudioKey;
  root.AudioKey = AudioKey;
})(typeof window !== "undefined" ? window : globalThis);