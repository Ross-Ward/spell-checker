#!/usr/bin/env node
/* FOUNDRY-BUILT · Spell Checker — terminal surface. Zero deps.
     node cli.js "teh quick brown"      # flag unknown words + suggestions
     echo "recieve" | node cli.js */
const fs = require("fs");
const core = require("./core.js");
const a = process.argv.slice(2);
const text = a.length ? a.join(" ") : fs.readFileSync(0, "utf8");
const issues = core.check(text);
if (!issues.length) { console.log("No issues found."); process.exit(0); }
for (const it of issues)
  console.log(`${it.type === "repeat" ? "repeated" : "misspelled"}: "${it.word}" @${it.index}` + (it.suggestions.length ? `  -> ${it.suggestions.join(", ")}` : ""));
process.exit(1);
