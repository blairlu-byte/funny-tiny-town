import { monthDay } from '../calendar.ts'
import { num } from '../text.ts'
import type { Resident, Section, TownEvent } from '../types.ts'
import type { Emit, Starter, World } from '../world.ts'

/**
 * Long memory: something said or lent in passing, mentioned once in brief, that comes back months later.
 * Bodies may use {date} and {n} (the day it began, and how many days ago that was).
 * `cold` replaces the body when the two are on bad terms by then; {quarrel} is what came between them.
 */
interface Turn { gap: [number, number]; h: string; b: string; g: string; cold?: string; end?: 'friends' | 'sour' }
interface Memory { id: string; what: string; at: string; s: Section; cast?: (w: World) => Record<string, Resident>; seed: { h: string; g: string }; turns: Turn[] }

const two = (w: World, ok: (r: Resident) => boolean = () => true): Record<string, Resident> => {
  const a = w.someone()
  return { a, b: w.someone(r => (r.home !== a.home && ok(r) ? 40 + w.feeling(a, r) : 0), [a]) }
}
const three = (w: World): Record<string, Resident> => {
  const { a, b } = two(w) as { a: Resident; b: Resident }
  return { a, b, c: w.someone(r => (r.home !== a.home && r.home !== b.home ? 1 : 0), [a, b]) }
}

