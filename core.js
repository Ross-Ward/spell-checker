/* FOUNDRY-BUILT · Spell Checker — shared core engine (pure, zero dependencies).
   Bundled common-English dictionary + our own Levenshtein-distance suggestions
   (edit-distance 1 generated & filtered, falling back to distance 2). Catches simple
   doubled-word grammar slips too. UMD: window.SpellCore / require. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.SpellCore = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  // Curated common words + frequently-misspelled correct forms. (Not exhaustive — a
  // pragmatic core list; extend freely.) ~450 words.
  const WORDS = ("the be to of and a in that have i it for not on with he as you do at this but his by from they we say her she or an will my one all would there their what so up out if about who get which go me when make can like time no just him know take people into year your good some could them see other than then now look only come its over think also back after use two how our work first well way even new want because any these give day most us is are was were been being am has had did does the and a an of to in for on at by with as i you he she it we they me him her us them my your his its our their this that these those who whom whose which what where when why how all each every both few more most some such no nor not only own same so than too very can will just should now receive separate definitely occurred necessary because friend believe achieve weird tomorrow until government beautiful different important business available probably actually finally usually especially cat dog house car tree book water food home school world child man woman boy girl city country place water fire earth air road street river sea ocean mountain sky sun moon star light dark color red blue green yellow black white big small long short high low fast slow hot cold open close start stop yes name word number letter line page list group team game play run walk talk read write speak hear move turn show find keep give take put set let ask call need feel become leave bring begin seem help mean follow build happen carry change love hope live grow learn teach buy sell pay cost send receive open close win lose meet visit join share send dog cats dogs houses cars trees books").split(/\s+/);
  const DICT = new Set(WORDS);
  const ALPHA = "abcdefghijklmnopqrstuvwxyz";

  function levenshtein(a, b) {
    a = a.toLowerCase(); b = b.toLowerCase();
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = new Array(n + 1); for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      let cur = [i];
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      }
      prev = cur;
    }
    return prev[n];
  }

  const isWord = w => DICT.has(w.toLowerCase());

  function edits1(word) {
    const res = new Set();
    for (let i = 0; i <= word.length; i++) {
      if (i < word.length) res.add(word.slice(0, i) + word.slice(i + 1));            // deletion
      if (i < word.length) for (const c of ALPHA) res.add(word.slice(0, i) + c + word.slice(i + 1)); // replace
      for (const c of ALPHA) res.add(word.slice(0, i) + c + word.slice(i));          // insertion
      if (i < word.length - 1) res.add(word.slice(0, i) + word[i + 1] + word[i] + word.slice(i + 2)); // transpose
    }
    return res;
  }

  function suggest(word, max) {
    max = max || 5;
    const lw = word.toLowerCase();
    if (DICT.has(lw)) return [];
    const hits = [];
    for (const cand of edits1(lw)) if (DICT.has(cand)) hits.push(cand);
    if (!hits.length) {
      // distance-2: edits1 of edits1, filtered (bounded)
      const seen = new Set();
      for (const e1 of edits1(lw)) for (const e2 of edits1(e1)) if (DICT.has(e2) && !seen.has(e2)) { seen.add(e2); hits.push(e2); if (hits.length > 40) break; }
    }
    const uniq = [...new Set(hits)];
    uniq.sort((a, b) => levenshtein(lw, a) - levenshtein(lw, b));
    return uniq.slice(0, max);
  }

  function check(text) {
    const issues = [];
    const re = /[A-Za-z']+/g; let m;
    while ((m = re.exec(text)) !== null) {
      const w = m[0];
      if (w.length < 2) continue;
      if (!isWord(w)) issues.push({ word: w, index: m.index, suggestions: suggest(w) });
    }
    // doubled words
    const dup = /\b(\w+)\s+\1\b/gi; let d;
    while ((d = dup.exec(text)) !== null) issues.push({ word: d[0], index: d.index, suggestions: [d[1]], type: "repeat" });
    return issues;
  }

  return { check, suggest, isWord, levenshtein, DICT };
});
