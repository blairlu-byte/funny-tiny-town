import type { Starter } from '../world.ts'
import type { TownEvent } from '../types.ts'
import { goToCourt } from './court.ts'

/** Bets. {a} proposes, {b} accepts, and somebody pays in kind. */
const WAGERS: { h: string; b: string; g: string; eh: string; eb: string; eg: string }[] = [
  { h: 'Wager Struck Over Whether It Will Rain Indoors', b: '{a} has bet {b} that it will rain inside the town hall before the month is out. {b} took the bet, and then looked at the ceiling. The loser is to wear a bonnet for a week.', g: '{a} bet {b} that it would rain inside the town hall', eh: 'Bonnet Worn After Pipe Bursts', eb: 'A pipe burst above the council chamber on Tuesday, and {b} has begun a week in a bonnet. {b.They} {b.has} pointed out that {a} was seen on the roof with a spanner. {a} said that nobody had mentioned spanners.', eg: '{b} lost a bet with {a} and spent a week in a bonnet' },
  { h: 'Two Residents Bet Each Other They Can Stop Betting', b: '{a} and {b} have each put £5 on being able to give up gambling. The first to place a bet loses. They have asked us what odds we would give.', g: '{a} and {b} bet each other that they could stop betting', eh: 'Bet on Not Betting Voided by Bet', eb: '{a} and {b} have both lost their wager on giving up gambling, having had a side bet on who would lose. The £10 has been put on a horse, which has been described as walking home.', eg: '{a} and {b} lost their bet about giving up betting by betting on it' },
  { h: 'Resident Wagers House Name', b: '{a} and {b} have a bet on which of them can stay awake longest. The winner will get to rename the loser’s house. Both looked very well at eight o’clock last night, when it began.', g: '{a} and {b} bet the names of their houses on staying awake', eh: 'House Renamed “{a.first} Was Right”', eb: '{b} fell asleep at ten past nine and now lives at “{a.first} Was Right”. The sign is brass. {b} has asked friends to write “the house with the green door” instead, and {a} has been round and painted the door.', eg: '{b} lost a bet and now lives in a house called “{a.first} Was Right”' },
  { h: 'Bet Placed on Outcome of Conversation', b: '{a} has bet {b} £2 that {b.they} cannot get through a conversation without mentioning {b.their} knee. It is thought to be the safest bet ever offered in the Swan.', g: '{a} bet {b} that {b.they} could not go without mentioning {b.their} knee', eh: 'Knee Mentioned', eb: '{b} lasted four days without speaking of {b.their} knee, and was at the point of collecting the money when {a} asked how {b.they} {b.was}. It took fifty minutes. {a} has declined the £2, saying that {a.they} had been paid enough.', eg: '{b} mentioned {b.their} knee and lost £2 to {a}' },
  { h: 'Hat to Be Eaten If Claim Proves False', b: '{a} has said that {a.they} will eat {a.their} hat if {b} can jump the brook. {b} has been measuring the brook. {a} has been measuring the hat, and has gone up a size in brook.', g: '{a} promised to eat a hat if {b} could jump the brook', eh: 'Hat Eaten, With Sauce', eb: '{b} cleared the brook at the third attempt, the first two having made it wider. {a} ate the hat at the Swan before an audience. It took until closing. {a} asked for the ribbon to be wrapped up for later.', eg: '{b} jumped the brook and {a} ate a hat' },
  { h: 'Town Divided on Whether Gate Opens In or Out', b: '{a} and {b} have bet a month’s ironing on whether the churchyard gate opens inwards or outwards. Neither will go and look, as each feels that it would show weakness.', g: '{a} and {b} bet a month’s ironing on which way a gate opened', eh: 'Gate Slides', eb: 'The churchyard gate has been inspected and found to slide. {a} and {b} have both lost, and have been doing each other’s ironing since Monday. It has been pointed out that this is the same amount of ironing.', eg: '{a} and {b} both lost a bet about a gate, which slides' },
  { h: 'Race Between Two Paints Announced', b: '{a} and {b} are to settle an old argument about paint by painting a fence each and seeing which dries first. Seats are being put out. The event is expected to be sold by the yard.', g: '{a} and {b} raced two coats of paint', eh: 'Paint Race Ends in Rain', eb: 'The race between {a}’s paint and {b}’s was abandoned at the forty-hour mark, when it rained. Two hundred people had watched, in shifts. Several have asked when the next one is, and one has asked that it be made a little slower.', eg: 'a race between {a}’s paint and {b}’s was rained off' },
]
export const wagers: Starter[] = [{
  name: 'wager', rest: 15, weight: () => 2,
  run: w => {
    const a = w.someone(r => (w.isBusy(r) ? 0 : w.like('competitive', 'stubborn', 'cheerful')(r))), b = w.someone(r => (w.isBusy(r) ? 0 : w.like('competitive', 'gullible', 'proud')(r)), [a])
    const x = w.pick('wager', WAGERS), base = { section: 'Sport' as const, place: 'pub', who: { a, b } }
    const e = w.emit({ ...base, kind: 'wager', head: x.h, body: x.b, gist: x.g, weight: 4 })
    w.later('wager', w.rng.int(4, 8), () => {
      const e2 = w.emit({ ...base, kind: 'wagerEnd', head: x.eh, body: x.eb, gist: x.eg, cause: e, weight: 6, fame: 'the bet' })
      if (w.rng.chance(0.5)) w.resent(b, a, e2, 36)
      else w.warm(a, b, 20)
    })
  },
}]

