import type { Grudge, Resident } from '../types.ts'
import type { Starter, World } from '../world.ts'
import { goToCourt } from './court.ts'

interface Act { h: string; b: string; g: string; at?: string; heat?: number; ad?: string }

/** {a} retaliates against {b}. */
export const ACTS: Act[] = [
  { h: '{a} Returns {b}’s Greeting Unopened', b: '{a} was wished good morning by {b} in the square and gave it back. Witnesses said {b} was left holding it for some time. {a} said later that it had not been a good morning, and that {a.they} had records.', g: '{a} returned a “good morning” to {b}, unused' },
  { h: 'Hedge Trimmed Into Likeness', b: '{a} has cut {a.their} hedge into the shape of {b}. It is not flattering, but {b} stopped to look at it and straightened {b.their} back. Seen from the road, the hedge appears to be apologising.', g: '{a} trimmed a hedge into an unflattering likeness of {b}' },
  { h: 'Card Expresses Limited Sympathy', b: '{b} has received a card from {a} reading “Sorry for your loss”. {b} has not lost anything. {b.They} {b.has} since checked the house twice, and {b.is} sleeping in the hall with the valuables.', g: '{a} sent {b} a sympathy card for a loss that had not happened yet' },
  { h: 'Bin Moved Four Inches', b: 'The bin outside {b}’s house has moved four inches to the left each night this week. {a} was asked about it and said that bins do what they like. By Thursday it is expected to belong to next door.', g: '{a} moved {b}’s bin four inches a night until it belonged to somebody else', heat: 20 },
  { h: 'Bench Dedicated to Memory of Person Using It', b: '{a} has had a brass plaque fixed to a bench in memory of {b}, who is alive and was sitting on it. {b} asked for its removal. {a} replied that it was only a matter of time and that brass is not cheap.', g: '{a} put up a memorial plaque to {b}, who was sitting underneath it', heat: 30 },
  { h: 'Rival Birthday Declared', b: '{a} has announced a party for the same evening as {b}’s birthday. {a.Their} own birthday is in five months, but {a.they} said it had been “brought forward due to demand”. Eleven people attended both, by running.', g: '{a} held a rival birthday party on {b}’s birthday' },
  { h: 'Song Requested for {b}', b: 'A request was made in the Reasonable Swan last night for a song “for {b.first}, who knows why”. The song was about a drain. {a} was seen mouthing the words. {b} finished {b.their} drink standing up.', g: '{a} dedicated a song about a drain to {b}', at: 'pub' },
  { h: 'Anonymous Note Signed', b: '{b} has received an anonymous note calling {b.them} “a disappointing neighbour”. It was signed by {a}, who explained that {a.they} had wanted to be anonymous but also to be given credit.', g: '{a} sent {b} an anonymous note, and signed it' },
  { h: 'Gnome Taken Hostage', b: 'A garden gnome belonging to {b} has been replaced by a photograph of the gnome beside today’s newspaper. {a} has not claimed responsibility but did buy two copies. The gnome appears calm.', g: '{a} took {b}’s gnome hostage', heat: 32, ad: 'TO WHOEVER HAS THE GNOME: He does not like the cold. Please turn him round at midday. {b}.' },
  { h: 'Wall Built Along Conversation', b: '{a} has begun building a wall between {a.themself} and {b}. As they live on different streets, it is being built in the pub. It is at present two bricks high, and is being used for drinks.', g: '{a} began building a wall between {a.themself} and {b} in the pub', at: 'pub' },
  { h: 'Recipe Published Without Warning', b: '{a} has pinned {b}’s private recipe for gravy to the door of the town hall. It consists of one word. {b} said the word had been in {b.their} family for generations and that {b.they} would now have to think of another.', g: '{a} published {b}’s secret gravy recipe on the town hall door', at: 'hall', heat: 30 },
  { h: 'Umbrella Lent With Conditions', b: 'During a dry spell, {a} lent {b} an umbrella, with ceremony, in front of people. It rained later, and {a} asked for it back. The exchange took place in the middle of the road and only one of them was dry.', g: '{a} lent {b} an umbrella and recalled it when it rained' },
  { h: 'Scarecrow Dressed in {b.role}’s Clothes', b: 'A scarecrow at the allotments has been dressed to look like {b}. Birds have been landing on it. {a}, who made it, said that this was the whole point, and that {a.they} would let people work out what the point was.', g: '{a} dressed a scarecrow as {b}, and birds landed on it', at: 'allotments' },
  { h: 'Library Book Annotated', b: '{b} borrowed a mystery from the library to find that {a} had been through it first, underlining every appearance of the murderer and writing “like someone we know” beside each. {b} read on regardless and was dismayed by the ending.', g: '{a} annotated a murder mystery for {b}’s attention', at: 'library' },
  { h: 'Pub Quiz Contains Questions on {b}', b: 'Round four of the pub quiz, set by {a}, was entitled “Mistakes of {b.first} {b.last}”. The average score was nine out of ten. {b} scored six and has asked to see the answers.', g: '{a} set a quiz round on the mistakes of {b}, who scored six', at: 'pub', heat: 30 },
  { h: 'Trumpet Bought', b: '{a} has bought a trumpet. {a.They} cannot play it, {a.has} no plans to learn, and {a.has} moved {a.their} chair to the wall nearest {b}. {a} described the instrument as “an investment”.', g: '{a} bought a trumpet for use near {b}', ad: 'WANTED: Trumpet lessons. Need not be successful. {a}.' },
  { h: 'Loyalty Card Revoked', b: '{b}, who was one stamp short of a free hot drink at the tea room, has had {b.their} loyalty card declared void after {a} reported that {b.they} had “not meant it”. The card has been framed by one party and mourned by the other.', g: '{a} had {b}’s loyalty card voided one stamp from the end', at: 'tearoom', heat: 34 },
  { h: 'Minute’s Silence Held at {b}', b: '{a} held a minute’s silence today in front of {b}. {b} asked who had died. {a} looked at {b.them} until the minute was up, and then for a second minute, which observers felt was unnecessary.', g: '{a} held a minute’s silence at {b}' },
  { h: 'Weeds Delivered With Ribbon', b: '{b} has been sent a bouquet of weeds by {a}. The florist confirmed that they were in season. {b} has put them in water out of spite and they are doing extremely well.', g: '{a} sent {b} a bouquet of weeds, which thrived', at: 'florist' },
  { h: 'Petition Launched Against {b}', b: '{a} is collecting signatures for a petition which reads, in full, “{b.first} {b.last}”. It does not say what should be done. It has fifty-two signatures in a town of fifty, one of which is {b}’s, who signed out of politeness.', g: '{a} started a petition against {b}, who politely signed it', at: 'square', heat: 26 },
  { h: 'Apology Delivered in Wrong Tone', b: '{a} apologised to {b} today in a voice that was described by bystanders as “a second offence”. {b} has asked for the apology to be withdrawn and for the original insult to be reinstated.', g: '{a} apologised to {b} in a way that made things worse', heat: 22 },
  { h: 'Shortcut Closed to One Person', b: '{a} has put a gate across the path beside {a.their} house, with a sign reading “Open to all”, and beneath it a drawing of {b} with a line through it. {b} said the drawing was good and that this was what hurt.', g: '{a} closed a footpath to {b} alone' },
  { h: 'Goose Pointed at {b.role}', b: '{a} is alleged to have introduced the town goose to a photograph of {b}. The goose has since followed {b.them} to work twice. {a} said that the goose had always been a good judge of people.', g: '{a} showed the goose a photograph of {b}', at: 'pond', heat: 30 },
  { h: 'Chair Reserved for {b}, Then Removed', b: 'A chair marked “Reserved for {b.first}” was placed in the front row at a talk in the library. When {b} arrived, {a} carried it out past {b.them}, slowly. The talk was about hospitality.', g: '{a} reserved a chair for {b} in order to take it away', at: 'library' },
  { h: 'Neighbour’s Potatoes Counted Aloud', b: '{a} stood at the edge of {b}’s plot this morning and counted {b.their} potatoes in a loud voice, stopping at seven and sighing. {b} has nine. {b.They} {b.has} asked the allotment committee for a ruling on sighing.', g: '{a} counted {b}’s potatoes aloud and sighed', at: 'allotments' },
  { h: 'Portrait Unveiled of {b}’s Worst Side', b: '{a} has unveiled a portrait of {b}, painted from behind and from memory. It is entitled “Going, At Last”. {b} has offered £10 for it, then £12 for it not to be seen by {b.their} mother.', g: '{a} painted {b} from behind and called it “Going, At Last”', at: 'square', heat: 28 },
]

