import type { Starter, World } from '../world.ts'
import type { Resident, TownEvent } from '../types.ts'
import { goToCourt } from './court.ts'
import { fallFor } from './romance.ts'

/** {j} judges, {a} wins, {b} does not. */
interface Contest { name: string; at: string; soon: [string, string]; won: [string, string, string]; fans?: string[] }
const CONTESTS: Contest[] = [
  { name: 'the marrow show', at: 'allotments', fans: ['edith', 'cuthbert', 'gareth'], soon: ['Marrow Show on Saturday; Marrows Informed', 'The marrow show takes place on Saturday, and will be judged by {j}. {b} has been sleeping beside {b.their} entry. {a} has been heard reading to {a.theirs}, and it is thought to be further on in the book.'],
    won: ['Marrow Wins by Being Looked at Longest', '{a} has won the marrow show. {j} looked at the winning entry for eleven minutes, and at {b}’s for as long as it took to walk past. {b} has asked to see the notes. They say “big” and “less big”.', '{a} beat {b} in the marrow show, judged by {j}'] },
  { name: 'the silence competition', at: 'library', soon: ['Silence Competition Announced Quietly', 'A competition to find the town’s quietest resident will be held in the library on Saturday, with {j} listening. {a} and {b} are both entered, and have each said a great deal about it.'],
    won: ['Silence Contest Won Under Protest, Silently', '{a} has won the silence competition after nine hours. {b} was disqualified by {j} for swallowing “in a manner that made a point”. {b} disputed this, which {j} said was more or less what {j.they} had meant.', '{a} won the silence competition after {b} was disqualified for swallowing'] },
  { name: 'the scarecrow contest', at: 'farm', soon: ['Scarecrows to Be Judged on Menace', 'Entries for the scarecrow contest close on Friday. {j} will be judging on menace, straw and backstory. {b}’s is a pirate. {a} has declined to describe {a.theirs} but has asked for a clear line of sight to the crows.'],
    won: ['Winning Scarecrow Was Person Waiting for Friend', 'First prize for a scarecrow has gone to {a}, who had not finished {a.their} entry, and was standing in the field waiting for somebody. {j} praised the “weary realism”. {b}, whose pirate came second, has asked that {a} be made to stay there all week like the others.', '{a} won the scarecrow contest by standing in a field, ahead of {b}’s pirate'] },
  { name: 'the raft race', at: 'pond', soon: ['Raft Race to Cross Pond, If It Can', 'The raft race is on Saturday. The pond is forty feet across, and the record is a day and a half. {j} will hold the watch. {a} is relying on barrels, and {b} on a feeling.'],
    won: ['Raft Race Won on Foot', '{a} has won the raft race, having got out and walked. The water came up to {a.their} knees. {b} remained seated on a sinking door, saluting, until {j} told {b.them} that it was over. The rules are silent on walking.', '{a} won the raft race by getting off and walking past {b}'] },
  { name: 'the pub quiz final', at: 'pub', soon: ['Quiz Final to Test Knowledge, Patience', 'The final of the pub quiz will be on Saturday, between {a} and {b}. {j} has set the questions and has asked that nobody look anything up, as {j.they} did not.'],
    won: ['Quiz Decided by Wrong Answer to Wrong Question', '{a} has won the quiz final on a tie-break. Asked for the capital of Peru, {a} said “Tuesday”, which was the answer on {j}’s card. {b} had said Lima, and has been bringing an atlas to places.', '{a} beat {b} in the quiz final with the answer “Tuesday”'] },
  { name: 'the pie-eating contest', at: 'pub', soon: ['Pie-Eating Contest Seeks Pies', 'The annual pie-eating contest is on Saturday, with {j} in the chair. {a} has been in training. {b} is relying on natural talent and has asked what is in them, and been told that this is not that kind of contest.'],
    won: ['Pie Contest Won in Early Afternoon, Regretted by Evening', '{a} has won the pie-eating contest with nineteen. {b} stopped at eighteen to make a remark. {j} presented the winner with a pie. {a} is reported to be comfortable, and facing a wall.', '{a} ate one more pie than {b}'] },
  { name: 'the best-kept front garden', at: 'square', soon: ['Front Gardens to Be Inspected Without Warning on Saturday at Ten', '{j} will be making a surprise inspection of front gardens on Saturday at ten. {b} has cut {b.their} lawn with scissors. {a} has put out a gnome, taken it in again, and been seen consulting it.'],
    won: ['Garden Prize Goes to House With No Garden', 'The prize for the best front garden has been won by {a}, who does not have one. {j} admired its “restraint”. {b}, who has been on {b.their} knees since February, was highly commended, and has put the certificate under a pot.', '{a} won best front garden without having one, and {b} was highly commended'] },
  { name: 'the lookalike contest', at: 'theatre', soon: ['Lookalike Contest Does Not Say of Whom', 'A lookalike contest is to be held at the Playhouse on Saturday. {j}, who is judging, forgot to put on the poster who it is that people should look like. {a} and {b} have entered anyway, and are both growing something.'],
    won: ['Lookalike Contest Won by Doing Nothing', '{a} has won the lookalike contest. {j} said that the likeness was “uncanny”, but would not say to whom. {b} came last, as {b.themself}. {b.They} had thought that this was a safe choice.', '{a} won the lookalike contest, and {b} came last as {b.themself}'] },
  { name: 'the egg-and-spoon race', at: 'school', soon: ['Egg-and-Spoon Race Reinstated After Inquiry', 'The adults’ egg-and-spoon race returns on Saturday, eleven years after the incident. {j} will inspect all spoons. {a} and {b} have both been seen in the lane at dawn with an egg, not greeting each other.'],
    won: ['Egg-and-Spoon Champion Had Glue, Admits Glue', '{a} came first in the egg-and-spoon race and was asked by {j} to put down the egg. {a.They} could not. There being no rule on glue, the result stands. {b}, second, has been holding a perfectly loose egg since three o’clock and will not let go of it.', '{a} won the egg-and-spoon race with glue, beating {b}'] },
  { name: 'the shouting championship', at: 'farm', soon: ['Shouting Championship to Be Heard Widely', 'Residents may enter the shouting championship by saying so at the farm. {j} has registered {a} and {b} without leaving the house. Upper Wickling has asked what time it will be over.'],
    won: ['Shouting Won by Accident', 'The shouting championship was won by {a}, who had trodden on a rake on the way to the platform. {j} gave it ninety-eight. {b} had prepared “Oi”, and it was felt to lack conviction. {a}’s time in the surgery was described as a lap of honour.', '{a} won the shouting championship by treading on a rake, and beat {b}'] },
]
const PROTEST = [
  { h: 'Result of Contest Questioned at Length', b: '{b} has lodged an objection to the result of {name}, saying that {j}, who judged it, has always favoured {a}. {j} has denied this and called {a} “a very fine person, with lovely hands”.', g: '{b} accused {j} of favouring {a} in {name}' },
  { h: 'Loser Demands Recount of One', b: '{b} has asked for {name} to be run again, with a different judge, on a different day, and without {a}. {j} has replied that this would be a walk. {b} said that {b.they} would accept a walk.', g: '{b} demanded that {name} be held again without {a}' },
  { h: 'Trophy Taken Home by Wrong Person, Knowingly', b: 'The trophy for {name} is at {b}’s house, although it was {a} who won. {b} said that {b.they} had only been keeping it safe. It has been engraved. {j} is trying to remember how it was spelled.', g: '{b} took home {a}’s trophy from {name} and had it engraved' },
  { h: 'Second Place Celebrated Aggressively', b: '{b}, runner-up in {name}, has held a parade. It went past {a}’s house three times. The band had learned one tune, which was the one for winners, and {j} was made to wave.', g: '{b} held a parade for coming second to {a}' },
  { h: 'Judge of Contest Found to Have Slept Through Contest', b: 'It has been alleged by {b} that {j} was asleep for most of {name}. {j} said that {j.they} had been listening. {a}, the winner, said that it was the first {a.they} had heard of it, in a voice that woke {j}.', g: '{b} alleged that {j} had slept through {name}' },
]