/** The two Oddys, brother and sister, one former shop. {a} is Agnes, {b} is Barnaby. */
const SHOP_WAR: [string, string, string, string][] = [
  ['oddys', 'Oddy’s Stores Cuts Price of Beans', '{a} has cut the price of beans by a penny. {b}, across the road, does not sell beans, and has ordered four hundred tins so as to be able to charge less for them.', '{a} cut the price of beans, and {b} bought four hundred tins to compete'],
  ['else', 'Beans Now Cheaper Than No Beans', 'Beans at Everything Else are now free, and come with a penny. {a} is giving twopence. One family is understood to have been living on it since Thursday. {b} has told {b.their} sister through this newspaper that {b.they} can keep this up all year.', '{b} began paying customers to take beans'],
  ['oddys', 'Shops Begin Selling Each Other', '{a} has put up a sign offering everything in {b}’s shop at half price. {b} has honoured it, and is now selling the contents of hers. Customers have been going back and forth with the same lamp.', '{a} and {b} each began selling the contents of the other’s shop'],
  ['square', 'Oddys Found to Be Each Other’s Only Customer', 'An inquiry by the bank has shown that since the price war began the only person to have spent money at Oddy’s Stores is {b}, and the only one at Everything Else is {a}. Both were in hats. They have each asked for a loyalty card.', 'the bank found that {a} and {b} were each other’s only customers'],
  ['square', 'Shop War Ends With Ladder', '{a} and {b} have stopped cutting prices, after both needed to change the same street lamp and each turned out to have half of a ladder. It was up for nine minutes. Neither mentioned it, and the beans went back to 40p.', '{a} and {b} used both halves of the family ladder, once'],
]
export const shopWar: Starter[] = [{
  name: 'shopwar', rest: 150, weight: w => (w.day < 15 ? 0 : 1),
  run: w => {
    const a = w.get('agnes'), b = w.get('barnaby')
    const next = (i: number, cause?: TownEvent) => {
      const [place, head, body, gist] = SHOP_WAR[i]!
      const e = w.emit({ kind: 'shopwar', section: 'Business', place, who: { a, b }, head, body, gist, cause, weight: 6, fame: 'the price war' })
      if (i < 4) { w.resent(b, a, e, 10); w.later('shopwar', w.rng.int(4, 7), () => next(i + 1, e)) }
      else w.warm(a, b, 25)
    }
    const g = w.grudge(a, b)
    next(0, g && w.event(g.event))
  },
}]

/** This newspaper's own contribution to events. {e} edits, {a} is misprinted. */
const MISPRINTS: { h: string; b: string; g: string; c: string }[] = [
  { h: 'Forty Attend {a}’s Bath', b: 'Owing to a misprint in this newspaper, an announcement that {a} would be giving a talk at eight read “taking a bath”. About forty people came. {a} was, as it happens, in it. {e} has apologised, and several of those present have written to say how much they got out of it.', g: 'a misprint in this newspaper led forty people to attend {a}’s bath', c: 'We said that {a} would be taking a bath at eight. We should have said that {a.they} would be giving a talk. {a.They} did take the bath.' },
  { h: '{a} Reported Dead, Asks for Extra Copies', b: 'A list of prizewinners containing {a} was printed yesterday under the heading “Deaths”. {a} has had eleven casseroles and has learned who {a.their} friends are, which was the same number as before. {e} said that it was a very respectful layout.', g: 'this newspaper listed {a} among the dead, instead of the prizewinners', c: '{a} is not dead. We regret the error and have asked for the wreath back.' },
  { h: 'Misprint Puts {a} in Charge of Navy', b: 'This newspaper stated on Monday that {a} “has the navy”. The word was “gravy”. {a} has since received two letters from admirals, and has replied to one of them firmly. {e} is looking into whether anything has moved.', g: '{a} was said by this newspaper to have the navy, when it was the gravy', c: 'For “navy”, please read “gravy”, except where ships are mentioned.' },
  { h: 'Recipe Omits Word “Not”', b: 'A recipe supplied by {a} appeared here on Friday without the word “not”. Nine households followed it. The fire was small and the cake, by all accounts, was very moist in the parts that remained. {e} has reprinted the word on its own, on page two.', g: 'this newspaper printed {a}’s recipe without the word “not”', c: 'Not.' },
  { h: 'Horoscope Printed as Council Order', b: 'Two columns were exchanged in yesterday’s edition, and forty people born in March stayed indoors by order of the council, while {a}, a Virgo, was told to expect resurfacing. {a} waited in all day. {e} said that both had been accurate in their way.', g: 'this newspaper swapped the horoscope with a council notice, and {a} waited in to be resurfaced', c: 'Those born under Virgo will not now be resurfaced until June.' },
  { h: 'Advertisement Sells {a}’s House by Mistake', b: '{a} came home on Wednesday to find a couple measuring up. {a.Their} advertisement for a “mouse, free” had gone in without its first letter being quite right. {e} has offered {a} a year’s subscription, and the couple have offered {a.them} the box room.', g: 'a misprint in this newspaper gave away {a}’s house', c: 'The house offered free by {a} was a mouse. The mouse has gone.' },
]
export const press: Starter[] = [{
  name: 'press', rest: 24, weight: w => (w.day < 4 ? 0 : 1.6),
  run: w => {
    const ed = w.get('marjorie'), a = w.someone(r => (w.isBusy(r) || r.id === 'felix' ? 0 : 1), [ed]), x = w.pick('misprint', MISPRINTS)
    const e = w.emit({ kind: 'misprint', section: 'Town', place: 'paper', who: { a, e: ed }, head: x.h, body: x.b, gist: x.g, weight: 6, fame: 'the misprint' })
    w.correction(x.c, { a })
    w.resent(a, ed, e, 40)
    if (w.has(a, 'litigious', 'proud', 'stubborn') && w.every('court', 10)) w.later('sue', 3, () => goToCourt(w, a, ed, e))
  },
}]
