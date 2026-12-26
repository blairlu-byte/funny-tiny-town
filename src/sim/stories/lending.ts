import type { Resident, TownEvent } from '../types.ts'
import type { Starter, World } from '../world.ts'
import { listOf, num, shortName } from '../text.ts'

/** Things that get lent, and what has become of them by the time they are asked for. {z} has it last. */
interface Thing { it: string; why: string; at: string; fate: string; end: string; gist: string }
const THINGS: Thing[] = [
  { it: 'wheelbarrow', why: 'to move something “barrow-shaped”', at: 'allotments', fate: 'Wheelbarrow Found Planted', end: 'It was at the bottom of {z}’s garden with geraniums in it and has won a prize. {z} says that the wheel has taken root. {a} may visit.', gist: '{z} had planted geraniums in {a}’s wheelbarrow and won a prize with it' },
  { it: 'ladder', why: 'for “about ten minutes”', at: 'else', fate: 'Ladder Returned as Two Shorter Ladders', end: 'It was with {z}, who had sawn it in half so as to be able to lend it to more people. {a} has been given back the bottom, and says that it was always the top {a.they} liked.', gist: '{z} had sawn {a}’s ladder in half to lend it to more people' },
  { it: 'punch bowl', why: 'for a party that {a} was not told about', at: 'pub', fate: 'Punch Bowl Has Goldfish', end: 'It was on {z}’s sideboard with a goldfish in it. The fish is called {a.first}, by coincidence, {z} said. {a} looked at it for some time and has let it keep the bowl.', gist: '{a}’s punch bowl was found with a goldfish in it, belonging to {z}' },
  { it: 'hedge trimmer', why: 'to “tidy one twig”', at: 'square', fate: 'Hedge Trimmer Located by Following Hedges', end: 'It was traced to {z} by walking along the damage. {z} said that once {z.they} had started there had not seemed to be a natural place to stop. It is hot, and there are no hedges on that side.', gist: '{z} was found with {a}’s hedge trimmer at the end of a trail of ruined hedges' },
  { it: 'tuba', why: 'to see what it weighed', at: 'theatre', fate: 'Tuba Contains Second, Smaller Tuba', end: 'It was in {z}’s loft and had a cornet stuck in it. Nobody will say whose. {a} has been advised that the two can be separated only by an expert or a very loud note.', gist: '{a}’s tuba came back from {z} with a cornet stuck in it' },
  { it: 'fondue set', why: 'for “a bit of a do”', at: 'tearoom', fate: 'Fondue Set Found Full, Has Been for Some Time', end: 'It was in {z}’s shed, under a cloth, still in use from the spring. {z} asked whether {a} wanted it back as it was. {a} has made {z.them} a present of it, from the gate.', gist: '{z} still had {a}’s fondue set, with the fondue in' },
  { it: 'trestle table', why: 'to put another table on', at: 'church', fate: 'Table Had Become Load-Bearing', end: 'It was found holding up {z}’s back bedroom. {z} said that they had grown used to one another. {a} was invited to take it, and shown what would come with it.', gist: '{a}’s trestle table was found to be holding up {z}’s house' },
  { it: 'good umbrella', why: 'until the rain stopped, which it had', at: 'square', fate: 'Umbrella Recovered Inside Out', end: '{z} had it, and had been using it as a dish to receive television. {z.They} could get four channels and, in the wind, a fifth. {a} stayed for a programme about otters.', gist: '{z} had been using {a}’s umbrella to receive television' },
  { it: 'bicycle', why: 'to go to the end of the road', at: 'garage', fate: 'Bicycle Rides Past Owner', end: 'It went past {a} on Sunday with {z} on it, ringing the bell. {z} had painted it, named it and entered it for a race. {a} was asked to stand back, as it frightened easily now.', gist: '{z} rode past {a} on {a}’s own bicycle, repainted' },
  { it: 'wedding hat', why: 'for a funeral', at: 'church', fate: 'Hat Returned Larger', end: 'It had been to two funerals, a court case and Upper Wickling. {z} had let it out. {a} tried it on and could be heard from inside asking who was there.', gist: '{z} returned {a}’s hat several sizes larger' },
  { it: 'set of matching chairs', why: 'for six people, five of whom did not exist', at: 'hall', fate: 'Six Chairs Come Back as Five and a Stool', end: 'They were at {z}’s. One had “gone”, {z} said, and asked for that to be left there. {a} has been given a stool and a look, and is choosing which guest to stop inviting.', gist: '{z} returned {a}’s six chairs as five and a stool' },
  { it: 'telescope', why: 'to look for a different telescope', at: 'square', fate: 'Telescope Found Pointing at Owner', end: 'It was in {z}’s upstairs window, trained on {a}’s house. {z} said that {z.they} had been trying to see whether {a} was in, so as to bring it back, and that it had been about to happen for five weeks.', gist: '{z} had been using {a}’s telescope to see whether {a} was in' },
]
const LENT = [
  { h: '{it} Lent', b: '{a} has lent {b} {a.their} {it} {why}. There was a handshake. {a} said that {a.they} would like it back, and {b} said “of course” in a way that {a} has been turning over ever since.' },
  { h: '{b} Borrows {it}', b: '{b} has borrowed a {it} from {a}, {why}. {b.They} will return it on Friday. {b.They} did not say which Friday, and it was {a} who drew this to our attention.' },
  { h: 'Loan of {it} Agreed at Gate', b: '{a} let {b} have the use of {a.their} {it} {why}, after a conversation at the gate in which {a.they} said “no, no, it’s fine” four times, getting quieter.' },
  { h: 'Neighbourly Gesture Involves {it}', b: '{b} admired {a}’s {it} for so long on Saturday that {a} heard {a.themself} offering to lend it, {why}. {b} had it over the fence before the sentence was finished.' },
  { h: 'Receipt Requested for {it}', b: '{a} has let {b} take away {a.their} {it}, {why}, and asked {b.them} to sign for it. {b} signed “{a.first}”. Nobody noticed until later, when it was held up to the light.' },
  { h: '{it} Leaves Home for First Time', b: '{a} stood at the window and watched {b} carry off {a.their} {it}, {why}. {a.They} had put a label on it. {b} waved with the hand that should have been holding the other end.' },
]
const ASKED = [
  { h: 'Search for {it} Reaches Fourth House', b: '{a} asked {b} for {a.their} {it} back on Monday. {b} had lent it on, and so had everyone since: it has been through the hands of {chain}. {a} is following it from door to door and has been given tea at each, which is slowing {a.them} down.', g: '{a} set off from door to door after a {it} that had been lent on by {b}' },
  { h: 'Borrowed {it} Turns Out to Have Been Borrowed', b: '{b} has admitted that {b.they} cannot return {a}’s {it}, as {b.they} no longer {b.has} it. It went to {chain}, in that order. Each of them described it to {a} as “mine, but you’re welcome to it”.', g: '{b} admitted having lent out {a}’s {it}, which {b.they} had borrowed' },
  { h: 'Whole Street Implicated in {it}', b: 'An attempt by {a} to recover {a.their} {it} from {b} has so far uncovered {n} people who have had it and none who has it. They are {chain}. A chart has been made, with string.', g: '{a} made a chart, with string, of everyone who had borrowed {a.their} {it}' },
  { h: 'Owner of {it} Shown Photograph of {it}', b: '{a} went to {b} to collect {a.their} {it} and was shown a photograph of it instead. It had been taken at a party given by the next person to have it. The complete list is {chain}. In the picture everyone looks very happy.', g: '{a} asked {b} for {a.their} {it} and was shown a photograph of it having a nice time' },
  { h: 'Paper Trail for {it} Is Mostly Hearsay', b: 'Asked by {a} where the {it} had got to, {b} said that {b.they} had passed it to {chain}, or that they had passed it to one another. {n} separate people have now told {a} that it was “just here”, and pointed.', g: '{a} was told by several people that {a.their} {it} had been “just here”' },
  { h: 'Return of {it} Would Now Need {n} Signatures', b: '{b} says that {b.they} would give {a} back the {it} at once, if it were only {b.theirs} to give. It has been through {chain}, who each have a claim to it, one of them by marriage. {a} has asked whether {a.they} may at least borrow it.', g: '{a} asked to borrow {a.their} own {it} back from {b}' },
]

