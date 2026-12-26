import type { Resident, TownEvent } from '../types.ts'
import type { Starter, World } from '../world.ts'
import { discover } from './secrets.ts'
import { startIdea } from './ideas.ts'

interface Beat { h: string; b: string; g: string; at?: string }

/** {a} makes a gesture towards {b}. */
const GESTURES: Beat[] = [
  { h: 'Poem Pinned to Wrong Door', b: '{a} has written a poem to {b} and pinned it to the door of the bank by mistake. It compares {b.them} to “a tall drink of something”. The bank has replied, declining, and passed it on.', g: '{a} pinned a love poem for {b} to the bank', at: 'bank' },
  { h: 'Pebble Thrown at Window; Window Thrown Back', b: '{a} threw a small stone at {b}’s window last night in order to say something romantic. The window opened, and {b} threw it back, thinking this was the game. They went on until eleven.', g: '{a} threw a pebble at {b}’s window and got it back' },
  { h: 'Serenade Interrupted by Second Verse', b: '{a} sang beneath {b}’s window on Friday. {b} listened to the first verse, which was about {b.them}, and to the second, which was about the guttering. {b.They} {b.has} asked whether there is a recording of the first.', g: '{a} serenaded {b}, partly about the guttering' },
  { h: 'Heart Carved Into Tree With Dimensions', b: 'A heart bearing the initials of {a} and {b} has appeared on a tree by the pond, together with a scale and a north arrow. {a} said that {a.they} had wanted it to be found again.', g: '{a} carved a heart for {b} into a tree, to scale', at: 'pond' },
  { h: 'Romantic Dinner Booked for One and a Half', b: '{a} booked a table at the Swan for {a.themself} and {b}, without telling {b}, who was at the next one. They passed the salt several times. {a} considers it to have been a first date and {b} is thinking about it.', g: '{a} took {b} to dinner without {b} being aware of it', at: 'pub' },
  { h: 'Flowers Sent to {b} From “Nobody”', b: '{b} has received flowers from “Nobody”. {a} asked {b.them} twice in the street if Nobody had good taste. {b} said that Nobody did, and {a} was seen running home to put this in a diary.', g: '{a} sent {b} flowers signed “Nobody”', at: 'florist' },
  { h: 'Blush Mistaken for Allergy', b: '{a} was treated at the surgery on Tuesday for a redness that comes on in the presence of {b}. The doctor has advised avoiding {b.them} or marrying {b.them}. {b} was in the waiting room and heard the options.', g: '{a} was treated for a rash caused by {b}', at: 'surgery' },
  { h: 'Resident Walks Past Same House Forty Times', b: '{a} has walked past {b}’s house forty times since the weekend, on the way to nowhere that lies beyond it. {b} brought out a chair and a glass of water at the thirtieth. {a} thanked {b.them} and carried on.', g: '{a} walked past {b}’s house forty times' },
  { h: 'Valentine Arrives, Several Months Out', b: '{b} has been handed a Valentine by {a}, who said that it was either very late or very early and that {b.they} could choose. {b} chose early. There was a small silence, of the better kind.', g: '{a} gave {b} a Valentine at the wrong time of year' },
  { h: 'Eyes Meet Over Turnip', b: '{a} and {b} reached for the same turnip in Oddy’s Stores at about ten this morning. Neither let go. It was bought jointly, and {a} is understood to have it for alternate weekends.', g: '{a} and {b} reached for the same turnip', at: 'oddys' },
  { h: 'Dance Requested by Memo', b: '{a} has invited {b} to dance by means of a memo, copied to two other people for transparency. It gives a time, a place and “music (tbc)”. {b} has initialled it.', g: '{a} asked {b} to dance by memo', at: 'hall' },
  { h: 'Knitwear Declares Interest', b: '{a} has knitted {b} a jumper with one arm much longer than the other, for reasons {a.they} described as “holding hands”. {b} wore it to the shops and was asked whether {b.they} had been in a machine.', g: '{a} knitted {b} a jumper with an arm long enough to hold hands' },
  { h: 'Compliment Rehearsed in Library', b: 'Visitors to the library heard {a} practising a compliment behind Geography for most of the afternoon. It was finally delivered to {b} at five, and came out as “your ears are level”. {b} has checked, and they are.', g: '{a} told {b} that {b.their} ears are level', at: 'library' },
  { h: 'Row on Pond Goes in Circles', b: '{a} took {b} out on the pond in a borrowed boat with one oar. They went round for an hour. {a} said that this gave everyone on the bank a chance to see both of their good sides.', g: '{a} rowed {b} in circles on the pond', at: 'pond' },
]
const ACCEPT: Beat[] = [
  { h: '{a} and {b} Seen Holding Same Umbrella', b: '{a} and {b} are now courting, according to an umbrella. It was not raining. {b} told friends that it had seemed like the right size of silence.', g: '{a} and {b} began courting under an unnecessary umbrella' },
  { h: 'Couple Confirmed by Postmistress', b: 'Mrs. Frost at the post office has confirmed that {a} and {b} are walking out together. The couple had planned to tell people themselves, on Sunday. They have thanked her for saving them the trouble and the stamp.', g: '{a} and {b} were announced as a couple by the post office', at: 'post' },
  { h: '“All Right, Then,” Says {b}', b: '{b} has agreed to be courted by {a}. {b.Their} full statement was “all right, then”. {a} has had it framed.', g: '{b} agreed to be courted by {a} with the words “all right, then”' },
  { h: 'Two Residents Share Pudding With Intent', b: '{a} and {b} shared a pudding at the tea room using two spoons and, by the end, one. The owner said that she had seen nothing like it since the bus drivers’ strike. They are considered to be an item.', g: '{a} and {b} became an item over a shared pudding', at: 'tearoom' },
  { h: 'Courtship Begins After Clerical Error', b: '{a} and {b} have begun courting, having been put down as a couple on the electoral roll. Each waited for the other to correct it. They have now bought a lamp.', g: '{a} and {b} were recorded as a couple by mistake and decided to go with it', at: 'hall' },
  { h: 'Hand Held at Funeral of Stranger', b: '{a} and {b} held hands at a funeral neither had been invited to. They had come in out of the wind. The family has written to say that it was the nicest part.', g: '{a} and {b} first held hands at a stranger’s funeral', at: 'undertaker' },
]
const DECLINE: Beat[] = [
  { h: '{b} Declines {a} With Diagram', b: '{b} has turned down {a}, using a diagram so that there should be no confusion. It shows two circles, some distance apart, one of them smiling. {a} has asked whether the distance is to scale.', g: '{b} turned down {a} by means of a diagram' },
  { h: 'Suitor Offered Friendship, Asks for Receipt', b: '{b} told {a} on Wednesday that {b.they} valued {a.them} as a friend. {a} asked how much. {b} thought, and said about four pounds. {a.They} {a.has} not come out since.', g: '{b} told {a} that {a.their} friendship was worth about four pounds' },
  { h: 'Declaration of Love Referred to Committee', b: 'A declaration of love by {a} has been referred by {b} to a committee, which does not exist. {a} has been told to expect an answer by the autumn, and has put on a clean shirt in case it is sooner.', g: '{b} referred {a}’s declaration of love to a committee', at: 'hall' },
  { h: 'Proposal of Walk Rejected on Grounds of Walk', b: '{a} asked {b} to come for a walk. {b} said that it was not the company, it was the walking, and then went past an hour later, walking. {a} was at the window. They both waved, which made it worse.', g: '{b} refused a walk with {a} and was then seen walking' },
  { h: '{b} Already Washing Hair Until June', b: '{b} has let {a} know that {b.they} will be washing {b.their} hair every evening until June. {a} bought {b.them} some shampoo. It was left on the step, and has since been returned, half used.', g: '{b} told {a} that {b.they} would be washing {b.their} hair until June' },
]
const DATES: Beat[] = [
  { h: 'Picnic Attended by Wasps, Chiefly', b: 'A picnic held by {a} and {b} was abandoned to wasps after nine minutes. The couple watched from behind a wall as the wasps had the trifle. {a} said that it was nice to see somebody enjoy it.', g: '{a} and {b} lost a picnic to wasps', at: 'pond' },
  { h: 'Couple Attempts Same Crossword', b: '{a} and {b} did a crossword together at the tea room, in ink. They have fallen out over eleven across, made up over twelve down, and written “sorry” in fourteen, where it fits.', g: '{a} and {b} fell out and made up within one crossword', at: 'tearoom' },
  { h: '{a} Meets {b}’s Family, Again', b: '{a} was formally introduced to {b}’s relations at the weekend. As everyone has known everyone for years, this was done by going out and coming back in. {a} was asked what {a.they} did, and told them, and they nodded as if hearing it.', g: '{a} was formally introduced to people {a.they} already knew, as {b}’s other half' },
  { h: 'Dancing Lesson Injures Neither', b: '{a} and {b} completed a dancing lesson at the Playhouse without injury to each other. The instructor is in a sling. She said that they had something, and that she had got it in the shoulder.', g: '{a} and {b} injured their dancing instructor', at: 'theatre' },
  { h: 'Sunset Watched to End', b: '{a} and {b} sat on the hill and watched the sunset to the very end, and then for a further hour in case there was more. They walked home by torchlight. {b} described it as “good value”.', g: '{a} and {b} watched a sunset and waited an hour for more', at: 'farm' },
  { h: 'Pet Names Overheard, Reported', b: '{a} was heard to call {b} “my little gatepost” outside the butcher’s. {b} answered to it. This newspaper has thought carefully about whether the public has a right to know, and decided that it does.', g: '{a} called {b} “my little gatepost” in public', at: 'butcher' },
  { h: 'Matching Hats Worn', b: '{a} and {b} have been seen in matching hats. They say that it was not planned. The shop says that it was, and that there was a fitting.', g: '{a} and {b} bought matching hats and denied it' },
  { h: 'Couple Builds Flat-Pack Wardrobe, Survives', b: '{a} and {b} have put up a wardrobe together. It took a day and a half and has no door. Friends who had been standing by with blankets were sent home, and the two of them are said to be closer, and to have nine screws over.', g: '{a} and {b} built a wardrobe together and were still speaking' },
]
const TIFFS: Beat[] = [
  { h: 'Couple Not Speaking, Loudly', b: '{a} and {b} are not speaking, and have each been round to several houses to say so. The cause is the word “relaxed”, used by {b} about {a}’s mother’s driving.', g: '{a} and {b} stopped speaking over the word “relaxed”' },
  { h: 'Joint Shopping Trip Ends Separately', b: '{a} and {b} went into Oddy’s Stores together and came out by different doors, one of which is a window. They had disagreed about how much rice two people need. The answer has not been found. The rice has.', g: '{a} and {b} fell out over how much rice two people need', at: 'oddys' },
  { h: '“Nothing” Is the Matter', b: '{a} asked {b} what was the matter and was told “nothing”. {a} took this at face value and went fishing. {a.They} {a.is} back, and there is now considerably more of it.', g: '{b} told {a} that nothing was the matter, and {a} believed {b.them}' },
  { h: 'Anniversary Remembered by One', b: '{b} gave {a} a present on Thursday to mark their anniversary. {a} gave {b} a long look, and then a stapler that had been on the table. {b} has put the stapler where {a.they} will see it.', g: '{a} forgot an anniversary and gave {b} a stapler' },
  { h: 'Quarrel Over Which Way Round Map Goes', b: '{a} and {b} set out for a country walk and were found on Sunday evening in a field, back to back. Each had half of the map. The halves did not cover the same area, or the field.', g: '{a} and {b} tore a map in half and got lost separately', at: 'farm' },
  { h: 'Old Letters From {c} Discovered', b: '{b} has found a bundle of letters to {a} from {c}, tied with ribbon. They are about a drain. {b} says that it is the ribbon {b.they} would like explained, and {c} has said that it was the only string {c.they} had.', g: '{b} found {c}’s letters to {a}, about a drain, tied in ribbon' },
]
const SPLIT: Beat[] = [
  { h: 'Courtship Ends; Umbrella in Dispute', b: '{a} and {b} have parted. It was described as friendly by {b} and by nobody else. An umbrella is to be shared, with {a} having it when it is dry.', g: '{a} and {b} separated and could not agree about the umbrella' },
  { h: '{b} Leaves {a} by Second-Class Post', b: '{b} has ended things with {a} in a letter sent second class. In the four days it took to arrive, they had a lovely weekend. {b} said that {b.they} had felt awful throughout and that the fish was excellent.', g: '{b} ended things with {a} by second-class post', at: 'post' },
  { h: 'Couple Splits; Friends Divided Alphabetically', b: '{a} and {b} are no longer courting. Their friends have been shared out by surname, A to K going to {a}. Some have asked to be exchanged. The gatepost is taking no questions.', g: '{a} and {b} split up and divided their friends alphabetically' },
  { h: 'Romance Fails Inspection', b: 'The courtship of {a} and {b} is over after {b} drew up a list of points for and against. There were nine on each side, and then {a} asked what was for tea.', g: '{b} drew up a list about {a}, and the list was close' },
]
const ENGAGED: Beat[] = [
  { h: 'Ring Found in Pie; Proposal Assumed', b: '{a} and {b} are engaged. {a} had hidden a ring in a pie, and {b} said yes at once, though with {b.their} mouth full and one hand on {b.their} jaw. The dentist has sent congratulations and an estimate.', g: '{a} proposed to {b} with a ring in a pie', at: 'pub' },
  { h: 'Proposal Made From Ladder', b: '{a} has proposed to {b} from the top of a ladder, having gone up it to fix a gutter and seen everything clearly. {b} accepted, and was asked to hold the ladder. {b.They} had been about to let go to clap.', g: '{a} proposed to {b} from the top of a ladder' },
  { h: 'Both Kneel at Once', b: '{a} and {b} proposed to each other at the same moment, by the pond, and cracked heads. Each says that the other said yes. They are to be married when the swelling goes down.', g: '{a} and {b} proposed to each other at once and cracked heads', at: 'pond' },
  { h: 'Engagement Announced in Classified Section by Mistake', b: '{a} and {b} are to marry. The notice was printed among the articles for sale, and there have been three offers for {b}, one of them reasonable. {a} has asked for the wedding to be brought forward.', g: 'the engagement of {a} and {b} was advertised under articles for sale' },
]
/** {c} is a guest with a grievance. */
const WEDDINGS: Beat[] = [
  { h: 'Wedding Goes Ahead Despite {c}', b: '{a} and {b} were married at St. Odo’s today. Asked if anyone knew of any impediment, {c} stood up, said that {c.they} did not, but that {c.they} had some general points. They took forty minutes. The couple left by the side door, looking older.', g: '{a} and {b} were married, after {c} made some general points' },
  { h: 'Wedding Cake Falls on Correct Person', b: '{a} and {b} were married this afternoon in front of most of the town. At the reception the cake, which had four tiers, came down on {c}. The couple said that it was the only thing they had both wanted and had not liked to ask for.', g: '{a} and {b} were married, and the cake fell on {c}' },
  { h: 'Couple Reaches Altar by Tractor', b: '{a} and {b} have been married, having reached the church by tractor at four miles an hour. {c}, behind them in a car, sounded {c.their} horn the whole way. It was taken for music, and several people cried.', g: '{a} and {b} rode to their wedding on a tractor, with {c} stuck behind it' },
  { h: 'Wedding Speech Given by {c}, Uninvited, From Notes', b: '{a} and {b} were married today. The speech was given by {c}, who had not been asked. It covered {a}’s debts, {b}’s feet, and ended with a toast to “the next one”. The band started early.', g: '{a} and {b} were married, and {c} gave an uninvited speech' },
  { h: 'Wedding Photograph Contains Everyone Except Couple', b: '{a} and {b} are married, although there is no picture to prove it. {c} organised the photograph, arranged eighty people by height, and sent the couple out of shot to fetch a stool. It is a very good one of {c}.', g: '{a} and {b} were married and left out of the photograph by {c}' },
]
/** For those long past the umbrella. */
const MARRIED: Beat[] = [
  { h: 'Thirty-Year Argument Reaches Conclusion', b: '{a} and {b} have finished an argument begun on their honeymoon, about whether a man in a hotel had been called Dennis. He had. {b} has asked for a day to think about what to do with the evenings.', g: '{a} and {b} settled a honeymoon argument about a man called Dennis' },
  { h: 'Thermostat Found to Be Under Two Regimes', b: '{a} and {b} have each been secretly adjusting the heating for eleven years. The discovery was made at three this morning, in the hall, in the dark, by both of them. Talks are taking place at nineteen degrees.', g: '{a} and {b} discovered each other secretly adjusting the thermostat' },
  { h: 'Spouse Mistaken for Spouse', b: '{a} put {a.their} arm around {b} in the bank yesterday, thinking that {b.they} {b.was} somebody else, and apologised. It then came out that {b} had not minded, and had not realised either. They have gone away for two nights.', g: '{a} put an arm around {b} by mistake and it went rather well', at: 'bank' },
  { h: 'Side of Bed Reopened as Question', b: '{b} got into bed on Tuesday on {a}’s side. {b.They} said that {b.they} had wanted to see what it was like. {a} spent the night on the landing with the deeds. A line has been chalked.', g: '{b} slept on {a}’s side of the bed, and a line was chalked' },
  { h: 'Spouses Give Each Other Same Gift for Tenth Year', b: '{a} and {b} have exchanged anniversary presents, and it was again the same toast rack. It has now been given nineteen times. Neither wishes to be the one to bring it up.', g: '{a} and {b} gave each other the same toast rack again' },
  { h: 'Dinner Eaten in Meaningful Silence', b: '{a} cooked for {b} last night and asked how it was. {b} said that it was “interesting”. The rest of the meal was taken in the garden, by {b}, from the dish it had been thrown in.', g: '{b} called {a}’s cooking “interesting”' },
  { h: 'Marriage Survives Wallpaper', b: '{a} and {b} have papered the back room and are still married. It took four days. At one point {a} was behind it. {b} says that {b.they} had wondered where the humming was coming from, and had carried on.', g: '{b} papered over {a}, briefly' },
  { h: 'Snoring Settled by Recording', b: '{a} denied for years that {a.they} snored, and on Sunday {b} played {a.them} a recording. {a} listened to all of it and said that it was a lovely piece, and who was it by.', g: '{b} recorded {a} snoring, and {a} asked who the composer was' },
  { h: 'Couple Discover They Have Been Waiting for Each Other to Leave Party', b: '{a} and {b} were the last to go home from a party on Saturday, at four in the morning, each having stayed for the sake of the other. The hosts had gone to bed. They washed up, and are reported to have enjoyed that part.', g: '{a} and {b} each stayed at a party until four for the other’s sake' },
  { h: 'Shopping List Interpreted as Letter', b: '{b} found a note from {a} on the kitchen table reading “sorry, eggs”, and has forgiven {a.them}. {a} does not know for what, and has bought eggs, and is being very careful.', g: '{b} forgave {a} after misreading a shopping list' },
  { h: 'Holiday Photographs Show Two Different Holidays', b: '{a} and {b} have put on a slide show of their holiday. {a}’s pictures are of cathedrals. {b}’s are of {a}, looking at cathedrals, from the café opposite. Both said that they would go again.', g: '{a} and {b} showed slides of what turned out to be two different holidays' },
  { h: 'Resident Tells Spouse’s Anecdote, Better', b: '{b} told {a}’s story about the ferry at the Swan last night and got a bigger laugh with it. {a} was there. {a} has asked for it back, and is said to be working on some new material involving {b}.', g: '{b} told {a}’s ferry story better than {a}' },
]