const PEACE: Act[] = [
  { h: '{a} and {b} Reconciled by Shelf', b: '{a} and {b} have ended their dispute after both reached for the same tin and were pinned together by the shelf. They had forty minutes in which to talk. The tin was peaches. They are to share custody.', g: '{a} and {b} made peace while trapped under a shelf', at: 'oddys' },
  { h: 'Feud Ends Over Mutual Dislike of Third Party', b: '{a} and {b} are friends again, having found that neither of them can stand {c}. They spoke warmly for two hours. {c} was not told, and read it here.', g: '{a} and {b} were reconciled by a shared dislike of {c}' },
  { h: 'Neither Side Can Recall Point of Dispute', b: '{a} and {b} met to settle their differences and found that each had been relying on the other to remember what they were. The clerk offered to look it up. Both said, quickly, that there was no need.', g: '{a} and {b} forgot what they were arguing about' },
  { h: 'Truce Signed on Napkin', b: '{a} and {b} have signed a truce on a napkin in the tea room. Under its terms they will nod, but not first. {c} acted as witness, and then used the napkin.', g: '{a} and {b} signed a truce on a napkin, which {c} then used', at: 'tearoom' },
  { h: 'Rivals Stuck in Same Fog', b: '{a} and {b} walked home together in poor visibility, each believing the other to be somebody nicer. By the time this was cleared up they had agreed to go fishing. Neither owns a rod.', g: '{a} and {b} became friends in fog, by mistake' },
  { h: 'Apology Arrives by Post, Eleven Days Late', b: 'A long-running dispute has ended with the delivery of a letter of apology from {a} to {b}, which had been behind a radiator. In the meantime {b} had written a much ruder one. {b.They} {b.is} now racing it to the house.', g: '{a}’s lost letter of apology finally reached {b}', at: 'post' },
  { h: 'Hug Reported', b: '{a} and {b} are reported to have hugged outside the bank at about four o’clock. It lasted two seconds, and both have asked us to say that it was windy.', g: '{a} and {b} hugged outside the bank and blamed the wind', at: 'bank' },
  { h: 'Peace Talks Succeed After Mediator Leaves', b: 'Talks between {a} and {b}, chaired by {c}, broke down at noon. {c} then went home, at which point both sides relaxed and agreed that {c} had been the difficult one. All matters are now settled.', g: '{a} and {b} made peace the moment their mediator, {c}, went home', at: 'hall' },
  { h: 'Old Enemies Share Bench', b: '{a} and {b} sat on the same bench for an hour this afternoon, after each refused to be the one to get up. At about the fifty-minute mark, one of them laughed. It has not been established which.', g: '{a} and {b} outsat each other on a bench until one of them laughed', at: 'square' },
]