function hold(w: World, cause?: TownEvent): void {
  const c = w.pick('contest', CONTESTS)
  const keen = (r: Resident) => (c.fans?.includes(r.id) ? 12 : w.like('competitive', 'proud')(r))
  const [x, y] = (() => { const x = w.someone(keen); return [x, w.someone(r => keen(r) + (w.grudge(x, r) ? 6 : 0), [x])] })()
  const j = w.someone(r => (r.partner === x.id || r.partner === y.id ? 0.2 : 1), [x, y])
  // Judges are fair, in that everybody knows whom they like.
  const [a, b] = w.feeling(j, x) + w.rng.int(-15, 15) >= w.feeling(j, y) ? [x, y] : [y, x]
  const base = { section: 'Sport' as const, place: c.at, vars: { name: c.name }, about: c.name }
  const e = w.emit({ ...base, kind: 'contestSoon', who: { a, b, j }, head: c.soon[0], body: c.soon[1], gist: `{a} and {b} entered ${c.name}`, cause, weight: 4 })
  w.laterOn('contest', 'Saturday', () => {
    const g = w.grudge(j, b)
    const why = g ? ` It should be recorded that {j.first} and {b.first} have not been on good terms since ${w.event(g.event).gistShort}.` : ''
    const e2 = w.emit({ ...base, kind: 'contest', who: { a, b, j }, head: c.won[0], body: c.won[1] + why, gist: c.won[2], cause: g ? [e, w.event(g.event)] : e, weight: 7, fame: c.name })
    w.resent(b, a, e2, 38)
    if (w.rng.chance(0.65)) w.later('protest', w.rng.int(1, 3), () => {
      const p = w.pick('protest', PROTEST)
      const e3 = w.emit({ ...base, kind: 'protest', who: { b, a, j }, head: p.h, body: p.b, gist: p.g, cause: e2, weight: 5 })
      w.resent(b, j, e3, 34); w.resent(a, b, e3, 28)
      if (w.has(b, 'litigious', 'stubborn') && w.every('court', 10)) goToCourt(w, b, j, e3)
      else if (w.rng.chance(0.25)) w.later('champion', 3, () => fallFor(w, j, a, e2))
    })
  }, 3, 14)
}
export const contests: Starter[] = [{ name: 'contest', rest: 14, weight: () => 2.4, run: w => hold(w) }]