const single = (r: Resident) => !r.partner
const couples = (w: World, bond: Resident['bond']) => w.residents.filter(r => r.bond === bond && r.partner && r.id < r.partner).map(r => [r, w.get(r.partner!)] as const)
export const suited = (a: Resident, b: Resident) => a !== b && single(a) && single(b) && !a.kin.includes(b.id) && Math.abs(a.age - b.age) <= 12

function show(w: World, kind: string, pool: Beat[], who: Record<string, Resident>, cause: TownEvent | TownEvent[] | undefined, weight: number, fame?: string): TownEvent {
  const x = w.pick('romance:' + pool[0]!.h, pool, x => !!who.c || !x.b.includes('{c'))
  const cast = x.b.includes('{c') || !who.c ? who : { a: who.a!, b: who.b! }
  return w.emit({ kind, section: 'Society', place: x.at ?? (kind === 'wedding' ? 'church' : 'square'), who: cast, head: x.h, body: x.b, gist: x.g, cause, weight, fame })
}

/** {a} falls for {b}. Also used when a feud ends rather too warmly. */
export function fallFor(w: World, a: Resident, b: Resident, cause?: TownEvent): void {
  if (!suited(a, b) || (w.memo.get('courting:' + a.id) ?? 0) > w.day || (w.memo.get('courting:' + b.id) ?? 0) > w.day) return
  for (const r of [a, b]) w.memo.set('courting:' + r.id, w.day + 25)
  w.warm(a, b, 30, false)
  const e = show(w, 'crush', GESTURES, { a, b }, cause, 4)
  w.later('answer', w.rng.int(2, 5), () => {
    if (!suited(a, b)) return
    if (w.feeling(b, a) + w.rng.int(-10, 60) > 26) {
      const e2 = show(w, 'courting', ACCEPT, { a, b }, e, 5)
      Object.assign(a, { partner: b.id, bond: 'courting' }); Object.assign(b, { partner: a.id, bond: 'courting' })
      w.warm(a, b, 45)
      jealous(w, a, b, e2)
      w.later('date', w.rng.int(6, 12), () => court(w, a, b, e2, 1))
    } else {
      const e2 = show(w, 'jilted', DECLINE, { a, b }, e, 5)
      w.resent(a, b, e2, 34)
      // A broken heart is a leading cause of enterprise.
      if (w.rng.chance(0.5)) w.later('rebound', w.rng.int(3, 6), () => startIdea(w, a, e2.id))
    }
  })
}

