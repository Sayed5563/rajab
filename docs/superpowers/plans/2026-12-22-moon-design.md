# Moon design — plan

> Executed inline (superpowers:executing-plans). Spec: ../specs/2026-12-22-moon-design.md

**Goal:** new look, reader page and occasions without touching saved progress.
**Architecture:** keep data and state in `index.html`; replace the style block and the list/today/month/duas/big/missed/count views. One row id scheme feeds one reader: `k:<key>` deed, `z:<n>:<k>` daily counter, `u:<dua>`, `l:<i>` book-only text, `b:<id>` major deed.

## Review focus
- Old saved progress (ticked «الاستغفار» without counts) still shows as done.
- Day 30 (no night 31), before Rajab, after Rajab.
- Back button: page viewer, then reader, then list at the same scroll position.
- Offline with fonts; PDF failure falls back to images inside the reader.
- 3 AM: still yesterday's day and the current night.

- [ ] 1. Fonts, icons, palette, bottom bar, المزيد (`fonts/`, `sw.js`, manifest)
- [ ] 2. Rows + today view: `rowsOf(n,half)`, `renderToday()`, moon `moon(p,size)`, strip, `OCC`, `occFor()`
- [ ] 3. Reader: `rdOpen(id)`, `rdGo(d)`, `rdTab(t)`, `rdClose()`; counter shares `#fz`
- [ ] 4. Month, duas, major deeds, missed, counters on the same rows
- [ ] 5. Tests: `tests/moon.test.js`, adapted `pdf` and `regress`; screenshots light/dark
