import { ARMBANDS } from './armbands.ts'
import { monthDay } from '../calendar.ts'
import type { Resident, TownEvent } from '../types.ts'
import type { Starter, World } from '../world.ts'

/**
 * What the magistrate, Edith Marrable, holds against each resident. She was at school with the old ones and
 * taught the rest, and rules on this rather than on the evidence. Must read well after both "who" and "had".
 */
export const SCHOOL: Record<string, string> = {
  harold: 'put his name on somebody else’s jam tart', winifred: 'told the class what everybody’s lunch had cost', dora: 'brought a suitcase to a one-hour nature walk',
  constance: 'voted for herself as milk monitor, twice', nigel: 'asked for the register to be read again', ivor: 'owned up to a broken window that was not broken',
  prudence: 'counted the other row’s hymn books', anselm: 'told the cast of the school play that it would not go well', marjorie: 'sent back a birthday card with the spelling marked',
  felix: 'told everybody what was in the prize parcel', agnes: 'sold a ruler to the person sitting next to her', barnaby: 'kept a list of what his sister had for lunch',
  lionel: 'laughed at something before it was funny', beryl: 'said that the school dinner was fine', cuthbert: 'left a spirit level on the teacher’s chair',
  sylvia: 'marked the teacher’s marking', tobias: 'said sorry to a chair while somebody was sitting on it', gwendolyn: 'read out a note that was on its way to someone else',
  desmond: 'cried at the washbasin and said that it was the tap', petra: 'turned off the school bell to see what would happen', magnus: 'let the class rabbit out, and said that it had asked',
  clementine: 'wept all through a nativity in which she was a wall', oswald: 'brought the same stone to show and tell four times', ines: 'told one girl’s secret to another as a cure for hiccups',
  rupert: 'charged for turns on a swing', bart: 'said that it would rain on sports day, and looked pleased', josie: 'brought in something for the nature table that ate the nature table',
  moira: 'kept count of who had not said thank you', alastair: 'asked how tall everybody was, and made a note of it', yusuf: 'put the school clock back together with one piece left over',
  leyla: 'counted the biscuits before and after prayers', hamish: 'kept a whole nature walk waiting', philippa: 'objected to the result of musical chairs',
  colin: 'held on to the banister with both hands', rosalind: 'bowed before the end', theo: 'hummed through a two-minute silence',
  nadia: 'fed her lunch to a pigeon and then asked for another lunch', walter: 'told a teacher the right time in front of people', ursula: 'only mouthed the school song',
  percy: 'knocked on the classroom door and hid', fern: 'thanked the coat pegs by name', gareth: 'measured the playground and sent in a bill',
  lucinda: 'promised the class a white Christmas', kenji: 'made an ashtray and said that it was a horse', odette: 'signed her own school report',
  stanley: 'looked in the staff-room bin', hollis: 'said that the nature table was a private matter', vernon: 'named the wrong child, with a diagram', imogen: 'held on to one mitten from the lost property box',
}

/** `gap` is the exact number of days since the part before, where the text depends on it, or a range. */
interface Part { gap?: number | [number, number]; h: string; b: string; g: string; at?: string }
/** What a case leaves between the two: friendship, a truce with no warmth in it, a worse grudge, or both of them shown to be wrong. */
type End = 'friends' | 'truce' | 'sour' | 'wrong'
interface Case {
  /** Matches the headline of the event that is taken to court. */
  was: RegExp
  /** Who is who among that event's actors, in order. {a} brings the case and {b} answers it. */
  cast: string
  what: string
  ok?: (w: World) => boolean
  /** The hearing, then what comes of the sentence. {m} is the magistrate, {k} the constable, {c} somebody else; {mark} and {marka} are what she remembers of {b} and {a}. */
  /** 'armband' stands for the part that depends on the bylaw. */
  parts: (Part | 'armband')[]
  end?: End
  law?: [law: string, breach: string]
  /** Something that stays in the town for good, and appears on the map. */
  leaves?: string
  /** Notices printed on the days after the hearing. An empty one is a day missed. */
  notices?: string[]
  /** One last advertisement, with the last part. */
  ad?: string
  /** What else the last part changes. */
  then?: (w: World, x: { a: Resident; b: Resident; c: Resident; m: Resident; e: TownEvent; cause: TownEvent }) => void
}

/** What she holds against somebody, unless her own mark book has since cleared them. It makes no difference to the ruling. */
const held = (w: World, r: Resident) => (w.memo.has('cleared:' + r.id) ? 'been no trouble at school, according to the book' : SCHOOL[r.id])
const lawBroken = (w: World, e: TownEvent) => w.laws.find(l => e.causes.includes(l.event))