export const MEMORIES: Memory[] = [
  {
    id: 'queue', what: 'the place in the queue', at: 'post', s: 'Society',
    seed: { h: 'Place Kept in Queue', g: '{a} asked {b} to keep {a.their} place in the queue at the post office, and went to fetch a cardigan' },
    turns: [{
      gap: [100, 150], h: 'Place in Queue Kept for {n} Days', end: 'friends',
      b: '{a} went into the post office today and was shown straight to the counter by {b}, who said that {a.they} had asked. {b} has been keeping the place since {date}, and has moved it up whenever there was a queue. {a} had only come in out of the rain, but bought a stamp so as not to seem ungrateful.',
      cold: '{a} went into the post office today and was shown to the counter by {b}, who has been keeping {a.their} place since {date}. The two have not been on terms since {quarrel}. {b} said that this had nothing to do with it, as a place was a place. {a} bought a stamp, and then another one, for {b}.',
      g: '{b} was found to have kept {a}’s place in the queue for {n} days',
    }],
  },
  {
    id: 'anytime', what: 'the open invitation', at: 'square', s: 'Society',
    seed: { h: 'Invitation Extended', g: '{a} told {b} to come round any time' },
    turns: [
      { gap: [80, 120], h: 'Offer to Come Round “Any Time” Taken Up at Ten to Six', b: '{b} arrived at {a}’s house at ten to six on a weekday morning, with a bag. {a} had told {b.them} on {date} to come round any time. {b} said that {b.they} had given it a good deal of thought and that this was the one. {a} has made up the spare room.', g: '{b} came round to {a}’s house at ten to six in the morning, as invited' },
      { gap: [24, 38], h: 'Host Asked Round to Own House', b: '{a} has been sleeping at the tea room, for the quiet. {b}, who came to stay last month, sent a note across on Friday to say that {a} must come round any time. {a} went on Sunday and was given lunch. {a.They} said that it was a lovely house, and left at three.', g: '{b} invited {a} round to {a.their} own house for lunch' },
      { gap: [18, 30], h: 'House Guest Leaves, Finding It “a Bit Much”', b: '{b} has gone home from {a}’s house, saying that people had begun to call at all hours. {a} has moved back in. There is a visitors’ book in the hall now, and {a} is the only person in it.', g: '{b} went home, and {a} got {a.their} house back with a visitors’ book in it' },
    ],
  },
  {
    id: 'hat', what: 'the hat', at: 'allotments', s: 'Society',
    seed: { h: 'Hat Mentioned', g: '{a} said that {a.they} would eat {a.their} hat if {b} ever finished that fence' },
    turns: [
      { gap: [120, 170], h: 'Fence Finished', b: '{b} put in the last post of a fence on Sunday and went directly to see {a}, who had said on {date} that {a.they} would eat {a.their} hat. {a} had forgotten about it. {b} had not, and had brought a fork. {a} has asked for until the end of the month, and for something to go with it.', g: '{b} finished the fence and took {a} a fork' },
      { gap: [10, 16], h: 'Hat Eaten as Far as Brim', end: 'friends', b: '{a} sat down to {a.their} hat at noon yesterday, with gravy. {b} said after the first mouthful that it was quite all right and that nobody was counting. By two o’clock {b} was cutting it up for {a.them}. The brim has been put by. Part of the fence came down in the night, and neither of them has brought it up.', g: '{a} ate {a.their} hat as far as the brim, with {b} cutting it up' },
    ],
  },
  {
    id: 'twopence', what: 'the 2p', at: 'oddys', s: 'Business', cast: w => { const k = w.get('agnes'); return { a: w.someone(r => (r.id === 'barnaby' ? 0 : 1), [k]), k } },
    seed: { h: 'Shopper 2p Short', g: '{a} was 2p short at Oddy’s Stores, and {k} said not to worry and wrote it down' },
    turns: [
      { gap: [90, 130], h: 'Debt of 2p Now £1.14', b: '{k} has reminded {a} of 2p outstanding since {date}. With interest, and the pencil, it stands at £1.14. {a} put down a five-pound note, and {k} had no change. {k} said not to worry. {a} has gone home and written it down.', g: '{a} paid {k} £5 towards a debt of 2p and wrote down the change' },
      { gap: [70, 100], h: 'Customer Now Owns Shelf', b: '{a} has called at Oddy’s Stores about £3.86 in change that {a.they} {a.was} never given. Worked out by {k}’s own method, it now comes to £48. {k} went through the sum twice and could find nothing wrong with it. {a} has accepted a shelf. It is the one with the jam on, and {k} has to ask.', g: '{k} had to give {a} a shelf in place of £3.86 in change' },
    ],
  },
  {
    id: 'cutting', what: 'the plant', at: 'square', s: 'Nature', cast: three,
    seed: { h: 'Cutting Given', g: '{a} gave {b} a cutting in a yoghurt pot and said that it would not get very big' },
    turns: [
      { gap: [75, 110], h: 'Plant Reaches Upstairs Window', b: '{b} can no longer see the street. The plant that {a} gave {b.them} in a yoghurt pot on {date} has filled the front room and gone up the stairs. {a} came to look at it. {a.They} said that {a.they} had told {b} “not very”, and that this was not very, for one of those.', g: '{a}’s cutting filled {b}’s front room and went up the stairs' },
      { gap: [60, 90], h: 'Other End of Plant Found', b: 'The far end of {b}’s plant has turned up in the pantry of {a}, who gave it to {b.them}. It had gone out by the landing window and along eleven walls. {a} was very much surprised at the size of it. {a.They} cut off a small piece, put it in a yoghurt pot, and took it round to {c}, who has been told that it will not get very big.', g: '{b}’s plant grew back into {a}’s pantry, and {a} gave a piece of it to {c}' },
    ],
  },
  {
    id: 'message', what: 'the message', at: 'square', s: 'Society', cast: three,
    seed: { h: 'Message Left', g: '{a} asked {b} to pass something on to {c}, when {b.they} had a minute' },
    turns: [
      { gap: [110, 160], h: 'Message Passed On', b: '{b} had a minute on Thursday, and used it to give {c} a message from {a}. It had been left on {date}. The message was that {c} had gone out with the bath running. {c} thanked {b.them}, finished {c.their} tea, and has gone home to see.', g: '{b} told {c}, after {n} days, that the bath was running' },
      { gap: [2, 4], h: 'Bath Turned Off', end: 'friends', b: '{c} has turned off a bath that had been running since {date}. {c.They} had taken it for the pipes, and then for the neighbours, and lately for the sea. {c.They} {c.has} not been able to sleep without it. {a}, whose message it was, has been round each evening at ten to pour something from one jug into another.', g: '{c} could not sleep once the bath was off, and {a} came round to pour water between two jugs' },
    ],
  },
  {
    id: 'presents', what: 'the agreement about presents', at: 'square', s: 'Society',
    seed: { h: 'No Presents This Year', g: '{a} and {b} agreed not to do presents this year' },
    turns: [
      { gap: [90, 140], h: 'Soap Given in Breach of Agreement', b: '{a} has given {b} some soap. The two had agreed on {date} not to do presents this year, and {b}, who had kept to it, had nothing to give back. {b.They} went straight out and bought a lamp. {a} says that the soap was only small, and has gone to look at chairs.', g: '{a} gave {b} some soap, although they had agreed not to do presents' },
      { gap: [12, 18], h: 'Exchange of Presents Now Requires Van', b: '{a} has replied to {b}’s lamp with a pair of chairs, {b} to the chairs with a dresser, and {a} to the dresser with a bed. Each has asked the other to stop. {b} said that {b.they} would be glad to, but not while {b.they} {b.was} a bed behind.', g: '{b} would not stop giving {a} presents while {b.they} {b.was} a bed behind' },
      { gap: [16, 24], h: 'Two Households Found to Have Swapped Contents', end: 'friends', b: 'The exchange of presents between {a} and {b} ended on Saturday, when neither had anything left. Each now has everything that used to belong to the other. Both say that it is nicer than what they had. They have agreed not to do presents next year. {b} still has the soap, and is keeping it for best.', g: '{a} and {b} gave each other everything they owned, except for the soap' },
    ],
  },
  {
    id: 'geoffrey', what: 'Geoffrey', at: 'pub', s: 'Society', cast: w => two(w, r => r.pro === 'he' && r.id !== w.mayor),
    seed: { h: 'Name Misremembered', g: '{a} called {b} “Geoffrey”, and {b} did not like to say anything' },
    turns: [
      { gap: [85, 130], h: 'Surprise Party Held for Geoffrey', b: '{a} gave a surprise party at the Reasonable Swan last night for {b}, whom {a.they} {a.has} been calling Geoffrey since {date}. It was on the cake. Forty people sang it. {b} said a few words, and thanked everybody on Geoffrey’s behalf.', g: '{a} gave {b} a surprise party in the name of Geoffrey' },
      { gap: [35, 60], h: 'Geoffrey Asked to Be Treasurer', b: 'Geoffrey has been put forward by {a} as treasurer of the Christmas fund, on the ground that he has never once contradicted anybody. {b}, who is Geoffrey, came second to him in the vote. He is to do the accounts, and {b} has been asked to check them.', g: '{a} had Geoffrey made treasurer, ahead of {b}, who is Geoffrey' },
      { gap: [30, 50], h: 'Geoffrey Moves to Coast', end: 'friends', b: '{b} has told {a} that Geoffrey has moved to the coast. {a} took it badly. {b} sat with {a.them} until late, and said that {b.they} had had no idea they were so close. A postcard has since arrived from the coast. {b} was away on Tuesday.', g: '{b} told {a} that Geoffrey had moved to the coast, and then sent a postcard' },
    ],
  },
  {
    id: 'chutney', what: 'the chutney', at: 'allotments', s: 'Society',
    seed: { h: 'Chutney “Lovely”', g: '{b} gave {a} a jar of chutney, and {a} said that it was lovely' },
    turns: [
      { gap: [80, 110], h: 'Under Stairs, {weeks} Jars of Chutney', b: '{a} told {b} on {date} that {b.their} chutney was lovely, and has been brought a jar every week since. They are under the stairs. On Monday {a} left four of them out with the refuse. They were brought back by hand, as it was thought that there had been some mistake.', g: '{a} had been hiding {b}’s chutney under the stairs' },
      { gap: [55, 85], h: 'Nobody Likes Chutney', end: 'friends', b: '{a} has admitted to {b} that {a.they} never cared for the chutney. {b} said that {b.they} did not either, and had only gone on making it because {a} was so fond of it. They sat for some time. There is a batch on the stove, and each has offered to take half.', g: '{a} and {b} each admitted that they had never liked the chutney' },
    ],
  },
  {
    id: 'parcel', what: 'the parcel', at: 'post', s: 'Society',
    seed: { h: 'Parcel Taken In', g: '{a} took in a parcel for {b}, who was out' },
    turns: [{
      gap: [110, 160], h: 'Long-Kept Parcel Was Doormat', end: 'friends',
      b: '{a} has given {b} the parcel that {a.they} took in for {b.them} on {date}. {a} had been keeping it on the good chair. {b} opened it at the gate, and it was a doormat. {a} said that {a.they} had thought it might be something like that. {a.They} {a.has} been round twice since, and wiped {a.their} feet for longer than was needed.',
      cold: '{a} has given {b} a parcel taken in on {date}. It was kept back at first because {b} was out, and then because of how {quarrel}. {a} had looked after it very well and would like that to be known. {b} opened it at the gate. It was a doormat, and it says “Welcome”. {b} has put it down facing the house.',
      g: '{a} gave up {b}’s parcel after {n} days, and it was a doormat',
    }],
  },
  {
    id: 'dish', what: 'the pie dish', at: 'tearoom', s: 'Society', cast: three,
    seed: { h: 'Pie Taken Round', g: '{a} took {b} a pie, and said that there was no hurry for the dish' },
    turns: [
      { gap: [95, 140], h: 'No Hurry for Dish, Owner Repeats', b: '{a} told {b} on {date} that there was no hurry for a pie dish. {a.They} {a.has} mentioned it nineteen times since, on each occasion to say that there was no hurry. It was returned on Friday, washed. {a} thanked {b} warmly, took it home, and has told this newspaper that it is not {a.their} dish.', g: '{b} returned {a}’s pie dish, and it was a different dish' },
      { gap: [28, 45], h: 'Dishes Go Round Again', b: '{c} has recognised a pie dish in {a}’s kitchen as {c.their} own. It had been given to {a.them} by {b}, who has {a}’s. {c} was asked whether {c.they} would like it back, and said that there was no hurry. {a} did not sleep.', g: '{c} told {a} that there was no hurry for {c.their} pie dish' },
    ],
  },
  {
    id: 'pen', what: 'the pen', at: 'bank', s: 'Society',
    seed: { h: 'Pen Borrowed for a Second', g: '{b} borrowed {a}’s pen at the bank for a second' },
    turns: [{
      gap: [130, 190], h: 'Pen Returned; Ink Down', end: 'sour',
      b: '{b} has given back a pen that {a} lent {b.them} for a second on {date}. {a} held it up to the window and said that it had been full. They have worked out what is missing, and it comes to 3p. {b} asked if {a.they} would like that in writing. {a} said not with that pen.',
      cold: '{b} has given back a pen borrowed on {date}. {a} had already put it down to {b.their} character, on the strength of how {quarrel}, and was not pleased to see it. {a.They} held it up to the window, and it was full. {b} had bought a refill. {a} says that this is not the ink {a.they} lent.',
      g: '{b} returned {a}’s pen after {n} days, and {a} checked the ink',
    }],
  },
]