const SIDES = [
  { h: '{c} Takes Side; Regrets Side', b: '{c} has come out in support of {a} in the dispute with {b}, saying that right was right. {c.They} {c.was} then told what it was about, and has asked whether it is too late to be on the bench.', g: '{c} took {a}’s side against {b} before asking what it was about' },
  { h: 'Dispute Spreads to {c}', b: '{b} has stopped speaking to {c}, who was seen laughing near {a}. {c} said that it was about something else. {b} has asked {c.them} to prove it by not laughing for a fortnight.', g: '{b} stopped speaking to {c} for laughing near {a}' },
  { h: 'Seating Plan Redrawn at the Swan', b: 'The Reasonable Swan has been divided down the middle to keep {a} and {b} apart. {c} finds that {c.their} usual stool is on the border and has to be stamped on the way to the lavatory.', g: 'the pub was partitioned between {a} and {b}, with {c}’s stool on the border' },
]

/** One petty act against somebody, because of the grudge. */
export function retaliate(w: World, g: Grudge): void {
  const a = w.get(g.from), b = w.get(g.to)
  const act = w.pick('act', ACTS)
  const heat = act.heat ?? 25
  g.moves++
  g.heat -= 14
  const e = w.emit({ kind: 'feud', section: 'Society', place: act.at ?? 'square', who: { a, b }, head: act.h, body: act.b, gist: act.g, cause: g.event, weight: 4 + Math.min(2, g.moves) })
  if (act.ad) w.classified(act.ad, { a, b })
  w.resent(b, a, e, heat)
  w.book(4, a, b)
  const back = w.grudge(b, a)!
  const total = g.moves + back.moves
  if (total >= 3 && w.rng.chance(0.4)) {
    w.later('sides', 2, () => {
      const c = w.maybe(r => 1 + Math.abs(w.feeling(r, b)) / 20, [a, b])
      if (!c || !w.grudge(b, a)) return
      const i = w.pick('sides', SIDES)
      const e2 = w.emit({ kind: 'sides', section: 'Society', place: i === SIDES[2] ? 'pub' : 'square', who: { a, b, c }, head: i.h, body: i.b, gist: i.g, cause: e, weight: 4 })
      w.resent(b, c, e2, 26)
      w.warm(a, c, 15)
    })
  }
  if (total >= 4) {
    if (w.rng.chance(0.4) && w.every('court', 12)) goToCourt(w, b, a, e)
    else w.later('peace', w.rng.int(3, 7), () => makePeace(w, a, b))
  } else if (w.rng.chance(0.75)) {
    w.later('retaliate', w.rng.int(3, 6), () => { const r = w.grudge(b, a); if (r) retaliate(w, r) })
  }
}