export const COURT: Case[] = [
  {
    was: /^Moat Begun/, cast: 'ba', what: 'the moat', end: 'friends',
    parts: [
      { h: 'Moat Must Have Ferry, Court Finds', b: '{a} told the court that {b}’s moat had been dug against {a.them} personally. {b} agreed that it had. {m} did not need to hear any more, as she remembered from school that {b} had {mark}. For six weeks {b} is to row {a} across on request. The moat is nine feet wide, and on the other side of it is {b}.', g: 'the court ordered {b} to row {a} across {b.their} moat, on request, for six weeks' },
      { gap: 14, h: 'Boatman and Passenger Not on Speaking Terms', b: '{b} has rowed {a} over the moat thirty-one times. The two are not speaking, so {a} rings a bell. There is nothing for {a.them} to do on the far side, and after a short stand on the step {a.they} {a.is} rowed back. {b} has put a cushion in the stern. {b.They} told this newspaper that it was for the look of the boat.', g: '{b} put a cushion in the boat for {a}, to whom {b.they} {b.was} not speaking', at: 'square' },
      { gap: 28, h: 'Moat Dry; Ferry Still Running', b: 'The moat dried up ten days ago. {b} has gone on pulling the boat across on a rope, with {a} in it, as the court had said six weeks. {a} offered to get out and walk, and was told to keep {a.their} hands inside. The sentence came to an end today with the boat halfway over. {b} took {a.them} the rest of the way.', g: '{b} went on ferrying {a} over a dry moat until the sentence ended, and then a little further', at: 'square' },
    ],
  },
  {
    was: /^Brass Band Hired/, cast: 'ba', what: 'the brass band', end: 'friends',
    parts: [
      { h: 'Band May Not Play Where {a} Can Hear It', b: '{a} has won {a.their} case over the brass band that {b} hired to follow {a.them}. {b} said in defence that it was a good band. {m} replied that {b} had {mark}, and that she had heard excuses then as well. The band must stop at once whenever {a} can hear it. It has been paid for until the end of next month, and will be in the square.', g: 'the court ruled that the brass band hired by {b} must stop whenever {a} can hear it' },
      { gap: [13, 17], h: 'Concerts Ruined by Arrival of {a}', b: 'The band has been drawing good crowds in the square. It is bound by law to stop when {a} comes near, and it does so in the middle of the note. {a} went on Saturday to see what everyone was enjoying, and forty people turned round. {a.They} {a.has} walked into nine silences this week. {a} now goes home by the farm, so that people can have the second half.', g: '{a} took the long way home so that other people could hear the band', at: 'square' },
      { gap: [18, 24], h: 'Tune Has No End, Audience Finds', b: '{a} went to ask {b} how the band’s tune ended, as {a.they} had never been allowed to hear it. {b} did {b.their} best on a comb. They went to the magistrate together and had the order lifted, and on Sunday the band played to the two of them in the front row. The tune does not end. It goes back to the beginning. They stayed for it four times, in case.', g: '{a} and {b} sat through the band’s tune four times, waiting for it to end', at: 'square' },
    ],
  },
  {
    was: /^Rival Weather Vane/, cast: 'ba', what: 'the weather vane', end: 'sour', law: ['pointing must be shared out equally', 'pointing twice at the same person'],
    parts: [
      { h: 'Weather Vane to Point at Everyone in Turn', b: '{b} must stop pointing {b.their} weather vane at {a}. {m} said that she had never minded pointing so long as it was fair, and that nobody could expect fairness from a person who had {mark}. The vane is to point at a different house each day until it has done them all. {k} will turn it at eight. There are forty-two houses, and {a}’s is to count as done.', g: 'the court ordered {b}’s weather vane to be pointed at every house in turn' },
      { gap: [15, 18], h: 'Houses Smartened Up Ahead of Vane', b: 'The weather vane has reached Mill Lane. People there were put out at first. It has since been noticed that the whole town looks where it is pointing, and two gates have been painted. {c} was pointed at on Tuesday and gave a lunch. {a}, who had it for weeks and never thought to have anybody in, has asked {k} whether {a.they} could go again.', g: '{c} gave a lunch for being pointed at, and {a} asked to be pointed at again', at: 'square' },
      { gap: [23, 26], h: 'Vane Seen Not Pointing at {a}, All Day', b: 'The last house on the list was {b}’s, which the vane stands on. {k} could not get it to point there, and tied it so that it pointed straight down. That was the end of the sentence, and {b} may now do as {b.they} {b.was} doing before. {b.They} {b.has} left it tied. {b.They} explained that from {a}’s kitchen a person can see it not doing so at any hour. {a} has sent away for a vane of {a.their} own. It is a different finger.', g: '{b} left {b.their} weather vane where {a} could see it not pointing at {a.them}', at: 'square' },
    ],
  },
  {
    was: /Acquires Map$/, cast: 'ba', what: 'the map', end: 'truce',
    parts: [
      { h: 'Map Upheld; {b} to See to Drains', b: '{b} had put up a map that gave {b.themself} the town and {a} the pond. {a} wanted it struck down. {m} said that {b} had {mark}, and that taking things away from {b.them} had done no good then. The map is to stand for four weeks, and whoever has a thing on it must look after it. {b} asked about the drains, and was told that they were {b.theirs}.', g: 'the court let {b} keep the town for four weeks, and the drains with it' },
      { gap: 14, h: 'Owner of Town Got Out of Bed for Lamp', b: '{b} was got out of bed on Monday for a lamp, on Tuesday for a gutter, and on Wednesday by {c}, who had heard a noise and wished to know whether it was one of {b.theirs}. Under the ruling on the map {b.they} also {b.has} eleven hundred yards of pavement to sweep. {a} has the pond. {a.They} fed the ducks at ten, and that was that.', g: '{b} was got out of bed three times to see to the town, while {a} fed the ducks', at: 'square' },
      { gap: 14, h: 'Map Comes Down; Lamp and Duck Not Returned', b: 'The map came down today, and the town has gone back to everybody, except for two things. {b} has kept the lamp outside {a}’s house, which {b.they} had got out of bed to mend, and turns it off at nine. {a} has kept a duck that {b} was known to be fond of. Each could have the other’s for the asking. The clerk has offered to write down who it was that asked first, and they have both said that this was just what they were afraid of.', g: '{b} kept the lamp outside {a}’s house, and {a} kept a duck that {b} was fond of', at: 'pond' },
    ],
  },
  {
    was: /^Rival Statue Unveiled/, cast: 'ba', what: 'the lard statue', end: 'truce', leaves: 'statue',
    parts: [
      { h: 'Lard Statue to Be Replaced With One That Lasts', b: 'The statue of {a} that {b} made out of lard had gone by the time the case came to court. {m} called it poor work. She had expected nothing else from somebody who had {mark}. {b} must make another, in something that will stay up, and it must look like {a}. {a} had been hoping for £20. {a.They} will now be needed for sittings on Mondays and Wednesdays.', g: 'the court ordered {b} to make a proper statue of {a}' },
      { gap: [18, 21], h: 'Sitter and Sculptor Disagree Over Chin', b: '{b} has been at work on {a} in cement for nearly three weeks, and has got as far as the chin. {a} says that it is not {a.theirs}. {b} held up a mirror, and there was no more done that day. {a} came back on the Wednesday with a photograph from some years ago. {b} has agreed to do that chin, if the rest can be from now.', g: '{a} and {b} came to terms over the chin on a statue of {a}', at: 'theatre' },
      { gap: [18, 23], h: 'Statue So Like {a} That People Avoid It', b: 'The cement statue of {a} has gone up in the square. It has {a.their} way of waiting for you to finish. Two people have already crossed the road, and {c} has had words with it about a ladder. {b}, who spent four weeks on the face, has asked for it to be spoken to more politely.', g: '{b}’s statue of {a} went up in the square, and {c} had words with it', at: 'square' },
    ],
  },
  {
    was: /^Exhibition Opens/, cast: 'ba', what: 'the exhibition', end: 'friends',
    parts: [
      { h: 'Court Orders Exhibition of {a}’s Good Points', b: '{b} had filled the library with evidence against {a}, and {a} sued. {m} went round it, and thought it well laid out but only half of an exhibition. It was just what she would have expected from somebody who had {mark}. {b} has six weeks to put on the other half, showing what there is to be said for {a}. It must be the same size. The first had forty exhibits.', g: 'the court ordered {b} to hold an exhibition of {a}’s good points' },
      { gap: [17, 20], h: 'Good Points Stand at Eleven', b: '{b} needs forty good points of {a}’s, and has found eleven, two of which are the same umbrella. {b.They} {b.has} begun following {a.them} about with a notebook. {a} knows this, and has been holding open the door of the bank since Tuesday. {b} has put that down as one.', g: '{a} held a door open for days, and {b} counted it as one good point', at: 'bank' },
      { gap: [20, 24], h: 'Cup Appears in Both Exhibitions', b: 'The exhibition of {a}’s good points was one short on the morning that it opened. {b} got out the chipped cup that had been the centre of the case against {a}, to see whether anything could be done with it, and looked underneath. {a} had given it to {b.them}, the winter that {b}’s own were broken. It had not been chipped then, and {b} knows who did that. It has a new card.', g: '{b} found that the worst of the evidence against {a} had been a present from {a.them}', at: 'library' },
    ],
  },
  {
    was: /^Fireworks Spell/, cast: 'ba', what: 'the fireworks', end: 'friends', leaves: 'boat',
    parts: [
      { h: 'Last Word of Firework Display Still Owed', b: 'The court has considered the fireworks in which {b} got as far as “{a.first} IS A”. {a} wanted an apology. {m} thought that anybody who had {mark} would apologise and mean nothing by it, and that in any case she wished to know how it ended. {b} is to put up the last word. It must be true, and it must be kind. There are enough rockets left for four letters.', g: 'the court ordered {b} to finish a firework message about {a} with a kind word of four letters' },
      { gap: [12, 16], h: 'Kind Word of Four Letters Sought', b: 'A box has been put in the library for suggestions as to what {a} is. It must be kind, it must have four letters, and {b} must be able to say it honestly. “SAINT” was too long, and “STAR” has been withdrawn by the person who put it in. {a} looked in on Friday and waited while {b} went through the box. {a.They} asked whether it would help if {a.they} did something.', g: '{a} offered to do something nice, to help {b} find a kind word for {a.them}', at: 'library' },
      { gap: [13, 18], h: 'Rescue Boat Arrives After Display', b: 'The sky above Hensley Farm last night read “{a.first} IS A HELP”, and {a} had to sit down. Because of the hill, only the last word could be seen from Upper Wickling. They sent a boat. It came by road, with four men and a blanket, and nobody liked to say anything. {a} was put in the blanket, next to {b}. The boat has been left on the pond, in case.', g: '{b} called {a} a help in fireworks, and Upper Wickling sent a boat', at: 'pond' },
    ],
  },
  {
    was: /Changes Will to Leave/, cast: 'ba', what: 'the dirty look', end: 'friends',
    parts: [
      { h: 'Dirty Look to Be Paid in Instalments', b: '{b} has left {a} a dirty look in {b.their} will, and {a} told the court that {a.they} should not have to wait. {m} agreed. She said that {b} had {mark}, and that with that sort it was best to have everything up front. {a} is to get the look in five parts, on Mondays at eleven, outside the post office. {k} will attend, to see that each is given in full.', g: 'the court ordered {b} to give {a} a dirty look in five weekly parts' },
      { gap: 18, h: 'Third Look Not Up to Standard', b: '{k} would not sign for this morning’s dirty look from {b} to {a}, as {k.they} felt that there was nothing behind it. It was the third of five. {a}, who had put on a coat specially, asked {b} to think about the business with the will. {b} shut {b.their} eyes and tried. {b.They} {b.is} to go home and rest, and do two next week.', g: '{k} refused to sign for a dirty look that {b} had not put enough into', at: 'post' },
      { gap: 14, h: 'Final Look Entered as Fond', b: 'The last part of the dirty look that {b} owed {a} was given this morning outside the post office. {k} watched it closely, and has entered it as “fond”. {a} said that it was not what {a.they} had been left, and that {a.they} would not be sending it back. {b} would like it to be known that {b.they} had something in {b.their} eye.', g: 'the last of the dirty looks that {b} owed {a} was found to be fond', at: 'post' },
    ],
  },
  {
    // Marrows are out of the question in winter.
    was: /^Duel Fought With Marrows/, cast: 'ba', what: 'the marrows', end: 'friends', ok: w => (w.day - 1) % 365 < 150,
    parts: [
      { h: 'Duellists to Raise a Marrow Together', b: '{a} and {b} have both been found guilty of using marrows in anger. {m}, who has won the marrow show eight times, could not speak for a moment. She then said that one of them had {marka} and the other had {mark}, and that she blamed herself. They are to bring up a marrow between them. It is not to be left on its own.', g: 'the court ordered {a} and {b} to raise one marrow between them' },
      { gap: [20, 26], h: 'Marrow Has Somebody With It at Night', b: '{a} and {b} are taking turns to sit with their marrow. {b} does the nights. {a} says that {b} talks to it too much, and {b} says that it is always difficult after a day with {a}. They leave each other notes under a stone. The latest reads “Took the sun well. Do not wake it.”', g: '{a} and {b} began leaving each other notes about their marrow', at: 'allotments' },
      { gap: [24, 30], h: 'Marrow Sentence Ended Early by Magistrate', b: 'The marrow that {a} and {b} have been raising by order of the court was measured on Friday, and is the biggest in the town. {m}, who hopes to win the show for a ninth time, looked at it for a good while. She has ruled that the two of them have suffered enough, and that the marrow should be eaten at once. They had it on Sunday, without much talk, and sent her a slice. She found it watery.', g: '{m} had the marrow raised by {a} and {b} eaten when it grew bigger than hers', at: 'allotments' },
    ],
    then: (w, { a, b, m, e }) => { w.resent(a, m, e, 34); w.resent(b, m, e, 34) },
  },
  {
    was: /^Ceasefire Broken by Sneeze/, cast: 'ba', what: 'the sneeze', end: 'friends',
    parts: [
      { h: 'Sneeze Found to Have Been Meant', b: '{b} told the court that the sneeze that ended {b.their} ceasefire with {a} had been an accident. {m} said that {b} had also {mark}, and that there were only so many accidents. For four weeks {b.they} must go to {a} after every sneeze, in person, and say that it was not meant. {b} sneezed twice while this was being read out, and made a start.', g: 'the court ordered {b} to apologise to {a} in person after every sneeze' },
      { gap: 8, h: 'Sneezer Cannot Get Away', b: '{b} sneezed on Monday and went round to {a}’s to say that it was not meant. {a} has a cat. {b} sneezes if there is a cat, and each sneeze has to be apologised for before {b.they} can go. On Wednesday {b.they} got as far as the gate. {a} has made up the spare bed, and has put the cat outside for {b.them}, by the gate.', g: '{b} could not stop apologising to {a} for long enough to go home', at: 'square' },
      { gap: 20, h: 'Sneeze Goes Unreported', b: '{b}’s four weeks of apologising to {a} are over. {b.They} had packed, and the two of them were having a last cup of tea, when there was a sneeze, and it was {a}. Nothing was said for about a minute. {a} has told this newspaper that it did not happen. {b}, who was asked separately, said that it had not been meant.', g: '{a} sneezed, and {b} said that it had not been meant', at: 'square' },
    ],
  },
  {
    was: /^Stolen Pond Had Leaked/, cast: 'ba', what: 'the pond', end: 'wrong',
    parts: [
      { h: 'Pond to Be Returned in Full, by Bucket', b: '{a}’s pond, which leaked into {b}’s cellar, has to be given back. {b} said that it had come in by itself. {m} remembered that {b} had {mark}, and did not believe that a pond would go to {b.them} without encouragement. {b} is to carry it home in a bucket, and {k} is to count. {a} has a note of how deep it was.', g: 'the court ordered {b} to carry {a}’s pond back in a bucket' },
      { gap: [12, 16], h: 'Pond Is Eleven Cups Short', b: '{b} brought the last of {a}’s pond up from the cellar on Sunday, after four hundred and six buckets. {a} measured it, and it was eleven cups short. {b} said that some of it would have dried. {a} said that it had been perfectly wet when it left. {b} has made up the difference from the tap, and {a} has asked for that water to be kept at one end.', g: '{b} gave {a} back {a.their} pond, eleven cups short', at: 'pond' },
      { gap: [16, 22], h: 'Pond Belonged to Neither of Them', b: '{k}, who had been counting the buckets, went down to {b}’s cellar for the last one and found a pipe. It is the water main, and it burst in 2019. {a} has never had a pond. {a.They} {a.has} had a leak, with fish in it. {b} has never had {a}’s pond in {b.their} cellar, and had carried four hundred and six buckets of the town’s water across the road to somebody it did not belong to. They have been sent one bill between them. {a} has put it through {b}’s door nine times, and has had it back ten.', g: '{a} and {b} learned that the pond they had gone to court over was a burst main', at: 'square' },
    ],
  },
  {
    was: /^Cake Culprit/, cast: 'ba', what: 'the birthday cake', end: 'friends', law: ['no remark may be carried out', 'taking somebody at their word'],
    parts: [
      { h: '{b} to Do Exactly as {a} Says for Two Weeks', b: '{b} took away {a}’s birthday cake because {a} had wished aloud that it would all go away. {m} found that {b} had simply done as {b.they} {b.was} told. This was not like the {b.first} she knew, who had {mark}, and she thought that it ought to be encouraged. {b} is to do exactly what {a} says for a fortnight. {a} said that this was the last thing {a.they} wanted, and was advised to be careful.', g: 'the court told {b} to do exactly what {a} said for two weeks' },
      { gap: 7, h: 'Shed Gone by Four After Remark', b: '{a} remarked on Monday that {a.they} could do without that shed. {b}, who must do exactly as {a} says, had it down by four. On Tuesday {a} finished a telephone call by asking to be remembered to everybody. {b} was in the room at the time. {b.They} {b.has} been to thirty-one houses so far, and at each has asked people whether they remember {a}.', g: '{b} took down {a}’s shed because of a remark, and went to thirty-one houses because of another', at: 'square' },
      { gap: 7, h: 'Final Instruction Carried Out on Doorstep', b: '{a} did not speak for the last three days of {b}’s sentence, so as to be safe. At the door this morning, with a minute to go, {a.they} forgot, and told {b} not to be a stranger. {b} gave {b.their} full name, {b.their} age, and what {b.they} had wanted to be as a child. {a} had had no idea. They were still on the step at lunchtime. The shed is to be put back.', g: 'told by {a} not to be a stranger, {b} explained what {b.they} had wanted to be as a child', at: 'square' },
    ],
  },
  {
    was: /^Ladder Returned as Two/, cast: 'ab', what: 'the ladder', end: 'friends',
    parts: [
      { h: '{b} to Serve as Top Half of Ladder', b: '{a} has gone to law over a ladder that {b} borrowed and sawed in half. {a} got only the bottom back. {m} remembered that {b} had {mark}, and told {b.them} to stand against the wall. {b.They} came to within an inch of the missing half. For five weeks {b.they} must go when called, and reach things down for {a}. {b} said that {b.they} still had the top of the ladder, and was asked not to change the subject.', g: 'the court ordered {b} to reach things down for {a} in place of half a ladder' },
      { gap: 14, h: 'Teapot on Wardrobe Was Warm', b: '{b} has been called to {a}’s house nineteen times to do the work of half a ladder. {b.They} {b.has} begun to notice that some of the things {b.they} had reached down were back up again. On Wednesday it was the teapot, from the top of the wardrobe. {a} said that that was where it was always kept. {b} did not say anything, but it was warm.', g: '{b} reached down {a}’s teapot from the top of a wardrobe, and it was warm', at: 'square' },
      { gap: 21, h: 'Everything {a} Owns Is Above Seven Feet', b: '{b} finished five weeks as the top half of a ladder today. {a} shook {b.them} by the hand and shut the door, and only then looked up. There was not a cup in the house that {a.they} could reach. {a.They} drank some tea out of a vase, thought about it, and telephoned. {b} already had {b.their} coat on.', g: '{a} had put everything out of reach, and had to ask {b} to come back', at: 'square' },
    ],
  },
  {
    was: /^Table Had Become Load-Bearing/, cast: 'ab', what: 'the trestle table', end: 'truce',
    parts: [
      { h: 'Table Awarded to Owner, With Room on Top', b: 'The court was asked today who owns a trestle table that was borrowed from {a} and is holding up the back bedroom of {b}. {m} remembered that {b} had {mark}, and found for {a}. The table is {a.theirs}, and so is anything that has been put on it. {a} had only come about the table. {a.They} now {a.has} a bedroom in {b}’s house.', g: 'the court gave {a} back {a.their} trestle table, with the bedroom of {b}’s that was standing on it' },
      { gap: [12, 16], h: 'Owner of Bedroom Would Like Lights Out by Ten', b: '{a} has been to see the bedroom that {a.they} {a.was} awarded in {b}’s house. {a.They} straightened a picture, and got the window open. {b}, who sleeps there, has been asked to keep {b.their} feet off the wall, and to have the light out by ten. {b} said that it had always been a cold sort of room, and that nobody had taken an interest in it before.', g: '{a} asked {b} to have the light out by ten in the bedroom that {a.they} now owned', at: 'square' },
      { gap: [15, 20], h: 'Rent for Table Left on Window Sill', b: '{a} went on Sunday to open the window in the bedroom that {a.they} {a.was} awarded in {b}’s house, and found that {b} had moved out of it, and was sleeping in the bath. {a} said that there had been no need for that. {b} said that {b.they} knew there had not. {a} has given up the bedroom, but not the table that holds it up, which is now on hire at 10p a week. {b} leaves the money on the outside of the sill. {a} comes for it after dark.', g: '{b} began leaving 10p a week on a window sill so as not to have to see {a} about a table', at: 'square' },
    ],
  },
  {
    was: /^(?:Offence Committed in Front|Resident Hands Self In|Accused Denies Everything|Reported by Own|Constable Gives Chase|Offender Asks for|Resident Requests Forty)/, cast: 'b', what: 'a bylaw',
    parts: [
      { h: 'Offender to Wear Armband Until Next Offender', b: '{b} has been convicted of {breach}. {a}, who brought the case, had made drawings. {m} did not look at them. She said that {b} had {mark}, and that what {b.they} needed, then as now, was some responsibility. {b} is to wear an armband and watch for the next person to do it. The armband will then go to them.', g: 'the court made {b} wear an armband until somebody else was caught for {breach}' },
      'armband',
      { gap: [12, 17], h: 'Armband Passes to Court Itself', b: 'The court’s armband has changed hands. {b} was on the way home when {b.they} came upon {m}, by herself, in the act. The offence was {breach}. She said that she had been thinking about something else. She then found herself guilty, as she remembered having once told a teacher that she had a stomach ache. {b} did up the pin for her. The bylaw is to be dropped, as she cannot write with that arm.', g: '{b} caught {m} breaking a bylaw, and passed her the armband', at: 'square' },
    ],
    then: (w, { cause }) => { w.laws = w.laws.filter(l => !cause.causes.includes(l.event)) },
  },
  {
    was: /^Last Bun Taken/, cast: 'ab', what: 'an iced bun', end: 'sour',
    parts: [
      { h: '{b} Must Offer {a} Everything First', b: '{b} bought the last iced bun while {a} was still deciding aloud, and {a} has taken it to court. {m} remembered that {a} had {marka}. {b}, however, had {mark}, and she had always thought that the worse of the two. For three weeks {b} may not buy anything until it has been offered to {a}. This is to include stamps.', g: 'the court ordered {b} to offer {a} everything before buying it' },
      { gap: 9, h: 'Haddock Offered at Ten to Seven', b: '{b} cannot buy anything until {a} has said that {a.they} would not like it. In the past week {a.they} {a.was} offered eleven stamps, some guttering and, at ten to seven in the morning, a haddock. {a} has turned down everything except for an appointment at the dentist, which was at a better time than {a.theirs}.', g: '{a} turned down {b}’s haddock at ten to seven, and took {b.their} appointment at the dentist', at: 'oddys' },
      { gap: 11, h: '“No, No, You Have It” Taken to Mean No', b: 'There was one iced bun left at the bakery on Tuesday. {b}, who must offer {a} everything first, went and found {a.them}, and held it out. {a} had been waiting for this for nearly three weeks. {a.They} said, “No, no, you have it.” {b} had it. {a} has explained to this newspaper that {a.they} had been going to say yes the second time. {a.They} {a.has} written to ask the court whether there is a second time.', g: '{a} told {b} to have the last bun, out of politeness, and {b.they} had it', at: 'bakery' },
    ],
  },
  {
    was: /^Trophy Taken Home by Wrong Person/, cast: 'ba', what: 'the trophy', end: 'friends',
    parts: [
      { h: 'Facts to Be Engraved on Trophy at 4p a Letter', b: '{b} took home a trophy that {a} had won, and had {b.their} own name put on it. {m} was not surprised, in view of the fact that {b} had {mark}. She has ruled that whatever is on a trophy must be true. {b} may leave {b.their} name where it is, but is to have the rest of the facts engraved after it, in words that {a} agrees to.', g: 'the court ordered {b} to have the facts engraved on {a}’s trophy' },
      { gap: [12, 16], h: 'Wording Has Reached the Handles', b: 'The facts about {a}’s trophy have now gone twice round the cup and up one handle. {b} accepted “did not win”, but wanted “by much” after it. {a} would allow “by much” if it were followed by “though it felt longer to those watching”. The engraver has asked for a day off. {b} owes £11.', g: '{a} and {b} argued over the wording on a trophy until it reached the handles', at: 'hall' },
      { gap: [15, 20], h: 'Trophy Continued on Second Trophy', b: 'A second cup has had to be bought, as there was no room left on the first. {a} has the one that says who won. {b} has the other, which begins “but it should be said for {b.first}”, and goes on to the wind, {b.their} knee, and how close it was. {b} had thought that it was {b.their} own idea of what to put. {a} wrote it, and paid for the knee.', g: '{a} had kind things about {b} engraved on a second trophy', at: 'hall' },
    ],
  },
  {
    was: /Reported Dead, Asks for/, cast: 'ab', what: 'the deaths column', end: 'friends',
    parts: [
      { h: 'This Newspaper Must Say That {a} Is Alive', b: 'A case was brought today by {a}, whom this newspaper had listed among the dead. {b} told the court that it had been a very handsome layout. {m} remembered that {b} had {mark}, and said that there was no pleasing some people. We are to print a notice on each of the next twelve days, saying that {a} is alive. We are glad to do it.', g: 'the court ordered this newspaper to say for twelve days that {a} was alive' },
      { gap: 9, h: 'Notice Left Out; Casseroles Arrive', b: 'Owing to lack of space, this newspaper did not say yesterday that {a} was alive. By nine this morning {a.they} had been brought eleven casseroles, by the same eleven people as before. {a} answered the door to each of them {a.themself}. Three left the casserole anyway. {b} said that it showed how closely the small advertisements are read.', g: 'this newspaper forgot to say that {a} was alive, and eleven casseroles arrived', at: 'paper' },
      { gap: 6, h: '{a} Would Like to Go on Being Alive in Print', b: 'The last of the notices ordered by the court appeared on Tuesday. {a} had got into the way of looking for it at breakfast. {a.They} came to this office with 40p, and asked whether it could go in now and then. {b} would not take the money, and said that it was a pleasure to print something that could be checked.', g: '{a} asked this newspaper to go on saying that {a.they} {a.was} alive', at: 'paper' },
    ],
    notices: [
      'BY ORDER OF THE COURT: {a} is alive. (Notice 1 of 12.)', 'BY ORDER OF THE COURT: {a} is alive. (Notice 2 of 12.)', 'BY ORDER OF THE COURT: {a} is alive. We saw {a.them} yesterday with a bag.', 'BY ORDER OF THE COURT: {a} is alive. There is no need to ring.',
      'BY ORDER OF THE COURT: {a} is alive, and has a cold.', 'BY ORDER OF THE COURT: {a} is alive. The cold is better.', 'BY ORDER OF THE COURT: {a} is alive. (Notice 7 of 12.)', '',
      'BY ORDER OF THE COURT: {a} is alive. {a.They} {a.was} also alive yesterday.', 'BY ORDER OF THE COURT: {a} is alive. Would those who are owed a dish please call for it.', 'BY ORDER OF THE COURT: {a} is alive. (Notice 11 of 12.)', 'BY ORDER OF THE COURT: {a} is alive. This is the last notice. After today {a.they} will have to be taken on trust.',
    ],
    ad: '{a.short} is alive. (Not by order. We thought that people would like to know.)',
  },
  {
    was: /^Score of Card Game/, cast: 'ab', what: 'a game of cards in 2012', end: 'wrong',
    parts: [
      { h: 'Card Game of 2012 to Be Played Again', b: '{b} has a scorecard to show that {a} lost at cards in 2012, and {a} has a feeling that {a.they} did not. {m} would not rely on either, as one of them had {mark} and the other had {marka}. The game is to be played again at the Swan just as it was, with the same people, the same cards and the same soup. The court heard that it had been raining.', g: 'the court ordered {a} and {b} to play a card game from 2012 again, just as it was' },
      { gap: [14, 19], h: 'Card Game Waits for Rain', b: 'The card game of 2012 has been put off again, as it was dry. The soup has been made three times. {c}, who was asleep in the corner in 2012, has come in every evening to be asleep there, and is doing {c.their} best. {a} and {b} have had to sit and wait together. They have been playing a different game to pass the time, and neither of them is keeping the score.', g: '{a} and {b} played cards while they waited for the right weather to play cards', at: 'pub' },
      { gap: [12, 18], h: 'Third Person Won Card Game of 2012', b: 'It would not rain, so somebody was sent outside with a watering can to do the window, and the card game of 2012 was played again, card for card. There turned out to have been a third hand. It belonged to {c}, who had been dealt in that night before falling asleep. {c} was woken up, turned it over, and had won. {b}’s scorecard has only two columns. {a} says that {a.they} did always have a feeling. Both have written to {c} to say that it does not count if a person is asleep, and {c} has asked for the 40p.', g: '{c} was found to have won the card game of 2012, asleep, in place of {a} or {b}', at: 'pub' },
    ],
    then: (w, { a, b, c, e }) => { w.resent(a, c, e, 34); w.resent(b, c, e, 34) },
  },
  {
    was: /^Petition Launched Against/, cast: 'ba', what: 'the petition', end: 'truce', law: ['a petition must say what it wants', 'petitioning for nothing in particular'],
    parts: [
      { h: 'Court Decides What Petition Was For', b: '{b}’s petition against {a} has fifty-two signatures, and does not say what should be done. {a} asked for it to be thrown out. {m} said that fifty-two people could not all want nothing. She thought back to when {a} had {marka}, and wrote in the space that {a.they} should be helped with the shopping. This is binding on everybody who signed. {b} signed it first.', g: 'the court ruled that everybody who had signed the petition against {a} must help {a.them} with the shopping' },
      { gap: [9, 13], h: 'Onion Carried Home by Nine', b: '{a} went out for an onion on Saturday, and nine people came to help. They were from the petition, and had been told to. {c} carried it as far as the bank, and {b} took it from there, looking straight ahead. {a} had never known what to say to people who did not like {a.them}. It turned out that they mostly wanted to know what the onion was for.', g: '{a} was helped home with one onion by nine people who had signed a petition against {a.them}', at: 'oddys' },
      { gap: [14, 20], h: 'One Name Left on Petition', b: 'Everybody on the petition has now helped {a} with the shopping, except for one. The last name was {a.their} own, as {a.they} had signed out of politeness. {a.They} carried the bag home on Friday by {a.themself}. {b} came out and explained that {b.they} had already done {b.theirs}, and was not allowed to help. {b.They} walked beside {a.them} the whole way with both hands in {b.their} pockets.', g: '{b} walked home beside {a} without helping', at: 'square' },
    ],
  },
  {
    was: /^Hedge Trimmed Into Likeness/, cast: 'ba', what: 'the hedge', end: 'friends',
    parts: [
      { h: 'Hedge Must Be Kept Like {a}', b: '{b} had cut a hedge into the shape of {a}, and it was not flattering. {m} went to look at it, and then at {a}, and could see several mistakes. She said that {b} had {mark}, and had never once checked {b.their} work. The hedge is to be kept like {a} for eight weeks, and brought up to date from life. {a} is to walk past it daily.', g: 'the court ordered {b} to keep a hedge looking like {a} for eight weeks' },
      { gap: [16, 21], h: 'Hedge Has Had Four Hats This Week', b: '{b} must keep {b.their} hedge the same as {a}, who has been wearing a different hat every day. The bowler took until dark. On Friday {a} went past with a parcel, and saw {b} start on the parcel. {a.They} went round and came past again, more slowly, so that {b.they} could get the string.', g: '{a} walked past twice so that {b} could get the string right on a hedge', at: 'square' },
      { gap: [34, 38], h: 'Hedge Has Haircut; {a} Follows', b: '{b} slipped with the shears on Thursday, and took too much off the back of the hedge that is kept like {a}. {a} came to see it, and walked round it twice. {a.They} {a.has} now had the same done. The eight weeks are almost over, and {a} has asked whether the hedge could try a smaller hat before it stops.', g: '{a} had {a.their} hair cut to match a hedge', at: 'square' },
    ],
  },
  {
    was: /^Scarecrow Found Attending/, cast: 'ba', what: 'the scarecrow', end: 'truce',
    parts: [
      { h: '{b} to Do Scarecrow’s Work in Field', b: '{b} had been sending a scarecrow of {a}’s to council meetings in {b.their} place. {m} said that {b} had {mark}, and had now got a scarecrow into trouble. A day is owed to the field for each meeting, and it comes to three weeks. {b} is to stand there from nine to five with {b.their} arms out. {a} will supply the hat.', g: 'the court ordered {b} to stand in a field for three weeks in place of {a}’s scarecrow' },
      { gap: 10, h: 'Crows Bring {b} a Button', b: '{b} is halfway through three weeks as a scarecrow. {b.They} {b.is} not allowed to move, and did not like to shout at anybody {b.they} had not met, so {b.they} {b.has} been talking to the crows instead. They have started coming early. On Monday one of them brought {b.them} a button. {a}, whose field work it was, says that nobody ever brought the scarecrow anything.', g: 'the crows began bringing things to {b}, who was in the field to frighten them', at: 'farm' },
      { gap: 12, h: 'Eleven Crows Attend Council', b: '{b} has finished three weeks in the field and gone back to the council. Eleven crows went with {b.them}, and sat along the back. {a} told the meeting that there was a perfectly good scarecrow that would see to that, and asked for it to be stood by the door. The clerk said that it could not be spared. It is chairing the committee on crows.', g: '{b} came back to the council with eleven crows', at: 'hall' },
    ],
  },
  {
    was: /^Embassy Opened/, cast: 'ba', what: 'the embassy', end: 'truce',
    parts: [
      { h: 'Embassy to Stay Open Until There Is No Business Left', b: '{a} wanted the court to shut the embassy that {b} had put up in the square, as {a.they} had been on its waiting list ever since, with a trowel. {m} said that {b} had {mark}, and that some people were best dealt with on paper. The two are to settle everything between them through the tent, in writing, until there is nothing left to settle. {a} handed in the trowel. {b} gave {a.them} a receipt for it, and {a} has been told that {a.they} must acknowledge it.', g: 'the court ordered {a} and {b} to do all of their business in writing, through a tent' },
      { gap: [13, 17], h: 'Trowel Correspondence Fills Second Box', b: '{b} had {b.their} trowel back from {a} on the first day. There has since been a receipt for it, a note to say that the receipt had come, and a letter of thanks for the note. {a} thought of not answering that one. {a.They} {a.was} advised that it would be noticed. The two of them met by accident at the bank on Friday, and looked at the ceiling, as neither had anything in writing.', g: '{a} and {b} filled two boxes with letters about a trowel that had already been returned', at: 'bank' },
      { gap: [16, 21], h: 'Final Letter Says No Reply Needed; Reply Received', b: 'The embassy has closed. {b} had written to say that the matter was at an end and that no reply was needed, and {a} wrote back that {a.they} quite understood. It took six more to stop. Relations are now described by both sides as correct. {a} and {b} have agreed on a nod, for use out of doors, and each carries a copy. The trowel is still in the tent, as {b} would have had to sign for it.', g: '{a} and {b} ended relations, apart from a nod that they had agreed on in writing', at: 'square' },
    ],
  },
  {
    was: /^Both Parties Claim Same Side/, cast: 'ab', what: 'the sunny side of the street', end: 'wrong',
    parts: [
      { h: 'Sunny Side of Street to Be Had on Alternate Days', b: '{a} and {b} have each been keeping the other off the sunny side of the street. {m} recalled that one of them had {marka} and the other had {mark}, and said that they would have it in turns, like anybody else. {a} is to have the sun one day and {b} the next, for five weeks. Whoever is not having it must stay in the middle of the road. {k} will be there with a whistle.', g: 'the court ordered {a} and {b} to have the sunny side of the street on alternate days' },
      { gap: [13, 16], h: 'Turn in Sun Taken in Rain', b: 'It has rained on five of {a}’s last six days on the sunny side of the street. {a.They} {a.has} stood there for all of them, as {a.they} {a.is} not giving up a turn. {b} has had two fine mornings and a fog, and has offered to say what the sun was like. It came out for a minute on Wednesday, just as they were changing over, and both of them moved. {k} blew the whistle, and it went in.', g: '{a} stood in the rain on the sunny side of the street so as not to miss a turn', at: 'square' },
      { gap: [18, 22], h: 'Sunny Side Was Other Side', b: '{a} and {b} have finished their five weeks of turns on the sunny side of the street. It has been pointed out that it gets the sun until ten past nine. After that it is the other side, where {c} has had a chair out since the beginning. {c} said that {c.they} had supposed it was about something else. Each of the two says that it was the other who chose the side. They were both still there at noon, in the shade, as neither would be the first to cross.', g: '{a} and {b} found that they had spent five weeks taking turns on the shady side of the street', at: 'square' },
    ],
  },
]