/** Old news that has gone on quietly ever since. `was` finds the event; its people become {a} and {b} in order. */
interface Echo { was: RegExp; what: string; at: string; s: Section; h: string; b: string; g: string; friends?: boolean }
export const ECHOES: Echo[] = [
  { was: /Cautioned Under New Bylaw/, what: 'the 50p fine', at: 'police', s: 'Constabulary', h: 'Fine of 50p Paid Off', b: '{a} has made the last payment on a fine of 50p imposed on {date}. It was paid on principle and in twenty-five instalments. {b} wrote out a receipt for each, and calculates that the receipts came to £2. {b.They} {b.has} asked {a} whether {a.they} might still look in on Thursdays.', g: '{a} finished paying off a fine of 50p in twenty-five instalments', friends: true },
  { was: /Only Copy of Law Used for Shopping List/, what: 'the leeks', at: 'hall', s: 'Council', h: 'Town Still Obliged to Buy Leeks', b: 'The council has bought leeks every week since {date}, when a shopping list belonging to {a} became law. They are on the second floor. The clerk was asked last night whether the town had not now bought enough, and has been back to the list, which does not say. {a} got leeks that same afternoon.', g: 'the town was found to have been buying leeks for {n} days because of {a}’s shopping list' },
  { was: /Vote Carried by Person Looking for Coat/, what: 'the coat', at: 'hall', s: 'Society', h: 'Coat Arrives as Promised', b: '{a} has bought {b} a new coat, having promised one after the council vote on {date}. {b} was very touched. {b.They} had found the old one within the week, and had been going about without it ever since, so as not to spoil things.', g: '{a} bought {b} the promised coat, and {b} did not mention finding the old one', friends: true },
  { was: /Umbrella Recovered Inside Out/, what: 'the otters', at: 'square', s: 'Society', h: 'Programme About Otters Ends', b: 'The programme about otters has come to an end. {a} first saw it on {date}, on {b}’s television, which is received by way of {a}’s umbrella, and has gone round every Thursday since. This week there was a programme about tax. They watched all of it. {b} said that it might pick up.', g: '{a} and {b} watched a programme about tax, in case the otters came back', friends: true },
  { was: /Punch Bowl Has Goldfish/, what: 'the punch bowl', at: 'pub', s: 'Society', h: 'Punch Bowl Attends Party, Occupied', b: '{a} gave a party on Saturday and asked {b} for the loan of the punch bowl, which has had a goldfish in it since before {date}. {b} brought both. There was no punch. {a} had catered for nine, and put the fish down as {b}’s guest, which left them one sausage roll short. {b} has been sent a bill for 12p. {b.They} paid it in pennies, and would like it recorded that the fish did not have one.', g: '{a} charged {b} 12p for a sausage roll on behalf of the goldfish' },
  { was: /Table Had Become Load-Bearing/, what: 'the trestle table', at: 'church', s: 'Society', h: 'Table Borrowed Back From Under House', b: '{a} needed a trestle table for Saturday evening, and {b} agreed to let {a.them} have the one from under the back bedroom, until eleven. {b} took its place, with both arms up. {a} sent a plate of food across, which was kind, although {b} had no way of getting at it. The table was back by five to.', g: '{b} held up the house for an evening so that {a} could use the table', friends: true },
  { was: /Fine Paid in Marmalade/, what: 'the marmalade', at: 'police', s: 'Constabulary', h: 'Evidence Nearly Finished', b: 'A jar of marmalade entered into evidence on {date} was sent for on Monday and found to have a spoon in it. {b} said that inquiries were at an advanced stage. {a}, who paid a fine with it, has handed in another jar, so that the case need not close.', g: '{b} was found to have been eating the evidence against {a}', friends: true },
  { was: /Hole Filled In by Visitor/, what: 'the flat bit', at: 'square', s: 'Town', h: 'Flat Bit of Square Roped Off', b: '{a} has put a rope around the part of the square where the hole used to be. It was filled in on {date}, and {a.they} {a.has} never felt that people walked across it properly. There have been four accidents involving the rope, which is two more than there were with the hole.', g: '{a} roped off the place where the hole had been' },
  { was: /Offender Asks for Season Ticket/, what: 'the season ticket', at: 'police', s: 'Constabulary', h: 'Season Ticket for Offence Goes on Sale', b: 'The council has at last set a price for a year of breaking the same bylaw, as requested by {a} on {date}. It is £11. {a} bought one the same morning. {a.They} {a.has} not broken the bylaw since, and told {b} that it seemed a waste to do it on an ordinary day.', g: '{a} bought a season ticket for breaking a bylaw, and has been saving it' },
  { was: /Wheelbarrow Found Planted/, what: 'the wheelbarrow', at: 'allotments', s: 'Nature', h: 'Second Prize for Geraniums; Barrow Named', b: 'The geraniums that {b} planted in {a}’s wheelbarrow have won again. {a} has been visiting on Sundays since {date}, with a can. This time the card reads “Flowers, {b.short}. Barrow, {a.short}.” {a} has hung it in the shed, on the nail where the barrow went.', g: '{a}’s wheelbarrow was named on the prize card beside {b}’s geraniums', friends: true },
  { was: /^Rescue Boat Arrives/, what: 'the boat', at: 'pond', s: 'Town', h: 'Upper Wickling Asks Whether Rescue Is Over', b: 'Upper Wickling has written to ask for the boat that it sent on {date}, if everybody is now safe. {a} and {b} had been going out in it on Sundays. {b} wrote back that {a} was still being rescued, and that it was slow work. Upper Wickling has sent a second blanket.', g: '{b} told Upper Wickling that {a} was still being rescued, so as to keep the boat', friends: true },
  { was: /^Statue So Like/, what: 'the statue', at: 'square', s: 'Society', h: 'Birthday Card Left With Statue', b: 'It was {a}’s birthday on Monday. There was a card from {b} on the statue of {a.them} that {b} put up in the square on {date}, and nothing at the house. {a} stood in front of it for some time. When {a.they} got home there was one there as well, which had gone to the wrong door first. It had the same picture on the front, and a good deal more inside.', g: '{b} sent birthday cards both to {a} and to the statue of {a.them}', friends: true },
  { was: /Bicycle Rides Past Owner/, what: 'the bicycle', at: 'garage', s: 'Sport', h: 'Bicycle Stops for Owner', b: 'The bicycle that was once {a}’s went past {a.them} again on Sunday, as it has most Sundays since {date}. This time {b}, who was riding it, stopped, and {a} was allowed to ring the bell. {a} remarked that the saddle had been put up. {b} put it down for {a.them} while they talked.', g: '{b} stopped and let {a} ring the bell on {a.their} old bicycle', friends: true },
]

