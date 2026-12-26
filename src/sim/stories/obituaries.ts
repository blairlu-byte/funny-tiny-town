import { monthDay } from '../calendar.ts'
import type { Resident, TownEvent } from '../types.ts'
import type { Starter, World } from '../world.ts'

/**
 * Obituaries for objects. Each one is for an object that a printed story was about: `was` finds the story.
 * For a thing that was lent, {a} owned it, {b} borrowed it, {c} had it next and {z} had it last; {lent} is the day it left home.
 * Otherwise {a} and {b} are the people in the story, in order. {date} is the day of the story.
 */
interface Obituary { was: RegExp; /** Days to wait after the story, if more than a month. */ gap?: number; what: string; at: string; h: string; b: string; g: string; friends?: [string, string] }
export const OBITUARIES: Obituary[] = [
  {
    was: /^Ladder Returned as Two/, what: 'the ladder', at: 'else', h: 'The Ladder, Latterly Two Ladders', friends: ['a', 'z'],
    b: 'The ladder belonging to {a} has come to the end of its useful life, and so has the other one. It was whole when {b.full} borrowed it on {lent}, for about ten minutes. {c.full} had it next, and then {z.full}, who sawed it in half so that more people could have a turn. {a} was given back the bottom. {a.They} stood on it on Sunday to reach a shelf, and the shelf is also mentioned here. {z} brought the top half round the same evening. The two were laid end to end in the shed, and {z} stayed to hold the torch.',
    g: '{a} and {z} laid both halves of the ladder end to end in the shed',
  },
  {
    was: /^Wheelbarrow Found Planted/, what: 'the wheelbarrow', at: 'allotments', h: 'The Wheelbarrow, Prizewinner',
    b: 'The bottom has gone out of the wheelbarrow. It belonged to {a} and was a working barrow until {lent}, when {b.full} took it away to move something described as barrow-shaped. {b} has been asked again what that was and would rather not go back over it. It went from there to {c.full}, and then to {z.full}, who gave it geraniums and an easier life. It gave way on Tuesday night under its own first prize. {a} has asked for the wheel. {z} explained that it is mostly root now, and {a} said that {a.they} would take it as it was.',
    g: 'the bottom went out of {a}’s wheelbarrow, and {a.they} asked {z} for the wheel',
  },
  {
    was: /^Punch Bowl Has Goldfish/, what: 'the punch bowl', at: 'pub', h: 'The Punch Bowl',
    b: 'The punch bowl cracked on Monday in the kitchen of {z.full}, during a change of water. It is survived by a goldfish. {a}, whose bowl it was, had lent it to {b.full} on {lent} for a party that {a.they} {a.was} not told about. It then went to {c.full}, who also had people round. {a} did not hear about that one until this newspaper rang for a few words. {z} has offered to pay for the bowl. {a} said that there was no need for money, and that {a.they} would like a list of who went.',
    g: '{a}’s punch bowl cracked, and {a.they} asked for a list of everyone who had been to the parties',
  },
  {
    was: /^Hedge Trimmer Located/, what: 'the hedge trimmer', at: 'square', h: 'The Hedge Trimmer', friends: ['a', 'z'],
    b: '{a}’s hedge trimmer stopped on Saturday in the middle of a hedge. It had been borrowed on {lent} by {b.full}, to tidy one twig. The twig is still there. {b} says that it looked better once it had some space around it. After {c.full} had finished with the trimmer it passed to {z.full}, who could not find a natural place to stop, and did four streets. {z} was finishing off the last hedge with {a}’s permission when the trimmer found a place by itself. A few friends gathered on Sunday. They stood behind the half that is left, as there was a wind.',
    g: '{a}’s hedge trimmer stopped for good halfway along a hedge, with {z} holding it',
  },
  {
    was: /^Tuba Contains Second/, what: 'the tuba', at: 'theatre', h: 'The Tuba, and a Cornet',
    b: 'The tuba belonging to {a} gave its last note on Friday, and the note came out as a cornet. {a} had lent the tuba to {b.full} on {lent}. When it came back from {z.full} there was a cornet stuck in it, which nobody in the matter would admit to. An expert had advised one loud note. The tuba split along the seam. The cornet went through a window at the home of {c.full}, who held it up and asked whose it was. {b} said “Mine” before {b.they} could stop {b.themself}. {b.They} {b.has} been asked about the window.',
    g: '{a}’s tuba split, and the cornet inside it turned out to be {b}’s',
  },
  {
    was: /^Fondue Set Found Full/, what: 'the fondue set', at: 'tearoom', h: 'The Fondue Set',
    b: 'The fondue set has been declared finished by {c.full}, who had only gone into the shed for a spade. {a} lent it to {b.full} on {lent} for a bit of a do. {c} had the use of it for a while, and {z.full} never felt able to wash it, as it was never empty. The pot came away on Wednesday. The fondue has stayed as it was, standing up, with the forks in. {z} has offered it to {a}, who gave {z.them} the set in the first place so as not to have to take it home. {a} has moved the gate.',
    g: 'the fondue set gave out, but the fondue in {z}’s shed did not',
  },
  {
    was: /^Table Had Become Load/, what: 'the trestle table', at: 'church', h: 'The Trestle Table', friends: ['a', 'z'],
    b: '{a}’s trestle table was let go on Thursday, when a builder put in a post. It left home on {lent} with {b.full}, who wanted something to put another table on. {c.full} used it for jars. {z.full} put it under the back bedroom, and it held up that side of the house for longer than the house had. {a} went to see it carried out. It could still have been used, but {z} pointed out that its legs had set in the shape of somebody bracing, and {a} did not like to ask it for anything else.',
    g: 'the trestle table was relieved of {z}’s house, and {a} did not like to ask it for anything else',
  },
  {
    was: /^Umbrella Recovered Inside Out/, what: 'the good umbrella', at: 'farm', h: 'The Good Umbrella',
    b: '{a}’s good umbrella left the roof of {z.full} in Sunday’s wind, taking four channels with it. {b.full} had borrowed it on {lent} until the rain stopped, which it had. {b} lent it to {c.full}, who did not go out, and {z} had it inside out for the television. It was found in a field at Hensley Farm the right way round for once, with a hen under it. The hen was dry. {a} said that {a.they} had never got that much use out of it, and has left it where it is.',
    g: '{a}’s good umbrella blew off {z}’s roof and was left to a hen',
  },
  {
    was: /^Bicycle Rides Past Owner/, what: 'the bicycle', at: 'garage', h: 'The Bicycle', friends: ['a', 'z'],
    b: 'The bicycle finished third in its last race on Sunday. {z.full}, who had entered it, finished later, on foot, having come off at the bend. It was stopped by the wall of the garage. It had belonged to {a}, and set out on {lent} under {b.full}, who was going to the end of the road. {c.full} had it after that, and {z} painted it. {z} has kept the ribbon. The bell was not damaged, and it has gone to {a}, who has put it on {a.their} front door. {z} has been round to ring it, and says that it still sounds pleased.',
    g: '{a}’s bicycle finished third without {z}, and {a} was given the bell',
  },
  {
    was: /^Hat Returned Larger/, what: 'the wedding hat', at: 'church', h: 'The Wedding Hat',
    b: '{a}’s wedding hat, which in its later years was mostly worn to funerals, has come apart. {b.full} borrowed it for the first of them on {lent}. It fitted {c.full}, who has asked for that to be recorded. {z.full} let it out. {a} took it in again when it came home, and {z}, seeing it on the peg, let it out for {a.them} as a kindness. This happened five times. The felt could not stand it any longer. There is enough left for a purse and a pincushion. {a} has the pincushion, and {z} has the purse, and each has mentioned that they would have preferred the other.',
    g: '{a}’s wedding hat came apart after {z} had let it out for the fifth time',
  },
  {
    was: /^Six Chairs Come Back/, what: 'the sixth chair', at: 'hall', h: 'The Sixth Chair', friends: ['a', 'z'],
    b: 'It can now be said what became of the sixth chair. {a} lent all six to {b.full} on {lent}, and had five back from {z.full}, with a stool. {z} would say only that the other had “gone”. On Monday {a} turned the stool over to dust it, and knew the legs. {z} had stood on the chair to change a bulb, and had done what could be done with what was left. {c.full}, who had the set before {z}, says that it was always the nervous one. It is back at the table with the other five, where it is the only one that does not wobble.',
    g: '{a} discovered that {z}’s stool was what was left of {a.their} sixth chair',
  },
  {
    was: /^Telescope Found Pointing/, what: 'the telescope', at: 'square', h: 'The Telescope',
    b: '{a}’s telescope fell out of an upstairs window on Tuesday night and did not recover. It had been in the care of {z.full}, who was using it to see whether {a} was in, so as to bring it back. {b.full} borrowed it first, on {lent}, to look for a different telescope. {c.full} says that the different one was never found. {z} had kept a log, and has handed it over. It shows that {a} was in on forty-one evenings out of forty-one. {a} read it twice. {a.They} {a.has} asked {z} whether {z.they} would mind carrying on by eye.',
    g: '{a}’s telescope fell from {z}’s window, and {a} asked {z} to go on looking in without it',
  },
  {
    was: /^Nobody Admits to Hole/, gap: 40, what: 'the cone', at: 'square', h: 'The Cone',
    b: 'The traffic cone that went into the hole in the square on {date} is no longer being looked for. {a} had put it there to warn people, and it was gone by the morning. {a.They} {a.has} filled in a form about it every week since. There is a box for “Time expected back”. A short service was held at the flat bit, with the area coned off for safety. As nobody could then get in, it was conducted from outside by {a}, who said that it had only been doing what it was told, and that {a.they} knew who had told it.',
    g: '{a} held a service for the cone that had gone into the hole',
  },
  {
    was: /^Fine Paid in Marmalade/, what: 'the marmalade', at: 'police', h: 'Exhibit A',
    b: 'The jar of marmalade held at the constabulary since {date} is empty. It was handed in by {a} in payment of a fine, and {b.full} put it into evidence. {b.They} signed for it each time that it was consulted. There are thirty-one signatures, most of them at breakfast. Without the marmalade there is no evidence that the fine was paid, and so {a} owes 50p. {a.They} came in to look at the jar, went home, and came back with a full one, which {b} has put into evidence.',
    g: '{b} finished the marmalade that proved {a} had paid a fine',
  },
  {
    was: /^Council Votes in Dark/, what: 'the council’s light bulb', at: 'hall', h: 'The Bulb From the Council Chamber',
    b: 'The bulb that {b.full} took home from the council chamber on {date} has gone out. {b} had removed it so that a motion by {a} could not be seen to pass, and it passed. The council bought another the next morning, for 40p. {b} has had the first one on the landing ever since, and never cared for it. It showed up the wallpaper. {b.They} brought it back on Friday in its box, together with a bill for the electricity. {a} has moved that it be thanked.',
    g: '{b} returned the council’s bulb, blown, with a bill for the electricity it had used',
  },
  {
    was: /^Bonnet Worn After Pipe/, what: 'the bonnet', at: 'pub', h: 'The Bonnet', friends: ['a', 'b'],
    b: 'The bonnet that {b.full} put on on {date} has worn through. It was the forfeit in a bet with {a}, and was to be worn for a week. On the eighth day it was raining, and {b} left it on. On the ninth {a} told {b.them} that {b.they} could stop, and {b} said that {b.they} would stop when it suited {b.them}, and not because {a} had said so. {a} has not said so again. The strings went on Monday. {b} walked to the post office without it, and {a} passed {b.them} twice before {a.they} knew who it was.',
    g: '{b}’s bonnet wore through, long after the week for which {b.they} had to wear it',
  },
  {
    was: /^Hat Eaten as Far as Brim/, what: 'the brim', at: 'allotments', h: 'The Brim',
    b: 'The brim of {a}’s hat is no more, the rest of the hat having gone before it. {a} ate the crown on {date}, as {a.they} had said that {a.they} would, and the brim was put by for another day. {b.full} offered several times to say that it had been eaten. {a} would not have it said. On Sunday a dog got into the pantry. {a} has written to {b} to ask whether that counts, and {b} has replied that it was a small dog and must have wanted to. There is a good deal of gravy left over.',
    g: 'a dog finished the brim of {a}’s hat, and {b} agreed to count it',
  },
  {
    was: /^Long-Kept Parcel Was Doormat/, what: 'the doormat', at: 'post', h: 'The Doormat',
    b: 'The doormat of {b.full} has been worn out, after a career spent mostly in its wrapping. It lived on {a}’s good chair for longer than it ever lay at a door. {b} was given it on {date}. {a}, who had looked after it, has called most days since to see that it was being used, and has used it. {b} says that a doormat should last for ten years with ordinary wiping. There is a clean patch on the step now in the shape of two feet. {a} has offered to get another one, and has said that there might be a delay.',
    g: '{a} wore out {b}’s doormat by calling to see how it was',
  },
]