const key = (a: Resident, b: Resident) => [a.id, b.id].sort().join('+')
/** Whether these two are waiting for a hearing or serving a sentence. Nothing else is started between them meanwhile. */
export const inCourt = (w: World, a: Resident, b: Resident): boolean => (w.memo.get('case:' + key(a, b)) ?? 0) >= w.day
/** The parts of a case as they will be told. */
const partsOf = (x: Case, breach = ''): Part[] => x.parts.map(p => {
  if (p !== 'armband') return p
  const [h, b, g, at = 'square'] = ARMBANDS[breach]!
  return { gap: 11, h, b, g, at }
})
const longest = (p: Part) => (typeof p.gap === 'number' ? p.gap : (p.gap?.[1] ?? 9))

/** The case that an event would make, if there is one that has not been heard this year. */
function caseFor(w: World, e: TownEvent): { x: Case; a: Resident; b: Resident } | undefined {
  const x = COURT.find(x => x.was.test(e.headline))
  if (!x || w.memo.has('sued:' + e.id) || w.day - (w.memo.get('court:' + x.what) ?? -999) < 350 || (x.ok && !x.ok(w))) return
  const at = (letter: string) => { const i = x.cast.indexOf(letter); return w.get(i < 0 ? 'ivor' : e.actors[i]!) }
  const a = at('a'), b = at('b'), m = w.get('edith')
  if (a === m || b === m || a.home === b.home || inCourt(w, a, b)) return
  const breach = lawBroken(w, e)?.breach
  if (x.parts.includes('armband') && !(breach && ARMBANDS[breach])) return
  if (partsOf(x, breach).some(p => p.b.includes('{k')) && [a.id, b.id].includes('ivor')) return
  return { x, a, b }
}

