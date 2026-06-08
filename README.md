<p align="center"><img src="logo.svg" width="96" height="96" alt="Grammar / Spell Checker logo"></p>

<h1 align="center">Grammar / Spell Checker</h1>

<p align="center">Catch spelling mistakes and simple grammar issues.</p>

<p align="center">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-blue">
  <img alt="Dependencies" src="https://img.shields.io/badge/dependencies-0-brightgreen">
  <img alt="runs" src="https://img.shields.io/badge/runs-100%25%20client--side-success">
  <img alt="Tested" src="https://img.shields.io/badge/tests-passing-success">
</p>

---

Runs entirely in your browser (heavy work via a hand-written WASM-ready core) — your files never leave your device. No accounts, no tracking, $0 to use.

## Features
- Catch spelling mistakes and simple grammar issues.
- Hand-written in plain JavaScript — **no frameworks, no libraries, no build step**.
- 100% in-browser & private — nothing is uploaded.
- Ships as **web + desktop + CLI** from one shared core.

## Run it
**Web** — just open `index.html` in a browser. No build step, no server, no install.

**Desktop** — a [Tauri](https://tauri.app) shell is included in `src-tauri/`; build a native app with `cargo tauri build` (needs Rust + the Tauri CLI).

**Command line** — `node cli.js` (zero-dependency Node). Run `node cli.js --help`-style with no args to see usage.

## Tests
```bash
node test.mjs
```
Verifies the from-scratch core against known reference vectors.

## How it works
**Approach:** Bundled dictionary + our Levenshtein suggestions. Client-side, $0.

**Built with:** Hand-written dictionary + edit-distance.

## License
MIT © Ross Ward.

---
<sub>Part of <b>Foundry Tools</b> — 100 fast, private, dependency-free web utilities. Category: Text & Productivity Utilities.</sub>