/** Somebody else had hopes. */
function jealous(w: World, a: Resident, b: Resident, cause: TownEvent): void {
  if (!w.rng.chance(0.45)) return
  const c = w.maybe(r => (single(r) && r !== a && r !== b && Math.abs(r.age - b.age) < 14 && !r.kin.includes(b.id) ? 30 + w.feeling(r, b) : 0), [a, b])
  if (!c) return
  w.later('jealous', 2, () => {
    const e = w.emit({
      kind: 'jealous', section: 'Society', place: 'pub', who: { c, a, b }, cause, weight: 4,
      ...w.pick('jealousText', [
        { head: '{c} Is Fine', body: '{c} has let it be known that {c.they} {c.is} fine about {a} and {b}. {c.They} said so at the Swan, at the post office, and to a hedge. {c.They} had been about to say something to {b.first} {c.themself}, {c.they} added, in the spring, or the one after.', gist: '{c} told everybody that {c.they} {c.was} fine about {a} and {b}' },
        { head: 'Unsent Letter Read by Forty', body: '{c} dropped an unsent love letter to {b} in the Swan, where it was handed in, read out and discussed. {a} said that it was better than {a.theirs}. {c} has left the pub by the cellar and the letter by the till.', gist: '{c} dropped a love letter to {b}, and {a} heard it read out' },
        { head: 'Rival Takes Up Weightlifting', body: '{c} has begun lifting weights outside the Reasonable Swan at times when {b} is likely to pass with {a}. So far {b} has asked if {c.they} needed a hand. {a} gave {c.them} one, and carried it in afterwards.', gist: '{c} took up weightlifting to impress {b}, and {a} helped' },
      ]),
    })
    w.resent(c, a, e, 40)
  })
}