export function lend(w: World, a: Resident, b: Resident, cause?: TownEvent): void {
  const t = w.pick('thing', THINGS)
  const base = { it: t.it, why: t.why.replace('{a}', shortName(a)) }
  const l = w.pick('lent', LENT)
  const e = w.emit({ kind: 'lent', section: 'Society', place: t.at, who: { a, b }, vars: base, head: l.h, body: l.b, gist: '{a} lent {b} a {it}', cause, weight: 3 })
  w.warm(a, b, 10)
  const chain = [b]
  const passOn = (last: TownEvent) => {
    const from = chain.at(-1)!
    const to = w.someone(r => Math.max(1, 30 + w.feeling(from, r)), [a, ...chain])
    chain.push(to)
    const e2 = w.emit({
      kind: 'lentOn', section: 'Society', place: t.at, who: { b: from, c: to }, vars: base, cause: last, weight: 2, head: '{it} Moves On', body: '{b} has lent {c} a {it}, which is not {b.theirs}.',
      gist: w.pick('lentOn', ['{b} lent {c} a {it} that belonged to somebody else', '{c} borrowed a {it} from {b}, who had borrowed it', '{b} passed a borrowed {it} to {c} and called it “a spare”', '{c} was given the use of a {it} by {b}, who said not to worry whose it was']),
    })
    if (chain.length < 3 + w.rng.int(0, 2)) w.later('lentOn', w.rng.int(3, 6), () => passOn(e2))
    else w.later('asked', w.rng.int(3, 7), () => ask(e2))
  }
  const ask = (last: TownEvent) => {
    const x = w.pick('asked', ASKED)
    const z = chain.at(-1)!
    const people = Object.fromEntries(chain.slice(1).map((r, i) => [`p${i}`, r]))
    const vars = { ...base, n: num(chain.length), chain: listOf(chain.slice(1).map(shortName)) }
    const e3 = w.emit({ kind: 'askedBack', section: 'Society', place: 'square', who: { a, b, ...people }, vars, head: x.h, body: x.b, gist: x.g, cause: [e, last], weight: 5 })
    w.resent(a, b, e3, 38)
    w.later('fate', w.rng.int(2, 4), () => {
      const e4 = w.emit({ kind: 'recovered', section: 'Society', place: 'square', who: { a, z }, vars: base, head: t.fate, body: `The {it} that {a} has been looking for since it was lent out in good faith has been found. ${t.end}`, gist: t.gist, cause: e3, weight: 6, fame: `the ${t.it}`, fameTo: 'z' })
      w.resent(a, z, e4, 40)
      if (w.rng.chance(0.5)) w.motions.push({ law: 'nothing borrowed may be lent', breach: 'lending a thing that was borrowed', by: a.id, cause: e4.id })
    })
  }
  w.later('lentOn', w.rng.int(3, 7), () => passOn(e))
}

export const lending: Starter[] = [{
  name: 'lend', rest: 15, weight: () => 2,
  run: w => {
    const a = w.someone(r => (w.isBusy(r) ? 0 : w.like('kind', 'proud', 'pedantic')(r)))
    lend(w, a, w.someone(r => (r.partner === a.id ? 0 : 40 + w.feeling(a, r)), [a]))
  },
}]
