import type { Starter, World } from '../world.ts'
import type { Resident, TownEvent } from '../types.ts'
import { discover } from './secrets.ts'
import { gooseGoes } from './animals.ts'

interface Bit { h: string; b: string; g: string }
const CALLED: Bit[] = [
  { h: 'Election Called After Mayor Asks If Anyone Has Any Questions', b: 'There is to be an election. {m} asked a public meeting whether there were any questions, and {b} asked “why you?”. {m} replied that this was a very good question, and by the end of the evening had lost control of it.', g: '{b} caused an election by asking {m} “why you?”' },
  { h: 'Vote of No Confidence Passed Around Room', b: '{b} has forced an election by passing a note round the council chamber which read “do we have confidence in the mayor?”, with two boxes. {m} ticked one before realising. The town votes in nine days.', g: '{b} forced an election by passing a note, which {m} accidentally ticked' },
  { h: 'Mayor’s Chair Found Empty; Election Follows', b: '{m} went out for a sandwich on Monday and returned to find that {b} had declared the office vacant. The clerk has checked, and there is a rule about sandwiches. An election has been called.', g: '{b} declared the mayor’s office vacant while {m} was getting a sandwich' },
]
/** {p} is what they promise, {r} what happens if they win. */
const PROMISES: { p: string; done: Bit; law?: [string, string] }[] = [
  { p: 'a second Thursday each week', done: { h: 'Second Thursday Introduced', b: '{a} has kept {a.their} promise of a second Thursday. It took place yesterday, between Thursday and Friday, and was much like the first. {b} has worked both and would like to know about pay.', g: '{a} introduced a second Thursday, and {b} worked both' } },
  { p: 'a lower pond', done: { h: 'Pond Lowered; Ducks Now Further Down', b: 'The pond has been lowered by two feet, as promised by {a} during the campaign. Nobody had asked for it, but there was applause. {b} was standing in it at the time and has been awarded a rope.', g: '{a} lowered the pond with {b} in it' } },
  { p: 'free hats', done: { h: 'Free Hats All One Size, and It Is Wrong', b: '{a} has delivered on {a.their} pledge of free hats. All fifty are the same size, which fits only {b}, who now has to go everywhere looking like a policy.', g: '{a} gave out free hats that fitted only {b}' }, law: ['hats issued by the town must be worn or explained', 'being bareheaded without a reason'] },
  { p: 'toughness on fog', done: { h: 'Crackdown on Fog Begins', b: '{a} has begun the promised crackdown on fog. {b} was appointed to lead it and set off on Tuesday with a fan. {b.They} {b.has} not been seen since, though {b.they} can be heard, making progress.', g: '{a} sent {b} into the fog with a fan' } },
  { p: 'a statue of everybody', done: { h: 'First of Fifty Statues Unveiled', b: '{a} has unveiled the first of the fifty statues promised at the election. It is of {b}, who was nearest. The money has run out. {b} walks past {b.themself} twice a day and says that it is hard on the knees.', g: '{a} put up the first of fifty statues, and the money ran out at {b}' } },
  { p: 'a town slightly further to the right', done: { h: 'Town Moved Slightly to Right', b: 'The town is to be moved four inches to the right, honouring a pledge by {a}. Work began with {b}’s house, and has stopped there. {b} is now four inches closer to a family {b.they} had been managing to avoid.', g: '{a} moved {b}’s house four inches to the right' } },
  { p: 'shorter winters', done: { h: 'Winter Officially Shorter by One Day', b: '{a} has abolished the ninth of February, in line with {a.their} promise of shorter winters. It is {b}’s birthday. {b} has asked how old {b.they} {b.is} now, and the matter has gone to committee.', g: '{a} abolished {b}’s birthday to shorten the winter' } },
  { p: 'an end to Mondays, subject to review', done: { h: 'Mondays Abolished, Subject to Review', b: 'As promised, {a} has ended Mondays. The first Tuesday to come straight after a Sunday was described by {b} as “a Monday, but with nobody admitting it”. The review is due on a Monday, and so cannot be held.', g: '{a} abolished Mondays, and {b} noticed no difference' } },
]
const RESULTS: Bit[] = [
  { h: '{a} Elected; Goose Second', b: '{a} is the new mayor, with {x} votes. {b} received {y}. The goose, which had not stood, was second with {z}, and spent the evening on the steps of the town hall while its supporters urged calm.', g: '{a} was elected mayor with {x} votes, narrowly ahead of the goose' },
  { h: 'New Mayor Chosen in High Winds', b: '{a} has been elected by {x} votes to {y}, with {z} for the goose. {b}, who had written only one speech, gave it anyway. It thanked everyone for {b.their} victory, and there was some cheering, out of tidiness.', g: '{a} was elected mayor, and {b} gave a victory speech regardless' },
]
const HELD: Bit[] = [
  { h: 'Mayor Returned; Said to Be Surprised', b: '{a} has been re-elected with {x} votes. {b} had {y}, and the goose, which was not on the ballot, {z}. {a} said that the people had spoken, and that {a.they} would now be going through the handwriting.', g: '{a} was re-elected, and began going through the handwriting' },
  { h: '{a} Holds Office After Goose Splits Vote', b: '{a} remains mayor with {x} votes, after {z} people who would have voted for {b} preferred the goose. {b} ended on {y}. {b.They} {b.has} asked to see the goose’s manifesto, and was shown the goose.', g: '{a} remained mayor because the goose split {b}’s vote' },
]
const DEBATE: Bit[] = [
  { h: 'Candidates’ Debate Won by Cough', b: 'The election debate was held last night in front of a full hall. {a} promised {p}. {b} promised {q}. A cough from the back was felt by many to be the most honest contribution, and has been asked to stand.', g: '{a} and {b} held a debate, promising {p} and {q} respectively' },
  { h: 'Candidates Agree on Everything, Shake Hands, Regret It', b: '{a}, who is promising {p}, and {b}, who is promising {q}, found at last night’s debate that they could do both. There was a long pause. Each then accused the other of having started it.', g: '{a} and {b} accidentally agreed with each other at the election debate' },
  { h: 'Slogans Unveiled', b: '{a}’s campaign for mayor has adopted the slogan “{a.last}: {p}”. {b}’s posters promise {q}, and were put up over {a}’s, which show through. In several places the town now appears to be promised something quite specific and very strange.', g: '{b} put up election posters over the top of {a}’s' },
]

