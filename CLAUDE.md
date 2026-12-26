# Notes for the next Claude session

## Rules from the owner
- Vite + TypeScript; tests and simulations run with Node. Few npm packages, each logged in DECISIONS.md. No paid APIs.
- Must start with `npm install` then `npm run dev`. Work on `build`; `main` only has the setup commit.
- After each feature: run tests, update README.md and CLAUDE.md, commit together, push.
- Never add Claude credit or co-author lines to commits or PRs. (README keeps its authorship note.)
- Never skip or weaken a test to make it pass. If stuck after several tries, log it here and move on.
- Work only inside this folder. Do not ask questions; pick defaults and log them in DECISIONS.md.
- Dev, preview and test servers listen on localhost only (`vite.config.ts`). Never pass `--host`.
- Regularly simulate 100 days, read the papers, fix what is repetitive, confusing or unfunny.

## Commands
`npm run dev` | `npm test` | `npm run check` (types) | `npm run build` | `npm run sim -- <days> <seed> <fromDay> [--stats]`

## Layout
- `src/sim/` is pure and deterministic: no DOM, dates or `Math.random`.
  - `town.ts` hour/day loop; picks which storylines start. `world.ts` state and verbs (`emit`, `later`, `resent`, `pick`, `someone`).
  - `text.ts` template language (`{a}`, `{a.their}`; see `say`). `paper.ts` the newspaper. `residents.ts` the fifty and their history.
  - `stories/*.ts` one file per storyline (`signatures.ts` is each resident's own act of revenge), registered in `stories/index.ts`.
- `src/ui/` `main.ts` (state, clock, clicks), `map.ts` (SVG town), `panel.ts` (paper, life stories, events), `figures.ts` (people).
- `src/sim/repetition.ts` scores how alike headlines are, for the simulator and tests.
- `test/town.test.ts` checks sense and structure; `test/repetition.test.ts` limits how often similar headlines run. If it fails, add material or lengthen a cooldown; never raise the limits.
- `scripts/simulate.ts` prints papers and repetition statistics.

## Conventions
- Storylines call `w.emit(...)` with `cause`, then `w.later(...)` for what follows. Always pass the cause: it feeds life stories and the paper's background lines.
- `gist` is one past-tense clause, no capital or full stop; it must read well after "when" and "because". Full details go in `body`.
- Use pronoun tokens, and past-tense or `{a.is}/{a.has}/{a.was}` verbs after `{a.they}`, because some residents are "they".
- Use `w.pick(key, pool)` for text so a pool is exhausted before it repeats.
- Voice: deadpan local paper. Specific, understated, no exclamation marks, nobody dies.

## Done
<!-- done -->
Core loop, paper, map and life stories; storylines: ideas, feuds, court, council, romance, secrets, lending, mysteries, rumours, animals, clubs, contests, elections, theatre, jobs, set pieces (`setpieces.ts`: multi-week sagas as data), wagers, shop war and misprints (`misc.ts`), small talk.
`installMayor` swaps a resident's title and job while in office; `Resident.before` keeps the old ones, so read `w.mayor` rather than assuming Constance.
The goose's whereabouts are `memo.goose` (index into PLACES), which the map also reads. The goat can remove laws.
Feuds have stages (petty, open hostilities, court or peace), a cap of four at once and a truce period per pair (`feuds.ts`).
<!-- /done -->

## In progress / next
<!-- next -->
All planned storylines exist. Now: find the weakest part of the paper, improve it, repeat.
<!-- /next -->

## Known problems
<!-- known -->
Over a full year most text has been used at least once, so older jokes come round again (within a month it stays rare).
<!-- /known -->