const mentions = (text: string, people: Record<string, Resident>) => Object.fromEntries(Object.entries(people).filter(([k]) => new RegExp(`\\{${k}[.}]`).test(text)))
const since = (w: World, e: TownEvent) => {
  const n = w.day - e.day
  return { n, weeks: num(Math.floor(n / 7)), date: monthDay(e.day) }
}

function remember(w: World, m: Memory): void {
  const cast = (m.cast ?? two)(w)
  const seed = w.emit({ kind: 'promise', section: m.s, place: m.at, who: cast, head: m.seed.h, body: m.seed.g + '.', gist: m.seed.g, weight: 2 })
  const next = (i: number, cause: TownEvent) => {
    const t = m.turns[i]!
    w.later('memory', w.rng.int(...t.gap), () => {
      const a = cast.a!, b = cast.b ?? cast.k!
      const g = w.grudge(a, b) ?? w.grudge(b, a)
      const old = g && w.event(g.event)
      const cold = t.cold !== undefined && old !== undefined && old.id !== seed.id
      const body = cold ? t.cold! : t.b
      const emit: Emit = { kind: 'memory', section: m.s, place: m.at, who: mentions(t.h + body + t.g, cast), vars: { ...since(w, seed), quarrel: old?.gistShort }, head: t.h, body, gist: t.g, cause: cold ? [cause, old] : cause, weight: 7, fame: m.what }
      const e = w.emit(emit)
      if (t.end === 'friends') for (const x of Object.values(emit.who)) if (x && x !== a) w.forgive(a, x)
      if (t.end === 'sour') w.resent(a, b, e, 34)
      if (m.turns[i + 1]) next(i + 1, e)
    })
  }
  next(0, seed)
}