/** Hands over the chain of office. The new mayor keeps the day job; the old one gets it back. */
export function installMayor(w: World, a: Resident): void {
  const old = w.get(w.mayor)
  if (old === a) return
  const plain = old.before ?? { title: 'Ms.', job: 'the former mayor', role: 'Former Mayor' }
  Object.assign(old, plain); delete old.before
  a.before = { title: a.title, job: a.job, role: a.role }
  a.job = a.id === 'constance' ? 'the mayor, again' : `the mayor and ${a.job.replace(/^(the|an?) /, '')}`
  a.title = 'Mayor'; a.role = 'Mayor'
  w.mayor = a.id
}

export function callElection(w: World, b: Resident, cause?: TownEvent): void {
  const m = w.get(w.mayor)
  const c = w.pick('called', CALLED)
  const e = w.emit({ kind: 'election', section: 'Council', place: 'hall', who: { b, m }, head: c.h, body: c.b, gist: c.g, cause, weight: 8, fame: 'the election' })
  w.resent(m, b, e, 45)
  const [p, q] = [w.pick('promise', PROMISES), w.pick('promise', PROMISES)]
  w.book(10, m, b)
  w.later('debate', 4, () => {
    const d = w.pick('debate', DEBATE)
    const e2 = w.emit({ kind: 'debate', section: 'Council', place: 'hall', who: { a: m, b }, vars: { p: p.p, q: q.p }, head: d.h, body: d.b, gist: d.g, cause: e, weight: 6 })
    if (w.rng.chance(0.6)) w.later('dirt', 1, () => { w.memo.delete('discovery'); discover(w, w.rng.chance(0.5) ? m : w.get('felix'), b.secretOut === undefined ? b : m, e2) })
    w.later('poll', 5, () => {
      let x = 0, y = 0, z = 0
      for (const r of w.residents) {
        if (r === m) { x++; continue }
        if (r === b) { y++; continue }
        // People vote for whoever they mind least, or for the goose.
        const [f, g] = [w.feeling(r, m) + w.rng.int(-25, 25), w.feeling(r, b) + w.rng.int(-25, 25)]
        if (Math.max(f, g) < -4) z++
        else if (f >= g) x++
        else y++
      }
      const won = y > x
      const [a, l] = won ? [b, m] : [m, b]
      const [hi, lo] = won ? [y, x] : [x, y]
      const t = won ? (z > lo && z < hi ? RESULTS[0]! : RESULTS[1]!) : w.pick('held', HELD)
      const e3 = w.emit({ kind: 'result', section: 'Council', place: 'hall', who: { a, b: l }, vars: { x: hi, y: lo, z }, head: t.h, body: t.b, gist: t.g, cause: e2, weight: 10, fame: 'the election', fameTo: 'b' })
      if (won) installMayor(w, b)
      w.resent(l, a, e3, 45)
      if (w.rng.chance(0.4)) w.later('goose', 1, () => gooseGoes(w, a, e3))
      const pledge = won ? q : p
      w.later('pledge', w.rng.int(4, 9), () => {
        const v = w.someone(() => 1, [a])
        const e4 = w.emit({ kind: 'pledge', section: 'Council', place: 'hall', who: { a, b: v }, head: pledge.done.h, body: pledge.done.b, gist: pledge.done.g, cause: e3, weight: 7, fame: `the promise of ${pledge.p}` })
        w.resent(v, a, e4, 40)
        if (pledge.law) w.motions.push({ law: pledge.law[0], breach: pledge.law[1], by: a.id, cause: e4.id })
      })
    })
  })
}

export const election: Starter[] = [{
  name: 'election', rest: 62, weight: w => (w.day < 10 + (w.seed % 23) ? 0 : 1.5),
  run: w => {
    const m = w.get(w.mayor)
    const g = w.grudges.filter(g => g.to === m.id && !['ivor', 'philippa'].includes(g.from)).sort((x, y) => y.heat - x.heat)[0]
    if (g) callElection(w, w.get(g.from), w.event(g.event))
    else callElection(w, w.someone(w.like('schemer', 'proud'), [m]))
  },
}]