function court(w: World, a: Resident, b: Resident, cause: TownEvent, n: number): void {
  if (a.partner !== b.id || a.bond === 'married') return
  const c = w.someone(r => (r.partner ? 0.2 : 1), [a, b])
  if (n >= 3 && w.feeling(a, b) + w.feeling(b, a) > 110) {
    const e = show(w, 'engaged', ENGAGED, { a, b }, cause, 7, 'the engagement')
    a.bond = b.bond = 'engaged'
    w.laterOn('wedding', 'Saturday', () => wed(w, a, b, e), 12, 14)
  } else if (w.rng.chance(0.42)) {
    const e = show(w, 'tiff', TIFFS, { a, b, c }, cause, 4)
    w.warm(a, b, -28)
    if (e.actors.includes(c.id)) w.resent(b, c, e, 28)
    w.later('tiff', w.rng.int(3, 7), () => {
      if (a.partner !== b.id) return
      if (w.feeling(a, b) + w.feeling(b, a) + w.rng.int(-70, 40) < 60) {
        const e2 = show(w, 'split', SPLIT, { a, b }, e, 6)
        for (const r of [a, b]) { delete r.partner; delete r.bond; w.memo.set('courting:' + r.id, w.day + 20) }
        w.warm(a, b, -40)
        w.resent(a, b, e2, 40); w.resent(b, a, e2, 34)
        if (w.rng.chance(0.5)) w.later('ex', w.rng.int(3, 8), () => discover(w, a, b, e2))
        if (w.rng.chance(0.4)) w.later('rebound', w.rng.int(3, 7), () => startIdea(w, w.rng.chance(0.5) ? a : b, e2.id))
      } else { w.warm(a, b, 30); w.later('date', w.rng.int(6, 12), () => court(w, a, b, e, n + 1)) }
    })
  } else {
    const e = show(w, 'date', DATES, { a, b }, cause, 3)
    w.warm(a, b, 18)
    w.later('date', w.rng.int(9, 16), () => court(w, a, b, e, n + 1))
  }
}

