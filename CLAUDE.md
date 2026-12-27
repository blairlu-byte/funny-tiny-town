# Notes for the next Claude session

## How to work (owner's rules)
Work in short rounds and check in. Each round:
1. One feature or improvement, in 1 or 2 commits, on the `build` branch.
2. Run the tests, simulate 365 days (not just 100) with a few random seeds, and read newspapers from early and late in the year.
3. Update README.md and this file, commit, push. **No Claude credit or co-author lines** in commits or PRs (README keeps its authorship line near the top).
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

## Deployment
- `.github/workflows/pages.yml` runs `npm ci`, the tests and the build, then deploys `dist/` to https://blairlu-byte.github.io/funny-tiny-town/. It runs when `main` is updated, or by hand from the Actions tab. If a test fails, nothing is deployed. Pushing to `build` deploys nothing; the owner merges.
- It needs a repository setting that only the owner changes: Settings > Pages > Source: GitHub Actions.
- `vite.config.ts` sets the base path to `/funny-tiny-town/` for `build` and `preview`; `npm run dev` stays at `/`. If the repository is renamed, change it there and in the README. Never write a path starting with `/` in the source except in `index.html`, which Vite rewrites.
- To check the built site: `npm run build`, `npm run preview`, then open `/funny-tiny-town/?seed=7&day=213`, also at phone width (the layout changes at 860px).
- The repository is meant to be public: no secrets, personal details or local file paths in files or commit messages.

## Layout
- `src/sim/` is pure and deterministic: no DOM, dates or `Math.random`.
  - `town.ts` hour/day loop; picks which storylines start. `world.ts` state and verbs (`emit`, `later`, `resent`, `pick`, `someone`).
  - `text.ts` template language (`{a}`, `{a.their}`; see `say`). `paper.ts` the newspaper. `residents.ts` the fifty and their history.
  - `stories/*.ts` one file per storyline, registered in `stories/index.ts`. `signatures.ts` is each resident's own act of revenge; `setpieces.ts` holds multi-week sagas as data; `misc.ts` has wagers, the shop war and misprints; `council.ts` has bylaws, and `OBEYED`, what one person does to keep to a particular law; `court.ts` holds cases as data: `was` matches the headline that is taken to court (renaming a headline breaks its case), then the hearing and what comes of the sentence, ending in `friends`, `truce`, `sour` or `wrong`; `armbands.ts` is the middle of the case about a bylaw nobody else will break, one per bylaw (a bylaw without one does not go to court); `smallads.ts` has adverts and corrections that are answered over several editions, and `smallads2.ts` the single ones, all matched to a headline by regex (renaming a headline breaks them); `business.ts` has the council's own two-month affairs as data; `obituaries.ts` has obituaries for objects, matched by headline regex like the echoes; `weather.ts` has the forecast and Lucinda's grudge as data; `letters.ts` holds arguments on the letters page as data (letters in order, how they end, what comes of them; `needs` makes one a sequel). `memory.ts` is the long memory: `MEMORIES` are small promises that return 75 or more days later, `ECHOES` are old headlines (matched by regex, so renaming a headline breaks its echo) that return.
  - `repetition.ts` scores how alike headlines are, for the simulator and tests.
- `src/ui/` `main.ts` (state, clock, clicks), `map.ts` (SVG town), `panel.ts` (paper, life stories, events), `figures.ts` (people).
- `test/town.test.ts` sense and structure. `test/year.test.ts` runs whole years. `test/repetition.test.ts` limits similar headlines: if it fails, add material or lengthen a cooldown; never raise the limits.

## Conventions
- Storylines call `w.emit(...)` with `cause`, then `w.later(...)` for what follows. The cause feeds life stories and the paper's background lines.
- `gist` is one past-tense clause, no capital or full stop; it must read well after "when" and "because". Details go in `body`.
- Use pronoun tokens, and past-tense or `{a.is}/{a.has}/{a.was}` verbs after `{a.they}`: some residents are "they".
- Use `w.pick(key, pool)` for text so a pool is exhausted before it repeats.
- The magistrate is always `edith`. `inCourt` pairs are left alone by feuds, and a bylaw being served is marked `sub judice:`. `left:boat`, `left:statue` and `left:sign` in the memo are drawn on the map.
- A starter's `rest` also delays its first run, so `rest: 350` means never before day 251. Keep yearly limits in the memo.
- The mayor changes: read `w.mayor`. `installMayor` swaps title and job; `Resident.before` keeps the old ones.
- The goose's whereabouts are `memo.goose` (index into PLACES); the map reads it too.

## Known problems
- Over a full year older jokes come round again: about 2% of headlines resemble one from the previous 30 days, but about 47% resemble some earlier one. Worst are feud steps, the goat eating laws, and bad ideas returning with "Again,".

## Next up
v0.1 and v0.2 are merged and tagged on `main`; the GitHub Pages setup is on `build` for the owner to merge. **Do not touch `main`**; work on `build`.

Round 5 (adverts and corrections with owners, court endings other than friendship) is finished. Options offered, own pick first:
1. **The second half of the year.** By December almost half of the headlines resemble an earlier one. The owner wants new developments, not the same story with a reworded headline: what recurs should move on because the town remembers the first time. Start with the feud escalations (moat, map, band, statue), which can now remember what the court did about the last one, then ideas tried "again" and the goat. Add a full-year limit to the repetition test.
2. **Appeals.** Philippa Snead has little to do since the sentences came in. She takes one case a season to appeal, on grounds that are correct and make things worse for her client. The cases that ended in a truce or with both wrong are the ones to reopen.
3. **Upper Wickling answers back.** The rival town has sent a sign. It could have its own newspaper, quoted in ours, which reports the same events differently and is usually right.

Owner's feedback so far: see HUMOR.md. Endings should be as good as the letters; no puns in adverts; test whole years; obituaries stay rare; court stays petty.
Unfinished ideas: "The matter dates to..." background lines and the "in the general sense" comments are the most formulaic part of the paper; stock closing lines on retried ideas ("would not be told about it", about 20 times a year) are the most repeated sentences; the grudge happens once per town, so year two has only its closing asides; more echoes of old events, which are cheap to add; more things left on the map.
