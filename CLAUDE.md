# Notes for the next Claude session

## How to work (owner's rules)
Work in short rounds and check in. Each round:
1. One feature or improvement, in 1 or 2 commits, on the `build` branch.
2. Run the tests, simulate 100 days with a few random seeds, and read the newspapers.
3. Update README.md and this file, commit, push. **No Claude credit or co-author lines** in commits or PRs (README keeps its authorship note).
4. Stop and send a short check-in:
   - what changed, in 1 or 2 sentences
   - the 2 funniest new stories and the weakest one
   - what to look at in the town, if anything
   - 3 numbered options for the next round, own pick first
   - last line: "Good to /clear" or "Don't /clear yet", with a short reason

Do not start the next round until the owner replies. Replies: "go" = do your pick; "1", "2", "3" = that option; "go 5 rounds" = that many rounds before checking in; anything else = feedback to use in the next round.

**Clearing context.** Say "Good to /clear" only when the feature is finished, everything is pushed, and the next round needs nothing that exists only in chat. Before saying it, save the 3 options, the pick, recent feedback and unfinished ideas under "Next up" below, then commit and push. If the first message of a session is one of the replies above, read this file, HUMOR.md, git status and recent commits, then continue from "Next up".

**Priorities.** 1. No repetitive feuds; headline repetition is tested. 2. Storylines that affect each other, the feuds, court and council, one per round. 3. Skip what is already done.

**Humour.** HUMOR.md is the style guide. Add the owner's likes and dislikes, good examples and lessons to it.

**Keep this file short.** Replace old notes instead of adding a log.

**Technical limits.** Vite + TypeScript; tests and simulations run with Node. Few, well-known npm packages, exact names checked, each logged in DECISIONS.md; no paid APIs. Must start with `npm install`, then `npm run dev`. All servers listen on localhost only; never pass `--host`. Work only inside this folder. Never skip or weaken a test. Run independent checks side by side so commands finish sooner.

## Commands
`npm run dev` | `npm test` | `npm run check` (types) | `npm run build` | `npm run sim -- <days> <seed> <fromDay> [--stats]`

## Layout
- `src/sim/` is pure and deterministic: no DOM, dates or `Math.random`.
  - `town.ts` hour/day loop; picks which storylines start. `world.ts` state and verbs (`emit`, `later`, `resent`, `pick`, `someone`).
  - `text.ts` template language (`{a}`, `{a.their}`; see `say`). `paper.ts` the newspaper. `residents.ts` the fifty and their history.
  - `stories/*.ts` one file per storyline, registered in `stories/index.ts`. `signatures.ts` is each resident's own act of revenge; `setpieces.ts` holds multi-week sagas as data; `misc.ts` has wagers, the shop war and misprints.
  - `repetition.ts` scores how alike headlines are, for the simulator and tests.
- `src/ui/` `main.ts` (state, clock, clicks), `map.ts` (SVG town), `panel.ts` (paper, life stories, events), `figures.ts` (people).
- `test/town.test.ts` sense and structure. `test/repetition.test.ts` limits similar headlines: if it fails, add material or lengthen a cooldown; never raise the limits.

## Conventions
- Storylines call `w.emit(...)` with `cause`, then `w.later(...)` for what follows. The cause feeds life stories and the paper's background lines.
- `gist` is one past-tense clause, no capital or full stop; it must read well after "when" and "because". Details go in `body`.
- Use pronoun tokens, and past-tense or `{a.is}/{a.has}/{a.was}` verbs after `{a.they}`: some residents are "they".
- Use `w.pick(key, pool)` for text so a pool is exhausted before it repeats.
- The mayor changes: read `w.mayor`. `installMayor` swaps title and job; `Resident.before` keeps the old ones.
- The goose's whereabouts are `memo.goose` (index into PLACES); the map reads it too.

## Known problems
- Over a full year older jokes come round again (within a month it stays rare).

## Next up
See the end of this section after each round.