function wed(w: World, a: Resident, b: Resident, cause: TownEvent): void {
  if (a.partner !== b.id) return
  // Whoever holds the strongest grudge against the couple is, by tradition, invited.
  const g = w.grudges.filter(g => [a.id, b.id].includes(g.to) && ![a.id, b.id].includes(g.from)).sort((x, y) => y.heat - x.heat)[0]
  const c = g ? w.get(g.from) : w.someone(w.like('dramatic', 'petty'), [a, b])
  const e = show(w, 'wedding', WEDDINGS, { a, b, c }, g ? [cause, w.event(g.event)] : cause, 9, 'the wedding')
  a.bond = b.bond = 'married'
  w.resent(c, a, e, 24); w.resent(a, c, e, 30)
}

export const romance: Starter[] = [
  {
    name: 'crush', rest: 8, weight: () => 2.5,
    run: w => {
      const a = w.maybe(r => (single(r) && r.age < 72 && !w.isBusy(r) ? w.like('romantic', 'dramatic', 'gullible')(r) : 0))
      const b = a && w.maybe(r => (suited(a, r) ? Math.max(1, 30 + w.feeling(a, r)) : 0))
      if (a && b) fallFor(w, a, b)
    },
  },
  {
    name: 'marriage', rest: 13, weight: () => 1.2,
    run: w => {
      const pair = w.rng.weighted(couples(w, 'married'), ([a, b]) => 1 / (1 + a.spotlight + b.spotlight))
      if (!pair) return
      const [a, b] = w.rng.chance(0.5) ? pair : [pair[1], pair[0]]
      show(w, 'marriage', MARRIED, { a, b }, undefined, 4)
    },
  },
]
