/* FOUNDRY-BUILT · Grammar / Spell Checker — Foundry Tools (web). Uses SpellCore.
   Highlights unknown words + doubled words with click-to-fix suggestions. */
(function () {
  "use strict";
  const { el } = RW;
  const app = document.getElementById("app");
  const esc = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

  function render() {
    app.replaceChildren(
      el("div.rw-card", null,
        el("label.rw-label", null, "Your text"),
        el("textarea", { id: "in", style: { minHeight: "180px" }, oninput: run }),
        el("p.rw-note", { id: "info", style: { marginTop: ".5rem" } })),
      el("div.rw-card", null, el("label.rw-label", null, "Review"), el("div", { id: "out", class: "rw-out", style: { whiteSpace: "pre-wrap", lineHeight: "1.7" } })));
    document.getElementById("rw-year").textContent = new Date().getFullYear();
    document.getElementById("in").value = "I beleive this tool will recieve the the praise it deserves.";
    run();
  }

  function run() {
    const text = document.getElementById("in").value;
    const issues = SpellCore.check(text).sort((a, b) => a.index - b.index);
    document.getElementById("info").innerHTML = issues.length
      ? `<span class="rw-warn">${issues.length} issue${issues.length === 1 ? "" : "s"}</span> — click a highlight to fix`
      : `<span class="rw-ok">✓ No issues found</span>`;
    const out = document.getElementById("out");
    let html = "", last = 0;
    for (const it of issues) {
      if (it.index < last) continue;
      html += esc(text.slice(last, it.index));
      const sug = it.suggestions[0];
      const color = it.type === "repeat" ? "var(--rw-warn)" : "var(--rw-err)";
      html += `<span class="issue" data-i="${it.index}" data-len="${it.word.length}" data-fix="${sug ? esc(sug) : ""}" style="text-decoration:wavy underline ${color};cursor:${sug ? "pointer" : "default"}" title="${sug ? "Fix → " + esc(sug) : "no suggestion"}">${esc(it.word)}</span>`;
      last = it.index + it.word.length;
    }
    html += esc(text.slice(last));
    out.innerHTML = html || "<span class='rw-note'>(empty)</span>";
    out.querySelectorAll(".issue").forEach(n => n.addEventListener("click", () => {
      const fix = n.dataset.fix; if (!fix) return;
      const i = +n.dataset.i, len = +n.dataset.len, ta = document.getElementById("in");
      ta.value = ta.value.slice(0, i) + fix + ta.value.slice(i + len); run();
    }));
  }
  render();
})();