const ago = (w: World, key: string) => w.day - (w.memo.get(key) ?? -999)
/** An old event for each echo that has one ready to come back. */
const readyEchoes = (w: World) => ECHOES.flatMap(x => {
  if (ago(w, 'echo:' + x.what) < 330) return []
  const e = w.events.findLast(e => e.day > 0 && w.day - e.day >= 75 && !w.memo.has('gone:' + e.id) && x.was.test(e.headline))
  return e ? [{ x, e }] : []
})

export const memory: Starter[] = [
  {
    name: 'memory', rest: 21, weight: w => (w.day < 2 ? 0 : 3),
    run: w => {
      const ready = MEMORIES.filter(m => ago(w, 'memory:' + m.id) > 330)
      if (!ready.length) return
      const m = w.pick('memory', MEMORIES, m => ready.includes(m))
      w.memo.set('memory:' + m.id, w.day)
      remember(w, m)
    },
  },
  {
    name: 'echo', rest: 20, weight: w => (w.day < 76 ? 0 : 3),
    run: w => {
      const ready = readyEchoes(w)
      if (!ready.length) return
      const { x, e } = ready[w.rng.int(0, ready.length - 1)]!
      w.memo.set('echo:' + x.what, w.day)
      const [a, b] = e.actors.map(id => w.get(id))
      const e2 = w.emit({ kind: 'memory', section: x.s, place: x.at, who: mentions(x.h + x.b + x.g, { a: a!, ...(b ? { b } : {}) }), vars: since(w, e), head: x.h, body: x.b, gist: x.g, cause: e, weight: 7, fame: x.what })
      if (x.friends && a && b) w.forgive(a, b)
      else if (x.was.source.startsWith('Only')) w.motions.push({ law: 'a shopping list shall say how many', breach: 'writing a shopping list without amounts', by: a!.id, cause: e2.id })
    },
  },
]