/** The people in an object's life, and the day on which it left home. */
function lifeOf(w: World, e: TownEvent): { people: Record<string, Resident>; lent: number } {
  const asked = e.causes.map(c => w.event(c)).find(c => c.kind === 'askedBack')
  const ids = e.kind === 'recovered' && asked ? { a: e.actors[0]!, b: asked.actors[1]!, c: asked.actors[2]!, z: e.actors[1]! } : { a: e.actors[0]!, ...(e.actors[1] ? { b: e.actors[1] } : {}) }
  return { people: Object.fromEntries(Object.entries(ids).map(([k, id]) => [k, w.get(id)])), lent: asked ? w.event(asked.causes[0]!).day : e.day }
}

/** Objects whose story was told between one and five months ago, and has had no obituary. */
const ready = (w: World) => OBITUARIES.flatMap(x => {
  if (w.day - (w.memo.get('obituary:' + x.what) ?? -999) < 700) return []
  const e = w.events.findLast(e => e.day > 0 && w.day - e.day >= (x.gap ?? 28) && w.day - e.day <= 150 && e.weight >= 4 && x.was.test(e.headline) && !w.memo.has('gone:' + e.id))
  return e ? [{ x, e }] : []
})

/** Rare on purpose: an obituary should be an occasion. */
export const obituaries: Starter[] = [{
  name: 'obituary', rest: 33, weight: w => (w.day < 45 ? 0 : 3),
  run: w => {
    const all = ready(w)
    if (!all.length) return
    const { x, e } = all[w.rng.int(0, all.length - 1)]!
    w.memo.set('obituary:' + x.what, w.day)
    w.memo.set('gone:' + e.id, w.day)
    const { people, lent } = lifeOf(w, e)
    const who = Object.fromEntries(Object.entries(people).filter(([k]) => x.b.includes(`{${k}`)))
    w.emit({ kind: 'obituary', section: 'Society', place: x.at, who, vars: { lent: monthDay(lent), date: monthDay(e.day) }, head: x.h, body: x.b, gist: x.g, cause: e, weight: 6, about: x.what })
    if (x.friends) w.forgive(people[x.friends[0]]!, people[x.friends[1]]!)
  },
}]