export function makePeace(w: World, a: Resident, b: Resident): void {
  const g = w.grudge(a, b) ?? w.grudge(b, a)
  if (!g) return
  const x = w.pick('peace', PEACE)
  const c = w.someone(r => 1 + Math.max(0, -w.feeling(a, r)) + Math.max(0, -w.feeling(b, r)), [a, b])
  const usesC = /\{c/.test(x.b)
  const e = w.emit({ kind: 'peace', section: 'Society', place: x.at ?? 'square', who: { a, b, c: usesC ? c : undefined }, head: x.h, body: x.b, gist: x.g, cause: g.event, weight: 5 })
  w.forgive(a, b)
  if (x === PEACE[1]) w.resent(c, a, e, 30)
}

/** Fresh insults, for when the town is getting on too well. */
const SLIGHTS: Act[] = [
  { h: '{a} Waved At; Wave Was for Someone Behind', b: '{b} waved warmly across the square this morning. {a} waved back, and then learned that the wave had been for a man behind {a.them}, and then that it had been for a tree. {a} has gone home.', g: '{b} waved past {a} at a tree' },
  { h: 'Resident Described as “Fine”', b: '{a} has learned that {b}, when asked about {a.them}, said {a.they} {a.was} “fine”. {a} has since asked nine people how it was said. Accounts differ on the length of the pause.', g: '{b} described {a} as “fine”, after a pause' },
  { h: 'Haircut Goes Unmentioned', b: '{a} had {a.their} hair cut on Monday. {b} has seen {a.them} four times since and has commented on the weather, a dog, and a different person’s hair. {a} is keeping a tally.', g: '{b} failed four times to mention {a}’s haircut', at: 'salon' },
  { h: 'Casserole Dish Returned Dirty', b: '{b} has returned a casserole dish to {a} with some of the casserole still in it. {b} said that {b.they} had thought {a} might want it. {a} did not recognise the casserole.', g: '{b} returned {a}’s casserole dish with somebody else’s casserole in it' },
  { h: 'Name Mispronounced for Ninth Year', b: '{b} has again pronounced the name of {a} in a way that {a} described as “a different person”. Asked to repeat it, {b} did so, with confidence, and got it wrong in a new place.', g: '{b} mispronounced {a}’s name for the ninth year running' },
  { h: 'Last Bun Taken', b: '{b} bought the last iced bun this morning while {a} was still deciding aloud. {b} then ate it at a normal speed. {a} said it was the normality that {a.they} could not get past.', g: '{b} bought the last iced bun while {a} was deciding aloud', at: 'bakery' },
  { h: 'Invitation Lost in Post, Says Host', b: '{a} was not invited to a supper given by {b}, who said that the invitation must have been lost in the post. The postman has asked for it to be known that he was at the supper.', g: '{b} left {a} out of a supper and blamed the post', at: 'post' },
  { h: 'Joke Explained to {a}', b: '{b} told a joke in the Swan last night and then explained it, to {a} in particular. {a} had understood the joke. {a.They} had simply not thought it was one.', g: '{b} explained a joke to {a}', at: 'pub' },
  { h: 'Parking Space Inherited, Then Disputed', b: '{b} has been standing in the parking space that {a} considers {a.theirs}. {b} does not own a car. {b.They} said that {b.they} {b.was} “seeing what the fuss was about”, and that it was a nice spot.', g: '{b} stood in {a}’s parking space to see what the fuss was about', at: 'garage' },
  { h: 'Thank-You Letter Contained Notes', b: '{a} has received a thank-you letter from {b} for a jar of chutney. It included a mark out of ten and a section headed “Next time”. {a} says there will not be one.', g: '{b} gave {a}’s chutney a mark out of ten' },
]

export const feuds: Starter[] = [
  {
    name: 'retaliate', rest: 2, weight: w => Math.min(5, w.grudges.filter(g => g.heat > 30).length),
    run: w => {
      const g = w.rng.weighted(w.grudges, g => {
        const a = w.get(g.from), b = w.get(g.to)
        if (g.heat < 28 || w.isBusy(a) || w.day - g.day < 1 && g.day > 0 || a.partner === b.id) return 0
        return g.heat * (w.has(a, 'petty', 'proud', 'stubborn') ? 2 : 1) / (1 + a.spotlight + b.spotlight)
      })
      if (g) retaliate(w, g)
    },
  },
  {
    name: 'slight', rest: 4, weight: () => 3,
    run: w => {
      const a = w.someone(w.like('petty', 'proud', 'vain', 'pedantic'))
      const b = w.someone(r => (r.partner === a.id || w.grudge(a, r) ? 0 : 30 - w.feeling(a, r) / 4), [a])
      const s = w.pick('slight', SLIGHTS)
      w.resent(a, b, w.emit({ kind: 'slight', section: 'Society', place: s.at ?? 'square', who: { a, b }, head: s.h, body: s.b, gist: s.g, weight: 3 }), 38)
    },
  },
]