/** Takes the matter of `cause` to court, if it is one that the court can do something with. */
export function goToCourt(w: World, cause: TownEvent): boolean {
  const found = caseFor(w, cause)
  if (!found || !w.every('court', 13)) return false
  const { x, a, b } = found
  const m = w.get('edith'), k = w.get('ivor')
  const cast: Record<string, Resident> = { a, b, m, k, c: w.someone(r => (r.home === a.home || r.home === b.home ? 0 : 1), [a, b, m, k, w.get('nigel')]) }
  const law = lawBroken(w, cause)
  const parts = partsOf(x, law?.breach)
  const vars = { mark: held(w, b), marka: held(w, a), breach: law?.breach }
  // A bylaw is neither broken again nor repealed while somebody is serving a sentence for it.
  if (law) w.memo.set('sub judice:' + law.event, w.day)
  w.memo.set('court:' + x.what, w.day)
  w.memo.set('sued:' + cause.id, w.day)
  const until = w.day + parts.reduce((n, p) => n + longest(p), 0)
  w.memo.set('case:' + key(a, b), until)
  w.memo.set('truce:' + key(a, b), until + 45)
  w.book(10, a, b)
  const filed = w.emit({ kind: 'lawsuit', section: 'Courts', place: 'hall', who: { a, b }, head: 'Case Brought by {a}', body: `{a} is taking {b} to court over ${x.what}.`, gist: `{a} took {b} to court over ${x.what}`, cause, weight: 2 })
  const part = (i: number, last: TownEvent) => {
    const p = parts[i]!
    const who = Object.fromEntries(Object.entries(cast).filter(([l]) => new RegExp(`\\{${l}[.}]`).test(p.h + p.b + p.g)))
    // The hearing refers to what was done; after that, each part follows from the one before.
    const e = w.emit({ kind: i ? 'sentence' : 'verdict', section: i ? 'Town' : 'Courts', place: p.at ?? 'hall', who, vars, head: p.h, body: p.b, gist: p.g, cause: i ? last : [cause, last], weight: 7, about: x.what, fame: `the case of ${x.what.replace(/^an? /, 'the ')}` })
    if (!i) x.notices?.forEach((text, n) => { if (text) w.later('notice', n + 1, () => w.classified(a, text, { a }, e)) })
    if (parts[i + 1]) return next(i + 1, e)
    w.memo.delete('case:' + key(a, b))
    w.memo.set('tried', (w.memo.get('tried') ?? 0) + 1)
    if (x.end === 'friends') w.forgive(a, b)
    if (x.end === 'sour') { w.resent(a, b, e, 40); w.resent(b, a, e, 30) }
    // Each blames the other for having been wrong as well.
    if (x.end === 'wrong') { w.resent(a, b, e, 26); w.resent(b, a, e, 26) }
    if (x.end === 'truce') w.memo.set('truce:' + key(a, b), w.day + 200)
    if (x.law) w.motions.push({ law: x.law[0], breach: x.law[1], by: a.id, cause: e.id })
    if (x.leaves) w.memo.set('left:' + x.leaves, w.day)
    if (x.ad) w.classified(a, x.ad, { a }, e)
    x.then?.(w, { a, b, c: cast.c!, m, e, cause })
  }
  const next = (i: number, last: TownEvent) => {
    const gap = parts[i]!.gap!
    w.later('sentence', typeof gap === 'number' ? gap : w.rng.int(...gap), () => part(i, last))
  }
  w.laterOn('court', 'Thursday', () => part(0, filed), 2)
  return true
}

/** Once a year the magistrate looks something up. */
function markBook(w: World, trial: TownEvent, b: Resident): void {
  const m = w.get('edith'), base = { section: 'Courts' as const, vars: { mark: SCHOOL[b.id], date: monthDay(trial.day) }, about: 'the mark book', fame: 'the mark book' }
  const e = w.emit({ ...base, kind: 'markbook', place: 'school', who: { m, b }, head: 'Magistrate Had Been Thinking of Somebody Else', body: '{m} was looking for a stamp when she came across her old mark book. It concerns {b}, whom she sentenced on {date}, having remembered from school that {b.they} had {mark}. {b.They} had not. It was a different child, now living in Upper Wickling. {b.Their} own entry says “No trouble”. {b} was told of this by post, and wrote back that {b.they} had wondered, but had not liked to say.', gist: '{m} found that she had sentenced {b} for something done at school by somebody else', cause: trial, weight: 7 })
  w.memo.set('cleared:' + b.id, w.day)
  w.laterOn('markbook', 'Thursday', () => {
    w.emit({ ...base, kind: 'markbook', place: 'school', who: { m, b }, head: 'Magistrate Keeps Herself In', body: '{m} gave herself an hour’s detention at the school today, over her mistake about {b}. She faced the wall and wrote it out forty times. {b} saw the light on and came in with a biscuit, and sat at the back until it was over. {b.They} asked whether she would be going by the evidence from now on. She said no, but that she would be sorry about it.', gist: '{m} gave herself a detention, and {b} sat through it with her', cause: e, weight: 7 })
    w.forgive(m, b)
  }, 5)
}

export const court: Starter[] = [
  {
    // Small claims: anything lately in the paper that somebody could not let go.
    name: 'claim', rest: 9, weight: w => (w.day < 6 ? 0 : 5),
    run: w => {
      const ready = w.events.filter(e => e.day > 0 && w.day - e.day >= 2 && w.day - e.day <= 16 && caseFor(w, e))
      if (ready.length) goToCourt(w, ready[w.rng.int(0, ready.length - 1)]!)
    },
  },
  {
    name: 'markbook', rest: 1, weight: w => ((w.memo.get('tried') ?? 0) < 5 || w.day - (w.memo.get('markbook') ?? -999) < 350 ? 0 : 3),
    run: w => {
      const trial = w.events.findLast(e => e.kind === 'verdict' && w.day - e.day >= 45 && e.body.includes(SCHOOL[w.get(e.actors[1]!).id] ?? '?'))
      if (!trial) return
      w.memo.set('markbook', w.day)
      markBook(w, trial, w.get(trial.actors[1]!))
    },
  },
]
